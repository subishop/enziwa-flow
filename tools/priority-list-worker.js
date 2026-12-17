/* ENZIWA Priority List, the part that runs on Cloudflare (17 Dec 2026).

   The website itself is plain files. This answers only these addresses:
     POST /api/join       the quiz form: saves the person, makes their share code, sends the welcome on WhatsApp (main) and email (copy)
     POST /api/wa-status  YCloud tells us a WhatsApp message was delivered or failed. A friend counts for money off only once delivered
     /stop?t=...          stops all messages, WhatsApp and email
   A timer (every 15 minutes) sends any welcome that failed, and later the money off message once OFFER_MESSAGES is "on".

   Two messages only, one job each, on both channels:
     1. Welcome, at once. 2. Money off, OFFER_AFTER_HOURS after joining.

   Money off rules (TJ, 17 Dec 2026): 5K Ush for each friend who takes the quiz through your link and joins the list (their WhatsApp welcome
   was delivered). At most 20K off one bottle, the rest carries over. The friend gets no discount, only the same two messages and their own link.
   Taken off by hand when they order on WhatsApp (people.credit_used keeps the tally).

   Set up in priority-list-wrangler.toml. Secrets, never in a file (npx wrangler secret put NAME):
     RESEND_KEY            email
     YCLOUD_KEY            YCloud API key (sent as the X-API-Key header). Missing: WhatsApp is skipped quietly, email still works
     YCLOUD_WEBHOOK_SECRET the "whsec_..." secret of the YCloud webhook endpoint. Missing: every status call is refused
   In YCloud: add a webhook endpoint https://houseofenziwa.com/api/wa-status for the event whatsapp.message.updated.

   WHATSAPP TEMPLATES to register with Meta (category Marketing, language English, names set in WA_WELCOME_TEMPLATE / WA_OFFER_TEMPLATE).
   Body variables are the only ones the code sends; the buttons live in the template itself.

   Template 1, welcome (WA_WELCOME_TEMPLATE). Variables: {{1}} first name, {{2}} scent name. Two quick reply buttons: "I'll come to MoTIV", "Bring them to me".
   --- body ---
   You're on the list, {{1}}. Your match is {{2}}. Now find out if we got it right. Smell all 7 scents for free at MoTIV, Bugolobi. Or we bring them to you by boda in Kampala. You pay the boda, 4k to 10k Ush, and it comes off the price if you buy a bottle. How would you like to smell them?
   ---

   Template 2, money off (WA_OFFER_TEMPLATE). Variables: {{1}} first name, {{2}} their share link.
   --- body ---
   {{1}}, your next bottle could be 80K Ush, not 100K. For every friend who takes the quiz through your link and joins the list, you get 5K Ush off. 4 friends is 20K off one bottle. Bring more and the rest comes off your next bottle. It counts when you order from us directly on WhatsApp. Your link: {{2}}
   --- */

