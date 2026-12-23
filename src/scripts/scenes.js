import { WORDS } from "./scenes/name-outlines.js";   // the build joins the parts in scenes/ into this one file

var STAGE_EXTRA="<section id=\"panel\" aria-live=\"polite\">\n      <div class=\"phead\"><div class=\"num\" id=\"num\"></div><h2 class=\"name\" id=\"name\"></h2></div>\n      <div id=\"groups\"></div>\n      <div class=\"pdesc\"><p class=\"desc\" id=\"desc\"></p><a class=\"order\" href=\"{ROOT}find-your-scent/\">Find your scent</a></div>\n    </section>\n    <button id=\"seal\" type=\"button\" aria-label=\"Explore this scent\"><svg viewBox=\"7.05 11.1 25.65 6.45\" aria-hidden=\"true\"><use href=\"#enzBand\"/></svg><span>Explore this scent</span></button>";
var OVERLAY_MARKUP="<div id=\"flyB\" aria-hidden=\"true\"></div>\n<div id=\"scrim\"></div>\n<div id=\"card\" role=\"dialog\" aria-live=\"polite\"><button type=\"button\" aria-label=\"Close\" id=\"cardX\">&times;</button>\n      <h4 id=\"cName\"></h4><div class=\"tier\" id=\"cTier\"></div><p>Placeholder line about this note, to be written.</p></div>\n\n<div id=\"popShade\"></div>\n<button type=\"button\" class=\"tchev\" id=\"tPrev\" aria-label=\"Previous scent\"><svg viewBox=\"0 0 12 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M10 1 L2 11 L10 21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" vector-effect=\"non-scaling-stroke\"/></svg></button><button type=\"button\" class=\"tchev\" id=\"tNext\" aria-label=\"Next scent\"><svg viewBox=\"0 0 12 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M2 1 L10 11 L2 21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" vector-effect=\"non-scaling-stroke\"/></svg></button>\n<div id=\"veil\" role=\"dialog\" aria-label=\"Scent notes\"><button type=\"button\" id=\"popX\" aria-label=\"Close\">&times;</button>\n  <div class=\"pin\"><div class=\"pleft\"><div class=\"num\" id=\"pNum\"></div><div class=\"ptitle\"><button type=\"button\" class=\"pchev\" id=\"pPrev\" aria-label=\"Previous scent\"><svg viewBox=\"0 0 12 22\" aria-hidden=\"true\"><path d=\"M10 1 L2 11 L10 21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/></svg></button><h2 class=\"name\" id=\"pName\"></h2><button type=\"button\" class=\"pchev\" id=\"pNext\" aria-label=\"Next scent\"><svg viewBox=\"0 0 12 22\" aria-hidden=\"true\"><path d=\"M2 1 L10 11 L2 21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/></svg></button></div><p class=\"desc\" id=\"pDesc\"></p>\n    <a class=\"order\" href=\"{ROOT}find-your-scent/\">Find your scent</a></div></div></div>\n<div id=\"noteRow\" aria-label=\"Notes\"></div>\n<canvas id=\"btop\" aria-hidden=\"true\"></canvas>\n<svg id=\"bloom\" aria-hidden=\"true\"><defs><!-- the label band (label H, locked), in label millimetres, drawn in currentColor -->\n<g id=\"enzBand\"><g transform=\"matrix(0,0.02671,0.02671,0,4.02187,2.35892)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"9.360\" stroke-linejoin=\"miter\" stroke-miterlimit=\"12\"><path d=\"M337.88,1045.33L410.00,1000.00L345.00,955.00L415.00,910.00L349.50,865.00L414.62,829.00L339.88,791.50L414.62,753.50L336.60,718.00L405.07,615.52M447.62,858.89L447.62,664.16M415.17,299.50L415.17,355.17M405.07,586.98L336.61,484.50L414.62,446.00L339.50,409.00L415.18,372.33L415.18,347.50M558.67,137.50L558.67,280.17L514.10,210.18L480.45,157.33L480.45,252.67L480.45,292.00M480.45,252.67L514.10,210.18M447.97,302.59L447.97,162.84M480.84,347.50L480.84,372.50L556.12,409.00L480.50,446.00L558.92,484.50L490.94,586.99M558.12,1045.33L486.00,1000.00L551.00,955.00L481.00,910.00L546.00,864.62L480.88,829.00L555.62,791.50L480.83,753.33L559.40,718.00L490.93,615.52M480.33,298.50L480.33,355.67M447.61,535.56L447.61,345.26M448.32,901.70L448.32,1023.24M337.33,137.50L337.33,280.17L381.90,210.18L415.55,157.33L415.55,252.67L415.55,292.00M415.55,252.67L381.90,210.18M415.20,305.50L415.20,271.50M480.30,305.50L480.30,271.50M336.60,559.22L336.60,643.28L375.60,601.25L336.60,559.22L336.60,559.22ZM559.40,559.22L559.40,643.28L520.40,601.25L559.40,559.22L559.40,559.22ZM415.17,299.50L415.17,355.17L415.18,372.33M415.17,299.50L415.17,355.17L415.18,347.50M415.17,355.17L415.17,299.50L415.20,305.50M415.17,355.17L415.17,299.50L415.20,271.50M415.18,372.33L415.18,347.50L415.17,299.50M415.18,372.33L415.18,347.50L415.17,355.17M480.45,252.67L480.45,292.00L480.30,305.50M480.45,252.67L480.45,292.00L480.30,271.50M480.45,252.67L514.10,210.18L558.67,280.17M480.45,252.67L514.10,210.18L480.45,157.33M514.10,210.18L480.45,252.67L480.45,157.33M514.10,210.18L480.45,252.67L480.45,292.00M480.84,372.50L480.84,347.50L480.33,298.50M480.84,372.50L480.84,347.50L480.33,355.67M480.33,298.50L480.33,355.67L480.84,347.50M480.33,298.50L480.33,355.67L480.84,372.50M480.33,355.67L480.33,298.50L480.30,305.50M480.33,355.67L480.33,298.50L480.30,271.50M415.55,252.67L415.55,292.00L415.20,305.50M415.55,252.67L415.55,292.00L415.20,271.50M415.55,252.67L381.90,210.18L337.33,280.17M415.55,252.67L381.90,210.18L415.55,157.33M381.90,210.18L415.55,252.67L415.55,157.33M381.90,210.18L415.55,252.67L415.55,292.00M415.20,305.50L415.20,271.50L415.55,252.67M415.20,305.50L415.20,271.50L415.55,292.00M415.20,271.50L415.20,305.50L415.17,299.50M415.20,271.50L415.20,305.50L415.17,355.17M480.30,305.50L480.30,271.50L480.45,252.67M480.30,305.50L480.30,271.50L480.45,292.00M480.30,271.50L480.30,305.50L480.33,298.50M480.30,271.50L480.30,305.50L480.33,355.67\"/><circle cx=\"447.89\" cy=\"141.45\" r=\"21.39\"/><circle cx=\"447.89\" cy=\"323.93\" r=\"21.33\"/><circle cx=\"447.88\" cy=\"556.88\" r=\"21.32\"/><circle cx=\"447.85\" cy=\"599.92\" r=\"21.27\"/><circle cx=\"447.91\" cy=\"642.82\" r=\"21.34\"/><circle cx=\"447.91\" cy=\"880.30\" r=\"21.41\"/><circle cx=\"447.89\" cy=\"1044.73\" r=\"21.49\"/></g></g></defs>\n  <g id=\"bTop\"><use href=\"#enzBand\"/></g><g id=\"bBot\"><use href=\"#enzBand\"/></g>\n  <g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"square\"><line id=\"ln0\"/><line id=\"ln1\"/><line id=\"ln2\"/><line id=\"ln3\"/><line id=\"ln4\"/><line id=\"ln5\"/><line id=\"ln6\"/><line id=\"ln7\"/>\n  <circle id=\"rg0\"/><circle id=\"rg1\"/><circle id=\"rg2\"/><circle id=\"rg3\"/></g></svg>\n\n<nav id=\"pill\" class=\"idle\" aria-label=\"Blends\"><p class=\"cur\" id=\"pillCur\">Pick a<br> scent</p></nav>";
/* ENZIWA scenes (moved out of index.html on 12 Dec 2026). The page markup is added here, then the engine below runs as before.
   Pages say what they are on <body>: data-page="home" (hero only, no wheel), "collection" (opens on the first scent) or "scent"
   with data-scent="<slug>" (opens on that scent). Every file path is built from ENZ.ROOT (site.js), so the pages work at
   any depth and keep working after the address changes to another scent. */
var ENZ=window.ENZ, ROOT=ENZ.ROOT, PAGE=document.body.getAttribute("data-page")||"home";
var GRID_PAGE=PAGE==="collection" && !!document.querySelector(".grid-sec"), FROM_GRID=false, LOOP_ON=false;
var SDATA=window.ENZ_SCENTS; if(!SDATA||!SDATA.length) throw new Error("scenes.js: window.ENZ_SCENTS missing");   // the scents in number order, from src/data/scents.json (BaseLayout sets it before this file)
var SLUGS=SDATA.map(function(s){ return s.slug; });   // same order as BL below
var START_J=PAGE==="scent"?SLUGS.indexOf(document.body.getAttribute("data-scent")):(PAGE==="collection" && !GRID_PAGE)?0:-1;
if(PAGE==="scent" && START_J<0) START_J=0;
var SCENT=PAGE==="scent";
function freeScroll(){ return PAGE==="home" || GRID_PAGE; }
function A(u){ return ENZ.url(u); }
var _extra=STAGE_EXTRA.split("{ROOT}").join(ROOT), _ov=OVERLAY_MARKUP.split("{ROOT}").join(ROOT);
var _trackEl=document.getElementById("track"), _stageEl=document.getElementById("stage");
if(_trackEl && _stageEl){
  _stageEl.insertAdjacentHTML("beforeend",_extra);
  _trackEl.insertAdjacentHTML("afterend",_ov);
} else {
  document.body.insertAdjacentHTML("afterbegin",'<div id="track"><div id="stage"><canvas id="fx"></canvas><canvas id="fxm" aria-hidden="true"></canvas><div id="hero"></div>'+_extra+'</div></div>'+_ov);
}
/* (12 Dec) the address follows the scent on screen: /scents/<slug>/, so it can be shared, and Back steps through the scents seen */
var ADDR_READY=false, ADDR_POP=false;
function scentTitle(i){ return SDATA[i].name+", No. "+SDATA[i].n+" | ENZIWA"; }
function pageAddr(i){
  if(PAGE==="home" || i<0 || !ADDR_READY) return;
  var u=ROOT+"scents/"+SLUGS[i]+"/";
  document.title=scentTitle(i);
  if(location.href.split("#")[0].split("?")[0]===u) return;
  try{ if(ADDR_POP) history.replaceState({j:i},"",u); else history.pushState({j:i},"",u); }catch(e){}
}
function addrIndex(){ var p=location.pathname, m=p.match(/\/scents\/([a-z-]+)\/?(index\.html)?$/);
  if(m) return SLUGS.indexOf(m[1]); if(/\/collection\/?(index\.html)?$/.test(p)) return 0; return -1; }
/* (12 Dec) ONE place for every call to action: the Home button, the bar button and Explore pop-up button on each scent, the top
   corner word and the About button. mode "list": until the January release they all say label and go to url (the scent quiz,
   which joins the Priority List). mode "order": they go back to Order on WhatsApp with the message builder at the end of the page. */
