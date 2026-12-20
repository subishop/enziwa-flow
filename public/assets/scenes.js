var MARKUP="<div id=\"track\">\n  <div id=\"stage\">\n    <canvas id=\"fx\"></canvas>\n    <canvas id=\"fxm\" aria-hidden=\"true\"></canvas>\n\n    <div id=\"hero\">\n      <img alt=\"\">\n      <div class=\"word\"><svg viewBox=\"0 0 817.72 197\" role=\"img\" aria-label=\"ENZIWA\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M89.00 71.00 L8.00 71.00 L8.00 8.00 L97.00 8.00 L97.00 0.00 L0.00 0.00 L0.00 197.00 L97.00 197.00 L97.00 189.00 L8.00 189.00 L8.00 114.00 L89.00 114.00 Z M8.00 106.00 L8.00 79.00 L81.00 79.00 L81.00 106.00 Z M533.19 173.46 L465.93 0.00 L456.82 0.00 L533.20 197.00 L571.92 96.88 L611.00 197.00 L685.87 0.00 L676.78 0.00 L610.89 173.35 L576.46 85.14 L609.39 0.00 L534.11 0.00 L567.34 85.15 Z M597.18 8.00 L571.89 73.41 L546.36 8.00 Z M243.50 172.47 L127.67 0.00 L126.00 0.00 L126.00 197.00 L134.00 197.00 L134.00 151.23 L179.46 91.47 L250.33 197.00 L251.50 197.00 L251.50 0.00 L243.50 0.00 Z M134.00 23.78 L174.45 84.02 L134.00 137.19 Z M387.32 8.00 L355.76 61.63 L354.15 60.94 L353.34 60.63 L352.41 60.28 L351.59 60.01 L350.64 59.71 L349.80 59.47 L348.84 59.21 L347.99 59.01 L347.02 58.80 L346.17 58.64 L345.19 58.48 L344.33 58.35 L343.34 58.23 L342.47 58.15 L341.48 58.08 L340.49 58.03 L339.62 58.00 L338.75 58.00 L337.76 58.02 L336.76 58.06 L335.90 58.12 L334.91 58.21 L334.04 58.30 L333.06 58.44 L332.20 58.58 L331.22 58.75 L330.37 58.93 L329.52 59.12 L328.56 59.37 L327.72 59.60 L326.77 59.89 L325.94 60.16 L325.01 60.49 L324.08 60.85 L323.27 61.18 L322.36 61.58 L321.57 61.94 L320.02 62.72 L319.15 63.20 L318.39 63.63 L317.65 64.09 L316.81 64.62 L315.99 65.17 L315.28 65.68 L314.58 66.19 L313.79 66.80 L313.02 67.43 L312.36 68.00 L311.62 68.66 L310.98 69.25 L310.27 69.95 L309.67 70.57 L308.99 71.30 L308.41 71.95 L307.77 72.71 L307.23 73.39 L306.69 74.08 L306.10 74.88 L305.60 75.59 L305.05 76.41 L304.52 77.25 L304.07 78.00 L303.58 78.86 L303.17 79.63 L302.39 81.18 L301.97 82.09 L301.63 82.89 L301.30 83.69 L300.95 84.62 L300.62 85.56 L300.35 86.39 L300.07 87.34 L299.84 88.18 L299.60 89.14 L299.40 89.99 L299.21 90.96 L299.05 91.82 L298.92 92.68 L298.79 93.67 L298.68 94.65 L298.61 95.52 L298.56 96.39 L298.52 97.38 L298.50 98.25 L298.51 99.25 L298.53 100.11 L298.58 101.11 L298.65 101.97 L298.75 102.96 L298.85 103.83 L298.99 104.81 L299.16 105.79 L299.33 106.64 L299.54 107.62 L299.74 108.46 L300.00 109.42 L300.24 110.26 L300.54 111.20 L300.83 112.03 L301.17 112.96 L301.49 113.77 L302.18 115.37 L302.60 116.26 L302.99 117.04 L303.40 117.81 L303.88 118.68 L304.33 119.43 L304.85 120.27 L305.33 121.00 L305.89 121.82 L306.40 122.53 L307.00 123.32 L307.54 124.00 L308.17 124.76 L308.74 125.42 L309.41 126.16 L310.01 126.78 L310.72 127.49 L311.44 128.17 L312.08 128.76 L312.83 129.41 L313.50 129.96 L314.91 131.05 L276.10 197.00 L401.00 197.00 L401.00 189.00 L290.09 189.00 L321.78 135.15 L322.59 135.53 L323.50 135.92 L324.31 136.24 L325.24 136.59 L326.06 136.88 L327.01 137.18 L327.84 137.43 L328.80 137.69 L329.64 137.90 L330.61 138.12 L331.46 138.29 L332.44 138.47 L333.43 138.61 L334.29 138.73 L335.28 138.83 L336.14 138.90 L337.14 138.96 L338.01 138.99 L339.00 139.00 L339.87 138.99 L340.74 138.96 L341.73 138.91 L342.72 138.83 L343.71 138.73 L344.57 138.61 L345.56 138.47 L346.41 138.32 L347.39 138.12 L348.36 137.90 L349.20 137.69 L350.16 137.43 L350.99 137.18 L351.94 136.88 L352.76 136.59 L353.69 136.24 L354.50 135.92 L355.41 135.53 L356.20 135.16 L357.10 134.73 L357.87 134.33 L358.64 133.92 L359.50 133.43 L360.35 132.91 L361.19 132.38 L361.91 131.90 L362.72 131.32 L363.42 130.81 L364.21 130.20 L364.88 129.65 L365.64 129.00 L366.38 128.34 L367.02 127.75 L367.73 127.05 L368.33 126.43 L369.01 125.70 L369.59 125.05 L370.23 124.29 L370.77 123.61 L371.38 122.82 L371.90 122.12 L372.40 121.41 L372.95 120.59 L373.48 119.75 L373.93 119.00 L374.42 118.14 L374.83 117.37 L375.23 116.60 L375.66 115.70 L376.03 114.91 L376.42 114.00 L376.74 113.19 L377.09 112.26 L377.38 111.44 L377.68 110.49 L377.93 109.66 L378.19 108.70 L378.40 107.86 L378.62 106.89 L378.79 106.04 L378.97 105.06 L379.11 104.07 L379.23 103.21 L379.33 102.22 L379.40 101.36 L379.46 100.36 L379.49 99.49 L379.50 98.50 L379.49 97.63 L379.46 96.76 L379.41 95.77 L379.33 94.78 L379.23 93.79 L379.11 92.93 L378.97 91.94 L378.79 90.96 L378.62 90.11 L378.40 89.14 L378.19 88.30 L377.93 87.34 L377.68 86.51 L377.38 85.56 L377.09 84.74 L376.74 83.81 L376.42 83.00 L376.03 82.09 L375.66 81.30 L375.23 80.40 L374.83 79.63 L374.42 78.86 L373.93 78.00 L373.48 77.25 L372.95 76.41 L372.40 75.59 L371.90 74.88 L371.31 74.08 L370.77 73.39 L370.23 72.71 L369.59 71.95 L369.01 71.30 L368.33 70.57 L367.73 69.95 L367.02 69.25 L366.38 68.66 L365.64 68.00 L364.98 67.43 L364.21 66.80 L363.42 66.19 L362.68 65.65 L401.32 0.00 L277.00 0.00 L277.00 8.00 Z M371.49 99.10 L371.43 100.69 L371.28 102.28 L371.06 103.86 L370.75 105.43 L370.38 106.98 L369.92 108.51 L369.39 110.01 L368.79 111.49 L368.12 112.93 L367.38 114.35 L366.56 115.72 L365.69 117.05 L364.74 118.34 L363.74 119.58 L362.68 120.77 L361.55 121.90 L360.38 122.98 L359.15 124.00 L357.88 124.96 L356.56 125.85 L355.19 126.68 L353.79 127.44 L352.35 128.13 L350.88 128.75 L349.38 129.30 L347.86 129.77 L346.32 130.17 L344.75 130.49 L343.18 130.73 L341.59 130.90 L340.00 130.98 L338.40 130.99 L336.81 130.93 L335.22 130.78 L333.64 130.56 L332.07 130.25 L330.52 129.88 L328.99 129.42 L327.49 128.89 L326.01 128.29 L324.57 127.62 L323.15 126.88 L321.78 126.06 L320.45 125.19 L319.16 124.24 L317.92 123.24 L316.73 122.18 L315.60 121.05 L314.52 119.88 L313.50 118.65 L312.54 117.38 L311.65 116.06 L310.82 114.69 L310.06 113.29 L309.37 111.85 L308.75 110.38 L308.20 108.88 L307.73 107.36 L307.33 105.82 L307.01 104.25 L306.77 102.68 L306.60 101.09 L306.52 99.50 L306.51 97.90 L306.57 96.31 L306.72 94.72 L306.94 93.14 L307.25 91.57 L307.62 90.02 L308.08 88.49 L308.61 86.99 L309.21 85.51 L309.88 84.07 L310.62 82.65 L311.44 81.28 L312.31 79.95 L313.26 78.66 L314.26 77.42 L315.32 76.23 L316.45 75.10 L317.62 74.02 L318.85 73.00 L320.12 72.04 L321.44 71.15 L322.81 70.32 L324.21 69.56 L325.65 68.87 L327.12 68.25 L328.62 67.70 L330.14 67.23 L331.68 66.83 L333.25 66.51 L334.82 66.27 L336.41 66.10 L338.00 66.02 L339.60 66.01 L341.19 66.07 L342.78 66.22 L344.36 66.44 L345.93 66.75 L347.48 67.12 L349.01 67.58 L350.51 68.11 L351.99 68.71 L353.43 69.38 L354.85 70.12 L356.22 70.94 L357.55 71.81 L358.84 72.76 L360.08 73.76 L361.27 74.82 L362.40 75.95 L363.48 77.12 L364.50 78.35 L365.46 79.62 L366.35 80.94 L367.18 82.31 L367.94 83.71 L368.63 85.15 L369.25 86.62 L369.80 88.12 L370.27 89.64 L370.67 91.18 L370.99 92.75 L371.23 94.32 L371.40 95.91 L371.48 97.50 Z M436.00 197.00 L436.00 0.00 L428.00 0.00 L428.00 197.00 Z M678.36 197.00 L711.69 109.00 L775.66 109.00 L808.64 197.00 L817.72 197.00 L743.89 0.00 L669.27 197.00 Z M725.33 73.00 L743.85 24.11 L762.17 73.00 Z M722.30 81.00 L765.17 81.00 L772.66 101.00 L714.72 101.00 Z\"/></svg></div>\n      <p class=\"city\" id=\"heroCity\">Kampala</p>\n      <div class=\"hmist\" aria-hidden=\"true\"><i></i><i></i><i></i></div>\n      <div class=\"hcouple\" id=\"heroCouple\" aria-hidden=\"true\"><video id=\"coupleVid\" {VID} muted playsinline preload=\"none\"></video></div>\n      <canvas class=\"hsp\" id=\"heroSpray\" aria-hidden=\"true\"></canvas>\n      <div class=\"hspr\" id=\"heroSprayer\" aria-hidden=\"true\"></div>\n      <div class=\"hbottle\" id=\"heroBottle\" role=\"img\" aria-label=\"ENZIWA price: 50ml 100,000 shillings. Unisex, eau de parfum.\"></div>\n      <div class=\"htext\" id=\"heroText\"><p class=\"hh\">Smell<br>Expensive<br>All Day</p><p class=\"hs\">African Artisan Perfume</p><a class=\"hcta\" id=\"heroCta\" href=\"{ROOT}find-your-scent/\">Find your scent</a></div>\n      <div class=\"sub\"><b>Scroll</b></div>\n    </div>\n\n    <section id=\"panel\" aria-live=\"polite\">\n      <div class=\"phead\"><div class=\"num\" id=\"num\"></div><h2 class=\"name\" id=\"name\"></h2></div>\n      <div id=\"groups\"></div>\n      <div class=\"pdesc\"><p class=\"desc\" id=\"desc\"></p><a class=\"order\" href=\"{ROOT}find-your-scent/\">Find your scent</a></div>\n    </section>\n    <button id=\"seal\" type=\"button\" aria-label=\"Explore this scent\"><svg viewBox=\"7.05 11.1 25.65 6.45\" aria-hidden=\"true\"><use href=\"#enzBand\"/></svg><span>Explore this scent</span></button>\n  </div>\n</div>\n\n<div id=\"flyB\" aria-hidden=\"true\"></div>\n<div id=\"scrim\"></div>\n<div id=\"card\" role=\"dialog\" aria-live=\"polite\"><button type=\"button\" aria-label=\"Close\" id=\"cardX\">&times;</button>\n      <h4 id=\"cName\"></h4><div class=\"tier\" id=\"cTier\"></div><p>Placeholder line about this note, to be written.</p></div>\n\n<div id=\"popShade\"></div>\n<button type=\"button\" class=\"tchev\" id=\"tPrev\" aria-label=\"Previous scent\"><svg viewBox=\"0 0 12 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M10 1 L2 11 L10 21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" vector-effect=\"non-scaling-stroke\"/></svg></button><button type=\"button\" class=\"tchev\" id=\"tNext\" aria-label=\"Next scent\"><svg viewBox=\"0 0 12 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M2 1 L10 11 L2 21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" vector-effect=\"non-scaling-stroke\"/></svg></button>\n<div id=\"veil\" role=\"dialog\" aria-label=\"Scent notes\"><button type=\"button\" id=\"popX\" aria-label=\"Close\">&times;</button>\n  <div class=\"pin\"><div class=\"pleft\"><div class=\"num\" id=\"pNum\"></div><div class=\"ptitle\"><button type=\"button\" class=\"pchev\" id=\"pPrev\" aria-label=\"Previous scent\"><svg viewBox=\"0 0 12 22\" aria-hidden=\"true\"><path d=\"M10 1 L2 11 L10 21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/></svg></button><h2 class=\"name\" id=\"pName\"></h2><button type=\"button\" class=\"pchev\" id=\"pNext\" aria-label=\"Next scent\"><svg viewBox=\"0 0 12 22\" aria-hidden=\"true\"><path d=\"M2 1 L10 11 L2 21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/></svg></button></div><p class=\"desc\" id=\"pDesc\"></p>\n    <a class=\"order\" href=\"{ROOT}find-your-scent/\">Find your scent</a></div></div></div>\n<div id=\"noteRow\" aria-label=\"Notes\"></div>\n<canvas id=\"btop\" aria-hidden=\"true\"></canvas>\n<svg id=\"bloom\" aria-hidden=\"true\"><defs><!-- the label band (label H, locked), in label millimetres, drawn in currentColor -->\n<g id=\"enzBand\"><g transform=\"matrix(0,0.02671,0.02671,0,4.02187,2.35892)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"9.360\" stroke-linejoin=\"miter\" stroke-miterlimit=\"12\"><path d=\"M337.88,1045.33L410.00,1000.00L345.00,955.00L415.00,910.00L349.50,865.00L414.62,829.00L339.88,791.50L414.62,753.50L336.60,718.00L405.07,615.52M447.62,858.89L447.62,664.16M415.17,299.50L415.17,355.17M405.07,586.98L336.61,484.50L414.62,446.00L339.50,409.00L415.18,372.33L415.18,347.50M558.67,137.50L558.67,280.17L514.10,210.18L480.45,157.33L480.45,252.67L480.45,292.00M480.45,252.67L514.10,210.18M447.97,302.59L447.97,162.84M480.84,347.50L480.84,372.50L556.12,409.00L480.50,446.00L558.92,484.50L490.94,586.99M558.12,1045.33L486.00,1000.00L551.00,955.00L481.00,910.00L546.00,864.62L480.88,829.00L555.62,791.50L480.83,753.33L559.40,718.00L490.93,615.52M480.33,298.50L480.33,355.67M447.61,535.56L447.61,345.26M448.32,901.70L448.32,1023.24M337.33,137.50L337.33,280.17L381.90,210.18L415.55,157.33L415.55,252.67L415.55,292.00M415.55,252.67L381.90,210.18M415.20,305.50L415.20,271.50M480.30,305.50L480.30,271.50M336.60,559.22L336.60,643.28L375.60,601.25L336.60,559.22L336.60,559.22ZM559.40,559.22L559.40,643.28L520.40,601.25L559.40,559.22L559.40,559.22ZM415.17,299.50L415.17,355.17L415.18,372.33M415.17,299.50L415.17,355.17L415.18,347.50M415.17,355.17L415.17,299.50L415.20,305.50M415.17,355.17L415.17,299.50L415.20,271.50M415.18,372.33L415.18,347.50L415.17,299.50M415.18,372.33L415.18,347.50L415.17,355.17M480.45,252.67L480.45,292.00L480.30,305.50M480.45,252.67L480.45,292.00L480.30,271.50M480.45,252.67L514.10,210.18L558.67,280.17M480.45,252.67L514.10,210.18L480.45,157.33M514.10,210.18L480.45,252.67L480.45,157.33M514.10,210.18L480.45,252.67L480.45,292.00M480.84,372.50L480.84,347.50L480.33,298.50M480.84,372.50L480.84,347.50L480.33,355.67M480.33,298.50L480.33,355.67L480.84,347.50M480.33,298.50L480.33,355.67L480.84,372.50M480.33,355.67L480.33,298.50L480.30,305.50M480.33,355.67L480.33,298.50L480.30,271.50M415.55,252.67L415.55,292.00L415.20,305.50M415.55,252.67L415.55,292.00L415.20,271.50M415.55,252.67L381.90,210.18L337.33,280.17M415.55,252.67L381.90,210.18L415.55,157.33M381.90,210.18L415.55,252.67L415.55,157.33M381.90,210.18L415.55,252.67L415.55,292.00M415.20,305.50L415.20,271.50L415.55,252.67M415.20,305.50L415.20,271.50L415.55,292.00M415.20,271.50L415.20,305.50L415.17,299.50M415.20,271.50L415.20,305.50L415.17,355.17M480.30,305.50L480.30,271.50L480.45,252.67M480.30,305.50L480.30,271.50L480.45,292.00M480.30,271.50L480.30,305.50L480.33,298.50M480.30,271.50L480.30,305.50L480.33,355.67\"/><circle cx=\"447.89\" cy=\"141.45\" r=\"21.39\"/><circle cx=\"447.89\" cy=\"323.93\" r=\"21.33\"/><circle cx=\"447.88\" cy=\"556.88\" r=\"21.32\"/><circle cx=\"447.85\" cy=\"599.92\" r=\"21.27\"/><circle cx=\"447.91\" cy=\"642.82\" r=\"21.34\"/><circle cx=\"447.91\" cy=\"880.30\" r=\"21.41\"/><circle cx=\"447.89\" cy=\"1044.73\" r=\"21.49\"/></g></g></defs>\n  <g id=\"bTop\"><use href=\"#enzBand\"/></g><g id=\"bBot\"><use href=\"#enzBand\"/></g>\n  <g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"square\"><line id=\"ln0\"/><line id=\"ln1\"/><line id=\"ln2\"/><line id=\"ln3\"/><line id=\"ln4\"/><line id=\"ln5\"/><line id=\"ln6\"/><line id=\"ln7\"/>\n  <circle id=\"rg0\"/><circle id=\"rg1\"/><circle id=\"rg2\"/><circle id=\"rg3\"/></g></svg>\n\n<nav id=\"pill\" class=\"idle\" aria-label=\"Blends\"><p class=\"cur\" id=\"pillCur\">Pick a<br> scent</p></nav>";
/* ENZIWA scenes (moved out of index.html on 12 Dec 2026). The page markup is added here, then the engine below runs as before.
   Pages say what they are on <body>: data-page="home" (hero only, no wheel), "collection" (opens on the first scent) or "scent"
   with data-scent="<slug>" (opens on that scent). Every file path is built from ENZ.ROOT (assets/site.js), so the pages work at
   any depth and keep working after the address changes to another scent. */
var ENZ=window.ENZ, ROOT=ENZ.ROOT, PAGE=document.body.getAttribute("data-page")||"home";
var SLUGS=["tamu-orchard","velvet-zawadi","ruby-oba","oud-panga","omeya-dew","timbila-truffle-royale","sabo-silk"];   // same order as BL below
var START_J=PAGE==="scent"?SLUGS.indexOf(document.body.getAttribute("data-scent")):PAGE==="collection"?0:-1;
if(PAGE==="scent" && START_J<0) START_J=0;
var SCENT=PAGE==="scent";
/* (19 Dec 2026) Apple WebKit (Safari, and every browser on iPhone and iPad) cannot draw the alpha of the VP9 couple clip and shows
   a grey box, so there the clip is never fetched and the couple stay as the still picture (couple-still.webp, set in scenes.css) */
var UA=navigator.userAgent, APPLE_WEBKIT=/AppleWebKit\//.test(UA) && !/Chrome\/|Chromium\/|Edg\/|OPR\/|Android/.test(UA);
var COUPLE_CLIP=PAGE==="home" && !APPLE_WEBKIT;
function A(u){ return (typeof u==="string" && u.slice(0,4)==="img/") ? ROOT+u : u; }
document.body.insertAdjacentHTML("afterbegin", MARKUP.split("{ROOT}").join(ROOT).split("{VID}").join(COUPLE_CLIP?'src="'+ROOT+'img/couple-breath.webm?v=small1"':""));
if(COUPLE_CLIP){ /* load the couple clip whole, so the breath can show any frame at once on any server */
  (function(){ var v=document.getElementById("coupleVid"); fetch(v.getAttribute("src")).then(function(r){return r.blob()}).then(function(b){ v.src=URL.createObjectURL(b);
    v.addEventListener("seeked",function(){ document.getElementById("heroCouple").classList.add("vok"); },{once:true}); }).catch(function(){}); })(); }
