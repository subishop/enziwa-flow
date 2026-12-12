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
  window.ENZ={ROOT:ROOT, CTA:CTA, SLUG:SLUG};
  var de=document.documentElement;

  /* every link written relative to its page is fixed to a full address now, so the menu and footer keep working
     after a scent page changes the address bar to another scent */
  function pinLinks(){ [].forEach.call(document.querySelectorAll("a[href]"),function(a){
    var h=a.getAttribute("href"); if(!h || /^(#|[a-z]+:)/i.test(h)) return; a.setAttribute("href",a.href); }); }

  /* the menu: a side panel that slides in from the right; closes with the X, Escape, a tap on the dim, or a link.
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

  function ready(){ pinLinks(); applyCta(); setupAbout(); }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ready); else ready();
})();
