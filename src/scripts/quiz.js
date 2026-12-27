/* =====================================================================
   ALL QUIZ DATA LIVES HERE. Edit text, points and images in this block.
   Points are written as { CODE: points }. Codes are TO VZ RO OP OD TR SS.
   For picture tiles (style step), set img to a file path or web address to
   swap the placeholder colour block for a real photo.
   Each scent's trait, line and result pictures (its scene sky, wide and tall)
   come from src/data/scents.json.
   Paths are relative to this file (the lab folder). Clear a style-step path to fall
   back to a plain colour block.
   ===================================================================== */

/* Step order. Always five steps. To put the dislike step first, swap the
   first two entries: ["dislike","style","presence","random","duel"].
   style    = the photo step, it sets the lane whenever it comes
   dislike  = the "can't stand" step, adds no points
   presence = the lane's "You walk in" style question (needs style before it)
   random   = one question at random: lane scene, or version 1, or version 2
   duel     = the last two-way choice */
const ORDER = ["style","dislike","presence","random","duel"];

const SCENTS = window.__QUIZ_DATA__.scents;
const QUIZ_ASSETS = window.__QUIZ_DATA__.assets;

const QUIZ = {
  /* STYLE (photo step): everyone. The answer sets the lane. tint and ink are the placeholder block colours. */
  style:{ title:"Which look is most you?", answers:[
    {text:"Light &\u00a0Free", pos:"62% 50%",        lane:"A", pts:{OD:1,TO:1},       img:QUIZ_ASSETS.laneA, tint:"#E4DEC9", ink:"#F2EACF"},
    {text:"Glamour &\u00a0Passion", pos:"45% 50%", lane:"B", pts:{RO:1,VZ:1,OP:2},       img:QUIZ_ASSETS.laneB, tint:"#8E1B2B", ink:"#F2EACF"},
    {text:"Elegance &\u00a0Power", pos:"37% 50%",      lane:"C", pts:{TR:1,OP:1,OD:1},       img:QUIZ_ASSETS.laneC, tint:"#1B1B1F", ink:"#F2EACF"},
    {text:"Individual &\u00a0Effortless", pos:"65% 50%",             lane:"D", pts:{TO:1,VZ:1,RO:1},  img:QUIZ_ASSETS.laneD, tint:"#D9A441", ink:"#F2EACF"}
  ]},

  /* DISLIKE step (TJ, 12 Dec): a checklist. Tick any number of smells; "No, I like them all" clears the
     other ticks (and a smell untick it). Next only moves on when pressed. No points. Every ticked group flags the scents it covers. */
  dislike:{ title:"Is there a smell you don't like?", next:"Next",
    groups:{
      sweet: {text:"Too sweet",  covers:["VZ","OP"]},
      smoky: {text:"Smoky",      covers:["OP","TR"]},
      flowery:{text:"Flowery",   covers:["OD","SS"]},
      fruity:{text:"Fruity",     covers:["SS","TO","RO"]},
      none:  {text:"No, I like them all", covers:[], exclusive:true}
    } },

  /* PRESENCE: depends on lane */
  presence:{
    A:{ title:"How do you want people to feel around you?", answers:[
      {text:"Fresh", pts:{OD:3}},
      {text:"Happy", pts:{SS:3}},
      {text:"Relaxed", pts:{TO:3}},
      {text:"Close to me", pts:{TO:2,VZ:1}} ]},
    B:{ title:"You walk into a room. What happens?", answers:[
      {text:"Everyone looks", pts:{RO:3}},
      {text:"I get the best seat", pts:{VZ:3}},
      {text:"The room goes quiet", pts:{TR:3}},
      {text:"Nobody forgets me", pts:{OP:3}} ]},
    C:{ title:"When you leave, what do people say?", answers:[
      {text:"\u201CWho was that?\u201D", pts:{TR:3}},
      {text:"\u201CI can't forget them.\u201D", pts:{OP:3}},
      {text:"\u201CSo calm.\u201D", pts:{OD:3}},
      {text:"\u201CThey look rich.\u201D", pts:{TR:2,RO:2}} ]},
    D:{ title:"What do your friends call you?", answers:[
      {text:"The fun one", pts:{SS:3}},
      {text:"The sweet one", pts:{TO:3}},
      {text:"The spoiled one", pts:{VZ:3}},
      {text:"The star",                                 pts:{RO:3}} ]}
  },

  /* SCENE: the lane's scene question. One of the three options for the random step. */
  scene:{
    A:{ title:"Pick a morning.", answers:[
      {text:"Dew on the grass before anyone is awake",     pts:{OD:3}},
      {text:"A balcony, bright sun, music on",             pts:{SS:3}},
      {text:"Warm bed, clean sheets, no alarm",            pts:{TO:3}},
      {text:"Fresh flowers from the market, still wet",    pts:{SS:2,OD:1}} ]},
    B:{ title:"Pick your perfect evening.", answers:[
      {text:"A red carpet, cameras flashing",              pts:{RO:3}},
      {text:"Dinner for two, candles, no rush",            pts:{VZ:3}},
      {text:"A party where everyone knows my name",        pts:{OP:3}},
      {text:"A private lounge with a few good people",     pts:{TR:3}} ]},
    C:{ title:"Pick a way to end the night.", answers:[
      {text:"A leather chair, low light, a good drink",              pts:{TR:3}},
      {text:"A fire outside, wood smoke and something sweet",        pts:{OP:3}},
      {text:"A slow walk home in the cool air",                      pts:{OD:3}},
      {text:"The back seat, city lights going by",                   pts:{TR:2,RO:1}} ]},
    D:{ title:"It's Saturday. Where are you?", answers:[
      {text:"On a rooftop, music and a view",                  pts:{SS:3}},
      {text:"In a garden with my favourite people",            pts:{TO:3}},
      {text:"Being looked after. Spa, brunch, the works",      pts:{VZ:3}},
      {text:"Out, dressed up, nowhere I have to be",           pts:{RO:3}} ]}
  },

  /* WORKS HARD: two versions. The other two options for the random step. */
  q4:[
    { title:"Where will you wear it most?", answers:[
      {text:"Every day, in the heat", pts:{OD:2,SS:2}},
      {text:"Work, then out after", pts:{SS:2,TO:1}},
      {text:"On a date", pts:{VZ:2,RO:1,TO:1}},
      {text:"A big night out", pts:{OP:2,TR:2,RO:2}} ]},
    { title:"Someone notices your scent. What do you want them to do?", answers:[
      {text:"Lean in closer",             pts:{TO:2,VZ:2}},
      {text:"Ask what I'm wearing",       pts:{OD:2,SS:2}},
      {text:"Remember it tomorrow",       pts:{OP:2,RO:2}},
      {text:"Say nothing. Just look",     pts:{TR:3}} ]}
  ]
};

/* THE DUEL. Two statements per scent, one at random. The chosen one gets +DUEL_POINTS. */
const DUEL_TITLE = "Last one. Which is more you?";
const DUEL_POINTS = 3;
/* Ticking a dislike group takes DISLIKE_PENALTY points off each scent it covers, once per scent (never twice). It is a nudge, not a ban. */
const DISLIKE_PENALTY = 2;
const QUIZ_STATEMENTS = window.__QUIZ_DATA__.statements;

/* ENDING TEXT */
const TXT = {
  /* Screen R. No mention of samples before the form is submitted. */
  eyebrow:"Your match, out of our 7 scents",
  hook:"Did we get it right? There's only one way to know.",
  list:"Join the Priority List and we'll show you where to smell all 7 for free.",
  cta:"Join",
  /* Screen F */
  form:{ heading:"The Priority List", joinLine:"Be first for discounts, offers and new releases.", line:"Our first batch is here. Join the Priority List for discounts, offers and new releases.",
         emailLabel:"Email", button:"Join", sending:"Joining...",
         agree:"By joining, you agree to get messages from ENZIWA on WhatsApp and email. You can stop them any time.",
         used:"This WhatsApp number is already on the list. Use the email you joined with.",
         otherPhone:"This email is already on the list with another WhatsApp number. To change it, message us on WhatsApp.",
         phoneAbroad:c=>`This doesn't look like a ${c} number. Pick your country, or start with + and your country code.`,
         failed:"That did not go through. Please check your connection and tap Join again." },
  /* Screen T (17 Dec 2026, TJ): one job only. The screen itself says where to smell the scents, so nobody waits for an answer; WhatsApp is only for booking, with her message already written. */
  thanks:{ in:"You're on the list", ask:"Now smell all 7 scents for free.",
         next:`Come to us: ${window.__QUIZ_DATA__.location}. Monday to Friday, 9am to 5pm, from Monday 4 January. More Kampala locations will be announced soon.`,
         pack:"Or order a scent pack: 7 sample sachets, free. We send it by boda in Kampala and you pay the boda. Buy a bottle from us on WhatsApp and we take the boda fare off the price.",
         open:"Book on WhatsApp", spam:"We've also emailed you the details.", fix:"Wrong number or email? Change it",
         msg:(name,scent)=>`Hi ENZIWA, I'm ${name}. My match is ${scent}. I'd like to smell all 7 scents.`,
         msgJoin:name=>`Hi ENZIWA, I'm ${name}. I'd like to smell all 7 scents.` }   /* joined from the pop-up without the quiz: no match to name; the email asks them to take the quiz */
};
const WA_CHAT = `https://wa.me/${window.__QUIZ_DATA__.whatsapp}?text=`;   /* opens the chat with ENZIWA, message written */
/* a random mark kept in this browser, so the same phone joining many times can be noticed, and a typing mistake can be put right */
const DEVICE = (()=>{ try{ let d=localStorage.getItem("enziwa-device"); if(!/^[a-f0-9]{32}$/.test(d||"")){ d=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,"0")).join(""); localStorage.setItem("enziwa-device",d); } return d; }catch(e){ return ""; } })();

