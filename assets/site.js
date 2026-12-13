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

  /* the logo flight (13 Dec 2026, TJ): leaving Home the big logo shrinks and glides into the small centred logo while the page
     fades to brand blue; the next page fades in from blue with its logo turning from cream to its own colour. Clicking the small
     logo flies it back up to full size on Home. Runs in every browser; none of it with reduced motion. */
  var BLUE="#116B9E", CREAM="#F2EACF", KEY="enzLogo", EASE="cubic-bezier(.65,0,.25,1)", FLY_MS=780;
  var still=window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HOME=document.body && document.body.getAttribute("data-page")==="home";
  function store(v){ try{ v==null?sessionStorage.removeItem(KEY):sessionStorage.setItem(KEY,v); }catch(e){} }
  function stored(){ try{ return sessionStorage.getItem(KEY); }catch(e){ return null; } }
  function veil(under){ var v=document.createElement("div"); v.id="enzVeil"; if(under) v.className="under"; document.body.appendChild(v); return v; }
  function bigLogo(){ return document.querySelector("#hero .word svg"); }
  function smallLogo(){ return document.querySelector("#topbar .tb-logo i"); }
  function flyer(r){ var src=bigLogo()||document.querySelector("svg[aria-label=ENZIWA]"), w=document.createElement("div"); w.id="enzFly";
    if(src) w.appendChild(src.cloneNode(true)); else { w.style.background="currentColor"; }
    w.style.width=r.width+"px"; w.style.height=r.height+"px"; w.style.transform="translate("+r.left+"px,"+r.top+"px)";
    document.body.appendChild(w); return w; }
  function heroShowing(){ var h=document.getElementById("hero"), s=bigLogo(); if(!h||!s) return false;
    var cs=getComputedStyle(h), r=s.getBoundingClientRect();
    return cs.visibility!=="hidden" && parseFloat(cs.opacity)>0.5 && r.width>4 && r.bottom>0 && r.top<innerHeight; }
  function isHomeUrl(u){ var p=u.href.split("#")[0].split("?")[0]; return p===ROOT || p===ROOT+"index.html"; }
  function leaveHome(url){
    var s=bigLogo(), t=smallLogo(); if(!s||!t) return false;
    var a=s.getBoundingClientRect(), b=t.getBoundingClientRect(); if(b.width<4) return false;
    if(de.classList.contains("menu-open")) closeMenu();
    var f=flyer(a), city=document.getElementById("heroCity"), v=veil(false);
    s.parentNode.style.visibility="hidden";
    f.animate([{transform:"translate("+a.left+"px,"+a.top+"px) scale(1)"},
               {transform:"translate("+b.left+"px,"+b.top+"px) scale("+(b.width/a.width)+","+(b.height/a.height)+")"}],
              {duration:FLY_MS,easing:EASE,fill:"forwards"});
    if(city) city.animate([{opacity:1},{opacity:0}],{duration:280,fill:"forwards"});
    v.animate([{opacity:0},{opacity:1}],{duration:520,delay:180,easing:"ease-in",fill:"forwards"});
    store("in"); setTimeout(function(){ location.href=url; },FLY_MS+20);
    return true;
  }
  function goHome(url){
    var t=smallLogo(); if(!t) return false; var r=t.getBoundingClientRect(); if(r.width<4) return false;
    if(de.classList.contains("menu-open")) closeMenu();
    veil(true).animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-in",fill:"forwards"});
    store("out"); setTimeout(function(){ location.href=url; },330);
    return true;
  }
  window.addEventListener("click",function(e){
    if(still || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a=e.target.closest && e.target.closest("a[href]"); if(!a || a.target==="_blank" || a.hasAttribute("download")) return;
    var u; try{ u=new URL(a.getAttribute("href"),location.href); }catch(x){ return; }
    if(u.origin!==location.origin || u.href.indexOf(ROOT)!==0) return;
    if(u.href.split("#")[0]===location.href.split("#")[0]) return;
    var done=false;
    if(HOME && !isHomeUrl(u) && heroShowing()) done=leaveHome(u.href);
    else if(!HOME && isHomeUrl(u)) done=goHome(u.href);
    if(done){ e.preventDefault(); e.stopPropagation(); }
  },true);
  /* arriving: fade in from blue; on a page, the logo turns from cream to its own colour; on Home, the logo grows into place */
  function arrive(){
    var how=stored(); store(null); if(!how || still) return;
    if(how==="in" && !HOME){
      var v=veil(true), l=document.querySelector("#topbar .tb-logo");
      if(l){ l.style.color=CREAM; l.offsetWidth; requestAnimationFrame(function(){ requestAnimationFrame(function(){
        l.style.transition="color .9s ease"; l.style.color=""; setTimeout(function(){ l.style.transition=""; },950); }); }); }
      v.animate([{opacity:1},{opacity:0}],{duration:650,delay:60,easing:"ease-out",fill:"forwards"}).onfinish=function(){ v.remove(); };
    }
    if(how==="out" && HOME){
      var v2=veil(false); de.classList.add("enz-hold");   /* the small logo stays showing on the blue until the flight starts */
      var fly=function(){ var s=bigLogo(), t=smallLogo();
      var a=t&&t.getBoundingClientRect(), b=s&&s.getBoundingClientRect();
      if(!a||!b||a.width<4||b.width<4){ de.classList.remove("enz-hold"); v2.animate([{opacity:1},{opacity:0}],{duration:500,fill:"forwards"}).onfinish=function(){ v2.remove(); }; return; }
      var f=flyer(a), word=s.parentNode, city=document.getElementById("heroCity"); de.classList.remove("enz-hold");
      word.style.visibility="hidden"; if(city) city.style.opacity="0";
      f.animate([{transform:"translate("+a.left+"px,"+a.top+"px) scale(1)"},
                 {transform:"translate("+b.left+"px,"+b.top+"px) scale("+(b.width/a.width)+","+(b.height/a.height)+")"}],
                {duration:FLY_MS,easing:EASE,fill:"forwards"}).onfinish=function(){
        word.style.visibility=""; f.remove();
        if(city){ city.style.transition="opacity .5s ease"; city.style.opacity=""; } };
      v2.animate([{opacity:1},{opacity:0}],{duration:600,delay:120,easing:"ease-out",fill:"forwards"}).onfinish=function(){ v2.remove(); }; };
      /* the Home scene is built by assets/scenes.js, which runs just after this file */
      /* Home is heavy: for a second or so after it shows, the browser is busy building the scenes and any animation played then
         is never seen. So the blue screen holds with the small logo in place until frames run smoothly (or 3 s pass), then it flies. */
      var smooth=function(){ var last=0, good=0, t0=performance.now();
        (function tick(now){ if(last && now-last<34) good++; else good=0; last=now;
          if(good>=6 || now-t0>3000) fly(); else requestAnimationFrame(tick); })(t0); };
      if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",function(){ requestAnimationFrame(smooth); }); else requestAnimationFrame(smooth);
    }
  }
  arrive();
  /* coming back with the browser's Back button: clear any flight left on screen */
  window.addEventListener("pageshow",function(e){ if(!e.persisted) return;
    [].forEach.call(document.querySelectorAll("#enzFly,#enzVeil"),function(n){ n.remove(); });
    var s=bigLogo(); if(s) s.parentNode.style.visibility=""; var c=document.getElementById("heroCity"); if(c){ c.getAnimations&&c.getAnimations().forEach(function(x){x.cancel();}); } });

  function ready(){ pinLinks(); applyCta(); setupAbout(); }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ready); else ready();
})();
