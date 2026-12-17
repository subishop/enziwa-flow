/* ENZIWA Priority List, the part that runs on Cloudflare (17 Dec 2026).

   The website itself is plain files. This answers only these addresses:
     POST /api/join   the quiz form: saves the person, makes their share code, sends the welcome email
     /confirm?t=...   the button in the welcome email: proves the email is real. Only confirmed friends earn money off
     /stop?t=...      stops all messages
   A timer (every 15 minutes) sends any welcome email that failed, and later the money off email once OFFER_EMAIL is "on".

   Money off rules (TJ, 17 Dec 2026): 5K Ush for each friend who joins through your link and confirms. At most 20K off one bottle,
   the rest carries over to the next. Taken off by hand when they order on WhatsApp (people.credit_used keeps the tally).

   Set up in priority-list-wrangler.toml. The Resend key is a Cloudflare secret called RESEND_KEY, never in a file. */

const SCENTS = {
  TO: ["Tamu Orchard", "#C9A46A", "#173244"], VZ: ["Velvet Zawadi", "#5A3222", "#F2EACF"], RO: ["Ruby Oba", "#8E1B2B", "#F2EACF"],
  OP: ["Oud Panga", "#1F5A3A", "#F2EACF"], OD: ["Omeya Dew", "#A5452A", "#F2EACF"], TR: ["Timbila Truffle Royale", "#3B2A5C", "#F2EACF"],
  SS: ["Sabo Silk", "#2F6FB0", "#F2EACF"]
};
const WHATSAPP = "256773344075";
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // no 0 O 1 I, the quiz reads exactly four
const MAX_TRIES = 5;                                     // how often a failed email is tried again

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (url.pathname === "/api/join") return req.method === "POST" ? await join(req, env, url) : json({ error: "method" }, 405);
      if (url.pathname === "/confirm" || url.pathname === "/stop") return await linkPage(req, env, url);
    } catch (e) {
      console.error("priority list:", e && e.stack || e);
      return url.pathname === "/api/join" ? json({ error: "server" }, 500) : page("Something went wrong.", "Please try the link again in a minute.", "", 500);
    }
    return env.ASSETS.fetch(req);
  },
  async scheduled(event, env) { await sendWaiting(env); }
};