/* ===================== end of editable data ===================== */

const CODES = Object.keys(SCENTS);
const LANE_NAMES = {A:"Lane A: White linen", B:"Lane B: Red and velvet", C:"Lane C: All black", D:"Lane D: Bright colour and gold"};
const STEP_LABELS = {style:"Style photos", dislike:"Can't stand", presence:"Presence question (by lane)", random:"One question at random (lane scene, or version 1, or version 2)", duel:"The duel"};
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const FROM = SCENTS[params.get("from")] ? params.get("from") : null;
const JOIN = params.get("join")==="1";   /* from the pop-up's Join the list: the form alone, no quiz (the lead is marked direct) */
const BY = (params.get("by")||"").toUpperCase().replace(/[^A-Z2-9]/g,"").slice(0,4);  /* the code of the friend who sent this link */
/* Joining the list. The form sends one lead as JSON to this address on our own site, which Cloudflare will answer (it saves the lead, makes the
   person's own share code and sends the welcome on WhatsApp and by email). Nothing answers it on the GitHub test site or on a laptop, so there the form moves on without sending. */
const JOIN_URL = "../api/join";
const TEST_SITE = /(^|\.)github\.io$/.test(location.hostname);
async function sendLead(lead){
  if(TEST_SITE) return true;
  try{ const r = await fetch(JOIN_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(lead)}); if(r.status===409){ const e=(await r.json().catch(()=>({}))).error; return e==="other_phone" ? "other_phone" : "used"; } return r.ok; }
  catch(e){ return false; }
}
/* Phone numbers (17 Dec 2026, TJ): a country picker and a separate number box. Whatever way it is typed, it is saved one way, +256773344075,
   so the same phone cannot join twice. The first line is the short list at the top of the picker; the names come from the browser. */
