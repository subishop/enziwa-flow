/* ENZIWA, The Collection grid (13 Dec 2026): the Home scroll switch, and the tap on a tile.
   Tap (about 1.6 s): the cap lifts off (frames of the 3D render, in img/tile-caplift.webp), a spray bursts from the pump
   using the site's own mist (filmed on black, laid on with screen, img/sheet-k8-w*.webp), the mist grows from the nozzle until it
   fills the screen, then the scent page opens. Other taps are ignored while it plays. Reduced motion: just go to the page.
   Coming back (back or forward cache) puts the tile as it was. */
(function(){
  var de=document.documentElement, page=document.body.getAttribute("data-page");
  if(page==="home"){
    de.classList.add("grid-scroll");
    var past=false;
    function chk(){ var p=window.scrollY>window.innerHeight*0.45; if(p!==past){ past=p; de.classList.toggle("past-hero",p); } }
    window.addEventListener("scroll",chk,{passive:true}); window.addEventListener("resize",chk); chk();
  }
  var still=window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- numbers that belong to the pictures (change them only with the pictures) ---- */
  var ROOT=(window.ENZ&&ENZ.ROOT)||"", VQ=(document.currentScript&&document.currentScript.src.split("?")[1])||"";
  var SPR={n:22, cols:6, rows:4};      // cap lift sheet: frames, columns, rows
  var NOZ={x:0.3854, y:0.1101};                   // the pump's spray hole as a share of the bottle picture (from the left, from the top)
  var MC={cols:10, per:50, cw:427, ch:240, ax:213.5, ay:110, f0:24, f1:118};   // mist sheets: cell, where the nozzle sits in a cell, frames used
  var T={lift:520, mist:340, total:1600};         // ms: cap lift length, mist starts, whole tap
  var CREAM="242,234,207";

  function ease(x){ x=x<0?0:x>1?1:x; return x*x*(3-2*x); }
  function rng(x,a,b){ return (x-a)/(b-a); }

  /* ---- pictures, fetched once and early so the tap never waits ---- */
  var sprite=null, mist=[], warmed=false;
  function warm(){
    if(warmed) return; warmed=true;
    sprite=new Image(); sprite.decoding="async"; sprite.src=ROOT+"img/tile-caplift.webp"+(VQ?"?"+VQ:"");
    for(var i=0;i<3;i++){ var im=new Image(); im.decoding="async"; im.src=ROOT+"img/sheet-k8-w"+i+".webp"; mist.push(im); }
  }
  if("requestIdleCallback" in window) requestIdleCallback(warm,{timeout:3000}); else setTimeout(warm,1500);
  document.addEventListener("pointerover",function(e){ if(e.target.closest && e.target.closest("a.tile")) warm(); },{passive:true});
  document.addEventListener("touchstart",warm,{passive:true});
  function ready(im){ return im && im.complete && im.naturalWidth>0; }

  /* ---- the tap ---- */
  var busy=false, cur=null;
  function clean(){
    if(cur){ if(cur.raf) cancelAnimationFrame(cur.raf);
      ["cv","veil","lift"].forEach(function(k){ if(cur[k]&&cur[k].parentNode) cur[k].parentNode.removeChild(cur[k]); });
      if(cur.bottle) cur.bottle.style.visibility=""; }
    cur=null; busy=false;
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest && e.target.closest("a.tile"); if(!a) return;
    if(e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || still) return;
    e.preventDefault();
    if(busy) return;                                  // a tap is already playing: ignore this one
    play(a);
  });
  function play(a){
    warm(); busy=true;
    var pic=a.querySelector(".t-pic"), bottle=a.querySelector(".t-bottle"); if(!pic||!bottle){ location.href=a.href; return; }
    var vw=document.documentElement.clientWidth||innerWidth, vh=innerHeight;
    var br=bottle.getBoundingClientRect();
    var nx=br.left+NOZ.x*br.width, ny=br.top+NOZ.y*br.height;       // nozzle on screen (px)
    // cap lift: a layer the same size and spot as the bottle but taller, so the cap can rise out of the tile
    var lift=null, useLift=ready(sprite);
    if(useLift){
      lift=document.createElement("span"); lift.className="t-lift"; lift.setAttribute("aria-hidden","true");
      lift.style.transform=getComputedStyle(bottle).transform;     // same hover offset as the bottle
      pic.appendChild(lift); setFrame(lift,0); bottle.style.visibility="hidden";
    }
    // mist (screen blended canvas) and the soft veil that finishes the fill
    var cv=document.createElement("canvas"); cv.width=vw; cv.height=vh; cv.className="tap-mist"; cv.setAttribute("aria-hidden","true");
    var veil=document.createElement("div"); veil.className="tap-veil"; veil.setAttribute("aria-hidden","true");
    document.body.appendChild(cv); document.body.appendChild(veil);
    var cx=cv.getContext("2d");
    var bw=br.width;
    var s0=Math.max(0.25,0.55*bw/260);                                 // the first puff is about as wide as the bottle
    var far=Math.max(Math.hypot(nx,ny),Math.hypot(vw-nx,ny),Math.hypot(nx,vh-ny),Math.hypot(vw-nx,vh-ny));
    // the clip's frame is 854 x 480 at scale 1, the nozzle sits at (427, 220) in it: grow until the clip covers the screen from the nozzle
    var s1=Math.max(1.1*Math.max(nx,vw-nx)/427, 1.1*ny/220, 1.1*(vh-ny)/260, s0*3);
    var st={cv:cv,veil:veil,lift:lift,bottle:bottle,raf:0,t0:0,done:false};
    cur=st;
    function step(){
      if(cur!==st) return;
      var now=performance.now(); if(!st.t0) st.t0=now;
      var t=now-st.t0;
      if(lift){ var u=rng(t,0,T.lift); u=u<0?0:u>1?1:u; setFrame(lift,Math.round(u*(SPR.n-1))); }
      drawMist(t);
      var q=rng(t,1000,1560), r=Math.max(1,far*2.3*ease(q));       // the veil: a soft cream cloud growing from the nozzle until it covers everything
      veil.style.opacity=q>0?"1":"0";
      if(q>0){ var P="rgba("+CREAM+","; veil.style.backgroundImage="radial-gradient(circle at "+nx.toFixed(1)+"px "+ny.toFixed(1)+"px,"+P+"1) 0,"+P+".92) "+(r*0.3).toFixed(1)+"px,"+P+".55) "+(r*0.55).toFixed(1)+"px,"+P+".2) "+(r*0.78).toFixed(1)+"px,"+P+"0) "+r.toFixed(1)+"px)"; }
      if(t>=T.total){ go(); return; }
      st.raf=requestAnimationFrame(step);
    }
    function drawMist(t){
      cx.clearRect(0,0,vw,vh);
      var m=rng(t,T.mist,T.total); if(m<=0) return; m=Math.min(1,m);
      var f=Math.round(MC.f0+(MC.f1-MC.f0)*m), sh=Math.min(2,Math.floor(f/MC.per)), k=f-sh*MC.per, im=mist[sh];
      if(!ready(im)) return;
      var s=s0*Math.pow(s1/s0,(1-Math.pow(1-Math.min(1,rng(t,T.mist,1300)),2)));
      var dw=MC.cw*2*s, dh=MC.ch*2*s, dx=nx-MC.ax*2*s, dy=ny-MC.ay*2*s;
      cx.globalCompositeOperation="source-over";
      cx.globalAlpha=0.9*ease(rng(t,T.mist,T.mist+140));
      cx.drawImage(im,(k%MC.cols)*MC.cw,Math.floor(k/MC.cols)*MC.ch,MC.cw,MC.ch,dx,dy,dw,dh);
      // soft edges: the cloud fades out toward the border of the clip, whatever its size
      cx.globalAlpha=1; cx.globalCompositeOperation="destination-in";
      var R=0.5*Math.hypot(dw,dh)*0.96, g=cx.createRadialGradient(dx+dw/2,dy+dh/2,R*0.45,dx+dw/2,dy+dh/2,R);
      g.addColorStop(0,"rgba(0,0,0,1)"); g.addColorStop(1,"rgba(0,0,0,0)");
      cx.fillStyle=g; cx.fillRect(0,0,vw,vh);
      cx.globalCompositeOperation="source-over";
    }
    function go(){ if(st.done) return; st.done=true; location.href=a.href; }
    st.raf=requestAnimationFrame(step);
    // if the page is in a hidden tab the frames never run: go on by the clock
    setTimeout(function(){ if(cur===st && !st.done && (!st.t0 || performance.now()-st.t0>=T.total)) go(); },T.total+2500);
  }
  function setFrame(el,i){
    var c=i%SPR.cols, r=Math.floor(i/SPR.cols);
    el.style.backgroundPosition=(SPR.cols>1?c/(SPR.cols-1)*100:0)+"% "+(SPR.rows>1?r/(SPR.rows-1)*100:0)+"%";
  }
  // back or forward from the scent page: put the tile as it was
  window.addEventListener("pageshow",function(ev){ if(ev.persisted || busy) clean(); });
})();
