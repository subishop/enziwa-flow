/* ENZIWA, The Collection grid (13 Dec 2026): the Home scroll switch, and the tap on a tile.
   Tap (about 1.8 s): the cap lifts off (frames of the 3D render, in img/tile-caplift.webp), a spray bursts from the pump
   using the site's own mist (filmed on black, laid on with screen, img/sheet-k8-w*.webp). The scent's own scene is revealed inside
   and behind the mist, the way the scent pages reveal a scene: the site's reveal masks (img/sheet-k8-m.webp) plus a soft growth from the
   nozzle cut the scene picture, the mist is laid over it, and when the mist thins away the scene is on screen, framed exactly as the
   scent page frames its first screen. Then the scent page opens. Other taps are ignored while it plays. Reduced motion: just go to the page.
   Coming back (back or forward cache) puts the tile as it was. */
(function(){
  var de=document.documentElement, page=document.body.getAttribute("data-page");
  if(page==="home"){
    de.classList.add("grid-scroll");
    var past=false;
    function chk(){ var p=window.scrollY>window.innerHeight*0.45; if(p!==past){ past=p; de.classList.toggle("past-hero",p); } }
    window.addEventListener("scroll",chk,{passive:true}); window.addEventListener("resize",chk); chk();
    if(!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) frame();
  }
  /* The frame dive (13 Dec 2026, TJ): the first screen is the hero with the top edge of The Collection panel peeking up at the bottom.
     Scrolling pins the hero (the track is one screen plus the dive length D, see grid.css html.frame-on) while the panel rises and
     grows from 86 percent width to full width, the hero (its stage) behind it darkens and shrinks a little. All of it is read from the scroll
     position (transform, scale and opacity only), so scrolling back up reverses it. When p reaches 1 the panel is full screen with no
     transform left on it and the page scrolls on down the grid. The Home logo (site.js, homeLogo) uses the same D, so the logo
     settling into the header and the frame filling the screen are one move. Reduced motion: this never starts, the grid just stacks. */
  function frame(){
    var gs=document.querySelector(".grid-sec"), stage=document.getElementById("stage"), track=document.getElementById("track"), hero=document.getElementById("hero");
    if(!gs||!stage||!track||!hero) return;
    de.classList.add("frame-on");
    var dim=document.createElement("div"); dim.id="frameDim"; dim.setAttribute("aria-hidden","true"); document.body.appendChild(dim);
    var D=1, last=-1, queued=false, S0=0.86;
    function measure(){ D=Math.max(1,track.offsetHeight-stage.offsetHeight); if(window.ENZ) ENZ.frameD=D; }
    function upd(){ queued=false;
      var p=Math.min(1,Math.max(0,(window.scrollY||0)/D)); if(p===last) return; last=p;
      var live=p<1;
      gs.style.transform=live?"scale("+(S0+(1-S0)*p).toFixed(4)+")":"";
      gs.style.willChange=live?"transform":"";
      gs.style.borderRadius=live?(28*(1-p)).toFixed(1)+"px "+(28*(1-p)).toFixed(1)+"px 0 0":"";   /* rounded top corners while it is a frame (TJ) */
      dim.style.opacity=(0.55*p).toFixed(3);
      stage.style.scale=""; if(window.ENZ) ENZ.frameScale=1;   /* (13 Dec, TJ) the hero no longer shrinks: that showed a border round it; it only darkens */   /* the stage (not the hero) shrinks, so the blue page behind shows at its edges, not the scene canvas' cream */
      de.classList.toggle("frame-done",!live); }
    function q(){ if(!queued){ queued=true; requestAnimationFrame(upd); } }
    function re(){ measure(); last=-1; q(); }
    measure(); upd();
    window.addEventListener("scroll",q,{passive:true}); window.addEventListener("resize",re); window.addEventListener("load",re);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(re);
    window.addEventListener("pageshow",re);
  }
  var still=window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- numbers that belong to the pictures (change them only with the pictures) ---- */
  var ROOT=(window.ENZ&&ENZ.ROOT)||"", VQ=(document.currentScript&&document.currentScript.src.split("?")[1])||"";
  var SPR={n:22, cols:6, rows:4};      // cap lift sheet: frames, columns, rows
  var NOZ={x:0.5, y:0.06};   // (14 Dec) the spray starts at the top of the bottle in the wall picture                   // the pump's spray hole as a share of the bottle picture (from the left, from the top)
  var MC={cols:10, per:50, cw:427, ch:240, ax:213.5, ay:110, f0:24, f1:118};   // mist sheets: cell, where the nozzle sits in a cell, frames used
  var T={lift:520, mist:300, total:1800};         // ms: cap lift length, mist starts, whole tap
  var MK={cols:15, cw:214, ch:240, n:75};          // reveal mask sheet (sheet-k8-m.webp): columns, cell, frames
  /* The first-screen scene of each scent page. This mirrors BL in assets/scenes.js (layers, headW/head, zoom, zoomW, headGap, midX, keepR, fgd)
     and the name's width and height (WORDS), because the reveal frames the picture the same way the page does. Change them together.
     a: name width / height, wide and tall. sky/fg: picture files; fg "" is the empty placeholder. */
  var SC={
   "tamu-orchard":{a:[7313,712],
     wide:{w:3840,h:2143,headW:0.329,keepR:0.875,fgd:0.15,sky:"img/tamu-orchard-sky.webp?v=orchard1",fg:"img/tamu-orchard-fg.webp?v=orchard1"},
     tall:{w:1440,h:2560,head:0.400,sky:"img/tamu-orchard-sky-tall.webp?v=orchard1",fg:""}},
   "velvet-zawadi":{a:[7347,717],
     wide:{w:3455,h:1846,headW:0.232,sky:"img/velvet-zawadi-sky.webp?v=velvet2",fg:""},
     tall:{w:1880,h:3368,head:0.451,zoom:1.0,midX:0.53,sky:"img/velvet-zawadi-sky-tall.webp?v=velvet2",fg:""}},
   "ruby-oba":{a:[4374,712],
     wide:{w:4140,h:2343,headW:0.36,fgd:0.15,sky:"img/ruby-oba-sky.webp?v=carpet3",fg:"img/ruby-oba-fg.webp?v=carpet3"},
     tall:{w:1800,h:3400,head:0.412,sky:"img/ruby-oba-sky-tall.webp?v=carpet4",fg:""}},
   "oud-panga":{a:[5163,717],
     wide:{w:2048,h:1143,keepR:0.955,sky:"img/oud-panga-sky.webp?v=scarf3",fg:""},
     tall:{w:1080,h:2160,head:0.44,sky:"img/oud-panga-sky-tall.webp?v=scarf3",fg:""}},
   "omeya-dew":{a:[5525,717],
     wide:{w:2752,h:1536,sky:"img/omeya-dew-sky.webp",fg:"img/omeya-dew-fg.webp"},
     tall:{w:1536,h:2752,sky:"img/omeya-dew-sky-tall.webp",fg:"img/omeya-dew-fg-tall.webp"}},
   "timbila-truffle-royale":{a:[11710,712],at:[7595,1654],
     wide:{w:3584,h:2016,headW:0.30,zoomW:1.15,headGap:16,sky:"img/timbila-royale-sky.webp?v=royale1",fg:""},
     tall:{w:2178,h:4852,head:0.452,zoom:0.94,midX:0.4875,sky:"img/timbila-royale-sky-tall.webp?v=royale2",fg:""}},
   "sabo-silk":{a:[4499,725],
     wide:{w:3615,h:2067,headW:0.9,fgd:0.15,sky:"img/sabo-silk-sky.webp?v=wide2",fg:"img/sabo-silk-fg.webp?v=cut1"},
     tall:{w:2144,h:3072,head:0.421,zoom:1.0,midX:0.541,sky:"img/sabo-silk-sky-tall.webp?v=centre1",fg:""}}
  };

  function ease(x){ x=x<0?0:x>1?1:x; return x*x*(3-2*x); }
  function rng(x,a,b){ return (x-a)/(b-a); }

  /* ---- pictures, fetched once and early so the tap never waits ---- */
  var sprite=null, mist=[], maskIm=null, warmed=false;
  function warm(){
    if(warmed) return; warmed=true;
        for(var i=0;i<3;i++){ var im=new Image(); im.decoding="async"; im.src=ROOT+"img/sheet-k8-w"+i+".webp"; mist.push(im); }
    maskIm=new Image(); maskIm.decoding="async"; maskIm.src=ROOT+"img/sheet-k8-m.webp";
  }
  if("requestIdleCallback" in window) requestIdleCallback(warm,{timeout:3000}); else setTimeout(warm,1500);
  /* the scene pictures of the scent a tile opens: fetched as soon as a finger or pointer is on the tile, and again on the tap */
  var scn={};
  function slugOf(a){ var m=/scents\/([^\/]+)/.exec(a.getAttribute("href")||""); return m?m[1]:""; }
  function tall(){ return innerWidth/innerHeight<0.9; }
  function scenePre(slug){
    var d=SC[slug]; if(!d) return null; var shape=tall()?"tall":"wide", k=slug+"|"+shape;
    if(!scn[k]){ var s=d[shape], o={sky:new Image(),fg:s.fg?new Image():null};
      o.sky.fetchPriority="high"; o.sky.src=ROOT+s.sky; if(o.fg){ o.fg.fetchPriority="high"; o.fg.src=ROOT+s.fg; }
      scn[k]=o; }
    return scn[k];
  }
  function near(e){ var t=e.target; var a=t&&t.closest&&t.closest("a.tile"); if(a){ warm(); scenePre(slugOf(a)); } }
  document.addEventListener("pointerover",near,{passive:true});
  document.addEventListener("touchstart",near,{passive:true});
  function ready(im){ return im && im.complete && im.naturalWidth>0; }

  /* ---- the tap ---- */
  var busy=false, cur=null;
  function clean(){
    if(cur){ if(cur.raf) cancelAnimationFrame(cur.raf);
      ["cv","sc","lift"].forEach(function(k){ if(cur[k]&&cur[k].parentNode) cur[k].parentNode.removeChild(cur[k]); });
      }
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
    var pic=a, bottle=a.querySelector(".t-hit"); if(!bottle){ location.href=a.href; return; }
    var vw=innerWidth, vh=innerHeight;
    var br=bottle.getBoundingClientRect();
    var nx=br.left+NOZ.x*br.width, ny=br.top+NOZ.y*br.height;       // nozzle on screen (px)
    // cap lift: a layer the same size and spot as the bottle but taller, so the cap can rise out of the tile
    var lift=null, useLift=false;   // (14 Dec) the wall picture has no separate cap yet
    if(useLift){
      lift=document.createElement("span"); lift.className="t-lift"; lift.setAttribute("aria-hidden","true");
      lift.style.transform=getComputedStyle(bottle).transform;     // same hover offset as the bottle
      pic.appendChild(lift); setFrame(lift,0); bottle.style.visibility="hidden";
    }
    // the scene canvas (the scent's picture, shown through the reveal) and the mist canvas (screen blended) on top of it
    var slug=slugOf(a), pre=scenePre(slug), d=pre?SC[slug]:null;
    var dp=Math.min(window.devicePixelRatio||1,1.5);
    var sc=document.createElement("canvas"); sc.width=Math.round(vw*dp); sc.height=Math.round(vh*dp); sc.className="tap-scene"; sc.setAttribute("aria-hidden","true");
    var cv=document.createElement("canvas"); cv.width=vw; cv.height=vh; cv.className="tap-mist"; cv.setAttribute("aria-hidden","true");
    document.body.appendChild(sc); document.body.appendChild(cv);
    var cx=cv.getContext("2d"), sx=sc.getContext("2d");
    var mk=document.createElement("canvas"); mk.width=Math.ceil(vw/2); mk.height=Math.ceil(vh/2); var mx=mk.getContext("2d");   // reveal mask, half size (it is soft anyway)
    var plate=null;                                                      // the scent page's first screen picture, drawn once the files are in
    function picReady(){ return pre && ready(pre.sky) && (!pre.fg || ready(pre.fg)); }
    var bw=br.width;
    var s0=Math.max(0.25,0.55*bw/260);                                 // the first puff is about as wide as the bottle
    var far=Math.max(Math.hypot(nx,ny),Math.hypot(vw-nx,ny),Math.hypot(nx,vh-ny),Math.hypot(vw-nx,vh-ny));
    // the clip's frame is 854 x 480 at scale 1, the nozzle sits at (427, 220) in it: grow until the clip covers the screen from the nozzle
    var s1=Math.max(1.1*Math.max(nx,vw-nx)/427, 1.1*ny/220, 1.1*(vh-ny)/260, s0*3);
    var st={cv:cv,sc:sc,lift:lift,bottle:bottle,raf:0,t0:0,done:false};
    cur=st;
    function step(){
      if(cur!==st) return;
      var now=performance.now(); if(!st.t0) st.t0=now;
      var t=now-st.t0;
      if(lift){ var u=rng(t,0,T.lift); u=u<0?0:u>1?1:u; setFrame(lift,Math.round(u*(SPR.n-1))); }
      if(!plate && picReady()) plate=framePicture(d,pre,vw,vh,dp);
      var S=s0*Math.pow(s1/s0,(1-Math.pow(1-Math.min(1,rng(t,T.mist,1300)),2)));   // size of the clip frame, growing from the nozzle
      drawScene(t,S); drawMist(t,S);
      if(t>=T.total && (picReady() || !pre || t>=T.total+2500)){ go(); return; }
      st.raf=requestAnimationFrame(step);
    }
    // the reveal, the way scenes.js does it: mask frame (soft margins above and below) at the clip's frame, a soft growth from the nozzle,
    // then a last even fill; the scene picture is kept only where the mask is
    function drawScene(t,S){
      sx.setTransform(1,0,0,1,0,0); sx.clearRect(0,0,sc.width,sc.height);
      if(!plate || t<T.mist) return;
      mx.setTransform(1,0,0,1,0,0); mx.globalCompositeOperation="source-over"; mx.clearRect(0,0,mk.width,mk.height);
      mx.setTransform(0.5,0,0,0.5,0,0);
      var m=rng(t,T.mist,1500); m=m<0?0:m>1?1:m; var k=Math.round(m*(MK.n-1));
      if(ready(maskIm)) mx.drawImage(maskIm,(k%MK.cols)*MK.cw,Math.floor(k/MK.cols)*MK.ch,MK.cw,MK.ch,nx-427*S,ny-220*S-240*S,854*S,960*S);
      var R=Math.max(1,far*2.2*ease(rng(t,T.mist+150,1300)));
      var g=mx.createRadialGradient(nx,ny,0,nx,ny,R);
      g.addColorStop(0,"rgba(0,0,0,1)"); g.addColorStop(0.5,"rgba(0,0,0,.9)"); g.addColorStop(0.8,"rgba(0,0,0,.35)"); g.addColorStop(1,"rgba(0,0,0,0)");
      mx.fillStyle=g; mx.fillRect(0,0,vw,vh);
      var f=ease(rng(t,1150,1480)); if(f>0){ mx.fillStyle="rgba(0,0,0,"+f+")"; mx.fillRect(0,0,vw,vh); }
      sx.drawImage(plate,0,0,sc.width,sc.height);
      sx.globalCompositeOperation="destination-in"; sx.drawImage(mk,0,0,sc.width,sc.height); sx.globalCompositeOperation="source-over";
    }
    function drawMist(t,S){
      cx.clearRect(0,0,vw,vh);
      var m=rng(t,T.mist,1700); if(m<=0) return; m=Math.min(1,m);
      var f=Math.round(MC.f0+(MC.f1-MC.f0)*m), sh=Math.min(2,Math.floor(f/MC.per)), k=f-sh*MC.per, im=mist[sh];
      if(!ready(im)) return;
      var dw=MC.cw*2*S, dh=MC.ch*2*S, dx=nx-MC.ax*2*S, dy=ny-MC.ay*2*S;
      cx.globalCompositeOperation="source-over";
      cx.globalAlpha=0.9*ease(rng(t,T.mist,T.mist+140))*(1-ease(rng(t,1050,1700)));     // thins away once the scene is in
      if(cx.globalAlpha<=0.001) return;
      cx.drawImage(im,(k%MC.cols)*MC.cw,Math.floor(k/MC.cols)*MC.ch,MC.cw,MC.ch,dx,dy,dw,dh);
      // soft edges: the cloud fades out toward the border of the clip, whatever its size
      cx.globalAlpha=1; cx.globalCompositeOperation="destination-in";
      var R=0.5*Math.hypot(dw,dh)*0.96, g=cx.createRadialGradient(dx+dw/2,dy+dh/2,R*0.45,dx+dw/2,dy+dh/2,R);
      g.addColorStop(0,"rgba(0,0,0,1)"); g.addColorStop(1,"rgba(0,0,0,0)");
      cx.fillStyle=g; cx.fillRect(0,0,vw,vh);
      cx.globalCompositeOperation="source-over";
    }
    function go(){ if(st.done) return; st.done=true; try{ sessionStorage.setItem("enzTap",slug+"|"+Date.now()); }catch(e){} location.href=a.href; }   // the flag lets a scent page skip its own fade in
    st.raf=requestAnimationFrame(step);
    // if the page is in a hidden tab the frames never run: go on by the clock
    setTimeout(function(){ if(cur===st && !st.done && (!st.t0 || performance.now()-st.t0>=T.total)) go(); },T.total+2500);
  }
  /* The scent page's first screen picture, drawn the same way scenes.js (buildScene, fitName, layerOff) frames it at rest: same cover size,
     same slide (heads under the name, couple centred, people kept in frame), same small resting offsets. The name, bottle and buttons are the page's own. */
  function framePicture(d,pre,W,H,dp){
    var shape=tall()?"tall":"wide", s=d[shape], mob=shape==="tall";
    var base=H*(mob?0.43:0.60), capT=H*(mob?0.03:0.04), Ls=(base-capT)/(436-50), Ly=base-436*Ls;     // the bottle's place on the scent page
    var clr=mob?56:64, a=(mob&&d.at?d.at:d.a), ar=a[0]/a[1];
    var pw=W*1.08, ph=pw*s.h/s.w; if(ph<H*1.08){ ph=H*1.08; pw=ph*s.w/s.h; }
    var ps={w:pw,h:ph,y0:null,x0:null,nw:null,ny:null};
    if(s.head && mob){ var want=Ly+436*Ls+14; ph=Math.max(W*1.08*s.h/s.w,want/s.head,(H-want)/(1-s.head))*(s.zoom||1); pw=ph*s.w/s.h; ps.w=pw; ps.h=ph; ps.y0=want-s.head*ph; }
    var y0f=function(){ return ps.y0!=null?ps.y0:(H-ps.h)/2; };
    // fitName: the name sits above the bottle's cap and keeps clear of Home and About
    var lim=Ly+178*Ls-12, nw=0.66*ps.w;
    if(mob){ nw=Math.min(nw,W-36); var pt=Math.max(104,H*0.13); if(pt>clr+30) lim=Math.min(lim,pt-8); }
    var band=lim-clr;
    if(band>=20){ nw=Math.min(nw,band*ar); var nh=nw/ar, y=Math.max(y0f()+0.09*ps.h,clr); ps.nw=nw; ps.ny=Math.max(clr,Math.min(y,lim-nh)); }
    if(s.headW && !mob){
      if(s.zoomW){ ps.w*=s.zoomW; ps.h*=s.zoomW; }
      var nY=ps.ny!=null?ps.ny:Math.max(0,clr), nW=ps.nw||0.66*ps.w, nb=nY+nW/ar+28, wantW=Math.max(nb,H*0.3);
      if(s.headGap!=null) wantW=nb-28+s.headGap;
      ps.y0=Math.min(0,Math.max(H-ps.h,wantW-s.headW*ps.h));
    }
    if(s.midX) ps.x0=Math.min(0,Math.max(W-ps.w,W/2-s.midX*ps.w));
    if(s.keepR){ var kl=W-16-s.keepR*ps.w; if((W-ps.w)/2>kl) ps.x0=Math.max(W-ps.w+1,kl); }
    var x0=ps.x0!=null?ps.x0:(W-ps.w)/2, y0=y0f();
    // resting offsets: scenes.js layerOff at the rest point (u 0.49, parallax 0.67, no pointer), kept inside the spare edge
    function off(dd){ var al=0.67, lt=-x0-1, rt=x0+ps.w-W-1, up=-y0-1, dn=y0+ps.h-H-1, oy=(0.5-0.49)*ps.h*0.06*dd*al*2;
      return Math.max(-Math.max(0,dn),Math.min(Math.max(0,up),oy)); }
    var c=document.createElement("canvas"); c.width=Math.round(W*dp); c.height=Math.round(H*dp); var x=c.getContext("2d"); x.setTransform(dp,0,0,dp,0,0);
    x.drawImage(pre.sky,x0,y0+off(0.15),ps.w,ps.h);
    if(pre.fg) x.drawImage(pre.fg,x0,y0+off(s.fgd!=null?s.fgd:1),ps.w,ps.h);
    return c;
  }
  function setFrame(el,i){
    var c=i%SPR.cols, r=Math.floor(i/SPR.cols);
    el.style.backgroundPosition=(SPR.cols>1?c/(SPR.cols-1)*100:0)+"% "+(SPR.rows>1?r/(SPR.rows-1)*100:0)+"%";
  }
  /* ---- the light through the juice (14 Dec 2026, TJ) ----
     The key light in the picture comes from the left, so light passing through each bottle lands on the wall just right of it.
     For each bottle a soft patch in its juice colour is drawn there, made of a fine caustic net (light through liquid) that drifts and
     shimmers slowly, faded at its edges; the bottles themselves are cut out with the picture's own bottle mask, so the light only lands on
     the wall. Hovering a bottle lifts its light a little. Paused when off screen or in a hidden tab; one still frame with reduced motion. */
  (function wallLight(){
    var cv=document.querySelector(".w-light"); if(!cv) return;
    var x=cv.getContext("2d"), tiles=[].slice.call(document.querySelectorAll(".grid-sec a.tile"));
    var mask=new Image(); mask.decoding="async"; mask.src=cv.getAttribute("data-mask");
    // a tileable caustic net, 192 px, white with alpha
    var N=192, tex=document.createElement("canvas"); tex.width=tex.height=N;
    (function(){ var tx=tex.getContext("2d"), id=tx.createImageData(N,N), d=id.data, P=Math.PI*2;
      for(var j=0;j<N;j++) for(var i=0;i<N;i++){
        var u=i/N*P, v=j/N*P, c=Math.cos(3*u+Math.sin(2*v))+Math.cos(2*v-Math.sin(3*u)+1.3)+Math.cos(4*u+5*v+Math.cos(u)*0.8)*0.6;
        var a=Math.pow(Math.max(0,1-Math.abs(c)/1.1),5);
        var k=(j*N+i)*4; d[k]=d[k+1]=d[k+2]=255; d[k+3]=Math.round(255*Math.min(1,a)); }
      tx.putImageData(id,0,0); })();
    var hov=-1, glow=tiles.map(function(){ return 0; });
    tiles.forEach(function(a,i){ a.addEventListener("pointerenter",function(){ hov=i; }); a.addEventListener("pointerleave",function(){ if(hov===i) hov=-1; }); });
    var W=0,H=0,sc=0.5, patch=document.createElement("canvas"), px=patch.getContext("2d");
    function size(){ var r=cv.getBoundingClientRect(); var w=Math.max(1,Math.round(r.width*sc)), h=Math.max(1,Math.round(r.height*sc));
      if(w!==W||h!==H){ W=cv.width=w; H=cv.height=h; } }
    function draw(t){
      size(); x.clearRect(0,0,W,H);
      tiles.forEach(function(a,i){
        var li=a.parentNode, x0=parseFloat(li.style.getPropertyValue("--x0")), x1=parseFloat(li.style.getPropertyValue("--x1"));
        var col=a.getAttribute("data-juice")||"#ffffff", bw=(x1-x0)*W;
        glow[i]+=((hov===i?1:0)-glow[i])*0.08;
        // the patch: right of the bottle's middle, from its shoulder down to the surface
        var pw=Math.round(bw*1.25), ph=Math.round(H*0.30), cx0=x0*W+bw*0.55, cy0=H*0.50;
        if(pw<4||ph<4) return;
        patch.width=pw; patch.height=ph;
        px.globalCompositeOperation="source-over"; px.globalAlpha=1;
        var s=Math.max(0.35,bw/150);
        for(var k=0;k<2;k++){
          var ox=((t*(k?-7:9)/1000*s)%(N*s)), oy=((t*(k?5:-6)/1000*s)%(N*s));
          px.globalAlpha=k?0.7:1;
          for(var yy=oy-N*s; yy<ph; yy+=N*s) for(var xx=ox-N*s; xx<pw; xx+=N*s) px.drawImage(tex,xx+(k?N*s*0.37:0),yy+(k?N*s*0.61:0),N*s,N*s);
        }
        px.globalAlpha=1;
        // soft oval falloff, then the juice colour
        px.globalCompositeOperation="destination-in";
        var g=px.createRadialGradient(pw*0.45,ph*0.55,0,pw*0.45,ph*0.55,Math.max(pw,ph)*0.55);
        g.addColorStop(0,"rgba(0,0,0,1)"); g.addColorStop(0.55,"rgba(0,0,0,.55)"); g.addColorStop(1,"rgba(0,0,0,0)");
        px.fillStyle=g; px.fillRect(0,0,pw,ph);
        px.globalCompositeOperation="source-in"; px.fillStyle=col; px.fillRect(0,0,pw,ph);
        // under the net, a faint even glow of the same colour
        px.globalCompositeOperation="destination-over"; var g2=px.createRadialGradient(pw*0.45,ph*0.55,0,pw*0.45,ph*0.55,Math.max(pw,ph)*0.5);
        g2.addColorStop(0,col); g2.addColorStop(1,"rgba(255,255,255,0)"); px.globalAlpha=0.35; px.fillStyle=g2; px.fillRect(0,0,pw,ph); px.globalAlpha=1;
        x.globalAlpha=0.42+0.3*glow[i]; x.drawImage(patch,cx0,cy0);
      });
      x.globalAlpha=1;
      if(ready(mask)){ x.globalCompositeOperation="destination-out"; x.drawImage(mask,0,0,W,H); x.globalCompositeOperation="source-over"; }
    }
    var vis=true, run=false, last=0;
    function loop(t){ if(!vis||document.hidden){ run=false; return; } if(t-last>33){ last=t; draw(t); } requestAnimationFrame(loop); }
    function start(){ if(!run&&!still){ run=true; requestAnimationFrame(loop); } }
    if("IntersectionObserver" in window) new IntersectionObserver(function(e){ vis=e[0].isIntersecting; if(vis) start(); }).observe(cv);
    document.addEventListener("visibilitychange",function(){ if(!document.hidden) start(); });
    mask.onload=function(){ draw(performance.now()); };
    window.addEventListener("resize",function(){ draw(performance.now()); });
    if(still) draw(0); else start();
  })();

  // back or forward from the scent page: put the tile as it was
  window.addEventListener("pageshow",function(ev){ if(ev.persisted || busy) clean(); });
})();
