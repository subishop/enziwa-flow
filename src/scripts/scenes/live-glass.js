import { mk, rgbOf, FILTER_OK } from "./util.js";

/* LIVE GLASS (16 Dec 2026, TJ): the scent bottle is drawn fresh each time it moves or the scene behind it does. The 3D bottle was
   measured once: how each point of the glass bends what is behind it (glass-bend), and how much gets through, how thick the juice is,
   the shine, and the outline (glass-layers). Here the real picture behind the bottle is bent through that, tinted by the juice, then the
   shine, the printed label and the cap go on top. While the pop-up forms, the glass shows the frosted panel instead. */
/* page: what the glass needs from scenes.js (see there). Returns draw, cap (the tinted cap), off (this device cannot draw it), prep and warm. */
export function liveGlass(page){
  var SCENTS=page.scents, SLUGS=SCENTS.map(function(s){ return s.slug; });
  var gl=null, cv=null, prog, U={}, ready=0, dead=false, tex={}, labels={}, sc=mk(2,2), bl=mk(2,2), grid=null, done="", capC=mk(320,413), capKey="", comp=mk(2,2), shC=mk(2,2), compKey="", compI=-1, compMeta=null, pendingKey="", pendingId=0, TN=window.__glass||{};
  var JUICE=SCENTS.map(function(s){ return s.juice; }), BODY=SCENTS.map(function(s){ return s.body; });   // share of light left after the thickest part, and the juice colours TJ approved (src/data/scents.json)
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
  function im(u,f){ var i=new Image(); i.decoding="async"; i.onload=function(){ try{ f(i); }catch(e){ dead=true; } page.redraw(); }; i.onerror=function(){ dead=true; page.redraw(); }; i.src=page.url("img/"+u); }
  function T(n,wrap){ var t=tex[n]=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,wrap||gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,wrap||gl.CLAMP_TO_EDGE]].forEach(function(a){ gl.texParameteri(gl.TEXTURE_2D,a[0],a[1]); }); return t; }
  function mip(){ gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR); }
  function init(){
    cv=document.createElement("canvas"); gl=cv.getContext("webgl2",{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true}); if(!gl){ dead=true; return; }
    cv.addEventListener("webglcontextlost",function(){ dead=true; doneI=-1; compKey=""; compI=-1; compMeta=null; pendingKey=""; pendingId++; page.redraw(); });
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
    var now=page.scene(i); if(!now) return false; var k=i+"|"+now.done, veil=getComputedStyle(document.documentElement).getPropertyValue("--veil"); k+=veil; if(k===done) return true;
    // (23 Dec 2026) the copy and the light grid read the scene back from the GPU (50-150 ms on a phone): done in its own task, not in the frame.
    // Meanwhile the glass goes on showing the copy it has of this same scene: the scene moves with the mouse (and phone tilt) by a few
    // pixels, so the key changes on most frames, and waiting for each new copy left frames with no bottle at all (it blinked).
    // Only a scene the glass has no copy of yet (the first one, or another scent) is waited for.
    if(sceneAsk!==k){ sceneAsk=k; setTimeout(function(){ if(sceneAsk===k && !dead && page.scene(i)){ sceneBuild(i,k,veil); page.redraw(); } },0); }
    return doneI===i; }
  function sceneBuild(i,k,veil){
    var W=page.W, H=page.H, f=Math.min(1,(page.phone.matches?900:1400)/Math.max(W,H)), w=Math.round(W*f), h=Math.round(H*f);
    if(sc.width!==w||sc.height!==h){ sc.width=w; sc.height=h; } var x=sc.getContext("2d"); x.drawImage(page.scene(i).pic,0,0,w,h); put("scn",sc); mip();
    var bw=Math.max(24,Math.round(W/10)), bh=Math.max(24,Math.round(H/10)); bl.width=bw; bl.height=bh; x=bl.getContext("2d"); x.imageSmoothingQuality="high";
    if(FILTER_OK){ x.filter="blur(1.6px)"; x.drawImage(sc,-2,-2,bw+4,bh+4); x.filter="none"; } else { var m=mk(Math.max(8,bw>>2),Math.max(8,bh>>2)); m.getContext("2d").drawImage(sc,0,0,m.width,m.height); x.drawImage(m,0,0,bw,bh); }
    x.fillStyle=veil||"rgba(255,248,232,.42)"; x.fillRect(0,0,bw,bh); put("blr",bl);
    if(!grid||grid.k!==i+"|"+W+"|"+H+veil){ var g=mk(16,10), y=g.getContext("2d",{willReadFrequently:true}); y.imageSmoothingQuality="high"; y.drawImage(bl,0,0,16,10); grid={k:i+"|"+W+"|"+H+veil,p:y.getImageData(0,0,16,10).data};   // frosted light
      y.drawImage(sc,0,0,bw,bh,0,0,1,1); var z=mk(48,30), zx=z.getContext("2d"); zx.imageSmoothingQuality="high"; zx.drawImage(sc,0,0,48,30); y.drawImage(z,0,0,16,10); grid.s=y.getImageData(0,0,16,10).data; }
    done=k; doneI=i; return true; }
  function light(x,y,v){ var W=page.W, H=page.H, gx=Math.max(0,Math.min(14.99,x/W*16-.5)), gy=Math.max(0,Math.min(8.99,y/H*10-.5)), a=gx|0, b=gy|0, fx=gx-a, fy=gy-b, r=[0,0,0];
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
      if(dead) return false; if(!gl) init(); if(dead) return false; var lb=label(i); var SCAP=page.cap(); if(ready<2||!lb||!SCAP) return false; if(!scene(i)) return false;
      var W=page.W, H=page.H, K=k*.7913, px=bx+38.8*k, py=by+41.8*k, pw=377*K, ph=633*K, tr=ctx.getTransform().a||1;
      var v=page.frosted(i);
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
          pendingKey=""; bakeComp(cv,meta); page.redraw();
        },0);
      }
      if(compMeta && compI===i){
        ctx.drawImage(comp,bx-pad,by+(dy||0)-pad,bw,bh);
        return true;
      }
      return false; }, cap:capC, off:function(){ return dead; }, prep:function(i){ if(!dead){ if(!gl) init(); if(!dead&&i>=0) label(i); } }, warm:function(){ if(gl&&!dead) SLUGS.forEach(function(x,i){ label(i); }); }};
}
