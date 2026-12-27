/* ENZIWA Priority List, the part that runs on Cloudflare (17 Dec 2026).

   The website itself is plain files. This answers only these addresses:
     POST /api/join       the quiz form: saves the person, makes their share code, sends the welcome email.
                          With "direct": true (the pop-up's Join the list, no quiz) it saves them with no scent, source website, and sends nothing
     /stop?t=...          stops all messages
     /desk                TJ's private page for the point of sale: look a person up, see their money off, mark it as used
     POST /api/wa-status  only for the later WhatsApp automation (see below)
   A timer (every 15 minutes) sends any welcome that failed, and the money off email OFFER_AFTER_HOURS after joining.

   HOW IT WORKS AT LAUNCH (TJ, 17 Dec 2026): the thank you screen says where to smell the scents, and its one button opens WhatsApp
   with her booking message written. TJ answers on 0773 344 075. Emails go out by themselves.

   One list for everyone (TJ): people.source says how they joined (quiz, friend, launch page, whatsapp, in person, other), so groups can be
   messaged later. Only people who did the quiz get the automatic emails. Someone already on the list who does the quiz keeps their place.

   Money off rules (TJ): 5K Ush for each friend who takes the quiz through your link and joins the list. At most 20K off one bottle, the rest
   carries over. The friend gets no discount, only the same messages and their own link. Friends are counted by themselves, through the code in
   the link. A friend who joined on the same phone as the sharer is marked, and TJ decides. Nothing is taken off by itself.

   /desk has no password: TJ types his email, gets a link, and the phone stays signed in for 90 days. Only emails in the desk_people table work.

   Set up in priority-list-wrangler.toml. Secret, never in a file: RESEND_KEY (email).

   LATER, the WhatsApp automation (needs a registered business name or a spare number, through YCloud): set the secrets YCLOUD_KEY and
   YCLOUD_WEBHOOK_SECRET, add the webhook https://houseofenziwa.com/api/wa-status for whatsapp.message.updated, and register the two templates.
   Without YCLOUD_KEY all of it stays quiet.

   WHATSAPP TEMPLATES to register with Meta (category Marketing, language English, names set in WA_WELCOME_TEMPLATE / WA_OFFER_TEMPLATE).
   Body variables are the only ones the code sends; the buttons live in the template itself.

   Template 1, welcome (WA_WELCOME_TEMPLATE). Variables: {{1}} first name, {{2}} scent name. Two quick reply buttons: "I'll come to MoTIV", "Send me a scent pack".
   --- body ---
   You're on the list, {{1}}. Your match is {{2}}. Now find out if we got it right. Smell all 7 scents for free at MoTIV, Bugolobi, Monday to Friday, 9am to 5pm, from Monday 4 January. More Kampala locations will be announced soon. Or order a scent pack of 7 sample sachets, free, by boda in Kampala. You pay the boda, 4k to 10k Ush, and it comes off the price of a bottle only when you order from us on WhatsApp. How would you like to smell them?
   ---

   Template 2, money off (WA_OFFER_TEMPLATE). Variables: {{1}} first name, {{2}} their share link.
   --- body ---
   {{1}}, your next bottle could be 80K Ush, not 100K. For every friend who takes the quiz through your link and joins the list, you get 5K Ush off. 4 friends is 20K off one bottle. Bring more and the rest comes off your next bottle. It counts when you order from us directly on WhatsApp. Your link: {{2}}
   --- */

import scentsData from "../data/scents.json";
import {
  BODA_RANGE,
  CODE_CHARS,
  CURRENCY_SHORT,
  FRIEND_OFF,
  LOCATION,
  MOST_OFF,
  PRICE,
  VOLUME_ML,
  WHATSAPP,
  formatK,
} from "../data/site.ts";