var CTA=ENZ.CTA;   /* (12 Dec) the one CTA setting now lives in site.js */
(function(){
// Per-scent scene visuals, keyed by slug (scent facts live in src/data/scents.json; how each picture is framed lives in src/data/scene-frames.mjs)
// sc: placeholder scene colours (top, bottom), picked from different parts of the colour wheel
var SCENE = {
  "tamu-orchard":{
   col:["#b9cf6a","#e8d7a8","#d9c7a0"], sc:["#ece4b4","#a9b86a","#4f6a32"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette (TJ, 3 Dec): cream words for Home, About and the chosen tag, apple red for the lit number, deep orchard green glass
   nav:{alt:"#F4E9C8", hi:"#D2423C", tag:"rgba(16,52,30,.92)", edge:"rgba(244,233,200,.85)", glass:"rgba(12,42,24,.42)",
        navsh:"0 1px 3px rgba(0,0,0,.85),0 0 14px rgba(6,24,12,.9)"},
   // the garden is dense green and coral, so frosted glass would not read: solid cream letters over a soft dark green shade at the top, as on Oud Panga
   nameStyle:{fill:["#FFF7E0","#F4E9C8","#E2D2A4"], op:0.95, glow:"rgba(10,30,16,.55)", blur:18, shade:0.40, shadeTo:0.42, shadeRGB:"12,40,22"},
  },
  "velvet-zawadi":{
   col:["#e0606e","#7a4a32","#b87a3a"], sc:["#e58a95","#8a3a3f","#3a1a17"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette (5 Dec): a pale cream velvet wall, so like Omeya Dew a light page: chocolate brown words, strawberry red lit number
   nav:{alt:"#5A3222", pop:"#5A3222", hi:"#C41E2A", light:true},
   nameStyle:{kind:"press", inner:true, tint:"90,50,34", op:0.85, d:0},   // (TJ, 5 Dec) the name in see-through chocolate brown; strawberry red was tried and dropped
  },
  "ruby-oba":{
   col:["#b0243c","#9a3050","#8a5a3a"], sc:["#c2425a","#7a1530","#2e0612"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette (TJ, 21 Nov): teal, the opposite of cherry red on the colour wheel, for Home, About and the chosen tag;
   // warm gold (coral beads, brass lamp) for the lit number; deep cherry glass behind the tag and buttons
   nav:{alt:"#4FC3B8", cur:"#4FC3B8", hi:"#E8B84A", tag:"rgba(64,8,20,.92)", edge:"rgba(79,195,184,.8)", glass:"rgba(50,6,16,.42)",
        navsh:"0 1px 3px rgba(0,0,0,.85),0 0 14px rgba(20,2,8,.9)"},
      nameStyle:{kind:"press", inner:true, tint:"79,195,184", op:1, d:0},   // Ruby Oba (TJ, 29 Nov: the teal of Home and About, then fully solid at his ask; 27 Nov): one flat see-through black, lighter again at TJ's ask (was 0.75, then 0.45), solid letters, no shadow, glow, edge or gradient
      nameStyleTall:{kind:"press", inner:true, tint:"79,195,184", op:1, d:0},   // phones (TJ, 27 Nov): the same flat see-through black as desktop, over a warm haze of event lights painted into the top of the phone picture
  },
  "oud-panga":{
   col:["#d98a7a","#c0745c","#8a5640"], sc:["#d9894a","#a8452a","#5c1f14"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette from the couple (TJ, 21 Nov): gold words, emerald tag with a gold edge, dark green glass buttons,
   // strawberry red (the opposite of green, and a strawberry note) while Explore this scent is open
   nav:{alt:"#E2BC64", hi:"#C8323C", tag:"rgba(10,52,34,.92)", edge:"rgba(226,188,100,.85)", glass:"rgba(8,40,26,.42)",
        navsh:"0 1px 3px rgba(0,0,0,.85),0 0 14px rgba(4,20,10,.9)"},
   // the name in antique gold over a dark green shade across the top of the picture, instead of frosted glass
   nameStyle:{fill:["#F3DC9A","#D9AE52","#9C7225"], op:0.92, glow:"rgba(0,0,0,.55)", blur:18, shade:0.55, shadeTo:0.42, shadeRGB:"6,28,16"},
  },
  "omeya-dew":{
   col:["#e3b54a","#8fa35a","#5f6b45"], sc:["#f1d58a","#c9a14a","#6b5a2a"], hover:true,
   bot:"o",   // its own bottle frames, lit by this scene (img/ob*), shown while this scene is behind the bottle
   // pattern button, as a share of the scene image: wide, on the horizon above the lion's back; tall, on the grass between the tree and the lion
   nav:{alt:"#A5452A", pop:"#A5452A", hi:"#E9A23B", light:true},   // page palette (TJ, 16 Dec): sunrise clay, the red earth of the village; the violet of 21 Nov was dropped; marigold gold for the lit number. light (TJ, 3 Dec): a pale photo, so the phone number column turns clay too
   nameStyle:{kind:"press", inner:true, tint:"165,69,42", op:0.8, d:0},   // (TJ, 3 Dec) the white glass name vanished into the pale sky: a soft see-through colour instead, clay since 16 Dec
   seal:{wide:[0.156,0.335], tall:[0.25,0.532]},   // tall: where TJ sketched it, on the grass just below the horizon (15 Nov)
   // order of the note pictures in the pop-up, tall and low alternating (scents.json keeps its own order)
   row:{top:["Blackcurrant","Neroli","African marigold"], heart:["Violet","Jasmine","Cyclamen"], base:["Vetiver","Cedar","Musk"]},
  },
  "timbila-truffle-royale":{
   col:["#c88a3a","#a07a50","#6a4a2a"], sc:["#d9a35a","#8a5a28","#3a2410"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette (4 Dec): a near black carved room, so warm gold words and edges, ember orange for the lit number, near black brown glass
   nav:{alt:"#E6BE6A", cur:"#E6BE6A", hi:"#E8743A", tag:"rgba(26,16,6,.92)", edge:"rgba(230,190,106,.85)", glass:"rgba(20,12,4,.45)",
        navsh:"0 1px 3px rgba(0,0,0,.9),0 0 14px rgba(10,6,2,.95)"},
   // the name in gold (TJ, 4 Dec: "gold letters"): metallic gold, light at the top, deeper in the middle, catching light again at the foot
   oneLineW:true,   // computer screens: the name on one line (WORDS "TIMBILA TRUFFLE ROYALE 1"), sized above the bottle cap like the other names, so it clears both heads; phones keep three lines
   twoLineT:true,   // (TJ, 6 Dec) phones: two lines, TIMBILA over TRUFFLE ROYALE (WORDS "TIMBILA TRUFFLE ROYALE 2"), so the pop up starts under the whole name
   // (TJ, 7 Dec) phones: the two line name now sits at the top like every other page (it used to sit on the label box, leaving a gap above)
   // (TJ, 4 Dec, second pass: "too bright") an older antique gold, nearer bronze and brass, a little see through so the carved wall shows in the letters
   nameStyle:{fill:["#D9B36A","#B88A3E","#8C6424","#A87B34"], op:0.85, glow:"rgba(0,0,0,.45)", blur:10, shade:0.25, shadeTo:0.35, shadeRGB:"10,6,2"},
  },
  "sabo-silk":{
   col:["#5a6ad0","#e0c0d0","#c0a888"], sc:["#a9b8e8","#5a6ab0","#1e2a5e"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette: warm dusk amber words (opposite the page's blue), deep navy glass, periwinkle for the lit number
   nav:{alt:"#F0B77A", hi:"#A9B4F5", tag:"rgba(14,20,52,.92)", edge:"rgba(240,183,122,.85)", glass:"rgba(12,18,48,.42)",
        navsh:"0 1px 3px rgba(0,0,0,.85),0 0 14px rgba(6,10,30,.9)"},
   // the name is sheer like her silk and a clean crisp see-through line on the dusk sky (TJ, 22 Nov: no emboss outside the line, keep the transparency)
   nameStyle:{kind:"press", inner:true, tint:"226,231,255", op:0.50, d:0},   // one flat colour, see-through, no shadow or edge (TJ, 22 Nov)
  },
};
/* (21 Dec 2026) the scent facts (number, name, notes, description, tease, sky pictures) come from src/data/scents.json through
   window.ENZ_SCENTS (BaseLayout), in number order; SCENE above only holds how each scene looks, keyed by slug.
   s.frame is the scent's entry in src/data/scene-frames.mjs; a shape with no fg there gets the empty placeholder. */
var BL = SDATA.map(function(s){
  var v=SCENE[s.slug]; if(!v) throw new Error("scenes.js: no SCENE entry for "+s.slug);
  var b={n:s.n, name:s.name, top:s.top, heart:s.heart, base:s.base, desc:s.desc, tease:s.tease};
  for(var key in v) b[key]=v[key];
  var layer=function(f,sky){ return Object.assign({fg:"img/empty-fg.webp"},f,{sky:sky}); };
  b.layers={wide:layer(s.frame.wide,s.sky), tall:layer(s.frame.tall,s.skyTall)};
  return b; });
var TIERS=["top","heart","base"], TL={top:"Top",heart:"Heart",base:"Base"};
var CREAM="#F2EACF";
var HFZ=false;   // (TJ, 4 Dec) Home held still: the couple freeze from the tap on a number until Home is hidden

var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var mq = window.matchMedia("(max-width:700px)");
var $=function(id){return document.getElementById(id)};
var stage=$("stage"), track=$("track"), hero=$("hero"), fx=$("fx"), fc=fx.getContext("2d"), fxm=$("fxm"), mfc=fxm.getContext("2d"), panel=$("panel"), groups=$("groups"),
    card=$("card"), scrim=$("scrim"), pillCur=$("pillCur"), pillBtns=[].slice.call(document.querySelectorAll("#pill button[data-i]"));

// timeline inside one blend (t from 0 to 1)
var T={spin1:0.12, ho1:0.14, press:0.25, cap0:0.45, cap1:0.55, panel0:0.60, panel1:0.68, pout0:0.84, pout1:0.90, out0:0.88};
var SPRAY_S=4.8;          // spray plays in real time, close to the 5 s clip
var FAST=2.2;             // spray speed once the reader has already scrolled to where the cap goes back on
var FADE_S=0.5;           // newer scene and mist fade back when scrolling above the press point

var SEG=4, START=1, TOTAL=START+SEG*BL.length; // in stage heights
var H=1, W=1, dpr=1;

// assets in img: bottle frames with a see-through background (b*), and per clip the mist filmed on black (w_, drawn with screen) and reveal masks (m_)
var FR=ENZ.framing;   // where the pictures and names sit (framing.js)
var SQ={w:854, h:480, cx:FR.BOTTLE.cx, base:FR.BOTTLE.base, capTop:FR.BOTTLE.capTop, capRest:FR.BOTTLE.capRest, nozY:220, spin:30, lift:27, down:21, out:30, mist:150, mask:75};
var CLIPK=BL.map(function(){return "k8"});   // which black clip each blend uses (one test clip for now)
// scene layer images, loaded per shape of screen (wide or tall) when first needed
var LAY=BL.map(function(){return {}});
/* (19 Dec 2026) a scene with no front layer uses empty-fg.webp (32 x 32, fully clear). The page waited a whole round trip for it after
   a Collection tap (the tap had already fetched the sky), so the flat placeholder showed first. The same 34 bytes are inlined here. */
var EMPTY_FG="img/empty-fg.webp", EMPTY_FG_DATA="data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvH8AHEAcQERGIiP4HAA==";
var pendingNb=null, nbTimer=0;
function flushNb(){ if(!pendingNb) return; var a=pendingNb; pendingNb=null; clearTimeout(nbTimer); a.forEach(function(k){ want(k,"low"); }); }
function layerImgs(j,shape,prio){
  var b=BL[j]; if(!b.layers) return null;
  if(!LAY[j][shape]){ var s=b.layers[shape], o={sky:new Image(),fg:new Image()};
    ["sky","fg"].forEach(function(k){ o[k].fetchPriority=prio||"high"; o[k].onload=function(){ if(W>1){buildScene(j); key=""; if(typeof SK!=="undefined" && j===SK.cur && PS[j]) flushNb();} }; o[k].src=s[k]===EMPTY_FG?EMPTY_FG_DATA:A(s[k]); });
    LAY[j][shape]=o; }
  return LAY[j][shape];
}
function pad(n,k){return ("000"+n).slice(-k)}
function imgs(pre,n,k,ext){var a=[];for(var j=0;j<n;j++){var im=new Image();im.decoding="async";im.src=ROOT+"img/"+pre+pad(j,k)+ext;a.push(im)}return a}
// Frames come from sprite sheets (15 Nov 2026; the 8 bottle sheets were retired 19 Dec 2026, the 4 mist and mask sheets remain), because from Kampala each file takes about
// a second to start and the page was stalling. A frame is {img, sx, sy, sw, sh, c}: its cell in the sheet, and c = where that
// cell sits inside the full frame (shares of width and height), so drawF draws it exactly where the full frame would go.
// Rebuild the mist and mask sheets with tools/make_sheets.py whenever frames change.
var FULLC=[0,0,1,1];
// Loading queue (15 Nov 2026): on a slow connection everything downloading at once means nothing finishes early. Files are
// fetched three at a time in the order the visitor needs them (lower number first), the page redraws as each one lands,
// and a failed file is tried once more. Opening the pop-up moves its note pictures to the front.
var LQ=[], LACT=0;
function qload(im,url,prio){ LQ.push({im:im,url:url,p:prio,tries:0}); LQ.sort(function(a,b){return a.p-b.p}); pump(); }
function qbump(im){ LQ.forEach(function(it){ if(it.im===im) it.p=-1; }); LQ.sort(function(a,b){return a.p-b.p}); }
// (TJ, 6 Dec) notes were missing for 12 seconds and more after the pop-up opened: they waited behind bottle frames already
// downloading. qnow starts a file at once, outside the three at a time limit; qpri moves a file up the queue.
function qnow(im){ for(var k=0;k<LQ.length;k++) if(LQ[k].im===im){ qstart(LQ.splice(k,1)[0]); return; } }
function qpri(im,p){ LQ.forEach(function(it){ if(it.im===im && it.p>p) it.p=p; }); LQ.sort(function(a,b){return a.p-b.p}); }
function qstart(it){ LACT++;
    var okf=it.im.onload, errf=it.im.onerror;
    it.im.onload=function(e){ LACT--; key=""; bDrawn=""; if(okf) okf.call(this,e); pump(); };
    it.im.onerror=function(e){ LACT--; it.im.onload=okf; it.im.onerror=errf;
      if(it.tries<1){ it.tries++; setTimeout(function(){ LQ.unshift(it); pump(); },1500); } else if(errf) errf.call(this,e);
      pump(); };
    var u=A(it.url); it.im.src=u+(it.tries?(u.indexOf("?")>=0?"&":"?")+"r="+it.tries:""); }
function pump(){ while(LACT<3 && LQ.length) qstart(LQ.shift()); }
function sheetSeq(file,n,cols,cw,ch,c,prio){ var im=new Image(); im.decoding="async"; qload(im,"img/"+file,prio==null?3:prio); var a=[];
  for(var k=0;k<n;k++) a.push({img:im, sx:(k%cols)*cw, sy:Math.floor(k/cols)*ch, sw:cw, sh:ch, c:c}); return a; }
function drawF(ctx,f,x,y,w,h){ var c=f.c; ctx.drawImage(f.img,f.sx,f.sy,f.sw,f.sh,x+c[0]*w,y+c[1]*h,c[2]*w,c[3]*h); }
/* (19 Dec 2026) the old 3D bottle frame sheets (sheet-b*, sheet-ob*) are retired to archive/img: Home shows only the hero and the
   scent pages draw the Live Glass bottle (drawRealBottle), so the frame sets stay empty and nothing is downloaded for them */
var BSETS={};
function bset(pre){ if(!BSETS[pre]) BSETS[pre]={s:[], l:[], d:[], o:[]}; return BSETS[pre]; }
function preFor(j){ return (j>=0 && j<BL.length && BL[j].bot) ? BL[j].bot+"b" : "b"; }
/* (19 Dec 2026) scenes load only when they can be reached: a scent page loads its own scene before anything else, then the scents
   either side for the chevrons (wheelPick asks again after every slide). Home loads none: the hero needs only the sizes in BL, and
   the collection grid fetches a tile's scene itself. A blend's notes load with its scene (notesFirst) or when its pop-up opens. */
var WANT=BL.map(function(){return ""});
function want(j,prio){ if(j<0 || j>=BL.length) return; prio=prio||"high";
  if(WANT[j]){ if(prio==="high") WANT[j]="high"; return; }   // a neighbour that becomes the scent on screen loads any new shape first
  WANT[j]=prio; layerImgs(j, innerWidth/innerHeight<0.9 ? "tall" : "wide", prio); }
want(START_J);
// per blend mist and masks load on demand: the current blend and the next one
var MIST=BL.map(function(){return []}), MASK=BL.map(function(){return []});
function ensure(j){ if(j<BL.length && !MIST[j].length){ var k=CLIPK[j];   /* mist at half size in 3 sheets of 50, masks at half size in one sheet */
  MASK[j]=sheetSeq("sheet-"+k+"-m.webp",SQ.mask,15,214,240,FULLC,2);
  MIST[j]=[0,1,2].reduce(function(a,s){return a.concat(sheetSeq("sheet-"+k+"-w"+s+".webp",50,10,427,240,FULLC,2))},[]); } }
function ok(im){ if(im && im.img) im=im.img; return im && im.complete && im.naturalWidth>0 }
function pick(arr,j){if(!arr.length) return null; j=Math.max(0,Math.min(arr.length-1,j)); while(j>=0 && !ok(arr[j])) j--; return j<0?null:arr[j]}

function mk(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
var M=mk(1,1), mc=M.getContext("2d");          // reveal mask, stage space
var SS=mk(1,1), ssx=SS.getContext("2d");       // scene cut by the mask
var FZ=mk(1,1), fzx=FZ.getContext("2d");       // frozen composite while fading back
var ZF=mk(1,1), ZM=mk(1,1);                    // (4 Dec) a scene and mist left behind by a second tap over Home, fading out
var SC=BL.map(function(){return mk(1,1)});     // one scene per blend

/* (TJ, 27 Nov) phone: the chosen blend's bottle stands in the upper right, level with the column of numbers (same height as before).
   Its right edge is always 16px from the screen edge, the same spot on every blend page, so it never hops. The label no longer grows out of
   the number (see placeTag), so the column is only number wide. The strip the bottle frames occupy is 102 frame units wide (51 each side of the centre).
   The mist and reveal are centred on the nozzle, so they are made big enough to cover the screen from the new spot. */
function fitBottle(){
  var s=L.s, mob=W/H<0.9, hw=51*s;
  if(mob) L.x=(W-16-hw)-SQ.cx*s;
  var px=L.x+SQ.cx*s;
  MS=Math.max(mob?1.5:1, W*1.08/(SQ.w*s), mob?2.08*Math.max(px,W-px)/(SQ.w*s):0);   // the mist always spans the full width, so no edge of the clip shows
  key="";
}
/* (TJ, 27 Nov) phone: the chosen blend's label (name, line, Explore this scent) sits in one fixed spot: its top 12px under the drawn blend
   name (never lower than keeps its bottom on the bottle's base), centred on the screen when that leaves 14px to the bottle and 12px to the
   column of numbers, otherwise centred in the gap. If it is too wide for the gap, its letters tighten a little. */
var TAGH=78, whlP=0, whl=null, HFY=0, whlHintSet=false;   // HFY: height of the home sprayer's nozzle on a phone   // label height with the Explore row open
function placeTag(){   /* (TJ, 27 Nov, second pass) one box size and one spot for every blend: as wide as the longest name needs, sitting under where
     the tallest (three line) name ends, so it never moves or changes size from one fragrance to the next */
  if(!mq.matches){   // back on a wide screen (a window resized from phone size): drop everything the phone layout set, so the bar sits at the bottom again
    TGB=null;
    var p0=$("pill"); if(p0 && p0.style.top){ p0.style.top="";
      [].forEach.call(p0.querySelectorAll(".tg"),function(t){ t.style.cssText=""; [].forEach.call(t.children,function(c){ c.style.letterSpacing=""; c.style.fontSize=""; }); }); }
    if(!p0 || !whl || typeof SK==="undefined") return;
    if(whl.scrollTop) whl.scrollTop=0;   // (TJ, 3 Dec) coming from phone size: drop the upright scroll, or the row sits out of sight
    var DP=56; p0.style.setProperty("--wp",DP+"px");   // (TJ, 2 Dec) the computer wheel: one step is 56px, five steps show
    if(Math.abs(DP-whlP)>0.01){ whlP=DP; whlCentre(SK.cur,false); } whlFade();
    if(!whlHintSet && SK.cur<0 && !RM){ whlHintSet=true; whlHintT=setTimeout(whlHint,1200); }
    return; }
  if(!mq.matches || typeof SK==="undefined" || !pillBtns.length || !$("pill") || !W) return;
  var tgs=pillBtns.map(function(b){return b.querySelector(".tg")}).filter(Boolean); if(!tgs.length) return;
  var colR=$("pill").getBoundingClientRect().left+56+12, botL=L.x+SQ.cx*L.s-51*L.s-14, avail=botL-colR;   // 56: the widest a chosen number gets, so the box is the same whichever is chosen
  var st=[[.16,10],[.12,10],[.08,10],[.05,9.5],[.03,9],[.02,8.5]], w=0;
  for(var k=0;k<st.length;k++){
    w=0;
    tgs.forEach(function(tg){
      var i=tg.querySelector("i"), ex=tg.querySelector(".ex"); tg.style.width="";
      i.style.letterSpacing=st[k][0]+"em"; i.style.fontSize=st[k][1]+"px";
      if(ex){ ex.style.letterSpacing=(st[k][0]*.75).toFixed(3)+"em"; ex.style.fontSize=(st[k][1]*.95)+"px"; }
      w=Math.max(w,tg.offsetWidth); });
    if(w<=avail) break; }
  w=Math.min(w,avail);
  var nb=0; BL.forEach(function(b,j){ var ps=PS[j], wd=wordOf(j); if(ps&&wd) nb=Math.max(nb,nameY(ps)+nameW(ps)*wd.h/wd.w); });
  var x=W/2-w/2; if(x<colR || x+w>botL) x=(colR+botL)/2-w/2;
  /* (TJ, 27 Nov) one level line: the wheel's middle spot, the middle of the box and the middle of the bottle */
  var base=L.y+SQ.base*L.s, bh=(SQ.base-SQ.capRest)*L.s, cy=base-bh/2, P=bh/5, y=cy-TAGH/2, pn=$("pill");
  var hfy=ENZ.heroFY||HFY, wy=(SK.cur<0&&hfy)?hfy+H*0.06:cy;
  if(SK.cur<0&&hfy&&$("heroCity")) wy=Math.max(wy,$("heroCity").getBoundingClientRect().bottom+14+24+16+(3*P-4)/2);   // the prompt never crowds KAMPALA on a short phone   // (TJ, 29 Nov) on Home the wheel drops clear of the logo, level with the gold sprayer opposite
  pn.style.setProperty("--wp",P.toFixed(2)+"px"); pn.style.top=Math.round(wy-(3*P-4)/2)+"px";
  if(whl && whl.scrollLeft) whl.scrollLeft=0;   // (TJ, 3 Dec) coming from computer size: drop the sideways scroll, or the numbers sit out of sight
  if(Math.abs(P-whlP)>0.01){ whlP=P; whlCentre(SK.cur,false); } whlFade();
  if(!whlHintSet && SK.cur<0 && !RM){ whlHintSet=true; whlHintT=setTimeout(whlHint,1200); }   // (TJ, 29 Nov) one time hint, first time Home is laid out on a phone
  tgs.forEach(function(tg){ tg.style.width=Math.round(w)+"px"; tg.style.left=Math.round(x)+"px"; tg.style.top=Math.round(y)+"px"; });
  var nb2={x:Math.round(x),y:Math.round(y),w:Math.round(w)};   // (4 Dec) a page whose name is pinned to the box follows it
  if(!TGB || TGB.x!==nb2.x || TGB.y!==nb2.y || TGB.w!==nb2.w){ TGB=nb2; BL.forEach(function(b,j){ if(b.nameOnTag && PS[j] && pinName(PS[j],j)) composeScene(j); }); }
}
var L={s:1,x:0,y:0,lift:0}, MS=1;  // MS: on a tall phone screen the mist and its reveal are drawn larger around the nozzle
function size(){
  H=stage.clientHeight; W=stage.clientWidth;
  track.style.height=H+"px";   // tap only: no scroll length
  dpr=Math.min(window.devicePixelRatio||1,1.5);
  L=FR.bottle(W,H); L.lift=0;
  fitBottle();
  if(!freeScroll()){
    fx.width=Math.round(W*dpr); fx.height=Math.round(H*dpr); fxm.width=fx.width; fxm.height=fx.height;
    [M,SS].forEach(function(c){c.width=W;c.height=H});
    FZ.width=fx.width; FZ.height=fx.height; ZF.width=ZM.width=fx.width; ZF.height=ZM.height=fx.height;
    BL.forEach(function(b,j){ if(WANT[j] || j===START_J) buildScene(j); });
  }
  key=""; placeTag();
}

// Every scene is three layers, back to front: sky, the blend name as flat frosted glass, then the foreground.
// The glass has no colour of its own: inside the letters sits a blurred, slightly lifted copy of the sky,
// lined up with the sky behind it, plus a faint white sheen. TJ's settings (13 Nov 2026):
// Visibility 78, Frost 60, Lightness 38, Parallax 67.
var GLASS={op:0.78, blur:0.60*18, bright:1+0.38*0.25, white:0.38*0.35};
var DEPTH=FR.DEPTH, NAMEBOX=FR.NAMEBOX;
var FILTER_OK=(function(){ try{ var t=mk(1,1).getContext("2d"); t.filter="blur(2px)"; return t.filter==="blur(2px)"; }catch(e){ return false; } })();
var PS=BL.map(function(){return null});        // prepared layers per blend
function shapeNow(){ return FR.shape(W,H); }
function nameClr(){ return FR.nameClear(shapeNow()); }
function sceneY0(ps){ return FR.top(ps,H); }
function sceneX0(ps){ return FR.left(ps,W); }
function nameY(ps){ return FR.nameTop(ps,W,H); }
function nameW(ps){ return FR.nameWidth(ps); }
var TGB=null;   // the phone label box (left, top, width) as placeTag last set it
function pinName(ps,j){   /* (TJ, 4 Dec) phone, a page with nameOnTag: the name block as wide as the label box, on its centre line, its foot 13px above the box;
     smaller only when that would rise into Home and About. It stays put while the picture drifts, as the box does. */
  var b=BL[j]; if(!b.nameOnTag || !TGB || shapeNow()!=="tall") return false;
  var wd=wordOf(j), foot=TGB.y-13, nw=TGB.w/b.nameOnTag, nh=nw*wd.h/wd.w;
  if(foot-nh<nameClr()){ nh=foot-nameClr(); nw=nh*wd.w/wd.h; } if(nh<20) return false;
  ps.nw=nw; ps.nx=TGB.x+TGB.w/2-nw/2; ps.ny=foot-nh; ps.path=namePath(j,nw); ps.done=""; return true;
}
function frostCopy(src,w,h){                   // the sky as seen through the glass: blurred, lifted, a touch richer, milky sheen
  var g=mk(Math.max(1,Math.round(w)),Math.max(1,Math.round(h))), c=g.getContext("2d");
  if(FILTER_OK){
    c.filter="blur("+GLASS.blur.toFixed(1)+"px) brightness("+GLASS.bright.toFixed(3)+") saturate(1.1)";
    c.drawImage(src,0,0,g.width,g.height); c.filter="none";
  } else {                                    // older Safari: blur by shrinking and enlarging, lift by adding light
    var f=Math.max(2,GLASS.blur/2), sm=mk(Math.max(1,Math.round(w/f)),Math.max(1,Math.round(h/f))), sc=sm.getContext("2d");
    sc.imageSmoothingQuality="high"; sc.drawImage(src,0,0,sm.width,sm.height);
    c.imageSmoothingQuality="high"; c.drawImage(sm,0,0,g.width,g.height);
    c.globalCompositeOperation="lighter"; c.globalAlpha=GLASS.bright-1; c.drawImage(g,0,0);
    c.globalCompositeOperation="source-over"; c.globalAlpha=1;
  }
  c.fillStyle="rgba(255,255,255,"+GLASS.white.toFixed(3)+")"; c.fillRect(0,0,g.width,g.height);
  return g;
}
function wordOf(j){                           // (4 Dec) a page can use a one line layout of its name on computer screens (oneLineW)
  var b=BL[j], n=b.name.toUpperCase(); return (b.oneLineW && shapeNow()==="wide" && WORDS[n+" 1"]) || (b.twoLineT && shapeNow()==="tall" && WORDS[n+" 2"]) || WORDS[n];
}
function namePath(j,lw){                       // the blend name outlines from TJ's Enziwa font, scaled to this name width
  var wd=wordOf(j), k=lw/wd.w;
  return new Path2D(wd.d.replace(/-?\d+(\.\d+)?/g,function(n){return (n*k).toFixed(2)}));
}
function buildScene(j){
  var shape=shapeNow(), s=BL[j].layers[shape], li=WANT[j]?layerImgs(j,shape,WANT[j]):null;   // a scene nobody can reach yet is not downloaded
  if(!(li&&ok(li.sky)&&ok(li.fg))){ PS[j]=null; drawFlat(j); return; }
  var ps=FR.place(s,wordOf(j),W,H);
  ps.sky=li.sky; ps.fg=li.fg; ps.fgd=s.fgd;   // fgd: this scene's front layer depth, if it moves with the sky
  pinName(ps,j);
  ps.glass=null;
  ps.path=namePath(j,nameW(ps));
  ps.done="";
  PS[j]=ps; if(typeof placeTag==="function") placeTag();
  composeScene(j);
}
function drawFlat(j){                          // until the layers have loaded: plain scene colour
  var cv=SC[j]; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); var c=cv.getContext("2d");
  var b=BL[j], g=c.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,b.sc[0]); g.addColorStop(.55,b.sc[1]); g.addColorStop(1,b.sc[2]);
  c.fillStyle=g; c.fillRect(0,0,cv.width,cv.height);
}
// parallax: each scene drifts gently over its own stretch of scroll, and with the pointer (or tilting a phone)
var mx=0, my=0, tx=0, ty=0;
window.addEventListener("pointermove",function(e){ if(e.pointerType==="mouse"){ mx=e.clientX/W-.5; my=e.clientY/H-.5; } },{passive:true});
window.addEventListener("deviceorientation",function(e){ if(e.gamma!=null){ var nx=Math.max(-.5,Math.min(.5,e.gamma/40)), ny=Math.max(-.5,Math.min(.5,(e.beta-45)/60)); if(Math.abs(nx-mx)>0.015) mx=nx; if(Math.abs(ny-my)>0.015) my=ny; } });
function layerOff(ps,u,d){ return FR.drift(ps,W,H,u,d,RM?0:FR.PARALLAX,tx,ty); }
function sceneU(j,p){ return cl((p-(START+SEG*(j+T.press)))/SEG); }   // 0 when the scene is revealed, 1 when the next one is
function composeScene(j,p){
  var ps=PS[j]; if(!ps) return;
  if(p==null||isNaN(p)) p=cur; if(p==null||isNaN(p)) p=0;
  var u=sceneU(j,p), os=layerOff(ps,u,DEPTH.sky), ow=ps.nx!=null?[0,0]:layerOff(ps,u,DEPTH.word), of=layerOff(ps,u,ps.fgd!=null?ps.fgd:DEPTH.fg);
  var k=[os,ow,of].map(function(o){return Math.round(o[0]*4)+","+Math.round(o[1]*4)}).join("|")+"|"+W+"|"+H+"|"+dpr;
  if(k===ps.done) return false; ps.done=k;
  var cv=SC[j]; if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){ cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); }
  var c=cv.getContext("2d"), x0=sceneX0(ps), y0=sceneY0(ps), ny=nameY(ps), nx=ps.nx!=null?ps.nx:W/2-nameW(ps)/2;   // the name stays centred on screen (or on a pinned spot, pinName)
  { var wdr=wordOf(j); ps.nrect=[nx+ow[0], ny+ow[1], nameW(ps), nameW(ps)*wdr.h/wdr.w]; }   // (6 Dec) where the name is, for the page chevrons
  c.setTransform(dpr,0,0,dpr,0,0); c.globalAlpha=1;
  c.drawImage(ps.sky,x0+os[0],y0+os[1],ps.w,ps.h);
  var ns=(shapeNow()==="tall" && BL[j].nameStyleTall) || BL[j].nameStyle;   // a page can style its name differently on phones
  if(ns && ns.kind==="press"){                 // (TJ, 22 Nov) each page styles its name its own way. "press": sheer letters pressed into the
    var wdp=wordOf(j), nhp=nameW(ps)*wdp.h/wdp.w, dd=Math.max(0.8,nhp*ns.d);   // picture: a dark edge above, a light edge below, a see-through tinted face
    var px=nx+ow[0], py=ny+ow[1];
    if(ns.inner){   /* (TJ, 22 Nov) a clean crisp line: nothing drawn outside the letters; any shading stays inside the line */
      c.save(); c.translate(px,py); c.clip(ps.path,"evenodd");
      c.globalCompositeOperation=ns.mode||"source-over"; c.globalAlpha=ns.op;
      c.fillStyle="rgb("+ns.tint+")"; c.fill(ps.path,"evenodd"); c.restore();           // the see-through face, crisp at the edges
    } else {
    c.save(); c.translate(px-dd*0.6,py-dd); c.fillStyle=ns.lo; c.fill(ps.path,"evenodd"); c.restore();
    c.save(); c.translate(px+dd*0.6,py+dd); c.fillStyle=ns.hi; c.fill(ps.path,"evenodd"); c.restore();
    c.save(); c.translate(px,py); c.globalCompositeOperation=ns.mode||"source-over"; c.globalAlpha=ns.op;
    if(ns.glow){ c.shadowColor=ns.glow; c.shadowBlur=ns.blur||0; }
    c.fillStyle="rgb("+ns.tint+")"; c.fill(ps.path,"evenodd"); c.restore();
    }
  } else if(ns){                                      // busy photo (Oud Panga): a dark shade across the top, then solid metal letters
    var gy=y0+os[1], sh=c.createLinearGradient(0,gy,0,gy+ps.h*ns.shadeTo);
    sh.addColorStop(0,"rgba("+ns.shadeRGB+","+ns.shade+")"); sh.addColorStop(1,"rgba("+ns.shadeRGB+",0)");
    c.fillStyle=sh; c.fillRect(x0+os[0],gy,ps.w,ps.h*ns.shadeTo);
    var wd=wordOf(j), nh=nameW(ps)*wd.h/wd.w;
    c.save();
    c.translate(nx+ow[0], ny+ow[1]);
    var gg=c.createLinearGradient(0,0,0,nh); ns.fill.forEach(function(s,q){ gg.addColorStop(q/(ns.fill.length-1),s); });
    c.globalAlpha=ns.op; c.shadowColor=ns.glow; c.shadowBlur=ns.blur; c.shadowOffsetY=ns.blur*0.15;
    c.fillStyle=gg; c.fill(ps.path,"evenodd");
    c.restore();
  } else {
  c.save();
  c.translate(nx+ow[0], ny+ow[1]);
  c.clip(ps.path,"evenodd");
  c.setTransform(dpr,0,0,dpr,0,0);
  c.globalAlpha=GLASS.op;
  if(!ps.glass) ps.glass=frostCopy(ps.sky,ps.w,ps.h);
  c.drawImage(ps.glass,x0+os[0],y0+os[1],ps.w,ps.h);   // the frosted copy lines up with the sky behind it
  c.restore();
  }
  c.drawImage(ps.fg,x0+of[0],y0+of[1],ps.w,ps.h);
  return true;
}

var shown=-1;
function build(i){
  var b=BL[i]; shown=i;   // (19 Dec 2026) mist and masks load in go() and homeAgain(), the only ways a spray starts
  $("num").textContent="No. "+b.n; $("name").textContent=b.name; $("desc").textContent=b.desc;
  groups.innerHTML="";
  TIERS.forEach(function(t,ti){
    var g=document.createElement("div"); g.className="grp"; g.innerHTML="<h5>"+TL[t]+"</h5>"; groups.appendChild(g);
    b[t].forEach(function(nm){
      var c=document.createElement("button"); c.type="button"; c.className="chip"; c.innerHTML="<i style='background:"+b.col[ti]+"'></i>"+nm;
      c.onclick=function(e){openCard(nm,t,c,e)}; g.appendChild(c);
    });
  });
  closeCard(); key="";
  pillBtns.forEach(function(x,j){x.classList.toggle("active",j===i)});
}

// card
function openCard(nm,t,el,e){
  e.stopPropagation();
  $("cName").textContent=nm; $("cTier").textContent=TL[t]+" note"; $("cTier").style.color=BL[shown].col[TIERS.indexOf(t)];
  card.classList.add("show");
  if(!mq.matches){
    var r=el.getBoundingClientRect();
    var x=Math.max(12,Math.min(r.left,W-252)), y=r.top-card.offsetHeight-10;
    if(y<12) y=r.bottom+10;
    card.style.left=x+"px"; card.style.top=y+"px";
  } else { card.style.left=""; card.style.top=""; scrim.classList.add("show"); }
}
function closeCard(){ card.classList.remove("show"); scrim.classList.remove("show"); }
$("cardX").onclick=closeCard; scrim.onclick=closeCard;
card.onclick=function(e){e.stopPropagation()};
document.addEventListener("click",closeCard);

// pattern button: the white label band in the scene; pressing it splits the band into the top and bottom edges of a pop-up,
// plain lines grow from the end rings to the corners, the sides draw in, then frosted glass fills the frame. The pattern is never stretched.
var seal=$("seal"), bloom=$("bloom"), veil=$("veil"), shade=$("popShade");
var BCX=19.865, BCY=14.325, BHALF=12.63;       // band centre and half length to the outer edge of the end rings, label mm
var pop={t:0, goal:0, i:-1, reopen:-1, drawn:"", s0:null}, sealJ=-1;   // reopen: the blend whose pop up opens again once its scene has played
function placeSeal(i,p,show){
  var b=BL[i], ps=PS[i], shape=shapeNow(); sealJ=i;
  /* the link is no longer drawn on the scene: it is part of the chosen blend's tag (TJ, 20 Nov) */
  seal.style.opacity=0; seal.style.pointerEvents="none";
  if(typeof setEx==="function" && typeof SK!=="undefined" && SK) setEx(!!(b&&b.seal&&ps&&show>0.5&&SK.cur===i), pop.t>0||pop.goal>0);
  return;
  if(!b||!b.seal||!ps||!b.seal[shape]||show<=0){ seal.style.opacity=0; seal.style.pointerEvents="none"; return; }
  var u=sceneU(i,p), of=layerOff(ps,u,ps.fgd!=null?ps.fgd:DEPTH.fg), f=b.seal[shape];
  var x=(W-ps.w)/2+of[0]+f[0]*ps.w, y=(H-ps.h)/2+of[1]+f[1]*ps.h, half=seal.offsetWidth/2+8;
  x=Math.max(half,Math.min(W-half,x));
  seal.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px) translate(-50%,-50%)";
  var a=pop.t>0||pop.goal>0?0:show;
  seal.style.opacity=a.toFixed(3); seal.style.pointerEvents=a>0.5?"auto":"none"; seal.classList.toggle("on",a>0.5);
}
function popRect(){   // nearly full width, from just under the big blend name down to above the strip kept for the menu
  var mob=mq.matches, j=pop.i>=0?pop.i:shown, ps=PS[j], top=H*0.2;
  var dy=0;
  if(ps){ var wd=wordOf(j); top=nameY(ps)+nameW(ps)*(wd.l1||wd.h)/wd.w+(mob?10:16);   // a name on several lines: the pop-up starts under its first line
    dy=layerOff(ps,sceneU(j,cur),DEPTH.word)[1]; }   // the name drifts with parallax: the frame moves with it, so the gap under the name never changes
  var m=mob?12:Math.max(16,W*0.02), bottom=H-(mob?96:Math.max(104,H*0.11));
  return {x:m, y:top+dy, w:W-2*m, h:Math.max(220,bottom-top)};
}
// note library: one picture per note, looked up by name in img/ (neroli.webp plus neroli-depth.webp for its depth),
// so a note used by several blends shows the same picture. A note without a picture yet gets a plain placeholder tile.
var NOTES={}, noteRow=$("noteRow"), TILES=[];
function slug(nm){ return nm.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
function noteAsset(nm,wide){        // wide: the lying-down version made for the phone column (slug-wide.webp); missing ones fall back to the normal picture
  var k=slug(nm)+(wide?"-wide":""); if(NOTES[k]) return NOTES[k];
  var n=NOTES[k]={img:new Image(), dep:new Image(), ok:0, tex:null};
  n.img.onload=function(){n.ok|=1; if(n.ok===3&&NG) NG.prep(n);}; n.dep.onload=function(){n.ok|=2; if(n.ok===3&&NG) NG.prep(n);}; n.img.onerror=n.dep.onerror=function(){n.ok=-1};
  qload(n.img,"img/"+k+".webp",6); qload(n.dep,"img/"+k+"-depth.webp",6); return n;   // notes come last unless the pop-up is opened
}
function fillPop(j){
  readMore(0); var b=BL[j]; $("pNum").textContent="No. "+b.n; $("pName").textContent=b.name; $("pDesc").textContent=b.desc; pTx.textContent=b.tease+"..."; voSet(j);
  noteRow.innerHTML=""; TILES=[];
  TIERS.forEach(function(t,ti){            // nine slots in order: top notes left, heart middle, base right
    ((b.row&&b.row[t])||b[t]).forEach(function(nm){
      var bt=document.createElement("button"); bt.type="button"; bt.className="nt"; bt.setAttribute("aria-label",nm);
      var cv=document.createElement("canvas");
      var tg=document.createElement("span"); tg.className="tag"; tg.innerHTML="<b></b><i></i>"; tg.firstChild.textContent=nm; tg.lastChild.textContent=TL[t];
      var hl=document.createElement("span"); hl.className="hl"; var hd=document.createElement("span"); hd.className="hd";
      bt.appendChild(cv); bt.appendChild(hl); bt.appendChild(hd); bt.appendChild(tg); bt.onclick=function(e){openCard(nm,t,bt,e)}; noteRow.appendChild(bt);
      TILES.push({el:bt, cv:cv, tg:tg, hl:hl, hd:hd, n:noteAsset(nm), nm:nm, tier:t, w:0, k:TILES.length});
      [TILES[TILES.length-1].n].forEach(function(a){ if(a){ qnow(a.img); qnow(a.dep); } });   // pop-up open: its notes start downloading at once
    });
  });
}
// Phones (16 Dec 2026, TJ): text on top, full width, the description cut to three lines with a "Read more" button (it swaps the notes
// for the whole description). Under it the notes use the full width of the pop-up as three rows, Top, Heart, Base, each led by a small
// tier label. In a row the notes are spread evenly in equal cells; each upright picture is fitted whole into its cell (never cropped), its
// bottom on the row's baseline, with its name under it, centred and free to wrap inside the cell. No leader lines. The rows share the
// height between the text and the bottom border, so no name or picture can meet another.
var pMore=document.createElement("button"); pMore.type="button"; pMore.id="pMore"; pMore.textContent="Read more";
var pAct=document.createElement("div"); pAct.className="pact"; $("pDesc").parentNode.insertBefore(pAct,$("pDesc"));
// (16 Dec 2026, TJ) the pop-up's words: under the name one line (Unisex, 50 ml, 100K Ush); beside it Listen, then the first line cut off just before
// the name's meaning, with "Read more". Read more clears the notes away and the whole description takes their place, on phones and computers.
var pMeta=document.createElement("p"); pMeta.className="pmeta"; pMeta.innerHTML="<span>Unisex</span><span>50 ml</span><span>100K Ush</span>"; $("pDesc").parentNode.insertBefore(pMeta,pAct);
var pTease=document.createElement("p"), pTx=document.createElement("span"); pTease.className="tease"; pTx.className="ttx"; pTease.appendChild(pTx); pTease.appendChild(pMore); pAct.appendChild(pTease);
var readOpen=0;
function readMore(on){ readOpen=on?1:0; veil.classList.toggle("rd",!!readOpen); pMore.textContent=readOpen?"Show notes":"Read more"; if(!readOpen) veil.querySelector(".pin").scrollTop=0; }
pMore.onclick=function(e){ e.stopPropagation(); readMore(!readOpen); };
// (16 Dec 2026, TJ) Listen: each scent's description read aloud (assets/voice-SLUG.mp3). Nothing downloads until it is pressed, it never starts by
// itself, and it stops when the pop-up shuts, the scent changes or the page is left, so two voices never overlap.
var VLEN={"tamu-orchard":31,"velvet-zawadi":29,"ruby-oba":29,"oud-panga":29,"omeya-dew":37,"timbila-truffle-royale":31,"sabo-silk":27};
var lsn=document.createElement("button"), VO=null, voK=""; lsn.type="button"; lsn.className="lsn";
lsn.innerHTML='<span class="l-fill" aria-hidden="true"></span><svg class="l-ic" viewBox="0 0 16 16" aria-hidden="true"><path class="l-play" d="M3 1.5 14 8 3 14.5Z"/><path class="l-pause" d="M3 2h3.6v12H3ZM9.4 2H13v12H9.4Z"/></svg><span class="l-tx"></span><span class="l-t"></span>';
pAct.insertBefore(lsn,pTease);
function voSay(w){ lsn.querySelector(".l-tx").textContent=w; lsn.setAttribute("aria-label",w==="Listen"?"Listen to the description":w); }
function voDraw(){ var d=VO&&isFinite(VO.duration)&&VO.duration?VO.duration:(VLEN[voK]||30), c=VO?VO.currentTime:0, s=Math.max(0,Math.round(d-c));
  lsn.querySelector(".l-t").textContent=Math.floor(s/60)+":"+("0"+s%60).slice(-2); lsn.querySelector(".l-fill").style.transform="scaleX("+(c/d).toFixed(4)+")"; if(VO&&!VO.paused) requestAnimationFrame(voDraw); }
function voStop(){ var a=VO; VO=null; if(a){ a.pause(); a.removeAttribute("src"); a.load(); } lsn.classList.remove("on"); }
function voSet(j){ voStop(); voK=slug(BL[j].name); lsn.style.display=VLEN[voK]?"":"none"; voSay("Listen"); voDraw(); }
lsn.onclick=function(e){ e.stopPropagation();
  if(!VO){ var a=VO=new Audio(A("assets/voice-"+voK+".mp3")), mine=function(f){ return function(){ if(VO===a) f(); }; };
    a.addEventListener("playing",mine(function(){ lsn.classList.add("on"); voSay("Pause"); voDraw(); }));
    a.addEventListener("pause",mine(function(){ lsn.classList.remove("on"); if(!a.ended) voSay("Keep listening"); }));
    a.addEventListener("ended",mine(function(){ a.currentTime=0; lsn.classList.remove("on"); voSay("Listen again"); voDraw(); }));
    a.addEventListener("error",mine(function(){ VO=null; lsn.classList.remove("on"); voSay("Try again"); })); }
  var v=VO; if(v.paused){ if(!v.currentTime) voSay("Loading"); var p=v.play(); if(p&&p.catch) p.catch(function(){ if(VO===v&&v.paused) voSay("Listen"); }); } else v.pause(); };
lsn.onkeydown=function(e){ if(e.key===" "){ e.preventDefault(); e.stopPropagation(); if(!e.repeat) lsn.click(); } };   // the page blocks Space while the pop-up is open
window.addEventListener("pagehide",function(){ if(VO) VO.pause(); });
document.addEventListener("visibilitychange",function(){ if(document.hidden&&VO) VO.pause(); });
var TIERL=[];
function tierEls(){ if(!TIERL.length||TIERL[0].parentNode!==noteRow){ TIERL=TIERS.map(function(tr){ var s=document.createElement("span"); s.className="tier"; s.textContent=TL[tr]; noteRow.appendChild(s); return s; }); } }
function drawTilesPhone(t,time,R,line,d){
  tierEls();
  if(readOpen){ TILES.forEach(function(tl){ tl.el.style.display="none"; tl.tg.style.visibility="hidden"; }); TIERL.forEach(function(s){ s.style.opacity=0; }); return; }
  var pb=pAct.getBoundingClientRect().bottom, top=(pb>R.y?pb:R.y+150)+6, bot=line-28, padX=10, LAB=10, GAP=3, rows=[], hmax=0;
  TIERS.forEach(function(tr,ri){ rows[ri]=TILES.filter(function(tl){ return tl.tier===tr; }); });
  rows.forEach(function(row){
    var cw=(R.w-2*padX)/Math.max(1,row.length), tw=Math.floor(cw-8);
    row.forEach(function(tl){ if(tl.tw!==tw){ tl.tg.style.width=tw+"px"; tl._needTh=true; tl.tw=tw; } });
    row.cw=cw;
  });
  rows.forEach(function(row){
    row.forEach(function(tl){ if(tl._needTh || !tl.th){ tl.th=tl.tg.offsetHeight||12; tl._needTh=false; } });
    row.nh=row.reduce(function(m,tl){ return Math.max(m,tl.th); },0);
  });
  var fixed=0; rows.forEach(function(row){ fixed+=LAB+GAP+row.nh+GAP+4; });   // label, picture, name, and a gap before the next row
  var ph=Math.max(24,Math.min(120,(bot-top-fixed)/3)), y=top;
  rows.forEach(function(row,ri){
    var s=0.025, k0=row.length?row[0].k:0, lab=TIERL[ri];
    lab.style.left=(R.x+padX+4)+"px"; lab.style.top=y+"px"; lab.style.opacity=row.length?ease(rng(t,0.46+k0*s,0.66+k0*s)):0;
    var base=y+LAB+GAP+ph;
    row.forEach(function(tl,ci){
      var k=tl.k, n=tl.n, has=n.ok===3&&NG; tl.el.style.display=has?"block":"none"; tl.tg.style.visibility=has?"":"hidden"; if(!has) return;
      var kind=NOTE_KIND[slug(tl.nm)]||{}, asp=n.img.naturalWidth/n.img.naturalHeight, cw=row.cw;
      var w=Math.min(cw-6,ph*asp)*(kind.ph||1), h=w/asp; w=Math.round(w); h=Math.round(h);
      var key2=w+"x"+h; if(tl.w!==key2){ tl.w=key2; tl.cv.style.width=w+"px"; tl.cv.style.height=h+"px"; tl.cv.width=Math.round(w*d); tl.cv.height=Math.round(h*d); }
      var cx=R.x+padX+cw*(ci+0.5);
      if(tl.tg.parentNode!==noteRow){ noteRow.appendChild(tl.tg); }
      tl.el.style.left=(cx-w/2)+"px"; tl.el.style.bottom=(line-base)+"px"; tl.el.style.zIndex=1; tl.el.style.clipPath="none"; tl.cv.style.transform="";
      var r=ease(rng(t,0.50+k*s,0.72+k*s));                          // each one fades and rises in turn
      tl.el.style.opacity=r.toFixed(3); tl.el.style.transform="translateY("+((1-r)*14).toFixed(1)+"px)"; tl.el.style.pointerEvents=t>0.9?"auto":"none";
      tl.tg.style.transform="none"; tl.tg.style.left=(cx-cw/2+4)+"px"; tl.tg.style.top=(base+GAP)+"px"; tl.tg.style.zIndex=2;
      tl.tg.style.opacity=ease(rng(t,0.55+k*s,0.75+k*s)); tl.hl.style.opacity=0; tl.hd.style.opacity=0;
      if(r>0.001 && NG.up(n) && (tl.ngAt==null || tl.ngW!==tl.w || (!RM && time-tl.ngAt>=(t<1?0.08:0.04)))){   // NG.up: its pictures are on the GPU (until then it is tried again each frame)
        NG(n,tl.cv.width,tl.cv.height,time,RM?0:tx*2,RM?0:ty*2,k*1.7,kind.rest?0:0.35,tl.cv);
        tl.ngAt=time; tl.ngW=tl.w;
      }
    });
    y+=LAB+GAP+ph+GAP+row.nh+GAP+4;
  });
  NG.flush();
}
// one shared WebGL painter brings every picture to life: depth parallax with the pointer or phone tilt, a soft breeze, a slow glint of light.
// (23 Dec 2026) NG(...) only queues a note; NG.flush() paints all queued notes side by side on the one WebGL canvas in a single pass and then
// copies each into its own tile. Copying out of WebGL makes the browser wait for the GPU, so one wait per refresh instead of one per note
// (nine waits every 40 ms kept every frame at 50-90 ms while the pop-up was open).
var NG=(function(){
  var c=document.createElement("canvas"), gl=c.getContext("webgl",{preserveDrawingBuffer:true,premultipliedAlpha:false,alpha:true});
  if(!gl) return null;
  function sh(type,src){ var s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) console.error("note painter:",gl.getShaderInfoLog(s)); return s; }
  var pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}"));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,
    // cut-out plant: sways from its stem (base still, top moves most), shifts in depth with the pointer, a slow glint passes over it
    "precision mediump float;uniform sampler2D I,D;uniform vec2 M;uniform float T,P,A;varying vec2 v;"+
    "void main(){float up=pow(1.-v.y,1.6);float d=texture2D(D,v).r;"+
    "vec2 o=M*(d-.45)*.016*mix(.6,up,A);"+
    "o.x+=(sin(T*.8+P)*.014+sin(T*1.9+P*2.+v.y*6.)*.003)*up*A;o.y+=cos(T*1.3+P+v.x*5.)*.002*up*A;"+
    "vec4 c=texture2D(I,clamp(v-o,0.,1.));"+
    "float s=v.x+v.y*.6-mod(T*.11+P*.1,2.6)+.4;float g=exp(-s*s/.012);"+
    "c.rgb+=g*.14*d*smoothstep(.45,1.,dot(c.rgb,vec3(.333)));gl_FragColor=c;}"));
  gl.linkProgram(pr); gl.useProgram(pr);
  var bf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var lp=gl.getAttribLocation(pr,"p"); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  gl.uniform1i(gl.getUniformLocation(pr,"I"),0); gl.uniform1i(gl.getUniformLocation(pr,"D"),1);
  var uM=gl.getUniformLocation(pr,"M"), uT=gl.getUniformLocation(pr,"T"), uP=gl.getUniformLocation(pr,"P"), uA=gl.getUniformLocation(pr,"A");
  gl.clearColor(0,0,0,0);
  function tex(img){ var t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t);
    [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img); return t; }
  var jobs=[], MAXW=2048, upQ=[], upBusy=false;
  c.width=2048; c.height=512;                                 // room for a phone's nine notes in one row (most computers fit too)
  /* (23 Dec 2026) a note's two pictures go to the GPU as soon as both have arrived, one note per task and decoded in the background
     (ImageBitmap) first, so opening the pop-up does not upload eighteen pictures inside one frame. */
  function bm(im){ return window.createImageBitmap ? createImageBitmap(im).catch(function(){ return im; }) : Promise.resolve(im); }
  function upNext(){ if(upBusy) return; var n=upQ.shift(); if(!n) return; upBusy=true;
    Promise.all([bm(n.img),bm(n.dep)]).then(function(b){ setTimeout(function(){ upBusy=false;
      if(!n.tex && !gl.isContextLost()) n.tex=[tex(b[0]),tex(b[1])];
      b.forEach(function(x){ if(x.close) x.close(); }); upNext(); },0); }); }
  function ng(n,w,h,time,mxv,myv,ph,sway,dst){ if(w>0&&h>0) jobs.push({n:n,w:w,h:h,t:time,mx:mxv,my:myv,ph:ph,sw:sway,dst:dst}); }
  ng.up=function(n){ if(n.tex) return true; ng.prep(n); return false; };
  ng.prep=function(n){ if(!n.tex && upQ.indexOf(n)<0){ upQ.push(n); upNext(); } };
  ng.flush=function(){
    if(!jobs.length) return; var J=jobs; jobs=[];
    var x=0, y=0, rh=0, aw=0;                                   // shelf packing: left to right, a new row when the width runs out
    J.forEach(function(j){ if(x+j.w>MAXW){ x=0; y+=rh; rh=0; } j.x=x; j.y=y; x+=j.w; rh=Math.max(rh,j.h); aw=Math.max(aw,x); });
    var ah=y+rh;
    // resizing a WebGL canvas reallocates its buffers (35-70 ms), so it is sized once up front and only ever grows, to a power of two
    var p2=function(v){ var q=1; while(q<v) q*=2; return q; };
    if(c.width<aw||c.height<ah){ c.width=Math.max(c.width,p2(aw)); c.height=Math.max(c.height,p2(ah)); }
    gl.viewport(0,0,c.width,c.height); gl.clear(gl.COLOR_BUFFER_BIT);
    J.forEach(function(j){ var n=j.n;
      gl.viewport(j.x,c.height-j.y-j.h,j.w,j.h);                // GL counts rows from the bottom
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,n.tex[0]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,n.tex[1]);
      gl.uniform2f(uM,j.mx,j.my); gl.uniform1f(uT,j.t); gl.uniform1f(uP,j.ph); gl.uniform1f(uA,j.sw==null?1:j.sw); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); });
    J.forEach(function(j){ var c2=j.dst.getContext("2d"); c2.clearRect(0,0,j.dst.width,j.dst.height); c2.drawImage(c,j.x,j.y,j.w,j.h,0,0,j.w,j.h); });
  };
  return ng;
})();
// how each kind of note sits on the line. Plants grow on a stem and sway (the default). Resting things (pods, woods, resins,
// powders) lie on the line, sit lower and do not sway. Add a note here only when it is not a plant.
var NOTE_KIND={"blackcurrant":{rest:1, size:0.42}, "musk":{rest:1, size:0.42}, "bergamot":{rest:1, size:0.42}, "cedar":{rest:1, size:0.42},
               "violet":{size:0.86}, "cyclamen":{size:0.86}, "african-marigold":{size:0.94},
               // (6 Dec) the notes of the other six blends: fruits, woods, resins, sweets and drinks lie on the line; rose, magnolia and heliotrope are plants
               "crisp-apple":{rest:1,size:0.42}, "coconut":{rest:1,size:0.42}, "madagascar-vanilla":{rest:1,size:0.42}, "vanilla":{rest:1,size:0.42},
               "powdered-vanilla":{rest:1,size:0.42}, "palo-santo":{rest:1,size:0.42}, "white-musk":{rest:1,size:0.42}, "tonka":{rest:1,size:0.3,ph:0.8},
               "sandalwood":{rest:1,size:0.42}, "strawberry":{rest:1,size:0.42}, "whiskey":{rest:1,size:0.5}, "cocoa":{rest:1,size:0.42},
               "milk-chocolate":{rest:1,size:0.42}, "fresh-cream":{rest:1,size:0.46}, "caramel":{rest:1,size:0.42}, "black-cherry":{rest:1,size:0.46},
               "bitter-almond":{rest:1,size:0.42}, "cherry-liqueur":{rest:1,size:0.55}, "cinnamon":{rest:1,size:0.42}, "candied-pear":{rest:1,size:0.5},
               "marshmallow":{rest:1,size:0.42}, "oud":{rest:1,size:0.42}, "sugar":{rest:1,size:0.42}, "labdanum":{rest:1,size:0.42}, "rum":{rest:1,size:0.5},
               "bitter-orange":{rest:1,size:0.42}, "cardamom":{rest:1,size:0.42}, "dried-fruits":{rest:1,size:0.42}, "white-tobacco":{rest:1,size:0.46},
               "saffron":{rest:1,size:0.42}, "myrrh":{rest:1,size:0.42}, "blueberry":{rest:1,size:0.42}, "grapefruit":{rest:1,size:0.42},
               "ginger":{rest:1,size:0.42}, "amber":{rest:1,size:0.42}};
