// (16 Dec 2026, TJ) Listen: each scent's description read aloud (assets/voice-SLUG.mp3). Nothing downloads until it is pressed, it never starts by
// itself, and it stops when the pop-up shuts, the scent changes or the page is left, so two voices never overlap.
var VLEN={"tamu-orchard":31,"velvet-zawadi":29,"ruby-oba":29,"oud-panga":29,"omeya-dew":37,"timbila-truffle-royale":31,"sabo-silk":27};   // seconds

/* url: ENZ.url. Returns el, the button; set(slug), to change scent; and stop(). */
export function listenButton(url){
  var lsn=document.createElement("button"), VO=null, voK=""; lsn.type="button"; lsn.className="lsn";
  lsn.innerHTML='<span class="l-fill" aria-hidden="true"></span><svg class="l-ic" viewBox="0 0 16 16" aria-hidden="true"><path class="l-play" d="M3 1.5 14 8 3 14.5Z"/><path class="l-pause" d="M3 2h3.6v12H3ZM9.4 2H13v12H9.4Z"/></svg><span class="l-tx"></span><span class="l-t"></span>';
  function voSay(w){ lsn.querySelector(".l-tx").textContent=w; lsn.setAttribute("aria-label",w==="Listen"?"Listen to the description":w); }
  function voDraw(){ var d=VO&&isFinite(VO.duration)&&VO.duration?VO.duration:(VLEN[voK]||30), c=VO?VO.currentTime:0, s=Math.max(0,Math.round(d-c));
    lsn.querySelector(".l-t").textContent=Math.floor(s/60)+":"+("0"+s%60).slice(-2); lsn.querySelector(".l-fill").style.transform="scaleX("+(c/d).toFixed(4)+")"; if(VO&&!VO.paused) requestAnimationFrame(voDraw); }
  function voStop(){ var a=VO; VO=null; if(a){ a.pause(); a.removeAttribute("src"); a.load(); } lsn.classList.remove("on"); }
  function voSet(slug){ voStop(); voK=slug; lsn.style.display=VLEN[voK]?"":"none"; voSay("Listen"); voDraw(); }
  lsn.onclick=function(e){ e.stopPropagation();
    if(!VO){ var a=VO=new Audio(url("assets/voice-"+voK+".mp3")), mine=function(f){ return function(){ if(VO===a) f(); }; };
      a.addEventListener("playing",mine(function(){ lsn.classList.add("on"); voSay("Pause"); voDraw(); }));
      a.addEventListener("pause",mine(function(){ lsn.classList.remove("on"); if(!a.ended) voSay("Keep listening"); }));
      a.addEventListener("ended",mine(function(){ a.currentTime=0; lsn.classList.remove("on"); voSay("Listen again"); voDraw(); }));
      a.addEventListener("error",mine(function(){ VO=null; lsn.classList.remove("on"); voSay("Try again"); })); }
    var v=VO; if(v.paused){ if(!v.currentTime) voSay("Loading"); var p=v.play(); if(p&&p.catch) p.catch(function(){ if(VO===v&&v.paused) voSay("Listen"); }); } else v.pause(); };
  lsn.onkeydown=function(e){ if(e.key===" "){ e.preventDefault(); e.stopPropagation(); if(!e.repeat) lsn.click(); } };   // the page blocks Space while the pop-up is open
  window.addEventListener("pagehide",function(){ if(VO) VO.pause(); });
  document.addEventListener("visibilitychange",function(){ if(document.hidden&&VO) VO.pause(); });
  return {el:lsn, set:voSet, stop:voStop};
}