/* ---------- joining ---------- */
async function join(req, env, url) {
  if (req.headers.get("Origin") !== url.origin) return json({ error: "origin" }, 403);          // only our own form may post here
  const ip = req.headers.get("CF-Connecting-IP") || "local";
  if (env.JOIN_LIMIT && !(await env.JOIN_LIMIT.limit({ key: ip })).success) return json({ error: "busy" }, 429);
  const text = await req.text();
  if (text.length > 4000) return json({ error: "size" }, 413);
  let b; try { b = JSON.parse(text); } catch (e) { return json({ error: "data" }, 400); }
  if (!b || typeof b !== "object") return json({ error: "data" }, 400);

  const name = str(b.name, 60).replace(/[\u0000-\u001f<>]/g, " ").trim(), phone = str(b.phone, 20), email = str(b.email, 120).trim().toLowerCase();
  if (!name || !/^\+[1-9]\d{7,14}$/.test(phone) || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;.<>"]{2,}$/.test(email) || !own(SCENTS, b.resultScent)) return json({ error: "data" }, 400);
  const key = emailKey(email), codes = a => Array.isArray(a) ? a.map(x => str(x, 12)).slice(0, 10).join(",") : "";
  const agreed = str(b.agreed, 300); if (!agreed) return json({ error: "data" }, 400);

  const found = (await env.DB.prepare("SELECT * FROM people WHERE email_key=?1 OR phone=?2").bind(key, phone).all()).results;
  const byMail = found.find(p => p.email_key === key), byPhone = found.find(p => p.phone === phone);

  if (byMail) {                                        // this email is already on the list: send the welcome again, change nothing else
    if (byMail.stopped_at) await env.DB.prepare("UPDATE people SET stopped_at=NULL, agreed=?1, agreed_at=?2 WHERE id=?3").bind(agreed, now(), byMail.id).run();
    if (minutesSince(byMail.welcome_at) >= 2) await welcome(env, { ...byMail, stopped_at: null }, url.origin);
    return json({ ok: true });
  }
  if (byPhone) {
    if (byPhone.confirmed_at) return json({ error: "phone_used" }, 409);   // one phone, one place: no second sign up to earn money off
    // not confirmed yet, so this is most likely someone fixing a mistyped email
    const fixed = { ...byPhone, name, email, email_key: key, token: token(), stopped_at: null };
    await env.DB.prepare("UPDATE people SET name=?1, email=?2, email_key=?3, token=?4, agreed=?5, agreed_at=?6, stopped_at=NULL, welcome_at=NULL, welcome_tries=0 WHERE id=?7 AND confirmed_at IS NULL")
      .bind(name, email, key, fixed.token, agreed, now(), byPhone.id).run();
    await welcome(env, { ...fixed, welcome_tries: 0 }, url.origin);
    return json({ ok: true });
  }

  let by = str(b.invitedBy, 4).toUpperCase();
  if (by && !(await env.DB.prepare("SELECT 1 FROM people WHERE code=?1").bind(by).first())) by = "";
  for (let i = 0; i < 6; i++) {
    const code = pick(4), t = token();
    const r = await env.DB.prepare(`INSERT OR IGNORE INTO people (name,phone,country,email,email_key,scent,ranked,dislikes,code,invited_by,token,agreed,agreed_at,created_at)
      VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?13) RETURNING *`)
      .bind(name, phone, str(b.country, 2), email, key, b.resultScent, codes(b.ranked), codes(b.dislikes), code, by || null, t, agreed, now()).first();
    if (r) { await welcome(env, r, url.origin); return json({ ok: true }); }
    // nothing saved: the code was taken (try another), or the same person tapped twice (already saved)
    if (await env.DB.prepare("SELECT 1 FROM people WHERE email_key=?1 OR phone=?2").bind(key, phone).first()) return json({ ok: true });
  }
  return json({ error: "server" }, 500);
}

/* ---------- the links in the emails ----------
   Opening a link changes nothing by itself, because mail programs open links to check them. The page taps its own button. */
async function linkPage(req, env, url) {
  const t = str(url.searchParams.get("t"), 64), stop = url.pathname === "/stop";
  const p = /^[a-f0-9]{32}$/.test(t) ? await env.DB.prepare("SELECT * FROM people WHERE token=?1").bind(t).first() : null;
  if (!p) return page("This link has expired.", "Please use the newest email from us, or message us on WhatsApp.", waButton("Hi ENZIWA, my link is not working."), 404);
  if (req.method === "POST") {
    if (stop) {
      await env.DB.prepare("UPDATE people SET stopped_at=COALESCE(stopped_at,?1) WHERE id=?2").bind(now(), p.id).run();
      return page("You will not hear from us again.", "We have stopped all ENZIWA messages to you.", "");
    }
    await env.DB.prepare("UPDATE people SET confirmed_at=COALESCE(confirmed_at,?1) WHERE id=?2").bind(now(), p.id).run();
    return confirmed(p);
  }
  if (req.method !== "GET") return new Response(null, { status: 405 });
  if (!stop && p.confirmed_at) return confirmed(p);
  const form = `<form method="post" id="f"><button>${stop ? "Stop all messages" : "Confirm my place"}</button></form>`;
  return stop ? page("Stop ENZIWA messages?", "This stops both email and WhatsApp.", form)
    : page("One moment.", "We are confirming your place.", form + `<script>document.getElementById("f").submit()</script>`);
}
function confirmed(p) {
  return page(`Your place is confirmed, ${esc(p.name)}.`, "Come and smell all 7 scents. Where would you like to do it?",
    waButton(visit(p, "I want to come to MoTIV and smell all 7."), "I'll come to MoTIV, free") + waButton(visit(p, "Please send me all 7 by boda."), "Bring them to me"));
}
const visit = (p, want) => `Hi ENZIWA, I'm ${p.name}. My scent is ${SCENTS[p.scent][0]}. My code is ${p.code}. ${want}`;
const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const waButton = (msg, label) => `<a class="b" href="${esc(wa(msg))}">${esc(label || "Message us on WhatsApp")}</a>`;

/* ---------- emails ---------- */
async function welcome(env, p, site) {
  const link = `${site}/confirm?t=${p.token}`;
  const ok = await send(env, p, site, "Confirm your place, then come and smell all 7", [
    ["h", `You're on the list, ${p.name}.`],
    ["p", `Your match is ${SCENTS[p.scent][0]}. Tap the button to confirm your place.`],
    ["b", "Confirm my place", link],
    ["h2", "Now smell all 7 scents"],
    ["p", "There are two ways to do it. You get 7 scented cloths to smell, not bottles."],
    ["card", "Come to us", "MoTIV, Bugolobi. Free.", "Tell us you're coming", wa(visit(p, "I want to come to MoTIV and smell all 7."))],
    ["card", "We come to you", "Kampala only. You pay the boda, 4k to 10k Ush. Buy a bottle and we take it off the price.", "Ask for a boda", wa(visit(p, "Please send me all 7 by boda."))]
  ]);
  await env.DB.prepare("UPDATE people SET welcome_at=CASE WHEN ?1 THEN ?2 ELSE welcome_at END, welcome_tries=welcome_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
  return ok;
}
async function offer(env, p, site) {
  const link = `${site}/find-your-scent/?from=${p.scent}&by=${p.code}`;
  const ok = await send(env, p, site, "Get up to 20K off your bottle", [
    ["h", "Bring your friends. Pay less."],
    ["p", `${p.name}, this is your own link. For every friend who takes the quiz through it, joins the list and confirms their email, you get 5K Ush off.`],
    ["b", "Share on WhatsApp", `https://wa.me/?text=${encodeURIComponent(`My ENZIWA scent is ${SCENTS[p.scent][0]}. Which one suits you? ${link}`)}`],
    ["p", `Or copy your link: ${link}`],
    ["h2", "How it works"],
    ["p", "4 friends is 20K off, so your 50 ml bottle is 80K Ush instead of 100K."],
    ["p", "20K is the most we take off one bottle. Bring more friends and the rest comes off your next bottle."],
    ["p", "It works when you order from us directly on WhatsApp. Each friend counts once."]
  ]);
  await env.DB.prepare("UPDATE people SET offer_at=CASE WHEN ?1 THEN ?2 ELSE offer_at END, offer_tries=offer_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
}
async function sendWaiting(env) {
  const site = env.SITE, all = async (q, ...v) => (await env.DB.prepare(q).bind(...v).all()).results;
  for (const p of await all("SELECT * FROM people WHERE welcome_at IS NULL AND stopped_at IS NULL AND welcome_tries<?1 ORDER BY id LIMIT 10", MAX_TRIES)) await welcome(env, p, site);
  if (env.OFFER_EMAIL !== "on") return;
  const before = new Date(Date.now() - Number(env.OFFER_AFTER_HOURS || 3) * 3600e3).toISOString();
  for (const p of await all("SELECT * FROM people WHERE confirmed_at<?1 AND offer_at IS NULL AND stopped_at IS NULL AND offer_tries<?2 ORDER BY id LIMIT 10", before, MAX_TRIES)) await offer(env, p, site);
}
async function send(env, p, site, subject, parts) {
  if (!env.RESEND_KEY) { console.warn("no RESEND_KEY: email not sent"); return false; }
  const stop = `${site}/stop?t=${p.token}`;
  try {
    const r = await fetch(env.RESEND_URL || "https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${env.RESEND_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.MAIL_FROM, reply_to: env.MAIL_REPLY, to: [p.email], subject, html: mailHtml(p, site, subject, parts, stop), text: mailText(parts, stop),
        headers: { "List-Unsubscribe": `<${stop}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } })
    });
    if (!r.ok) console.error("email refused", r.status, (await r.text()).slice(0, 300));
    return r.ok;
  } catch (e) { console.error("email failed", e); return false; }
}
function mailHtml(p, site, subject, parts, stop) {
  const [, bg, ink] = SCENTS[p.scent], F = "font-family:Jost,'Century Gothic',Futura,Arial,sans-serif;", T = `${F}color:#173244;`;
  const btn = (label, href, solid) => `<a href="${esc(href)}" style="${F}display:block;text-align:center;text-decoration:none;font-size:17px;font-weight:500;padding:15px 18px;border:1px solid ${solid ? bg : "#173244"};${solid ? `background:${bg};color:${ink}` : "color:#173244"}">${esc(label)}</a>`;
  const draw = {
    h: t => `<h1 style="${T}font-weight:300;font-size:30px;line-height:1.15;margin:0 0 14px">${esc(t)}</h1>`,
    h2: t => `<h2 style="${T}font-weight:400;font-size:22px;line-height:1.2;margin:34px 0 10px">${esc(t)}</h2>`,
    p: t => `<p style="${T}font-size:16px;line-height:1.5;margin:0 0 16px;word-break:break-word">${esc(t)}</p>`,
    b: (l, h) => `<div style="margin:6px 0 18px">${btn(l, h, true)}</div>`,
    card: (t, d, l, h) => `<div style="border:1px solid #173244;padding:18px;margin:0 0 14px"><div style="${T}font-size:20px;font-weight:500;margin:0 0 4px">${esc(t)}</div><div style="${T}font-size:16px;line-height:1.45;margin:0 0 14px">${esc(d)}</div>${btn(l, h)}</div>`
  };
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(subject)}</title></head>
<body style="margin:0;background:#E6DCBC"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#F2EACF"><tr><td align="center" style="background:${bg};padding:26px 20px">
<img src="${site}/assets/email-logo-${ink === "#173244" ? "dark" : "cream"}.png" width="180" alt="ENZIWA" style="display:block;border:0;${F}color:${ink};font-size:26px;letter-spacing:6px"></td></tr>
<tr><td style="padding:30px 24px 22px">${parts.map(([k, ...a]) => draw[k](...a)).join("\n")}</td></tr>
<tr><td style="padding:0 24px 26px"><p style="${T}font-size:13px;line-height:1.5;margin:0;border-top:1px solid #C9BE97;padding-top:16px">ENZIWA, African Artisan Perfume. Kampala, Uganda.<br>You get this because you joined the Priority List. <a href="${esc(stop)}" style="color:#173244">Stop messages</a></p></td></tr></table>
</td></tr></table></body></html>`;
}
const mailText = (parts, stop) => parts.map(([k, a, b, c, d]) => k === "b" ? `${a}: ${b}` : k === "card" ? `${a}\n${b}\n${c}: ${d}` : a).join("\n\n") + `\n\nENZIWA, African Artisan Perfume. Kampala, Uganda.\nStop messages: ${stop}`;

/* ---------- small things ---------- */
function page(title, line, extra, status = 200) {   // title must already be safe
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ENZIWA</title>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&display=swap" rel="stylesheet"><style>
body{margin:0;min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;background:#11699D;color:#F2EACF;font:400 18px/1.4 Jost,system-ui,sans-serif;text-align:center}
main{max-width:460px;width:100%;box-sizing:border-box;padding:24px}img{width:190px;margin-bottom:44px}h1{font-weight:300;font-size:34px;line-height:1.15;margin:0 0 12px;overflow-wrap:anywhere}p{margin:0 0 26px}
.b,button{display:block;box-sizing:border-box;width:100%;margin:0 0 12px;padding:15px;background:#F2EACF;color:#0F5F8E;border:0;font:500 17px/1.2 Jost,system-ui,sans-serif;text-decoration:none;cursor:pointer}</style></head>
<body><main><a href="/"><img src="/assets/email-logo-cream.png" alt="ENZIWA"></a><h1>${title}</h1><p>${esc(line)}</p>${extra}</main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const str = (v, n) => typeof v === "string" ? v.slice(0, n) : "";
const own = (o, k) => typeof k === "string" && Object.prototype.hasOwnProperty.call(o, k);
const now = () => new Date().toISOString();
const minutesSince = t => t ? (Date.now() - Date.parse(t)) / 60000 : 1e9;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const token = () => [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, "0")).join("");
const pick = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => CODE_CHARS[x % 32]).join("");
/* one spelling for an inbox: Gmail ignores dots and anything after a plus, so those are the same person */
function emailKey(e) {
  let [u, d] = e.split("@"); u = u.split("+")[0];
  if (d === "googlemail.com") d = "gmail.com";
  if (d === "gmail.com") u = u.replace(/\./g, "");
  return u + "@" + d;
}