// Computers (16 Dec 2026, TJ): the names stand under the pictures with no box. Under the names one shared line per tier group (TOP, HEART, BASE)
// runs under that group's notes with the word set in a gap in the middle of it. The pictures stand on a baseline raised above the bottom
// border by a band that holds the names (up to two lines), the group line, and clear space under the motif that rises from the middle of the border.
// Only the notes that are shown share the width, evenly, so a note without a picture leaves no hole.
var DESK_MOT=39, DESK_GAP=8, DESK_GL=12, DESK_GG=8, GRPL=[];   // px: motif clearance, foot to name, group line height, name block to group line
function grpEls(){ if(!GRPL.length||GRPL[0].parentNode!==noteRow){ GRPL=TIERS.map(function(tr){ var g=document.createElement("div"); g.className="grp"; g.innerHTML="<s></s><b></b><s></s>"; g.children[1].textContent=TL[tr]; noteRow.appendChild(g); return g; }); } }
// Hand-placed groups (desktop). Only a group of three low "rest" notes is listed; a group with a plant, or any tier not listed, stands in the flat row.
// Per note, in row order: x = centre offset from the group's centre as a share of the group width, y = foot raised above the baseline as a share of the
// flat picture height (ph0), s = size multiplier on the flat size, z = stacking order (higher is in front).
var NOTE_PLACE={
  "timbila-truffle-royale":{top:[{x:-0.28,y:0,s:1.2,z:2}, {x:0,y:0.64,s:1.35,z:1}, {x:0.25,y:0,s:1.5,z:2}], heart:[{x:-0.25,y:0,s:1.3,z:2}, {x:0,y:0.6,s:1.3,z:1}, {x:0.25,y:0,s:1.4,z:2}], base:[{x:-0.36,y:0.44,s:1.1,z:1}, {x:-0.11,y:0,s:1.25,z:2}, {x:0.25,y:0,s:1.05,z:2}]},
  "velvet-zawadi":{top:[{x:-0.25,y:0,s:1.35,z:2}, {x:0,y:0.38,s:1.2,z:1}, {x:0.25,y:0,s:1.35,z:2}], heart:[{x:-0.25,y:0,s:1.35,z:2}, {x:0,y:0.42,s:1.3,z:1}, {x:0.25,y:0,s:1.4,z:2}], base:[{x:-0.317,y:0.292,s:1.5,z:1,r:8.5}, {x:-0.13,y:0,s:1.1,z:2}, {x:0.28,y:0,s:1.1,z:2}]},
  "ruby-oba":{top:[{x:-0.25,y:0,s:1.3,z:2}, {x:0,y:0.4,s:1.3,z:1}, {x:0.25,y:0,s:1.4,z:2}], base:[{x:-0.317,y:0.311,s:1.54,z:1,r:8.5}, {x:-0.13,y:0,s:1.1,z:2}, {x:0.28,y:0,s:1.1,z:2}]},
  "oud-panga":{top:[{x:-0.25,y:0,s:1.3,z:2}, {x:-0.02,y:0.4,s:1.35,z:1}, {x:0.25,y:0,s:1.3,z:2}], base:[{x:-0.365,y:0.43,s:1.15,z:1}, {x:-0.13,y:0,s:1.15,z:2}, {x:0.28,y:0,s:1.15,z:2}]},
  "tamu-orchard":{top:[{x:-0.25,y:0.5,s:1.1,z:1}, {x:0,y:0,s:1,z:2}, {x:0.333,y:0,s:1,z:2}], heart:[{x:-0.263,y:0.438,s:1.016,z:1}, {x:-0.018,y:0,s:1.4,z:2,r:8}, {x:0.31,y:0,s:1,z:2}], base:[{x:-0.312,y:0.404,s:1.25,z:1}, {x:-0.13,y:0,s:1.1,z:2}, {x:0.28,y:0,s:1.05,z:2}]},
  "sabo-silk":{top:[{x:-0.2,y:0,s:1.15,z:2}, {x:0,y:0.42,s:1.3,z:1}, {x:0.25,y:0,s:1.25,z:2}], base:[{x:-0.29,y:0.42,s:1.2,z:1}, {x:-0.1,y:0,s:1.15,z:2}, {x:0.28,y:0,s:1.05,z:2}]}
};
function drawTiles(t,time){
  var R=popRect(), mob=mq.matches, line=R.y+R.h;
  noteRow.style.display=t>0.0005?"block":"none"; if(t<=0.0005) return;
  noteRow.style.height=line+"px";                                     // the row ends exactly on the bottom line: nothing shows below it
  var d=Math.min(dpr,2);
  if(mob){ drawTilesPhone(t,time,R,line,d); return; }
  grpEls();
  if(readOpen){ TILES.forEach(function(tl){ tl.el.style.display="none"; tl.tg.style.visibility="hidden"; }); GRPL.forEach(function(g){ g.style.opacity=0; }); return; }
  var shown=[], nh=0;
  TILES.forEach(function(tl){
    var has=tl.n.ok===3 && NG; tl.el.style.display=has?"block":"none"; tl.tg.style.visibility=has?"":"hidden";   // notes without a picture are left out
    if(tl.tg.parentNode!==noteRow) noteRow.appendChild(tl.tg);
    if(has) shown.push(tl);
  });
  var M=shown.length, cw=R.w/Math.max(1,M), tw=Math.floor(cw-10);
  shown.forEach(function(tl){ if(tl.tw!==tw){ tl.tg.style.width=tw+"px"; tl.tg.style.transform="none"; tl._needTh=true; tl.tw=tw; } });
  shown.forEach(function(tl){ if(tl._needTh || !tl.th){ tl.th=tl.tg.offsetHeight||14; tl._needTh=false; } nh=Math.max(nh,tl.th); });
  var gTop=line-DESK_MOT-DESK_GL, base=gTop-DESK_GG-nh-DESK_GAP;       // the group lines share one level; the pictures' feet stand above the names
  var pl=document.querySelector("#veil .pleft"), tb=pl?pl.getBoundingClientRect().bottom:R.y+160;   // the plants never reach up into the text
  var ph0=Math.max(90,Math.min(R.h*0.5,400,R.w/M*1.68,base-tb-10));
  var SC=pop.i>=0&&BL[pop.i]?slug(BL[pop.i].name):"", tcount={}, tseen={};
  shown.forEach(function(tl){ tcount[tl.tier]=(tcount[tl.tier]||0)+1; });
  var topMost=1; shown.forEach(function(tl){ var g=NOTE_PLACE[SC]&&NOTE_PLACE[SC][tl.tier], n=tseen[tl.tier]=(tseen[tl.tier]||0)+1, q=g&&tcount[tl.tier]===3&&g[n-1]; if(q) topMost=Math.max(topMost,q.y+((NOTE_KIND[slug(tl.nm)]||{}).size||1)*q.s); });
  tseen={}; ph0=Math.min(ph0,Math.max(90,(base-tb-10)/topMost));   // short screens: the highest raised note still stays clear of the text
  shown.forEach(function(tl,i){
    var k=tl.k, kind=NOTE_KIND[slug(tl.nm)]||{}, asp=tl.n.img.naturalWidth/tl.n.img.naturalHeight, h=Math.round(ph0*(kind.size||1)), w=Math.round(h*asp);
    var cx=R.x+cw*(i+0.5), cxName=cx, zi=10-Math.abs(i-4), raise=0;
    var ti=tseen[tl.tier]=(tseen[tl.tier]||0)+1, pl3=NOTE_PLACE[SC]&&NOTE_PLACE[SC][tl.tier], pp=pl3&&tcount[tl.tier]===3&&pl3[ti-1];
    if(pp){   // a hand-placed group of three low notes (NOTE_PLACE): x from the group's centre, y raised off the baseline, s size, z stacking
      h=Math.round(ph0*(kind.size||1)*pp.s); w=Math.round(h*asp); cx=R.x+cw*(i-ti+1+1.5)+pp.x*3*cw; raise=pp.y*ph0; zi=pp.z; }
    if(tl.w!==w+"x"+h){ tl.w=w+"x"+h; tl.cv.style.width=w+"px"; tl.cv.style.height=h+"px"; tl.cv.width=Math.round(w*d); tl.cv.height=Math.round(h*d); }
    tl.el.style.left=(cx-w/2)+"px"; tl.el.style.bottom=(line-base+Math.round(raise))+"px"; tl.el.style.zIndex=zi;
    var r=ease(rng(t,0.50+k*0.025,0.74+k*0.025));   // each plant grows up out of its baseline in turn
    tl.el.style.clipPath="inset("+((1-r)*160-60).toFixed(1)+"% -80% "+(raise||(pp&&pp.r)?"-40%":"0")+" -80%)"; tl.cv.style.transform=pp&&pp.r?"rotate("+pp.r+"deg)":"";   // r: tilt in degrees (TJ, 17 Dec)
    tl.el.style.transform="translateY("+((1-r)*24).toFixed(1)+"px)";
    tl.tg.style.left=(cxName-cw/2+5)+"px"; tl.tg.style.top=(base+DESK_GAP)+"px"; tl.tg.style.zIndex=100;
    tl.tg.style.opacity=ease(rng(t,0.80+k*0.01,0.95+k*0.01)).toFixed(3);   // names arrive once the plants have grown
    tl.hl.style.opacity=0; tl.hd.style.opacity=0;
    tl.el.style.pointerEvents=t>0.9?"auto":"none";
    if(r>0.001 && NG.up(tl.n) && (tl.ngAt==null || tl.ngW!==tl.w || (!RM && time-tl.ngAt>=(t<1?0.08:0.04)))){
      NG(tl.n,tl.cv.width,tl.cv.height,time,RM?0:tx*2,RM?0:ty*2,k*1.7,kind.rest?0:1,tl.cv);
      tl.ngAt=time; tl.ngW=tl.w;
    }
  });
  NG.flush();
  TIERS.forEach(function(tr,ri){
    var ix=[]; shown.forEach(function(tl,i){ if(tl.tier===tr) ix.push(i); }); var g=GRPL[ri];
    if(!ix.length){ g.style.opacity=0; return; }
    var x0=R.x+cw*ix[0]+14, x1=R.x+cw*(ix[ix.length-1]+1)-14;
    g.style.left=x0+"px"; g.style.width=Math.max(0,x1-x0)+"px"; g.style.top=gTop+"px"; g.style.opacity=(0.9*ease(rng(t,0.80+shown[ix[0]].k*0.01,0.95+shown[ix[0]].k*0.01))).toFixed(3);
  });
}
function bandAt(x,y,k){ return "translate("+x.toFixed(2)+","+y.toFixed(2)+") scale("+k.toFixed(4)+") translate("+(-BCX)+","+(-BCY)+")"; }
function ln(n,x1,y1,x2,y2,w){ var e=$("ln"+n); e.setAttribute("x1",x1.toFixed(2)); e.setAttribute("y1",y1.toFixed(2)); e.setAttribute("x2",x2.toFixed(2)); e.setAttribute("y2",y2.toFixed(2)); e.setAttribute("stroke-width",w.toFixed(2)); e.style.opacity=Math.abs(x2-x1)+Math.abs(y2-y1)>0.5?1:0; }
function drawBloom(t){
  pop.drawn=t+"|"+W+"|"+H;
  var on=t>0.0005; bloom.style.display=on?"block":"none"; veil.style.display=on?"block":"none"; shade.style.display=pop.goal?"block":"none";
  if(!on||!pop.s0) return;
  var R=popRect(), s0=pop.s0, k1=Math.max(150,Math.min(260,R.w*0.3))/(2*BHALF), sw;
  var a=ease(rng(t,0,0.42)), b=ease(rng(t,0.32,0.75)), c=ease(rng(t,0.6,0.95)), v=ease(rng(t,0.86,1));   // glass last, after the notes have grown
  var k=s0.k+(k1-s0.k)*a, xc=s0.x+(R.x+R.w/2-s0.x)*a, yT=s0.y+(R.y-s0.y)*a, yB=s0.y+(R.y+R.h-s0.y)*a, e=BHALF*k, mid=R.y+R.h/2;
  sw=0.25*k;
  // the motif travels only to the bottom edge (TJ, 14 Nov); the top edge is a clean line that draws out from the middle
  $("bTop").style.display="none"; $("bBot").setAttribute("transform",bandAt(xc,yB,k));
  ln(0,xc,yT,xc-(xc-R.x)*b,yT,sw); ln(1,xc,yT,xc+(R.x+R.w-xc)*b,yT,sw);
  ln(2,xc-e,yB,xc-e-(xc-e-R.x)*b,yB,sw); ln(3,xc+e,yB,xc+e+(R.x+R.w-xc-e)*b,yB,sw);
  ln(4,R.x,yT,R.x,yT+(mid-yT)*c,sw); ln(5,R.x,yB,R.x,yB-(yB-mid)*c,sw);
  ln(6,R.x+R.w,yT,R.x+R.w,yT+(mid-yT)*c,sw); ln(7,R.x+R.w,yB,R.x+R.w,yB-(yB-mid)*c,sw);
  [[R.x,yT],[R.x+R.w,yT],[R.x,yB],[R.x+R.w,yB]].forEach(function(q,n){   // a ring settles on each corner, like the end rings of the band
    var g=$("rg"+n); g.setAttribute("cx",q[0].toFixed(2)); g.setAttribute("cy",q[1].toFixed(2));
    g.setAttribute("r",(0.57*k*ease(rng(t,0.7,1))).toFixed(2)); g.setAttribute("stroke-width",sw.toFixed(2));
  });
  veil.style.left=R.x+"px"; veil.style.top=R.y+"px"; veil.style.width=R.w+"px"; veil.style.height=R.h+"px"; veil.style.opacity=v.toFixed(3);
  veil.style.pointerEvents=v>0.5?"auto":"none";
}
function openPop(e){
  if(e) e.stopPropagation();
  if(sealJ<0||pop.goal===1||SLIDE) return;
  var tg=pillBtns[sealJ], sv=SCENT?$("explore"):tg&&tg.querySelector(".ex span"); if(!sv) return;   // scent pages: the Explore button (15 Dec)
  var r=sv.getBoundingClientRect();   // the pattern band grows out of the underlined words in the chosen tag
  pop.s0={x:r.left+r.width/2, y:r.top+r.height/2, k:Math.min(r.width,56)/25.65};
  pop.i=sealJ; fillPop(sealJ); pop.goal=1; document.documentElement.classList.add("popgoal"); key="";
  if(SCENT) setTimeout(function(){ if(pop.goal===1) $("popX").focus({preventScroll:true}); },60);
}
function closePop(){ var was=pop.goal===1; readMore(0); voStop(); pop.goal=0; document.documentElement.classList.remove("popgoal"); if(was&&SCENT) $("explore").focus({preventScroll:true}); }
// (TJ, 6 Dec) every chevron, beside the big name or in the pop up, slides the whole page sideways onto the blend either side and
// lands as it is now: pop up open stays open, shut stays shut. Nothing closes, sprays or reopens. A still of this page (scene,
// glass, border, notes, bottle) slides out while the next page, already at rest, slides in beside it.
var SLIDE=null;
function slidePage(d,to){
  if(SLIDE) return;
  var c=SK.cur>=0?SK.cur:0, j=to!=null?to:(c+d+BL.length)%BL.length, open=pop.goal===1, W0=innerWidth;
  var box=document.createElement("div"); box.setAttribute("aria-hidden","true");
  box.style.cssText="position:fixed;inset:0;z-index:29;pointer-events:none;overflow:visible";
  var cs=getComputedStyle(document.documentElement);   // the still keeps this page's colours
  ["--pop","--popl","--bloom","--veil","--alt","--hi","--ink","--tag","--edge","--glass","--cream"].forEach(function(k){ var v=cs.getPropertyValue(k); if(v) box.style.setProperty(k,v); });
  function still(cv,z){ var n=document.createElement("canvas"), r=cv.getBoundingClientRect(); n.width=cv.width; n.height=cv.height;
    if(cv.width&&cv.height) n.getContext("2d").drawImage(cv,0,0);
    n.style.cssText="position:absolute;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;z-index:"+z; return n; }
  box.appendChild(still(fx,0));
  if(open){
    var nr=noteRow.cloneNode(true), a=noteRow.querySelectorAll("canvas"), b=nr.querySelectorAll("canvas");
    for(var k=0;k<a.length;k++) if(a[k].width&&a[k].height) b[k].getContext("2d").drawImage(a[k],0,0);
    box.appendChild(veil.cloneNode(true)); box.appendChild(bloom.cloneNode(true)); box.appendChild(still(btop,34)); box.appendChild(nr);
  }
  [tPrev,tNext].forEach(function(t){ if(t.classList.contains("on")) box.appendChild(t.cloneNode(true)); });
  document.body.appendChild(box);
  // the next page, straight to rest
  closeCard(); NV.q.length=0; NV.busy=false; NV.next=null; NV.inT=false; flyOff();
  NV.at=j; NV.tgt=j; NV.under=j; NV.bA=1; tgt=cur=posOf(j,T_REST); setCap(j);
  pop.reopen=-1;
  if(open){ pop.i=j; fillPop(j); pop.goal=1; pop.t=1; bNow={set:"d",j:SQ.down-1,pre:preFor(j)}; bDrawn=""; pop.drawn=""; }
  key="";
  var live=[fx,veil,bloom,noteRow,btop,tPrev,tNext], x=d*W0, D=RM?0:750, t0=null;   // the clock starts once the new page has drawn, so a slow first frame never makes it jump
  live.forEach(function(el){ el.style.translate=x+"px 0"; });
  SLIDE={box:box};
  function step(now){
    if(t0===null){ t0=now; requestAnimationFrame(step); return; }
    var k=D?Math.min(1,(now-t0)/D):1, e=k<0.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
    box.style.transform="translateX("+(-x*e).toFixed(1)+"px)";
    live.forEach(function(el){ el.style.translate=(x*(1-e)).toFixed(1)+"px 0"; });
    if(k<1) requestAnimationFrame(step);
    else { box.remove(); live.forEach(function(el){ el.style.translate=""; }); SLIDE=null; }
  }
  requestAnimationFrame(step);
}
function stepPage(d){ slidePage(d); }
function popStep(d){ if(pop.goal===1) slidePage(d); }
var tPrev=$("tPrev"), tNext=$("tNext");
tPrev.onclick=function(e){ e.stopPropagation(); stepPage(-1); };
tNext.onclick=function(e){ e.stopPropagation(); stepPage(1); };
function placeTitleChev(j){   // beside the big name of the scene on screen while the scene rests, pop up open or shut (TJ, 6 Dec)
  var ps=j>=0&&PS[j], r=ps&&ps.nrect, on=!!r;
  [tPrev,tNext].forEach(function(b){ b.classList.toggle("on",on); });
  if(!on) return;
  var sz=Math.max(26,Math.min(64,r[3]*0.55)), cy=r[1]+r[3]/2, gap=Math.max(10,sz*0.35);
  var lx=Math.max(6,r[0]-gap-sz*0.45), rx=Math.min(W-6-sz*0.45,r[0]+r[2]+gap);
  tPrev.style.cssText+=";width:"+(sz*0.45).toFixed(1)+"px;height:"+sz.toFixed(1)+"px;left:"+lx.toFixed(1)+"px;top:"+(cy-sz/2).toFixed(1)+"px";
  tNext.style.cssText+=";width:"+(sz*0.45).toFixed(1)+"px;height:"+sz.toFixed(1)+"px;left:"+rx.toFixed(1)+"px;top:"+(cy-sz/2).toFixed(1)+"px";
}
$("pPrev").onclick=function(e){ e.stopPropagation(); popStep(-1); };
$("pNext").onclick=function(e){ e.stopPropagation(); popStep(1); };
document.addEventListener("keydown",function(e){ if(pop.goal===1 && !document.documentElement.classList.contains("menu-open") && (e.key==="ArrowLeft"||e.key==="ArrowRight")){ e.preventDefault(); e.stopImmediatePropagation(); popStep(e.key==="ArrowLeft"?-1:1); } },true);
// The bottle joins the pop-up: it leaves the scene, puts its cap on as it travels (from wherever the cap was: off, lifting,
// going back on, or already on mid spin), and settles at the far right above vetiver and musk, its cap rising out of the top
// edge of the frame, clear of the blend name and the close button. Closing plays it all back, cap included.
var btop=$("btop"), bctx=btop.getContext("2d"), bNow={set:"d",j:SQ.down-1,pre:"b"}, bDrawn="";
// frame units (frames are 854 x 480): glass width, top of the CLOSED cap, cap height, base
var BW=150, CTOP=146, CAPH=96, BH=SQ.base-146, CAPHALF=48, BODYHALF=75;
// TJ, 15 Nov: big, at the far right, about 60% of the cap rising over the top edge, the base sinking behind the plants
// (vetiver overlaps it); drawn behind the notes and tags. The cap stays clear of the blend name and the close button.
function bottleTarget(){      // computers only: on phones the pop-up bottle fades away (16 Dec 2026, TJ), see drawBottleTop
  var R=popRect(), ceil=R.y+R.h-Math.min(R.h*0.5,400), s2, yt, xc;
  {
    s2=Math.min(1.9,0.62*R.h/(BH-0.6*CAPH));
    var ps=PS[pop.i], wr=ps&&!SCENT?(W-ps.w)/2+(NAMEBOX.x+NAMEBOX.w)*ps.w+16:-1e9;
    s2=Math.min(s2,(R.x+R.w+10-wr)/(CAPHALF+BODYHALF));             // room between the name and the right edge
    xc=R.x+R.w-40-BODYHALF*s2; if(xc-CAPHALF*s2<wr) xc=wr+CAPHALF*s2;
    yt=R.y-0.6*CAPH*s2;
    if(s2<0.7){ s2=Math.min(1,(ceil-R.y)/BH); yt=R.y+12; xc=R.x+R.w-62-BODYHALF*s2; }   // no room beside the name: inside the frame
  }
  return [xc-SQ.cx*s2, yt-CTOP*s2, SQ.w*s2, SQ.h*s2];
}
function drawBottleTop(t){
  var on=t>0.0005, k2=on?[t.toFixed(4),W,H,bNow.set,bNow.j,tx.toFixed(3),ty.toFixed(3),sv].join("|"):"off";
  if(k2===bDrawn) return; bDrawn=k2;
  btop.style.display=on?"block":"none"; if(!on) return;
  if(btop.width!==Math.round(W*dpr)){ btop.width=Math.round(W*dpr); btop.height=Math.round(H*dpr); }
  bctx.setTransform(dpr,0,0,dpr,0,0); bctx.clearRect(0,0,W,H);
  var m=ease(rng(t,0,0.55)), cap=ease(rng(t,0,0.42)), A=phoneSpot(pop.i)||frameRect(1), B=mq.matches?A:bottleTarget();
  var r=A.map(function(v,n){return v+(B[n]-v)*m}), BS=bset(bNow.pre), D=SQ.down-1, d0;
  if(bNow.set==="l") d0=(1-bNow.j/(SQ.lift-1))*D; else if(bNow.set==="d") d0=bNow.j; else d0=D;   // cap position when it left the scene
  bctx.imageSmoothingEnabled=true; bctx.imageSmoothingQuality="high";
  if(SCENT){ if(mq.matches||B[2]<SQ.w*0.12){ bctx.globalAlpha=1-m; r=A; }   // phones (16 Dec 2026): the notes need the whole pop-up, so the bottle fades out as it opens and back in as it closes; also a very small target
    if(bctx.globalAlpha>0.001) drawRealBottle(bctx,r[0],r[1],r[2],r[3],0,pop.i);   // (23 Dec 2026) once faded out it is not drawn (the glass was still rendered every frame)
    bctx.globalAlpha=1; return; }
  if(bNow.set==="s"||bNow.set==="o"){                                 // mid spin: cross from the turning frame to the front, cap on
    var sf=pick(BS[bNow.set],bNow.j); if(sf){ bctx.globalAlpha=1-cap; drawF(bctx,sf,r[0],r[1],r[2],r[3]); }
    bctx.globalAlpha=cap;
  }
  var im=pick(BS.d,Math.round(d0+(D-d0)*cap)); if(im) drawF(bctx,im,r[0],r[1],r[2],r[3]);
  bctx.globalAlpha=1;
}
// while the pop-up is open the page stays on this blend: no wheel, swipe or key scrolling outside the pop-up itself
window.addEventListener("wheel",function(e){ if(pop.goal===1 && !(e.target.closest && e.target.closest("#veil .pin"))) e.preventDefault(); },{passive:false});
window.addEventListener("touchmove",function(e){ if(pop.goal===1 && !(e.target.closest && e.target.closest("#veil .pin"))) e.preventDefault(); },{passive:false});
window.addEventListener("keydown",function(e){ if(pop.goal===1 && [" ","PageDown","PageUp","ArrowDown","ArrowUp","Home","End"].indexOf(e.key)>=0) e.preventDefault(); });
seal.addEventListener("click",openPop);
/* the motif mark is half the hairline's length (TJ, 15 Nov): set in CSS as 7.8em against the 15.6em line */
$("popX").onclick=function(e){e.stopPropagation(); closePop();};
shade.onclick=closePop; veil.onclick=function(e){e.stopPropagation(); closeCard();};
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closePop(); });