const DIAL_TOP = "UG256 KE254 TZ255 RW250 SS211 CD243 GB44 US1 AE971 NG234 ZA27";
const DIAL_ALL = "AF93 AL355 DZ213 AS1684 AD376 AO244 AI1264 AG1268 AR54 AM374 AW297 AU61 AT43 AZ994 BS1242 BH973 BD880 BB1246 BY375 BE32 BZ501 BJ229 BM1441 BT975 BO591 BA387 BW267 BR55 VG1284 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1345 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1767 DO1809 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1473 GP590 GU1671 GT502 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IL972 IT39 JM1876 JP81 JO962 KZ7 KI686 XK383 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 MX52 FM691 MD373 MC377 MN976 ME382 MS1664 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 KP850 MK389 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1787 QA974 RE262 RO40 RU7 KN1869 LC1758 VC1784 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SX1721 SK421 SI386 SB677 SO252 KR82 ES34 LK94 SD249 SR597 SE46 CH41 SY963 TW886 TJ992 TH66 TL670 TG228 TO676 TT1868 TN216 TR90 TM993 TC1649 UA380 UY598 UZ998 VU678 VE58 VN84 YE967 ZM260 ZW263";
const DIAL = {}; (DIAL_TOP+" "+DIAL_ALL).split(" ").forEach(x=>{ DIAL[x.slice(0,2)]=x.slice(2); });
const PHONE_LEN = {UG:9,KE:9,TZ:9,RW:9,SS:9,CD:9,GB:10,US:10,CA:10,NG:10,ZA:9,AE:9};   /* digits after the country code, where we are sure */
const KEEP_ZERO = {IT:1,CI:1,CG:1,SM:1};   /* the 0 is part of the number in these countries */
const countryName = (()=>{ let n; try{ n=new Intl.DisplayNames(["en"],{type:"region"}); }catch(e){} return c=>{ try{ return n?n.of(c):c; }catch(e){ return c; } }; })();
function dialOptions(sel){
  const o = c=>`<option value="${c}"${c===sel?" selected":""}>${esc(countryName(c))} +${DIAL[c]}</option>`, top = DIAL_TOP.split(" ").map(x=>x.slice(0,2));
  const rest = Object.keys(DIAL).filter(c=>!top.includes(c)).sort((a,b)=>countryName(a).localeCompare(countryName(b)));
  const g = (l,cs)=>`<optgroup label="${l}">${cs.map(o).join("")}</optgroup>`;
  return g("Common",top)+g("All other countries",rest);
}
/* a number typed or pasted with its own country code (+44..., 0044...) picks the country by itself */
function readPhone(cc, v){
  let d = v.replace(/\D/g,"");
  if(/^\s*\(?\+/.test(v) || d.startsWith("00")){
    if(d.startsWith("00")) d = d.slice(2);
    if(!d.startsWith(DIAL[cc])){ const hit = Object.keys(DIAL).filter(c=>d.startsWith(DIAL[c])).sort((a,b)=>DIAL[b].length-DIAL[a].length)[0]; if(!hit) return {cc, num:d}; cc = hit; }
    d = d.slice(DIAL[cc].length);
  } else if(d.startsWith(DIAL[cc]) && d.length>=11 && d.length-DIAL[cc].length>=9) d = d.slice(DIAL[cc].length);
  if(!KEEP_ZERO[cc]) d = d.replace(/^0+/,"");
  return {cc, num:d};
}
function tidyPhone(cc, v){
  const r = readPhone(cc,v), full = DIAL[r.cc]+r.num, need = PHONE_LEN[r.cc];
  if(need ? r.num.length!==need : (r.num.length<6||full.length<8||full.length>15)) return "";
  return "+"+full;
}


/* ---------- start screen art (from the home page): logo, bottle, and the moving blue background ---------- */
const LOGO = `<svg viewBox="0 0 817.72 197" role="img" aria-label="ENZIWA"><path fill="currentColor" fill-rule="evenodd" d="M89.00 71.00 L8.00 71.00 L8.00 8.00 L97.00 8.00 L97.00 0.00 L0.00 0.00 L0.00 197.00 L97.00 197.00 L97.00 189.00 L8.00 189.00 L8.00 114.00 L89.00 114.00 Z M8.00 106.00 L8.00 79.00 L81.00 79.00 L81.00 106.00 Z M533.19 173.46 L465.93 0.00 L456.82 0.00 L533.20 197.00 L571.92 96.88 L611.00 197.00 L685.87 0.00 L676.78 0.00 L610.89 173.35 L576.46 85.14 L609.39 0.00 L534.11 0.00 L567.34 85.15 Z M597.18 8.00 L571.89 73.41 L546.36 8.00 Z M243.50 172.47 L127.67 0.00 L126.00 0.00 L126.00 197.00 L134.00 197.00 L134.00 151.23 L179.46 91.47 L250.33 197.00 L251.50 197.00 L251.50 0.00 L243.50 0.00 Z M134.00 23.78 L174.45 84.02 L134.00 137.19 Z M387.32 8.00 L355.76 61.63 L354.15 60.94 L353.34 60.63 L352.41 60.28 L351.59 60.01 L350.64 59.71 L349.80 59.47 L348.84 59.21 L347.99 59.01 L347.02 58.80 L346.17 58.64 L345.19 58.48 L344.33 58.35 L343.34 58.23 L342.47 58.15 L341.48 58.08 L340.49 58.03 L339.62 58.00 L338.75 58.00 L337.76 58.02 L336.76 58.06 L335.90 58.12 L334.91 58.21 L334.04 58.30 L333.06 58.44 L332.20 58.58 L331.22 58.75 L330.37 58.93 L329.52 59.12 L328.56 59.37 L327.72 59.60 L326.77 59.89 L325.94 60.16 L325.01 60.49 L324.08 60.85 L323.27 61.18 L322.36 61.58 L321.57 61.94 L320.02 62.72 L319.15 63.20 L318.39 63.63 L317.65 64.09 L316.81 64.62 L315.99 65.17 L315.28 65.68 L314.58 66.19 L313.79 66.80 L313.02 67.43 L312.36 68.00 L311.62 68.66 L310.98 69.25 L310.27 69.95 L309.67 70.57 L308.99 71.30 L308.41 71.95 L307.77 72.71 L307.23 73.39 L306.69 74.08 L306.10 74.88 L305.60 75.59 L305.05 76.41 L304.52 77.25 L304.07 78.00 L303.58 78.86 L303.17 79.63 L302.39 81.18 L301.97 82.09 L301.63 82.89 L301.30 83.69 L300.95 84.62 L300.62 85.56 L300.35 86.39 L300.07 87.34 L299.84 88.18 L299.60 89.14 L299.40 89.99 L299.21 90.96 L299.05 91.82 L298.92 92.68 L298.79 93.67 L298.68 94.65 L298.61 95.52 L298.56 96.39 L298.52 97.38 L298.50 98.25 L298.51 99.25 L298.53 100.11 L298.58 101.11 L298.65 101.97 L298.75 102.96 L298.85 103.83 L298.99 104.81 L299.16 105.79 L299.33 106.64 L299.54 107.62 L299.74 108.46 L300.00 109.42 L300.24 110.26 L300.54 111.20 L300.83 112.03 L301.17 112.96 L301.49 113.77 L302.18 115.37 L302.60 116.26 L302.99 117.04 L303.40 117.81 L303.88 118.68 L304.33 119.43 L304.85 120.27 L305.33 121.00 L305.89 121.82 L306.40 122.53 L307.00 123.32 L307.54 124.00 L308.17 124.76 L308.74 125.42 L309.41 126.16 L310.01 126.78 L310.72 127.49 L311.44 128.17 L312.08 128.76 L312.83 129.41 L313.50 129.96 L314.91 131.05 L276.10 197.00 L401.00 197.00 L401.00 189.00 L290.09 189.00 L321.78 135.15 L322.59 135.53 L323.50 135.92 L324.31 136.24 L325.24 136.59 L326.06 136.88 L327.01 137.18 L327.84 137.43 L328.80 137.69 L329.64 137.90 L330.61 138.12 L331.46 138.29 L332.44 138.47 L333.43 138.61 L334.29 138.73 L335.28 138.83 L336.14 138.90 L337.14 138.96 L338.01 138.99 L339.00 139.00 L339.87 138.99 L340.74 138.96 L341.73 138.91 L342.72 138.83 L343.71 138.73 L344.57 138.61 L345.56 138.47 L346.41 138.32 L347.39 138.12 L348.36 137.90 L349.20 137.69 L350.16 137.43 L350.99 137.18 L351.94 136.88 L352.76 136.59 L353.69 136.24 L354.50 135.92 L355.41 135.53 L356.20 135.16 L357.10 134.73 L357.87 134.33 L358.64 133.92 L359.50 133.43 L360.35 132.91 L361.19 132.38 L361.91 131.90 L362.72 131.32 L363.42 130.81 L364.21 130.20 L364.88 129.65 L365.64 129.00 L366.38 128.34 L367.02 127.75 L367.73 127.05 L368.33 126.43 L369.01 125.70 L369.59 125.05 L370.23 124.29 L370.77 123.61 L371.38 122.82 L371.90 122.12 L372.40 121.41 L372.95 120.59 L373.48 119.75 L373.93 119.00 L374.42 118.14 L374.83 117.37 L375.23 116.60 L375.66 115.70 L376.03 114.91 L376.42 114.00 L376.74 113.19 L377.09 112.26 L377.38 111.44 L377.68 110.49 L377.93 109.66 L378.19 108.70 L378.40 107.86 L378.62 106.89 L378.79 106.04 L378.97 105.06 L379.11 104.07 L379.23 103.21 L379.33 102.22 L379.40 101.36 L379.46 100.36 L379.49 99.49 L379.50 98.50 L379.49 97.63 L379.46 96.76 L379.41 95.77 L379.33 94.78 L379.23 93.79 L379.11 92.93 L378.97 91.94 L378.79 90.96 L378.62 90.11 L378.40 89.14 L378.19 88.30 L377.93 87.34 L377.68 86.51 L377.38 85.56 L377.09 84.74 L376.74 83.81 L376.42 83.00 L376.03 82.09 L375.66 81.30 L375.23 80.40 L374.83 79.63 L374.42 78.86 L373.93 78.00 L373.48 77.25 L372.95 76.41 L372.40 75.59 L371.90 74.88 L371.31 74.08 L370.77 73.39 L370.23 72.71 L369.59 71.95 L369.01 71.30 L368.33 70.57 L367.73 69.95 L367.02 69.25 L366.38 68.66 L365.64 68.00 L364.98 67.43 L364.21 66.80 L363.42 66.19 L362.68 65.65 L401.32 0.00 L277.00 0.00 L277.00 8.00 Z M371.49 99.10 L371.43 100.69 L371.28 102.28 L371.06 103.86 L370.75 105.43 L370.38 106.98 L369.92 108.51 L369.39 110.01 L368.79 111.49 L368.12 112.93 L367.38 114.35 L366.56 115.72 L365.69 117.05 L364.74 118.34 L363.74 119.58 L362.68 120.77 L361.55 121.90 L360.38 122.98 L359.15 124.00 L357.88 124.96 L356.56 125.85 L355.19 126.68 L353.79 127.44 L352.35 128.13 L350.88 128.75 L349.38 129.30 L347.86 129.77 L346.32 130.17 L344.75 130.49 L343.18 130.73 L341.59 130.90 L340.00 130.98 L338.40 130.99 L336.81 130.93 L335.22 130.78 L333.64 130.56 L332.07 130.25 L330.52 129.88 L328.99 129.42 L327.49 128.89 L326.01 128.29 L324.57 127.62 L323.15 126.88 L321.78 126.06 L320.45 125.19 L319.16 124.24 L317.92 123.24 L316.73 122.18 L315.60 121.05 L314.52 119.88 L313.50 118.65 L312.54 117.38 L311.65 116.06 L310.82 114.69 L310.06 113.29 L309.37 111.85 L308.75 110.38 L308.20 108.88 L307.73 107.36 L307.33 105.82 L307.01 104.25 L306.77 102.68 L306.60 101.09 L306.52 99.50 L306.51 97.90 L306.57 96.31 L306.72 94.72 L306.94 93.14 L307.25 91.57 L307.62 90.02 L308.08 88.49 L308.61 86.99 L309.21 85.51 L309.88 84.07 L310.62 82.65 L311.44 81.28 L312.31 79.95 L313.26 78.66 L314.26 77.42 L315.32 76.23 L316.45 75.10 L317.62 74.02 L318.85 73.00 L320.12 72.04 L321.44 71.15 L322.81 70.32 L324.21 69.56 L325.65 68.87 L327.12 68.25 L328.62 67.70 L330.14 67.23 L331.68 66.83 L333.25 66.51 L334.82 66.27 L336.41 66.10 L338.00 66.02 L339.60 66.01 L341.19 66.07 L342.78 66.22 L344.36 66.44 L345.93 66.75 L347.48 67.12 L349.01 67.58 L350.51 68.11 L351.99 68.71 L353.43 69.38 L354.85 70.12 L356.22 70.94 L357.55 71.81 L358.84 72.76 L360.08 73.76 L361.27 74.82 L362.40 75.95 L363.48 77.12 L364.50 78.35 L365.46 79.62 L366.35 80.94 L367.18 82.31 L367.94 83.71 L368.63 85.15 L369.25 86.62 L369.80 88.12 L370.27 89.64 L370.67 91.18 L370.99 92.75 L371.23 94.32 L371.40 95.91 L371.48 97.50 Z M436.00 197.00 L436.00 0.00 L428.00 0.00 L428.00 197.00 Z M678.36 197.00 L711.69 109.00 L775.66 109.00 L808.64 197.00 L817.72 197.00 L743.89 0.00 L669.27 197.00 Z M725.33 73.00 L743.85 24.11 L762.17 73.00 Z M722.30 81.00 L765.17 81.00 L772.66 101.00 L714.72 101.00 Z"/></svg>`;
const BODY_IMG = QUIZ_ASSETS.body;
const CAPS_IMG = QUIZ_ASSETS.caps;
const CAP = {w:142,h:102,x:134,y:8};
const PATTERN = QUIZ_ASSETS.pattern;
/* the turning bottle: one still glass picture, 24 turns of the gold sprayer (and 3 of it pressed down), and the label wrapped round the glass.
   phi is the turn in radians; 0 faces the viewer. The scent name changes while the label is round the back. */
/* RESULT_FIT (TJ, 12 Dec): how each scene fills the whole result screen. tall = phones and upright screens (width/height under 0.9),
   wide = computers. w,h: the picture's size. head: how far down the picture the highest head starts (tall values and midX
   are the main site's BL head and midX; wide values measured on the pictures). midX: the couple's middle, kept on the screen's
   middle. keepR: the right edge of the people, kept on screen. bx: where the bottle stands, as a share of the picture's width,
   clear of the faces (computers). Phones: the bottle stands large in the band under the name, its middle at bc (share of the
   screen width), and the heads start just under its base; face is how far below head the lowest face ends (share of the picture
   height), so the faces always stay above the words at the foot. ink: "dark" puts navy words on a light top (pale wall or sky), otherwise cream words. */
const RESULT_FIT = {
  TO:{tall:{w:1440,h:2560,head:0.400,face:.08,bc:0.5}, wide:{w:3840,h:2143,head:0.20,keepR:0.875,bx:0.40}},
  VZ:{tall:{w:1880,h:3368,head:0.451,midX:0.53,face:.10,bc:0.5,ink:"dark"}, wide:{w:3455,h:1846,head:0.232,bx:0.60,ink:"dark"}},
  RO:{tall:{w:1800,h:3400,head:0.412,face:.06,bc:0.5}, wide:{w:4140,h:2343,head:0.335,bx:0.46}},
  OP:{tall:{w:1080,h:2160,head:0.440,face:.09,bc:0.5}, wide:{w:2048,h:1143,head:0.345,keepR:0.955,bx:0.52}},
  OD:{tall:{w:1536,h:2752,head:0.480,face:.10,bc:0.5,ink:"dark",fg:QUIZ_ASSETS.odFgTall},
      wide:{w:2752,h:1536,head:0.200,bx:0.47,ink:"dark",fg:QUIZ_ASSETS.odFg}},
  TR:{tall:{w:2178,h:4852,head:0.452,midX:0.4875,face:.15,bc:0.5}, wide:{w:3584,h:2016,head:0.300,bx:0.88}},
  SS:{tall:{w:2144,h:3072,head:0.440,midX:0.541,face:.10,bc:0.5}, wide:{w:3615,h:2067,head:0.330,bx:0.13}}
};
const RESULT_MAXZOOM = 1.15;   /* the picture may be enlarged this much past a plain cover fit, to lift the heads up to the name */
const SPIN_PER = 4.8, SPIN_TURN = 1.5, SPRAY_AT = 1.8, SPRAY_END = 2.7;   /* seconds: one name's time, and how much of it is the turn */
const Bottle = (function(){
  const load = src => { const i=new Image(); i.src=src; return i; }, cache={};
  const body = JOIN ? new Image() : load(BODY_IMG), caps = JOIN ? new Image() : load(CAPS_IMG);
  /* the real printed label (16 Dec 2026): a clear sticker, black ink only. The ink comes from the main site's masks (white ink on black,
     377 x 633 picture at 2x). Measured against the main site bottle (body x 87..288, ink x 100..276.5 and y 303..456, foot at y 530):
     the ink is 0.88 of the body's width, so it reaches asin(.88) = 1.08 rad round the glass. On this 408 x 938 glass (body x 18..389, foot y 915, 1.846 times the size)
     the same proportions put the ink at y 496..778 before the 10 percent shrink about its own centre (16 Dec, TJ: the glass walls here are thicker); the shrink is the /.9 below, so the ink now ends at 0.79 of the body width. LAB_ROWS: the part of the mask used, a little wider than the ink, and the quiz rows it fills. */
  const SLUG=Object.fromEntries(Object.entries(SCENTS).map(([c,s])=>[c,s.slug]));
  const masks={};
  const prebuildQueue=[];
  let prebuildBusy=false;
  function pumpPrebuild(){
    if(prebuildBusy||!prebuildQueue.length) return;
    prebuildBusy=true;
    const next=()=>{ prebuildBusy=false; const code=prebuildQueue.shift(); if(code&&!cache[code]) label(code); if(prebuildQueue.length) pumpPrebuild(); };
    if(window.requestIdleCallback) requestIdleCallback(next,{timeout:1200});
    else setTimeout(next,80);
  }
  function enqueuePrebuild(code){ if(cache[code]||prebuildQueue.includes(code)) return; prebuildQueue.push(code); pumpPrebuild(); }
  function warmLabels(){
    if(JOIN) return;
    for(const c in SLUG){
      if(!masks[c]){
        const im=masks[c]=load(SCENTS[c].label);
        if(im.complete&&im.naturalWidth) enqueuePrebuild(c);
        else im.addEventListener("load",()=>enqueuePrebuild(c),{once:true});
      } else if(masks[c].complete&&masks[c].naturalWidth){
        enqueuePrebuild(c);
      }
    }
  }
  const MOB_BOT=innerWidth/innerHeight<0.9||matchMedia("(max-width:700px)").matches;
  const W=408,H=938,CX=203.5,RAD=185.5,HZ=-71,Y0=485,Y1=789.5,TH=1.14;
  const MR=100.5, MCX=187.5, MY0=287.83, MY1=471.17, TW=MOB_BOT?360:720, TH_=MOB_BOT?165:330, WRAP_STEP=MOB_BOT?3:2;   /* MR: the main site body's half width; MCX its centre; MY0..MY1 the mask rows used (377 x 633 units) */
  function label(code){
    if(cache[code]) return cache[code];
    if(!masks[code]) masks[code]=load(SCENTS[code].label);
    const m=masks[code]; if(!m.complete||!m.naturalWidth) return null;
    const s=m.naturalWidth/377, sc=document.createElement("canvas"); sc.width=m.naturalWidth; sc.height=m.naturalHeight;
    const sg=sc.getContext("2d",{willReadFrequently:true}); sg.drawImage(m,0,0); const src=sg.getImageData(0,0,sc.width,sc.height).data, sw=sc.width, sh=sc.height;
    const c=document.createElement("canvas"); c.width=TW; c.height=TH_; const g=c.getContext("2d"), out=g.createImageData(TW,TH_), o=out.data;
    const x0Arr=new Int32Array(TW), axArr=new Float32Array(TW);
    for(let tx=0;tx<TW;tx++){
      const d=-TH+(tx+.5)/TW*2*TH, fx=(MCX+MR*Math.sin(d)/.9)*s-.5, x0=Math.floor(fx);
      x0Arr[tx]=x0; axArr[tx]=fx-x0;
    }
    /* un-foreshorten: texture column t is the angle d on the glass; the mask shows that point at x = MCX + MR*sin(d) */
    for(let ty=0;ty<TH_;ty++){
      const fy=(MY0+(ty+.5)/TH_*(MY1-MY0))*s-.5, y0=Math.floor(fy), ay=fy-y0, y1=y0+1;
      const wy0=1-ay, wy1=ay, ok0=y0>=0&&y0<sh, ok1=y1>=0&&y1<sh;
      const row0=ok0?y0*sw:0, row1=ok1?y1*sw:0, outRow=ty*TW;
      for(let tx=0;tx<TW;tx++){
        const x0=x0Arr[tx], x1=x0+1, ax=axArr[tx], wx0=1-ax, wx1=ax;
        let v=0;
        if(ok0){
          if(x0>=0&&x0<sw) v+=src[(row0+x0)*4]*wx0*wy0;
          if(x1>=0&&x1<sw) v+=src[(row0+x1)*4]*wx1*wy0;
        }
        if(ok1){
          if(x0>=0&&x0<sw) v+=src[(row1+x0)*4]*wx0*wy1;
          if(x1>=0&&x1<sw) v+=src[(row1+x1)*4]*wx1*wy1;
        }
        const k=(outRow+tx)*4; o[k]=o[k+1]=o[k+2]=10; o[k+3]=Math.round(v);
      }
    }
    g.putImageData(out,0,0); cache[code]=c; return c;
  }
  const yAt=(y,ca)=>HZ+(y-HZ)*(1-.0433)/(1-.0433*ca);
  function wrap(g,tex,phi,back){
    for(let x=-RAD;x<RAD;x+=WRAP_STEP){
      const a=Math.asin(Math.max(-1,Math.min(1,(x+1)/RAD))), th=back?Math.PI-a:a;
      let d=th-phi; d=Math.atan2(Math.sin(d),Math.cos(d)); if(Math.abs(d)>TH) continue;
      const u=(d+TH)/(2*TH)*(TW-3), ca=Math.cos(th), y0=yAt(Y0,ca), y1=yAt(Y1,ca);
      g.drawImage(tex,u,0,3,TH_,CX+x,y0,WRAP_STEP,y1-y0);
    }
  }
  function draw(cv,code,phi,press,asyncLabel){
    let tex=asyncLabel?(cache[code]||null):label(code);
    if(asyncLabel&&!tex){
      if(!masks[code]){
        const im=masks[code]=load(SCENTS[code].label);
        im.addEventListener("load",()=>enqueuePrebuild(code),{once:true});
      } else if(masks[code].complete&&masks[code].naturalWidth){
        enqueuePrebuild(code);
      }
    }
    /* (20 Dec 2026) the bottle rests most of each turn: when nothing would change, keep the last picture instead of redrawing it (phones lagged) */
    const key=code+"|"+phi.toFixed(4)+"|"+(press||0).toFixed(3)+"|"+!!tex+"|"+body.complete+"|"+caps.complete;
    if(cv.width===W&&cv._k===key) return; cv._k=key;
    if(cv.width!==W){cv.width=W;cv.height=H;} const g=cv.getContext("2d"); g.clearRect(0,0,W,H); if(tex&&Math.cos(phi)<.6){ g.globalAlpha=.28; wrap(g,tex,phi,true); g.globalAlpha=1; }
    if(body.complete) g.drawImage(body,0,0,W,H);
    if(caps.complete&&caps.naturalWidth){ const k=press>.05?23+Math.ceil(press*3):Math.round(((phi/(2*Math.PI))%1+1)%1*24)%24;
      g.clearRect(CAP.x,CAP.y,CAP.w,CAP.h); g.drawImage(caps,(k%9)*CAP.w,Math.floor(k/9)*CAP.h,CAP.w,CAP.h,CAP.x,CAP.y,CAP.w,CAP.h); }
    if(tex) wrap(g,tex,phi,false);
    g.globalCompositeOperation="source-atop"; const gr=g.createLinearGradient(CX-RAD,0,CX+RAD,0); gr.addColorStop(.12,"rgba(255,255,255,0)"); gr.addColorStop(.24,"rgba(255,255,255,.16)"); gr.addColorStop(.34,"rgba(255,255,255,0)"); g.fillStyle=gr; g.fillRect(0,Y0-30,W,Y1-Y0+60); g.globalCompositeOperation="source-over";
  }
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches, ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  let run=0;
  /* start screen: turn, next name, rest, again */
  function cycle(cv){ const me=++run, order=CODES;
    if(!JOIN){
      const first=order[0], buildFirst=()=>setTimeout(()=>{ if(!cache[first]) label(first); },0);
      if(!masks[first]){
        const im=masks[first]=load(SCENTS[first].label);
        im.addEventListener("load",buildFirst,{once:true});
      } else if(masks[first].complete&&masks[first].naturalWidth){
        buildFirst();
      }
    }
    (function f(){ if(me!==run||!cv.isConnected) return;
      if(document.hidden){ requestAnimationFrame(f); return; }
      const t=performance.now()/1000/SPIN_PER, n=Math.floor(t), sec=(t-n)*SPIN_PER, e=ease(Math.min(1,sec/SPIN_TURN)),
        press=still?0:sec<SPRAY_AT-.15||sec>SPRAY_END+.25?0:Math.min(1,(sec-SPRAY_AT+.15)/.15,(SPRAY_END+.25-sec)/.25);
      draw(cv, still?order[0]:order[(n+(e<.5?0:1))%7], still?0:e*2*Math.PI, press, true);
      if(still&&body.complete&&caps.complete&&cache[order[0]]) return;
      requestAnimationFrame(f); })(); }
  /* result: spins in and lands on the person's own scent */
  function land(cv,code){ const me=++run, t0=performance.now(), names=CODES.filter(c=>c!==code); warmLabels(); (function f(){ if(me!==run||!cv.isConnected) return;
      const x=still?1:Math.min(1,(performance.now()-t0)/2600), e=1-Math.pow(1-x,3), phi=(e-1)*6*Math.PI, turn=Math.floor(-phi/(2*Math.PI)+.5);
      draw(cv, turn<=0?code:names[turn%names.length], phi); if(x<1||performance.now()-t0<3500||(!label(code)&&performance.now()-t0<15000)) requestAnimationFrame(f); })(); }
  return {cycle,land,draw,warm:warmLabels};
})();
const Sky = (function(){
  const cv=$("sky"), gl=cv.getContext("webgl"), RM=matchMedia("(prefers-reduced-motion: reduce)").matches; let U={}, ok=!!gl, on=false, t0=performance.now(), F=0, last=0;
  const VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const SKY_OCT=(innerWidth/innerHeight<0.9||matchMedia("(max-width:700px)").matches)?4:5;
  const FS=`precision highp float;
uniform vec4 m1,m2; uniform vec2 R,src; uniform float T,F,S,B,K,BI,SM; uniform sampler2D pat;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<${SKY_OCT};i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
float segd(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float H(vec2 q){return texture2D(pat,q).r;}
/* the same light as the home page: a quiet embossed wall, lit only where the smoke of each spray drifts past */
void main(){
  vec2 uv=gl_FragCoord.xy/R; float asp=R.x/R.y; vec2 p=vec2(uv.x*asp,uv.y), s=vec2(src.x*asp,src.y);
  vec2 d=normalize(vec2(-.95,.30)), na=vec2(cos(.611),sin(.611));
  vec3 blue=vec3(.067,.420,.620), deep=vec3(.040,.290,.450), cream=vec3(.949,.918,.812), gold=vec3(.96,.80,.48);
  vec3 col=mix(deep,blue,.55+.45*uv.y);
  float g1=fbm(p*.7-d*F*.6+vec2(0.,T*.01)), g2=fbm(p*.9+vec2(3.1,7.7)-d*F*.4);
  col=mix(col,vec3(.16,.55,.74),smoothstep(.35,.8,g1)*(.55+.35*B));
  col=mix(col,deep*.85,smoothstep(.45,.85,g2)*.5);
  /* the smoke of the current spray: rolls out of the nozzle, thins into wisps and is gone before the next */
  vec2 fp=p-d*F+vec2(BI*3.7,BI*1.3);
  float uB=dot(p-s,d), front=2.6*smoothstep(0.,.5,K);
  float born=smoothstep(front+.02,front-.18,uB), fade=1.-smoothstep(.55,.97,K), erode=.42*smoothstep(.45,1.,K);
  /* part of each spray also billows out round the bottle in every direction, so the smoke reaches more of the wall */
  float frontR=1.9*smoothstep(0.,.6,K); born=max(born,.75*smoothstep(frontR+.05,frontR-.45,length(p-s)));
  vec2 q=vec2(fbm(fp*1.6),fbm(fp*1.6+vec2(5.2,1.3)));
  vec2 r=vec2(fbm(fp*1.6+3.5*q+vec2(1.7,9.2)),fbm(fp*1.6+3.5*q+vec2(8.3,2.8)));
  float sm=fbm(fp*1.6+3.*r);
  float ab=max(uB,0.), w=.08+.40*min(ab/.8,1.)+.10*max(ab-.8,0.), band=exp(-pow(segd(p,s,s+d*3.)/w,2.));
  /* this spray's smoke: its shapes are new each spray, so it must be fully faded (born*fade = 0) before they change */
  float dens=smoothstep(.32+erode,.8+erode*.4,sm)*(.45+band*1.3)*.42*born*fade;
  dens*=smoothstep(-.35,.10,uB)*.6+.4;
  /* slow wandering patches of old smoke that never jump: they drift with the flow only, so the pattern is never dark and nothing snaps off */
  vec2 fc=p-d*F;
  dens+=smoothstep(.50,.86,fbm(fc*.9+vec2(9.,T*.015)))*.34+smoothstep(.45,.85,fbm(fc*1.6+vec2(2.,5.)))*.06;
  dens*=SM;
  /* keep the wall calm behind the logo and the words so they are easy to read */
  vec2 b1=max(abs(uv-m1.xy)-m1.zw,0.)*R/R.y, b2=max(abs(uv-m2.xy)-m2.zw,0.)*R/R.y;
  dens*=mix(.15,1.,smoothstep(0.,.07,min(length(b1),length(b2))));
  /* the ENZIWA pattern pressed into the wall, moving gently like a curtain */
  float ph=dot(p,na)*1.4*6.2832-F*9.+(fbm(p*.6+vec2(0.,T*.02))-.5)*2., fold=sin(ph), slope=cos(ph);
  vec2 pc=p+na*fold*.40*.014;
  vec2 pt=vec2((pc.x-asp*.5)/(.94*.6406)+.5,pc.y/.94); float mir=mod(floor(pt.y),2.)>.5?-1.:1.;
  vec2 pu=vec2(fract(pt.x),mir>0.?1.-fract(pt.y):fract(pt.y)); float e=1.4/820.;
  float hc=H(pu),hl=H(pu-vec2(e,0.)),hr=H(pu+vec2(e,0.)),hd=H(pu+vec2(0.,e)),hu=H(pu-vec2(0.,e));
  vec3 n=normalize(vec3((hl-hr)*2.2,(hd-hu)*2.2*mir,1.)+vec3(-na*slope*.40*.35,0.)), L=normalize(vec3(-.6,.65,.75));
  col+=(dot(n,L)-L.z)*.09*(.15+.8*dens)*.9;
  col*=1.+slope*.40*.06;
  col=mix(col,cream,hc*smoothstep(.04,.45,dens)*.72);
  col=mix(col,cream,clamp(dens,0.,1.)*.55);
  col+=gold*pow(clamp(dens,0.,1.),3.)*.18;
  vec2 rel=p-s, pr=vec2(-d.y,d.x); float u=dot(rel,d), v=dot(rel,pr);
  v+=sin(u*6.-T*.9)*.025*u;
  /* the fine mist itself */
  float pw=.004+.15*pow(max(u,0.),.85), turb=fbm(vec2(u*7.-T*1.3,v/(pw+.001)*1.2));
  float pl=smoothstep(-.004,.012,u)*exp(-max(u,0.)/(.10+.3*S))*exp(-pow(v/pw,2.))*smoothstep(.25,.75,turb+.15)*(.12+.75*S);
  col=mix(col,cream,clamp(pl,0.,1.)*.8);
  col*=1.-.18*pow(length(uv-.5)*1.25,2.);
  gl_FragColor=vec4(col,1.);
}`;
  let dirty=true, W=innerWidth, Hh=innerHeight, cw=1, ch=1, sx=.5, sy=.4, m1=[.5,.5,0,0], m2=[.5,.5,0,0];
  function measure(){
    W=innerWidth; Hh=innerHeight;
    const dp=W/Hh<.9?.6:Math.min(1.25,devicePixelRatio||1);
    cw=Math.round(W*dp); ch=Math.round(Hh*dp);
    if(cv.width!==cw||cv.height!==ch){ cv.width=cw; cv.height=ch; if(ok) gl.viewport(0,0,cw,ch); }
    const b=$("bottle");
    if(b){ const r=b.getBoundingClientRect(); sx=(r.left+r.width*146/408)/W; sy=1-(r.top+r.height*72/938)/Hh; }
    const zone=(els)=>{ const rs=els.map(q=>document.querySelector(q)).filter(Boolean).map(e=>e.getBoundingClientRect()); if(!rs.length) return [0,0,0,0];
      const l=Math.min(...rs.map(x=>x.left)), rt=Math.max(...rs.map(x=>x.right)), tp=Math.min(...rs.map(x=>x.top)), bt=Math.max(...rs.map(x=>x.bottom));
      return [(l+rt)/2/W,1-(tp+bt)/2/Hh,(rt-l)/2/W,(bt-tp)/2/Hh]; };
    m1=zone([".home1 .logo",".home1 .city"]); m2=zone([".home1 h1"]);
    dirty=true;
  }
  function sh(k,x){const o=gl.createShader(k);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
  if(ok) try{
    const g=gl.createProgram();gl.attachShader(g,sh(gl.VERTEX_SHADER,VS));gl.attachShader(g,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(g);gl.useProgram(g);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const al=gl.getAttribLocation(g,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
    ["R","src","T","F","S","B","K","BI","SM","pat","m1","m2"].forEach(k=>U[k]=gl.getUniformLocation(g,k));
    const im=new Image(); im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,im);
      [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])); dirty=true;}; im.src=PATTERN;
  }catch(x){ ok=false; console.warn(x); }
  addEventListener("resize",()=>{ if(on&&state&&state.step==="start") measure(); });
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{ if(on&&state&&state.step==="start") measure(); });
  function tick(now){
    if(state.step!=="start"){ on=false; return; }
    requestAnimationFrame(tick);
    if(document.hidden){ last=now; return; }
    if(RM&&!dirty) return;
    /* (20 Dec 2026) phones draw the smoke at 0.6, as on Home: same soft look, smooth on mid-range phones */
    const dt=Math.min(.05,(now-(last||now))/1000); last=now;
    const t=RM?3:(now-t0)/1000, k=RM?.3:((now/1000-SPRAY_AT)%SPIN_PER)/SPIN_PER, sp=k*SPIN_PER, S=sp<.12?sp/.12:sp<SPRAY_END-SPRAY_AT?1:Math.exp(-(sp-(SPRAY_END-SPRAY_AT))*3.5), B=.5+.5*Math.sin(t*.67);
    if(!RM) F+=dt*(.035+.16*S);
    gl.uniform4f(U.m1,m1[0],m1[1],m1[2],m1[3]); gl.uniform4f(U.m2,m2[0],m2[1],m2[2],m2[3]);
    gl.uniform2f(U.R,cw,ch);gl.uniform2f(U.src,sx,sy);gl.uniform1f(U.T,t);gl.uniform1f(U.F,F);gl.uniform1f(U.S,S);gl.uniform1f(U.B,B);gl.uniform1f(U.K,k);gl.uniform1i(U.pat,0);
    gl.uniform1f(U.BI,RM?0:Math.floor((now/1000-SPRAY_AT)/SPIN_PER));gl.uniform1f(U.SM,W/Hh<.9?1.4:1.1);   /* between the home page amount and the old quiz glow (TJ, 12 Dec) */
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4); dirty=false;
  }
  return {start(){ if(ok&&!on){ on=true; last=0; measure(); requestAnimationFrame(tick); } }};
})();

