/* the GitHub copy stays out of search engines; houseofenziwa.com is the real site (17 Dec 2026) */
if(/(^|\.)(github\.io|workers\.dev)$/.test(location.hostname)){ var nx=document.createElement("meta"); nx.name="robots"; nx.content="noindex"; document.head.appendChild(nx); }
/* ENZIWA, shared by every page (12 Dec 2026): where the site lives, the one call to action setting, the menu, About fitting,
   and the WhatsApp order buttons. Load it before assets/scenes.js. */
(function(){
  var me=document.currentScript, src=me?me.src:location.href;
  /* the site's root, worked out from this file's own address, so it is right at any depth and on any host
     (subishop.github.io/enziwa-flow/ today, houseofenziwa.com/ later) */
  var ROOT=src.replace(/assets\/site\.js.*$/,"");
  /* ONE place for every call to action: the Home button, the bar and pop-up buttons on each scent, and About.
     mode "list": until the January release they all say label and go to url (the scent quiz, which joins the Priority List).
     mode "order": they go back to Order on WhatsApp with the message builder below. */
  var CTA={mode:"list", label:"Find your scent", url:ROOT+"find-your-scent/"};
  var SLUG={}; (window.ENZ_SCENTS||[]).forEach(function(s){ SLUG[s.n]=s.slug; });   /* scent number to slug, from src/data/scents.json (BaseLayout sets ENZ_SCENTS) */
  var ASSETS=window.ENZ_ASSETS||{};
  /* resolves an img/ or assets/ path against ROOT with its build-time content hash (?v=...) */
  function assetUrl(u){ if(typeof u!=="string" || !/^(?:img|assets)\//.test(u)) return u; var h=ASSETS[u]; return ROOT+u+(h?"?v="+h:""); }
  window.ENZ={ROOT:ROOT, CTA:CTA, SLUG:SLUG, url:assetUrl, frameD:0};
  var de=document.documentElement;

  /* every link (and favicon) written relative to its page is fixed to a full address now, so the menu, footer and tab icon
     keep working after a zero-reload handoff or a scent page changes the address bar to another depth */
  function pinLinks(){ [].forEach.call(document.querySelectorAll('a[href],link[rel*="icon"][href]'),function(el){
    var h=el.getAttribute("href"); if(!h || /^(#|[a-z]+:)/i.test(h)) return; el.setAttribute("href",el.href); }); }

  /* the menu: a side panel that slides in from the left; closes with the X, Escape, a tap on the dim, or a link.
     The page on screen is marked in it (a scent page changes its own address as you move between scents, so this runs on opening). */
  var lastFocus=null;
  function menuEl(){ return document.getElementById("menu"); }
  function markMenu(m){ var here=location.pathname.replace(/index\.html$/,"");
    [].forEach.call(m.querySelectorAll("a[href]"),function(a){ if(a.origin!==location.origin) return;
      if(a.pathname.replace(/index\.html$/,"")===here) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); }); }
  function openMenu(){ var m=menuEl(); if(!m) return; lastFocus=document.activeElement; markMenu(m); m.removeAttribute("hidden");
    m.offsetWidth; de.classList.add("menu-open"); m.setAttribute("aria-hidden","false");
    var b=document.getElementById("menuBtn"); if(b) b.setAttribute("aria-expanded","true");
    var x=document.getElementById("menuX"); if(x) x.focus(); }
  function closeMenu(){ var m=menuEl(); if(!m || !de.classList.contains("menu-open")) return; de.classList.remove("menu-open"); m.setAttribute("aria-hidden","true");
    var b=document.getElementById("menuBtn"); if(b) b.setAttribute("aria-expanded","false");
    setTimeout(function(){ if(!de.classList.contains("menu-open")) m.setAttribute("hidden",""); },380);
    if(lastFocus && lastFocus.focus) lastFocus.focus(); }
  window.ENZ.closeMenu=closeMenu;
  document.addEventListener("keydown",function(e){
    if(!de.classList.contains("menu-open")) return;
    if(e.key==="Escape"){ e.preventDefault(); e.stopImmediatePropagation(); closeMenu(); return; }
    if(e.key==="Tab"){ var m=menuEl(), f=[].slice.call(m.querySelectorAll("a[href],button")); if(!f.length) return;
      var i=f.indexOf(document.activeElement);
      if(e.shiftKey && i<=0){ e.preventDefault(); f[f.length-1].focus(); } else if(!e.shiftKey && i===f.length-1){ e.preventDefault(); f[0].focus(); } }
  },true);


  /* WhatsApp ordering (18 Nov, kept for mode "order"): every order button opens a chat with the message written for them.
     A scent's message links back to that scent's own page (scents/<slug>/). */
  var WA="256773344075";   /* ENZIWA business WhatsApp (TJ, 18 Nov) */
  var ORDER=CTA.mode==="order";
  function applyCta(){
    de.classList.toggle("cta-order",ORDER);
    [].forEach.call(document.querySelectorAll("#heroCta,#pillWa,.order,#aboutCta,[data-cta]"),function(el){
      el.setAttribute("href",CTA.url); el.textContent=ORDER?(el.classList.contains("order")?"Order":"Order on WhatsApp"):CTA.label; }); }
  function msg(k){
    if(k==="samples") return "Hi ENZIWA, I'm interested in ordering samples.\n"+ROOT;
    if(k==="gifts") return "Hi ENZIWA, I'm interested in ordering gifts.\n"+ROOT;
    var n=String(k||"").match(/^\s*(\d+)/);
    return "Hi ENZIWA, I'm interested in ordering.\n"+ROOT+(n&&SLUG[n[1]]?"scents/"+SLUG[n[1]]+"/":"");
  }
  function go(k){ window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg(k)),"_blank","noopener"); }
  document.addEventListener("click",function(e){
    var t=e.target;
    if(t.closest && t.closest("#menuBtn")){ e.preventDefault(); e.stopPropagation(); openMenu(); return; }
    if(t.closest && t.closest("#menuX,#menuDim")){ e.preventDefault(); e.stopPropagation(); closeMenu(); return; }
    if(t.closest && t.closest("#menu")){ e.stopPropagation(); if(t.closest("a[href]")) setTimeout(closeMenu,0); return; }
    if(!ORDER) return;   /* list mode: the buttons are plain links to CTA.url */
    var b=t.closest&&t.closest("[data-wa],.order,#heroCta,#aboutCta,[data-cta]"); if(!b) return;
    e.preventDefault(); e.stopPropagation();
    if(b.hasAttribute("data-wa")) return go(b.getAttribute("data-wa"));
    if(b.id==="heroCta"||b.id==="aboutCta"||b.hasAttribute("data-cta")) return go("");
    var inPop=b.closest("#veil"), n=document.getElementById(inPop?"pNum":"num"), nm=document.getElementById(inPop?"pName":"name");
    go(((n&&n.textContent.trim())+" "+(nm&&nm.textContent.trim())).trim());
  },true);
  /* a page shown again from the back/forward cache never keeps the menu open */
  window.addEventListener("pageshow",function(e){ if(e.persisted && de.classList.contains("menu-open")){ de.classList.remove("menu-open"); var m=menuEl(); if(m) m.setAttribute("hidden",""); } });

  /* the Home logo shrinks with the scroll (13 Dec 2026, TJ): the big ENZIWA on the hero is drawn by a fixed copy that follows the
     page; as you scroll down it shrinks and glides into the small centred logo in the header, where it then stays (a tap there
     takes you back to the top). KAMPALA fades as it goes. Scrolling back up reverses it. No animation between pages any more. */
  function homeLogo(){
    if(!document.body || document.body.getAttribute("data-page")!=="home") return;
    var word=document.querySelector("#hero .word"), svg=word&&word.querySelector("svg"), t=document.querySelector("#topbar .tb-logo i");
    var city=document.getElementById("heroCity"); if(!svg||!t) return;
    var f=document.createElement("a"); f.id="homeLogo"; f.href="#"; f.setAttribute("aria-label","ENZIWA, back to the top");
    f.appendChild(svg.cloneNode(true)); document.body.appendChild(f);
    f.addEventListener("click",function(e){ e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); });
    word.style.visibility="hidden";
    var queued=false;
    function place(){ queued=false;
      var a0=svg.getBoundingClientRect(), b=t.getBoundingClientRect(); if(a0.width<4||b.width<4) return;
      /* the stage shrinks a little during the frame dive (grid.js): measure the big logo's place as if it had not, so the logo itself does not drift */
      var sc=ENZ.frameScale||1, cx=innerWidth/2, cy=innerHeight/2;
      var a={left:cx+(a0.left-cx)/sc, top:cy+(a0.top-cy)/sc, width:a0.width/sc, height:a0.height/sc};
      var Dv=ENZ.frameD||innerHeight*0.55;   /* the frame dive on Home (grid.js) sets its own length, so logo and frame finish together */
      var k=Math.min(1,Math.max(0,(window.scrollY||0)/Dv)); k=k*k*(3-2*k);
      var sy=window.scrollY||0, top0=a.top+sy;   /* where the big logo sits with the page at the top: it stays put on screen while it shrinks */
      var x=a.left+(b.left-a.left)*k, y=top0+(b.top-top0)*k, w=a.width+(b.width-a.width)*k, h=a.height+(b.height-a.height)*k;
      f.style.transform="translate("+x+"px,"+y+"px)"; f.style.width=w+"px"; f.style.height=h+"px";
      f.classList.toggle("docked",k>=1); de.classList.toggle("hl-docked",k>=0.98);   /* the header fades in only once the logo has settled */
      if(city) city.style.opacity=String(Math.max(0,1-k*2.5));
      var gs=document.querySelector(".grid-sec"), gr=gs&&gs.getBoundingClientRect();
      de.classList.toggle("on-paper",!!gs&&gr.top<=46&&gr.bottom>46);
      de.classList.toggle("logo-dark",!!gs&&gr.top<y+h*0.5); }   /* dark logo once the paper panel's top edge has risen past it */
    function q(){ if(!queued){ queued=true; requestAnimationFrame(place); } }
    window.addEventListener("scroll",q,{passive:true}); window.addEventListener("resize",q);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(q);
    window.addEventListener("load",q); place(); setTimeout(q,300); }

  /* (16 Dec 2026, TJ) phones: a WhatsApp button fixed in the bottom right corner of every page. On a scent
     the message names that scent (read from the address, which follows the chevrons). Not on the quiz: its answers fill that corner. */
  function waFab(){
    if(/\/find-your-scent\//.test(location.pathname) || document.querySelector(".wa-fab")) return;
    var a=document.createElement("a"); a.className="wa-fab"; a.target="_blank"; a.rel="noopener"; a.setAttribute("aria-label","Message us on WhatsApp");
    a.innerHTML='<svg viewBox="62 56 252 252" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M86 246 65 305 127 286A121 121 0 1 0 86 246ZM132 266 95 277 106 241A103 103 0 1 1 132 266Z"/><path fill="currentColor" d="M129 151C133 140 140 128 150 124 155 122 160 125 164 131L176 146C179 150 178 154 174 157L165 164C161 167 161 171 164 177 172 190 186 202 200 209 204 211 208 210 210 206L216 195C219 190 223 189 228 191L249 204C255 208 256 213 252 218 247 226 240 233 234 239 232 240 228 240 225 239 201 234 177 222 160 207 144 192 133 172 129 151Z"/></svg>';
    function set(){ var m=location.pathname.match(/\/scents\/([a-z-]+)/), t="Hi ENZIWA, I have a question.";
      if(m) t="Hi ENZIWA, I'd like to know more about "+m[1].split("-").map(function(w){return w.charAt(0).toUpperCase()+w.slice(1)}).join(" ")+".\n"+ROOT+"scents/"+m[1]+"/";
      a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(t); }
    ["pointerdown","focus","click"].forEach(function(e){ a.addEventListener(e,function(v){ set(); if(v.type==="click") v.stopPropagation(); }); });
    set(); document.body.appendChild(a); }

  /* (17 Dec 2026, TJ) the offer pop-up: once, after 20 seconds of looking around, and not again for 14 days. Never on the quiz or the
     privacy and terms pages, never over the menu, a scent's pop-up or a recording, and never for someone who has already joined.
     Add ?popup=1 to any address to see it straight away. Words and timing are all here.
     It offers two choices: join the Priority List straight away (the form alone, find-your-scent/?join=1) or take the one minute scent quiz. */
  function offerPop(){
    var WAIT=20, REST=14, PIC=assetUrl("img/offer-sabo-silk"+(matchMedia("(max-width:700px)").matches?"-phone":"")+".webp"), test=/[?&]popup=1/.test(location.search), mem=function(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } };
    if(/\/(find-your-scent|privacy|terms)\//.test(location.pathname)) return;
    if(!test && (mem("enziwa-joined") || Date.now()-(+mem("enziwa-offer")||0) < REST*864e5)) return;
    var seen=0, box=null, back=null;
    function busy(){ return document.readyState!=="complete" || document.hidden || de.classList.contains("menu-open") || de.classList.contains("popgoal") || !!document.querySelector(".tale-open,.lsn.on,#shop button.on"); }
    function close(){ if(!box) return; var b=box; box=null; mem("enziwa-offer",Date.now()); b.classList.remove("in"); document.removeEventListener("keydown",key,true);
      setTimeout(function(){ b.remove(); },320); if(back&&back.focus) back.focus({preventScroll:true}); }
    function key(e){ if(e.key==="Escape"){ e.preventDefault(); e.stopImmediatePropagation(); close(); return; }
      if(e.key==="Tab"){ var f=box.querySelectorAll("a,button"), i=[].indexOf.call(f,document.activeElement); e.preventDefault(); f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus(); return; }
      e.stopImmediatePropagation(); }   /* the arrow keys do not move the scene behind it */
    function open(){ back=document.activeElement; mem("enziwa-offer",Date.now());
      box=document.createElement("div"); box.className="offer"; box.setAttribute("role","dialog"); box.setAttribute("aria-modal","true"); box.setAttribute("aria-labelledby","offerH");
      box.innerHTML='<div class="o-dim"></div><div class="o-card" tabindex="-1"><button type="button" class="o-x" aria-label="Close"><i></i><i></i></button>'+
        '<div class="o-pic"><img src="'+PIC+'" alt="Sabo Silk, 50 ml"></div>'+
        '<div class="o-txt"><h2 id="offerH">Join our Priority List</h2><p>Be first for discounts, offers and new releases.</p>'+
        '<a class="o-go" href="'+ROOT+'find-your-scent/?join=1">Join the list</a>'+
        '<div class="o-or">OR</div><p>Take our one minute scent quiz to find out which of our scents suits you best.</p>'+
        '<a class="o-alt" href="'+CTA.url+'">Take the quiz</a></div></div>';
      box.addEventListener("click",function(e){ e.stopPropagation(); if(e.target.closest(".o-x,.o-dim")) close(); });
      ["wheel","touchmove","pointerdown","touchstart"].forEach(function(n){ box.addEventListener(n,function(e){ e.stopPropagation(); if((n==="wheel"||n==="touchmove")&&e.cancelable) e.preventDefault(); },{passive:false}); });
      document.body.appendChild(box); box.offsetWidth; box.classList.add("in"); document.addEventListener("keydown",key,true); box.querySelector(".o-card").focus({preventScroll:true}); }
    var t=setInterval(function(){ if(busy()) return; if(!seen) new Image().src=PIC; if(++seen>=(test?1:WAIT)){ clearInterval(t); open(); } },1000);
  }

  function ready(){ offerPop(); waFab(); pinLinks(); applyCta(); requestAnimationFrame(homeLogo); }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ready); else ready();
})();
