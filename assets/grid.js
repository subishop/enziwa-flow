/* ENZIWA, The Collection grid (13 Dec 2026): Home scroll switch, and the tap on a tile (a soft fade to brand blue, then the scent page).
   The cap lift and spray animation will hook in here later. */
(function(){
  var de=document.documentElement, page=document.body.getAttribute("data-page");
  if(page==="home"){
    de.classList.add("grid-scroll");
    var past=false;
    function chk(){ var p=window.scrollY>window.innerHeight*0.45; if(p!==past){ past=p; de.classList.toggle("past-hero",p); } }
    window.addEventListener("scroll",chk,{passive:true}); window.addEventListener("resize",chk); chk();
  }
  var still=window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("click",function(e){
    var a=e.target.closest && e.target.closest("a.tile"); if(!a) return;
    if(e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || still) return;
    e.preventDefault();
    var v=document.createElement("div"); v.style.cssText="position:fixed;inset:0;z-index:3000;pointer-events:none;background:#116B9E;opacity:0";
    document.body.appendChild(v);
    if(v.animate) v.animate([{opacity:0},{opacity:1}],{duration:300,easing:"ease-in",fill:"forwards"});
    var url=a.href; setTimeout(function(){ location.href=url; },310);
  });
  window.addEventListener("pageshow",function(ev){ if(ev.persisted){ var x=document.querySelectorAll("body>div[style*='z-index:3000']"); for(var i=0;i<x.length;i++) x[i].remove(); } });
})();