document.querySelector(".mark").innerHTML = LOGO;   /* the brand logo at the top of every inner page */
let state;
function fresh(){
  const forced = params.get("q4");
  /* pick: 0 = version 1, 1 = version 2, 2 = lane scene */
  const pick = 0;   /* TJ, 12 Dec: one question 4 for everyone ("Where will you wear it most?"). Old: forced 1/2/3 or random of three */
  state = { step:JOIN?"form":"start", ans:{}, pick:pick, duel:null, choice:null, formKind:null, lead:null, result:null };
}
function lane(){ return state.ans.style==null ? null : QUIZ.style.answers[state.ans.style].lane; }
function questionFor(kind){
  if(kind==="style") return QUIZ.style;
  if(kind==="presence") return QUIZ.presence[lane()];
  if(kind==="random") return state.pick===2 ? QUIZ.scene[lane()] : QUIZ.q4[state.pick];
  if(kind==="duel") return state.duel;
}
function scoresNow(){
  const s = {}; CODES.forEach(c=>s[c]=0);
  for(const kind of ["style","presence","random"]){
    if(state.ans[kind]==null) continue;
    const pts = questionFor(kind).answers[state.ans[kind]].pts;
    for(const c in pts) s[c]+=pts[c];
  }
  flaggedSet().forEach(c=>{ s[c]-=DISLIKE_PENALTY; });  /* dislike penalty, once per scent */
  return s;
}
function flaggedSet(){
  const f = new Set();
  (state.ans.dislike||[]).forEach(g=>QUIZ.dislike.groups[g].covers.forEach(c=>f.add(c)));
  return f;
}
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }
function rank(scores, choice, pool){
  const order = shuffle(pool||CODES);
  order.sort((a,b)=> (scores[b]-scores[a]) || ((b===choice)-(a===choice)));
  return order;
}
function buildDuel(){
  const sc = scoresNow();
  const top = rank(sc, null, CODES).slice(0,2);  /* scores already carry the dislike penalty */
  const pick = c => QUIZ_STATEMENTS[c][0];
  state.duel = { title:DUEL_TITLE, answers: top.map(c=>({text:pick(c), pts:{[c]:DUEL_POINTS}, code:c})) };
}
/* final decision: returns {win, second, surprised}. Scores already carry the dislike penalty, so nothing is swapped out (surprised is always false; flagged is kept only so callers keep working). */
function decide(scores, choice, flagged){
  const t = Object.assign({}, scores); if(choice) t[choice]+=DUEL_POINTS;
  const ranked = rank(t, choice);
  return { win:ranked[0], second:ranked[1], surprised:false };
}
function inkOn(hex){
  const n = parseInt(hex.slice(1),16), r=n>>16, g=(n>>8)&255, b=n&255;
  return (0.299*r+0.587*g+0.114*b)/255>0.6 ? "#173244" : "#F2EACF";
}
function setTheme(bg, fg){
  document.documentElement.style.setProperty("--bg", bg);
  document.documentElement.style.setProperty("--fg", fg);
  document.documentElement.style.setProperty("--ink", fg);
}
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function show(html){
  const s = $("screen"); s.style.animation="none"; void s.offsetWidth; s.style.animation=""; s.innerHTML = html;
}
function setProgress(i){
  $("progwrap").innerHTML = i==null ? "" :
    `<div class="prog"><div class="lbl">${i+1} of 5</div><div class="bar"><i style="width:${(i+1)*20}%"></i></div></div>`;
}
function setBack(fn){
  $("backwrap").innerHTML = fn ? `<button class="back" id="backbtn">Back</button>` : "";
  if(fn) $("backbtn").onclick = fn;
}