/* (12 Dec) the address follows the scent on screen: /scents/<slug>/, so it can be shared, and Back steps through the scents seen */
var ADDR_READY=false, ADDR_POP=false;
function scentTitle(i){ return BL_NAMES[i]+", No. "+BL_NUMS[i]+" | ENZIWA"; }
var BL_NAMES=["Tamu Orchard","Velvet Zawadi","Ruby Oba","Oud Panga","Omeya Dew","Timbila Truffle Royale","Sabo Silk"], BL_NUMS=[2,3,13,31,34,36,37];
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
var CTA=ENZ.CTA;   /* (12 Dec) the one CTA setting now lives in assets/site.js */
(function(){
// Data from the public blend key (BLENDS, FULL for blend 31's fourth base note, DESC)
// sc: placeholder scene colours (top, bottom), picked from different parts of the colour wheel
var BL = [
  {n:2,name:"Tamu Orchard",top:["Crisp apple","Coconut","Heliotrope"],heart:["Palo santo","Madagascar vanilla","Apple blossom"],base:["White musk","Tonka","Sandalwood"],
   desc:"Tamu means sweet in Swahili. Wear it, and every room you walk into gets a little sweeter because of your presence. You are the one people are glad to see. The warm hello, the easy laugh, the hand they want to hold. Vanilla with a splash of creamy coconut melts over your skin, with a hint of crisp apple, fresh from a sunlit branch. It is why everyone you meet today takes a little of it with them, and remembers how sweet you were all day.",
   col:["#b9cf6a","#e8d7a8","#d9c7a0"], sc:["#ece4b4","#a9b86a","#4f6a32"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette (TJ, 3 Dec): cream words for Home, About and the chosen tag, apple red for the lit number, deep orchard green glass
   nav:{alt:"#F4E9C8", hi:"#D2423C", tag:"rgba(16,52,30,.92)", edge:"rgba(244,233,200,.85)", glass:"rgba(12,42,24,.42)",
        navsh:"0 1px 3px rgba(0,0,0,.85),0 0 14px rgba(6,24,12,.9)"},
   // the garden is dense green and coral, so frosted glass would not read: solid cream letters over a soft dark green shade at the top, as on Oud Panga
   nameStyle:{fill:["#FFF7E0","#F4E9C8","#E2D2A4"], op:0.95, glow:"rgba(10,30,16,.55)", blur:18, shade:0.40, shadeTo:0.42, shadeRGB:"12,40,22"},
   // scene (TJ, 3 Dec): a couple in cream walk down a misty orchard garden path, she with a basket of apples, he with a small dog.
   // Desktop: the whole picture is the sky (people included) and a cut out of the couple is the front layer, so the name passes behind
   // both heads. Because the sky still holds the people, the front layer moves exactly with the sky (fgd the same as the sky's depth),
   // or a doubled outline would show. Phone: the tall picture, the garden extended upward by Gemini (free) above the same couple.
   // headW (TJ, 3 Dec, lighter after seeing it at 1280 x 800): his hat crown and her curls only touch the foot of the letters, as on Ruby Oba,
   // so every letter reads, the last D included. No zoom needed for that (zoomW 1.12 was tried first and covered half the letters). keepR: the man and dog end at 0.859.
   // Sources and work files: Downloads tamu-orchard-scene (scene-final-mist.png, scene-tall-extend.png). head: the man's hat top in the tall picture.
   layers:{wide:{w:3840,h:2143,headW:0.329,keepR:0.875,sky:"img/tamu-orchard-sky.webp?v=orchard2",fg:"img/tamu-orchard-fg.webp?v=orchard2",fgd:0.15},
           tall:{w:1440,h:2560,head:0.400,sky:"img/tamu-orchard-sky-tall.webp?v=orchard2",fg:"img/empty-fg.webp"}}},
  {n:3,name:"Velvet Zawadi",top:["Strawberry","Whiskey","Cocoa"],heart:["Milk chocolate","Fresh cream","Caramel"],base:["Vanilla","Tonka","Musk"],
   desc:"Zawadi is Swahili for gift, and this one is for you. You are the one who gets spoiled, and never has to ask. The best table. The slow evening. The look from across the room that says you are worth every bit of it. A ripe strawberry dipped in melted chocolate, caramel and honey. But what is all that sweetness without a daring sip of whiskey? You are the treat, and that is why somebody always wants a little more.",
   col:["#e0606e","#7a4a32","#b87a3a"], sc:["#e58a95","#8a3a3f","#3a1a17"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette (5 Dec): a pale cream velvet wall, so like Omeya Dew a light page: chocolate brown words, strawberry red lit number
   nav:{alt:"#5A3222", pop:"#5A3222", hi:"#C41E2A", light:true},
   nameStyle:{kind:"press", inner:true, tint:"90,50,34", op:0.85, d:0},   // (TJ, 5 Dec) the name in see-through chocolate brown; strawberry red was tried and dropped
   // scene (TJ, 5 Dec): cream velvet wall with the ENZIWA pattern pressed in, she in strawberry red velvet, he in chocolate velvet feeding her
   // a chocolate dipped strawberry; desktop: couple on the left, bottle in the middle, chocolate fountain and a bowl of strawberries on a plinth
   // on the right. Phone: the couple only, the real zigzag motif centred above. Nothing cut out, so the front layer is the empty placeholder.
   // headW: her hat top in the wide picture. head: her hat top in the tall picture. Sources: lab/scene-options velvet-zawadi-scene-wide-master.jpg and -tall.jpg
   layers:{wide:{w:3455,h:1846,headW:0.232,sky:"img/velvet-zawadi-sky.webp?v=velvet3",fg:"img/empty-fg.webp"},
           tall:{w:1880,h:3368,head:0.451,zoom:1.0,midX:0.53,sky:"img/velvet-zawadi-sky-tall.webp?v=velvet3",fg:"img/empty-fg.webp"}}},
  {n:13,name:"Ruby Oba",top:["Black cherry","Bitter almond","Strawberry"],heart:["Milk chocolate","Cherry liqueur","Rose"],base:["Vanilla","Tonka","Cinnamon"],
   desc:"Oba means king in Yoruba, the one the whole room stands up for. Today, that is you. Every day is a red carpet day and doors are always opened for you. Everyone wants to know your name, and who you came with. Dark black cherry and cherry liqueur, poured slowly over chocolate, with a single red rose. It is why heads turn as you pass, and why they are still talking about you long after you have gone.",
   col:["#b0243c","#9a3050","#8a5a3a"], sc:["#c2425a","#7a1530","#2e0612"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette (TJ, 21 Nov): teal, the opposite of cherry red on the colour wheel, for Home, About and the chosen tag;
   // warm gold (coral beads, brass lamp) for the lit number; deep cherry glass behind the tag and buttons
   nav:{alt:"#4FC3B8", cur:"#4FC3B8", hi:"#E8B84A", tag:"rgba(64,8,20,.92)", edge:"rgba(79,195,184,.8)", glass:"rgba(50,6,16,.42)",
        navsh:"0 1px 3px rgba(0,0,0,.85),0 0 14px rgba(20,2,8,.9)"},
      nameStyle:{kind:"press", inner:true, tint:"79,195,184", op:1, d:0},   // Ruby Oba (TJ, 29 Nov: the teal of Home and About, then fully solid at his ask; 27 Nov): one flat see-through black, lighter again at TJ's ask (was 0.75, then 0.45), solid letters, no shadow, glow, edge or gradient
      nameStyleTall:{kind:"press", inner:true, tint:"79,195,184", op:1, d:0},   // phones (TJ, 27 Nov): the same flat see-through black as desktop, over a warm haze of event lights painted into the top of the phone picture
   // scene (TJ, 26 Nov): red carpet staircase, she on the left, he on the right, three photographers along the bottom edge.
   // Desktop only: the whole picture is the sky and a cut out of the two standing people is the front layer, so the name sits behind their heads.
   // The picture is the original widened by mirrored curtain on both sides and a darkened extension on top, so the people sit smaller with more room above. The picture is the empty staircase plate with the two people cut out and set back in, moved sideways so their heads cross solid strokes of the name, with a soft light haze on the drape behind it. Sources: Downloads ruby-oba-red-carpet-scene.jpg (Gemini, free). The phone picture (27 Nov) is built from the empty tall staircase plate (Gemini, free) with the same two cut out people scaled to 0.80 (her) and 0.76 (him), her in front on the floor, him behind her right shoulder with his raised foot on the first step, contact shadows painted in, the top extended with darkened drape and a warm blurred light haze behind the name. Work files: Downloads ruby-oba-red-carpet.
   layers:{wide:{w:4140,h:2343,headW:0.36,sky:"img/ruby-oba-sky.webp?v=carpet4",fg:"img/ruby-oba-fg.webp?v=carpet4",fgd:0.15},
           tall:{w:1800,h:3400,head:0.412,sky:"img/ruby-oba-sky-tall.webp?v=carpet5",fg:"img/empty-fg.webp"}}},
  {n:31,name:"Oud Panga",top:["Strawberry","Candied pear","Marshmallow"],heart:["Caramel","Jasmine","Labdanum"],base:["Oud","Sandalwood","Vanilla"],
   desc:"Panga is the word for machete across East Africa. One clean swing, and the path is yours. You do not follow the road. You make your own, and people follow you. Some people enter a room. You arrive, calm and free, like someone with nothing to prove. Soft marshmallow and vanilla over golden oud, rich as a forest after rain. It is why the room makes way for you, and why you are the one they will not forget.",
   col:["#d98a7a","#c0745c","#8a5640"], sc:["#d9894a","#a8452a","#5c1f14"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette from the couple (TJ, 21 Nov): gold words, emerald tag with a gold edge, dark green glass buttons,
   // strawberry red (the opposite of green, and a strawberry note) while Explore this scent is open
   nav:{alt:"#E2BC64", hi:"#C8323C", tag:"rgba(10,52,34,.92)", edge:"rgba(226,188,100,.85)", glass:"rgba(8,40,26,.42)",
        navsh:"0 1px 3px rgba(0,0,0,.85),0 0 14px rgba(4,20,10,.9)"},
   // the name in antique gold over a dark green shade across the top of the picture, instead of frosted glass
   nameStyle:{fill:["#F3DC9A","#D9AE52","#9C7225"], op:0.92, glow:"rgba(0,0,0,.55)", blur:18, shade:0.55, shadeTo:0.42, shadeRGB:"6,28,16"},
   // test scene (21 Nov): Congo rainforest couple. Whole photo as one layer for now; the people are not cut out yet, so the
   // front layer is an empty placeholder (their heads sit well below the name). Sources: scene/oud-panga-scene*.jpg
   // keepR (TJ, 21 Nov): the man's right edge sits at 94 percent of the wide picture; the picture slides left so he is never cut off
   layers:{wide:{w:2048,h:1143,keepR:0.955,sky:"img/oud-panga-sky.webp?v=scarf4",fg:"img/empty-fg.webp"},
           tall:{w:1080,h:2160,head:0.44,sky:"img/oud-panga-sky-tall.webp?v=scarf4",fg:"img/empty-fg.webp"}}},   // head: the man's head top, 44 percent down
  {n:34,name:"Omeya Dew",top:["Blackcurrant","Neroli","African marigold"],heart:["Violet","Jasmine","Cyclamen"],base:["Vetiver","Cedar","Musk"],
   desc:"Omeya means water in Oshiwambo, a language of Namibia. It is the comforting smell of a fresh morning, dew on the grass before the world wakes up. You know this smell. It is your grandmother's village, and the land your people have always called home. You walk it like a lion at ease, calm, free and in no hurry, with the whole day wide open. Juicy blackcurrant and neroli blossom, bright as first light, over clean cedar. No wonder you arrive fresh and glowing, and someone always has to ask what you are wearing.",
   col:["#e3b54a","#8fa35a","#5f6b45"], sc:["#f1d58a","#c9a14a","#6b5a2a"], hover:true,
   bot:"o",   // its own bottle frames, lit by this scene (img/ob*), shown while this scene is behind the bottle
   // pattern button, as a share of the scene image: wide, on the horizon above the lion's back; tall, on the grass between the tree and the lion
   nav:{alt:"#A5452A", pop:"#A5452A", hi:"#E9A23B", light:true},   // page palette (TJ, 16 Dec): sunrise clay, the red earth of the village; the violet of 21 Nov was dropped; marigold gold for the lit number. light (TJ, 3 Dec): a pale photo, so the phone number column turns clay too
   nameStyle:{kind:"press", inner:true, tint:"165,69,42", op:0.8, d:0},   // (TJ, 3 Dec) the white glass name vanished into the pale sky: a soft see-through colour instead, clay since 16 Dec
   seal:{wide:[0.156,0.335], tall:[0.25,0.532]},   // tall: where TJ sketched it, on the grass just below the horizon (15 Nov)
   // order of the note pictures in the pop-up, tall and low alternating (the note data above keeps its own order)
   row:{top:["Blackcurrant","Neroli","African marigold"], heart:["Violet","Jasmine","Cyclamen"], base:["Vetiver","Cedar","Musk"]},
   // three layer scene: sky with the people and tree taken out, then the glass name, then people, lion, tree and land in front
   layers:{wide:{w:2752,h:1536,sky:"img/omeya-dew-sky.webp?v=opt1",fg:"img/omeya-dew-fg.webp?v=opt1"},
           tall:{w:1536,h:2752,sky:"img/omeya-dew-sky-tall.webp?v=opt1",fg:"img/omeya-dew-fg-tall.webp?v=opt1"}}},
  {n:36,name:"Timbila Truffle Royale",top:["Rum","Bitter orange","Cardamom"],heart:["Dried fruits","White tobacco","Saffron"],base:["Tonka","Vanilla","Myrrh"],
   desc:"Timbila is the wooden music of Mozambique, deep, rich and grand. And when you walk in, they play it for you. You are the special occasion. The best seat is already yours, your glass is never empty, and you never ask the price. Opulent, deep and spicy. Golden rum, saffron and cardamom over warm resin and smooth tobacco leaf. It is why you never need to raise your voice, and why someone crosses the whole room just to ask your name.",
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
   // scene (TJ, 4 Dec): a black and gold carved room, he lights a cigar in a leather chair, she pours from a bottle into a glass tower.
   // Nothing cut out yet, so the front layer is the empty placeholder on both shapes and the name sits over the wall above their heads.
   // headW: her hair top (she is the taller); with the one line name it lands at 30 percent of the screen height, well under the letters.
   // head (phones): her hair top, 14px under the bottle's base as on the other pages. midX: the middle of the two people in the tall picture.
   // Sources: lab/scene-options timbila-royale-black-gold-room-wide.jpg and -tall.jpg
   // zoomW and headGap (TJ, 4 Dec: her head "much closer" to the name): the picture enlarged so her hair top can sit headGap px under the foot of the letters on every computer screen
   layers:{wide:{w:3584,h:2016,headW:0.30,zoomW:1.15,headGap:16,sky:"img/timbila-royale-sky.webp?v=royale2",fg:"img/empty-fg.webp"},
           tall:{w:2178,h:4852,head:0.452,zoom:0.94,midX:0.4875,sky:"img/timbila-royale-sky-tall.webp?v=royale3",fg:"img/empty-fg.webp"}}},
   // phone (4 Dec): the tall picture has plain darkness added above (450px) and a dark floor below (530px), so it is fitted by the
   // screen width; zoom 0.94 trims the spare edge so his shoe (0.009) and her fingertips (0.966) both stay on screen; midX centres that span
  {n:37,name:"Sabo Silk",top:["Blueberry","Grapefruit","Bergamot"],heart:["Magnolia","Ginger","Jasmine"],base:["Musk","Cedar","Amber"],
   desc:"Sabo means new in Hausa, and with you, every day feels brand new. You are on top of the world, and the whole city is yours. You are with the one everybody else was hoping for. Nothing is out of reach, and the best part of the day is still ahead. Fresh and fruity, with bright blueberry and a hint of spice. It is light enough to wear every day. That is why they look at you, and forget the view.",
   col:["#5a6ad0","#e0c0d0","#c0a888"], sc:["#a9b8e8","#5a6ab0","#1e2a5e"], seal:{wide:[0.5,0.76], tall:[0.5,0.6]},
   // page palette: warm dusk amber words (opposite the page's blue), deep navy glass, periwinkle for the lit number
   nav:{alt:"#F0B77A", hi:"#A9B4F5", tag:"rgba(14,20,52,.92)", edge:"rgba(240,183,122,.85)", glass:"rgba(12,18,48,.42)",
        navsh:"0 1px 3px rgba(0,0,0,.85),0 0 14px rgba(6,10,30,.9)"},
   // the name is sheer like her silk and a clean crisp see-through line on the dusk sky (TJ, 22 Nov: no emboss outside the line, keep the transparency)
   nameStyle:{kind:"press", inner:true, tint:"226,231,255", op:0.50, d:0},   // one flat colour, see-through, no shadow or edge (TJ, 22 Nov)
   // scene (TJ, 22 Nov): infinity pool edge above an African city at dusk, no building. Desktop: she on the left, he on the
   // right, her sheer silk streaming across the centre to him. Phone: both on the right, the silk lifting up and to the left.
   // Sources: Downloads sabo-silk-scene-desktop.jpg and sabo-silk-scene-phone.jpg (Gemini, free). The tall picture has 225px of
   // sky added on top; head: the man's head top (TJ, 22 Nov: his head under the bottle, not his hand; zoom back to 1.0 later the same day so their feet and the pool show on most phones). headW: the man's head top in the wide picture.
   layers:{wide:{w:3615,h:2067,headW:0.9,sky:"img/sabo-silk-sky.webp?v=wide3",fg:"img/sabo-silk-fg.webp?v=cut2",fgd:0.15},
           tall:{w:2144,h:3072,head:0.421,zoom:1.0,midX:0.541,sky:"img/sabo-silk-sky-tall.webp?v=centre2",fg:"img/empty-fg.webp"}}},
];
var TIERS=["top","heart","base"], TL={top:"Top",heart:"Heart",base:"Base"};
var CREAM="#F2EACF";
var HFZ=false;   // (TJ, 4 Dec) Home held still: the couple freeze from the tap on a number until Home is hidden
var HERO=0; BL.forEach(function(b,j){ if(b.name==="Omeya Dew") HERO=j; });   // the photo scene the hero is sized from (Omeya Dew)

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
var SQ={w:854, h:480, cx:427, base:436, capTop:50, capRest:178, nozY:220, spin:30, lift:27, down:21, out:30, mist:150, mask:75};
var CLIPK=BL.map(function(){return "k8"});   // which black clip each blend uses (one test clip for now)
// scene layer images, loaded per shape of screen (wide or tall) when first needed
var LAY=BL.map(function(){return {}});
/* (19 Dec 2026) a scene with no front layer uses empty-fg.webp (32 x 32, fully clear). The page waited a whole round trip for it after
   a Collection tap (the tap had already fetched the sky), so the flat placeholder showed first. The same 34 bytes are inlined here. */
var EMPTY_FG="img/empty-fg.webp", EMPTY_FG_DATA="data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvH8AHEAcQERGIiP4HAA==";
function layerImgs(j,shape,prio){
  var b=BL[j]; if(!b.layers) return null;
  if(!LAY[j][shape]){ var s=b.layers[shape], o={sky:new Image(),fg:new Image()};
    ["sky","fg"].forEach(function(k){ o[k].fetchPriority=prio||"high"; o[k].onload=function(){ if(W>1){buildScene(j); key="";} }; o[k].src=s[k]===EMPTY_FG?EMPTY_FG_DATA:A(s[k]); });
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
    it.im.src=A(it.url)+(it.tries?(it.url.indexOf("?")>=0?"&":"?")+"r="+it.tries:""); }
function pump(){ while(LACT<3 && LQ.length) qstart(LQ.shift()); }
function sheetSeq(file,n,cols,cw,ch,c,prio){ var im=new Image(); im.decoding="async"; qload(im,"img/"+file+"?v=2",prio==null?3:prio); var a=[];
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
  var nb=0; BL.forEach(function(b,j){ var ps=PS[j], wd=wordOf(j); if(ps&&wd) nb=Math.max(nb,nameY(sceneY0(ps),ps.h,ps)+nameW(ps)*wd.h/wd.w); });
  var x=W/2-w/2; if(x<colR || x+w>botL) x=(colR+botL)/2-w/2;
  /* (TJ, 27 Nov) one level line: the wheel's middle spot, the middle of the box and the middle of the bottle */
  var base=L.y+SQ.base*L.s, bh=(SQ.base-SQ.capRest)*L.s, cy=base-bh/2, P=bh/5, y=cy-TAGH/2, pn=$("pill");
  var wy=(SK.cur<0&&HFY)?HFY+H*0.06:cy;
  if(SK.cur<0&&HFY&&$("heroCity")) wy=Math.max(wy,$("heroCity").getBoundingClientRect().bottom+14+24+16+(3*P-4)/2);   // the prompt never crowds KAMPALA on a short phone   // (TJ, 29 Nov) on Home the wheel drops clear of the logo, level with the gold sprayer opposite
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
  fx.width=Math.round(W*dpr); fx.height=Math.round(H*dpr); fxm.width=fx.width; fxm.height=fx.height;
  [M,SS].forEach(function(c){c.width=W;c.height=H});
  FZ.width=fx.width; FZ.height=fx.height; ZF.width=ZM.width=fx.width; ZF.height=ZM.height=fx.height;
  var mob=W/H<0.9, base=H*(mob?0.43:0.60), capT=H*(mob?0.03:0.04);   // upright screens (phones and portrait tablets) get the smaller bottle (TJ, 21 Nov)
  var s=(base-capT)/(SQ.base-SQ.capTop);
  L={s:s, x:W/2-SQ.cx*s, y:base-SQ.base*s, lift:0};
  fitBottle();
  BL.forEach(function(b,j){buildScene(j)});
  key=""; placeTag();
}

// placeholder scenes: rich gradient, soft glow behind the bottle, the two grey silhouettes
var MAN=["M22 66 Q60 54 98 66 L104 170 Q96 176 90 170 L86 110 L84 176 L34 176 L34 110 L30 170 Q24 176 16 170 Z","M36 174 L58 174 L56 296 L40 296 Z","M62 174 L84 174 L80 296 L64 296 Z"];
var WOMAN=["M60 10 Q86 12 84 46 Q82 70 88 82 Q60 74 32 82 Q38 70 36 46 Q34 12 60 10 Z","M34 66 Q60 58 86 66 L94 150 Q88 156 82 150 L78 104 L106 232 L14 232 L42 104 L38 150 Q32 156 26 150 Z","M44 230 L56 230 L54 296 L44 296 Z","M64 230 L76 230 L76 296 L66 296 Z"];
// blend names in capitals, set in TJ's Enziwa font and turned into outlines (fontTools, 60 units extra tracking), so no font file loads
var WORDS={
  "OMEYA DEW":{w:5525,h:717,d:"M127.0 40.0Q85.0 40.0 56.5 68.5Q28.0 97.0 28.0 139.0V586.0Q28.0 628.0 56.5 656.5Q85.0 685.0 127.0 685.0H294.0Q336.0 685.0 364.5 656.5Q393.0 628.0 393.0 586.0V139.0Q393.0 97.0 364.5 68.5Q336.0 40.0 294.0 40.0H127.0ZM294.0 12.0Q320.0 12.0 343.0 22.0Q366.0 32.0 383.5 49.5Q401.0 67.0 411.0 90.0Q421.0 113.0 421.0 139.0V586.0Q421.0 612.0 411.0 635.0Q401.0 658.0 383.5 675.0Q366.0 692.0 343.0 702.0Q320.0 712.0 294.0 712.0H127.0Q101.0 712.0 77.5 702.0Q54.0 692.0 37.0 675.0Q20.0 658.0 10.0 635.0Q0.0 612.0 0.0 586.0V139.0Q0.0 113.0 10.0 90.0Q20.0 67.0 37.0 49.5Q54.0 32.0 77.5 22.0Q101.0 12.0 127.0 12.0ZM870.0 684.0H1054.0L962.0 454.0ZM556.0 712.0 826.0 1.0 963.0 369.0 1100.0 1.0 1370.0 712.0H1340.0L1099.0 98.0L979.0 411.0L1095.0 712.0H830.0L946.0 412.0L825.0 97.0L584.0 712.0ZM1536.0 293.0V387.0H1795.0V293.0ZM1850.0 12.0V41.0L1536.0 40.0V265.0H1823.0V415.0H1536.0V684.0L1851.0 685.0V712.0H1508.0V415.0V265.0V12.0H1509.0V11.0ZM2099.0 283.0H2297.0L2325.0 219.0H2071.0ZM1981.0 12.0 2059.0 191.0H2337.0L2415.0 12.0H2443.0L2325.0 311.0H2212.0V712.0H2184.0V311.0H2071.0L1953.0 12.0ZM2683.0 371.0H2898.0L2870.0 299.0H2712.0ZM2723.0 271.0H2859.0L2791.0 97.0ZM3061.0 712.0H3031.0L2909.0 399.0H2673.0L2551.0 712.0H2522.0L2792.0 0.0ZM3641.0 240.0Q3617.0 240.0 3595.5 249.0Q3574.0 258.0 3558.0 274.0Q3542.0 290.0 3533.0 311.5Q3524.0 333.0 3524.0 357.0Q3524.0 381.0 3533.0 402.5Q3542.0 424.0 3558.0 440.0Q3574.0 456.0 3595.5 465.0Q3617.0 474.0 3641.0 474.0H3653.0Q3657.0 474.0 3665.0 472.0Q3691.0 467.0 3711.5 451.5Q3732.0 436.0 3744.0 413.0Q3758.0 387.0 3758.0 357.0Q3758.0 340.0 3753.0 322.0Q3744.0 295.0 3724.0 275.0Q3699.0 251.0 3665.0 243.0Q3657.0 241.0 3653.0 241.0H3641.0ZM3655.0 214.0Q3681.0 217.0 3703.5 228.0Q3726.0 239.0 3743.5 256.5Q3761.0 274.0 3772.0 296.5Q3783.0 319.0 3786.0 345.0V360.0V375.0Q3783.0 401.0 3772.0 423.5Q3761.0 446.0 3743.5 463.5Q3726.0 481.0 3703.5 492.0Q3681.0 503.0 3655.0 506.0V685.0H3924.0Q3950.0 685.0 3972.5 675.0Q3995.0 665.0 4012.0 648.0Q4029.0 631.0 4039.0 608.5Q4049.0 586.0 4049.0 560.0V165.0Q4049.0 139.0 4039.0 116.5Q4029.0 94.0 4012.0 77.0Q3995.0 60.0 3972.5 50.0Q3950.0 40.0 3924.0 40.0H3655.0ZM3924.0 12.0Q3955.0 12.0 3983.0 24.0Q4011.0 36.0 4031.5 56.5Q4052.0 77.0 4064.0 105.0Q4076.0 133.0 4076.0 164.0V559.0Q4076.0 591.0 4064.0 618.5Q4052.0 646.0 4031.0 667.0Q4010.0 688.0 3982.0 700.0Q3954.0 712.0 3923.0 712.0H3626.0V506.0Q3599.0 503.0 3575.0 491.0Q3551.0 479.0 3533.5 459.5Q3516.0 440.0 3506.0 415.0Q3496.0 390.0 3496.0 362.0Q3496.0 334.0 3506.0 309.0Q3516.0 284.0 3533.5 264.5Q3551.0 245.0 3575.0 233.0Q3599.0 221.0 3626.0 218.0V12.0ZM4294.0 293.0V387.0H4553.0V293.0ZM4608.0 12.0V41.0L4294.0 40.0V265.0H4581.0V415.0H4294.0V684.0L4609.0 685.0V712.0H4266.0V415.0V265.0V12.0H4267.0V11.0ZM5025.0 42.0 5117.0 272.0 5209.0 42.0ZM4739.0 13.0 4980.0 622.0 5101.0 313.0 4985.0 13.0H5250.0L5134.0 314.0L5254.0 621.0L5495.0 12.0H5525.0L5255.0 717.0L5118.0 356.0L4981.0 717.0L4711.0 12.0Z"},
  "OUD PANGA":{w:5163,h:717,d:"M127.0 40.0Q85.0 40.0 56.5 68.5Q28.0 97.0 28.0 139.0V586.0Q28.0 628.0 56.5 656.5Q85.0 685.0 127.0 685.0H294.0Q336.0 685.0 364.5 656.5Q393.0 628.0 393.0 586.0V139.0Q393.0 97.0 364.5 68.5Q336.0 40.0 294.0 40.0H127.0ZM294.0 12.0Q320.0 12.0 343.0 22.0Q366.0 32.0 383.5 49.5Q401.0 67.0 411.0 90.0Q421.0 113.0 421.0 139.0V586.0Q421.0 612.0 411.0 635.0Q401.0 658.0 383.5 675.0Q366.0 692.0 343.0 702.0Q320.0 712.0 294.0 712.0H127.0Q101.0 712.0 77.5 702.0Q54.0 692.0 37.0 675.0Q20.0 658.0 10.0 635.0Q0.0 612.0 0.0 586.0V139.0Q0.0 113.0 10.0 90.0Q20.0 67.0 37.0 49.5Q54.0 32.0 77.5 22.0Q101.0 12.0 127.0 12.0ZM641.0 600.0Q646.0 636.0 673.5 660.5Q701.0 685.0 739.0 685.0H906.0Q944.0 685.0 971.5 660.5Q999.0 636.0 1004.0 600.0ZM641.0 12.0V572.0H1005.0V12.0H1033.0V586.0Q1033.0 612.0 1023.0 635.0Q1013.0 658.0 995.5 675.0Q978.0 692.0 955.0 702.0Q932.0 712.0 906.0 712.0H739.0Q713.0 712.0 689.5 702.0Q666.0 692.0 649.0 675.0Q632.0 658.0 622.0 635.0Q612.0 612.0 612.0 586.0V12.0ZM1329.0 240.0Q1305.0 240.0 1283.5 249.0Q1262.0 258.0 1246.0 274.0Q1230.0 290.0 1221.0 311.5Q1212.0 333.0 1212.0 357.0Q1212.0 381.0 1221.0 402.5Q1230.0 424.0 1246.0 440.0Q1262.0 456.0 1283.5 465.0Q1305.0 474.0 1329.0 474.0H1341.0Q1345.0 474.0 1353.0 472.0Q1379.0 467.0 1399.5 451.5Q1420.0 436.0 1432.0 413.0Q1446.0 387.0 1446.0 357.0Q1446.0 340.0 1441.0 322.0Q1432.0 295.0 1412.0 275.0Q1387.0 251.0 1353.0 243.0Q1345.0 241.0 1341.0 241.0H1329.0ZM1343.0 214.0Q1369.0 217.0 1391.5 228.0Q1414.0 239.0 1431.5 256.5Q1449.0 274.0 1460.0 296.5Q1471.0 319.0 1474.0 345.0V360.0V375.0Q1471.0 401.0 1460.0 423.5Q1449.0 446.0 1431.5 463.5Q1414.0 481.0 1391.5 492.0Q1369.0 503.0 1343.0 506.0V685.0H1612.0Q1638.0 685.0 1660.5 675.0Q1683.0 665.0 1700.0 648.0Q1717.0 631.0 1727.0 608.5Q1737.0 586.0 1737.0 560.0V165.0Q1737.0 139.0 1727.0 116.5Q1717.0 94.0 1700.0 77.0Q1683.0 60.0 1660.5 50.0Q1638.0 40.0 1612.0 40.0H1343.0ZM1612.0 12.0Q1643.0 12.0 1671.0 24.0Q1699.0 36.0 1719.5 56.5Q1740.0 77.0 1752.0 105.0Q1764.0 133.0 1764.0 164.0V559.0Q1764.0 591.0 1752.0 618.5Q1740.0 646.0 1719.0 667.0Q1698.0 688.0 1670.0 700.0Q1642.0 712.0 1611.0 712.0H1314.0V506.0Q1287.0 503.0 1263.0 491.0Q1239.0 479.0 1221.5 459.5Q1204.0 440.0 1194.0 415.0Q1184.0 390.0 1184.0 362.0Q1184.0 334.0 1194.0 309.0Q1204.0 284.0 1221.5 264.5Q1239.0 245.0 1263.0 233.0Q1287.0 221.0 1314.0 218.0V12.0ZM2321.0 405.0H2495.0V311.0H2321.0ZM2321.0 283.0H2532.0Q2556.0 283.0 2577.5 273.5Q2599.0 264.0 2615.0 248.0Q2631.0 232.0 2640.5 210.5Q2650.0 189.0 2650.0 165.0V160.0Q2650.0 136.0 2640.5 114.5Q2631.0 93.0 2615.0 77.0Q2599.0 61.0 2577.5 51.5Q2556.0 42.0 2532.0 42.0H2321.0ZM2293.0 14.0H2532.0Q2562.0 14.0 2588.5 25.5Q2615.0 37.0 2634.5 56.5Q2654.0 76.0 2665.5 102.5Q2677.0 129.0 2677.0 159.0V164.0Q2677.0 194.0 2665.5 220.5Q2654.0 247.0 2634.5 266.5Q2615.0 286.0 2588.5 297.5Q2562.0 309.0 2532.0 309.0H2523.0V431.0H2321.0V712.0H2293.0V12.0ZM2930.0 371.0H3145.0L3117.0 299.0H2959.0ZM2970.0 271.0H3106.0L3038.0 97.0ZM3308.0 712.0H3278.0L3156.0 399.0H2920.0L2798.0 712.0H2769.0L3039.0 0.0ZM3477.0 503.0 3623.0 314.0 3477.0 98.0ZM3868.0 621.0 3869.0 12.0H3897.0L3896.0 717.0L3639.0 338.0L3477.0 548.0V712.0H3449.0V0.0ZM4401.0 682.0Q4436.0 676.0 4459.0 649.0Q4482.0 622.0 4482.0 585.0V491.0H4401.0ZM4384.0 11.0Q4410.0 11.0 4433.0 21.0Q4456.0 31.0 4473.5 48.5Q4491.0 66.0 4501.0 89.0Q4511.0 112.0 4511.0 138.0V157.0H4483.0V138.0Q4483.0 96.0 4454.5 67.5Q4426.0 39.0 4384.0 39.0H4217.0Q4175.0 39.0 4146.5 67.5Q4118.0 96.0 4118.0 138.0V585.0Q4118.0 627.0 4146.5 655.5Q4175.0 684.0 4217.0 684.0H4374.0V492.0H4279.0V464.0H4511.0V586.0Q4511.0 612.0 4501.0 635.0Q4491.0 658.0 4473.5 675.0Q4456.0 692.0 4433.0 702.0Q4410.0 712.0 4384.0 712.0H4217.0Q4191.0 712.0 4167.5 702.0Q4144.0 692.0 4127.0 675.0Q4110.0 658.0 4100.0 635.0Q4090.0 612.0 4090.0 586.0V139.0Q4090.0 113.0 4100.0 90.0Q4110.0 67.0 4127.0 49.5Q4144.0 32.0 4167.5 22.0Q4191.0 12.0 4217.0 12.0ZM4785.0 371.0H5000.0L4972.0 299.0H4814.0ZM4825.0 271.0H4961.0L4893.0 97.0ZM5163.0 712.0H5133.0L5011.0 399.0H4775.0L4653.0 712.0H4624.0L4894.0 0.0Z"},
  "MAWIMBI NIGHTS":{w:7912,h:725,d:"M314.0 684.0H498.0L406.0 454.0ZM0.0 712.0 270.0 1.0 407.0 369.0 544.0 1.0 814.0 712.0H784.0L543.0 98.0L423.0 411.0L539.0 712.0H274.0L390.0 412.0L269.0 97.0L28.0 712.0ZM1054.0 371.0H1269.0L1241.0 299.0H1083.0ZM1094.0 271.0H1230.0L1162.0 97.0ZM1432.0 712.0H1402.0L1280.0 399.0H1044.0L922.0 712.0H893.0L1163.0 0.0ZM1826.0 42.0 1918.0 272.0 2010.0 42.0ZM1540.0 13.0 1781.0 622.0 1902.0 313.0 1786.0 13.0H2051.0L1935.0 314.0L2055.0 621.0L2296.0 12.0H2326.0L2056.0 717.0L1919.0 356.0L1782.0 717.0L1512.0 12.0ZM2494.0 11.0 2493.0 711.0H2465.0V503.0V351.0V324.0V12.0ZM2947.0 684.0H3131.0L3039.0 454.0ZM2633.0 712.0 2903.0 1.0 3040.0 369.0 3177.0 1.0 3447.0 712.0H3417.0L3176.0 98.0L3056.0 411.0L3172.0 712.0H2907.0L3023.0 412.0L2902.0 97.0L2661.0 712.0ZM3818.0 344.0Q3780.0 344.0 3744.5 363.5Q3709.0 383.0 3684.0 415.0H3611.0V683.0L3832.0 682.0Q3861.0 682.0 3887.0 671.0Q3913.0 660.0 3933.5 640.5Q3954.0 621.0 3968.0 595.5Q3982.0 570.0 3987.0 541.0Q3992.0 512.0 3987.0 484.0Q3982.0 456.0 3969.0 431.5Q3956.0 407.0 3935.0 388.0Q3914.0 369.0 3887.0 357.0Q3854.0 342.0 3819.0 342.0ZM3613.0 38.0V273.0H3828.0Q3852.0 274.0 3874.5 266.0Q3897.0 258.0 3913.5 242.5Q3930.0 227.0 3940.5 206.0Q3951.0 185.0 3951.0 161.0Q3952.0 136.0 3942.5 113.5Q3933.0 91.0 3916.0 74.0Q3899.0 57.0 3876.0 47.5Q3853.0 38.0 3828.0 38.0ZM3586.0 10.0H3828.0Q3859.0 10.0 3886.5 22.0Q3914.0 34.0 3934.5 54.5Q3955.0 75.0 3967.0 102.5Q3979.0 130.0 3979.0 161.0V162.0Q3979.0 192.0 3966.5 217.5Q3954.0 243.0 3933.0 261.5Q3912.0 280.0 3884.5 290.5Q3857.0 301.0 3827.0 301.0H3613.0V388.0H3668.0Q3699.0 350.0 3743.0 331.5Q3787.0 313.0 3835.0 317.0Q3870.0 320.0 3900.0 333.0Q3931.0 347.0 3955.0 369.0Q3979.0 391.0 3994.5 419.5Q4010.0 448.0 4016.0 480.5Q4022.0 513.0 4016.0 547.0Q4010.0 580.0 3994.5 608.5Q3979.0 637.0 3956.0 658.5Q3933.0 680.0 3904.0 694.0Q3875.0 708.0 3842.0 712.0H3585.0ZM4216.0 11.0 4215.0 711.0H4187.0V503.0V351.0V324.0V12.0ZM4781.0 503.0 4927.0 314.0 4781.0 98.0ZM5172.0 621.0 5173.0 12.0H5201.0L5200.0 717.0L4943.0 338.0L4781.0 548.0V712.0H4753.0V0.0ZM5430.0 11.0 5429.0 711.0H5401.0V503.0V351.0V324.0V12.0ZM5932.0 682.0Q5967.0 676.0 5990.0 649.0Q6013.0 622.0 6013.0 585.0V491.0H5932.0ZM5915.0 11.0Q5941.0 11.0 5964.0 21.0Q5987.0 31.0 6004.5 48.5Q6022.0 66.0 6032.0 89.0Q6042.0 112.0 6042.0 138.0V157.0H6014.0V138.0Q6014.0 96.0 5985.5 67.5Q5957.0 39.0 5915.0 39.0H5748.0Q5706.0 39.0 5677.5 67.5Q5649.0 96.0 5649.0 138.0V585.0Q5649.0 627.0 5677.5 655.5Q5706.0 684.0 5748.0 684.0H5905.0V492.0H5810.0V464.0H6042.0V586.0Q6042.0 612.0 6032.0 635.0Q6022.0 658.0 6004.5 675.0Q5987.0 692.0 5964.0 702.0Q5941.0 712.0 5915.0 712.0H5748.0Q5722.0 712.0 5698.5 702.0Q5675.0 692.0 5658.0 675.0Q5641.0 658.0 5631.0 635.0Q5621.0 612.0 5621.0 586.0V139.0Q5621.0 113.0 5631.0 90.0Q5641.0 67.0 5658.0 49.5Q5675.0 32.0 5698.5 22.0Q5722.0 12.0 5748.0 12.0ZM6577.0 10.0 6576.0 710.0H6548.0V502.0V350.0V323.0V11.0ZM6242.0 11.0V259.0H6548.0V287.0H6242.0V371.0H6548.0V399.0H6242.0L6241.0 712.0H6214.0L6215.0 12.0ZM6707.0 10.0 7373.0 11.0V39.0H7054.0V124.0H7246.0V152.0H7054.0V711.0H7026.0V152.0H6834.0V124.0H7026.0V39.0H6707.0V11.0ZM7530.0 574.0V700.0H7749.0Q7776.0 700.0 7800.0 690.0Q7824.0 680.0 7842.0 663.0Q7860.0 646.0 7871.0 623.0Q7882.0 600.0 7884.0 573.0ZM7727.0 13.0Q7762.0 13.0 7787.0 38.0Q7812.0 63.0 7812.0 98.0V145.0H7784.0V98.0Q7784.0 74.0 7767.0 57.0Q7750.0 40.0 7726.0 40.0H7589.0Q7555.0 40.0 7531.5 63.5Q7508.0 87.0 7508.0 121.0V191.0Q7508.0 225.0 7531.5 248.5Q7555.0 272.0 7589.0 272.0H7748.0Q7782.0 272.0 7811.5 285.0Q7841.0 298.0 7863.5 320.5Q7886.0 343.0 7899.0 372.5Q7912.0 402.0 7912.0 436.0V562.0Q7912.0 596.0 7899.0 625.5Q7886.0 655.0 7863.5 677.0Q7841.0 699.0 7811.5 712.0Q7782.0 725.0 7748.0 725.0H7501.0V544.0H7884.0V436.0Q7884.0 408.0 7873.5 383.0Q7863.0 358.0 7844.5 339.5Q7826.0 321.0 7801.0 310.5Q7776.0 300.0 7748.0 300.0H7589.0Q7566.0 300.0 7546.5 291.5Q7527.0 283.0 7512.0 268.0Q7497.0 253.0 7488.5 233.5Q7480.0 214.0 7480.0 191.0V121.0Q7480.0 99.0 7488.5 79.0Q7497.0 59.0 7512.0 44.0Q7527.0 29.0 7546.5 20.5Q7566.0 12.0 7589.0 12.0Z"},
  "TAMU ORCHARD":{w:7313,h:712,d:"M0.0 10.0 666.0 11.0V39.0H347.0V124.0H539.0V152.0H347.0V711.0H319.0V152.0H127.0V124.0H319.0V39.0H0.0V11.0ZM900.0 371.0H1115.0L1087.0 299.0H929.0ZM940.0 271.0H1076.0L1008.0 97.0ZM1278.0 712.0H1248.0L1126.0 399.0H890.0L768.0 712.0H739.0L1009.0 0.0ZM1674.0 684.0H1858.0L1766.0 454.0ZM1360.0 712.0 1630.0 1.0 1767.0 369.0 1904.0 1.0 2174.0 712.0H2144.0L1903.0 98.0L1783.0 411.0L1899.0 712.0H1634.0L1750.0 412.0L1629.0 97.0L1388.0 712.0ZM2339.0 600.0Q2344.0 636.0 2371.5 660.5Q2399.0 685.0 2437.0 685.0H2604.0Q2642.0 685.0 2669.5 660.5Q2697.0 636.0 2702.0 600.0ZM2339.0 12.0V572.0H2703.0V12.0H2731.0V586.0Q2731.0 612.0 2721.0 635.0Q2711.0 658.0 2693.5 675.0Q2676.0 692.0 2653.0 702.0Q2630.0 712.0 2604.0 712.0H2437.0Q2411.0 712.0 2387.5 702.0Q2364.0 692.0 2347.0 675.0Q2330.0 658.0 2320.0 635.0Q2310.0 612.0 2310.0 586.0V12.0ZM3386.0 40.0Q3344.0 40.0 3315.5 68.5Q3287.0 97.0 3287.0 139.0V586.0Q3287.0 628.0 3315.5 656.5Q3344.0 685.0 3386.0 685.0H3553.0Q3595.0 685.0 3623.5 656.5Q3652.0 628.0 3652.0 586.0V139.0Q3652.0 97.0 3623.5 68.5Q3595.0 40.0 3553.0 40.0H3386.0ZM3553.0 12.0Q3579.0 12.0 3602.0 22.0Q3625.0 32.0 3642.5 49.5Q3660.0 67.0 3670.0 90.0Q3680.0 113.0 3680.0 139.0V586.0Q3680.0 612.0 3670.0 635.0Q3660.0 658.0 3642.5 675.0Q3625.0 692.0 3602.0 702.0Q3579.0 712.0 3553.0 712.0H3386.0Q3360.0 712.0 3336.5 702.0Q3313.0 692.0 3296.0 675.0Q3279.0 658.0 3269.0 635.0Q3259.0 612.0 3259.0 586.0V139.0Q3259.0 113.0 3269.0 90.0Q3279.0 67.0 3296.0 49.5Q3313.0 32.0 3336.5 22.0Q3360.0 12.0 3386.0 12.0ZM3902.0 384.0H4081.0L4043.0 311.0H3902.0ZM3902.0 283.0H4113.0Q4137.0 283.0 4158.5 273.5Q4180.0 264.0 4196.0 248.0Q4212.0 232.0 4221.5 210.5Q4231.0 189.0 4231.0 165.0V160.0Q4231.0 136.0 4221.5 114.5Q4212.0 93.0 4196.0 77.0Q4180.0 61.0 4158.5 51.5Q4137.0 42.0 4113.0 42.0H3902.0ZM3874.0 14.0H4113.0Q4143.0 14.0 4169.5 25.5Q4196.0 37.0 4215.5 56.5Q4235.0 76.0 4246.5 102.5Q4258.0 129.0 4258.0 159.0V164.0Q4258.0 194.0 4246.5 220.5Q4235.0 247.0 4215.5 266.5Q4196.0 286.0 4169.5 297.5Q4143.0 309.0 4113.0 309.0H4074.0L4281.0 712.0H4249.0L4094.0 410.0H3901.0V712.0H3873.0ZM4534.0 240.0Q4510.0 240.0 4488.5 249.0Q4467.0 258.0 4451.0 274.0Q4435.0 290.0 4426.0 311.5Q4417.0 333.0 4417.0 357.0Q4417.0 381.0 4426.0 402.5Q4435.0 424.0 4451.0 440.0Q4467.0 456.0 4488.5 465.0Q4510.0 474.0 4534.0 474.0H4546.0Q4562.0 473.0 4579.0 466.0Q4582.0 465.0 4588.0 461.0Q4599.0 455.0 4607.0 448.0Q4610.0 446.0 4616.0 440.0Q4633.0 423.0 4642.0 402.0Q4651.0 381.0 4651.0 357.0Q4651.0 333.0 4642.0 311.5Q4633.0 290.0 4617.0 274.0Q4601.0 258.0 4579.5 249.0Q4558.0 240.0 4534.0 240.0ZM4673.0 7.0H4893.0V35.0H4673.0Q4647.0 35.0 4624.5 45.0Q4602.0 55.0 4585.0 72.0Q4568.0 89.0 4558.0 111.5Q4548.0 134.0 4548.0 160.0V214.0Q4574.0 217.0 4596.5 228.0Q4619.0 239.0 4636.5 256.5Q4654.0 274.0 4665.0 296.5Q4676.0 319.0 4679.0 345.0V360.0V375.0Q4676.0 401.0 4665.0 423.5Q4654.0 446.0 4636.5 463.5Q4619.0 481.0 4596.5 492.0Q4574.0 503.0 4548.0 506.0V560.0Q4548.0 586.0 4558.0 608.5Q4568.0 631.0 4585.0 648.0Q4602.0 665.0 4624.5 675.0Q4647.0 685.0 4673.0 685.0H4893.0V712.0H4673.0Q4641.0 712.0 4613.5 700.0Q4586.0 688.0 4565.5 667.5Q4545.0 647.0 4533.0 619.5Q4521.0 592.0 4521.0 560.0V506.0Q4494.0 503.0 4470.0 491.0Q4446.0 479.0 4428.5 459.5Q4411.0 440.0 4401.0 415.0Q4391.0 390.0 4391.0 362.0Q4391.0 334.0 4401.0 309.0Q4411.0 284.0 4428.5 264.5Q4446.0 245.0 4470.0 233.0Q4494.0 221.0 4521.0 218.0V164.0Q4521.0 133.0 4533.0 105.0Q4545.0 77.0 4565.5 56.5Q4586.0 36.0 4613.5 24.0Q4641.0 12.0 4673.0 12.0ZM5397.0 10.0 5396.0 710.0H5368.0V502.0V350.0V323.0V11.0ZM5062.0 11.0V259.0H5368.0V287.0H5062.0V371.0H5368.0V399.0H5062.0L5061.0 712.0H5034.0L5035.0 12.0ZM5696.0 371.0H5911.0L5883.0 299.0H5725.0ZM5736.0 271.0H5872.0L5804.0 97.0ZM6074.0 712.0H6044.0L5922.0 399.0H5686.0L5564.0 712.0H5535.0L5805.0 0.0ZM6243.0 384.0H6422.0L6384.0 311.0H6243.0ZM6243.0 283.0H6454.0Q6478.0 283.0 6499.5 273.5Q6521.0 264.0 6537.0 248.0Q6553.0 232.0 6562.5 210.5Q6572.0 189.0 6572.0 165.0V160.0Q6572.0 136.0 6562.5 114.5Q6553.0 93.0 6537.0 77.0Q6521.0 61.0 6499.5 51.5Q6478.0 42.0 6454.0 42.0H6243.0ZM6215.0 14.0H6454.0Q6484.0 14.0 6510.5 25.5Q6537.0 37.0 6556.5 56.5Q6576.0 76.0 6587.5 102.5Q6599.0 129.0 6599.0 159.0V164.0Q6599.0 194.0 6587.5 220.5Q6576.0 247.0 6556.5 266.5Q6537.0 286.0 6510.5 297.5Q6484.0 309.0 6454.0 309.0H6415.0L6622.0 712.0H6590.0L6435.0 410.0H6242.0V712.0H6214.0ZM6878.0 240.0Q6854.0 240.0 6832.5 249.0Q6811.0 258.0 6795.0 274.0Q6779.0 290.0 6770.0 311.5Q6761.0 333.0 6761.0 357.0Q6761.0 381.0 6770.0 402.5Q6779.0 424.0 6795.0 440.0Q6811.0 456.0 6832.5 465.0Q6854.0 474.0 6878.0 474.0H6890.0Q6894.0 474.0 6902.0 472.0Q6928.0 467.0 6948.5 451.5Q6969.0 436.0 6981.0 413.0Q6995.0 387.0 6995.0 357.0Q6995.0 340.0 6990.0 322.0Q6981.0 295.0 6961.0 275.0Q6936.0 251.0 6902.0 243.0Q6894.0 241.0 6890.0 241.0H6878.0ZM6892.0 214.0Q6918.0 217.0 6940.5 228.0Q6963.0 239.0 6980.5 256.5Q6998.0 274.0 7009.0 296.5Q7020.0 319.0 7023.0 345.0V360.0V375.0Q7020.0 401.0 7009.0 423.5Q6998.0 446.0 6980.5 463.5Q6963.0 481.0 6940.5 492.0Q6918.0 503.0 6892.0 506.0V685.0H7161.0Q7187.0 685.0 7209.5 675.0Q7232.0 665.0 7249.0 648.0Q7266.0 631.0 7276.0 608.5Q7286.0 586.0 7286.0 560.0V165.0Q7286.0 139.0 7276.0 116.5Q7266.0 94.0 7249.0 77.0Q7232.0 60.0 7209.5 50.0Q7187.0 40.0 7161.0 40.0H6892.0ZM7161.0 12.0Q7192.0 12.0 7220.0 24.0Q7248.0 36.0 7268.5 56.5Q7289.0 77.0 7301.0 105.0Q7313.0 133.0 7313.0 164.0V559.0Q7313.0 591.0 7301.0 618.5Q7289.0 646.0 7268.0 667.0Q7247.0 688.0 7219.0 700.0Q7191.0 712.0 7160.0 712.0H6863.0V506.0Q6836.0 503.0 6812.0 491.0Q6788.0 479.0 6770.5 459.5Q6753.0 440.0 6743.0 415.0Q6733.0 390.0 6733.0 362.0Q6733.0 334.0 6743.0 309.0Q6753.0 284.0 6770.5 264.5Q6788.0 245.0 6812.0 233.0Q6836.0 221.0 6863.0 218.0V12.0Z"},
  "VELVET ZAWADI":{w:7347,h:717,d:"M268.0 615.0 371.0 358.0H166.0ZM126.0 258.0 155.0 330.0H383.0L412.0 258.0ZM29.0 12.0 116.0 230.0H423.0L510.0 12.0H540.0L270.0 712.0L0.0 12.0ZM706.0 293.0V387.0H965.0V293.0ZM1020.0 12.0V41.0L706.0 40.0V265.0H993.0V415.0H706.0V684.0L1021.0 685.0V712.0H678.0V415.0V265.0V12.0H679.0V11.0ZM1211.0 12.0 1210.0 624.0H1461.0V652.0H1210.0V685.0L1589.0 686.0V712.0H1183.0L1184.0 12.0ZM1929.0 615.0 2032.0 358.0H1827.0ZM1787.0 258.0 1816.0 330.0H2044.0L2073.0 258.0ZM1690.0 12.0 1777.0 230.0H2084.0L2171.0 12.0H2201.0L1931.0 712.0L1661.0 12.0ZM2367.0 293.0V387.0H2626.0V293.0ZM2681.0 12.0V41.0L2367.0 40.0V265.0H2654.0V415.0H2367.0V684.0L2682.0 685.0V712.0H2339.0V415.0V265.0V12.0H2340.0V11.0ZM2777.0 10.0 3443.0 11.0V39.0H3124.0V124.0H3316.0V152.0H3124.0V711.0H3096.0V152.0H2904.0V124.0H3096.0V39.0H2777.0V11.0ZM4086.0 243.0Q4062.0 243.0 4040.5 252.0Q4019.0 261.0 4003.0 277.0Q3987.0 293.0 3978.0 314.5Q3969.0 336.0 3969.0 360.0Q3969.0 384.0 3978.0 405.5Q3987.0 427.0 4003.0 443.0Q4019.0 459.0 4040.5 468.0Q4062.0 477.0 4086.0 477.0Q4110.0 477.0 4131.5 468.0Q4153.0 459.0 4169.0 443.0Q4185.0 427.0 4194.0 405.5Q4203.0 384.0 4203.0 360.0Q4203.0 336.0 4194.0 314.5Q4185.0 293.0 4169.0 277.0Q4153.0 261.0 4131.5 252.0Q4110.0 243.0 4086.0 243.0ZM4306.0 10.0 4169.0 242.0Q4197.0 262.0 4213.5 292.5Q4230.0 323.0 4230.0 360.0Q4230.0 390.0 4218.5 416.5Q4207.0 443.0 4187.5 462.5Q4168.0 482.0 4141.5 493.5Q4115.0 505.0 4085.0 505.0Q4053.0 505.0 4023.0 491.0L3910.0 683.0L4306.0 684.0V711.0H3866.0L4003.0 479.0Q3975.0 459.0 3958.5 428.5Q3942.0 398.0 3942.0 362.0Q3942.0 332.0 3953.5 305.5Q3965.0 279.0 3984.5 259.5Q4004.0 240.0 4030.5 228.5Q4057.0 217.0 4087.0 217.0Q4119.0 217.0 4149.0 231.0L4262.0 39.0L3867.0 40.0V13.0L4307.0 12.0ZM4561.0 371.0H4776.0L4748.0 299.0H4590.0ZM4601.0 271.0H4737.0L4669.0 97.0ZM4939.0 712.0H4909.0L4787.0 399.0H4551.0L4429.0 712.0H4400.0L4670.0 0.0ZM5333.0 42.0 5425.0 272.0 5517.0 42.0ZM5047.0 13.0 5288.0 622.0 5409.0 313.0 5293.0 13.0H5558.0L5442.0 314.0L5562.0 621.0L5803.0 12.0H5833.0L5563.0 717.0L5426.0 356.0L5289.0 717.0L5019.0 12.0ZM6073.0 371.0H6288.0L6260.0 299.0H6102.0ZM6113.0 271.0H6249.0L6181.0 97.0ZM6451.0 712.0H6421.0L6299.0 399.0H6063.0L5941.0 712.0H5912.0L6182.0 0.0ZM6692.0 240.0Q6668.0 240.0 6646.5 249.0Q6625.0 258.0 6609.0 274.0Q6593.0 290.0 6584.0 311.5Q6575.0 333.0 6575.0 357.0Q6575.0 381.0 6584.0 402.5Q6593.0 424.0 6609.0 440.0Q6625.0 456.0 6646.5 465.0Q6668.0 474.0 6692.0 474.0H6704.0Q6708.0 474.0 6716.0 472.0Q6742.0 467.0 6762.5 451.5Q6783.0 436.0 6795.0 413.0Q6809.0 387.0 6809.0 357.0Q6809.0 340.0 6804.0 322.0Q6795.0 295.0 6775.0 275.0Q6750.0 251.0 6716.0 243.0Q6708.0 241.0 6704.0 241.0H6692.0ZM6706.0 214.0Q6732.0 217.0 6754.5 228.0Q6777.0 239.0 6794.5 256.5Q6812.0 274.0 6823.0 296.5Q6834.0 319.0 6837.0 345.0V360.0V375.0Q6834.0 401.0 6823.0 423.5Q6812.0 446.0 6794.5 463.5Q6777.0 481.0 6754.5 492.0Q6732.0 503.0 6706.0 506.0V685.0H6975.0Q7001.0 685.0 7023.5 675.0Q7046.0 665.0 7063.0 648.0Q7080.0 631.0 7090.0 608.5Q7100.0 586.0 7100.0 560.0V165.0Q7100.0 139.0 7090.0 116.5Q7080.0 94.0 7063.0 77.0Q7046.0 60.0 7023.5 50.0Q7001.0 40.0 6975.0 40.0H6706.0ZM6975.0 12.0Q7006.0 12.0 7034.0 24.0Q7062.0 36.0 7082.5 56.5Q7103.0 77.0 7115.0 105.0Q7127.0 133.0 7127.0 164.0V559.0Q7127.0 591.0 7115.0 618.5Q7103.0 646.0 7082.0 667.0Q7061.0 688.0 7033.0 700.0Q7005.0 712.0 6974.0 712.0H6677.0V506.0Q6650.0 503.0 6626.0 491.0Q6602.0 479.0 6584.5 459.5Q6567.0 440.0 6557.0 415.0Q6547.0 390.0 6547.0 362.0Q6547.0 334.0 6557.0 309.0Q6567.0 284.0 6584.5 264.5Q6602.0 245.0 6626.0 233.0Q6650.0 221.0 6677.0 218.0V12.0ZM7347.0 11.0 7346.0 711.0H7318.0V503.0V351.0V324.0V12.0Z"},
  "RUBY OBA":{w:4374,h:712,d:"M29.0 384.0H208.0L170.0 311.0H29.0ZM29.0 283.0H240.0Q264.0 283.0 285.5 273.5Q307.0 264.0 323.0 248.0Q339.0 232.0 348.5 210.5Q358.0 189.0 358.0 165.0V160.0Q358.0 136.0 348.5 114.5Q339.0 93.0 323.0 77.0Q307.0 61.0 285.5 51.5Q264.0 42.0 240.0 42.0H29.0ZM1.0 14.0H240.0Q270.0 14.0 296.5 25.5Q323.0 37.0 342.5 56.5Q362.0 76.0 373.5 102.5Q385.0 129.0 385.0 159.0V164.0Q385.0 194.0 373.5 220.5Q362.0 247.0 342.5 266.5Q323.0 286.0 296.5 297.5Q270.0 309.0 240.0 309.0H201.0L408.0 712.0H376.0L221.0 410.0H28.0V712.0H0.0ZM590.0 600.0Q595.0 636.0 622.5 660.5Q650.0 685.0 688.0 685.0H855.0Q893.0 685.0 920.5 660.5Q948.0 636.0 953.0 600.0ZM590.0 12.0V572.0H954.0V12.0H982.0V586.0Q982.0 612.0 972.0 635.0Q962.0 658.0 944.5 675.0Q927.0 692.0 904.0 702.0Q881.0 712.0 855.0 712.0H688.0Q662.0 712.0 638.5 702.0Q615.0 692.0 598.0 675.0Q581.0 658.0 571.0 635.0Q561.0 612.0 561.0 586.0V12.0ZM1410.0 344.0Q1372.0 344.0 1336.5 363.5Q1301.0 383.0 1276.0 415.0H1203.0V683.0L1424.0 682.0Q1453.0 682.0 1479.0 671.0Q1505.0 660.0 1525.5 640.5Q1546.0 621.0 1560.0 595.5Q1574.0 570.0 1579.0 541.0Q1584.0 512.0 1579.0 484.0Q1574.0 456.0 1561.0 431.5Q1548.0 407.0 1527.0 388.0Q1506.0 369.0 1479.0 357.0Q1446.0 342.0 1411.0 342.0ZM1205.0 38.0V273.0H1420.0Q1444.0 274.0 1466.5 266.0Q1489.0 258.0 1505.5 242.5Q1522.0 227.0 1532.5 206.0Q1543.0 185.0 1543.0 161.0Q1544.0 136.0 1534.5 113.5Q1525.0 91.0 1508.0 74.0Q1491.0 57.0 1468.0 47.5Q1445.0 38.0 1420.0 38.0ZM1178.0 10.0H1420.0Q1451.0 10.0 1478.5 22.0Q1506.0 34.0 1526.5 54.5Q1547.0 75.0 1559.0 102.5Q1571.0 130.0 1571.0 161.0V162.0Q1571.0 192.0 1558.5 217.5Q1546.0 243.0 1525.0 261.5Q1504.0 280.0 1476.5 290.5Q1449.0 301.0 1419.0 301.0H1205.0V388.0H1260.0Q1291.0 350.0 1335.0 331.5Q1379.0 313.0 1427.0 317.0Q1462.0 320.0 1492.0 333.0Q1523.0 347.0 1547.0 369.0Q1571.0 391.0 1586.5 419.5Q1602.0 448.0 1608.0 480.5Q1614.0 513.0 1608.0 547.0Q1602.0 580.0 1586.5 608.5Q1571.0 637.0 1548.0 658.5Q1525.0 680.0 1496.0 694.0Q1467.0 708.0 1434.0 712.0H1177.0ZM1864.0 283.0H2062.0L2090.0 219.0H1836.0ZM1746.0 12.0 1824.0 191.0H2102.0L2180.0 12.0H2208.0L2090.0 311.0H1977.0V712.0H1949.0V311.0H1836.0L1718.0 12.0ZM2806.0 40.0Q2764.0 40.0 2735.5 68.5Q2707.0 97.0 2707.0 139.0V586.0Q2707.0 628.0 2735.5 656.5Q2764.0 685.0 2806.0 685.0H2973.0Q3015.0 685.0 3043.5 656.5Q3072.0 628.0 3072.0 586.0V139.0Q3072.0 97.0 3043.5 68.5Q3015.0 40.0 2973.0 40.0H2806.0ZM2973.0 12.0Q2999.0 12.0 3022.0 22.0Q3045.0 32.0 3062.5 49.5Q3080.0 67.0 3090.0 90.0Q3100.0 113.0 3100.0 139.0V586.0Q3100.0 612.0 3090.0 635.0Q3080.0 658.0 3062.5 675.0Q3045.0 692.0 3022.0 702.0Q2999.0 712.0 2973.0 712.0H2806.0Q2780.0 712.0 2756.5 702.0Q2733.0 692.0 2716.0 675.0Q2699.0 658.0 2689.0 635.0Q2679.0 612.0 2679.0 586.0V139.0Q2679.0 113.0 2689.0 90.0Q2699.0 67.0 2716.0 49.5Q2733.0 32.0 2756.5 22.0Q2780.0 12.0 2806.0 12.0ZM3526.0 344.0Q3488.0 344.0 3452.5 363.5Q3417.0 383.0 3392.0 415.0H3319.0V683.0L3540.0 682.0Q3569.0 682.0 3595.0 671.0Q3621.0 660.0 3641.5 640.5Q3662.0 621.0 3676.0 595.5Q3690.0 570.0 3695.0 541.0Q3700.0 512.0 3695.0 484.0Q3690.0 456.0 3677.0 431.5Q3664.0 407.0 3643.0 388.0Q3622.0 369.0 3595.0 357.0Q3562.0 342.0 3527.0 342.0ZM3321.0 38.0V273.0H3536.0Q3560.0 274.0 3582.5 266.0Q3605.0 258.0 3621.5 242.5Q3638.0 227.0 3648.5 206.0Q3659.0 185.0 3659.0 161.0Q3660.0 136.0 3650.5 113.5Q3641.0 91.0 3624.0 74.0Q3607.0 57.0 3584.0 47.5Q3561.0 38.0 3536.0 38.0ZM3294.0 10.0H3536.0Q3567.0 10.0 3594.5 22.0Q3622.0 34.0 3642.5 54.5Q3663.0 75.0 3675.0 102.5Q3687.0 130.0 3687.0 161.0V162.0Q3687.0 192.0 3674.5 217.5Q3662.0 243.0 3641.0 261.5Q3620.0 280.0 3592.5 290.5Q3565.0 301.0 3535.0 301.0H3321.0V388.0H3376.0Q3407.0 350.0 3451.0 331.5Q3495.0 313.0 3543.0 317.0Q3578.0 320.0 3608.0 333.0Q3639.0 347.0 3663.0 369.0Q3687.0 391.0 3702.5 419.5Q3718.0 448.0 3724.0 480.5Q3730.0 513.0 3724.0 547.0Q3718.0 580.0 3702.5 608.5Q3687.0 637.0 3664.0 658.5Q3641.0 680.0 3612.0 694.0Q3583.0 708.0 3550.0 712.0H3293.0ZM3996.0 371.0H4211.0L4183.0 299.0H4025.0ZM4036.0 271.0H4172.0L4104.0 97.0ZM4374.0 712.0H4344.0L4222.0 399.0H3986.0L3864.0 712.0H3835.0L4105.0 0.0Z"},
  "TIMBILA TRUFFLE ROYALE":{w:5525,h:2596,l1:712,d:"M880.0 10.0 1546.0 11.0V39.0H1227.0V124.0H1419.0V152.0H1227.0V711.0H1199.0V152.0H1007.0V124.0H1199.0V39.0H880.0V11.0ZM1708.0 11.0 1707.0 711.0H1679.0V503.0V351.0V324.0V12.0ZM2161.0 684.0H2345.0L2253.0 454.0ZM1847.0 712.0 2117.0 1.0 2254.0 369.0 2391.0 1.0 2661.0 712.0H2631.0L2390.0 98.0L2270.0 411.0L2386.0 712.0H2121.0L2237.0 412.0L2116.0 97.0L1875.0 712.0ZM3032.0 344.0Q2994.0 344.0 2958.5 363.5Q2923.0 383.0 2898.0 415.0H2825.0V683.0L3046.0 682.0Q3075.0 682.0 3101.0 671.0Q3127.0 660.0 3147.5 640.5Q3168.0 621.0 3182.0 595.5Q3196.0 570.0 3201.0 541.0Q3206.0 512.0 3201.0 484.0Q3196.0 456.0 3183.0 431.5Q3170.0 407.0 3149.0 388.0Q3128.0 369.0 3101.0 357.0Q3068.0 342.0 3033.0 342.0ZM2827.0 38.0V273.0H3042.0Q3066.0 274.0 3088.5 266.0Q3111.0 258.0 3127.5 242.5Q3144.0 227.0 3154.5 206.0Q3165.0 185.0 3165.0 161.0Q3166.0 136.0 3156.5 113.5Q3147.0 91.0 3130.0 74.0Q3113.0 57.0 3090.0 47.5Q3067.0 38.0 3042.0 38.0ZM2800.0 10.0H3042.0Q3073.0 10.0 3100.5 22.0Q3128.0 34.0 3148.5 54.5Q3169.0 75.0 3181.0 102.5Q3193.0 130.0 3193.0 161.0V162.0Q3193.0 192.0 3180.5 217.5Q3168.0 243.0 3147.0 261.5Q3126.0 280.0 3098.5 290.5Q3071.0 301.0 3041.0 301.0H2827.0V388.0H2882.0Q2913.0 350.0 2957.0 331.5Q3001.0 313.0 3049.0 317.0Q3084.0 320.0 3114.0 333.0Q3145.0 347.0 3169.0 369.0Q3193.0 391.0 3208.5 419.5Q3224.0 448.0 3230.0 480.5Q3236.0 513.0 3230.0 547.0Q3224.0 580.0 3208.5 608.5Q3193.0 637.0 3170.0 658.5Q3147.0 680.0 3118.0 694.0Q3089.0 708.0 3056.0 712.0H2799.0ZM3430.0 11.0 3429.0 711.0H3401.0V503.0V351.0V324.0V12.0ZM3655.0 12.0 3654.0 624.0H3905.0V652.0H3654.0V685.0L4033.0 686.0V712.0H3627.0L3628.0 12.0ZM4267.0 371.0H4482.0L4454.0 299.0H4296.0ZM4307.0 271.0H4443.0L4375.0 97.0ZM4645.0 712.0H4615.0L4493.0 399.0H4257.0L4135.0 712.0H4106.0L4376.0 0.0ZM838.5 942.0 1504.5 943.0V971.0H1185.5V1056.0H1377.5V1084.0H1185.5V1643.0H1157.5V1084.0H965.5V1056.0H1157.5V971.0H838.5V943.0ZM1665.5 1316.0H1844.5L1806.5 1243.0H1665.5ZM1665.5 1215.0H1876.5Q1900.5 1215.0 1922.0 1205.5Q1943.5 1196.0 1959.5 1180.0Q1975.5 1164.0 1985.0 1142.5Q1994.5 1121.0 1994.5 1097.0V1092.0Q1994.5 1068.0 1985.0 1046.5Q1975.5 1025.0 1959.5 1009.0Q1943.5 993.0 1922.0 983.5Q1900.5 974.0 1876.5 974.0H1665.5ZM1637.5 946.0H1876.5Q1906.5 946.0 1933.0 957.5Q1959.5 969.0 1979.0 988.5Q1998.5 1008.0 2010.0 1034.5Q2021.5 1061.0 2021.5 1091.0V1096.0Q2021.5 1126.0 2010.0 1152.5Q1998.5 1179.0 1979.0 1198.5Q1959.5 1218.0 1933.0 1229.5Q1906.5 1241.0 1876.5 1241.0H1837.5L2044.5 1644.0H2012.5L1857.5 1342.0H1664.5V1644.0H1636.5ZM2226.5 1532.0Q2231.5 1568.0 2259.0 1592.5Q2286.5 1617.0 2324.5 1617.0H2491.5Q2529.5 1617.0 2557.0 1592.5Q2584.5 1568.0 2589.5 1532.0ZM2226.5 944.0V1504.0H2590.5V944.0H2618.5V1518.0Q2618.5 1544.0 2608.5 1567.0Q2598.5 1590.0 2581.0 1607.0Q2563.5 1624.0 2540.5 1634.0Q2517.5 1644.0 2491.5 1644.0H2324.5Q2298.5 1644.0 2275.0 1634.0Q2251.5 1624.0 2234.5 1607.0Q2217.5 1590.0 2207.5 1567.0Q2197.5 1544.0 2197.5 1518.0V944.0ZM2841.5 1319.0H3100.5V1225.0H2841.5ZM3155.5 944.0V973.0L2841.5 972.0V1197.0H3128.5V1347.0H2841.5V1644.0H2813.5V1347.0V1197.0V944.0H2814.5V943.0ZM3337.5 1319.0H3596.5V1225.0H3337.5ZM3651.5 944.0V973.0L3337.5 972.0V1197.0H3624.5V1347.0H3337.5V1644.0H3309.5V1347.0V1197.0V944.0H3310.5V943.0ZM3833.5 944.0 3832.5 1556.0H4083.5V1584.0H3832.5V1617.0L4211.5 1618.0V1644.0H3805.5L3806.5 944.0ZM4371.5 1225.0V1319.0H4630.5V1225.0ZM4685.5 944.0V973.0L4371.5 972.0V1197.0H4658.5V1347.0H4371.5V1616.0L4686.5 1617.0V1644.0H4343.5V1347.0V1197.0V944.0H4344.5V943.0ZM1171.5 2268.0H1350.5L1312.5 2195.0H1171.5ZM1171.5 2167.0H1382.5Q1406.5 2167.0 1428.0 2157.5Q1449.5 2148.0 1465.5 2132.0Q1481.5 2116.0 1491.0 2094.5Q1500.5 2073.0 1500.5 2049.0V2044.0Q1500.5 2020.0 1491.0 1998.5Q1481.5 1977.0 1465.5 1961.0Q1449.5 1945.0 1428.0 1935.5Q1406.5 1926.0 1382.5 1926.0H1171.5ZM1143.5 1898.0H1382.5Q1412.5 1898.0 1439.0 1909.5Q1465.5 1921.0 1485.0 1940.5Q1504.5 1960.0 1516.0 1986.5Q1527.5 2013.0 1527.5 2043.0V2048.0Q1527.5 2078.0 1516.0 2104.5Q1504.5 2131.0 1485.0 2150.5Q1465.5 2170.0 1439.0 2181.5Q1412.5 2193.0 1382.5 2193.0H1343.5L1550.5 2596.0H1518.5L1363.5 2294.0H1170.5V2596.0H1142.5ZM1826.5 1924.0Q1784.5 1924.0 1756.0 1952.5Q1727.5 1981.0 1727.5 2023.0V2470.0Q1727.5 2512.0 1756.0 2540.5Q1784.5 2569.0 1826.5 2569.0H1993.5Q2035.5 2569.0 2064.0 2540.5Q2092.5 2512.0 2092.5 2470.0V2023.0Q2092.5 1981.0 2064.0 1952.5Q2035.5 1924.0 1993.5 1924.0H1826.5ZM1993.5 1896.0Q2019.5 1896.0 2042.5 1906.0Q2065.5 1916.0 2083.0 1933.5Q2100.5 1951.0 2110.5 1974.0Q2120.5 1997.0 2120.5 2023.0V2470.0Q2120.5 2496.0 2110.5 2519.0Q2100.5 2542.0 2083.0 2559.0Q2065.5 2576.0 2042.5 2586.0Q2019.5 2596.0 1993.5 2596.0H1826.5Q1800.5 2596.0 1777.0 2586.0Q1753.5 2576.0 1736.5 2559.0Q1719.5 2542.0 1709.5 2519.0Q1699.5 2496.0 1699.5 2470.0V2023.0Q1699.5 1997.0 1709.5 1974.0Q1719.5 1951.0 1736.5 1933.5Q1753.5 1916.0 1777.0 1906.0Q1800.5 1896.0 1826.5 1896.0ZM2399.5 2167.0H2597.5L2625.5 2103.0H2371.5ZM2281.5 1896.0 2359.5 2075.0H2637.5L2715.5 1896.0H2743.5L2625.5 2195.0H2512.5V2596.0H2484.5V2195.0H2371.5L2253.5 1896.0ZM2983.5 2255.0H3198.5L3170.5 2183.0H3012.5ZM3023.5 2155.0H3159.5L3091.5 1981.0ZM3361.5 2596.0H3331.5L3209.5 2283.0H2973.5L2851.5 2596.0H2822.5L3092.5 1884.0ZM3529.5 1896.0 3528.5 2508.0H3779.5V2536.0H3528.5V2569.0L3907.5 2570.0V2596.0H3501.5L3502.5 1896.0ZM4067.5 2177.0V2271.0H4326.5V2177.0ZM4381.5 1896.0V1925.0L4067.5 1924.0V2149.0H4354.5V2299.0H4067.5V2568.0L4382.5 2569.0V2596.0H4039.5V2299.0V2149.0V1896.0H4040.5V1895.0Z"},
  "TIMBILA TRUFFLE ROYALE 2":{w:7595,h:1654,d:"M1915.0 10.0 2581.0 11.0V39.0H2262.0V124.0H2454.0V152.0H2262.0V711.0H2234.0V152.0H2042.0V124.0H2234.0V39.0H1915.0V11.0ZM2743.0 11.0 2742.0 711.0H2714.0V503.0V351.0V324.0V12.0ZM3196.0 684.0H3380.0L3288.0 454.0ZM2882.0 712.0 3152.0 1.0 3289.0 369.0 3426.0 1.0 3696.0 712.0H3666.0L3425.0 98.0L3305.0 411.0L3421.0 712.0H3156.0L3272.0 412.0L3151.0 97.0L2910.0 712.0ZM4067.0 344.0Q4029.0 344.0 3993.5 363.5Q3958.0 383.0 3933.0 415.0H3860.0V683.0L4081.0 682.0Q4110.0 682.0 4136.0 671.0Q4162.0 660.0 4182.5 640.5Q4203.0 621.0 4217.0 595.5Q4231.0 570.0 4236.0 541.0Q4241.0 512.0 4236.0 484.0Q4231.0 456.0 4218.0 431.5Q4205.0 407.0 4184.0 388.0Q4163.0 369.0 4136.0 357.0Q4103.0 342.0 4068.0 342.0ZM3862.0 38.0V273.0H4077.0Q4101.0 274.0 4123.5 266.0Q4146.0 258.0 4162.5 242.5Q4179.0 227.0 4189.5 206.0Q4200.0 185.0 4200.0 161.0Q4201.0 136.0 4191.5 113.5Q4182.0 91.0 4165.0 74.0Q4148.0 57.0 4125.0 47.5Q4102.0 38.0 4077.0 38.0ZM3835.0 10.0H4077.0Q4108.0 10.0 4135.5 22.0Q4163.0 34.0 4183.5 54.5Q4204.0 75.0 4216.0 102.5Q4228.0 130.0 4228.0 161.0V162.0Q4228.0 192.0 4215.5 217.5Q4203.0 243.0 4182.0 261.5Q4161.0 280.0 4133.5 290.5Q4106.0 301.0 4076.0 301.0H3862.0V388.0H3917.0Q3948.0 350.0 3992.0 331.5Q4036.0 313.0 4084.0 317.0Q4119.0 320.0 4149.0 333.0Q4180.0 347.0 4204.0 369.0Q4228.0 391.0 4243.5 419.5Q4259.0 448.0 4265.0 480.5Q4271.0 513.0 4265.0 547.0Q4259.0 580.0 4243.5 608.5Q4228.0 637.0 4205.0 658.5Q4182.0 680.0 4153.0 694.0Q4124.0 708.0 4091.0 712.0H3834.0ZM4465.0 11.0 4464.0 711.0H4436.0V503.0V351.0V324.0V12.0ZM4690.0 12.0 4689.0 624.0H4940.0V652.0H4689.0V685.0L5068.0 686.0V712.0H4662.0L4663.0 12.0ZM5302.0 371.0H5517.0L5489.0 299.0H5331.0ZM5342.0 271.0H5478.0L5410.0 97.0ZM5680.0 712.0H5650.0L5528.0 399.0H5292.0L5170.0 712.0H5141.0L5411.0 0.0ZM0.0 942.0 666.0 943.0V971.0H347.0V1056.0H539.0V1084.0H347.0V1643.0H319.0V1084.0H127.0V1056.0H319.0V971.0H0.0V943.0ZM827.0 1316.0H1006.0L968.0 1243.0H827.0ZM827.0 1215.0H1038.0Q1062.0 1215.0 1083.5 1205.5Q1105.0 1196.0 1121.0 1180.0Q1137.0 1164.0 1146.5 1142.5Q1156.0 1121.0 1156.0 1097.0V1092.0Q1156.0 1068.0 1146.5 1046.5Q1137.0 1025.0 1121.0 1009.0Q1105.0 993.0 1083.5 983.5Q1062.0 974.0 1038.0 974.0H827.0ZM799.0 946.0H1038.0Q1068.0 946.0 1094.5 957.5Q1121.0 969.0 1140.5 988.5Q1160.0 1008.0 1171.5 1034.5Q1183.0 1061.0 1183.0 1091.0V1096.0Q1183.0 1126.0 1171.5 1152.5Q1160.0 1179.0 1140.5 1198.5Q1121.0 1218.0 1094.5 1229.5Q1068.0 1241.0 1038.0 1241.0H999.0L1206.0 1644.0H1174.0L1019.0 1342.0H826.0V1644.0H798.0ZM1388.0 1532.0Q1393.0 1568.0 1420.5 1592.5Q1448.0 1617.0 1486.0 1617.0H1653.0Q1691.0 1617.0 1718.5 1592.5Q1746.0 1568.0 1751.0 1532.0ZM1388.0 944.0V1504.0H1752.0V944.0H1780.0V1518.0Q1780.0 1544.0 1770.0 1567.0Q1760.0 1590.0 1742.5 1607.0Q1725.0 1624.0 1702.0 1634.0Q1679.0 1644.0 1653.0 1644.0H1486.0Q1460.0 1644.0 1436.5 1634.0Q1413.0 1624.0 1396.0 1607.0Q1379.0 1590.0 1369.0 1567.0Q1359.0 1544.0 1359.0 1518.0V944.0ZM2003.0 1319.0H2262.0V1225.0H2003.0ZM2317.0 944.0V973.0L2003.0 972.0V1197.0H2290.0V1347.0H2003.0V1644.0H1975.0V1347.0V1197.0V944.0H1976.0V943.0ZM2499.0 1319.0H2758.0V1225.0H2499.0ZM2813.0 944.0V973.0L2499.0 972.0V1197.0H2786.0V1347.0H2499.0V1644.0H2471.0V1347.0V1197.0V944.0H2472.0V943.0ZM2995.0 944.0 2994.0 1556.0H3245.0V1584.0H2994.0V1617.0L3373.0 1618.0V1644.0H2967.0L2968.0 944.0ZM3533.0 1225.0V1319.0H3792.0V1225.0ZM3847.0 944.0V973.0L3533.0 972.0V1197.0H3820.0V1347.0H3533.0V1616.0L3848.0 1617.0V1644.0H3505.0V1347.0V1197.0V944.0H3506.0V943.0ZM4384.0 1326.0H4563.0L4525.0 1253.0H4384.0ZM4384.0 1225.0H4595.0Q4619.0 1225.0 4640.5 1215.5Q4662.0 1206.0 4678.0 1190.0Q4694.0 1174.0 4703.5 1152.5Q4713.0 1131.0 4713.0 1107.0V1102.0Q4713.0 1078.0 4703.5 1056.5Q4694.0 1035.0 4678.0 1019.0Q4662.0 1003.0 4640.5 993.5Q4619.0 984.0 4595.0 984.0H4384.0ZM4356.0 956.0H4595.0Q4625.0 956.0 4651.5 967.5Q4678.0 979.0 4697.5 998.5Q4717.0 1018.0 4728.5 1044.5Q4740.0 1071.0 4740.0 1101.0V1106.0Q4740.0 1136.0 4728.5 1162.5Q4717.0 1189.0 4697.5 1208.5Q4678.0 1228.0 4651.5 1239.5Q4625.0 1251.0 4595.0 1251.0H4556.0L4763.0 1654.0H4731.0L4576.0 1352.0H4383.0V1654.0H4355.0ZM5039.0 982.0Q4997.0 982.0 4968.5 1010.5Q4940.0 1039.0 4940.0 1081.0V1528.0Q4940.0 1570.0 4968.5 1598.5Q4997.0 1627.0 5039.0 1627.0H5206.0Q5248.0 1627.0 5276.5 1598.5Q5305.0 1570.0 5305.0 1528.0V1081.0Q5305.0 1039.0 5276.5 1010.5Q5248.0 982.0 5206.0 982.0H5039.0ZM5206.0 954.0Q5232.0 954.0 5255.0 964.0Q5278.0 974.0 5295.5 991.5Q5313.0 1009.0 5323.0 1032.0Q5333.0 1055.0 5333.0 1081.0V1528.0Q5333.0 1554.0 5323.0 1577.0Q5313.0 1600.0 5295.5 1617.0Q5278.0 1634.0 5255.0 1644.0Q5232.0 1654.0 5206.0 1654.0H5039.0Q5013.0 1654.0 4989.5 1644.0Q4966.0 1634.0 4949.0 1617.0Q4932.0 1600.0 4922.0 1577.0Q4912.0 1554.0 4912.0 1528.0V1081.0Q4912.0 1055.0 4922.0 1032.0Q4932.0 1009.0 4949.0 991.5Q4966.0 974.0 4989.5 964.0Q5013.0 954.0 5039.0 954.0ZM5612.0 1225.0H5810.0L5838.0 1161.0H5584.0ZM5494.0 954.0 5572.0 1133.0H5850.0L5928.0 954.0H5956.0L5838.0 1253.0H5725.0V1654.0H5697.0V1253.0H5584.0L5466.0 954.0ZM6196.0 1313.0H6411.0L6383.0 1241.0H6225.0ZM6236.0 1213.0H6372.0L6304.0 1039.0ZM6574.0 1654.0H6544.0L6422.0 1341.0H6186.0L6064.0 1654.0H6035.0L6305.0 942.0ZM6742.0 954.0 6741.0 1566.0H6992.0V1594.0H6741.0V1627.0L7120.0 1628.0V1654.0H6714.0L6715.0 954.0ZM7280.0 1235.0V1329.0H7539.0V1235.0ZM7594.0 954.0V983.0L7280.0 982.0V1207.0H7567.0V1357.0H7280.0V1626.0L7595.0 1627.0V1654.0H7252.0V1357.0V1207.0V954.0H7253.0V953.0Z"},
  "TIMBILA TRUFFLE ROYALE 1":{w:11710,h:712,d:"M0.0 10.0 666.0 11.0V39.0H347.0V124.0H539.0V152.0H347.0V711.0H319.0V152.0H127.0V124.0H319.0V39.0H0.0V11.0ZM828.0 11.0 827.0 711.0H799.0V503.0V351.0V324.0V12.0ZM1281.0 684.0H1465.0L1373.0 454.0ZM967.0 712.0 1237.0 1.0 1374.0 369.0 1511.0 1.0 1781.0 712.0H1751.0L1510.0 98.0L1390.0 411.0L1506.0 712.0H1241.0L1357.0 412.0L1236.0 97.0L995.0 712.0ZM2152.0 344.0Q2114.0 344.0 2078.5 363.5Q2043.0 383.0 2018.0 415.0H1945.0V683.0L2166.0 682.0Q2195.0 682.0 2221.0 671.0Q2247.0 660.0 2267.5 640.5Q2288.0 621.0 2302.0 595.5Q2316.0 570.0 2321.0 541.0Q2326.0 512.0 2321.0 484.0Q2316.0 456.0 2303.0 431.5Q2290.0 407.0 2269.0 388.0Q2248.0 369.0 2221.0 357.0Q2188.0 342.0 2153.0 342.0ZM1947.0 38.0V273.0H2162.0Q2186.0 274.0 2208.5 266.0Q2231.0 258.0 2247.5 242.5Q2264.0 227.0 2274.5 206.0Q2285.0 185.0 2285.0 161.0Q2286.0 136.0 2276.5 113.5Q2267.0 91.0 2250.0 74.0Q2233.0 57.0 2210.0 47.5Q2187.0 38.0 2162.0 38.0ZM1920.0 10.0H2162.0Q2193.0 10.0 2220.5 22.0Q2248.0 34.0 2268.5 54.5Q2289.0 75.0 2301.0 102.5Q2313.0 130.0 2313.0 161.0V162.0Q2313.0 192.0 2300.5 217.5Q2288.0 243.0 2267.0 261.5Q2246.0 280.0 2218.5 290.5Q2191.0 301.0 2161.0 301.0H1947.0V388.0H2002.0Q2033.0 350.0 2077.0 331.5Q2121.0 313.0 2169.0 317.0Q2204.0 320.0 2234.0 333.0Q2265.0 347.0 2289.0 369.0Q2313.0 391.0 2328.5 419.5Q2344.0 448.0 2350.0 480.5Q2356.0 513.0 2350.0 547.0Q2344.0 580.0 2328.5 608.5Q2313.0 637.0 2290.0 658.5Q2267.0 680.0 2238.0 694.0Q2209.0 708.0 2176.0 712.0H1919.0ZM2550.0 11.0 2549.0 711.0H2521.0V503.0V351.0V324.0V12.0ZM2775.0 12.0 2774.0 624.0H3025.0V652.0H2774.0V685.0L3153.0 686.0V712.0H2747.0L2748.0 12.0ZM3387.0 371.0H3602.0L3574.0 299.0H3416.0ZM3427.0 271.0H3563.0L3495.0 97.0ZM3765.0 712.0H3735.0L3613.0 399.0H3377.0L3255.0 712.0H3226.0L3496.0 0.0ZM4115.0 0.0 4781.0 1.0V29.0H4462.0V114.0H4654.0V142.0H4462.0V701.0H4434.0V142.0H4242.0V114.0H4434.0V29.0H4115.0V1.0ZM4942.0 374.0H5121.0L5083.0 301.0H4942.0ZM4942.0 273.0H5153.0Q5177.0 273.0 5198.5 263.5Q5220.0 254.0 5236.0 238.0Q5252.0 222.0 5261.5 200.5Q5271.0 179.0 5271.0 155.0V150.0Q5271.0 126.0 5261.5 104.5Q5252.0 83.0 5236.0 67.0Q5220.0 51.0 5198.5 41.5Q5177.0 32.0 5153.0 32.0H4942.0ZM4914.0 4.0H5153.0Q5183.0 4.0 5209.5 15.5Q5236.0 27.0 5255.5 46.5Q5275.0 66.0 5286.5 92.5Q5298.0 119.0 5298.0 149.0V154.0Q5298.0 184.0 5286.5 210.5Q5275.0 237.0 5255.5 256.5Q5236.0 276.0 5209.5 287.5Q5183.0 299.0 5153.0 299.0H5114.0L5321.0 702.0H5289.0L5134.0 400.0H4941.0V702.0H4913.0ZM5503.0 590.0Q5508.0 626.0 5535.5 650.5Q5563.0 675.0 5601.0 675.0H5768.0Q5806.0 675.0 5833.5 650.5Q5861.0 626.0 5866.0 590.0ZM5503.0 2.0V562.0H5867.0V2.0H5895.0V576.0Q5895.0 602.0 5885.0 625.0Q5875.0 648.0 5857.5 665.0Q5840.0 682.0 5817.0 692.0Q5794.0 702.0 5768.0 702.0H5601.0Q5575.0 702.0 5551.5 692.0Q5528.0 682.0 5511.0 665.0Q5494.0 648.0 5484.0 625.0Q5474.0 602.0 5474.0 576.0V2.0ZM6118.0 377.0H6377.0V283.0H6118.0ZM6432.0 2.0V31.0L6118.0 30.0V255.0H6405.0V405.0H6118.0V702.0H6090.0V405.0V255.0V2.0H6091.0V1.0ZM6614.0 377.0H6873.0V283.0H6614.0ZM6928.0 2.0V31.0L6614.0 30.0V255.0H6901.0V405.0H6614.0V702.0H6586.0V405.0V255.0V2.0H6587.0V1.0ZM7110.0 2.0 7109.0 614.0H7360.0V642.0H7109.0V675.0L7488.0 676.0V702.0H7082.0L7083.0 2.0ZM7648.0 283.0V377.0H7907.0V283.0ZM7962.0 2.0V31.0L7648.0 30.0V255.0H7935.0V405.0H7648.0V674.0L7963.0 675.0V702.0H7620.0V405.0V255.0V2.0H7621.0V1.0ZM8499.0 384.0H8678.0L8640.0 311.0H8499.0ZM8499.0 283.0H8710.0Q8734.0 283.0 8755.5 273.5Q8777.0 264.0 8793.0 248.0Q8809.0 232.0 8818.5 210.5Q8828.0 189.0 8828.0 165.0V160.0Q8828.0 136.0 8818.5 114.5Q8809.0 93.0 8793.0 77.0Q8777.0 61.0 8755.5 51.5Q8734.0 42.0 8710.0 42.0H8499.0ZM8471.0 14.0H8710.0Q8740.0 14.0 8766.5 25.5Q8793.0 37.0 8812.5 56.5Q8832.0 76.0 8843.5 102.5Q8855.0 129.0 8855.0 159.0V164.0Q8855.0 194.0 8843.5 220.5Q8832.0 247.0 8812.5 266.5Q8793.0 286.0 8766.5 297.5Q8740.0 309.0 8710.0 309.0H8671.0L8878.0 712.0H8846.0L8691.0 410.0H8498.0V712.0H8470.0ZM9154.0 40.0Q9112.0 40.0 9083.5 68.5Q9055.0 97.0 9055.0 139.0V586.0Q9055.0 628.0 9083.5 656.5Q9112.0 685.0 9154.0 685.0H9321.0Q9363.0 685.0 9391.5 656.5Q9420.0 628.0 9420.0 586.0V139.0Q9420.0 97.0 9391.5 68.5Q9363.0 40.0 9321.0 40.0H9154.0ZM9321.0 12.0Q9347.0 12.0 9370.0 22.0Q9393.0 32.0 9410.5 49.5Q9428.0 67.0 9438.0 90.0Q9448.0 113.0 9448.0 139.0V586.0Q9448.0 612.0 9438.0 635.0Q9428.0 658.0 9410.5 675.0Q9393.0 692.0 9370.0 702.0Q9347.0 712.0 9321.0 712.0H9154.0Q9128.0 712.0 9104.5 702.0Q9081.0 692.0 9064.0 675.0Q9047.0 658.0 9037.0 635.0Q9027.0 612.0 9027.0 586.0V139.0Q9027.0 113.0 9037.0 90.0Q9047.0 67.0 9064.0 49.5Q9081.0 32.0 9104.5 22.0Q9128.0 12.0 9154.0 12.0ZM9727.0 283.0H9925.0L9953.0 219.0H9699.0ZM9609.0 12.0 9687.0 191.0H9965.0L10043.0 12.0H10071.0L9953.0 311.0H9840.0V712.0H9812.0V311.0H9699.0L9581.0 12.0ZM10311.0 371.0H10526.0L10498.0 299.0H10340.0ZM10351.0 271.0H10487.0L10419.0 97.0ZM10689.0 712.0H10659.0L10537.0 399.0H10301.0L10179.0 712.0H10150.0L10420.0 0.0ZM10857.0 12.0 10856.0 624.0H11107.0V652.0H10856.0V685.0L11235.0 686.0V712.0H10829.0L10830.0 12.0ZM11395.0 293.0V387.0H11654.0V293.0ZM11709.0 12.0V41.0L11395.0 40.0V265.0H11682.0V415.0H11395.0V684.0L11710.0 685.0V712.0H11367.0V415.0V265.0V12.0H11368.0V11.0Z"},   // (4 Dec) the same three words on one line, used on computer screens (BL oneLineW)
  "SABO SILK":{w:4499,h:725,d:"M50.0 574.0V700.0H269.0Q296.0 700.0 320.0 690.0Q344.0 680.0 362.0 663.0Q380.0 646.0 391.0 623.0Q402.0 600.0 404.0 573.0ZM247.0 13.0Q282.0 13.0 307.0 38.0Q332.0 63.0 332.0 98.0V145.0H304.0V98.0Q304.0 74.0 287.0 57.0Q270.0 40.0 246.0 40.0H109.0Q75.0 40.0 51.5 63.5Q28.0 87.0 28.0 121.0V191.0Q28.0 225.0 51.5 248.5Q75.0 272.0 109.0 272.0H268.0Q302.0 272.0 331.5 285.0Q361.0 298.0 383.5 320.5Q406.0 343.0 419.0 372.5Q432.0 402.0 432.0 436.0V562.0Q432.0 596.0 419.0 625.5Q406.0 655.0 383.5 677.0Q361.0 699.0 331.5 712.0Q302.0 725.0 268.0 725.0H21.0V544.0H404.0V436.0Q404.0 408.0 393.5 383.0Q383.0 358.0 364.5 339.5Q346.0 321.0 321.0 310.5Q296.0 300.0 268.0 300.0H109.0Q86.0 300.0 66.5 291.5Q47.0 283.0 32.0 268.0Q17.0 253.0 8.5 233.5Q0.0 214.0 0.0 191.0V121.0Q0.0 99.0 8.5 79.0Q17.0 59.0 32.0 44.0Q47.0 29.0 66.5 20.5Q86.0 12.0 109.0 12.0ZM702.0 371.0H917.0L889.0 299.0H731.0ZM742.0 271.0H878.0L810.0 97.0ZM1080.0 712.0H1050.0L928.0 399.0H692.0L570.0 712.0H541.0L811.0 0.0ZM1453.0 344.0Q1415.0 344.0 1379.5 363.5Q1344.0 383.0 1319.0 415.0H1246.0V683.0L1467.0 682.0Q1496.0 682.0 1522.0 671.0Q1548.0 660.0 1568.5 640.5Q1589.0 621.0 1603.0 595.5Q1617.0 570.0 1622.0 541.0Q1627.0 512.0 1622.0 484.0Q1617.0 456.0 1604.0 431.5Q1591.0 407.0 1570.0 388.0Q1549.0 369.0 1522.0 357.0Q1489.0 342.0 1454.0 342.0ZM1248.0 38.0V273.0H1463.0Q1487.0 274.0 1509.5 266.0Q1532.0 258.0 1548.5 242.5Q1565.0 227.0 1575.5 206.0Q1586.0 185.0 1586.0 161.0Q1587.0 136.0 1577.5 113.5Q1568.0 91.0 1551.0 74.0Q1534.0 57.0 1511.0 47.5Q1488.0 38.0 1463.0 38.0ZM1221.0 10.0H1463.0Q1494.0 10.0 1521.5 22.0Q1549.0 34.0 1569.5 54.5Q1590.0 75.0 1602.0 102.5Q1614.0 130.0 1614.0 161.0V162.0Q1614.0 192.0 1601.5 217.5Q1589.0 243.0 1568.0 261.5Q1547.0 280.0 1519.5 290.5Q1492.0 301.0 1462.0 301.0H1248.0V388.0H1303.0Q1334.0 350.0 1378.0 331.5Q1422.0 313.0 1470.0 317.0Q1505.0 320.0 1535.0 333.0Q1566.0 347.0 1590.0 369.0Q1614.0 391.0 1629.5 419.5Q1645.0 448.0 1651.0 480.5Q1657.0 513.0 1651.0 547.0Q1645.0 580.0 1629.5 608.5Q1614.0 637.0 1591.0 658.5Q1568.0 680.0 1539.0 694.0Q1510.0 708.0 1477.0 712.0H1220.0ZM1942.0 40.0Q1900.0 40.0 1871.5 68.5Q1843.0 97.0 1843.0 139.0V586.0Q1843.0 628.0 1871.5 656.5Q1900.0 685.0 1942.0 685.0H2109.0Q2151.0 685.0 2179.5 656.5Q2208.0 628.0 2208.0 586.0V139.0Q2208.0 97.0 2179.5 68.5Q2151.0 40.0 2109.0 40.0H1942.0ZM2109.0 12.0Q2135.0 12.0 2158.0 22.0Q2181.0 32.0 2198.5 49.5Q2216.0 67.0 2226.0 90.0Q2236.0 113.0 2236.0 139.0V586.0Q2236.0 612.0 2226.0 635.0Q2216.0 658.0 2198.5 675.0Q2181.0 692.0 2158.0 702.0Q2135.0 712.0 2109.0 712.0H1942.0Q1916.0 712.0 1892.5 702.0Q1869.0 692.0 1852.0 675.0Q1835.0 658.0 1825.0 635.0Q1815.0 612.0 1815.0 586.0V139.0Q1815.0 113.0 1825.0 90.0Q1835.0 67.0 1852.0 49.5Q1869.0 32.0 1892.5 22.0Q1916.0 12.0 1942.0 12.0ZM2793.0 574.0V700.0H3012.0Q3039.0 700.0 3063.0 690.0Q3087.0 680.0 3105.0 663.0Q3123.0 646.0 3134.0 623.0Q3145.0 600.0 3147.0 573.0ZM2990.0 13.0Q3025.0 13.0 3050.0 38.0Q3075.0 63.0 3075.0 98.0V145.0H3047.0V98.0Q3047.0 74.0 3030.0 57.0Q3013.0 40.0 2989.0 40.0H2852.0Q2818.0 40.0 2794.5 63.5Q2771.0 87.0 2771.0 121.0V191.0Q2771.0 225.0 2794.5 248.5Q2818.0 272.0 2852.0 272.0H3011.0Q3045.0 272.0 3074.5 285.0Q3104.0 298.0 3126.5 320.5Q3149.0 343.0 3162.0 372.5Q3175.0 402.0 3175.0 436.0V562.0Q3175.0 596.0 3162.0 625.5Q3149.0 655.0 3126.5 677.0Q3104.0 699.0 3074.5 712.0Q3045.0 725.0 3011.0 725.0H2764.0V544.0H3147.0V436.0Q3147.0 408.0 3136.5 383.0Q3126.0 358.0 3107.5 339.5Q3089.0 321.0 3064.0 310.5Q3039.0 300.0 3011.0 300.0H2852.0Q2829.0 300.0 2809.5 291.5Q2790.0 283.0 2775.0 268.0Q2760.0 253.0 2751.5 233.5Q2743.0 214.0 2743.0 191.0V121.0Q2743.0 99.0 2751.5 79.0Q2760.0 59.0 2775.0 44.0Q2790.0 29.0 2809.5 20.5Q2829.0 12.0 2852.0 12.0ZM3373.0 11.0 3372.0 711.0H3344.0V503.0V351.0V324.0V12.0ZM3598.0 12.0 3597.0 624.0H3848.0V652.0H3597.0V685.0L3976.0 686.0V712.0H3570.0L3571.0 12.0ZM4136.0 386.0H4305.0L4264.0 305.0H4136.0ZM4136.0 12.0V278.0H4265.0L4427.0 12.0H4462.0L4289.0 292.0L4499.0 706.0L4474.0 718.0L4320.0 415.0H4137.0V712.0H4109.0V12.0Z"}
};
// Every scene is three layers, back to front: sky, the blend name as flat frosted glass, then the foreground.
// The glass has no colour of its own: inside the letters sits a blurred, slightly lifted copy of the sky,
// lined up with the sky behind it, plus a faint white sheen. TJ's settings (13 Nov 2026):
// Visibility 78, Frost 60, Lightness 38, Parallax 67.
var GLASS={op:0.78, blur:0.60*18, bright:1+0.38*0.25, white:0.38*0.35, par:0.67};
var DEPTH={sky:0.15, word:0.4, fg:1};          // the sky barely moves, the name a little, the people and land most
var NAMEBOX={x:0.17, y:0.09, w:0.66};          // where the name sits, as a share of the scene image (left, top, width)
var SPARE=1.08;                                // scene image covers the screen with a little spare edge for the movement
var FILTER_OK=(function(){ try{ var t=mk(1,1).getContext("2d"); t.filter="blur(2px)"; return t.filter==="blur(2px)"; }catch(e){ return false; } })();
var PS=BL.map(function(){return null});        // prepared layers per blend
function shapeNow(){ return W/H<0.9 ? "tall" : "wide"; }
var NAVCLR=56;   // Home and About end 46px down; the blend name always starts below them (TJ, 21 Nov)
/* (13 Dec 2026) the small ENZIWA logo now sits centred at the top of every page but Home, right above the scent name: on wide
   screens the big name starts 8px lower so it does not crowd the logo (the logo ends 36px down); phones keep 56 */
function nameClr(){ return shapeNow()==="wide" ? 64 : NAVCLR; }
function sceneY0(ps){ return ps.y0!=null ? ps.y0 : (H-ps.h)/2; }
function sceneX0(ps){ return ps.x0!=null ? ps.x0 : (W-ps.w)/2; }   // a picture slid sideways to keep its people in frame   // a picture anchored to the bottle keeps its own top
function nameY(y0,ph,ps){ return ps&&ps.ny!=null ? ps.ny : Math.max(y0+NAMEBOX.y*ph, ps?nameClr():NAVCLR); }
function nameW(ps){ return ps.nw||NAMEBOX.w*ps.w; }
/* (TJ, 22 Nov) the bottle never covers the blend name while it rests: the name sits above the bottle's cap (capRest is where the
   cap's top rests in the bottle frame). It moves up first, and only shrinks when there is still no room. On upright screens it
   also stays above the blend buttons and inside the screen edges. A name on several lines keeps its old place for now. */
function fitName(ps,j,shape){
  var wd=wordOf(j); if(wd.l1) return;
  var lim=L.y+SQ.capRest*L.s-12, nw=NAMEBOX.w*ps.w;
  if(shape==="tall"){ nw=Math.min(nw,W-36); var pt=Math.max(104,H*0.13);   // where the number column used to start; the names keep that size
    if(pt>nameClr()+30) lim=Math.min(lim,pt-8); }
  var band=lim-nameClr(); if(band<20) return;
  nw=Math.min(nw,band*wd.w/wd.h);
  var nh=nw*wd.h/wd.w, y=Math.max(sceneY0(ps)+NAMEBOX.y*ps.h, nameClr());
  ps.nw=nw; ps.ny=Math.max(nameClr(),Math.min(y,lim-nh));
}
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
  var b=BL[j], shape=shapeNow(), ps;
  if(b.layers){                                // photographic scene in layers
    var s=b.layers[shape], li=WANT[j]?layerImgs(j,shape,WANT[j]):null;   // a scene nobody can reach yet is not downloaded
    if(!(li&&ok(li.sky)&&ok(li.fg))){ PS[j]=null; drawFlat(j); return; }
    var pw=W*SPARE, ph=pw*s.h/s.w; if(ph<H*SPARE){ ph=H*SPARE; pw=ph*s.w/s.h; }
    ps={w:pw,h:ph,sky:li.sky,fg:li.fg,fgd:s.fgd};   // fgd: this scene's front layer depth, if it moves with the sky
    if(s.head && shape==="tall"){   /* anchored picture (TJ, 21 Nov): the people's heads land 14px under the bottle's base on every
         upright screen; the picture is only enlarged when that would leave a gap at the top or bottom */
      var want=L.y+SQ.base*L.s+14;
      ph=Math.max(W*SPARE*s.h/s.w, want/s.head, (H-want)/(1-s.head))*(s.zoom||1); pw=ph*s.w/s.h;   // zoom: the people a little larger
      ps.w=pw; ps.h=ph; ps.y0=want-s.head*ph;
    }
    fitName(ps,j,shape); pinName(ps,j);
    if(s.headW && shape==="wide"){  /* (TJ, 21 Nov) the people's heads land just under the blend name on every desktop screen;
         headW is how far down the picture their heads start. The picture still covers the whole screen. */
      if(s.zoomW){ ps.w*=s.zoomW; ps.h*=s.zoomW; }   /* (TJ, 3 Dec) zoomW: a picture with little room above the heads is enlarged a touch, so the heads can rise into the name; the name keeps its size */
      var wdn=wordOf(j), nb=nameY(0,0,ps)+nameW(ps)*wdn.h/wdn.w+28, wantW=Math.max(nb,H*0.3);
      if(s.headGap!=null) wantW=nb-28+s.headGap;   // (4 Dec) a page can pin the heads a set gap under the foot of its name
      ps.y0=Math.min(0,Math.max(H-ps.h, wantW-s.headW*ps.h));
    }
    if(s.midX){   /* (TJ, 27 Nov) the couple's middle (midX, a fraction of the picture width) sits on the middle of the screen */
      ps.x0=Math.min(0,Math.max(W-ps.w, W/2-s.midX*ps.w));
    }
    if(s.keepR){  /* a picture with people near its right edge slides left until that edge is inside the screen (wide or tall) */
      var lim=W-16-s.keepR*ps.w; if((W-ps.w)/2>lim) ps.x0=Math.max(W-ps.w+1,lim);
    }
  } else {                                     // placeholder colour scene: gradient sky, grey figures in front
    var ar=shape==="tall"?1536/2752:2752/1536, pw2=W*SPARE, ph2=pw2/ar; if(ph2<H*SPARE){ ph2=H*SPARE; pw2=ph2*ar; }
    ps={w:pw2,h:ph2}; var ox=(pw2-W)/2, oy=(ph2-H)/2;
    var sk=mk(Math.round(pw2),Math.round(ph2)), c=sk.getContext("2d");
    var g=c.createLinearGradient(0,oy,0,oy+H);
    g.addColorStop(0,b.sc[0]); g.addColorStop(.55,b.sc[1]); g.addColorStop(1,b.sc[2]);
    c.fillStyle=g; c.fillRect(0,0,sk.width,sk.height);
    var r=c.createRadialGradient(ox+W/2,oy+H*0.36,0,ox+W/2,oy+H*0.36,Math.max(W,H)*0.55);
    r.addColorStop(0,"rgba(255,236,205,.38)"); r.addColorStop(1,"rgba(255,236,205,0)");
    c.fillStyle=r; c.fillRect(0,0,sk.width,sk.height);
    var fgc=mk(sk.width,sk.height), f=fgc.getContext("2d"); f.translate(ox,oy);
    var mob=W<H, hh=H*(mob?0.42:0.6), sc=hh/300, foot=H*(mob?0.70:0.97);
    var xs=mob?[W*0.07,W*0.93]:[Math.max(W,H*16/9)*0.32+(W-Math.max(W,H*16/9))/2, Math.max(W,H*16/9)*0.68+(W-Math.max(W,H*16/9))/2];
    var person=function(paths,x,col,r0){
      f.save(); f.translate(x-60*sc, foot-300*sc); f.scale(sc,sc); f.fillStyle=col;
      f.beginPath(); f.arc(60,30,r0,0,6.2832); f.fill();
      paths.forEach(function(d){f.fill(new Path2D(d))}); f.restore();
    };
    person(MAN,xs[0],"rgba(150,150,150,.62)",22); person(WOMAN,xs[1],"rgba(165,165,165,.62)",20);
    ps.sky=sk; ps.fg=fgc;
  }
  if(!b.layers) fitName(ps,j,shape);
  ps.glass=frostCopy(ps.sky,ps.w,ps.h);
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
window.addEventListener("deviceorientation",function(e){ if(e.gamma!=null){ mx=Math.max(-.5,Math.min(.5,e.gamma/40)); my=Math.max(-.5,Math.min(.5,(e.beta-45)/60)); } });
function layerOff(ps,u,d){
  var a=RM?0:GLASS.par, x0=sceneX0(ps), lt=-x0-1, rt=x0+ps.w-W-1, y0=sceneY0(ps), up=-y0-1, dn=y0+ps.h-H-1;   // room to slide right (lt), left (rt), down (up) and up (dn)
  var ox=-tx*ps.w*.012*d*a*2, oy=(.5-u)*ps.h*.06*d*a*2-ty*ps.h*.01*d*a*2;
  return [Math.max(-Math.max(0,rt),Math.min(Math.max(0,lt),ox)), Math.max(-Math.max(0,dn),Math.min(Math.max(0,up),oy))];
}
function sceneU(j,p){ return cl((p-(START+SEG*(j+T.press)))/SEG); }   // 0 when the scene is revealed, 1 when the next one is
function composeScene(j,p){
  var ps=PS[j]; if(!ps) return;
  if(p==null||isNaN(p)) p=cur; if(p==null||isNaN(p)) p=0;
  var u=sceneU(j,p), os=layerOff(ps,u,DEPTH.sky), ow=ps.nx!=null?[0,0]:layerOff(ps,u,DEPTH.word), of=layerOff(ps,u,ps.fgd!=null?ps.fgd:DEPTH.fg);
  var k=[os,ow,of].map(function(o){return Math.round(o[0]*4)+","+Math.round(o[1]*4)}).join("|")+"|"+W+"|"+H+"|"+dpr;
  if(k===ps.done) return false; ps.done=k;
  var cv=SC[j]; if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){ cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); }
  var c=cv.getContext("2d"), x0=sceneX0(ps), y0=sceneY0(ps), ny=nameY(y0,ps.h,ps), nx=ps.nx!=null?ps.nx:W/2-nameW(ps)/2;   // the name stays centred on screen (or on a pinned spot, pinName)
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
  if(ps){ var wd=wordOf(j); top=nameY(sceneY0(ps),ps.h,ps)+nameW(ps)*(wd.l1||wd.h)/wd.w+(mob?10:16);   // a name on several lines: the pop-up starts under its first line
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
  n.img.onload=function(){n.ok|=1}; n.dep.onload=function(){n.ok|=2}; n.img.onerror=n.dep.onerror=function(){n.ok=-1};
  qload(n.img,"img/"+k+".webp?v=3",6); qload(n.dep,"img/"+k+"-depth.webp?v=3",6); return n;   // notes come last unless the pop-up is opened
}
function fillPop(j){
  readMore(0); var b=BL[j]; $("pNum").textContent="No. "+b.n; $("pName").textContent=b.name; $("pDesc").textContent=b.desc; pTx.textContent=(TEASE[slug(b.name)]||b.name)+"..."; voSet(j);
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
var TEASE={"tamu-orchard":"Tamu means","velvet-zawadi":"Zawadi is Swahili for","ruby-oba":"Oba means","oud-panga":"Panga is the word for","omeya-dew":"Omeya means","timbila-truffle-royale":"Timbila is","sabo-silk":"Sabo means"};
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
  if(!VO){ var a=VO=new Audio(ROOT+"assets/voice-"+voK+".mp3?v=2"), mine=function(f){ return function(){ if(VO===a) f(); }; };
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
    var cw=(R.w-2*padX)/Math.max(1,row.length);
    row.forEach(function(tl){ tl.tg.style.width=Math.floor(cw-8)+"px"; tl.th=tl.tg.offsetHeight||12; });
    row.nh=row.reduce(function(m,tl){ return Math.max(m,tl.th); },0); row.cw=cw;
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
      var c2=tl.cv.getContext("2d"); c2.clearRect(0,0,tl.cv.width,tl.cv.height);
      c2.drawImage(NG(n,tl.cv.width,tl.cv.height,time,RM?0:tx*2,RM?0:ty*2,k*1.7,kind.rest?0:0.35),0,0);
    });
    y+=LAB+GAP+ph+GAP+row.nh+GAP+4;
  });
}
// one shared WebGL painter brings every picture to life: depth parallax with the pointer or phone tilt, a soft breeze, a slow glint of light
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
  return function(n,w,h,time,mxv,myv,ph,sway){
    if(!n.tex) n.tex=[tex(n.img),tex(n.dep)];
    if(c.width!==w||c.height!==h){ c.width=w; c.height=h; } gl.viewport(0,0,w,h); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,n.tex[0]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,n.tex[1]);
    gl.uniform2f(uM,mxv,myv); gl.uniform1f(uT,time); gl.uniform1f(uP,ph); gl.uniform1f(uA,sway==null?1:sway); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); return c;
  };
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
  var M=shown.length, cw=R.w/Math.max(1,M);
  shown.forEach(function(tl){ tl.tg.style.width=Math.floor(cw-10)+"px"; tl.tg.style.transform="none"; nh=Math.max(nh,tl.tg.offsetHeight||14); });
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
    var c2=tl.cv.getContext("2d"); c2.clearRect(0,0,tl.cv.width,tl.cv.height);
    c2.drawImage(NG(tl.n,tl.cv.width,tl.cv.height,time,RM?0:tx*2,RM?0:ty*2,k*1.7,kind.rest?0:1),0,0);
  });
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
    drawRealBottle(bctx,r[0],r[1],r[2],r[3],0,pop.i); bctx.globalAlpha=1; return; }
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
   pop-up open or shut. What it says and does is set in one place, CTA in assets/site.js: the quiz now, WhatsApp orders later. */