/* (15 Dec 2026, TJ) Scent pages never scroll. The Explore button opens the pop-up, which unfolds out of it and sits where it always
   sat, under the big name; the X, Escape or a tap outside closes it. The main call to action lies on top of everything at all times,
   pop-up open or shut. What it says and does is set in one place, CTA in site.js: the quiz now, WhatsApp orders later. */
function ensureScentBar(){
  if($("sbar")) return;
  var od=veil.querySelector(".order"); if(od&&od.parentNode) od.parentNode.removeChild(od);   // the call to action below does this job
  var bar=document.createElement("div"); bar.id="sbar";
  bar.innerHTML='<button type="button" id="explore" aria-haspopup="dialog" aria-controls="veil">Explore this scent</button>'+
    '<a id="scentCta" data-cta href="'+CTA.url+'">'+(CTA.mode==="order"?"Order on WhatsApp":CTA.label)+'</a>';
  document.body.appendChild(bar); $("explore").onclick=openPop;
}
if(SCENT) ensureScentBar();

// helpers
function cl(x){return x<0?0:x>1?1:x}
function rng(t,a,b){return cl((t-a)/(b-a))}
function ease(x){return x*x*(3-2*x)}
function toward(v,goal,maxStep){return v<goal?Math.min(goal,v+maxStep):Math.max(goal,v-maxStep)}