function render(){
  const st = state.step;
  const home = st==="start";
  document.body.classList.toggle("home", home);
  document.body.classList.toggle("res", st==="result");
  document.body.classList.toggle("wall", st==="form"||st==="thanks"); if(st==="result"||st==="form") makeWall();
  setTheme(home?"#11699D":"#F2EACF", home?"#F2EACF":"#173244");
  if(st==="start") return renderStart();
  if(st==="result") return renderResult();
  if(st==="form") return renderForm();
  if(st==="thanks") return renderThanks();
  renderStep(st);
}

function renderStart(){
  setProgress(null); setBack(null);
  const fr = FROM ? `<div class="friend">${esc(SCENTS[FROM].name)} sent you this. Find yours.</div>` : "";
  show(`<div class="home1"><div class="logo">${LOGO}</div>
    <div class="city" aria-label="Kampala">${[..."KAMPALA"].map(c=>`<span>${c}</span>`).join("")}</div>
    ${fr}<div class="bot"><div class="bw"><canvas id="bottle" width="408" height="938" role="img" aria-label="ENZIWA perfume bottle"></canvas><img src="${QUIZ_ASSETS.cap}" alt="" width="320" height="414"></div></div>
    <h1 style="font-size:clamp(21px,min(6.6vw,3.9vh),32px)">Answer this quiz to find out which of our 7 scents suits you best.</h1>
    <button class="btn" id="go">START</button></div>`);
  Sky.start(); Bottle.cycle($("bottle"));
  const warmStartAssets=()=>{ setTimeout(()=>{ Bottle.warm(); QUIZ.style.answers.forEach(a=>{ if(a.img){ const im=new Image(); im.src=a.img; } }); }, 200); };
  if(document.readyState==="complete") warmStartAssets();
  else addEventListener("load", warmStartAssets, {once:true});
  $("go").onclick = ()=>{ Bottle.warm(); state.step=0; render(); };
}