if(SCENT){ (function(){
  var od=veil.querySelector(".order"); if(od&&od.parentNode) od.parentNode.removeChild(od);   // the call to action below does this job
  var bar=document.createElement("div"); bar.id="sbar";
  bar.innerHTML='<button type="button" id="explore" aria-haspopup="dialog" aria-controls="veil">Explore this scent</button>'+
    '<a id="scentCta" data-cta href="'+CTA.url+'">'+(CTA.mode==="order"?"Order on WhatsApp":CTA.label)+'</a>';
  document.body.appendChild(bar); $("explore").onclick=openPop;
})(); }

// helpers
function cl(x){return x<0?0:x>1?1:x}
function rng(t,a,b){return cl((t-a)/(b-a))}
function ease(x){return x*x*(3-2*x)}
function toward(v,goal,maxStep){return v<goal?Math.min(goal,v+maxStep):Math.max(goal,v-maxStep)}

// scroll
var cur=0, tgt=0, jumpTo=null;
function onScroll(){}
window.scrollTo(0,0);
window.addEventListener("resize",function(){size();onScroll();sizeHero()});
/* the hero logo takes the letter height and screen height of the first scene's frosted name; KAMPALA is spread to its width */
function sizeHero(){
  var wd=hero.querySelector(".word"), city=$("heroCity"), b=BL[HERO], s=b.layers&&b.layers[shapeNow()]; if(!wd||!city||!s) return;
  var pw=W*SPARE, ph=pw*s.h/s.w; if(ph<H*SPARE){ ph=H*SPARE; pw=ph*s.w/s.h; }
  var nm=WORDS[b.name.toUpperCase()], k=NAMEBOX.w*pw/nm.w, lh=nm.h*k, ow=layerOff({w:pw,h:ph},0,DEPTH.word);
  var top=nameY((H-ph)/2,ph)+ow[1]; if(W/H<0.9) top-=Math.min(24,H*0.028);   // (TJ, 29 Nov) phone: the logo sits closer to Home and About
  var lw=lh*817.72/197;                         // the logo's width at that height
  /* optical centring (TJ, 15 Nov): the heavy E wall and the open top of the last A make the true centre look left, so the
     logo sits 3 percent of its width to the right; KAMPALA ends under the body of the A, not the tip of its foot */
  var lx=(W-lw)/2+lw*0.03;
  function placeLogo(h){                          // ENZIWA at height h and KAMPALA under it, always in the same proportions
    var w=h*817.72/197, x=(W-w)/2+w*0.03, ci=w*0.045, cw=w-2*ci;   // KAMPALA inset by the same amount at both ends (TJ, 15 Nov)
    wd.style.top=top.toFixed(1)+"px"; wd.style.height=h.toFixed(1)+"px"; wd.style.left=x.toFixed(1)+"px";
    city.style.fontSize=Math.max(11,h*0.2).toFixed(1)+"px"; city.style.letterSpacing="0px"; city.style.marginRight="0px";
    var w0=city.getBoundingClientRect().width, n=city.textContent.length, ls=(cw-w0)/(n-1);
    city.style.letterSpacing=ls.toFixed(2)+"px"; city.style.marginRight=(-ls).toFixed(2)+"px";
    city.style.top=(top+h+h*0.22).toFixed(1)+"px"; city.style.left=(x+ci-w*0.005).toFixed(1)+"px";   /* nudged left by eye (TJ, 15 Nov): about 3.5 px on his screen */   // placed by its visible letters, not the trailing spacing
  }
  placeLogo(lh);
  layoutHero(top,lh,lx,lw);
  /* phone: ENZIWA and KAMPALA grow together until the gap down to the man's head is half what it was (TJ, 18 Nov).
     His head starts 9.8 percent down the couple video; the couple box is scaled 1.53 from its foot and dropped 29.5 percent of the screen. */
  if(W/H<0.9){
    var cpx=$("heroCouple"), chh=cpx.offsetHeight, head=cpx.offsetTop+chh-1.53*chh+0.295*H+0.098*1.53*chh;
    var cityB=city.offsetTop+city.offsetHeight, gap=head-cityB, hb=cityB-top;
    if(gap>0) placeLogo(lh*Math.min(1+gap/(2*hb),(W-24)/lw));
  }
}
function layoutHero(top,lh,lx,lw){
  var cp=$("heroCouple"), bt=$("heroBottle"), tx=$("heroText"), mi=hero.querySelectorAll(".hmist i"); if(!cp||!bt||!tx) return;
  var BA=537/210, cx=lx+lw/2-lw*0.03;           // bottle crop shape (height over width); the logo's optical centre
  function put(el,x,y,w,h){ el.style.left=x.toFixed(1)+"px"; el.style.top=y.toFixed(1)+"px"; el.style.width=w.toFixed(1)+"px"; if(h!=null) el.style.height=h.toFixed(1)+"px"; }
  var cTop=top+lh*0.85, ch, cw, bh, bw;
  if(W/H>=0.9){                                  // computer: three columns
    ch=H-cTop; cw=ch*0.8; put(cp,cx-cw/2,cTop,cw,ch);
    bh=Math.min(H*0.5,(cx-cw/2)*0.9*BA); bw=bh/BA; put(bt,(cx-cw/2)/2-bw/2,H*0.66-bh/2,bw,bh);
    /* the price bottle grows from its base until the top of the cap is level with the top of KAMPALA (TJ, 18 Nov).
       In hero-bottle.webp (1708 x 960, drawn at 813.3 percent of the box width, 82 percent down) the bottle runs from row 358 to 873. */
    var span=function(h){ var s=8.133*(h/BA)/1708, off=(h-960*s)*0.82; return [off+358*s, off+873*s]; };
    var s0=span(bh), yb=H*0.66-bh/2+s0[1], cyEl=$("heroCity"), cfs=parseFloat(cyEl.style.fontSize)||12;
    var kTop=cyEl.offsetTop+(cyEl.offsetHeight-cfs*0.7)/2, kk=(yb-kTop)/(s0[1]-s0[0]);
    if(kk>1){ bh*=kk; bw=bh/BA; put(bt,(cx-cw/2)/2-bw/2,yb-span(bh)[1],bw,bh); }
    var tl=cx+cw/2+W*0.02; tx.style.fontSize=Math.max(26,Math.min(42,W*0.024)).toFixed(1)+"px";
    var fy=cTop+ch*0.36, sh=H*1.0, sl=W-0.70*sh*HS.AR;   // sprayer: hole at face height, body runs off the bottom and right
    put(tx,tl,H*0.6,Math.max(180,sl-tl-16)); tx.style.top=(H*0.6).toFixed(1)+"px";
    HS.set(sl, fy, sh, cx+cw*0.02, fy+ch*0.02);
    put(mi[0],cx-cw*0.75,cTop+ch*0.05,cw*1.5,ch*1.1); put(mi[1],W*0.02,H*0.45,W*0.3,H*0.5); put(mi[2],W*0.66,H*0.1,W*0.28,H*0.42);
  } else {                                       // phone: stacked
    var zone=Math.max(200,H*0.3); ch=Math.max(160,H-zone-70-cTop+H*0.06); cw=Math.min(W-24,ch*0.8); ch=cw*1.25;
    put(cp,W/2-cw/2,cTop,cw,ch);
    bh=Math.min(H*0.3,zone+20); bw=bh/BA; var bl=W*0.065, UP=22, bTop=H-30-UP-bh; put(bt,bl,bTop,bw,bh);   // UP (16 Dec, TJ): air between the bottle, the words and the collection panel peeking below them
    /* phone: the price bottle grows from its base until the top of the cap reaches the man's wrist, 54 percent down the
       couple video (the couple box is scaled 1.53 from its foot and dropped 29.5 percent of the screen) (TJ, 18 Nov) */
    var pspan=function(h){ var s=8.133*(h/BA)/1708, off=(h-960*s)*0.82; return [off+358*s, off+873*s]; };
    var ps0=pspan(bh), pyb=bTop+ps0[1], pch=cp.offsetHeight, wrist=cp.offsetTop+pch-1.53*pch+0.295*H+0.54*1.53*pch;
    var pk=(pyb-wrist)/(ps0[1]-ps0[0]);
    if(pk>1){ var pcx=bl+bw/2; bh*=pk; bw=bh/BA; bl=pcx-bw/2; bTop=pyb-pspan(bh)[1]; put(bt,bl,bTop,bw,bh); }
    tx.style.fontSize=Math.max(22,Math.min(30,W*0.072)).toFixed(1)+"px";
    /* phone: the text group sits in the middle of the screen, as wide as its widest line (the button), words left aligned to it (TJ, 18 Nov) */
    /* (TJ, 27 Nov) the bottle owns the left, the block owns the right: it sits centred in the space right of the bottle, at least 14px from it
       (the bottle's picture is 0.89 of its box wide, centred) and 16px from the right edge; if it will not fit, the type gets a little smaller */
    var bR=bl+bw*0.945, room=W-16-(bR+14); tx.style.width="auto"; tx.style.maxWidth=room+"px"; tx.style.left="0px"; var tw=tx.offsetWidth;
    for(var fq=0;fq<12&&tw>room&&parseFloat(tx.style.fontSize)>16;fq++){ tx.style.fontSize=(parseFloat(tx.style.fontSize)-1)+"px"; tw=tx.offsetWidth; }
    tx.style.left=(bR+14+Math.max(0,(room-tw)/2)).toFixed(1)+"px"; tx.style.top=(H-40-UP-tx.offsetHeight).toFixed(1)+"px";
    var fy=cTop+ch*0.36, ttop=parseFloat(tx.style.top), sh=Math.max(120,(ttop-14-fy)/(1-HS.HY)); sh=Math.min(sh*1.25,H*0.6); HFY=fy;
    sh*=0.72; HS.set(W-0.5*sh*HS.AR, fy, sh, W*0.42, fy+ch*0.02);   // (TJ, 29 Nov) phone: a smaller sprayer, nozzle at the same height, half of it off the right edge
    put(mi[0],-W*0.15,cTop,W*1.3,ch*1.1); put(mi[1],-W*0.2,H*0.6,W*0.8,H*0.35); put(mi[2],W*0.5,H*0.08,W*0.6,H*0.3);
  }
  /* "Smell Expensive" stays on one line: shrink the headline until it fits beside the sprayer (TJ, 18 Nov) */
  var hh=tx.querySelector(".hh"), hs=hh&&hh.querySelector("span");
  if(hs){ hh.style.fontSize=""; var edge=W/H>=0.9?$("heroSprayer").getBoundingClientRect().left:W, room=edge-tx.getBoundingClientRect().left-12, fs=parseFloat(getComputedStyle(hh).fontSize);
    for(var k=0;k<30&&hs.getBoundingClientRect().width>room&&fs>14;k++){ fs-=1; hh.style.fontSize=fs+"px"; } }
}
/* one breath drives everything in the hero (9.4 s): the couple breathe in 0 to .46 and out to 1 (frames picked from their video); the mist holds to .62. The sprayer puffs at .90.
   The background is the lab's "Pattern in mist" at TJ's Settings 4 (16 Nov): the embossed master pattern rippling like a curtain,
   smoke rolling out of the spray hole across the couple to the far edge, each burst thinning away as it rises. The sprayer
   is drawn inside the same picture so the plume leaves the hole in front of it. Built from fragrance-project/lab/background-lab. */
