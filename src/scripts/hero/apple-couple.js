/* The breathing couple for Apple browsers (Safari, and every browser on iPhone and iPad), which cannot draw the transparency in
   couple-breath.webm. couple-breath-apple.mp4 is a plain video that they can all play: the couple on black on the left half, their outline
   in white on the right half (tools/make_apple_couple.mjs). Each frame is drawn on a canvas with the outline as its transparency.
   The clip is one whole breath, so it plays in a loop and is only nudged to stay with the spray. If anything fails, the still stays. */
var FRAG="precision mediump float;varying vec2 v;uniform sampler2D t;"+
  "void main(){float a=smoothstep(.02,.98,texture2D(t,vec2(.5+v.x*.5,v.y)).g);vec3 c=texture2D(t,vec2(min(v.x*.5,.499),v.y)).rgb;gl_FragColor=vec4(min(c,vec3(a)),a);}";   // colours are already multiplied by the outline
var VERT="attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}";
var W=800, H=1194, FPS=24;
var CHEST=[0.36,0.36];   // from the left and top: always on the man's shirt, so an empty first frame is noticed

/* box: #heroCouple, v: the video in it. blob: the clip, already downloaded; url: its address. phase(): where the breath is now, 0 to 1.
   Returns tick(), called every frame, and pause(). */
export function appleCouple(box,v,blob,url,phase){
  var cv=document.createElement("canvas"), gl, shown=false, lastFrame=-1, wantTap=false;
  cv.width=W; cv.height=H;
  gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});
  if(!gl || !setup()) return null;
  cv.addEventListener("webglcontextlost",function(e){ e.preventDefault(); show(false); });
  cv.addEventListener("webglcontextrestored",function(){ lastFrame=-1; setup(); });
  cv.style.visibility="hidden"; box.appendChild(cv);
  v.className="feed";   // out of sight but still in the page: Safari gives black frames for a video that is not
  v.muted=true; v.loop=true; v.preload="auto";
  // the downloaded copy first: iPhones only play a video by address from a server that sends files in pieces, and Cloudflare does not
  v.addEventListener("error",function(){ v.src=url; },{once:true});
  v.src=URL.createObjectURL(blob);

  function setup(){
    var pr=gl.createProgram();
    [[gl.VERTEX_SHADER,VERT],[gl.FRAGMENT_SHADER,FRAG]].forEach(function(s){ var sh=gl.createShader(s[0]); gl.shaderSource(sh,s[1]); gl.compileShader(sh); gl.attachShader(pr,sh); });
    gl.bindAttribLocation(pr,0,"p"); gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)) return false;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(x){ gl.texParameteri(gl.TEXTURE_2D,x[0],x[1]); });
    gl.viewport(0,0,W,H);
    return true;
  }
  function show(on){
    shown=on; cv.style.visibility=on?"":"hidden"; box.classList.toggle("vok",on);   // .vok takes the still away
  }
  function draw(){
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,v); gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    if(shown) return;
    var px=new Uint8Array(4); gl.readPixels(Math.round(W*CHEST[0]),Math.round(H*(1-CHEST[1])),1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);
    if(px[3]>200) show(true);
  }
  function play(){
    if(!v.paused || wantTap || v.error) return;
    var p=v.play();
    if(p && p.catch) p.catch(function(err){   // Low Power Mode refuses until the visitor touches the page; AbortError is only our own pause()
      if(!err || err.name!=="NotAllowedError") return;
      wantTap=true;
      var go=function(){ document.removeEventListener("touchend",go); document.removeEventListener("click",go); wantTap=false; play(); };
      document.addEventListener("touchend",go,{passive:true}); document.addEventListener("click",go);
    });
  }
  function follow(){   // stay with the breath: a jump when far off, else a slightly faster or slower pace nobody can see
    var L=v.duration, d=phase()*L-v.currentTime; d-=Math.round(d/L)*L;
    if(Math.abs(d)>0.5){ v.currentTime+=d<0&&v.currentTime+d<0?d+L:d>0&&v.currentTime+d>=L?d-L:d; return; }
    var r=Math.abs(d)>0.08?(d>0?1.05:0.95):Math.abs(d)<0.03?1:v.playbackRate;
    if(v.playbackRate!==r) v.playbackRate=r;
  }
  return {
    tick:function(){
      play();   // before anything has loaded: an iPhone may not load a video until it is asked to play
      if(v.readyState<2 || gl.isContextLost()) return;
      if(!v.paused && !v.seeking) follow();
      var f=Math.floor(v.currentTime*FPS);
      if(v.paused || v.seeking || (f===lastFrame && shown)) return;
      lastFrame=f; draw();
    },
    pause:function(){ if(!v.paused) v.pause(); }
  };
}