function renderStep(i){
  const kind = ORDER[i];
  if(kind==="duel" && !state.duel) buildDuel();
  setProgress(i);
  if(kind==="dislike") renderDislike(); else renderChoice(kind,i);
  setBack(()=>{
    if(i===0){ state.step="start"; state.ans={}; state.duel=null; }
    else {
      delete state.ans[ORDER[i-1]];
      if(ORDER[i]==="duel"||ORDER[i-1]==="duel") state.duel=null;
      state.step = i-1;
    }
    render();
  });
}

function renderChoice(kind,i){
  const q = questionFor(kind);
  const cls = kind==="duel" ? "grid one" : "grid";
  const tiles = q.answers.map((a,k)=>{
    if(kind==="style"){
      const bg = a.img ? `background-image:linear-gradient(rgba(0,0,0,0) 62%,rgba(0,0,0,.72)),url('${esc(a.img)}');background-position:50% 50%,${a.pos||"50% 30%"};` : "";
      return `<button class="tile pic" data-k="${k}" style="${bg}background-color:${a.tint};color:${a.ink}"><span>${esc(a.text)}</span></button>`;
    }
    return `<button class="tile" data-k="${k}"><span>${esc(a.text)}</span></button>`;
  }).join("");
  /* every page (TJ, 12 Dec): a tap only selects; Next moves on */
  const body = kind!=="style"
    ? `<div class="checks">${q.answers.map((a,k)=>`<button class="chk opt" data-k="${k}"><i aria-hidden="true"></i><span>${esc(a.text)}</span></button>`).join("")}</div>`
    : `<div class="${cls}">${tiles}</div>`;
  show(`<h2 class="q">${esc(q.title)}</h2>${body}<button class="btn nextbtn" id="qNext" disabled>Next</button>`);
  let sel = state.ans[kind]!=null && kind!=="duel" ? state.ans[kind] : null;
  const opts = document.querySelectorAll(kind!=="style" ? ".chk.opt" : ".tile");
  const sync = ()=>{ opts.forEach(t=>t.classList.toggle("on", +t.dataset.k===sel)); $("qNext").disabled = sel==null; };
  opts.forEach(t=> t.onclick = ()=>{ sel = +t.dataset.k; sync(); });
  $("qNext").onclick = ()=>{ if(sel!=null) answer(kind,i,sel); };
  sync();
}

function renderDislike(){
  const D = QUIZ.dislike;
  const keys = Object.keys(D.groups), picked = new Set(state.ans.dislike||[]);
  const row = g => `<button class="chk${D.groups[g].exclusive?" none":""}" data-g="${g}" role="checkbox" aria-checked="false"><i aria-hidden="true"></i><span>${esc(D.groups[g].text)}</span></button>`;
  show(`<h2 class="q">${esc(D.title)}</h2><div class="checks">${keys.filter(g=>!D.groups[g].exclusive).map(row).join("")}<div class="or"></div>${keys.filter(g=>D.groups[g].exclusive).map(row).join("")}</div><button class="btn" id="dlNext" disabled>${esc(D.next)}</button>`);
  const sync = ()=>{ document.querySelectorAll(".chk").forEach(c=>{ const on=picked.has(c.dataset.g); c.classList.toggle("on",on); c.setAttribute("aria-checked",on); });
    $("dlNext").disabled = picked.size===0; };
  document.querySelectorAll(".chk").forEach(c=> c.onclick = ()=>{
    const g=c.dataset.g;
    if(D.groups[g].exclusive){ const was=picked.has(g); picked.clear(); if(!was) picked.add(g); sync(); return; }
    keys.filter(k=>D.groups[k].exclusive).forEach(k=>picked.delete(k));   /* ticking a smell unticks "No, I like them all" */
    picked.has(g) ? picked.delete(g) : picked.add(g); sync();
  });
  $("dlNext").onclick = ()=>{ state.ans.dislike=[...picked]; advance(ORDER.indexOf("dislike")); };
  sync();
}

function advance(i){
  if(i===ORDER.length-1) return finish();
  state.step=i+1;
  render();
}
function answer(kind,i,k){
  state.ans[kind]=k;
  if(kind==="duel") state.choice = state.duel.answers[k].code;
  advance(i);
}