// scroll
var cur=0, tgt=0, jumpTo=null;
function onScroll(){}
if(!freeScroll()) window.scrollTo(0,0);
window.addEventListener("resize",function(){size();onScroll();});
placeTag(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ fitBottle(); placeTag(); });
/* the hero button follows CTA (see the script at the end) */
mq.addEventListener && mq.addEventListener("change",function(){closeCard()});

// spray event state, per blend: idle, play, done, fade
var sp={i:-1,state:"idle",p:0,fade:0}, jumpI=null;

/* Tap navigation (TJ, 19 Nov): nothing scrolls. A tap on a number plays a short sequence on the same timeline the scroll used
   to drive: the bottle on screen puts its cap back on and spins out, then the chosen blend's bottle spins in, lifts its cap
   and sprays, and its scene is revealed over the one the visitor came from (any order, any jump). From Home, the price
   bottle flies from its place to the centre and fades into the spinning blend bottle; Home plays that backwards. */
var T_REST=0.74;                                 // where a blend rests: cap back on, panel in, before the spin out
var NV={hero:1, under:null, at:-1, bA:1, q:[], busy:false, next:null, inT:false, hold:false, fly:false, zf:0};
/* (TJ, 4 Dec) hold: a scent was tapped on Home and Home is still showing; fly: the canvas is lifted over Home (html.fly). Both end in
   endFly() the moment the new scene fully covers the screen; the bar keeps Home colours (palW waits) until then. */
function endFly(){ NV.fly=false; NV.hold=false; NV.zf=0; HFZ=false; ENZ.heroFrozen=false; NV.hero=0; hero.style.opacity=0; hero.style.visibility="hidden"; if(heroB) heroB.style.visibility="";
  document.documentElement.classList.remove("fly"); mfc.setTransform(1,0,0,1,0,0); mfc.clearRect(0,0,fxm.width,fxm.height);
  if(NV.palW!==undefined){ var w=NV.palW; NV.palW=undefined; applyPal(w); } key=""; }
function posOf(i,t){ return START+SEG*(i+t); }
function easeOut(x){ return 1-(1-x)*(1-x); }
function navStep(dt){
  var q=NV.q; if(!q.length) return;
  var ph=q[0];
  if(!ph.started){ ph.started=1; ph.e=0; if(ph.start) ph.start(); }
  if(ph.wait){ if(ph.wait()) q.shift(); return; }
  ph.e+=RM?(ph.d||0):dt; var k=ph.d?Math.min(1,ph.e/ph.d):1;
  if(ph.f) ph.f(k);
  if(k>=1){ q.shift(); if(ph.end) ph.end(); }
}
var flyB=$("flyB"), heroB=$("heroBottle");
function canvasRect(){ return [L.x, L.y, SQ.w*L.s, SQ.h*L.s]; }   // the bottle frame's place on the screen at rest
function heroRect(){                              // the full 1708 x 960 hero frame behind the hero bottle's box
  if(!heroB) return canvasRect();
  var r=heroB.getBoundingClientRect(), w=r.width*8.133, h=w*960/1708;
  return [r.left+(r.width-w)*0.5, r.top+(r.height-h)*0.82, w, h];
}
function lerpR(a,b,e){ return a.map(function(v,n){ return v+(b[n]-v)*e; }); }
function flyAt(r,op){ flyB.style.display="block"; flyB.style.left=r[0].toFixed(1)+"px"; flyB.style.top=r[1].toFixed(1)+"px";
  flyB.style.width=r[2].toFixed(1)+"px"; flyB.style.height=r[3].toFixed(1)+"px"; flyB.style.opacity=op.toFixed(3); }
