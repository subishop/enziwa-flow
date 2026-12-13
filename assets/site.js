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

  /* the logo flight (13 Dec 2026, TJ): leaving Home the big logo turns into perfume mist that settles into the small centred logo while
     the page fades to brand blue; the next page fades in from blue with its logo turning from cream to its own colour. Clicking the small
     logo flies it back up to full size on Home. Runs in every browser; none of it with reduced motion. */
  var BLUE="#116B9E", CREAM="#F2EACF", KEY="enzLogo";
  var still=window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HOME=document.body && document.body.getAttribute("data-page")==="home";
  function store(v){ try{ v==null?sessionStorage.removeItem(KEY):sessionStorage.setItem(KEY,v); }catch(e){} }
  function stored(){ try{ return sessionStorage.getItem(KEY); }catch(e){ return null; } }
  function veil(under){ var v=document.createElement("div"); v.id="enzVeil"; if(under) v.className="under"; document.body.appendChild(v); return v; }
  function bigLogo(){ return document.querySelector("#hero .word svg"); }
  function smallLogo(){ return document.querySelector("#topbar .tb-logo i"); }
  /* the ink (13 Dec 2026, TJ, after the Ink Headline idea on 21st.dev, written here from scratch): the logo that is leaving
     bleeds out like ink spreading in water, its edges running and a pooled rim spreading as it fades; the logo that is arriving
     soaks in as a soft stain with a darker pooled rim, then dries into the crisp logo as the rim fades. No dots: everything is
     drawn from the logo's real outline by the graphics card, so it stays smooth and sharp on any screen. */
  var MIST_MS=1750, OUT_MS=1150, IN_AT=450, IN_MS=1300;
  var TW=2320, TH=954, LW=1800, LH=434, PX=260, PY=260;
  function inkMasks(){ if(inkMasks.m) return inkMasks.m;
    var path=document.querySelector("#hero .word svg path"); if(!path) return null;
    var m=document.createElement("canvas"); m.width=TW; m.height=TH; var x=m.getContext("2d");
    x.fillStyle="#fff"; x.translate(PX,PY); x.scale(LW/817.72,LH/197); x.fill(new Path2D(path.getAttribute("d")),"evenodd");
    /* two blurred copies: medium and very soft, so the logo can go gradually out of focus into vapour */
    function blurred(f,r,passes,peak){ var w=Math.ceil(TW/f), h=Math.ceil(TH/f), b=document.createElement("canvas"); b.width=w; b.height=h;
      var y=b.getContext("2d"); y.drawImage(m,0,0,w,h);
      var id=y.getImageData(0,0,w,h), d=id.data, A=new Float32Array(w*h), T=new Float32Array(w*h), i, j, k, s, mx=0;
      for(i=0;i<w*h;i++) A[i]=d[i*4+3]/255;
      for(var pass=0;pass<passes;pass++){
        for(j=0;j<h;j++){ s=0; for(i=-r;i<w+r;i++){ if(i+r<w) s+=A[j*w+i+r]; if(i-r-1>=0) s-=A[j*w+i-r-1]; if(i>=0&&i<w) T[j*w+i]=s/(2*r+1); } }
        for(i=0;i<w;i++){ s=0; for(j=-r;j<h+r;j++){ if(j+r<h) s+=T[(j+r)*w+i]; if(j-r-1>=0) s-=T[(j-r-1)*w+i]; if(j>=0&&j<h) A[j*w+i]=s/(2*r+1); } } }
      for(i=0;i<w*h;i++) if(A[i]>mx) mx=A[i];
      for(i=0;i<w*h;i++){ k=Math.min(255,Math.round(A[i]/mx*peak*255)); d[i*4]=d[i*4+1]=d[i*4+2]=k; d[i*4+3]=255; }
      y.putImageData(id,0,0); return b; }
    return (inkMasks.m={sharp:m, mid:blurred(3,2,2,0.8), soft:blurred(6,7,3,0.6)}); }
  var INK_FS="precision highp float;uniform sampler2D M,N,B;uniform vec4 rA,rB;uniform float pA,pB,T;uniform vec3 C;uniform vec2 V;"+
  "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}"+
  "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}"+
  "float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+17.1;a*=.5;}return s;}"+
  /* the logo goes out of focus (sharp, then medium, then very soft), breaks into wisps, drifts up and fades; arriving is the reverse */
  "float ink(vec2 fc,vec4 r,float p,float leaving){if(p<0.)return 0.;vec2 l=(fc-r.xy)/r.zw;"+
  "vec2 uv=(l*vec2("+LW+".,"+LH+".)+vec2("+PX+".,"+PY+".))/vec2("+TW+".,"+TH+".);"+
  "vec2 q=l*vec2(4.15,1.)*2.6;"+
  "float lv,al,wet;"+
  "if(leaving>.5){lv=2.*smoothstep(0.,.8,p);al=1.-smoothstep(.35,1.,p);wet=p;}"+
  "else{lv=2.*(1.-smoothstep(.05,.95,p));al=smoothstep(0.,.55,p);wet=1.-p;}"+
  "vec2 fl=vec2(T*.10,-T*.16);float n1=fb(q+fl),n2=fb(q*1.7-fl+5.2),n3=fb(q*1.7+fl+11.7);"+
  "vec2 d=vec2(n2-.5,n3-.5)*.05*wet+vec2(0.,-.035*wet*wet);"+
  "vec2 u=uv+d;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;"+
  "float s0=texture2D(M,uv+d*.4).r,s1=texture2D(N,u).r,s2=texture2D(B,uv+d*1.6).r;"+
  "float v=lv<1.?mix(s0,s1,lv):mix(s1,s2,lv-1.);"+
  "float wisp=mix(1.,.25+1.3*n1,smoothstep(.15,1.4,lv));"+
  "float edge=smoothstep(0.,.08,u.x)*smoothstep(1.,.92,u.x)*smoothstep(0.,.15,u.y)*smoothstep(1.,.85,u.y);"+
  "return clamp(v*wisp,0.,1.)*al*edge;}"+
  "void main(){vec2 fc=vec2(gl_FragCoord.x,V.y-gl_FragCoord.y);float a=max(ink(fc,rA,pA,1.),ink(fc,rB,pB,0.));gl_FragColor=vec4(C*a,a);}";
  function mist(A,B,up,done){
    var mk=inkMasks(); if(!mk){ done(); return null; }
    var dpr=Math.min(2,window.devicePixelRatio||1), vw=innerWidth, vh=innerHeight, cv=document.createElement("canvas");
    cv.id="enzMist"; cv.width=Math.round(vw*dpr); cv.height=Math.round(vh*dpr);
    var gl=cv.getContext("webgl",{premultipliedAlpha:true,alpha:true,antialias:false}); if(!gl){ done(); return null; }
    document.body.appendChild(cv);
    function sh(t,src){ var s=gl.createShader(t); gl.shaderSource(s,src); gl.compileShader(s); return s; }
    var pr=gl.createProgram(); gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,INK_FS)); gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){ cv.remove(); done(); return null; }
    gl.useProgram(pr); var bf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var al=gl.getAttribLocation(pr,"a"); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
    function tex(img,unit,name){ var t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(p){ gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE); });
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(pr,name),unit); }
    tex(mk.sharp,0,"M"); tex(mk.mid,1,"N"); tex(mk.soft,2,"B");
    var U={}; ["rA","rB","pA","pB","T","C","V"].forEach(function(k){ U[k]=gl.getUniformLocation(pr,k); });
    function rect(r){ return [r.left*dpr,r.top*dpr,r.width*dpr,r.height*dpr]; }
    gl.uniform3f(U.C,242/255,234/255,207/255); gl.uniform2f(U.V,cv.width,cv.height);
    gl.viewport(0,0,cv.width,cv.height); gl.clearColor(0,0,0,0);
    var t0=performance.now(), live=true;
    /* both logos ride one moving frame from where the leaving logo stands to where the arriving one lands, so the vapour
       travels and shrinks (or grows) on its way and the arriving logo condenses out of that same moving cloud */
    var ra=rect(A), rb=rect(B), TRAVEL=1500;
    function frame(now){ if(!live) return; var e=now-t0;
      var k=Math.min(1,e/TRAVEL); k=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
      var fr=[ra[0]+(rb[0]-ra[0])*k, ra[1]+(rb[1]-ra[1])*k, ra[2]+(rb[2]-ra[2])*k, ra[3]+(rb[3]-ra[3])*k];
      gl.uniform4fv(U.rA,fr); gl.uniform4fv(U.rB,fr);
      gl.uniform1f(U.pA,Math.min(1,e/OUT_MS)); gl.uniform1f(U.pB,e<IN_AT?-1:Math.min(1,(e-IN_AT)/IN_MS)); gl.uniform1f(U.T,e/1000);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      if(e<MIST_MS) requestAnimationFrame(frame); else { live=false; done(cv); } }
    requestAnimationFrame(frame);
    return cv; }
  function heroShowing(){ var h=document.getElementById("hero"), s=bigLogo(); if(!h||!s) return false;
    var cs=getComputedStyle(h), r=s.getBoundingClientRect();
    return cs.visibility!=="hidden" && parseFloat(cs.opacity)>0.5 && r.width>4 && r.bottom>0 && r.top<innerHeight; }
  function isHomeUrl(u){ var p=u.href.split("#")[0].split("?")[0]; return p===ROOT || p===ROOT+"index.html"; }
  function leaveHome(url){
    var s=bigLogo(), t=smallLogo(); if(!s||!t) return false;
    var a=s.getBoundingClientRect(), b=t.getBoundingClientRect(); if(b.width<4) return false;
    if(de.classList.contains("menu-open")) closeMenu();
    var city=document.getElementById("heroCity"), v=veil(false);
    if(city) city.animate([{opacity:1},{opacity:0}],{duration:350,fill:"forwards"});
    v.animate([{opacity:0},{opacity:1}],{duration:650,delay:120,easing:"ease-in",fill:"forwards"});
    store("in");
    var cv=mist(a,b,true,function(){ location.href=url; });
    s.parentNode.style.visibility="hidden";
    if(!cv) return false;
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
      var word=s.parentNode, city=document.getElementById("heroCity"); de.classList.remove("enz-hold");
      if(city) city.style.opacity="0";
      var cv=mist(a,b,false,function(c){
        word.style.visibility=""; word.animate([{opacity:0},{opacity:1}],{duration:380,easing:"ease-out"});
        if(c) c.animate([{opacity:1},{opacity:0}],{duration:420,fill:"forwards"}).onfinish=function(){ c.remove(); };
        if(city){ city.style.transition="opacity .6s ease"; city.style.opacity=""; } });
      if(cv) word.style.visibility="hidden";
      v2.animate([{opacity:1},{opacity:0}],{duration:800,delay:MIST_MS*0.5,easing:"ease-out",fill:"forwards"}).onfinish=function(){ v2.remove(); }; };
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
    [].forEach.call(document.querySelectorAll("#enzMist,#enzVeil"),function(n){ n.remove(); });
    var s=bigLogo(); if(s) s.parentNode.style.visibility=""; var c=document.getElementById("heroCity"); if(c){ c.getAnimations&&c.getAnimations().forEach(function(x){x.cancel();}); } });

  function ready(){ pinLinks(); applyCta(); setupAbout(); }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ready); else ready();
})();