function finish(){
  const sc = scoresNow(), fl = flaggedSet();
  state.result = decide(sc, state.choice, fl);
  /* ranked order of the other six (kept for the lead): by score with duel bonus, stable on ties (scores already include the dislike penalty; flagged is kept as information) */
  const t = Object.assign({}, sc); if(state.choice) t[state.choice]+=DUEL_POINTS;
  state.result.rest = CODES.filter(c=>c!==state.result.win)
    .map((c,idx)=>({c, idx, flagged:fl.has(c)}))
    .sort((a,b)=> (t[b.c]-t[a.c]) || (a.idx-b.idx))
    .map(x=>({code:x.c, flagged:x.flagged}));
  state.step="result"; render();
}

/* share link: always the sender's scent; plus their lead code once they have submitted a form */
function themeResult(){ if(!state.result){ setTheme("#11699D","#F2EACF"); return; }   /* no quiz, so the brand blue */
  const c=SCENTS[state.result.win].colour; setTheme(c, inkOn(c)); }

/* SCREEN R: the result */
function renderResult(){
  const code = state.result.win, s = SCENTS[code];
  themeResult(); setProgress(null); setBack(null);
  let from = "";
  if(FROM){
    const f = SCENTS[FROM];
    const sentence = FROM===code ? `Two of a kind. You both bring ${s.trait}.` : `${s.name} brings ${s.trait}, ${f.name} brings ${f.trait}.`;
    from = `<p class="fromline">Your friend got ${esc(f.name)}. ${esc(sentence)}</p>`;
  }
  document.body.classList.add("res");
  show(`<div class="result" id="result">
    <img class="bg" id="rpic" alt="" onerror="this.style.display='none'">
    <img class="bg" id="rfg" alt="" style="display:none">
    <div class="scrim" id="rscrim"></div>
    <div class="rtop" id="rtop"><div class="eyebrow">${esc(TXT.eyebrow)}</div><h1 class="name">${esc(s.name)}</h1></div>
    <canvas id="bottle" class="mine" width="408" height="938" role="img" aria-label="${esc(s.name)} bottle"></canvas>
    <div class="rfoot"><div class="in" id="rfin">
      ${from}
      <h2 class="ask">${esc(TXT.hook)}</h2>
      <p class="list">${esc(TXT.list)}</p>
      <button class="btn" id="yes">${esc(TXT.cta)}</button>
    </div></div>
  </div>`);
  placeResult();
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(placeResult);
  Bottle.land($("bottle"), code);
  $("yes").onclick = ()=>{ state.step="form"; render(); };
}
/* lays out screen R for the window as it is now: picture, name, bottle (called again on resize) */
function placeResult(){
  const R = $("result"); if(!R || state.step!=="result") return;
  const code = state.result.win, s = SCENTS[code], W = innerWidth, H = innerHeight;
  const shape = W/H < 0.9 ? "tall" : "wide", f = RESULT_FIT[code][shape], dark = f.ink==="dark";
  const ink = dark ? "#173244" : "#F2EACF";
  document.documentElement.style.setProperty("--fg", ink);
  const pic = $("rpic"), fg = $("rfg"), top = $("rtop"), cv = $("bottle"), scrim = $("rscrim");
  const src = shape==="tall" ? s.imgTall : s.img;
  if(pic.getAttribute("src")!==src) pic.setAttribute("src", src);
  if(f.fg){ if(fg.getAttribute("src")!==f.fg) fg.setAttribute("src", f.fg); fg.style.display="block"; } else fg.style.display="none";
  /* the name's highest place: just under the logo */
  const mk = document.querySelector(".mark").getBoundingClientRect(), gap = Math.max(4, H*0.01);
  const nm = top.querySelector(".name"), fs = parseFloat(getComputedStyle(nm).fontSize), ov = fs*0.12;
  const th = top.offsetHeight, minTop = mk.bottom + gap;
  const want = minTop + th - ov;             /* where the heads would start with the name as high as it goes */
  const scrimBg = dark ? "linear-gradient(to bottom,rgba(242,234,207,.55),rgba(242,234,207,.25) 60%,rgba(242,234,207,0))"
                       : "linear-gradient(to bottom,rgba(10,10,14,.55),rgba(10,10,14,.3) 65%,rgba(10,10,14,0))";
  top.classList.toggle("dk", dark); top.classList.toggle("lt", !dark);
  if(shape==="tall"){
    /* phones (TJ, 12 Dec, as on the main site): the name right under the logo, the bottle large in the band below it,
       the heads just under the bottle's base. The bottle shrinks only if the faces would reach the words at the foot. */
    const nBot = minTop + th, foot = $("rfin").getBoundingClientRect().top, cover = Math.max(H, W*f.h/f.w), bTop = nBot + gap;
    let bh = H*0.30, ph, headY;
    for(;;){
      headY = bTop + bh*0.97;
      ph = Math.max(cover, headY/f.head, (H-headY)/(1-f.head));
      if(headY + f.face*ph <= foot - 6 || bh <= H*0.14) break;
      bh -= 4;
    }
    const pw = ph*f.w/f.h; let x0 = (W-pw)/2;
    if(f.midX) x0 = Math.min(0, Math.max(W-pw, W/2-f.midX*pw));
    if(f.keepR){ const lim = W-16-f.keepR*pw; if(x0>lim) x0 = Math.max(W-pw, lim); }
    const y0 = Math.min(0, Math.max(H-ph, headY-f.head*ph));
    [pic,fg].forEach(el=>{ el.style.width=pw+"px"; el.style.height=ph+"px"; el.style.left=x0+"px"; el.style.top=y0+"px"; });
    top.style.top = minTop + "px";
    scrim.style.height = (nBot + 10) + "px"; scrim.style.background = scrimBg;
    const bw = bh*408/938; let bx = W*(f.bc||0.5) - bw/2; bx = Math.max(8, Math.min(W-8-bw, bx));
    cv.style.height = bh+"px"; cv.style.left = bx+"px"; cv.style.top = bTop+"px"; cv.style.display = "block";
    return;
  }
  /* picture: covers the window; enlarged a little (at most RESULT_MAXZOOM) when that brings the heads up to the name */
  const cover = Math.max(H, W*f.h/f.w);
  let ph = Math.min(cover*RESULT_MAXZOOM, Math.max(cover, want/f.head, (H-want)/(1-f.head))), pw = ph*f.w/f.h;
  let x0 = (W-pw)/2;
  if(f.midX) x0 = Math.min(0, Math.max(W-pw, W/2-f.midX*pw));
  if(f.keepR){ const lim = W-16-f.keepR*pw; if(x0>lim) x0 = Math.max(W-pw, lim); }
  const y0 = Math.min(0, Math.max(H-ph, want-f.head*ph)), headY = y0+f.head*ph;
  [pic,fg].forEach(el=>{ el.style.width=pw+"px"; el.style.height=ph+"px"; el.style.left=x0+"px"; el.style.top=y0+"px"; });
  /* the name sits just above the heads (never above its highest place) */
  const nTop = Math.max(minTop, headY + ov - th);
  top.style.top = nTop + "px";
  const nBot = nTop + th;
  scrim.style.height = (nBot + 10) + "px";
  scrim.style.background = scrimBg;
  /* bottle: stands on the top of the words at the foot, beside the couple */
  const foot = $("rfin").getBoundingClientRect().top, bBot = foot - Math.max(4, H*0.008);
  const bh = Math.max(0, Math.min(bBot - nBot - 8, H*(shape==="tall" ? 0.30 : 0.40))), bw = bh*408/938;
  let bx = x0 + f.bx*pw - bw/2; bx = Math.max(8, Math.min(W-8-bw, bx));
  cv.style.height = bh+"px"; cv.style.left = bx+"px"; cv.style.top = (bBot-bh)+"px"; cv.style.display = bh<70 ? "none" : "block";
}
addEventListener("resize", ()=>{ if(state && state.step==="result") placeResult(); });