const SCENTS = Object.fromEntries(
  Object.entries(scentsData).map(([code, scent]) => [code, [scent.name, scent.colour, scent.ink]])
);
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
      if (url.pathname === "/desk" || url.pathname.startsWith("/desk/")) return await desk(req, env, url);
    } catch (e) {
      console.error("priority list:", e && e.stack || e);
      return url.pathname.startsWith("/api/") ? json({ error: "server" }, 500) : page("Something went wrong.", "Please try the link again in a minute.", "", 500);
    }
    return env.ASSETS.fetch(req);
  },
  async scheduled(event, env) { await sendWaiting(env); }
};

/* A POST from our own pages carries Origin: <our address>. Some privacy tools strip it (or send "null"); the browser's own
   Sec-Fetch-Site: same-origin, which no web page can set, then proves the same thing (ticket 05, 20 Dec 2026). */
function fromOurPages(req, url) {
  const origin = req.headers.get("Origin");
  if (origin && origin !== "null") return origin === url.origin;
  return req.headers.get("Sec-Fetch-Site") === "same-origin";
}

/* ---------- joining ---------- */
async function join(req, env, url) {
  if (!fromOurPages(req, url)) return json({ error: "origin" }, 403);                           // only our own form may post here
  const ip = req.headers.get("CF-Connecting-IP") || "local";
  if (env.JOIN_LIMIT && !(await env.JOIN_LIMIT.limit({ key: ip })).success) return json({ error: "busy" }, 429);
  const text = await req.text();
  if (text.length > 4000) return json({ error: "size" }, 413);
  let b; try { b = JSON.parse(text); } catch (e) { return json({ error: "data" }, 400); }
  if (!b || typeof b !== "object") return json({ error: "data" }, 400);

  const direct = b.direct === true;                    // joined from the pop-up without the quiz: no scent, no automatic messages
  const name = str(b.name, 60).replace(/[\u0000-\u001f<>]/g, " ").trim(), phone = str(b.phone, 20), email = str(b.email, 120).trim().toLowerCase();
  if (!name || !/^\+[1-9]\d{7,14}$/.test(phone) || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;.<>"]{2,}$/.test(email) || (!direct && !own(SCENTS, b.resultScent))) return json({ error: "data" }, 400);
  const scent = direct ? null : b.resultScent;           // a direct join has no scent, no ranking and no dislikes
  const key = emailKey(email), codes = a => Array.isArray(a) ? a.map(x => str(x, 12)).slice(0, 10).join(",") : "";
  const agreed = str(b.agreed, 300); if (!agreed) return json({ error: "data" }, 400);

  let by = direct ? "" : str(b.invitedBy, 4).toUpperCase();   // friends are counted only for the quiz, so a direct join has no sender
  if (by && !(await env.DB.prepare("SELECT 1 FROM people WHERE code=?1").bind(by).first())) by = "";
  const found = (await env.DB.prepare("SELECT * FROM people WHERE email_key=?1 OR phone=?2").bind(key, phone).all()).results;
  const byMail = found.find(p => p.email_key === key), byPhone = found.find(p => p.phone === phone);
  const site = url.origin, device = /^[a-f0-9]{32}$/.test(b.device) ? b.device : "", net = await netMark(env, ip);

  /* One phone and one inbox per person. A mistyped phone or email can be put right by joining again, but only on the same device within a day,
     so nobody can change someone else's details. */
  const known = byPhone || byMail, mine = p => !!device && p.device === device && minutesSince(p.quiz_at || p.created_at) < 1440;
  if (known && !known.scent && !direct) {                         // already on the list another way (old launch page, WhatsApp, in person) and now did the quiz
    if (byPhone && byMail && byPhone.id !== byMail.id) return json({ error: "phone_used" }, 409);
    if (byMail && byMail.phone !== phone && !mine(byMail)) return json({ error: "other_phone" }, 409);   // same rule as below: nobody else changes the number (ticket 03)
    const p = await env.DB.prepare(`UPDATE people SET name=?1, phone=?2, country=?3, email=?4, email_key=?5, scent=?6, ranked=?7, dislikes=?8, agreed=?9, agreed_at=?10, quiz_at=?10,
      device=?11, net=?12, invited_by=COALESCE(invited_by, CASE WHEN ?13=code THEN NULL ELSE ?13 END), stopped_at=NULL, welcome_at=NULL, welcome_tries=0 WHERE id=?14 AND scent IS NULL RETURNING *`)
      .bind(name, phone, str(b.country, 2), email, key, scent, codes(b.ranked), codes(b.dislikes), agreed, now(), device || null, net, by || null, known.id).first();
    if (p) await welcome(env, p, site);
    return json({ ok: true });
  }
  if (byMail) {                                        // this email is already on the list
    // a new phone from someone else's browser could be anyone: keep the number, and the form says to message us (ticket 03)
    if (byMail.phone !== phone && !mine(byMail)) return json({ error: "other_phone" }, 409);
    if (byMail.stopped_at) await env.DB.prepare("UPDATE people SET stopped_at=NULL, agreed=?1, agreed_at=?2 WHERE id=?3").bind(agreed, now(), byMail.id).run();
    if (byMail.phone !== phone) {                                                                   // same browser within a day: a typo being fixed
      if (byPhone) return json({ error: "phone_used" }, 409);                                       // that phone belongs to someone else
      await env.DB.prepare("UPDATE people SET name=?1, phone=?2, country=?3, wa_welcome_at=NULL, wa_welcome_tries=0, wa_delivered_at=NULL, wa_failed_at=NULL WHERE id=?4")
        .bind(name, phone, str(b.country, 2), byMail.id).run();
      await welcome(env, { ...byMail, name, phone, stopped_at: null }, site, { mail: false });
    } else if (minutesSince(byMail.welcome_at) >= (mine(byMail) ? 2 : 60)) await welcome(env, { ...byMail, stopped_at: null }, site, { wa: false });   // joined again: send the email again
    return json({ ok: true });
  }
  if (byPhone) {
    if (!mine(byPhone)) return json({ error: "phone_used" }, 409);   // one phone, one place: no second sign up to earn money off
    const fixed = { ...byPhone, name, email, email_key: key, token: token() };
    await env.DB.prepare("UPDATE people SET name=?1, email=?2, email_key=?3, token=?4, agreed=?5, agreed_at=?6, stopped_at=NULL, welcome_at=NULL, welcome_tries=0 WHERE id=?7")
      .bind(name, email, key, fixed.token, agreed, now(), byPhone.id).run();
    await welcome(env, fixed, site, { wa: false });
    return json({ ok: true });
  }

  for (let i = 0; i < 6; i++) {
    const code = pick(4), t = token();
    const r = await env.DB.prepare(`INSERT OR IGNORE INTO people (name,phone,country,email,email_key,scent,ranked,dislikes,code,invited_by,token,agreed,agreed_at,created_at,quiz_at,device,net,source)
      VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?13,?17,?14,?15,?16) RETURNING *`)
      .bind(name, phone, str(b.country, 2), email, key, scent, direct ? null : codes(b.ranked), direct ? null : codes(b.dislikes), code, by || null, t, agreed, now(), device || null, net, by ? "friend" : direct ? "website" : "quiz", direct ? null : now()).first();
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
const visit = (p, want) => p.scent ? `Hi ENZIWA, I'm ${p.name}. My scent is ${SCENTS[p.scent][0]}. My code is ${p.code}. ${want}` : `Hi ENZIWA, I'm ${p.name}. ${want}`;
const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const waButton = (msg, label) => `<a class="b" href="${esc(wa(msg))}">${esc(label || "Message us on WhatsApp")}</a>`;
const shareLink = (p, site) => `${site}/find-your-scent/?from=${p.scent}&by=${p.code}`;

/* ---------- the two messages ---------- */
async function welcome(env, p, site, only = {}) {
  if (!p.scent) {                                      // joined without the quiz (ticket 02): no match to name, so the email asks for the quiz; no WhatsApp
    if (only.mail === false || !p.email) return;
    const ok = await send(env, p, site, "You're on the list. Now smell all 7 for free", [
      ["h", `You're on the list, ${p.name}.`],
      ["p", "Not sure which of our 7 scents is yours? Take the 1 minute quiz and we'll match you."],
      ["b", "Find your scent", `${site}/find-your-scent/`],
      ["h2", "Now smell all 7 scents"],
      ["card", "Come to us", `${LOCATION}. Monday to Friday, 9am to 5pm, from Monday 4 January. Free. Try them on your skin. More Kampala locations will be announced soon.`, "Tell us you're coming", wa(visit(p, "I want to come to MoTIV and smell all 7."))],
      ["card", "Order a scent pack", `Kampala only. 7 sample sachets, free. You pay the boda, ${BODA_RANGE}. Buy a bottle from us on WhatsApp and we take the boda fare off the price.`, "Order a scent pack", wa(visit(p, "Please send me a scent pack by boda."))]
    ]);
    await env.DB.prepare("UPDATE people SET welcome_at=CASE WHEN ?1 THEN ?2 ELSE welcome_at END, welcome_tries=welcome_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
    return;
  }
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
      ["card", "Come to us", `${LOCATION}. Monday to Friday, 9am to 5pm, from Monday 4 January. Free. Try them on your skin. More Kampala locations will be announced soon.`, "Tell us you're coming", wa(visit(p, "I want to come to MoTIV and smell all 7."))],
      ["card", "Order a scent pack", `Kampala only. 7 sample sachets, free. You pay the boda, ${BODA_RANGE}. Buy a bottle from us on WhatsApp and we take the boda fare off the price.`, "Order a scent pack", wa(visit(p, "Please send me a scent pack by boda."))]
    ]);
    await env.DB.prepare("UPDATE people SET welcome_at=CASE WHEN ?1 THEN ?2 ELSE welcome_at END, welcome_tries=welcome_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
  })());
  await Promise.all(jobs);
}
async function offer(env, p, site, only = {}) {
  if (!p.scent) return;                                // the money off message shares their scent, so it needs one
  const link = shareLink(p, site), jobs = [];
  if (only.wa !== false) jobs.push((async () => {
    const ok = await sendWA(env, p, "o", env.WA_OFFER_TEMPLATE, [p.name, link]);
    if (ok !== null) await env.DB.prepare("UPDATE people SET wa_offer_at=CASE WHEN ?1 THEN ?2 ELSE wa_offer_at END, wa_offer_tries=wa_offer_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
  })());
  if (only.mail !== false) jobs.push((async () => {
    const ok = await send(env, p, site, `Get up to ${formatK(MOST_OFF)} off your bottle`, [
      ["h", "Bring your friends. Pay less."],
      ["p", `${p.name}, this is your own link. For every friend who takes the quiz through it and joins the list, you get ${formatK(FRIEND_OFF)} ${CURRENCY_SHORT} off. The money off only counts when you order from us directly on WhatsApp.`],
      ["b", "Share on WhatsApp", `https://wa.me/?text=${encodeURIComponent(`My ENZIWA scent is ${SCENTS[p.scent][0]}. Which one suits you? ${link}`)}`],
      ["p", `Or copy your link: ${link}`],
      ["h2", "How it works"],
      ["p", `${Math.round(MOST_OFF / FRIEND_OFF)} friends is ${formatK(MOST_OFF)} off, so your ${VOLUME_ML} ml bottle is ${formatK(PRICE - MOST_OFF)} ${CURRENCY_SHORT} instead of ${formatK(PRICE)}.`],
      ["p", `${formatK(MOST_OFF)} is the most we take off one bottle. Bring more friends and the rest comes off your next bottle.`],
      ["p", "Each friend counts once."]
    ]);
    await env.DB.prepare("UPDATE people SET offer_at=CASE WHEN ?1 THEN ?2 ELSE offer_at END, offer_tries=offer_tries+1 WHERE id=?3").bind(ok ? 1 : 0, now(), p.id).run();
  })());
  await Promise.all(jobs);
}
async function sendWaiting(env) {
  const site = env.SITE, all = async (q, ...v) => (await env.DB.prepare(q).bind(...v).all()).results, canWA = !!env.YCLOUD_KEY, canMail = !!env.RESEND_KEY;
  if (canWA) for (const p of await all("SELECT * FROM people WHERE scent IS NOT NULL AND wa_welcome_at IS NULL AND wa_failed_at IS NULL AND stopped_at IS NULL AND wa_welcome_tries<?1 ORDER BY id LIMIT 5", MAX_TRIES)) await welcome(env, p, site, { mail: false });
  if (canMail) for (const p of await all(// no-scent rows only once their own welcome was tried and failed: people from the old launch page or before 20 Dec 2026 have 0 tries and stay quiet
    "SELECT * FROM people WHERE (scent IS NOT NULL OR welcome_tries>0) AND email IS NOT NULL AND welcome_at IS NULL AND stopped_at IS NULL AND welcome_tries<?1 ORDER BY id LIMIT 5", MAX_TRIES)) await welcome(env, p, site, { wa: false });
  if (env.OFFER_MESSAGES !== "on") return;
  const before = new Date(Date.now() - Number(env.OFFER_AFTER_HOURS || 24) * 3600e3).toISOString();
  if (canWA) for (const p of await all("SELECT * FROM people WHERE scent IS NOT NULL AND COALESCE(quiz_at,created_at)<?1 AND wa_welcome_at IS NOT NULL AND wa_failed_at IS NULL AND wa_offer_at IS NULL AND stopped_at IS NULL AND wa_offer_tries<?2 ORDER BY id LIMIT 5", before, MAX_TRIES)) await offer(env, p, site, { mail: false });
  if (canMail) for (const p of await all("SELECT * FROM people WHERE scent IS NOT NULL AND email IS NOT NULL AND welcome_at IS NOT NULL AND COALESCE(quiz_at,created_at)<?1 AND offer_at IS NULL AND stopped_at IS NULL AND offer_tries<?2 ORDER BY id LIMIT 5", before, MAX_TRIES)) await offer(env, p, site, { wa: false });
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
  const stop = `${site}/stop?t=${p.token}`;
  return post(env, { to: [p.email], subject, html: mailHtml(p, site, subject, parts, stop), text: mailText(parts, stop),
    headers: { "List-Unsubscribe": `<${stop}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } });
}
async function post(env, mail) {
  if (!env.RESEND_KEY) { console.warn("no RESEND_KEY: email not sent"); return false; }
  try {
    const r = await fetch(env.RESEND_URL || "https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${env.RESEND_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.MAIL_FROM, reply_to: env.MAIL_REPLY, ...mail })
    });
    if (!r.ok) console.error("email refused", r.status, (await r.text()).slice(0, 300));
    return r.ok;
  } catch (e) { console.error("email failed", e); return false; }
}
function mailHtml(p, site, subject, parts, stop) {
  const [, bg, ink] = SCENTS[p.scent] || ["", "#116B9E", "#F2EACF"], F = "font-family:Jost,'Century Gothic',Futura,Arial,sans-serif;", T = `${F}color:#173244;`;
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

/* ---------- the desk: TJ's page for the point of sale ---------- */
const HOW = { website: "Website, no quiz", quiz: "Did the quiz", friend: "Quiz, through a friend", "launch page": "Old launch page", whatsapp: "Messaged on WhatsApp", "in person": "Met in person", other: "Other" };
const COOKIE = "enziwa_desk", FRIEND = FRIEND_OFF, MOST = MOST_OFF;
async function desk(req, env, url) {
  const post_ = req.method === "POST";
  if (!post_ && req.method !== "GET") return new Response(null, { status: 405 });
  if (post_ && !fromOurPages(req, url)) return json({ error: "origin" }, 403);
  const go = (to, cookie) => new Response(null, { status: 303, headers: { Location: to, "Cache-Control": "no-store", ...(cookie ? { "Set-Cookie": cookie } : {}) } });
  const f = post_ ? new URLSearchParams((await req.text()).slice(0, 2000)) : url.searchParams, get = k => (f.get(k) || "").trim();

  if (url.pathname === "/desk/login" && post_) {                        // always the same answer, so it never tells who may sign in
    const email = get("email").toLowerCase(), who = await env.DB.prepare("SELECT * FROM desk_people WHERE email=?1").bind(email).first();
    if (who && minutesSince(who.mailed_at) >= 1) {
      const t = token();
      await env.DB.batch([
        env.DB.prepare("DELETE FROM desk_keys WHERE expires_at<?1").bind(now()),
        env.DB.prepare("INSERT INTO desk_keys (hash,kind,email,expires_at) VALUES (?1,'link',?2,?3)").bind(await sha(t), email, inMinutes(20)),
        env.DB.prepare("UPDATE desk_people SET mailed_at=?1 WHERE email=?2").bind(now(), email)]);
      const link = `${url.origin}/desk/in?t=${t}`;
      await post(env, { to: [email], subject: "Your ENZIWA desk link", text: `Open the desk: ${link}\n\nIt works once, for 20 minutes. If you did not ask for it, ignore this email.`,
        html: `<p style="font:16px/1.5 Arial,sans-serif"><a href="${esc(link)}">Open the ENZIWA desk</a></p><p style="font:14px/1.5 Arial,sans-serif">It works once, for 20 minutes. If you did not ask for it, ignore this email.</p>` });
    }
    return page("Check your email.", "If that address can use the desk, a link is on its way.", "");
  }
  if (url.pathname === "/desk/in") {
    const t = get("t"), ok = /^[a-f0-9]{32}$/.test(t);
    if (!post_) return page("ENZIWA desk", "Tap to open it on this phone.", `<form method="post"><input type="hidden" name="t" value="${ok ? t : ""}"><button>Open the desk</button></form>`);
    const k = ok && await env.DB.prepare("DELETE FROM desk_keys WHERE hash=?1 AND kind='link' AND expires_at>?2 RETURNING email").bind(await sha(t), now()).first();
    if (!k) return page("This link has expired.", "Ask for a new one.", `<a class="b" href="/desk">Back</a>`, 403);
    const s = token();
    await env.DB.prepare("INSERT INTO desk_keys (hash,kind,email,expires_at) VALUES (?1,'phone',?2,?3)").bind(await sha(s), k.email, inMinutes(90 * 1440)).run();
    return go("/desk", `${COOKIE}=${s}; Path=/desk; Max-Age=7776000; HttpOnly; SameSite=Lax${url.protocol === "https:" ? "; Secure" : ""}`);
  }

  const c = new RegExp(`(?:^|; *)${COOKIE}=([a-f0-9]{32})(?:;|$)`).exec(req.headers.get("Cookie") || "");
  const me = c && await env.DB.prepare("SELECT k.email FROM desk_keys k JOIN desk_people p ON p.email=k.email WHERE k.hash=?1 AND k.kind='phone' AND k.expires_at>?2").bind(await sha(c[1]), now()).first();
  if (!me) return post_ ? go("/desk") : page("ENZIWA desk", "Type your email and we send you a link.", `<form method="post" action="/desk/login"><input name="email" type="email" required autocomplete="email" aria-label="Email" placeholder="Email"><button>Send my link</button></form>`);

  if (post_) {
    const id = Number(get("id")) || 0, back = `/desk?id=${id}`;
    if (url.pathname === "/desk/use") {                                 // one statement, so two taps can never take off more than was earned
      const amount = Number(get("amount"));
      if (!Number.isInteger(amount) || amount <= 0 || amount > MOST) return go(back);
      const r = await env.DB.prepare("INSERT INTO uses (person_id,amount,used_at,by_email) SELECT id,?2,?3,?4 FROM money_off WHERE id=?1 AND left_over>=?2 AND NOT EXISTS (SELECT 1 FROM uses WHERE person_id=?1 AND used_at>?5) RETURNING id")
        .bind(id, amount, now(), me.email, inMinutes(-0.25)).first();
      return go(back + (r ? "&done=" + amount : ""));
    }
    if (url.pathname === "/desk/undo") await env.DB.prepare("DELETE FROM uses WHERE id=(SELECT MAX(id) FROM uses WHERE person_id=?1) AND used_at>?2").bind(id, inMinutes(-1440)).run();
    if (url.pathname === "/desk/friend") await env.DB.prepare("UPDATE people SET not_counted=1-not_counted WHERE id=?1 AND invited_by=(SELECT code FROM people WHERE id=?2)").bind(Number(get("friend")) || 0, id).run();
    return go(back);
  }
  if (url.pathname !== "/desk") return go("/desk");

  const K = n => `${n / 1000}K`, q = get("q").slice(0, 60), id = Number(get("id")) || 0;
  let body = "", list = [];
  if (id) list = (await env.DB.prepare("SELECT * FROM money_off WHERE id=?1").bind(id).all()).results;
  else if (q) {
    const d = q.replace(/\D/g, "").replace(/^(00)?(256)?0*/, "");      // 0773..., +256 773... and 773... all find the same person
    list = (await env.DB.prepare("SELECT * FROM money_off WHERE (?1<>'' AND phone LIKE '%'||?1) OR name LIKE '%'||?2||'%' OR code=?3 OR email=?4 ORDER BY id DESC LIMIT 20")
      .bind(d.length >= 6 ? d : "", q.replace(/[%_]/g, ""), q.toUpperCase(), q.toLowerCase()).all()).results;
  }
  if (list.length === 1) {
    const p = list[0], friends = (await env.DB.prepare("SELECT * FROM friends WHERE sharer_id=?1 ORDER BY id").bind(p.id).all()).results, bad = friends.filter(x => x.mark.startsWith("Same phone") && !x.not_counted).length;
    const last = await env.DB.prepare("SELECT * FROM uses WHERE person_id=?1 ORDER BY id DESC LIMIT 1").bind(p.id).first();
    const hid = `<input type="hidden" name="id" value="${p.id}">`, done = Number(get("done"));
    body = `${done ? `<p class="ok">${K(done)} marked as used.</p>` : ""}<h2>${esc(p.name)}</h2><p>${esc(p.phone)}<br>${p.scent ? esc(SCENTS[p.scent][0]) + ", joined" : "No quiz yet, joined"} ${p.created_at.slice(0, 10)}<br>${esc(HOW[p.source] || p.source)}</p>
<div class="big">${p.off_next_bottle > 0 ? `${K(p.off_next_bottle)} off this bottle` : "No money off"}</div>
<p>${p.friends} friend${p.friends === 1 ? "" : "s"} joined. Earned ${K(p.earned)}, used ${K(p.used)}, left ${K(p.left_over)}.</p>
${bad ? `<p class="warn">Check: ${bad} friend${bad === 1 ? "" : "s"} marked below.</p>` : ""}
${p.off_next_bottle > 0 ? `<form method="post" action="/desk/use">${hid}<input type="hidden" name="amount" value="${p.off_next_bottle}"><button>Mark ${K(p.off_next_bottle)} as used</button></form>` : ""}
${last && minutesSince(last.used_at) < 1440 ? `<form method="post" action="/desk/undo">${hid}<button class="s">Undo the last ${K(last.amount)}</button></form>` : ""}
${friends.map(x => `<div class="fr${x.not_counted ? " off" : ""}"><div><b>${esc(x.name)}</b> ${esc(x.phone)}${x.mark ? `<br><span class="${x.mark.startsWith("Same phone") ? "warn" : ""}">${esc(x.mark)}</span>` : ""}</div><form method="post" action="/desk/friend">${hid}<input type="hidden" name="friend" value="${x.id}"><button class="s">${x.not_counted ? "Count" : "Don't count"}</button></form></div>`).join("")}`;
  } else if (list.length) body = list.map(p => `<a class="fr" href="/desk?id=${p.id}"><div><b>${esc(p.name)}</b> ${esc(p.phone)}</div><div>${p.off_next_bottle > 0 ? K(p.off_next_bottle) + " off" : ""}</div></a>`).join("");
  else if (q || id) body = "<p>Nobody found. Try their WhatsApp number.</p>";
  else {
    const n = await env.DB.prepare("SELECT COUNT(*) AS a, COALESCE(SUM(created_at>?1),0) AS w, COALESCE(SUM(invited_by IS NOT NULL),0) AS f FROM people").bind(inMinutes(-7 * 1440)).first();
    const g = (await env.DB.prepare("SELECT source, COUNT(*) AS c FROM people GROUP BY source ORDER BY c DESC").all()).results;
    body = `<p>${n.a} on the list. ${n.w} joined in the last 7 days. ${n.f} came through a friend.</p>${g.map(x => `<div class="fr"><div>${esc(HOW[x.source] || x.source)}</div><div>${x.c}</div></div>`).join("")}`;
  }
  return page("ENZIWA desk", "", `<form method="get" action="/desk"><input name="q" value="${esc(q)}" aria-label="WhatsApp number or name" placeholder="WhatsApp number or name" autocomplete="off"><button>Look up</button></form><section>${body}</section>`);
}

/* ---------- small things ---------- */
const inMinutes = n => new Date(Date.now() + n * 60000).toISOString();
async function sha(t) { return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, "0")).join(""); }
/* a scrambled mark for an internet connection: the same connection gives the same mark, and the address itself is never stored */
async function netMark(env, ip) {
  await env.DB.prepare("INSERT OR IGNORE INTO settings (k,v) VALUES ('salt',?1)").bind(token()).run();
  return (await sha((await env.DB.prepare("SELECT v FROM settings WHERE k='salt'").first()).v + ip)).slice(0, 16);
}
function page(title, line, extra, status = 200) {   // title must already be safe. Referrer same-origin, not no-referrer: with no-referrer Chrome posts these forms with "Origin: null" and the Origin check refuses them (19 Dec 2026); same-origin still keeps the ?t= links from other sites
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="referrer" content="same-origin"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ENZIWA</title>
<style>@font-face{font-family:"Jost";font-style:normal;font-weight:300 700;font-display:swap;src:url(/assets/jost-latin.woff2) format("woff2")}
body{margin:0;min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;background:#11699D;color:#F2EACF;font:400 18px/1.4 Jost,system-ui,sans-serif;text-align:center}
main{max-width:460px;width:100%;box-sizing:border-box;padding:24px}img{width:190px;margin-bottom:44px}h1{font-weight:300;font-size:34px;line-height:1.15;margin:0 0 12px;overflow-wrap:anywhere}p{margin:0 0 26px}
.b,button{display:block;box-sizing:border-box;width:100%;margin:0 0 12px;padding:15px;background:#F2EACF;color:#0F5F8E;border:0;font:500 17px/1.2 Jost,system-ui,sans-serif;text-decoration:none;cursor:pointer}
input{display:block;box-sizing:border-box;width:100%;margin:0 0 12px;padding:14px;background:transparent;color:inherit;border:1px solid #F2EACF;border-radius:0;font:400 18px/1.2 Jost,system-ui,sans-serif}input::placeholder{color:inherit;opacity:.6}
section{margin-top:28px}h2{font-weight:400;font-size:28px;margin:0 0 4px}.big{font-size:32px;border:1px solid #F2EACF;padding:16px;margin:0 0 16px}.warn{color:#FFD27A}.ok{border-bottom:1px solid #F2EACF;padding-bottom:12px}
.fr{display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left;font-size:16px;padding:12px 0;border-top:1px solid rgba(242,234,207,.35);color:inherit;text-decoration:none}.fr.off>div{opacity:.5;text-decoration:line-through}.fr form{flex:none}
button.s{width:auto;margin:0 auto 16px;padding:9px 14px;background:transparent;color:inherit;border:1px solid #F2EACF;font-size:15px}.fr button.s{margin:0}</style></head>
<body><main><a href="/"><img src="/assets/email-logo-cream.png" alt="ENZIWA"></a><h1>${title}</h1>${line ? `<p>${esc(line)}</p>` : ""}${extra}</main></body></html>`,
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
