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
  var SLUG={2:"tamu-orchard",3:"velvet-zawadi",13:"ruby-oba",31:"oud-panga",34:"omeya-dew",36:"timbila-truffle-royale",37:"sabo-silk"};
  window.ENZ={ROOT:ROOT, CTA:CTA, SLUG:SLUG, frameD:0};
  var de=document.documentElement;

  /* every link written relative to its page is fixed to a full address now, so the menu and footer keep working
     after a scent page changes the address bar to another scent */
  function pinLinks(){ [].forEach.call(document.querySelectorAll("a[href]"),function(a){
    var h=a.getAttribute("href"); if(!h || /^(#|[a-z]+:)/i.test(h)) return; a.setAttribute("href",a.href); }); }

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

  /* About as its own page: nothing scrolls, so its box is shrunk to fit the window; phones get two tabs */
  function fitAbout(){ var about=document.getElementById("shop"); if(!about) return;
    var ain=about.querySelector(".ain"), box=about.querySelector(".abox"); ain.style.transform="translate(-50%,-50%)";
    var k=Math.min(1,(box.clientWidth-8)/ain.offsetWidth,(box.clientHeight-8)/ain.offsetHeight);
    ain.style.transform="translate(-50%,-50%) scale("+k.toFixed(4)+")"; }
  function setupAbout(){ var about=document.getElementById("shop"); if(!about) return;
    var tabs=[].slice.call(about.querySelectorAll(".atabs button"));
    tabs.forEach(function(t){ t.onclick=function(){
      tabs.forEach(function(x){ x.classList.toggle("on",x===t); x.setAttribute("aria-selected",x===t); });
      [].forEach.call(about.querySelectorAll(".apane"),function(pn){ pn.classList.toggle("on",pn.dataset.p===t.dataset.t); });
      fitAbout(); }; });
    fitAbout(); window.addEventListener("resize",fitAbout);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitAbout); }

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

  /* (16 Dec 2026, TJ) phones: a round WhatsApp button fixed in the bottom right corner of every page, in the page's own colours. On a scent
     the message names that scent (read from the address, which follows the chevrons). Not on the quiz: its answers fill that corner. */
  function waFab(){
    if(/\/find-your-scent\//.test(location.pathname) || document.querySelector(".wa-fab")) return;
    var a=document.createElement("a"); a.className="wa-fab"; a.target="_blank"; a.rel="noopener"; a.setAttribute("aria-label","Message us on WhatsApp");
    a.innerHTML='<svg viewBox="4 4 24 24" aria-hidden="true"><path fill="currentColor" d="M19.11 17.21c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.46-.16-.01-.34-.01-.52-.01s-.48.07-.73.34c-.25.27-.95.93-.95 2.27s.98 2.64 1.11 2.82c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.25.18 1.72.11.52-.08 1.6-.66 1.83-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32zM16.02 5.33c-5.88 0-10.66 4.78-10.66 10.66 0 1.88.49 3.71 1.43 5.33L5.27 26.87l5.68-1.49c1.56.85 3.31 1.3 5.1 1.3h.01c5.87 0 10.65-4.78 10.65-10.66 0-2.85-1.11-5.53-3.12-7.54-2.01-2.01-4.69-3.15-7.57-3.15zm0 19.52h-.01c-1.59 0-3.15-.43-4.51-1.23l-.32-.19-3.35.88.89-3.27-.21-.34c-.89-1.41-1.36-3.04-1.36-4.71 0-4.89 3.98-8.86 8.87-8.86 2.37 0 4.6.92 6.27 2.6 1.67 1.68 2.6 3.91 2.59 6.28 0 4.89-3.98 8.84-8.86 8.84z"/></svg>';
    function set(){ var m=location.pathname.match(/\/scents\/([a-z-]+)/), t="Hi ENZIWA, I have a question.";
      if(m) t="Hi ENZIWA, I'd like to know more about "+m[1].split("-").map(function(w){return w.charAt(0).toUpperCase()+w.slice(1)}).join(" ")+".\n"+ROOT+"scents/"+m[1]+"/";
      a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(t); }
    ["pointerdown","focus","click"].forEach(function(e){ a.addEventListener(e,function(v){ set(); if(v.type==="click") v.stopPropagation(); }); });
    set(); document.body.appendChild(a); }

  function ready(){ waFab(); pinLinks(); applyCta(); setupAbout(); requestAnimationFrame(homeLogo); }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ready); else ready();
})();