/* SCREEN F: the form */
/* makes the pattern tile once: each line gets a light face and a soft dark edge, so it looks pressed into any scent's colour. The tile is mirrored top to bottom so it repeats cleanly. */
let wallDone = false;
function makeWall(){
  if(wallDone) return; wallDone = true;
  const im = new Image(); im.onload = ()=>{
    const w=im.naturalWidth, h=im.naturalHeight, ink=(r,a)=>{ const c=document.createElement("canvas"); c.width=w; c.height=h; const g=c.getContext("2d"); g.drawImage(im,0,0);
      const d=g.getImageData(0,0,w,h), p=d.data; for(let i=0;i<p.length;i+=4){ const v=Math.max(0,(p[i]-30)/200); p[i]=p[i+1]=p[i+2]=r; p[i+3]=Math.min(1,v)*a*255; } g.putImageData(d,0,0); return c; };
    const dark=ink(0,.16), light=ink(255,.13), t=document.createElement("canvas"); t.width=w; t.height=h*2; const g=t.getContext("2d");
    const lay=(c,o)=>{ g.setTransform(1,0,0,1,o,o); g.drawImage(c,0,0); g.setTransform(1,0,0,-1,o,h*2+o); g.drawImage(c,0,0); g.setTransform(1,0,0,1,0,0); };
    lay(dark,2); lay(light,0);
    t.toBlob(b=>{ if(b) $("wall").style.backgroundImage=`url(${URL.createObjectURL(b)})`; });
  }; im.src = PATTERN;
}
function renderForm(){
  const T = TXT.form, L = state.lead||{};
  themeResult(); setProgress(null);
  show(`<div class="panel">
    <h2>${esc(T.heading)}</h2>
    <p class="lead">${esc(JOIN?T.joinLine:T.line)}</p>
    <form id="ff" novalidate>
    <label class="fld">First name<input id="fn" type="text" autocomplete="given-name" maxlength="60" value="${esc(L.name||"")}"></label>
    <div class="fld"><label for="fw">WhatsApp number</label>
      <div class="tel"><div class="cc"><span id="ccs" aria-hidden="true"></span><select id="fc" aria-label="Country code" autocomplete="tel-country-code">${dialOptions(L.country||"UG")}</select></div>
      <input id="fw" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="24" value="${esc(L.phone?L.phone.slice(1+DIAL[L.country].length):"")}"></div></div>
    <label class="fld">${esc(T.emailLabel)}<input id="fe" type="email" inputmode="email" autocomplete="email" maxlength="120" value="${esc(L.email||"")}"></label>
    <div class="err" id="ferr" role="alert"></div>
    <button class="btn" id="fgo" type="submit">${esc(T.button)}</button>
    </form>
    <p class="agree">${esc(T.agree)} <a href="../privacy/">Privacy Policy</a></p>
  </div>`);
  const cs = $("fc"), showCc = ()=>{ $("ccs").textContent = cs.value+" +"+DIAL[cs.value]; $("fw").placeholder = cs.value==="UG" ? "700 000 000" : ""; };
  cs.onchange = showCc; showCc();
  const ownCode = v=>/^\s*\(?(\+|00)/.test(v);   /* typed with its own country code */
  const settle = ()=>{ const v=$("fw").value; if(!ownCode(v)) return; const r=readPhone(cs.value,v); if(r.num.length<6) return; cs.value=r.cc; $("fw").value=r.num; showCc(); };
  $("fw").onchange = settle; $("fw").onpaste = ()=>setTimeout(settle,0);
  const bad = (id,m)=>{ $("ferr").textContent=m; $(id).focus(); };
  $("ff").onsubmit = async e=>{
    e.preventDefault(); $("ferr").textContent="";
    let nm = $("fn").value.trim(); settle(); const wa = tidyPhone(cs.value,$("fw").value), em = $("fe").value.trim().toLowerCase();
    if(!nm) return bad("fn","Please add your first name.");
    if(!wa) return bad("fw", !$("fw").value.trim() || ownCode($("fw").value) ? "Please check your WhatsApp number." : T.phoneAbroad(countryName(cs.value)));
    if(!em) return bad("fe","Please add your email. Your details go there.");
    if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;.]{2,}$/.test(em)) return bad("fe","Please check your email address.");
    if(nm.length>2 && nm===nm.toUpperCase()) nm = nm.toLowerCase().replace(/(^|[\s'-])\S/g,c=>c.toUpperCase());   /* phones and browsers often fill names in capitals */
    const lead = { name:nm, phone:wa, country:cs.value, email:em, invitedBy:BY||null, device:DEVICE, agreed:T.agree };
    if(JOIN) lead.direct = true;   /* no scent, no ranking, no dislikes */
    else Object.assign(lead,{ resultScent:state.result.win, ranked:[state.result.win].concat(state.result.rest.map(r=>r.code)), dislikes:(state.ans.dislike||[]).slice() });
    state.lead = lead; const b=$("fgo"); b.disabled=true; b.textContent=T.sending;
    const ok = await sendLead(lead);
    if(state.lead!==lead||state.step!=="form") return;
    if(ok!==true){ b.disabled=false; b.textContent=T.button; $("ferr").textContent = ok==="used" ? T.used : ok==="other_phone" ? T.otherPhone : T.failed; return; }
    try{ localStorage.setItem("enziwa-joined","1"); }catch(e){}   /* no offer pop-up for someone who has joined */
    state.step="thanks"; render();
  };
  setBack(JOIN ? null : ()=>{ state.step="result"; render(); });
}

/* SCREEN T: thank you */
function renderThanks(){
  const T = TXT.thanks, L = state.lead;
  themeResult(); setProgress(null); setBack(null);
  show(`<div class="panel thanks"><h2>${esc(T.in)}, ${esc(L.name)}.</h2>
    <p class="ways">${esc(T.ask)}</p>
    <p class="lead">${esc(T.next)}</p>
    <p class="lead">${esc(T.pack)}</p>
    <a class="btn" id="inbox" target="_blank" rel="noopener" href="${WA_CHAT+encodeURIComponent(L.direct ? T.msgJoin(L.name) : T.msg(L.name,SCENTS[L.resultScent].name))}">${esc(T.open)}</a>
    <p class="tiny">${esc(T.spam)}</p>
    <p class="tiny"><button class="lk" id="fix" type="button">${esc(T.fix)}</button></p>
  </div>`);
  $("fix").onclick = ()=>{ state.step="form"; render(); $("fw").focus(); };
}

/* ---------- review map (the one screen that may scroll) ---------- */
function ptsText(p){
  return Object.entries(p).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`${SCENTS[c].name} +${v}`).join(", ");
}
function qList(q, withLane){
  return `<h3>${esc(q.title)}</h3><ul>` + q.answers.map(a=>`<li>${esc(a.text)}<em>${withLane&&a.lane?`Goes to lane ${a.lane}. `:""}${esc(ptsText(a.pts))}</em></li>`).join("") + `</ul>`;
}
function renderMap(){
  document.documentElement.classList.add("maprd");
  const D = QUIZ.dislike;
  let h = `<div class="map"><h1>Scent quiz: the whole tree</h1>
    <p>Every person sees exactly five steps, in this order (set by one line near the top of the script, so steps can be swapped). The points shown are the final weights. Every quiz screen fits the window with no scrolling; only this page scrolls.</p>
    <ol>${ORDER.map(k=>`<li>${esc(STEP_LABELS[k])}</li>`).join("")}</ol>
    <h2>Style photos (everyone, sets the lane)</h2>${qList(QUIZ.style,true)}
    <h2>Can't stand step (adds no points)</h2>
    <h3>${esc(D.title)} One tap.</h3><ul>` +
    Object.keys(D.groups).map(g=>{ const G=D.groups[g]; return `<li>${esc(G.text)}<em>${G.covers.length?"Penalises: "+esc(G.covers.map(c=>SCENTS[c].name).join(", ")):"Penalises nothing."}</em></li>`; }).join("") +
    `</ul><p>Each scent a ticked box covers loses ${DISLIKE_PENALTY} points, once even if two ticked boxes cover it. Nothing is banned: a penalised scent can still win or appear in the duel if it scores well enough. If every box is ticked, every scent loses the same, so nothing changes.</p>`;
  for(const L of ["A","B","C","D"]){
    h += `<h2>${esc(LANE_NAMES[L])}</h2><p>Presence question</p>${qList(QUIZ.presence[L])}<p>Lane scene question (one of the three random options)</p>${qList(QUIZ.scene[L])}`;
  }
  h += `<h2>Random step: two more options</h2><p>Each visit gets one of: the lane's scene question above, version 1 or version 2 below, each with equal chance. Test with ?q4=1, ?q4=2 (versions) or ?q4=3 (lane scene).</p>`;
  QUIZ.q4.forEach((q,i)=>{ h += `<p>Version ${i+1}</p>` + qList(q); });
  h += `<h2>The duel</h2><p>${esc(DUEL_TITLE)} Two tiles, one for each of the person's two highest scoring scents (after the dislike penalty). Each shows one of that scent's two statements at random. The chosen one gets +${DUEL_POINTS}. If totals tie, the duel choice wins.</p>`;
  for(const c of CODES){ h += `<h3>${esc(SCENTS[c].name)}</h3><ul>${QUIZ_STATEMENTS[c].map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`; }
  h += `<h2>The ending: three screens</h2>
    <h3>Screen R, the result (the scent's scene fills the whole window)</h3>
    <p>Only: the logo, the small line "${esc(TXT.eyebrow)}" and the scent name on the empty wall or sky just above the couple's heads, the turning bottle beside the couple, and at the foot, over a dark fade: "${esc(TXT.hook)}", "${esc(TXT.list)}" and one button "${esc(TXT.cta)}". Nothing else: no second button, no share link. If ?from is present, one short line at the foot above the hook: "Your friend got ..., compare sentence". The start screen shows the logo, Kampala, "Which ENZIWA scent are you?", the Start button and the bottle.</p>
    <h3>Screen F, the form (one screen, one version)</h3>
    <p>"${esc(TXT.form.heading)}", "${esc(TXT.form.line)}", then first name, WhatsApp number and email (all required), button "${esc(TXT.form.button)}", and "${esc(TXT.form.agree)}" A Back link returns to screen R. Each submit sends one lead to ${esc(JOIN_URL)}: name, phone, email, result scent, ranked order of all seven, ticked dislikes, the agreement and who invited them. On the test site nothing is sent.</p>
    <h3>Screen T, thank you</h3>
    <p>"${esc(TXT.thanks.in)}, name." "${esc(TXT.thanks.ask)}" "${esc(TXT.thanks.next)}" "${esc(TXT.thanks.pack)}" One button, "${esc(TXT.thanks.open)}", opens the chat with ENZIWA with this message written: "${esc(TXT.thanks.msg("name","scent"))}" TJ answers to arrange the visit or the scent pack; after 7pm the app's away message answers. Then "${esc(TXT.thanks.spam)}" and "${esc(TXT.thanks.fix)}". The welcome email goes out at once. About a day later a second email gives them their own share link and the money off: 5K Ush for every friend who takes the quiz through the link and joins the list, up to 20K off one bottle.</p>
    <h3>Share links</h3>
    <p>There is no share link on the site. Each person gets their own link by email: ?from=&lt;SCENT CODE&gt;&amp;by=&lt;THEIR CODE&gt;. A visitor who arrives with &amp;by=XXXX has it sent as invitedBy with their own lead.</p>
    <h3>Scene pictures</h3><ul>${CODES.map(c=>`<li>${esc(SCENTS[c].name)}<em>${esc(SCENTS[c].img)} (narrow screens: ${esc(SCENTS[c].imgTall)})</em></li>`).join("")}</ul>`;
  h += `</div>`;
  setProgress(null); setBack(null);
  $("screen").innerHTML = h;
}

fresh();
if(params.get("map")==="1") renderMap(); else render();
