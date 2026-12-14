/* ENZIWA, the Collection background (13 Dec 2026): the master pattern as a faint cream on cream relief, seen through vertical fluted glass.
   Plain WebGL2, one full screen triangle, one picture (img/pattern-relief.webp, a blurred greyscale height map of the pattern, tiled).
   Each glass rib is a small lens: it bends and flips the picture a little, shades like a round ridge and catches a soft line of light.
   Soft folds slowly wander across the ribs and the picture drifts a few pixels a second. Nothing is busy.
   Cheap: pixel ratio at most 1.5, stops when the section is off screen or the tab is hidden.
   No WebGL2 or reduced motion: the section's own background picture (img/pattern-fluted.webp, a still of this same look) simply stays.
   For making that still: a canvas with data-fixed="WxH" and data-t="seconds" is drawn once, at that size, with its buffer kept. */
(function(){
  var cv=document.querySelector("canvas.g-bg"); if(!cv) return;
  var sec=cv.parentNode, fixed=cv.getAttribute("data-fixed");
  var still=window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(still && !fixed) return;
  var gl=cv.getContext("webgl2",{antialias:false,alpha:false,depth:false,stencil:false,premultipliedAlpha:false,preserveDrawingBuffer:!!fixed,powerPreference:"low-power"});
  if(!gl) return;

  var VS="#version 300 es\nvoid main(){ vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); gl_Position=vec4(p*2.0-1.0,0.0,1.0); }";
  var FS="#version 300 es\nprecision highp float;\n"+
  "uniform vec2 uRes; uniform float uT; uniform float uS; uniform float uTile; uniform sampler2D uTex; uniform vec2 uTexPx;\n"+
  "out vec4 o;\n"+
  "float hs(float n){ return fract(sin(n*127.1)*43758.5453); }\n"+
  "float H(vec2 q){ return texture(uTex,q/uTexPx).r; }\n"+
  "void main(){\n"+
  "  vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uS;           // css pixels, top left origin\n"+
  "  float W=40.0;                                                   // rib width\n"+
  "  float br=1.0+0.22*sin(uT*0.21);                                 // the folds breathe\n"+
  "  float fold=14.0*br*sin(q.y*0.0052+q.x*0.0021+uT*0.13)+9.0*sin(q.y*0.0121-q.x*0.0017-uT*0.09)+5.0*sin(q.x*0.011+uT*0.07);\n"+
  "  float x=q.x+fold; float id=floor(x/W); float r=fract(x/W)*2.0-1.0;   // r: -1 left edge of a rib, +1 right edge\n"+
  "  float lens=-r*W*0.62*(1.0+0.12*sin(id*1.7+uT*0.05));            // each rib bends the picture\n"+
  "  float rl=0.06*(hs(id)-0.5)*W;                                    // ribs differ a hair\n"+
  "  vec2 d=vec2(uT*2.6,uT*-3.4);                                     // the slow drift\n"+
  "  vec2 p=vec2(q.x+lens+rl,q.y+fold*0.5)+d;\n"+
  "  p*=uTile;\n"+
  "  float h0=H(p); float e=1.6;\n"+
  "  float hx=H(p+vec2(e,0.0)); float hy=H(p+vec2(0.0,e));\n"+
  "  vec2 g=vec2(hx-h0,hy-h0)/e;\n"+
  "  float emb=dot(g,normalize(vec2(-0.7,-0.7)))*-9.0;                // light from the upper left\n"+
  "  float sh=r*0.5;                                                  // a round ridge: shaded on the right, bright on the left\n"+
  "  float edge=smoothstep(0.86,1.0,abs(r));\n"+
  "  float sheen=pow(max(0.0,1.0-abs(r+0.42+0.18*sin(id*0.7+uT*0.11))*3.1),2.6);\n"+
  "  vec3 paper=vec3(0.969,0.953,0.918), cream=vec3(0.949,0.918,0.812);\n"+
  "  float m=0.5+0.5*sin(q.x*0.0031+q.y*0.0022+uT*0.04);\n"+
  "  vec3 c=mix(paper,cream,0.15+0.65*m*m);\n"+
  "  c*=1.0-0.05*(sh*0.5+0.5)-0.035*edge;\n"+
  "  c*=1.0-0.075*h0;                                                 // the pattern, a touch darker\n"+
  "  c+=emb*0.10*vec3(1.0,0.98,0.94);                                 // and raised: lit and shaded edges\n"+
  "  c+=sheen*0.045*vec3(1.0,0.99,0.95);\n"+
  "  c=mix(c,c*vec3(0.95,0.93,0.9),0.5*edge);\n"+
  "  o=vec4(clamp(c,0.0,1.0),1.0);\n"+
  "}";
  function sh(t,s){ var x=gl.createShader(t); gl.shaderSource(x,s); gl.compileShader(x); if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){ console.warn(gl.getShaderInfoLog(x)); return null; } return x; }
  var vs=sh(gl.VERTEX_SHADER,VS), fs=sh(gl.FRAGMENT_SHADER,FS); if(!vs||!fs) return;
  var pr=gl.createProgram(); gl.attachShader(pr,vs); gl.attachShader(pr,fs); gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  var U={}; ["uRes","uT","uS","uTile","uTex","uTexPx"].forEach(function(n){ U[n]=gl.getUniformLocation(pr,n); });
  var tex=gl.createTexture(), loaded=false, im=new Image();
  var TILE_CSS=function(){ return window.innerWidth<=700?380:520; };   // pattern width in css pixels
  /* the picture goes up as RGBA, its red channel is the height */
  im.onload=function(){
    var c=document.createElement("canvas"); c.width=im.naturalWidth; c.height=im.naturalHeight; var x=c.getContext("2d"); x.drawImage(im,0,0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    loaded=true; start();
  };
  im.src=cv.getAttribute("data-tex");

  var W=0,H=0,S=1,t=0,last=0,raf=0,onscreen=true,visible=!document.hidden,started=false;
  function size(){
    var dp=Math.min(window.devicePixelRatio||1,1.5);
    if(fixed){ var a=fixed.split("x"); W=+a[0]; H=+a[1]; S=1; }
    else{ var r=cv.getBoundingClientRect(); W=Math.max(2,Math.round(r.width*dp)); H=Math.max(2,Math.round(r.height*dp)); S=dp; }
    if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
    gl.viewport(0,0,W,H);
  }
  function draw(){
    var tw=im.naturalWidth, th=im.naturalHeight, tile=TILE_CSS();   // texture px per css px
    gl.uniform2f(U.uRes,W,H); gl.uniform1f(U.uT,t); gl.uniform1f(U.uS,S);
    gl.uniform1f(U.uTile,tw/tile); gl.uniform1i(U.uTex,0); gl.uniform2f(U.uTexPx,tw,th);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  function frame(now){
    raf=0; if(!(onscreen&&visible)){ last=0; return; }
    if(last) t+=Math.min(0.1,(now-last)/1000); last=now;
    draw(); cv.classList.add("on");
    raf=requestAnimationFrame(frame);
  }
  function go(){ if(!raf && loaded && onscreen && visible && !fixed){ last=0; raf=requestAnimationFrame(frame); } }
  function start(){
    if(started) return; started=true;
    size();
    if(fixed){ t=parseFloat(cv.getAttribute("data-t")||"0"); draw(); cv.classList.add("on"); cv.setAttribute("data-done","1"); return; }
    t=Math.random()*20;
    if("IntersectionObserver" in window){ new IntersectionObserver(function(es){ onscreen=es[es.length-1].isIntersecting; go(); },{rootMargin:"60px"}).observe(sec); }
    document.addEventListener("visibilitychange",function(){ visible=!document.hidden; go(); });
    if("ResizeObserver" in window) new ResizeObserver(function(){ size(); if(!raf&&loaded) draw(); }).observe(cv); else window.addEventListener("resize",size);
    cv.addEventListener("webglcontextlost",function(e){ e.preventDefault(); cv.classList.remove("on"); if(raf){ cancelAnimationFrame(raf); raf=0; } });
    go();
  }
})();