var HS=(function(){
  var SET={emb:.09,sc:.94,sm:.54,sp:.77,ang:35,rip:.40,rf:1.4,lo:.26,hi:.28,plu:.9,gr:.02};   /* Settings 4 */ var SM_PHONE=.98;   /* phones get more smoke, 0.98 (TJ, 19 Nov) */
  var cv=$("heroSpray"), sp=$("heroSprayer"), T0=performance.now(), PER=9367, last=0, Fd=0, Rs=0, Pf=0;
  var AR=562/1339, HX=0.352, HY=0.026;            // sprayer image shape (width over height) and where its spray hole sits in it
  var SRC=[.9,.5], FACE=[.5,.5], SPRR=[0,0,0,0], FADE=0, cw=1, chh=1;
  var gl=cv.getContext("webgl",{premultipliedAlpha:false}), U={}, ok=!!gl;
  var VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  var FS=`precision highp float;
uniform vec2 R; uniform float T,B,S,F,PF,plu,lo,hi,K,BI,RISE,ang,rip,rf,uEmb,uGrain,uSmoke,uScale,patA; uniform vec2 src,face; uniform vec4 sprR; uniform float uFade; uniform sampler2D pat,spr;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
float segd(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float along(vec2 p,vec2 a,vec2 b){vec2 ba=b-a;return clamp(dot(p-a,ba)/dot(ba,ba),0.,1.);}
float H(vec2 q){return texture2D(pat,q).r;}
void main(){
  vec2 uv=gl_FragCoord.xy/R; float asp=R.x/R.y; vec2 p=vec2(uv.x*asp,uv.y);
  vec2 s=vec2(src.x*asp,src.y), f=vec2(face.x*asp,face.y); vec2 d=normalize(f-s);
  vec2 na=vec2(cos(ang),sin(ang));   // the chosen direction: light bands and the curtain ripple travel along it
  vec3 blue=vec3(.067,.420,.620), deep=vec3(.040,.290,.450), cream=vec3(.949,.918,.812), gold=vec3(.96,.80,.48);
  float LV=mix(lo,hi,S);   // the plume's level: 'quietest' between puffs, 'brightest' right after a puff
  vec3 col=mix(deep,blue,.55+.45*uv.y);
  // a slow moving light in the blue (visible gradient): two soft glows that drift with the flow and swell on the breath in
  float g1=fbm(p*.7-d*F*.6+vec2(0.,T*.01)), g2=fbm(p*.9+vec2(3.1,7.7)-d*F*.4);
  col=mix(col,vec3(.16,.55,.74),smoothstep(.35,.8,g1)*(.55+.35*B));
  col=mix(col,deep*.85,smoothstep(.45,.85,g2)*.5);
  col+=vec3(.95,.85,.6)*.10*B*exp(-pow(length(p-f)/.35,2.));
  // flow field: everything drifts from the sprayer towards the couple; F is the distance flowed so far, RISE the lift on the breath out
  vec2 fp=p-d*F+vec2(0.,-RISE)+vec2(BI*3.7,BI*1.3);   // each burst gets its own fresh smoke shapes
  // the life of one burst (K: 0 at the puff, 1 just before the next): it rolls out of the nozzle, rises, thins into wisps and is gone
  float uB=dot(p-s,d), front=2.6*smoothstep(0.,.5,K);
  float born=smoothstep(front+.02,front-.18,uB);                       // only where this burst has reached so far
  float fade=1.-smoothstep(.55,.97,K);                                  // dissipates during the rise on the breath out
  float erode=.42*smoothstep(.45,1.,K);                                 // breaks into thinner and thinner wisps as it goes
  vec2 q=vec2(fbm(fp*1.6),fbm(fp*1.6+vec2(5.2,1.3)));
  vec2 r=vec2(fbm(fp*1.6+3.5*q+vec2(1.7,9.2)),fbm(fp*1.6+3.5*q+vec2(8.3,2.8)));
  float sm=fbm(fp*1.6+3.*r);
  // the stream: a widening ribbon from the hole to the faces, strongest just after a puff
  // the stream runs from the hole, past the couple, right across to the far edge (TJ, 16 Nov), widening as it goes
  vec2 e2=s+d*3.;
  float ab=max(dot(p-s,d),0.), w=.04+.2*min(ab/length(f-s),1.)+.06*max(ab-length(f-s),0.), band=exp(-pow(segd(p,s,e2)/w,2.));
  // the smoke of the current burst
  float dens=smoothstep(.32+erode,.8+erode*.4,sm)*(.35+band*1.6)*mix(lo*.25,hi,born*fade);
  float uN=dot(p-s,d); dens*=smoothstep(-.06,.12,uN);   // nothing upstream of the hole: the smoke only exists where the bottle has sent it
  dens*=uSmoke;
  // embossed pattern: the master pattern as a raised surface, lit from the top left
  // tiles repeat side by side; every other row is mirrored top to bottom, so every line that reaches the edge meets itself and carries on
  float ph=dot(p,na)*rf*6.2832 - F*9. + (fbm(p*.6+vec2(0.,T*.02))-.5)*2.;
  float fold=sin(ph), slope=cos(ph);
  vec2 pc=p + na*fold*rip*.014;                   // the pressed paper moves with the ripple, like a curtain
  vec2 pt=vec2(pc.x/(uScale*patA),pc.y/uScale); float rowk=floor(pt.y), mir=mod(rowk,2.)>.5?-1.:1.;
  vec2 pu=vec2(fract(pt.x), mir>0.? 1.-fract(pt.y) : fract(pt.y));
  float e=1.6/1024.;
  float hc=H(pu), hl=H(pu-vec2(e,0.)), hr=H(pu+vec2(e,0.)), hd=H(pu+vec2(0.,e)), hu=H(pu-vec2(0.,e));
  vec3 n=normalize(vec3((hl-hr)*2.2,(hd-hu)*2.2*mir,1.)+vec3(-na*slope*rip*.35,0.));
  vec3 L=normalize(vec3(-.6,.65,.75));
  float shade=dot(n,L)-L.z;
  float vis=.15+.8*dens;   // the pattern rises out of the paper where the smoke is
  col+=shade*uEmb*vis*.9;
  col*=1.+slope*rip*.06;                            // the folds themselves catch the light
  col=mix(col,cream,hc*smoothstep(.05,.5,dens)*.55);   // the smoke fills the pattern's lines as it passes
  col=mix(col,cream,clamp(dens,0.,1.)*.7);
  col+=gold*pow(clamp(dens,0.,1.),3.)*.18;
  // the sprayer, drawn here so the plume can sit in front of it
  vec2 suv=vec2((uv.x-sprR.x)/sprR.z, 1.-(uv.y-sprR.y)/sprR.w);
  if(suv.x>0.&&suv.x<1.&&suv.y>0.&&suv.y<1.){vec4 bc=texture2D(spr,suv); bc.a*=1.-uFade*smoothstep(.45,.92,suv.y); col=mix(col,bc.rgb,bc.a);}
  // the plume: born at the hole, narrow and dense there, widening, swaying and thinning as it travels towards the couple
  vec2 rel=p-s, perp=vec2(-d.y,d.x); float u=dot(rel,d), v=dot(rel,perp);
  v+=sin(u*6.-T*.9)*.025*u+(fbm(vec2(u*3.-PF*3.,T*.1))-.5)*.09*u;
  float pw=.004+.16*pow(max(u,0.),.85), cr=exp(-pow(v/pw,2.));
  float len=.18+.55*S, alongE=smoothstep(-.004,.012,u)*exp(-max(u,0.)/len);
  float turb=fbm(vec2(u*7.-PF*7.,v/(pw+.001)*1.2)+vec2(0.,T*.05));
  float pl=alongE*cr*smoothstep(.25,.75,turb+.15)*1.2*LV*plu;
  col=mix(col,cream,clamp(pl,0.,1.)*.75);
  col+=vec3(1.,.95,.85)*.22*S*hi*plu*exp(-pow(length(rel)/.012,2.));   // a soft breath of light at the hole on each puff
  col*=1.-.18*pow(length(uv-.5)*1.25,2.);
  col+=(h21(gl_FragCoord.xy+fract(T*7.)*97.)-.5)*uGrain;
  gl_FragColor=vec4(col,1.);
}`;
  var SPOK=false;   // (16 Dec) the gold sprayer is left out until its picture has arrived; before, its space showed as a black block
  function sh(k,s){var o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
  function tex(unit,src,fmt){var tx=gl.createTexture(),im=new Image();im.onload=function(){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tx);
    gl.texImage2D(gl.TEXTURE_2D,0,fmt,fmt,gl.UNSIGNED_BYTE,im);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0); if(unit===1) SPOK=true;};im.src=A(src);}
  if(ok){ try{
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
    var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var al=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
    ["R","T","B","S","F","PF","plu","lo","hi","K","BI","sprR","spr","RISE","ang","rip","rf","uEmb","uGrain","uSmoke","uScale","patA","src","face","pat","uFade"].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
    if(PAGE==="home"){ tex(0,"img/hero-pattern.webp?v=2",gl.LUMINANCE); tex(1,"img/hero-sprayer.webp?v=2",gl.RGBA); }   // (12 Dec) the hero only shows on Home
    sp.style.visibility="hidden";                 // the shader draws the sprayer; the plain image stays only as the fallback
  }catch(e){ ok=false; } }
  function breath(ph){ var e=function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};
    return ph<.45?e(ph/.45):ph<.62?1:1-e((ph-.62)/.38); }
  function coupleTime(q){ var T=q*PER/1000;          /* bloom 0 to 4.04 s, a breath of stillness, then the exhale clip */
    if(T<4.3) return Math.min(T,4.0);
    return Math.min(9.04, 4.0417+(T-4.3)); }
  function stream(ph){var x=(ph+.1)%1;return x<.08?x/.08:Math.exp(-(x-.08)*3.2);}   // jumps up at the puff (.90), fades over the breath
  function set(left,holeY,h,fx,fy){
    var w=h*AR, top=holeY-HY*h;
    sp.style.left=left.toFixed(1)+"px"; sp.style.top=top.toFixed(1)+"px"; sp.style.width=w.toFixed(1)+"px"; sp.style.height=h.toFixed(1)+"px";
    SPRR=[left/W,1-(top+h)/H,w/W,h/H]; SRC=[(left+HX*w)/W,1-holeY/H]; FACE=[fx/W,1-fy/H]; FADE=W/H<0.9?1:0;
    /* (TJ, 29 Nov) phone: the sprayer is its own picture, layered in front of the couple (on some phone shapes they overlap it);
       the background shader stops drawing it there. The computer keeps it inside the shader. */
    var ph=W/H<0.9; if(ok){ sp.style.visibility=ph?"visible":"hidden"; if(ph) SPRR=[-2,-2,.001,.001]; }
    var d=ph?0.75:Math.min(1.5,window.devicePixelRatio||1); cv.width=Math.round(W*d);   /* (20 Dec 2026) phones draw the smoke at 0.75: the soft mist looks the same and scrolling stays smooth (32 to 56 fps measured) */ cv.height=Math.round(H*d); if(ok) gl.viewport(0,0,cv.width,cv.height);
  }
  function tick(now){
    requestAnimationFrame(tick);
    if(hero.style.visibility==="hidden"||HFZ){ last=now; return; }   // hidden, or held still under the spray
    var dt=Math.min(.05,(now-(last||now))/1000); last=now;
    var c=RM?0.5:(now-T0)/PER, ph=c-Math.floor(c), b=breath(ph), s=stream(ph);
    var cp=$("heroCouple"), cv2=$("coupleVid");
    if(cp){ var pc=W/H>=0.9?[179,58.5]:[153,29.5];   /* size %, drop % of screen height: computer, phone (TJ, 17 Nov) */
      cp.style.transform="translate(0,"+(pc[1]*H/100).toFixed(1)+"px) scale("+(pc[0]/100)+")"; }
    if(cv2&&cv2.readyState>=1){ var vt=coupleTime(ph); if(Math.abs(cv2.currentTime-vt)>0.02) cv2.currentTime=vt; }
    if(cp&&cv2&&cv2.readyState>=2&&cv2.src.indexOf("blob:")===0&&!cp.classList.contains("vok")) cp.classList.add("vok");
    if(!ok) return;
    if(!RM){ var inh=ph<.45||ph>=.9, exh=ph>=.62&&ph<.9;
      Fd+=dt*SET.sp*(inh? .05+.18*s : exh? .015:.02); Rs+=dt*SET.sp*(exh? .03:.004); Pf+=dt*SET.sp*(.04+.25*s); }
    gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,RM?0:(now-T0)/1000);gl.uniform1f(U.B,b);gl.uniform1f(U.S,s);gl.uniform1f(U.F,Fd);gl.uniform1f(U.PF,Pf);
    gl.uniform1f(U.plu,SET.plu);gl.uniform1f(U.K,((ph-.9)%1+1)%1);gl.uniform1f(U.BI,Math.floor(c+.1));gl.uniform1f(U.lo,SET.lo);gl.uniform1f(U.hi,SET.hi);
    if(SPOK) gl.uniform4f(U.sprR,SPRR[0],SPRR[1],SPRR[2],SPRR[3]); else gl.uniform4f(U.sprR,-2,-2,.001,.001);gl.uniform1i(U.spr,1);gl.uniform1f(U.RISE,Rs);gl.uniform1f(U.uFade,FADE);
    gl.uniform1f(U.ang,SET.ang*Math.PI/180);gl.uniform1f(U.rip,SET.rip);gl.uniform1f(U.rf,SET.rf);gl.uniform1f(U.uEmb,SET.emb);gl.uniform1f(U.uGrain,SET.gr);gl.uniform1f(U.uSmoke,mq.matches?SM_PHONE:SET.sm);
    gl.uniform1f(U.uScale,SET.sc);gl.uniform1f(U.patA,1024/1598);gl.uniform2f(U.src,SRC[0],SRC[1]);gl.uniform2f(U.face,FACE[0],FACE[1]);
    gl.uniform1i(U.pat,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  requestAnimationFrame(tick);
  return {set:set, AR:AR, HY:HY};
})();
sizeHero(); placeTag(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ sizeHero(); fitBottle(); placeTag(); });   // the tag widths are final once the fonts are in (TJ, 27 Nov)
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
function endFly(){ NV.fly=false; NV.hold=false; NV.zf=0; HFZ=false; NV.hero=0; hero.style.opacity=0; hero.style.visibility="hidden"; heroB.style.visibility="";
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
      NV.q.length=0; flyOff(); heroB.style.visibility=""; if(NV.inT) NV.at=NV.tgt; NV.inT=false; NV.busy=false; NV.next=null;
      if(target===NV.at){ setCap(target); var b0=NV.bA; NV.busy=true;
        NV.q.push({d:0.25, f:function(k){ NV.bA=b0+(1-b0)*k; }});
        NV.q.push({d:0, start:function(){ NV.busy=false; }}); return; }
    } else { NV.next=target; setCap(target); return; }
  }
  if(target===NV.at) return;
  if(NV.at<0 && target>=0){ NV.hold=true; HFZ=true; }   // the couple freeze the instant a number is tapped on Home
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
    q.push({d:0.35, start:function(){ if(NV.fly||NV.hold) endFly(); r0=canvasRect(); heroB.style.visibility="hidden"; },
            f:function(k){ flyAt(r0,k); NV.bA=1-k; }});
    q.push({d:0.9, f:function(k){ var e=ease(k); NV.hero=e; flyAt(lerpR(r0,heroRect(),e),1); },
            end:function(){ flyOff(); heroB.style.visibility=""; NV.hero=1; }});
  } else {
    var b2b=from>=0;
    if(from<0){                                  // from Home: the price bottle flies to the centre over Home, which stays (TJ, 4 Dec)
      q.push({d:0.6, start:function(){ h0=heroRect(); heroB.style.visibility="hidden"; NV.bA=0; NV.under=-1; NV.hero=1;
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
            end:function(){ flyOff(); if(!NV.hold) heroB.style.visibility=""; NV.bA=1; }});   // Home's own bottle stays away while Home shows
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
  NV.zf=1; NV.bA=0; tgt=posOf(target,0); heroB.style.visibility="hidden";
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
    want(i); want(nx,"low"); want(pv,"low");   // its scene, and the scents either side for the chevrons
    notesFirst(i,2.5); notesFirst(nx,4.5); notesFirst(pv,4.5); }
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
function playTop(){ if(PAGE==="home") return; if(!wSide() || !whlP) return; var j=mod(Math.round((whlT!==null?whlT:wGet())/whlP),NB); if(j!==SK.cur) go(j); }   // computer: Enter plays the middle number
/* (TJ, 3 Dec) a link ending in #number (as sent in the WhatsApp message) opens straight onto that scent */
function openFromHash(){ if(PAGE==="home" || PAGE==="scent") return; var m=(location.hash||"").match(/^#(\d+)/); if(!m) return; var j=-1; BL.forEach(function(b,k){ if(String(b.n)===m[1]) j=k; }); if(j>=0 && j!==SK.cur) go(j); }
setTimeout(openFromHash,1200);   // not on "load": the page's video can hold that back for a long time
window.addEventListener("hashchange",openFromHash);

// About (TJ, 19 Nov): not a pop-up but a page, the counterpart of the hero. It rises up from the bar and fills the screen above
// it, with nothing to scroll: everything is laid out to fit, and shrunk a little to fit a small screen. Phones get tabs.
// Opening it from a blend sends that blend home behind it, so Home or any number afterwards plays from the hero as usual.
function closeAbout(){}   /* (12 Dec) About is its own page (about/), so the panel and its code are gone */

// nothing scrolls: wheel, swipe and keys only move the notes pop-up, which scrolls inside itself
function inScroller(el){ return el && el.closest && (el.closest("#veil .pin") || el.closest("#pill .whl") || el.closest("#menu")); }
window.addEventListener("wheel",function(e){ if(PAGE!=="home" && !inScroller(e.target)) e.preventDefault(); },{passive:false});   // (13 Dec) Home scrolls down to the collection grid
window.addEventListener("touchmove",function(e){ if(PAGE!=="home" && !inScroller(e.target)) e.preventDefault(); },{passive:false});
window.addEventListener("keydown",function(e){
  if(PAGE==="home" || document.documentElement.classList.contains("menu-open")) return;   // (12 Dec) no wheel on Home; the menu has its own keys
  if(inScroller(document.activeElement)) return;
  if(SCENT && e.key===" " && /^(BUTTON|A)$/.test((document.activeElement||{}).tagName||"")) return;
  if([" ","PageDown","PageUp","ArrowDown","ArrowUp","Home","End"].indexOf(e.key)>=0) e.preventDefault();
  if(SCENT){ if(e.key==="ArrowRight"||e.key==="ArrowLeft"){ e.preventDefault(); slidePage(e.key==="ArrowRight"?1:-1); } return; }
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){ e.preventDefault(); turnDial(e.key==="ArrowRight"?1:-1); }
  var ae=document.activeElement;
  if(e.key==="Enter" && !(ae && /^(BUTTON|A|INPUT)$/.test(ae.tagName))){ e.preventDefault(); playTop(); }
});
window.addEventListener("scroll",function(){ if(PAGE!=="home" && window.scrollY) window.scrollTo(0,0); });
var capShown=0, liftShown=0, outShown=0, panelGate=0, lastTime=0, lastI=-2, key="", sv=0;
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
function realBottle(i){ if(!SBOTS[i]){ var im=SBOTS[i]=new Image(); im.decoding="async"; im.onload=function(){ key=""; bDrawn=""; }; im.src=ROOT+"img/scent-bottle-"+SLUGS[i]+".webp?v=1"; } return SBOTS[i]; }
if(SCENT){ SCAP=new Image(); SCAP.decoding="async"; SCAP.onload=function(){ key=""; bDrawn=""; }; SCAP.src=ROOT+"img/collection-cap.webp?v=44";   // same ?v as GRID_V (src/data/site.ts), so the cached copy is reused 
  setTimeout(function(){ LG.warm(); },2500); }   // the other labels, ready for the chevrons
/* LIVE GLASS (16 Dec 2026, TJ): the scent bottle is drawn fresh each time it moves or the scene behind it does. The 3D bottle was
   measured once: how each point of the glass bends what is behind it (glass-bend), and how much gets through, how thick the juice is,
   the shine, and the outline (glass-layers). Here the real picture behind the bottle is bent through that, tinted by the juice, then the
   shine, the printed label and the cap go on top. While the pop-up forms, the glass shows the frosted panel instead. */
var LG=(function(){
  var gl=null, cv=null, prog, U={}, ready=0, dead=false, tex={}, labels={}, sc=mk(2,2), bl=mk(2,2), grid=null, done="", capC=mk(320,413), capKey="", TN=window.__glass||{};
  var JUICE=[[.995,.984,.862],[.995,.992,.855],[.995,.974,.847],[.857,.467,.004],[.995,.920,.526],[.857,.435,.004],[1,1,1]];   // share of light left after the thickest part, same order as SLUGS
  var BODY=["#F8F1D2","#F8F1D2","#F8F1D2","#E2B53C","#F5E8B0","#E2B53C","#EEF0EC"];   // the juice colours TJ approved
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
   "float L(float n){return texture(lay,vec2((n+clamp(q.x,.004,.996))/5.,q.y)).r;}",
   "vec3 behind(vec2 s,float l){vec2 t=s/scr;vec3 c=textureLod(scn,t,l).rgb,b=texture(blr,t).rgb;",
   " return lin(mix(c,b,v));}",
   "void main(){float m=L(4.);if(m<.004){o=vec4(0.);return;}",
   " vec2 b=texture(bend,q).rg;float T=L(0.);T*=T;T=mix(pow(T,1.7),T,smoothstep(.8,.95,T));float a=L(1.);a*=a;float d=L(2.)*1.25;float s=L(3.);s*=s;",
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
  function im(u,f){ var i=new Image(); i.decoding="async"; i.onload=function(){ try{ f(i); }catch(e){ dead=true; } key=""; bDrawn=""; }; i.onerror=function(){ dead=true; key=""; }; i.src=ROOT+"img/"+u; }
  function T(n,wrap){ var t=tex[n]=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,wrap||gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,wrap||gl.CLAMP_TO_EDGE]].forEach(function(a){ gl.texParameteri(gl.TEXTURE_2D,a[0],a[1]); }); return t; }
  function mip(){ gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR); }
  function init(){
    cv=document.createElement("canvas"); gl=cv.getContext("webgl2",{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true}); if(!gl){ dead=true; return; }
    cv.addEventListener("webglcontextlost",function(){ dead=true; key=""; bDrawn=""; });
    prog=gl.createProgram(); [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].forEach(function(a){ var s=gl.createShader(a[0]); gl.shaderSource(s,a[1]); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(prog,s); });
    gl.linkProgram(prog); if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){ dead=true; return; } gl.useProgram(prog);
    var b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); var p=gl.getAttribLocation(prog,"p"); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
    ["bend","lay","lab","scn","blr","pic","scr","juice","body","amL","amR","v","shine","glow","warm","lift","soft","deep","clr"].forEach(function(n){ U[n]=gl.getUniformLocation(prog,n); });
    ["bend","lay","lab","scn","blr"].forEach(function(n,k){ gl.uniform1i(U[n],k); });
    T("scn",gl.MIRRORED_REPEAT); T("blr",gl.MIRRORED_REPEAT);
    im("glass-bend.webp?v=1",function(i){    // two halves side by side: the coarse and the fine part of each number
      var w=i.naturalWidth/2, h=i.naturalHeight, c=mk(w*2,h), x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(i,0,0); var d=x.getImageData(0,0,w*2,h).data, f=new Float32Array(w*h*4);
      for(var r=0;r<h;r++) for(var k=0;k<w;k++){ var A=(r*w*2+k)*4, B=A+w*4, o=(r*w+k)*4; f[o]=(d[A]*16+d[B]/16)/4095; f[o+1]=(d[A+1]*16+d[B+1]/16)/4095; f[o+3]=1; }
      T("bend"); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.FLOAT,f); ready++; });
    im("glass-layers.webp?v=2",function(i){ T("lay"); gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,i); mip(); ready++; });
  }
  function label(i){ if(labels[i]===undefined){ labels[i]=0; im("glass-label-"+SLUGS[i]+".webp?v=1",function(m){ labels[i]=T("lab"+i); gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,m); mip(); }); } return labels[i]; }
  function put(n,c){ gl.bindTexture(gl.TEXTURE_2D,tex[n]); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c); }
  function scene(i){                          // the picture behind, sharp and as the frosted panel shows it
    var ps=PS[i]; if(!ps||!SC[i].width||SC[i].width<3) return false; var k=i+"|"+ps.done, veil=getComputedStyle(document.documentElement).getPropertyValue("--veil"); k+=veil; if(k===done) return true;
    var f=Math.min(1,(mq.matches?900:1400)/Math.max(W,H)), w=Math.round(W*f), h=Math.round(H*f);
    if(sc.width!==w||sc.height!==h){ sc.width=w; sc.height=h; } var x=sc.getContext("2d"); x.drawImage(SC[i],0,0,w,h); put("scn",sc); mip();
    var bw=Math.max(24,Math.round(W/10)), bh=Math.max(24,Math.round(H/10)); bl.width=bw; bl.height=bh; x=bl.getContext("2d"); x.imageSmoothingQuality="high";
    if(FILTER_OK){ x.filter="blur(1.6px)"; x.drawImage(sc,-2,-2,bw+4,bh+4); x.filter="none"; } else { var m=mk(Math.max(8,bw>>2),Math.max(8,bh>>2)); m.getContext("2d").drawImage(sc,0,0,m.width,m.height); x.drawImage(m,0,0,bw,bh); }
    x.fillStyle=veil||"rgba(255,248,232,.42)"; x.fillRect(0,0,bw,bh); put("blr",bl);
    if(!grid||grid.k!==i+"|"+W+"|"+H+veil){ var g=mk(16,10), y=g.getContext("2d",{willReadFrequently:true}); y.imageSmoothingQuality="high"; y.drawImage(bl,0,0,16,10); grid={k:i+"|"+W+"|"+H+veil,p:y.getImageData(0,0,16,10).data};   // frosted light
      y.drawImage(sc,0,0,bw,bh,0,0,1,1); var z=mk(48,30), zx=z.getContext("2d"); zx.imageSmoothingQuality="high"; zx.drawImage(sc,0,0,48,30); y.drawImage(z,0,0,16,10); grid.s=y.getImageData(0,0,16,10).data; }
    done=k; return true; }
  function light(x,y,v){ var gx=Math.max(0,Math.min(14.99,x/W*16-.5)), gy=Math.max(0,Math.min(8.99,y/H*10-.5)), a=gx|0, b=gy|0, fx=gx-a, fy=gy-b, r=[0,0,0];
    for(var c=0;c<3;c++) [[0,0],[1,0],[0,1],[1,1]].forEach(function(q){ var n=((b+q[1])*16+a+q[0])*4+c; r[c]+=(q[0]?fx:1-fx)*(q[1]?fy:1-fy)*(grid.s[n]*(1-v)+grid.p[n]*v)/255; }); return r; }
  return {draw:function(ctx,bx,by,k,i){       // bx, by, k: where the old 377 x 633 picture of the bottle sat and its scale
      if(dead) return false; if(!gl) init(); if(dead) return false; var lb=label(i); if(ready<2||!lb||!ok(SCAP)) return false; if(!scene(i)) return false;
      var K=k*.7913, px=bx+38.8*k, py=by+41.8*k, pw=377*K, ph=633*K, tr=ctx.getTransform().a||1, cw=Math.min(1000,Math.max(60,Math.round(pw*tr*1.6))), ch=Math.round(cw*633/377);
      if(cv.width!==cw||cv.height!==ch){ cv.width=cw; cv.height=ch; } gl.viewport(0,0,cw,ch);
      var on=pop.t>0.0005&&pop.i===i, v=on?ease(rng(pop.t,0.86,1)):0, cy=py+ph*.6, wL=light(px-pw*.3,cy,v), wR=light(px+pw*1.3,cy,v);
      ["bend","lay"].forEach(function(n,q){ gl.activeTexture(gl.TEXTURE0+q); gl.bindTexture(gl.TEXTURE_2D,tex[n]); });
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,lb); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D,tex.scn); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D,tex.blr); gl.activeTexture(gl.TEXTURE5);
      gl.uniform4f(U.pic,px,py,pw,ph); gl.uniform2f(U.scr,W,H); gl.uniform3fv(U.juice,JUICE[i].map(function(c){return Math.max(.0008,c)})); gl.uniform3fv(U.amL,wL); gl.uniform3fv(U.amR,wR);
      gl.uniform3fv(U.body,rgbOf(BODY[i]).map(function(c){return c/255})); gl.uniform1f(U.v,v); gl.uniform1f(U.shine,TN.shine||1); var tu=TUNE[SLUGS[i]]||TUNE0; gl.uniform1f(U.glow,tu[0]*((1-v)*(W/H<0.9&&PGLOW[SLUGS[i]]||1)+v*(tu[6]||1))); gl.uniform1f(U.warm,tu[1]); gl.uniform1f(U.lift,tu[2]); gl.uniform1f(U.soft,tu[3]); gl.uniform1f(U.deep,tu[5]); gl.uniform1f(U.clr,tu[7]||.6); gl.uniform3fv(U.juice,JUICE[i].map(function(c){return Math.pow(Math.max(.0008,c),tu[4])}));
      gl.drawArrays(gl.TRIANGLES,0,3);
      // the cap takes on the scene's light: a little of its colour overall, and each side from what stands beside it
      var kk=[wL,wR].map(function(c){return c.map(function(q){return Math.round(q*40)}).join()}).join("|");
      if(kk!==capKey){ capKey=kk; var x=capC.getContext("2d"); x.globalCompositeOperation="copy"; x.drawImage(SCAP,0,0,320,413);
        var f=function(c,a){ var m=Math.max(c[0],c[1],c[2],.05); return "rgb("+c.map(function(q){return Math.round(255*(1-a+a*q/m))}).join()+")"; }, G=x.createLinearGradient(0,0,320,0); G.addColorStop(0,f(wL,.38)); G.addColorStop(1,f(wR,.38));
        x.globalCompositeOperation="multiply"; x.fillStyle=G; x.fillRect(0,0,320,413);
        G=x.createLinearGradient(0,0,320,0); var g=function(c,a){ return "rgba("+c.map(function(q){return Math.round(255*q)}).join()+","+a+")"; }; G.addColorStop(0,g(wL,.26)); G.addColorStop(.2,g(wL,0)); G.addColorStop(.8,g(wR,0)); G.addColorStop(1,g(wR,.26));
        x.globalCompositeOperation="screen"; x.fillStyle=G; x.fillRect(0,0,320,413);
        x.globalCompositeOperation="destination-in"; x.drawImage(SCAP,0,0,320,413); }
      // a soft shadow all round, a little lower than the bottle, so it stands clear of the picture behind it
      var cw2=377*k*.306, lm=(wL[0]+wR[0])*.15+(wL[1]+wR[1])*.295+(wL[2]+wR[2])*.055, sh=(1-.45*v)*(1-.62*Math.min(1,Math.max(0,(lm-.12)/.4))), sk=[0,1,2].map(function(q){return Math.round(255*.28*(wL[q]+wR[q])/2)}).join(); ctx.save(); ctx.shadowColor="rgba("+sk+","+(.62*sh*ctx.globalAlpha).toFixed(3)+")"; ctx.shadowBlur=ph*.13*tr; ctx.shadowOffsetY=ph*.03*tr;
      ctx.drawImage(capC,bx+377*k*.344,by+633*k*.035,cw2,cw2*413/320); ctx.drawImage(cv,px,py,pw,ph); ctx.restore(); ctx.drawImage(cv,px,py,pw,ph);
      return true; }, cap:capC, off:function(){ return dead; }, warm:function(){ if(gl&&!dead) SLUGS.forEach(function(x,i){ label(i); }); }};
})();
function drawRealBottle(ctx,x,y,w,h,lift,i){   // lift: 0 the cap sits on the bottle, 1 it is lifted clear; i: which scent
  if(!ok(SCAP)) return false;
  var s=w/854, k=239*s/508, bx=x+427*s-187.5*k, by=y+436*s-530*k, cw=377*k*0.306, ch=cw*413/320;
  var f=bottleIn(), a0=ctx.globalAlpha; ctx.globalAlpha=a0*f; by-=(1-f)*633*k*0.02;   // arrival: faded and slightly raised until settled
  var live=LG.draw(ctx,bx,by,k,i); if(!live){ if(!LG.off()){ ctx.globalAlpha=a0; return false; } var SBOT=realBottle(i); if(!ok(SBOT)){ ctx.globalAlpha=a0; return false; } ctx.drawImage(SBOT,bx,by,377*k,633*k); }   // a device that cannot draw the glass gets the flat picture
  ctx.drawImage(live?LG.cap:SCAP,bx+377*k*0.344,by+633*k*0.035-(lift||0)*ch*1.15,cw,ch);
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
  var ps=PS[i], o=PSPOT[SLUGS[i]]||{}, wd=wordOf(i), nb=ps?nameY(sceneY0(ps),ps.h,ps)+nameW(ps)*wd.h/wd.w:H*0.13;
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
  hero.style.opacity=h; hero.style.visibility=h<=0.001?"hidden":"visible";   // (4 Dec) from Home it stays at 1 until endFly
  hero.style.transform="translateY("+(-(1-h)*6)+"svh)";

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
  var bottleBase=L.y+SQ.base*L.s+14, ptop=H-panel.offsetHeight;
  L.lift=Math.min(0,ptop-12-bottleBase)*pa;
  panel.style.opacity=pa; panel.classList.toggle("on",pa>0.6);
  panel.style.transform="translate(-50%,"+((1-pa)*100)+"%)";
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
size(); onScroll(); cur=tgt; build(0); setCap(-1);
/* (12 Dec) the collection and every scent page open straight onto a scent, settled with its bottle, as a slide between pages lands */
if(START_J>=0){ NV.hero=0; hero.style.opacity=0; hero.style.visibility="hidden";
  NV.at=START_J; NV.tgt=START_J; NV.under=START_J; NV.bA=1; tgt=cur=posOf(START_J,T_REST); setCap(START_J);
  key=""; }
ADDR_READY=true;
requestAnimationFrame(frame);
window.__setScroll=function(v){tgt=cur=v};
window.__spray=function(){return {i:sp.i,state:sp.state,p:+sp.p.toFixed(2),cap:+capShown.toFixed(2),out:+outShown.toFixed(2)}};

window.addEventListener("popstate",function(){ var j=addrIndex(); if(j<0||PAGE==="home") return; if(SCENT&&SLIDE){ location.reload(); return; } ADDR_POP=true; try{ if(j!==SK.cur){ if(SCENT) slidePage(j>SK.cur?1:-1,j); else go(j); } else pageAddr(j); } finally { ADDR_POP=false; } });
})();