function flyOff(){ flyB.style.display="none"; }
function setCap(i){ wheelPick(i); }
function go(target){
  closeAbout();
  if(target>=0 && NV.hold){                      // (TJ, 4 Dec) Home is still under the bottle: the next scent sprays over Home too
    if(target===NV.tgt) return;
    NV.q.length=0; NV.next=null; NV.inT=false;
    if(NV.fly){ NV.busy=true; homeAgain(target); return; }
    NV.busy=false; NV.at=-1;                     // not off Home yet: simply start again
  }
  if(NV.busy){
    /* (TJ, 29 Nov) a new tap wins at once: between two blends the change in progress is dropped and the new one starts from
       whichever bottle is on screen, so nothing queues up and the page never plays catch up */
    if(target>=0 && NV.tgt>=0 && (NV.inT || NV.at>=0)){
      NV.q.length=0; flyOff(); if(heroB) heroB.style.visibility=""; if(NV.inT) NV.at=NV.tgt; NV.inT=false; NV.busy=false; NV.next=null;
      if(target===NV.at){ setCap(target); var b0=NV.bA; NV.busy=true;
        NV.q.push({d:0.25, f:function(k){ NV.bA=b0+(1-b0)*k; }});
        NV.q.push({d:0, start:function(){ NV.busy=false; }}); return; }
    } else { NV.next=target; setCap(target); return; }
  }
  if(target===NV.at) return;
  if(NV.at<0 && target>=0){ NV.hold=true; HFZ=true; ENZ.heroFrozen=true; }   // the couple freeze the instant a number is tapped on Home
  NV.busy=true; NV.tgt=target; NV.next=null; NV.inT=false; setCap(target); if(target>=0) ensure(target);
  var from=NV.at, q=NV.q, r0, h0, a0;
  q.push({wait:function(){ closePop(); return pop.t<=0.0005; }});
  if(from>=0 && target>=0){
    /* (TJ, 29 Nov) blend to blend: the old bottle simply fades in a third of a second, no waiting for its spray to end,
       no cap back on, no spin out; the new bottle's arrival and spray are kept but quicker */
    q.push({d:0.3, start:function(){ a0=NV.bA; }, f:function(k){ NV.bA=a0*(1-ease(k)); }});
  } else if(from>=0){
    q.push({wait:function(){ return sp.state==="done" && capShown>=0.999; }});        // the cap goes back on first
    q.push({d:0.9, f:function(k){ tgt=posOf(from, T_REST+(0.999-T_REST)*ease(k)); }}); // then the bottle spins out
    q.push({wait:function(){ return outShown>=0.99; }});
  }
  if(target<0){                                  // Home: the spun out bottle becomes the price bottle and flies back
    q.push({d:0.35, start:function(){ if(NV.fly||NV.hold) endFly(); r0=canvasRect(); if(heroB) heroB.style.visibility="hidden"; },
            f:function(k){ flyAt(r0,k); NV.bA=1-k; }});
    q.push({d:0.9, f:function(k){ var e=ease(k); NV.hero=e; flyAt(lerpR(r0,heroRect(),e),1); },
            end:function(){ flyOff(); if(heroB) heroB.style.visibility=""; NV.hero=1; }});
  } else {
    var b2b=from>=0;
    if(from<0){                                  // from Home: the price bottle flies to the centre over Home, which stays (TJ, 4 Dec)
      q.push({d:0.6, start:function(){ h0=heroRect(); if(heroB) heroB.style.visibility="hidden"; NV.bA=0; NV.under=-1; NV.hero=1;
                NV.fly=true; NV.flyT=target; document.documentElement.classList.add("fly"); tgt=posOf(target,0); },
              f:function(k){ flyAt(lerpR(h0,canvasRect(),ease(k)),1); }});
    } else {
      q.push({d:0, start:function(){ NV.under=from; tgt=posOf(target,0); }});
    }
  }
  arrive(target,b2b);
}
function arrive(target,b2b){ var q=NV.q;
  if(target>=0){
    q.push({d:b2b?0.55:0.6, start:function(){ NV.inT=true; NV.bA=b2b?0:1; },  // spin in; the price bottle fades into the turning blend bottle
            f:function(k){ tgt=posOf(target,T.ho1*easeOut(k)); if(b2b) NV.bA=Math.min(1,k/0.35);
              if(flyB.style.display==="block") flyAt(canvasRect(),1-ease(rng(k,0,0.45))); },
            end:function(){ flyOff(); if(!NV.hold&&heroB) heroB.style.visibility=""; NV.bA=1; }});   // Home's own bottle stays away while Home shows
    q.push({d:0.35, f:function(k){ tgt=posOf(target,T.ho1+(T.press+0.01-T.ho1)*ease(k)); }});   // cap lifts, the spray plays
    q.push({d:0.9, f:function(k){ tgt=posOf(target,T.press+0.01+(T_REST-T.press-0.01)*ease(k)); }});
  }
  q.push({d:0, start:function(){ NV.at=target; NV.busy=false; NV.inT=false;   // the spray carries on over Home after this; endFly ends it
    if(NV.next!==null && NV.next!==target){ var n=NV.next; NV.next=null; go(n); } else { NV.next=null; setCap(target); } }});
}
/* (TJ, 4 Dec) a second scent tapped while the first is still flying or spraying over Home: in the air, the bottle simply carries on
   to the centre for the new scent; later, what the first spray showed (scene, bottle and mist) fades away as the new bottle spins in */
function homeAgain(target){
  NV.tgt=NV.flyT=target; setCap(target); ensure(target);
  var q=NV.q, air=flyB.style.display==="block" && NV.bA<0.001;
  if(air){ var fr=[parseFloat(flyB.style.left),parseFloat(flyB.style.top),parseFloat(flyB.style.width),parseFloat(flyB.style.height)];
    q.push({d:0.3, start:function(){ tgt=posOf(target,0); }, f:function(k){ flyAt(lerpR(fr,canvasRect(),ease(k)),1); }});
    arrive(target,false); return; }
  var fo=flyB.style.display==="block"?parseFloat(flyB.style.opacity)||0:0;
  ZF.getContext("2d").clearRect(0,0,ZF.width,ZF.height); ZF.getContext("2d").drawImage(fx,0,0);
  ZM.getContext("2d").clearRect(0,0,ZM.width,ZM.height); ZM.getContext("2d").drawImage(fxm,0,0);
  NV.zf=1; NV.bA=0; tgt=posOf(target,0); if(heroB) heroB.style.visibility="hidden";
  q.push({d:0.5, f:function(k){ NV.zf=1-ease(k); if(fo>0) flyAt(canvasRect(),fo*NV.zf); }, end:function(){ NV.zf=0; if(fo>0) flyOff(); }});
  arrive(target,true);
}

// the blend buttons (TJ, 20 Nov): one button for each blend, all on show. Tap one and it plays. The chosen one is filled and shows its name.
var pillN=$("pill"), NB=BL.length, SK={cur:-1};
function mod(a,n){ return ((a%n)+n)%n; }
whl=document.createElement("div"); whl.className="whl"; pillN.appendChild(whl);
/* (TJ, 27 Nov) the wheel is an endless loop: the list is laid out three times (a copy above and below the real buttons) and the scroll
   position is quietly moved back by one whole list whenever it leaves the middle copy, so it never reaches an end */
var whlItems=[], whlGlide=0;
/* (TJ, 2 Dec) one wheel for both: upright on a phone (scrollTop), on its side on a computer (scrollLeft) */
function wSide(){ return !mq.matches; }
function wGet(){ return wSide()?whl.scrollLeft:whl.scrollTop; }
function wSet(v){ if(wSide()) whl.scrollLeft=v; else whl.scrollTop=v; }
function wTo(v,smooth){ var o={behavior:smooth?"smooth":"auto"}; o[wSide()?"left":"top"]=v; whl.scrollTo(o); }
function whlFade(){   // brightness by spot. Phone, three spots (TJ 29 Nov): middle 1, one step away .45, gone by a step and a half.
  if(!whl || !whlP) return; var c=wGet(), side=wSide();   // computer, five spots (TJ 2 Dec): middle 1, then .7, then .4, gone by two and a half
  if(side){ if(whl.scrollTop) whl.scrollTop=0; } else if(whl.scrollLeft) whl.scrollLeft=0;   // (TJ, 3 Dec) the wheel only ever moves one way; a stray offset the other way hid the numbers
  whlItems.forEach(function(b,m){ var d=Math.abs(m*whlP-c)/whlP, f=side?(d<=2?1-.3*d:Math.max(0,.4-.8*(d-2))):(d<=1?1-.55*d:Math.max(0,.45-.9*(d-1))); b.style.setProperty("--f",f.toFixed(3)); }); }
function whlWrap(){   // keep the middle spot inside the real (middle) copy of the list
  if(!whlP) return; var span=NB*whlP, t=wGet();
  if(t<span-whlP/2) wSet(t+span); else if(t>=2*span-whlP/2) wSet(t-span); }
function whlCentre(i,smooth){   // the chosen number comes to rest in the middle spot, by the shortest way round; on Home the wheel shows the first three (phone) or five (computer)
  if(!whl || !whlP) return; var k=i>=0?i:Math.min(wSide()?2:1,NB-1);
  whlWrap(); var c=wGet()/whlP, m=NB+k; [k,2*NB+k].forEach(function(x){ if(Math.abs(x-c)<Math.abs(m-c)) m=x; });
  if(smooth){ whlT=null; clearTimeout(whlGlide); whlGlide=setTimeout(function(){ whlGlide=0; whlWrap(); whlFade(); },700); }
  wTo(m*whlP,smooth); if(!smooth) whlWrap(); whlFade(); }
whl.addEventListener("scroll",function(){ if(!whlGlide) whlWrap(); requestAnimationFrame(whlFade); },{passive:true});
var whlHandled=false, whlHintT=0, whlT=null;   // (TJ, 29 Nov) whlHandled: the user has touched the wheel, so the Home hint stays away
function whlTouched(){ whlHandled=true; clearTimeout(whlHintT); }
whl.addEventListener("touchstart",function(){ whlTouched(); if(whlGlide){ clearTimeout(whlGlide); whlGlide=0; } },{passive:true});
whl.addEventListener("wheel",whlTouched,{passive:true});
function whlStep(dir){   // (TJ, 29 Nov) slide the wheel one place; the page never changes. A quick second tap carries on from where the first is heading
  if(!whl || !whlP) return; whlTouched();
  var base=(whlGlide&&whlT!==null)?whlT:(whlWrap(),Math.round(wGet()/whlP)*whlP); whlT=base+dir*whlP;
  clearTimeout(whlGlide); whlGlide=setTimeout(function(){ whlGlide=0; whlT=null; whlWrap(); whlFade(); },700);
  wTo(whlT,!RM); }
[["u","Scroll scents up",-1],["d","Scroll scents down",1]].forEach(function(c){
  var el=document.createElement("div"); el.className="chv "+c[0]; el.setAttribute("role","button"); el.tabIndex=0; el.setAttribute("aria-label",c[1]);
  el.innerHTML='<svg viewBox="0 0 14 7" aria-hidden="true"><path d="'+(c[0]==="u"?"M1 6L7 1L13 6":"M1 1L7 6L13 1")+'"/></svg>';
  el.onclick=function(e){ e.stopPropagation(); whlStep(c[2]); };
  el.onkeydown=function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); e.stopPropagation(); whlStep(c[2]); } };
  pillN.appendChild(el); });
function whlHint(){   // (TJ, 29 Nov) once, on Home: the wheel drifts down two places and back, to show it slides
  if(RM || whlHandled || SK.cur>=0 || !whlP) return; var t0=wGet();
  clearTimeout(whlGlide); whlGlide=setTimeout(function(){ whlGlide=0; },1750+350);
  wTo(t0+2*whlP,true);
  whlHintT=setTimeout(function(){ if(whlHandled||SK.cur>=0) return; wTo(t0,true);
    clearTimeout(whlGlide); whlGlide=setTimeout(function(){ whlGlide=0; whlWrap(); whlFade(); },750); },1050); }
pillBtns=BL.map(function(b,j){
  var el=document.createElement("button"); el.type="button"; el.dataset.i=j; el.setAttribute("aria-label","Blend "+b.n+", "+b.name);
  var n=document.createElement("b"); n.textContent=b.n; var nm=document.createElement("i"); nm.textContent=b.name; el.appendChild(n);
  var tgb=document.createElement("span"); tgb.className="tg"; tgb.appendChild(nm); el.appendChild(tgb);   // (TJ, 27 Nov) name and Explore row live in .tg, the phone label
  if(b.seal){ var ex=document.createElement("span"); ex.className="ex"; ex.setAttribute("aria-hidden","true");
    ex.innerHTML='<span>Explore this scent</span>';   /* no motif, no arrow: underlined, so it reads as a link (TJ, 20 Nov) */ tgb.appendChild(ex); }
  el.onclick=function(e){ e.stopPropagation(); el.blur();
    if(j===SK.cur && pillN.classList.contains("ex")){ if(pop.goal===1) closePop(); else openPop(); return; }   // the chosen tag is the way into the scent
    go(j); };
  whl.appendChild(el); return el; });
var whlCl=[0,1].map(function(side){ return BL.map(function(b,j){   // the two copies: number only, a tap on one is a tap on the real button
  var c=document.createElement("button"); c.type="button"; c.className="cl"; c.tabIndex=-1; c.setAttribute("aria-hidden","true");
  var n=document.createElement("b"); n.textContent=b.n; c.appendChild(n); c.onclick=function(e){ e.stopPropagation(); pillBtns[j].click(); };
  if(side) whl.appendChild(c); else whl.insertBefore(c,pillBtns[0]); return c; }); });
whlItems=whlCl[0].concat(pillBtns,whlCl[1]);
var pillWa=document.createElement("a"); pillWa.id="pillWa"; pillWa.href=CTA.url; pillWa.textContent=CTA.label; if(CTA.mode==="order") pillWa.setAttribute("data-wa",""); pillN.appendChild(pillWa);   // (TJ, 3 Dec) the WhatsApp handler below reads data-wa
placeTag();
var exOn=null, exPop=null;
function setEx(ok,pp){   // the explore part slides out of the chosen tag when the scene has played
  if(ok!==exOn){ exOn=ok; pillN.classList.toggle("ex",ok);
    pillBtns.forEach(function(x,j){ var a=ok&&j===SK.cur;
      x.setAttribute("aria-label","Blend "+BL[j].n+", "+BL[j].name+(a?". Explore this scent":"")); }); }
  if(pp!==exPop){ exPop=pp; pillN.classList.toggle("popped",pp); }
}
function notesFirst(i,p){ var b=BL[i]; if(!b||!b.row) return; var mob=innerWidth<=700;   // (6 Dec) a blend's notes load right after its own scene
  TIERS.forEach(function(t){ ((b.row&&b.row[t])||b[t]).forEach(function(nm){ [noteAsset(nm)].forEach(function(a){ if(a){ qpri(a.img,p); qpri(a.dep,p); } }); }); }); }
function wheelPick(i){ SK.cur=i; pageAddr(i); pillN.classList.toggle("idle",i<0);      // called whenever the page heads for a blend, or for Home
  if(i>=0){ var nx=(i+1)%BL.length, pv=(i-1+BL.length)%BL.length;
    want(i);   // its scene first; neighbours wait until the active scene has loaded
    if(PS[i]){ want(nx,"low"); want(pv,"low"); }
    else { pendingNb=[nx,pv]; clearTimeout(nbTimer); nbTimer=setTimeout(flushNb,1200); } }
  if(CTA.mode==="order"){ pillWa.setAttribute("data-wa",i>=0?BL[i].n+" "+BL[i].name:""); pillWa.setAttribute("aria-label","Order "+(i>=0?BL[i].name+" ":"")+"on WhatsApp"); }
  if(CTA.mode==="order"&&$("scentCta")&&i>=0) $("scentCta").setAttribute("data-wa",BL[i].n+" "+BL[i].name);
  if(NV.hold) NV.palW=i; else applyPal(i);   // (4 Dec) the bar keeps Home colours while Home is still on screen
  pillBtns.forEach(function(x,j){ x.classList.toggle("active",j===i); x.setAttribute("aria-pressed",j===i); whlCl[0][j].classList.toggle("active",j===i); whlCl[1][j].classList.toggle("active",j===i); }); placeTag(); whlCentre(i,true); }
function rgbOf(h){ h=h.replace("#",""); return [0,2,4].map(function(k){return parseInt(h.substr(k,2),16)}); }
function hexOf(c){ var m=c&&c.match(/\d+/g); return m?"#"+m.slice(0,3).map(function(v){return ("0"+(+v).toString(16)).slice(-2)}).join(""):null; }
function applyPal(i){
  var pal=i>=0&&BL[i].nav, de=document.documentElement; de.classList.toggle("pal",!!pal); de.classList.toggle("pal2",!!(pal&&pal.tag)); de.classList.toggle("lite",!!(pal&&pal.light));
  if(pal&&pal.cur) de.style.setProperty("--cur",pal.cur); else de.style.removeProperty("--cur");
  // (TJ, 6 Dec) the pop up follows each page: words, Order and the explore button in the page's deep colour (nav.pop, else the solid
  // form of its tag colour), border, rings and motif in its accent (nav.alt), the glass lightly tinted with the deep colour
  var pc=pal&&(pal.pop||hexOf(pal.tag));
  if(pc){ var q=rgbOf(pc); de.style.setProperty("--pop",pc); de.style.setProperty("--popl",pc+"80"); de.style.setProperty("--bloom",pal.alt||pc);
    de.style.setProperty("--veil","rgba("+[255,248,232].map(function(v,k){return Math.round(v*0.88+q[k]*0.12)}).join(",")+",.46)"); }
  else ["--pop","--popl","--bloom","--veil"].forEach(function(k){ de.style.removeProperty(k); });
  if(pal){ de.style.setProperty("--alt",pal.alt); de.style.setProperty("--hi",pal.hi);
    if(pal.tag){ de.style.setProperty("--tag",pal.tag); de.style.setProperty("--edge",pal.edge); de.style.setProperty("--glass",pal.glass); de.style.setProperty("--navsh",pal.navsh); } }
  placeTag(); }
function turnDial(dir){   // arrow keys move along the buttons without playing anything; Enter plays the one in focus
  if(wSide()){ whlStep(dir); return; }   // (TJ, 2 Dec) computer: the arrow keys do what the chevrons do
  var f=pillBtns.indexOf(document.activeElement); if(f<0) f=SK.cur>=0?SK.cur:(dir>0?-1:0); pillBtns[mod(f+dir,NB)].focus(); }
