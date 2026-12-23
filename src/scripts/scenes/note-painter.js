// one shared WebGL painter brings every picture to life: depth parallax with the pointer or phone tilt, a soft breeze, a slow glint of light.
// (23 Dec 2026) The painter only queues a note; flush() paints all queued notes side by side on the one WebGL canvas in a single pass and then
// copies each into its own tile. Copying out of WebGL makes the browser wait for the GPU, so one wait per refresh instead of one per note
// (nine waits every 40 ms kept every frame at 50-90 ms while the pop-up was open).
export function notePainter(){
  var c=document.createElement("canvas"), gl=c.getContext("webgl",{preserveDrawingBuffer:true,premultipliedAlpha:false,alpha:true});
  if(!gl) return null;
  function sh(type,src){ var s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) console.error("note painter:",gl.getShaderInfoLog(s)); return s; }
  var pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}"));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,
    // cut-out plant: sways from its stem (base still, top moves most), shifts in depth with the pointer, a slow glint passes over it
    "precision mediump float;uniform sampler2D I,D;uniform vec2 M;uniform float T,P,A;varying vec2 v;"+
    "void main(){float up=pow(1.-v.y,1.6);float d=texture2D(D,v).r;"+
    "vec2 o=M*(d-.45)*.016*mix(.6,up,A);"+
    "o.x+=(sin(T*.8+P)*.014+sin(T*1.9+P*2.+v.y*6.)*.003)*up*A;o.y+=cos(T*1.3+P+v.x*5.)*.002*up*A;"+
    "vec4 c=texture2D(I,clamp(v-o,0.,1.));"+
    "float s=v.x+v.y*.6-mod(T*.11+P*.1,2.6)+.4;float g=exp(-s*s/.012);"+
    "c.rgb+=g*.14*d*smoothstep(.45,1.,dot(c.rgb,vec3(.333)));gl_FragColor=c;}"));
  gl.linkProgram(pr); gl.useProgram(pr);
  var bf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var lp=gl.getAttribLocation(pr,"p"); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  gl.uniform1i(gl.getUniformLocation(pr,"I"),0); gl.uniform1i(gl.getUniformLocation(pr,"D"),1);
  var uM=gl.getUniformLocation(pr,"M"), uT=gl.getUniformLocation(pr,"T"), uP=gl.getUniformLocation(pr,"P"), uA=gl.getUniformLocation(pr,"A");
  gl.clearColor(0,0,0,0);
  function tex(img){ var t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t);
    [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img); return t; }
  var jobs=[], MAXW=2048, upQ=[], upBusy=false;
  c.width=2048; c.height=512;                                 // room for a phone's nine notes in one row (most computers fit too)
  /* (23 Dec 2026) a note's two pictures go to the GPU as soon as both have arrived, one note per task and decoded in the background
     (ImageBitmap) first, so opening the pop-up does not upload eighteen pictures inside one frame. */
  function bm(im){ return window.createImageBitmap ? createImageBitmap(im).catch(function(){ return im; }) : Promise.resolve(im); }
  function upNext(){ if(upBusy) return; var n=upQ.shift(); if(!n) return; upBusy=true;
    Promise.all([bm(n.img),bm(n.dep)]).then(function(b){ setTimeout(function(){ upBusy=false;
      if(!n.tex && !gl.isContextLost()) n.tex=[tex(b[0]),tex(b[1])];
      b.forEach(function(x){ if(x.close) x.close(); }); upNext(); },0); }); }
  function ng(n,w,h,time,mxv,myv,ph,sway,dst){ if(w>0&&h>0) jobs.push({n:n,w:w,h:h,t:time,mx:mxv,my:myv,ph:ph,sw:sway,dst:dst}); }
  ng.up=function(n){ if(n.tex) return true; ng.prep(n); return false; };
  ng.prep=function(n){ if(!n.tex && upQ.indexOf(n)<0){ upQ.push(n); upNext(); } };
  ng.flush=function(){
    if(!jobs.length) return; var J=jobs; jobs=[];
    var x=0, y=0, rh=0, aw=0;                                   // shelf packing: left to right, a new row when the width runs out
    J.forEach(function(j){ if(x+j.w>MAXW){ x=0; y+=rh; rh=0; } j.x=x; j.y=y; x+=j.w; rh=Math.max(rh,j.h); aw=Math.max(aw,x); });
    var ah=y+rh;
    // resizing a WebGL canvas reallocates its buffers (35-70 ms), so it is sized once up front and only ever grows, to a power of two
    var p2=function(v){ var q=1; while(q<v) q*=2; return q; };
    if(c.width<aw||c.height<ah){ c.width=Math.max(c.width,p2(aw)); c.height=Math.max(c.height,p2(ah)); }
    gl.viewport(0,0,c.width,c.height); gl.clear(gl.COLOR_BUFFER_BIT);
    J.forEach(function(j){ var n=j.n;
      gl.viewport(j.x,c.height-j.y-j.h,j.w,j.h);                // GL counts rows from the bottom
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,n.tex[0]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,n.tex[1]);
      gl.uniform2f(uM,j.mx,j.my); gl.uniform1f(uT,j.t); gl.uniform1f(uP,j.ph); gl.uniform1f(uA,j.sw==null?1:j.sw); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); });
    J.forEach(function(j){ var c2=j.dst.getContext("2d"); c2.clearRect(0,0,j.dst.width,j.dst.height); c2.drawImage(c,j.x,j.y,j.w,j.h,0,0,j.w,j.h); });
  };
  return ng;
}