const SCENTS = {
  TO: ["Tamu Orchard", "#C9A46A", "#173244"], VZ: ["Velvet Zawadi", "#5A3222", "#F2EACF"], RO: ["Ruby Oba", "#8E1B2B", "#F2EACF"],
  OP: ["Oud Panga", "#1F5A3A", "#F2EACF"], OD: ["Omeya Dew", "#A5452A", "#F2EACF"], TR: ["Timbila Truffle Royale", "#3B2A5C", "#F2EACF"],
  SS: ["Sabo Silk", "#2F6FB0", "#F2EACF"]
};
const WHATSAPP = "256773344075";
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // no 0 O 1 I, the quiz reads exactly four
const MAX_TRIES = 5;                                     // how often a failed send is tried again, counted for WhatsApp and email separately
const YCLOUD = "https://api.ycloud.com/v2";              // overridable with YCLOUD_URL, for tests
const HOOK_TOLERANCE = 300;                              // seconds a YCloud webhook may differ from our clock

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (url.pathname === "/api/join") return req.method === "POST" ? await join(req, env, url) : json({ error: "method" }, 405);
      if (url.pathname === "/api/wa-status") return req.method === "POST" ? await waStatus(req, env) : json({ error: "method" }, 405);
      if (url.pathname === "/stop") return await stopPage(req, env, url);
    } catch (e) {
      console.error("priority list:", e && e.stack || e);
      return url.pathname.startsWith("/api/") ? json({ error: "server" }, 500) : page("Something went wrong.", "Please try the link again in a minute.", "", 500);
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
  const site = url.origin;

  /* One phone and one inbox per person. A mistyped phone or email may be corrected by joining again, but only while their
     WhatsApp welcome has not been delivered. Once it has, joining again with the same phone or email changes nothing. */
  if (byMail) {                                        // this email is already on the list
    if (byMail.stopped_at) await env.DB.prepare("UPDATE people SET stopped_at=NULL, agreed=?1, agreed_at=?2 WHERE id=?3").bind(agreed, now(), byMail.id).run();
    if (byMail.wa_delivered_at) return json({ ok: true });                                         // delivered: nothing changes
    if (byPhone && byPhone.id !== byMail.id) return json({ error: "phone_used" }, 409);            // that phone belongs to someone else
    if (byMail.phone !== phone) {                                                                  // same email, new phone: fix the phone
      await env.DB.prepare("UPDATE people SET name=?1, phone=?2, country=?3, agreed=?4, agreed_at=?5, stopped_at=NULL, wa_welcome_at=NULL, wa_welcome_tries=0, wa_failed_at=NULL WHERE id=?6 AND wa_delivered_at IS NULL")
        .bind(name, phone, str(b.country, 2), agreed, now(), byMail.id).run();
      const p = await env.DB.prepare("SELECT * FROM people WHERE id=?1").bind(byMail.id).first();
      if (p && !p.wa_delivered_at) await welcome(env, p, site, { mail: false });
      return json({ ok: true });
    }
    if (minutesSince(byMail.welcome_at) >= 2 && minutesSince(byMail.wa_welcome_at) >= 2)           // same details again: send them again, not twice in a hurry
      await welcome(env, { ...byMail, stopped_at: null }, site);
    return json({ ok: true });
  }
  if (byPhone) {
    if (byPhone.wa_delivered_at) return json({ error: "phone_used" }, 409);   // one phone, one place: no second sign up to earn money off
    // the welcome never arrived there, so this is most likely someone fixing a mistyped email
    const fixed = { ...byPhone, name, email, email_key: key, token: token(), stopped_at: null, welcome_at: null, welcome_tries: 0 };
    await env.DB.prepare("UPDATE people SET name=?1, email=?2, email_key=?3, token=?4, agreed=?5, agreed_at=?6, stopped_at=NULL, welcome_at=NULL, welcome_tries=0 WHERE id=?7 AND wa_delivered_at IS NULL")
      .bind(name, email, key, fixed.token, agreed, now(), byPhone.id).run();
    await welcome(env, fixed, site, { wa: minutesSince(byPhone.wa_welcome_at) >= 2 });
    return json({ ok: true });
  }

  let by = str(b.invitedBy, 4).toUpperCase();
  if (by && !(await env.DB.prepare("SELECT 1 FROM people WHERE code=?1").bind(by).first())) by = "";
  for (let i = 0; i < 6; i++) {
    const code = pick(4), t = token();
    const r = await env.DB.prepare(`INSERT OR IGNORE INTO people (name,phone,country,email,email_key,scent,ranked,dislikes,code,invited_by,token,agreed,agreed_at,created_at)
      VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?13) RETURNING *`)
      .bind(name, phone, str(b.country, 2), email, key, b.resultScent, codes(b.ranked), codes(b.dislikes), code, by || null, t, agreed, now()).first();
    if (r) { await welcome(env, r, site); return json({ ok: true }); }
    // nothing saved: the code was taken (try another), or the same person tapped twice (already saved)
    if (await env.DB.prepare("SELECT 1 FROM people WHERE email_key=?1 OR phone=?2").bind(key, phone).first()) return json({ ok: true });
  }
  return json({ error: "server" }, 500);
}

/* ---------- YCloud tells us what happened to a WhatsApp message ----------
   YCloud signs the raw body: header "YCloud-Signature: t=<unix seconds>,s=<hex>", s = HMAC-SHA256(secret, t + "." + rawBody). */