function playTop(){ if(freeScroll()) return; if(!wSide() || !whlP) return; var j=mod(Math.round((whlT!==null?whlT:wGet())/whlP),NB); if(j!==SK.cur) go(j); }   // computer: Enter plays the middle number
/* (TJ, 3 Dec) a link ending in #number (as sent in the WhatsApp message) opens straight onto that scent */
function openFromHash(){ if(freeScroll() || PAGE==="scent") return; var m=(location.hash||"").match(/^#(\d+)/); if(!m) return; var j=-1; BL.forEach(function(b,k){ if(String(b.n)===m[1]) j=k; }); if(j>=0 && j!==SK.cur) go(j); }
setTimeout(openFromHash,1200);   // not on "load": the page's video can hold that back for a long time
window.addEventListener("hashchange",openFromHash);

// About (TJ, 19 Nov): not a pop-up but a page, the counterpart of the hero. It rises up from the bar and fills the screen above
// it, with nothing to scroll: everything is laid out to fit, and shrunk a little to fit a small screen. Phones get tabs.
// Opening it from a blend sends that blend home behind it, so Home or any number afterwards plays from the hero as usual.
function closeAbout(){}   /* (12 Dec) About is its own page (about/), so the panel and its code are gone */

// nothing scrolls: wheel, swipe and keys only move the notes pop-up, which scrolls inside itself
function inScroller(el){ return el && el.closest && (el.closest("#veil .pin") || el.closest("#pill .whl") || el.closest("#menu")); }
window.addEventListener("wheel",function(e){ if(!freeScroll() && !inScroller(e.target)) e.preventDefault(); },{passive:false});   // (13 Dec) Home scrolls down to the collection grid
window.addEventListener("touchmove",function(e){ if(!freeScroll() && !inScroller(e.target)) e.preventDefault(); },{passive:false});
window.addEventListener("keydown",function(e){
  if(freeScroll() || document.documentElement.classList.contains("menu-open")) return;   // (12 Dec) no wheel on Home; the menu has its own keys
  if(inScroller(document.activeElement)) return;
  if(SCENT && e.key===" " && /^(BUTTON|A)$/.test((document.activeElement||{}).tagName||"")) return;
  if([" ","PageDown","PageUp","ArrowDown","ArrowUp","Home","End"].indexOf(e.key)>=0) e.preventDefault();
  if(SCENT){ if(e.key==="ArrowRight"||e.key==="ArrowLeft"){ e.preventDefault(); slidePage(e.key==="ArrowRight"?1:-1); } return; }
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){ e.preventDefault(); turnDial(e.key==="ArrowRight"?1:-1); }
  var ae=document.activeElement;
  if(e.key==="Enter" && !(ae && /^(BUTTON|A|INPUT)$/.test(ae.tagName))){ e.preventDefault(); playTop(); }
});
window.addEventListener("scroll",function(){ if(!freeScroll() && window.scrollY) window.scrollTo(0,0); });
var capShown=0, liftShown=0, outShown=0, panelGate=0, lastTime=0, lastI=-2, key="", sv=0, lastHeroH=-1, lastPa=-1;
function setDone(){ sp.state="done"; sp.p=1; capShown=1; liftShown=1; panelGate=1; }

// drawing
function frameRect(e){ // frame rect in stage px, scaled by e around the nozzle
  var w=SQ.w*L.s, h=SQ.h*L.s, px=L.x+SQ.cx*L.s, py=L.y+L.lift+SQ.nozY*L.s;
  return [px-(px-L.x)*e, py-(py-(L.y+L.lift))*e, w*e, h*e];
}
/* (15 Dec 2026) Scent pages show the real labelled bottle and the real cap (TJ): img/scent-bottle-SLUG.webp (the Collection bottle
   with see-through glass, no shadow) and img/collection-cap.webp, not the old 3D frames. The picture is 377 x 633: the body's centre
   is at x 187.5 and its foot at row 530; the cap sits 34.4 percent across, 30.6 percent wide and 3.5 percent down, as on the Collection.
   It is fitted into the 854 x 480 box the old frames used: cap top at row 197 of that box, foot at row 436, centred on x 427 (the old bottle's size). */
var SBOTS=[], SCAP=null, BOTTLE_T0=0;
/* Bottle arrival (19 Dec 2026): the Live Glass bottle is often ready a moment after the scene. Instead of popping in, it fades in and
   settles about 2% of its height into place over BOTTLE_IN ms from its first drawn frame; its contact shadow comes with it. */
var BOTTLE_IN=450;
function bottleIn(){ return !BOTTLE_T0 ? 0 : RM ? 1 : ease(cl((performance.now()-BOTTLE_T0)/BOTTLE_IN)); }   // reduced motion: at once
/* Held picture (19 Dec 2026): after a Collection or Home tap this page opens showing the picture the mist ended on (inline script in
   scents/[slug].astro). It is the same scene, framed the same way, so once the real scene is drawn underneath (one frame after it is
   built; at most 1.2 s) it fades away unseen and the name, buttons and bottle arrive on it. */
if(SCENT && document.documentElement.classList.contains("tapveil")) (function(){
  var de=document.documentElement, t0=performance.now(), seen=0;
  (function wait(){
    if(PS[START_J]) seen++;
    if(seen<2 && performance.now()-t0<1200){ requestAnimationFrame(wait); return; }
    de.classList.add("tapveil-out"); setTimeout(function(){ de.classList.remove("tapveil","tapveil-out"); de.style.removeProperty("--tapimg"); },600);
  })();
})();
function realBottle(i){ if(!SBOTS[i]){ var im=SBOTS[i]=new Image(); im.decoding="async"; im.onload=function(){ key=""; bDrawn=""; }; im.src=A("img/scent-bottle-"+SLUGS[i]+".webp"); } return SBOTS[i]; }
function ensureScentGlass(i){
  if(!SCAP){ SCAP=new Image(); SCAP.decoding="async"; SCAP.onload=function(){ key=""; bDrawn=""; }; SCAP.src=A("img/collection-cap.webp"); }   // ENZ.url matches CollectionGrid's hash, so the cached copy is reused
  if(LG && i>=0) LG.prep(i);
}
if(SCENT){ ensureScentGlass(START_J);
  var warmGlass=function(){ setTimeout(function(){ LG.warm(); },1000); };
  if(document.readyState==="complete") warmGlass(); else window.addEventListener("load",warmGlass,{once:true}); }   // the other labels, ready for the chevrons
/* LIVE GLASS (16 Dec 2026, TJ): the scent bottle is drawn fresh each time it moves or the scene behind it does. The 3D bottle was
   measured once: how each point of the glass bends what is behind it (glass-bend), and how much gets through, how thick the juice is,
   the shine, and the outline (glass-layers). Here the real picture behind the bottle is bent through that, tinted by the juice, then the
   shine, the printed label and the cap go on top. While the pop-up forms, the glass shows the frosted panel instead. */
var LG=(function(){
  var gl=null, cv=null, prog, U={}, ready=0, dead=false, tex={}, labels={}, sc=mk(2,2), bl=mk(2,2), grid=null, done="", capC=mk(320,413), capKey="", comp=mk(2,2), shC=mk(2,2), compKey="", compI=-1, compMeta=null, pendingKey="", pendingId=0, TN=window.__glass||{};
  var JUICE=SDATA.map(function(s){ return s.juice; }), BODY=SDATA.map(function(s){ return s.body; });   // share of light left after the thickest part, and the juice colours TJ approved (src/data/scents.json)
  /* each scent set by eye against its own picture: how much the juice glows, how warm that glow is, how much the view through it is lifted,
     how soft that view is, how strongly the juice colours it, how deep the glow colour is, and
     (when the picture is very dark) how much of the glow is kept in front of the pop-up, which is far lighter;
     last, how soft the view through the clear glass is, for a dark shape close by that would bend into a hard block */
  var PGLOW={"ruby-oba":2.3,"oud-panga":1.9,"tamu-orchard":1.25};   // phones: a darker part of the picture stands behind these, so the juice glows more
  var TUNE={"ruby-oba":[.56,1,.9,9,1,2.2],"sabo-silk":[.10,0,.35,20,1,2.2],"oud-panga":[.5,0,.8,12,.62,1.15],"timbila-truffle-royale":[1.5,.45,1.6,12,.62,1.2,.42],"omeya-dew":[.42,.55,.5,14,.72,1.35],"velvet-zawadi":[.58,.7,.5,34,1,1.4,.75,16],"tamu-orchard":[.95,1.15,.55,18,.8,1.3,.6]}, TUNE0=[.5,1,.6,12,1,2.2];
  var VS="#version 300 es\nin vec2 p;out vec2 q;void main(){q=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
  var FS=["#version 300 es","precision highp float;in vec2 q;out vec4 o;",
   "uniform sampler2D bend,lay,lab,scn,blr;uniform vec4 pic;uniform vec2 scr;uniform vec3 juice,body,amL,amR;uniform float v,shine,glow,warm,lift,soft,deep,clr;",
   "vec3 lin(vec3 c){return pow(c,vec3(2.2));}",
   "vec2 bTap(ivec2 p,int hw,int hh){p=clamp(p,ivec2(0),ivec2(hw-1,hh-1));vec2 hi=texelFetch(bend,p,0).rg*255.;vec2 lo=texelFetch(bend,p+ivec2(hw,0),0).rg*255.;return (hi*16.+lo/16.)/4095.;}",
   "vec2 bendAt(vec2 uv){ivec2 sz=textureSize(bend,0);int hw=sz.x/2,hh=sz.y;vec2 fc=clamp(uv,0.,1.)*vec2(float(hw),float(hh))-.5;vec2 f=fract(fc);ivec2 p0=ivec2(floor(fc));return mix(mix(bTap(p0,hw,hh),bTap(p0+ivec2(1,0),hw,hh),f.x),mix(bTap(p0+ivec2(0,1),hw,hh),bTap(p0+ivec2(1,1),hw,hh),f.x),f.y);}",
   "float L(float n){return texture(lay,vec2((n+clamp(q.x,.004,.996))/5.,q.y)).r;}",
   "vec3 behind(vec2 s,float l){vec2 t=s/scr;vec3 c=textureLod(scn,t,l).rgb,b=texture(blr,t).rgb;",
   " return lin(mix(c,b,v));}",
   "void main(){float m=L(4.);if(m<.004){o=vec4(0.);return;}",
   " vec2 b=bendAt(q);float T=L(0.);T*=T;T=mix(pow(T,1.7),T,smoothstep(.8,.95,T));float a=L(1.);a*=a;float d=L(2.)*1.25;float s=L(3.);s*=s;",
   " vec2 w=(b-.5)*.4;float ya=.063*(1.-.8791)+w.y*.8791;",        /* metres on the wall behind, as the camera sees them */
   " vec2 p=pic.xy+pic.zw*vec2(.5+w.x*.8791/.112*633./377.,.5-ya/.112);",
   /* the juice smears what is behind it into a soft wash; the clear glass around it stays sharp */
   " float jz=clamp(d,0.,1.),sf=smoothstep(.15,.75,d);float sr=mix(clr,soft,sf);vec2 fx=vec2(sr)*pic.w/633.;float lo=log2(max(1.,pic.w/633.*sr*float(textureSize(scn,0).x)/scr.x));vec3 S=behind(p,lo)*2.;",
   " for(int n=0;n<8;n++){float r=float(n)*.7854;S+=behind(p+fx*vec2(cos(r),sin(r))*(n%2==0?1.:.55),lo);}S/=10.;",
   " vec3 am=lin(mix(amL,amR,smoothstep(.15,.85,q.x))),J=pow(juice,vec3(d));",
   " vec3 c=S*T*J*(1.+lift*jz)+am*a*.9*(1.-.75*jz)*J+am*(1.-T)*.06;",
   " float ed=smoothstep(.22,.32,abs(q.x-.5))*(1.-jz*.6);",
   " float g=max(am.r,max(am.g,am.b))+.02;vec3 tint=mix(vec3(1.),am/g,.4);",
   /* a soft glow in the juice, like the card a photographer stands behind a bottle: it shows the juice's own colour and lets the black print read */
   /* clear liquid: light gathers low in the middle and the colour deepens to the sides and under the surface */
   " vec2 gp=(q-vec2(.5,.72))/vec2(.20,.31);float gr=exp(-dot(gp,gp)),hx=abs(q.x-.5)/.30;",
   " c*=mix(1.,1.-.62*smoothstep(.5,1.,hx)-.22*smoothstep(.55,.36,q.y),jz);",
   " c+=pow(lin(body),vec3(deep))*mix(vec3(1.),vec3(1.1,.9,.74),warm)*mix(vec3(1.),tint,.4)*jz*glow*(.10*(1.-smoothstep(.35,.95,hx))+1.05*gr)*(.6+.4*sqrt(min(g,1.)));",
   " float y1=smoothstep(.37,.43,q.y)*(1.-smoothstep(.76,.82,q.y));",
   " c+=tint*y1*jz*(.62*smoothstep(.015,.006,abs(q.x-.268))+.16*smoothstep(.034,.0,abs(q.x-.292))+.12*smoothstep(.022,.0,abs(q.x-.728)))*shine;",
   " c+=tint*(s*.05+smoothstep(.42,1.,s)*1.)*shine;",
   " c+=mix(vec3(1.),tint,.5)*a*a*(.08+.5*ed)*step(.24,q.y)*(.35+.65*sqrt(min(g,1.)))*shine;",
   " float ink=min(1.,pow(texture(lab,q,-.6).r,.6)*1.15);c=mix(c,vec3(.002),ink);",
   " c=pow(clamp(c,0.,1.),vec3(1./2.2));o=vec4(c*m,m);}"].join("\n");
  function im(u,f){ var i=new Image(); i.decoding="async"; i.onload=function(){ try{ f(i); }catch(e){ dead=true; } key=""; bDrawn=""; }; i.onerror=function(){ dead=true; key=""; }; i.src=A("img/"+u); }
  function T(n,wrap){ var t=tex[n]=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,wrap||gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,wrap||gl.CLAMP_TO_EDGE]].forEach(function(a){ gl.texParameteri(gl.TEXTURE_2D,a[0],a[1]); }); return t; }
  function mip(){ gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR); }
  function init(){
    cv=document.createElement("canvas"); gl=cv.getContext("webgl2",{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true}); if(!gl){ dead=true; return; }
    cv.addEventListener("webglcontextlost",function(){ dead=true; doneI=-1; compKey=""; compI=-1; compMeta=null; pendingKey=""; pendingId++; key=""; bDrawn=""; });
    prog=gl.createProgram(); [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].forEach(function(a){ var s=gl.createShader(a[0]); gl.shaderSource(s,a[1]); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(prog,s); });
    gl.linkProgram(prog); if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){ dead=true; return; } gl.useProgram(prog);
    var b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); var p=gl.getAttribLocation(prog,"p"); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
    ["bend","lay","lab","scn","blr","pic","scr","juice","body","amL","amR","v","shine","glow","warm","lift","soft","deep","clr"].forEach(function(n){ U[n]=gl.getUniformLocation(prog,n); });
    ["bend","lay","lab","scn","blr"].forEach(function(n,k){ gl.uniform1i(U[n],k); });
    T("scn",gl.MIRRORED_REPEAT); T("blr",gl.MIRRORED_REPEAT);
    im("glass-bend.webp",function(i){    // two halves side by side: unpacked on the GPU in bendAt() so the main thread never loops over pixels
      T("bend"); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i); ready++; });
    im("glass-layers.webp",function(i){ T("lay"); gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,i); mip(); ready++; });
  }
  function label(i){ if(labels[i]===undefined){ labels[i]=0; im("glass-label-"+SLUGS[i]+".webp",function(m){ labels[i]=T("lab"+i); gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,m); mip(); }); } return labels[i]; }
  function put(n,c){ gl.bindTexture(gl.TEXTURE_2D,tex[n]); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c); }
  var sceneAsk="", doneI=-1;
  function scene(i){                          // the picture behind, sharp and as the frosted panel shows it
    var ps=PS[i]; if(!ps||!SC[i].width||SC[i].width<3) return false; var k=i+"|"+ps.done, veil=getComputedStyle(document.documentElement).getPropertyValue("--veil"); k+=veil; if(k===done) return true;
    // (23 Dec 2026) the copy and the light grid read the scene back from the GPU (50-150 ms on a phone): done in its own task, not in the frame.
    // Meanwhile the glass goes on showing the copy it has of this same scene: the scene moves with the mouse (and phone tilt) by a few
    // pixels, so the key changes on most frames, and waiting for each new copy left frames with no bottle at all (it blinked).
    // Only a scene the glass has no copy of yet (the first one, or another scent) is waited for.
    if(sceneAsk!==k){ sceneAsk=k; setTimeout(function(){ if(sceneAsk===k && !dead && SC[i] && SC[i].width>=3){ sceneBuild(i,k,veil); key=""; bDrawn=""; } },0); }
    return doneI===i; }
  function sceneBuild(i,k,veil){
    var f=Math.min(1,(mq.matches?900:1400)/Math.max(W,H)), w=Math.round(W*f), h=Math.round(H*f);
    if(sc.width!==w||sc.height!==h){ sc.width=w; sc.height=h; } var x=sc.getContext("2d"); x.drawImage(SC[i],0,0,w,h); put("scn",sc); mip();
    var bw=Math.max(24,Math.round(W/10)), bh=Math.max(24,Math.round(H/10)); bl.width=bw; bl.height=bh; x=bl.getContext("2d"); x.imageSmoothingQuality="high";
    if(FILTER_OK){ x.filter="blur(1.6px)"; x.drawImage(sc,-2,-2,bw+4,bh+4); x.filter="none"; } else { var m=mk(Math.max(8,bw>>2),Math.max(8,bh>>2)); m.getContext("2d").drawImage(sc,0,0,m.width,m.height); x.drawImage(m,0,0,bw,bh); }
    x.fillStyle=veil||"rgba(255,248,232,.42)"; x.fillRect(0,0,bw,bh); put("blr",bl);
    if(!grid||grid.k!==i+"|"+W+"|"+H+veil){ var g=mk(16,10), y=g.getContext("2d",{willReadFrequently:true}); y.imageSmoothingQuality="high"; y.drawImage(bl,0,0,16,10); grid={k:i+"|"+W+"|"+H+veil,p:y.getImageData(0,0,16,10).data};   // frosted light
      y.drawImage(sc,0,0,bw,bh,0,0,1,1); var z=mk(48,30), zx=z.getContext("2d"); zx.imageSmoothingQuality="high"; zx.drawImage(sc,0,0,48,30); y.drawImage(z,0,0,16,10); grid.s=y.getImageData(0,0,16,10).data; }
    done=k; doneI=i; return true; }
  function light(x,y,v){ var gx=Math.max(0,Math.min(14.99,x/W*16-.5)), gy=Math.max(0,Math.min(8.99,y/H*10-.5)), a=gx|0, b=gy|0, fx=gx-a, fy=gy-b, r=[0,0,0];
    for(var c=0;c<3;c++) [[0,0],[1,0],[0,1],[1,1]].forEach(function(q){ var n=((b+q[1])*16+a+q[0])*4+c; r[c]+=(q[0]?fx:1-fx)*(q[1]?fy:1-fy)*(grid.s[n]*(1-v)+grid.p[n]*v)/255; }); return r; }
  function bakeComp(srcImg,meta){
    var S=0.25, pad=meta.pad, bw=meta.bw, bh=meta.bh, k=meta.k, tr=meta.tr, pw=meta.pw, ph=meta.ph, cw2=meta.cw2;
    shC.width=Math.max(8,Math.ceil(bw*tr*S)); shC.height=Math.max(8,Math.ceil(bh*tr*S));
    var sx=shC.getContext("2d"); sx.setTransform(tr*S,0,0,tr*S,0,0); sx.clearRect(0,0,bw,bh);
    var off=bw+40; sx.shadowColor="rgba("+meta.sk+","+(.62*meta.sh).toFixed(3)+")"; sx.shadowBlur=ph*.13*tr*S; sx.shadowOffsetX=off*tr*S; sx.shadowOffsetY=ph*.03*tr*S;
    sx.drawImage(capC,pad+377*k*.344-off,pad+633*k*.035,cw2,cw2*413/320);
    var g=meta.src;                             // the part of the glass canvas this bottle was drawn in (it is larger, see draw)
    sx.drawImage(srcImg,g[0],g[1],g[2],g[3],pad+38.8*k-off,pad+41.8*k,pw,ph);
    comp.width=Math.max(2,Math.ceil(bw*tr)); comp.height=Math.max(2,Math.ceil(bh*tr));
    var cx2=comp.getContext("2d"); cx2.setTransform(tr,0,0,tr,0,0); cx2.clearRect(0,0,bw,bh); cx2.imageSmoothingEnabled=true; cx2.imageSmoothingQuality="high";
    cx2.drawImage(shC,0,0,bw,bh);
    cx2.drawImage(srcImg,g[0],g[1],g[2],g[3],pad+38.8*k,pad+41.8*k,pw,ph);
    compKey=meta.ck; compI=meta.i; compMeta={pad:pad,bw:bw,bh:bh};
  }
  return {draw:function(ctx,bx,by,k,i,dy){   // bx, by, k: resting spot and scale of the 377 x 633 bottle; dy: optional arrival offset (reuses cached glass + shadow)
      if(dead) return false; if(!gl) init(); if(dead) return false; var lb=label(i); if(ready<2||!lb||!ok(SCAP)) return false; if(!scene(i)) return false;
      var K=k*.7913, px=bx+38.8*k, py=by+41.8*k, pw=377*K, ph=633*K, tr=ctx.getTransform().a||1;
      var on=pop.t>0.0005&&pop.i===i, v=on?ease(rng(pop.t,0.86,1)):0;
      var pad=Math.ceil(ph*0.26), bw=377*k+2*pad, bh=633*k+2*pad;
      var ck=[i,done,Math.round(bx*2),Math.round(by*2),k.toFixed(4),tr.toFixed(2),v.toFixed(3)].join("|");
      if(ck!==compKey && pendingKey!==ck && (!pendingKey || compI!==i)){
        var cw=Math.min(1000,Math.max(60,Math.round(pw*tr*1.6))), ch=Math.round(cw*633/377);
        // (23 Dec 2026) resizing a WebGL canvas reallocates it (35-70 ms): while the bottle grows or shrinks (the pop-up on computers)
        // that happened every frame. The canvas only grows now, to a power of two, and the bottle is drawn in its lower left corner.
        var p2=function(v){ var q=64; while(q<v) q*=2; return q; };
        if(cv.width<cw||cv.height<ch){ cv.width=Math.max(cv.width,p2(cw)); cv.height=Math.max(cv.height,p2(ch)); } gl.viewport(0,0,cw,ch);
        var cy=py+ph*.6, wL=light(px-pw*.3,cy,v), wR=light(px+pw*1.3,cy,v);
        ["bend","lay"].forEach(function(n,q){ gl.activeTexture(gl.TEXTURE0+q); gl.bindTexture(gl.TEXTURE_2D,tex[n]); });
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,lb); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D,tex.scn); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D,tex.blr); gl.activeTexture(gl.TEXTURE5);
        gl.uniform4f(U.pic,px,py,pw,ph); gl.uniform2f(U.scr,W,H); gl.uniform3fv(U.juice,JUICE[i].map(function(c){return Math.max(.0008,c)})); gl.uniform3fv(U.amL,wL); gl.uniform3fv(U.amR,wR);
        gl.uniform3fv(U.body,rgbOf(BODY[i]).map(function(c){return c/255})); gl.uniform1f(U.v,v); gl.uniform1f(U.shine,TN.shine||1); var tu=TUNE[SLUGS[i]]||TUNE0; gl.uniform1f(U.glow,tu[0]*((1-v)*(W/H<0.9&&PGLOW[SLUGS[i]]||1)+v*(tu[6]||1))); gl.uniform1f(U.warm,tu[1]); gl.uniform1f(U.lift,tu[2]); gl.uniform1f(U.soft,tu[3]); gl.uniform1f(U.deep,tu[5]); gl.uniform1f(U.clr,tu[7]||.6); gl.uniform3fv(U.juice,JUICE[i].map(function(c){return Math.pow(Math.max(.0008,c),tu[4])}));
        gl.drawArrays(gl.TRIANGLES,0,3); gl.flush();
        // the cap takes on the scene's light: a little of its colour overall, and each side from what stands beside it
        var kk=[wL,wR].map(function(c){return c.map(function(q){return Math.round(q*40)}).join()}).join("|");
        if(kk!==capKey){ capKey=kk; var x=capC.getContext("2d"); x.globalCompositeOperation="copy"; x.drawImage(SCAP,0,0,320,413);
          var f=function(c,a){ var m=Math.max(c[0],c[1],c[2],.05); return "rgb("+c.map(function(q){return Math.round(255*(1-a+a*q/m))}).join()+")"; }, G=x.createLinearGradient(0,0,320,0); G.addColorStop(0,f(wL,.38)); G.addColorStop(1,f(wR,.38));
          x.globalCompositeOperation="multiply"; x.fillStyle=G; x.fillRect(0,0,320,413);
          G=x.createLinearGradient(0,0,320,0); var g=function(c,a){ return "rgba("+c.map(function(q){return Math.round(255*q)}).join()+","+a+")"; }; G.addColorStop(0,g(wL,.26)); G.addColorStop(.2,g(wL,0)); G.addColorStop(.8,g(wR,0)); G.addColorStop(1,g(wR,.26));
          x.globalCompositeOperation="screen"; x.fillStyle=G; x.fillRect(0,0,320,413);
          x.globalCompositeOperation="destination-in"; x.drawImage(SCAP,0,0,320,413); }
        var cw2=377*k*.306, lm=(wL[0]+wR[0])*.15+(wL[1]+wR[1])*.295+(wL[2]+wR[2])*.055, sh=(1-.45*v)*(1-.62*Math.min(1,Math.max(0,(lm-.12)/.4))), sk=[0,1,2].map(function(q){return Math.round(255*.28*(wL[q]+wR[q])/2)}).join();
        var meta={ck:ck,i:i,pad:pad,bw:bw,bh:bh,k:k,tr:tr,pw:pw,ph:ph,cw2:cw2,sk:sk,sh:sh,src:[0,cv.height-ch,cw,ch]};
        var myId=++pendingId; pendingKey=ck;
        setTimeout(function(){
          if(myId!==pendingId||dead) return;
          pendingKey=""; bakeComp(cv,meta); key=""; bDrawn="";
        },0);
      }
      if(compMeta && compI===i){
        ctx.drawImage(comp,bx-pad,by+(dy||0)-pad,bw,bh);
        return true;
      }
      return false; }, cap:capC, off:function(){ return dead; }, prep:function(i){ if(!dead){ if(!gl) init(); if(!dead&&i>=0) label(i); } }, warm:function(){ if(gl&&!dead) SLUGS.forEach(function(x,i){ label(i); }); }};
})();
var GSTAT={drawn:0,missed:0,waiting:0};
function drawRealBottle(ctx,x,y,w,h,lift,i){   // lift: 0 the cap sits on the bottle, 1 it is lifted clear; i: which scent
  if(!ok(SCAP)) return false;
  var s=w/854, k=239*s/508, bx=x+427*s-187.5*k, by=y+436*s-530*k, cw=377*k*0.306, ch=cw*413/320;
  var f=bottleIn(), a0=ctx.globalAlpha; ctx.globalAlpha=a0*f; var dy=-(1-f)*633*k*0.02;   // arrival: faded and slightly raised until settled
  var live=LG.draw(ctx,bx,by,k,i,dy); GSTAT[live?"drawn":(GSTAT.drawn?"missed":"waiting")]++;   // test hook: once the glass has shown, a frame without it is a blink
  if(!live){ if(!LG.off()){ ctx.globalAlpha=a0; return false; } var SBOT=realBottle(i); if(!ok(SBOT)){ ctx.globalAlpha=a0; return false; } ctx.drawImage(SBOT,bx,by+dy,377*k,633*k); }   // a device that cannot draw the glass gets the flat picture
  ctx.drawImage(live?LG.cap:SCAP,bx+377*k*0.344,by+dy+633*k*0.035-(lift||0)*ch*1.15,cw,ch);
  ctx.globalAlpha=a0;
  if(!BOTTLE_T0) BOTTLE_T0=performance.now();
  if(f<1){ key=""; bDrawn=""; }                  // keep drawing until it has settled
  return true;
}
/* (16 Dec 2026, TJ) Phones: the bottle is the product, so it stands in the middle under the scent's name and fills the space down to
   the people's heads, as large as that space allows. Sabo Silk's silk and raised arm fill the middle, so there it stays on the right.
   drop: how much lower it can stand where the heads sit lower, a share of the screen height. */
