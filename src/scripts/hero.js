import { appleCouple } from "./hero/apple-couple.js";   // the build joins the parts in hero/ into this one file
/* ENZIWA Home hero engine: runs only on data-page="home" so Home does not wait for scenes.js. */
(function(){
  var body=document.body;
  if(!body || body.getAttribute("data-page")!=="home") return;
  var ENZ=window.ENZ, A=ENZ.url;
  var $=function(id){ return document.getElementById(id); };
  var stage=$("stage"), track=$("track"), hero=$("hero");
  if(!stage || !track || !hero) return;

  var RM=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mq=window.matchMedia("(max-width:700px)");
  var UA=navigator.userAgent;
  var APPLE_WEBKIT=/AppleWebKit\//.test(UA) && !/Chrome\/|Chromium\/|Edg\/|OPR\/|Android/.test(UA);
  var SAVE_DATA=!!(navigator.connection && navigator.connection.saveData);
  var INIT_MOB=(window.innerWidth/window.innerHeight<0.9) || mq.matches;
  var COUPLE_CLIP=!SAVE_DATA && !(APPLE_WEBKIT && RM);   // less motion: the still, on Apple with no download
  var COUPLE_SRC=COUPLE_CLIP ? A(APPLE_WEBKIT ? "img/couple-breath-apple.mp4" : INIT_MOB ? "img/couple-breath-mobile.webm" : "img/couple-breath.webm") : "";
  var APPLE_COUPLE=null;   // set once its clip has loaded

  /* Home's name is sized like Omeya Dew's (src/data/scene-frames.mjs, through window.ENZ_SCENTS) */
  var OMEYA=window.ENZ_SCENTS.find(function(s){ return s.slug==="omeya-dew"; }).frame;
  var OMEYA_WORD={w:OMEYA.nameBox[0], h:OMEYA.nameBox[1]}, FR=ENZ.framing;
  var W=1, H=1;

  function isHome(){ return document.body.getAttribute("data-page")==="home"; }
  function measure(){
    W=stage.clientWidth || window.innerWidth;
    H=stage.clientHeight || window.innerHeight;
    track.style.height=H+"px";
  }
  var HS=(function(){
    var SET={emb:.09, sc:.94, sm:.54, sp:.77, ang:35, rip:.40, rf:1.4, lo:.26, hi:.28, plu:.9, gr:.02}, SM_PHONE=.98;
    var cv=$("heroSpray"), sp=$("heroSprayer"), T0=performance.now(), PER=9367, last=0, Fd=0, Rs=0, Pf=0;
    var AR=562/1339, HX=0.352, HY=0.026;
    var SRC=[.9,.5], FACE=[.5,.5], SPRR=[0,0,0,0], FADE=0;
    var initPortrait=window.innerWidth/window.innerHeight<0.9;
    var gl=cv ? cv.getContext("webgl",{premultipliedAlpha:false}) : null, U={}, ok=!!gl;
    var VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
    var oct=initPortrait ? 4 : 5;
    var FS="precision highp float;\n" +
      "uniform vec2 R; uniform float T,B,S,F,PF,plu,lo,hi,K,BI,RISE,ang,rip,rf,uEmb,uGrain,uSmoke,uScale,patA,uPatStep; uniform vec2 src,face; uniform vec4 sprR; uniform float uFade; uniform sampler2D pat,spr;\n" +
      "float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n" +
      "float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}\n" +
      "float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<"+oct+";i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}\n" +
      "float segd(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}\n" +
      "float H(vec2 q){return texture2D(pat,q).r;}\n" +
      "void main(){\n" +
      "  vec2 uv=gl_FragCoord.xy/R; float asp=R.x/R.y; vec2 p=vec2(uv.x*asp,uv.y);\n" +
      "  vec2 s=vec2(src.x*asp,src.y), f=vec2(face.x*asp,face.y); vec2 d=normalize(f-s);\n" +
      "  vec2 na=vec2(cos(ang),sin(ang));\n" +
      "  vec3 blue=vec3(.067,.420,.620), deep=vec3(.040,.290,.450), cream=vec3(.949,.918,.812), gold=vec3(.96,.80,.48);\n" +
      "  float LV=mix(lo,hi,S);\n" +
      "  vec3 col=mix(deep,blue,.55+.45*uv.y);\n" +
      "  float g1=fbm(p*.7-d*F*.6+vec2(0.,T*.01)), g2=fbm(p*.9+vec2(3.1,7.7)-d*F*.4);\n" +
      "  col=mix(col,vec3(.16,.55,.74),smoothstep(.35,.8,g1)*(.55+.35*B));\n" +
      "  col=mix(col,deep*.85,smoothstep(.45,.85,g2)*.5);\n" +
      "  col+=vec3(.95,.85,.6)*.10*B*exp(-pow(length(p-f)/.35,2.));\n" +
      "  vec2 fp=p-d*F+vec2(0.,-RISE)+vec2(BI*3.7,BI*1.3);\n" +
      "  float uB=dot(p-s,d), front=2.6*smoothstep(0.,.5,K);\n" +
      "  float born=smoothstep(front+.02,front-.18,uB);\n" +
      "  float fade=1.-smoothstep(.55,.97,K);\n" +
      "  float erode=.42*smoothstep(.45,1.,K);\n" +
      "  vec2 q=vec2(fbm(fp*1.6),fbm(fp*1.6+vec2(5.2,1.3)));\n" +
      "  vec2 r=vec2(fbm(fp*1.6+3.5*q+vec2(1.7,9.2)),fbm(fp*1.6+3.5*q+vec2(8.3,2.8)));\n" +
      "  float sm=fbm(fp*1.6+3.*r);\n" +
      "  vec2 e2=s+d*3.;\n" +
      "  float ab=max(dot(p-s,d),0.), w=.04+.2*min(ab/length(f-s),1.)+.06*max(ab-length(f-s),0.), band=exp(-pow(segd(p,s,e2)/w,2.));\n" +
      "  float dens=smoothstep(.32+erode,.8+erode*.4,sm)*(.35+band*1.6)*mix(lo*.25,hi,born*fade);\n" +
      "  float uN=dot(p-s,d); dens*=smoothstep(-.06,.12,uN);\n" +
      "  dens*=uSmoke;\n" +
      "  float ph=dot(p,na)*rf*6.2832 - F*9. + (fbm(p*.6+vec2(0.,T*.02))-.5)*2.;\n" +
      "  float fold=sin(ph), slope=cos(ph);\n" +
      "  vec2 pc=p + na*fold*rip*.014;\n" +
      "  vec2 pt=vec2(pc.x/(uScale*patA),pc.y/uScale); float rowk=floor(pt.y), mir=mod(rowk,2.)>.5?-1.:1.;\n" +
      "  vec2 pu=vec2(fract(pt.x), mir>0.? 1.-fract(pt.y) : fract(pt.y));\n" +
      "  float e=uPatStep;\n" +
      "  float hc=H(pu), hl=H(pu-vec2(e,0.)), hr=H(pu+vec2(e,0.)), hd=H(pu+vec2(0.,e)), hu=H(pu-vec2(0.,e));\n" +
      "  vec3 n=normalize(vec3((hl-hr)*2.2,(hd-hu)*2.2*mir,1.)+vec3(-na*slope*rip*.35,0.));\n" +
      "  vec3 L=normalize(vec3(-.6,.65,.75));\n" +
      "  float shade=dot(n,L)-L.z;\n" +
      "  float vis=.15+.8*dens;\n" +
      "  col+=shade*uEmb*vis*.9;\n" +
      "  col*=1.+slope*rip*.06;\n" +
      "  col=mix(col,cream,hc*smoothstep(.05,.5,dens)*.55);\n" +
      "  col=mix(col,cream,clamp(dens,0.,1.)*.7);\n" +
      "  col+=gold*pow(clamp(dens,0.,1.),3.)*.18;\n" +
      "  vec2 suv=vec2((uv.x-sprR.x)/sprR.z, 1.-(uv.y-sprR.y)/sprR.w);\n" +
      "  if(suv.x>0.&&suv.x<1.&&suv.y>0.&&suv.y<1.){vec4 bc=texture2D(spr,suv); bc.a*=1.-uFade*smoothstep(.45,.92,suv.y); col=mix(col,bc.rgb,bc.a);}\n" +
      "  vec2 rel=p-s, perp=vec2(-d.y,d.x); float u=dot(rel,d), v=dot(rel,perp);\n" +
      "  v+=sin(u*6.-T*.9)*.025*u+(fbm(vec2(u*3.-PF*3.,T*.1))-.5)*.09*u;\n" +
      "  float pw=.004+.16*pow(max(u,0.),.85), cr=exp(-pow(v/pw,2.));\n" +
      "  float len=.18+.55*S, alongE=smoothstep(-.004,.012,u)*exp(-max(u,0.)/len);\n" +
      "  float turb=fbm(vec2(u*7.-PF*7.,v/(pw+.001)*1.2)+vec2(0.,T*.05));\n" +
      "  float pl=alongE*cr*smoothstep(.25,.75,turb+.15)*1.2*LV*plu;\n" +
      "  col=mix(col,cream,clamp(pl,0.,1.)*.75);\n" +
      "  col+=vec3(1.,.95,.85)*.22*S*hi*plu*exp(-pow(length(rel)/.012,2.));\n" +
      "  col*=1.-.18*pow(length(uv-.5)*1.25,2.);\n" +
      "  col+=(h21(gl_FragCoord.xy+fract(T*7.)*97.)-.5)*uGrain;\n" +
      "  gl_FragColor=vec4(col,1.);\n" +
      "}";

    var SPOK=false, sprLoaded=false, patDeskLoaded=false, patStep=1.6/1024, patA=1024/1598, dirty=true;
    function sh(k,s){ var o=gl.createShader(k); gl.shaderSource(o,s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }
    function tex(unit,src,fmt,onDone){
      var tx=gl.createTexture(), im=new Image();
      im.onload=function(){
        gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,tx);
        gl.texImage2D(gl.TEXTURE_2D,0,fmt,fmt,gl.UNSIGNED_BYTE,im);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        gl.activeTexture(gl.TEXTURE0);
        if(onDone) onDone();
        dirty=true;
      };
      im.src=A(src);
    }
    if(ok){
      try{
        var pr=gl.createProgram();
        gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));
        gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));
        gl.linkProgram(pr); gl.useProgram(pr);
        var bf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bf);
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
        var al=gl.getAttribLocation(pr,"a"); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
        ["R","T","B","S","F","PF","plu","lo","hi","K","BI","sprR","spr","RISE","ang","rip","rf","uEmb","uGrain","uSmoke","uScale","patA","uPatStep","src","face","pat","uFade"].forEach(function(k){ U[k]=gl.getUniformLocation(pr,k); });
        if(initPortrait){
          tex(0,"img/hero-pattern-mobile.webp",gl.LUMINANCE,function(){ if(!patDeskLoaded){ patStep=1.6/640; patA=640/999; } });
        } else {
          patDeskLoaded=true;
          tex(0,"img/hero-pattern.webp",gl.LUMINANCE,function(){ patStep=1.6/1024; patA=1024/1598; });
          sprLoaded=true;
          tex(1,"img/hero-sprayer.webp",gl.RGBA,function(){ SPOK=true; });
        }
        sp.style.visibility="hidden";
      }catch(e){ ok=false; }
    }
    function breath(ph){
      var e=function(t){ return t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2; };
      return ph<.45 ? e(ph/.45) : ph<.62 ? 1 : 1-e((ph-.62)/.38);
    }
    function coupleTime(q){
      var T=q*PER/1000;
      if(T<4.3) return Math.min(T,4.0);
      return Math.min(9.04, 4.0417+(T-4.3));
    }
    function phaseNow(){ var c=RM?0.5:(performance.now()-T0)/PER; return c-Math.floor(c); }
    window.__coupleTime=function(){ return coupleTime(phaseNow()); };
    function stream(ph){ var x=(ph+.1)%1; return x<.08 ? x/.08 : Math.exp(-(x-.08)*3.2); }
    function set(left,holeY,h,fx,fy){
      var w=h*AR, top=holeY-HY*h;
      sp.style.left=left.toFixed(1)+"px"; sp.style.top=top.toFixed(1)+"px"; sp.style.width=w.toFixed(1)+"px"; sp.style.height=h.toFixed(1)+"px";
      SPRR=[left/W,1-(top+h)/H,w/W,h/H]; SRC=[(left+HX*w)/W,1-holeY/H]; FACE=[fx/W,1-fy/H];
      var ph=(W>1?W/H:window.innerWidth/window.innerHeight)<0.9;
      FADE=ph?1:0;
      if(ok){
        sp.style.visibility=ph?"visible":"hidden";
        if(ph){ SPRR=[-2,-2,.001,.001]; }
        else{
          if(!patDeskLoaded){ patDeskLoaded=true; tex(0,"img/hero-pattern.webp",gl.LUMINANCE,function(){ patStep=1.6/1024; patA=1024/1598; }); }
          if(!sprLoaded){ sprLoaded=true; tex(1,"img/hero-sprayer.webp",gl.RGBA,function(){ SPOK=true; }); }
        }
      }
      var d=ph?0.6:Math.min(1.5,window.devicePixelRatio||1);
      cv.width=Math.round(W*d); cv.height=Math.round(H*d);
      if(ok) gl.viewport(0,0,cv.width,cv.height);
      dirty=true;
    }
    function tick(now){
      if(!isHome()) return;
      requestAnimationFrame(tick);
      if(document.hidden || hero.style.visibility==="hidden" || ENZ.heroFrozen || (window.scrollY||0)>=H){ last=now; if(APPLE_COUPLE) APPLE_COUPLE.pause(); return; }
      var dt=Math.min(.05,(now-(last||now))/1000); last=now;
      var c=RM?0.5:(now-T0)/PER, ph=c-Math.floor(c), b=breath(ph), s=stream(ph);
      var cp=$("heroCouple"), cv2=APPLE_WEBKIT?null:$("coupleVid");
      if(cp){
        var pc=W/H>=0.9?[179,58.5]:[153,29.5];
        cp.style.transform="translate(0,"+(pc[1]*H/100).toFixed(1)+"px) scale("+(pc[0]/100)+")";
      }
      if(APPLE_COUPLE) APPLE_COUPLE.tick();
      if(cv2 && cv2.readyState>=1 && !cv2.seeking){
        var vt=coupleTime(ph);
        if(Math.abs(cv2.currentTime-vt)>(W/H<0.9?0.055:0.035)) cv2.currentTime=vt;
      }
      if(cp && cv2 && cv2.readyState>=2 && cv2.src.indexOf("blob:")===0 && !cp.classList.contains("vok")) cp.classList.add("vok");
      if(!ok || (RM && !dirty)) return;
      if(!RM){
        var inh=ph<.45||ph>=.9, exh=ph>=.62&&ph<.9;
        Fd+=dt*SET.sp*(inh ? .05+.18*s : exh ? .015 : .02);
        Rs+=dt*SET.sp*(exh ? .03 : .004);
        Pf+=dt*SET.sp*(.04+.25*s);
      }
      gl.uniform2f(U.R,cv.width,cv.height); gl.uniform1f(U.T,RM?0:(now-T0)/1000); gl.uniform1f(U.B,b); gl.uniform1f(U.S,s); gl.uniform1f(U.F,Fd); gl.uniform1f(U.PF,Pf);
      gl.uniform1f(U.plu,SET.plu); gl.uniform1f(U.K,((ph-.9)%1+1)%1); gl.uniform1f(U.BI,Math.floor(c+.1)); gl.uniform1f(U.lo,SET.lo); gl.uniform1f(U.hi,SET.hi);
      if(SPOK) gl.uniform4f(U.sprR,SPRR[0],SPRR[1],SPRR[2],SPRR[3]); else gl.uniform4f(U.sprR,-2,-2,.001,.001);
      gl.uniform1i(U.spr,1); gl.uniform1f(U.RISE,Rs); gl.uniform1f(U.uFade,FADE);
      gl.uniform1f(U.ang,SET.ang*Math.PI/180); gl.uniform1f(U.rip,SET.rip); gl.uniform1f(U.rf,SET.rf); gl.uniform1f(U.uEmb,SET.emb); gl.uniform1f(U.uGrain,SET.gr); gl.uniform1f(U.uSmoke,mq.matches?SM_PHONE:SET.sm);
      gl.uniform1f(U.uScale,SET.sc); gl.uniform1f(U.patA,patA); gl.uniform1f(U.uPatStep,patStep); gl.uniform2f(U.src,SRC[0],SRC[1]); gl.uniform2f(U.face,FACE[0],FACE[1]);
      gl.uniform1i(U.pat,0); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); dirty=false;
    }
    requestAnimationFrame(tick);
    return {set:set, AR:AR, HY:HY, phase:phaseNow};
  })();

  function layoutHero(top,lh,lx,lw){
    var cp=$("heroCouple"), bt=$("heroBottle"), tx=$("heroText"), mi=hero.querySelectorAll(".hmist i");
    if(!cp || !bt || !tx) return;
    var BA=537/210, cx=lx+lw/2-lw*0.03;
    function put(el,x,y,w,h){ el.style.left=x.toFixed(1)+"px"; el.style.top=y.toFixed(1)+"px"; el.style.width=w.toFixed(1)+"px"; if(h!=null) el.style.height=h.toFixed(1)+"px"; }
    var cTop=top+lh*0.85, ch, cw, bh, bw;
    if(W/H>=0.9){
      ch=H-cTop; cw=ch*0.8; put(cp,cx-cw/2,cTop,cw,ch);
      bh=Math.min(H*0.5,(cx-cw/2)*0.9*BA); bw=bh/BA; put(bt,(cx-cw/2)/2-bw/2,H*0.66-bh/2,bw,bh);
      var span=function(h){ var s=8.133*(h/BA)/1708, off=(h-960*s)*0.82; return [off+358*s, off+873*s]; };
      var s0=span(bh), yb=H*0.66-bh/2+s0[1], cyEl=$("heroCity"), cfs=parseFloat(cyEl.style.fontSize)||12;
      var kTop=cyEl.offsetTop+(cyEl.offsetHeight-cfs*0.7)/2, kk=(yb-kTop)/(s0[1]-s0[0]);
      if(kk>1){ bh*=kk; bw=bh/BA; put(bt,(cx-cw/2)/2-bw/2,yb-span(bh)[1],bw,bh); }
      var tl=cx+cw/2+W*0.02; tx.style.fontSize=Math.max(26,Math.min(42,W*0.024)).toFixed(1)+"px";
      var fy=cTop+ch*0.36, sh=H*1.0, sl=W-0.70*sh*HS.AR;
      put(tx,tl,H*0.6,Math.max(180,sl-tl-16)); tx.style.top=(H*0.6).toFixed(1)+"px";
      HS.set(sl,fy,sh,cx+cw*0.02,fy+ch*0.02);
      put(mi[0],cx-cw*0.75,cTop+ch*0.05,cw*1.5,ch*1.1); put(mi[1],W*0.02,H*0.45,W*0.3,H*0.5); put(mi[2],W*0.66,H*0.1,W*0.28,H*0.42);
    } else {
      var zone=Math.max(200,H*0.3); ch=Math.max(160,H-zone-70-cTop+H*0.06); cw=Math.min(W-24,ch*0.8); ch=cw*1.25;
      put(cp,W/2-cw/2,cTop,cw,ch);
      bh=Math.min(H*0.3,zone+20); bw=bh/BA; var bl=W*0.065, UP=22, bTop=H-30-UP-bh; put(bt,bl,bTop,bw,bh);
      var pspan=function(h){ var s=8.133*(h/BA)/1708, off=(h-960*s)*0.82; return [off+358*s, off+873*s]; };
      var ps0=pspan(bh), pyb=bTop+ps0[1], pch=cp.offsetHeight, wrist=cp.offsetTop+pch-1.53*pch+0.295*H+0.54*1.53*pch;
      var pk=(pyb-wrist)/(ps0[1]-ps0[0]);
      if(pk>1){ var pcx=bl+bw/2; bh*=pk; bw=bh/BA; bl=pcx-bw/2; bTop=pyb-pspan(bh)[1]; put(bt,bl,bTop,bw,bh); }
      tx.style.fontSize=Math.max(22,Math.min(30,W*0.072)).toFixed(1)+"px";
      var bR=bl+bw*0.945, room=W-16-(bR+14); tx.style.width="auto"; tx.style.maxWidth=room+"px"; tx.style.left="0px"; var tw=tx.offsetWidth;
      for(var fq=0;fq<12&&tw>room&&parseFloat(tx.style.fontSize)>16;fq++){ tx.style.fontSize=(parseFloat(tx.style.fontSize)-1)+"px"; tw=tx.offsetWidth; }
      tx.style.left=(bR+14+Math.max(0,(room-tw)/2)).toFixed(1)+"px"; tx.style.top=(H-40-UP-tx.offsetHeight).toFixed(1)+"px";
      var fy=cTop+ch*0.36, ttop=parseFloat(tx.style.top), sh=Math.max(120,(ttop-14-fy)/(1-HS.HY)); sh=Math.min(sh*1.25,H*0.6);
      ENZ.heroFY=fy;
      sh*=0.72; HS.set(W-0.5*sh*HS.AR,fy,sh,W*0.42,fy+ch*0.02);
      put(mi[0],-W*0.15,cTop,W*1.3,ch*1.1); put(mi[1],-W*0.2,H*0.6,W*0.8,H*0.35); put(mi[2],W*0.5,H*0.08,W*0.6,H*0.3);
    }
    var hh=tx.querySelector(".hh"), hs=hh&&hh.querySelector("span");
    if(hs){
      hh.style.fontSize="";
      var edge=W/H>=0.9?$("heroSprayer").getBoundingClientRect().left:W, room2=edge-tx.getBoundingClientRect().left-12, fs=parseFloat(getComputedStyle(hh).fontSize);
      for(var k=0;k<30&&hs.getBoundingClientRect().width>room2&&fs>14;k++){ fs-=1; hh.style.fontSize=fs+"px"; }
    }
  }

  function sizeHero(){
    var wd=hero.querySelector(".word"), city=$("heroCity"), ps=FR.cover(OMEYA[FR.shape(W,H)],W,H);
    if(!wd || !city) return;
    var k=FR.NAMEBOX.w*ps.w/OMEYA_WORD.w, lh=OMEYA_WORD.h*k, owy=FR.drift(ps,W,H,0,FR.DEPTH.word,RM?0:FR.PARALLAX)[1];
    var top=Math.max(FR.top(ps,H)+FR.NAMEBOX.y*ps.h,FR.NAVCLR)+owy; if(W/H<0.9) top-=Math.min(24,H*0.028);
    var lw=lh*817.72/197, lx=(W-lw)/2+lw*0.03;
    function placeLogo(h){
      var w=h*817.72/197, x=(W-w)/2+w*0.03, ci=w*0.045, cw=w-2*ci;
      wd.style.top=top.toFixed(1)+"px"; wd.style.height=h.toFixed(1)+"px"; wd.style.left=x.toFixed(1)+"px";
      city.style.fontSize=Math.max(11,h*0.2).toFixed(1)+"px"; city.style.letterSpacing="0px"; city.style.marginRight="0px";
      var w0=city.getBoundingClientRect().width, n=city.textContent.length, ls=(cw-w0)/(n-1);
      city.style.letterSpacing=ls.toFixed(2)+"px"; city.style.marginRight=(-ls).toFixed(2)+"px";
      city.style.top=(top+h+h*0.22).toFixed(1)+"px"; city.style.left=(x+ci-w*0.005).toFixed(1)+"px";
    }
    placeLogo(lh);
    layoutHero(top,lh,lx,lw);
    if(W/H<0.9){
      var cpx=$("heroCouple"), chh=cpx.offsetHeight, head=cpx.offsetTop+chh-1.53*chh+0.295*H+0.098*1.53*chh;
      var cityB=city.offsetTop+city.offsetHeight, gap=head-cityB, hb=cityB-top;
      if(gap>0) placeLogo(lh*Math.min(1+gap/(2*hb),(W-24)/lw));
    }
  }

  measure();
  sizeHero();
  document.documentElement.classList.add("hero-ready");
  window.addEventListener("resize",function(){ if(!isHome()) return; measure(); sizeHero(); });
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ if(isHome()) sizeHero(); });

  if(COUPLE_SRC){
    var loadCouple=function(){
      setTimeout(function(){
        if(!isHome()) return;
        var v=$("coupleVid"); if(!v) return;
        fetch(COUPLE_SRC,{priority:"low"}).then(function(r){ return r.blob(); }).then(function(b){
          if(!isHome()) return;
          if(APPLE_WEBKIT){ APPLE_COUPLE=appleCouple($("heroCouple"),v,b,COUPLE_SRC,HS.phase); return; }
          v.src=URL.createObjectURL(b);
          v.addEventListener("loadeddata",function(){
            var t=window.__coupleTime ? window.__coupleTime() : 4.0;
            if(Math.abs(v.currentTime-t)>0.02) v.currentTime=t;
          },{once:true});
          v.addEventListener("seeked",function(){
            var c=$("heroCouple"); if(c) c.classList.add("vok");
          },{once:true});
        }).catch(function(){});
      },150);
    };
    if(document.readyState==="complete") loadCouple();
    else window.addEventListener("load",loadCouple,{once:true});
  }
})();