async function waStatus(req, env) {
  const raw = await req.text();
  if (!(await signedOk(raw, req.headers.get("YCloud-Signature"), env.YCLOUD_WEBHOOK_SECRET))) return json({ error: "signature" }, 401);
  let ev; try { ev = JSON.parse(raw); } catch (e) { return json({ error: "data" }, 400); }
  if (!ev || typeof ev.id !== "string" || typeof ev.type !== "string") return json({ error: "data" }, 400);
  const m = ev.type === "whatsapp.message.updated" && ev.whatsappMessage;
  const ref = m && /^w(\d{1,12})$/.exec(str(m.externalId, 40));        // w<id> is a welcome; the money off message is "o<id>" and needs no tracking
  if (ref) {
    const id = Number(ref[1]), to = str(m.to, 20);
    if (m.status === "delivered" || m.status === "read")
      await env.DB.prepare("UPDATE people SET wa_delivered_at=COALESCE(wa_delivered_at,?1) WHERE id=?2 AND phone=?3").bind(now(), id, to).run();   // the phone must still be the one we sent to
    else if (m.status === "failed")
      await env.DB.prepare("UPDATE people SET wa_failed_at=COALESCE(wa_failed_at,?1), wa_error=?2 WHERE id=?3 AND phone=?4 AND wa_delivered_at IS NULL")
        .bind(now(), str(m.errorCode, 40) + " " + str(m.errorMessage, 120), id, to).run();
  }
  return new Response(null, { status: 204 });
}
async function signedOk(raw, header, secret) {
  if (!secret || !header) return false;
  const parts = header.split(",").map(x => x.trim().split("=")), t = parts.filter(x => x[0] === "t").map(x => x[1]), s = parts.filter(x => x[0] === "s").map(x => x[1]);
  if (t.length !== 1 || !/^\d{1,12}$/.test(t[0]) || Math.abs(Date.now() / 1000 - Number(t[0])) > HOOK_TOLERANCE) return false;
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const want = [...new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(t[0] + "." + raw)))].map(x => x.toString(16).padStart(2, "0")).join("");
  return s.some(x => x.length === want.length && same(x, want));
}
function same(a, b) { let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

/* ---------- the stop link ----------
   Opening the link changes nothing by itself, because mail programs open links to check them. The person taps the button, which posts. */
async function stopPage(req, env, url) {
  const t = str(url.searchParams.get("t"), 64);
  const p = /^[a-f0-9]{32}$/.test(t) ? await env.DB.prepare("SELECT * FROM people WHERE token=?1").bind(t).first() : null;
  if (!p) return page("This link has expired.", "Please use the newest email from us, or message us on WhatsApp.", waButton("Hi ENZIWA, my link is not working."), 404);
  if (req.method === "POST") {
    await env.DB.prepare("UPDATE people SET stopped_at=COALESCE(stopped_at,?1) WHERE id=?2").bind(now(), p.id).run();
    return page("You will not hear from us again.", "We have stopped all ENZIWA messages to you.", "");
  }
  if (req.method !== "GET") return new Response(null, { status: 405 });
  return page("Stop ENZIWA messages?", "This stops both email and WhatsApp.", `<form method="post"><button>Stop all messages</button></form>`);
}
const visit = (p, want) => `Hi ENZIWA, I'm ${p.name}. My scent is ${SCENTS[p.scent][0]}. My code is ${p.code}. ${want}`;
const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const waButton = (msg, label) => `<a class="b" href="${esc(wa(msg))}">${esc(label || "Message us on WhatsApp")}</a>`;
const shareLink = (p, site) => `${site}/find-your-scent/?from=${p.scent}&by=${p.code}`;

/* ---------- the two messages ---------- */
async function welcome(env, p, site, only = {}) {
  const jobs = [];
  if (only.wa !== false) jobs.push((async () => {
    const ok = await sendWA(env, p, "w", env.WA_WELCOME_TEMPLATE, [p.name, SCENTS[p.scent][0]]);
    if (ok !== null) await env.DB.prepare("UPDATE people SET wa_welcome_at=CASE WHEN ?1 THEN ?2 ELSE wa_welcome_at END, wa_welcome_tries=wa_welcome_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
  })());
  if (only.mail !== false) jobs.push((async () => {
    const ok = await send(env, p, site, "You're on the list. Now smell all 7 for free", [
      ["h", `You're on the list, ${p.name}.`],
      ["p", `Your match is ${SCENTS[p.scent][0]}. Now find out if we got it right.`],
      ["h2", "Now smell all 7 scents"],
      ["p", "There are two ways to do it. You get 7 scented cloths to smell, not bottles."],
      ["card", "Come to us", "MoTIV, Bugolobi. Free.", "Tell us you're coming", wa(visit(p, "I want to come to MoTIV and smell all 7."))],
      ["card", "We come to you", "Kampala only. You pay the boda, 4k to 10k Ush. Buy a bottle and we take it off the price.", "Ask for a boda", wa(visit(p, "Please send me all 7 by boda."))]
    ]);
    await env.DB.prepare("UPDATE people SET welcome_at=CASE WHEN ?1 THEN ?2 ELSE welcome_at END, welcome_tries=welcome_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
  })());
  await Promise.all(jobs);
}
async function offer(env, p, site, only = {}) {
  const link = shareLink(p, site), jobs = [];
  if (only.wa !== false) jobs.push((async () => {
    const ok = await sendWA(env, p, "o", env.WA_OFFER_TEMPLATE, [p.name, link]);
    if (ok !== null) await env.DB.prepare("UPDATE people SET wa_offer_at=CASE WHEN ?1 THEN ?2 ELSE wa_offer_at END, wa_offer_tries=wa_offer_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
  })());
  if (only.mail !== false) jobs.push((async () => {
    const ok = await send(env, p, site, "Get up to 20K off your bottle", [
      ["h", "Bring your friends. Pay less."],
      ["p", `${p.name}, this is your own link. For every friend who takes the quiz through it and joins the list, you get 5K Ush off.`],
      ["b", "Share on WhatsApp", `https://wa.me/?text=${encodeURIComponent(`My ENZIWA scent is ${SCENTS[p.scent][0]}. Which one suits you? ${link}`)}`],
      ["p", `Or copy your link: ${link}`],
      ["h2", "How it works"],
      ["p", "4 friends is 20K off, so your 50 ml bottle is 80K Ush instead of 100K."],
      ["p", "20K is the most we take off one bottle. Bring more friends and the rest comes off your next bottle."],
      ["p", "It works when you order from us directly on WhatsApp. Each friend counts once."]
    ]);
    await env.DB.prepare("UPDATE people SET offer_at=CASE WHEN ?1 THEN ?2 ELSE offer_at END, offer_tries=offer_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
  })());
  await Promise.all(jobs);
}
async function sendWaiting(env) {
  const site = env.SITE, all = async (q, ...v) => (await env.DB.prepare(q).bind(...v).all()).results, canWA = !!env.YCLOUD_KEY;
  if (canWA) for (const p of await all("SELECT * FROM people WHERE wa_welcome_at IS NULL AND wa_failed_at IS NULL AND stopped_at IS NULL AND wa_welcome_tries<?1 ORDER BY id LIMIT 5", MAX_TRIES)) await welcome(env, p, site, { mail: false });
  for (const p of await all("SELECT * FROM people WHERE welcome_at IS NULL AND stopped_at IS NULL AND welcome_tries<?1 ORDER BY id LIMIT 5", MAX_TRIES)) await welcome(env, p, site, { wa: false });
  if (env.OFFER_MESSAGES !== "on") return;
  const before = new Date(Date.now() - Number(env.OFFER_AFTER_HOURS || 24) * 3600e3).toISOString();
  if (canWA) for (const p of await all("SELECT * FROM people WHERE created_at<?1 AND wa_welcome_at IS NOT NULL AND wa_failed_at IS NULL AND wa_offer_at IS NULL AND stopped_at IS NULL AND wa_offer_tries<?2 ORDER BY id LIMIT 5", before, MAX_TRIES)) await offer(env, p, site, { mail: false });
  for (const p of await all("SELECT * FROM people WHERE created_at<?1 AND offer_at IS NULL AND stopped_at IS NULL AND offer_tries<?2 ORDER BY id LIMIT 5", before, MAX_TRIES)) await offer(env, p, site, { wa: false });
}

/* Each timer run does at most 5 people per list below, to stay inside the free plan's limit on calls in one run. */
/* One WhatsApp template message through YCloud (https://docs.ycloud.com/en/api-reference/guides/whatsapp-platform/send-whatsapp-message).
   Returns true when YCloud took it, false when it did not, and null when WhatsApp is not set up (nothing is counted). */
async function sendWA(env, p, kind, template, vars) {
  if (!env.YCLOUD_KEY || !template) { console.warn("no YCLOUD_KEY or template: WhatsApp not sent"); return null; }
  try {
    const r = await fetch(`${env.YCLOUD_URL || YCLOUD}/whatsapp/messages/sendDirectly`, {
      method: "POST", headers: { "X-API-Key": env.YCLOUD_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.WA_FROM, to: p.phone, type: "template", externalId: kind + p.id,
        template: { name: template, language: { code: env.WA_LANG || "en" },
          components: [{ type: "body", parameters: vars.map(v => ({ type: "text", text: String(v).replace(/\s+/g, " ").trim() })) }] } })
    });
    if (!r.ok) console.error("whatsapp refused", r.status, (await r.text()).slice(0, 300));
    return r.ok;
  } catch (e) { console.error("whatsapp failed", e); return false; }
}

/* ---------- emails ---------- */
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