var PSPOT={"sabo-silk":{right:14}, "omeya-dew":{drop:.028}, "timbila-truffle-royale":{drop:.065}};
function phoneSpot(i){
  if(!SCENT || W/H>=0.9 || i<0) return null;
  var ps=PS[i], o=PSPOT[SLUGS[i]]||{}, wd=wordOf(i), nb=ps?nameY(ps)+nameW(ps)*wd.h/wd.w:H*0.13;
  var foot=L.y+SQ.base*L.s+2+(o.drop||0)*H, h=Math.max(120,Math.min(foot-nb-13,W*0.9)), s=h/239, x=o.right?W-o.right-h*0.2:W/2;
  return [x-427*s, foot-SQ.base*s, SQ.w*s, SQ.h*s];
}
function drawBottle(kind,j,alpha,under,mixTo,mix){ // soft contact shadow, then the see-through bottle frame drawn normally
  // under: the blend whose scene is behind the bottle (-1 is cream); mixTo/mix crossfade to another blend's lit frames during a reveal
  var b=pick(bset(preFor(under))[kind],j), sp2=phoneSpot(under), r=sp2||frameRect(1);
  if((!b&&!SCENT)||alpha<=0.001) return;
  fc.globalAlpha=alpha;
  if(sp2){ fc.imageSmoothingEnabled=true; fc.imageSmoothingQuality="high"; drawRealBottle(fc,r[0],r[1],r[2],r[3],0,under); fc.globalAlpha=1; return; }
  var hv=BL[shown]&&BL[shown].hover, cx=L.x+SQ.cx*L.s, cy=L.y+L.lift+(SQ.base-2)*L.s+(hv?H*0.12:0), rw=(hv?150:110)*L.s;
  if(SCENT) fc.globalAlpha=alpha*bottleIn();        // the shadow arrives with the bottle
  fc.save(); fc.translate(cx,cy); fc.scale(1,0.16);
  var g=fc.createRadialGradient(0,0,0,0,0,rw); g.addColorStop(0,hv?"rgba(40,30,10,.22)":"rgba(0,0,0,.30)"); g.addColorStop(1,"rgba(0,0,0,0)");
  fc.fillStyle=g; fc.beginPath(); fc.arc(0,0,rw,0,6.2832); fc.fill(); fc.restore();
  if(SCENT){ fc.globalAlpha=alpha; fc.imageSmoothingEnabled=true; fc.imageSmoothingQuality="high"; drawRealBottle(fc,r[0],r[1],r[2],r[3],0,under); fc.globalAlpha=1; return; }
  fc.imageSmoothingEnabled=true; fc.imageSmoothingQuality="high";   // clean, crisp downscale of the large frames
  var b2=mix>0.001 && preFor(mixTo)!==preFor(under) ? pick(bset(preFor(mixTo))[kind],j) : null;
  if(b2 && mix>=0.999) b=b2, b2=null;
  drawF(fc,b,r[0],r[1],r[2],r[3]);
  if(b2){ fc.globalAlpha=alpha*mix; drawF(fc,b2,r[0],r[1],r[2],r[3]); }
  fc.globalAlpha=1;
}
var MIST_MAX=0.8;   // overall strength of the white mist: a veil over the colour, not a sheet
function grow(p){return 1+1.6*ease(rng(p,0.45,0.85))}   // the reveal finishes a little sooner now the mist leaves earlier
function fill(p){return ease(rng(p,0.55,0.85))}
function drawBase(u){ if(u>=0) fc.drawImage(SC[u],0,0,W,H); else if(NV.fly) fc.clearRect(0,0,W,H); else { fc.fillStyle=CREAM; fc.fillRect(0,0,W,H); } }   // u: the scene behind the bottle (-1 is Home: see through to it while flying, else cream)
var revFull=false;   // the reveal covered the whole screen on this draw
function drawReveal(i,p){
  var mi=pick(MASK[i],Math.round(p*(SQ.mask-1))); if(!mi) return;
  var E=grow(p), g=fill(p), r=frameRect(MS), re=frameRect(E*MS); revFull=g>=1;
  mc.clearRect(0,0,W,H);
  // masks carry half a clip height of soft margin above and below, so the reveal feathers past the clip edge
  drawF(mc,mi,r[0],r[1]-r[3]*0.5,r[2],r[3]*2);
  if(E>1.001) drawF(mc,mi,re[0],re[1]-re[3]*0.5,re[2],re[3]*2);
  if(g>0){ mc.fillStyle="rgba(0,0,0,"+g+")"; mc.fillRect(0,0,W,H); }
  ssx.globalCompositeOperation="copy"; ssx.drawImage(SC[i],0,0,W,H);
  ssx.globalCompositeOperation="destination-in"; ssx.drawImage(M,0,0);
  ssx.globalCompositeOperation="source-over";
  fc.drawImage(SS,0,0,W,H);
}
function drawMistLayer(i,p){
  var wi=pick(MIST[i],Math.round(p*(SQ.mist-1))); if(!wi) return;
  // full only through the soft rolling cloud; as the clip breaks into thin streaks (about 40% in) the mist fades to a faint veil, then away
  var r=frameRect(MS), a=MIST_MAX*(1-0.8*ease(rng(p,0.38,0.58)))*(1-ease(rng(p,0.58,0.80)));
  if(a<=0.001) return;
  var c=NV.fly?mfc:fc;                          // over Home the mist goes on its own layer, which the page lays on with screen
  c.globalCompositeOperation=NV.fly?"source-over":"screen"; c.globalAlpha=a;   // white mist filmed on black: screen lays it over any colour
  drawF(c,wi,r[0],r[1],r[2],r[3]);
  c.globalCompositeOperation="source-over"; c.globalAlpha=1;
}

function frame(time){
  var dt=lastTime?Math.min(0.1,(time-lastTime)/1000):0; lastTime=time;
  navStep(dt);                                   // tap navigation sets the timeline position directly
  cur=tgt;
  var p=cur;

  // opening
  var h=NV.hero;
  if(h!==lastHeroH){ lastHeroH=h;
    hero.style.opacity=h; hero.style.visibility=h<=0.001?"hidden":"visible";   // (4 Dec) from Home it stays at 1 until endFly
    hero.style.transform="translateY("+(-(1-h)*6)+"svh)"; }

  var i=Math.max(0,Math.min(BL.length-1,Math.floor((p-START)/SEG)));
  var t=(p-START-SEG*i)/SEG; if(p<START) t=(p-START)/SEG; // negative before blend one
  if(i!==shown) build(i);
  var und = NV.under!==null ? NV.under : i-1;     // the scene behind the bottle: the one the visitor came from

  // spray event: forward only, in real time
  if(sp.i!==i){
    sp={i:i,state:"idle",p:0,fade:0}; capShown=0; liftShown=0; outShown=0; panelGate=0;
    if(t>T.cap1 && i!==jumpI) setDone();      // coming back up from the next blend: already revealed, no replay
  }
  if(jumpTo!==null && i!==jumpI && t>=T.press && sp.state!=="done") setDone();
  var past=t>=T.press;
  if(past && (sp.state==="idle"||sp.state==="fade")){ sp.state="play"; sp.p=0; }
  if(!past && (sp.state==="play"||sp.state==="done")){
    sp.state="fade"; sp.fade=1; fzx.drawImage(fx,0,0);   // freeze what is on screen and fade it in place
  }
  if(sp.state==="play"){
    sp.p+=RM?1:dt/SPRAY_S*(t>=T.cap0?FAST:1);
    if(window.__freezeP!=null) sp.p=window.__freezeP;   // test hook: hold the spray at a set point
    if(sp.p>=1){ sp.p=1; sp.state="done"; }
  } else if(sp.state==="fade"){
    sp.fade-=dt/FADE_S; if(sp.fade<=0){ sp.fade=0; sp.state="idle"; sp.p=0; }
  }

  // bottle: spin in by scroll, cap lift by scroll (held up while spraying or fading back),
  // cap back on and spin out by scroll but only once the spray has finished
  var liftGoal=(sp.state!=="idle")?1:rng(t,T.ho1,T.press);
  liftShown = RM ? liftGoal : toward(liftShown,liftGoal,dt/0.4);
  var capGoal=sp.state==="done"?ease(rng(t,T.cap0,T.cap1)):0;
  capShown = RM ? capGoal : toward(capShown,capGoal,dt/0.6);
  var outGoal=capShown>=0.999?rng(t,T.out0,1):0;
  outShown = RM ? outGoal : toward(outShown,outGoal,dt/0.5);
  panelGate = RM ? (capShown>=0.999?1:0) : toward(panelGate,capShown>=0.999?1:0,dt/0.35);
  var bottleA = (und<0 ? ease(rng(t,0,0.05)) : 1)*NV.bA;

  // panel, and on mobile lift the bottle if the panel would cover it
  var pa=ease(rng(t,T.panel0,T.panel1))*panelGate*(1-ease(rng(t,T.pout0,T.pout1)));
  if(BL[i].seal) pa=0;   // blends with the pattern button keep their details in its pop-up, not the bottom panel
  L.lift=pa>0?Math.min(0,H-panel.offsetHeight-12-(L.y+SQ.base*L.s+14))*pa:0;
  if(pa!==lastPa){ lastPa=pa;
    panel.style.opacity=pa; panel.classList.toggle("on",pa>0.6);
    panel.style.transform="translate(-50%,"+((1-pa)*100)+"%)"; }
  if(card.classList.contains("show") && pa<0.6) closeCard();

  // pattern button and its pop-up
  // the button belongs to its scene: it fades in as the spray reveals the scene and fades out as the next scene covers it
  var rv=ease(rng(sp.p,0.25,0.75)), sj, sa;
  if(sp.state==="done"){ sj=i; sa=1; }
  else if(sp.state==="play"){ if(rv>=0.5){ sj=i; sa=(rv-0.5)*2; } else { sj=und; sa=1-rv*2; } }
  else { sj=und; sa=1; }                         // idle or fading back: the previous scene is still behind the bottle
  if(pop.goal===1 && sj!==pop.i) closePop();
  placeSeal(sj,p,sa);
  placeTitleChev(sp.state==="done"&&sj===i?i:-1);
  if(pop.reopen>=0 && sp.state==="done" && sj===i && i===pop.reopen && pop.t<=0.0005){ pop.reopen=-1; openPop(); }
  if(pop.t!==pop.goal || pop.t>0 || pop.drawn!==pop.t+"|"+W+"|"+H){   // redrawn every frame while open, to follow the name
    pop.t = RM ? pop.goal : toward(pop.t,pop.goal,dt/(pop.goal?2.0:1.0));
    drawBloom(pop.t); drawTiles(pop.t,time/1000);
  }

  // scene layers: ease the pointer, then redraw this scene (and the one under the reveal) if its layers moved
  tx+=(mx-tx)*.08; ty+=(my-ty)*.08;
  if(composeScene(i,p)) sv++;
  if(und>=0 && und!==i && composeScene(und,p)) sv++;

  // composite
  var hb=pop.t>0.0005?0:1;   // while the pop-up is open the bottle is drawn in front of the glass instead (drawBottleTop)
  var k=[sv,i,sp.state,Math.round(sp.p*600),Math.round(sp.fade*60),Math.round(t*3000),Math.round(capShown*100),Math.round(liftShown*100),Math.round(outShown*100),Math.round(L.lift),W,H,hb,und,Math.round(NV.bA*100),NV.fly,Math.round(NV.zf*100)].join("|");
  if(k!==key){ key=k; revFull=false;
    fc.setTransform(dpr,0,0,dpr,0,0); fc.globalAlpha=1; fc.globalCompositeOperation="source-over";
    if(NV.fly){ mfc.setTransform(1,0,0,1,0,0); mfc.clearRect(0,0,fxm.width,fxm.height); mfc.setTransform(dpr,0,0,dpr,0,0); }
    var set, j;
    if(t<T.spin1){ set="s"; j=Math.round(rng(t,0,T.spin1)*(SQ.spin-1)); }
    else if(sp.state==="done" && outShown>0){ set="o"; j=Math.round(outShown*(SQ.out-1)); }
    else if(sp.state==="done" && capShown>0){ set="d"; j=Math.round(capShown*(SQ.down-1)); }
    else { set="l"; j=Math.round(liftShown*(SQ.lift-1)); }
    if(pop.t<=0.0005){ bNow={set:set,j:j,pre:preFor(sp.state==="done"?i:und)}; }   // where the bottle is in the scene when the pop-up opens
    // the bottle wears the light of the scene behind it: the previous scene (or cream) until this one is revealed
    if(sp.state==="fade"){
      drawBase(und); drawBottle(set,j,bottleA*hb,und);
      fc.setTransform(1,0,0,1,0,0); fc.globalAlpha=sp.fade; fc.drawImage(FZ,0,0); fc.globalAlpha=1;
    } else if(sp.state==="play"){
      drawBase(und); drawReveal(i,sp.p); drawBottle(set,j,hb*NV.bA,und,i,ease(rng(sp.p,0.25,0.6))); drawMistLayer(i,sp.p);
    } else if(sp.state==="done"){
      fc.drawImage(SC[i],0,0,W,H); drawBottle(set,j,hb*NV.bA,i);
    } else {
      drawBase(und); drawBottle(set,j,bottleA*hb,und);
    }
    if(NV.zf>0){ fc.setTransform(1,0,0,1,0,0); fc.globalAlpha=NV.zf; fc.drawImage(ZF,0,0);
      mfc.setTransform(1,0,0,1,0,0); mfc.globalAlpha=NV.zf; mfc.drawImage(ZM,0,0); mfc.globalAlpha=1; fc.globalAlpha=1; }
    // (4 Dec) hand over: once the new scene covers the whole screen, Home is hidden under it and the canvas drops back
    if(NV.fly && i===NV.flyT && NV.zf<=0 && (sp.state==="done" || (sp.state==="play" && revFull))) endFly();
  }
  drawBottleTop(pop.t);

  requestAnimationFrame(frame);
}
size(); onScroll(); cur=tgt; if(!freeScroll()) build(0); setCap(-1);
/* (12 Dec) the collection and every scent page open straight onto a scent, settled with its bottle, as a slide between pages lands */
if(START_J>=0){ NV.hero=0; lastHeroH=0; hero.style.opacity=0; hero.style.visibility="hidden";
  NV.at=START_J; NV.tgt=START_J; NV.under=START_J; NV.bA=1; tgt=cur=posOf(START_J,T_REST); setCap(START_J);
  key=""; }
ADDR_READY=true;
if(!freeScroll()){ LOOP_ON=true; requestAnimationFrame(frame); }
window.__setScroll=function(v){tgt=cur=v};
window.__glass=function(){ return {drawn:GSTAT.drawn,missed:GSTAT.missed,waiting:GSTAT.waiting,off:LG.off()}; };   // test hook (tests/test_glass_steady.mjs)
window.__spray=function(){return {i:sp.i,state:sp.state,p:+sp.p.toFixed(2),cap:+capShown.toFixed(2),out:+outShown.toFixed(2)}};

ENZ.warmScent=function(slug){
  var j=SLUGS.indexOf(slug); if(j<0) return;
  WANT[j]="high"; if(BL[j]&&BL[j].layers) layerImgs(j,shapeNow(),"high");
  if(!SCAP){ SCAP=new Image(); SCAP.decoding="async"; SCAP.onload=function(){ key=""; bDrawn=""; }; SCAP.src=A("img/collection-cap.webp"); }
};
ENZ.openScent=function(slug,onReady){
  var j=SLUGS.indexOf(slug); if(j<0) return false;
  FROM_GRID=true; GRID_PAGE=false; PAGE="scent"; SCENT=true; START_J=j;
  var de=document.documentElement;
  document.body.setAttribute("data-page","scent");
  document.body.setAttribute("data-scent",slug);
  ["grid-scroll","frame-on","frame-done","past-hero","on-paper","peeking","logo-dark"].forEach(function(c){ de.classList.remove(c); });
  var gs=document.querySelector(".grid-sec"), fd=$("frameDim"), hl=$("homeLogo"), cv=$("coupleVid");
  if(gs) gs.style.display="none";
  if(fd) fd.style.display="none";
  if(hl) hl.style.display="none";
  if(cv&&cv.pause) cv.pause();
  window.scrollTo(0,0);
  WANT[j]="high";
  size();
  ensureScentBar(); ensureScentGlass(j);
  NV.hero=0; lastHeroH=0; hero.style.opacity=0; hero.style.visibility="hidden";
  NV.at=j; NV.tgt=j; NV.under=j; NV.bA=1;
  tgt=cur=posOf(j,T_REST);
  if(!PS[j]) buildScene(j);
  setCap(j); setDone(); sp.i=j; BOTTLE_T0=0; key=""; bDrawn="";
  pageAddr(j);
  var menu=$("menu");
  if(menu){ menu.querySelectorAll("a[aria-current]").forEach(function(a){ a.removeAttribute("aria-current"); });
    var curA=menu.querySelector('a[href$="scents/'+slug+'/"]'); if(curA) curA.setAttribute("aria-current","page"); }
  if(!LOOP_ON){ LOOP_ON=true; requestAnimationFrame(frame); }
  setTimeout(function(){ LG.warm(); },2500);
  if(onReady){
    var t0=performance.now(), seen=0;
    (function wait(){
      if(PS[j]) seen++;
      if(seen<2 && performance.now()-t0<1200){ requestAnimationFrame(wait); return; }
      onReady();
    })();
  }
  return true;
};

window.addEventListener("popstate",function(){ var j=addrIndex(); if(j<0){ if(FROM_GRID) location.reload(); return; } if(PAGE==="home"||GRID_PAGE) return; if(SCENT&&SLIDE){ location.reload(); return; } ADDR_POP=true; try{ if(j!==SK.cur){ if(SCENT) slidePage(j>SK.cur?1:-1,j); else go(j); } else pageAddr(j); } finally { ADDR_POP=false; } });
})();
