/* ENZIWA scene framing: where a scent's picture and name sit on a screen. The ONE copy of these sums, as plain functions on ENZ.framing:
   numbers in, numbers out, nothing read from the page and nothing drawn.
   Used by scenes.js (the scent page), grid.js (the Collection tap, which must land on exactly the picture the page then shows) and hero.js
   (Home's name). Each scent's own numbers are in src/data/scene-frames.mjs. BaseLayout loads this file before those three.
   W, H: screen size in CSS px. shape: "tall" (upright screens) or "wide". word: the name outline's {w,h}. */
(function(){
  var NAMEBOX={x:0.17, y:0.09, w:0.66};          // where the name sits, as a share of the scene image (left, top, width)
  var DEPTH={sky:0.15, word:0.4, fg:1};          // the sky barely moves, the name a little, the people and land most
  var SPARE=1.08;                                // scene image covers the screen with a little spare edge for the movement
  var PARALLAX=0.67;                             // TJ's setting (13 Nov 2026)
  var REST_U=0.49;                               // how far a scene has drifted when it is first seen at rest (0 to 1)
  var NAVCLR=56;                                 // Home and About end 46px down; the blend name always starts below them (TJ, 21 Nov)
  var BOTTLE={cx:427, base:436, capTop:50, capRest:178};   // in the 854 x 480 bottle frame: centre, foot, highest cap top, cap top at rest

  function shape(W,H){ return W/H<0.9 ? "tall" : "wide"; }
  /* (13 Dec 2026) the small ENZIWA logo sits centred at the top of every page but Home, right above the scent name: on wide
     screens the big name starts 8px lower so it does not crowd the logo (the logo ends 36px down); phones keep 56 */
  function nameClear(shape){ return shape==="wide" ? 64 : NAVCLR; }

  // the bottle frame's place at rest: scale, left, top. Upright screens (phones and portrait tablets) get the smaller bottle (TJ, 21 Nov)
  function bottle(W,H){
    var mob=shape(W,H)==="tall", base=H*(mob?0.43:0.60), capT=H*(mob?0.03:0.04), s=(base-capT)/(BOTTLE.base-BOTTLE.capTop);
    return {s:s, x:W/2-BOTTLE.cx*s, y:base-BOTTLE.base*s};
  }
  // the smallest picture size that covers the screen with its spare edge. f: anything with the picture's w and h
  function cover(f,W,H){
    var w=W*SPARE, h=w*f.h/f.w; if(h<H*SPARE){ h=H*SPARE; w=h*f.w/f.h; }
    return {w:w, h:h};
  }

  // reading a placed picture p (from place): its top left corner, and the name's top and width
  function top(p,H){ return p.y0!=null ? p.y0 : (H-p.h)/2; }     // a picture anchored to the bottle or the name keeps its own top
  function left(p,W){ return p.x0!=null ? p.x0 : (W-p.w)/2; }    // a picture slid sideways to keep its people in frame
  function nameTop(p,W,H){ return p.ny!=null ? p.ny : Math.max(top(p,H)+NAMEBOX.y*p.h, nameClear(shape(W,H))); }
  function nameWidth(p){ return p.nw||NAMEBOX.w*p.w; }

  /* (TJ, 22 Nov) the bottle never covers the blend name while it rests: the name sits above the bottle's cap. It moves up first, and only
     shrinks when there is still no room. On upright screens it also stays above the blend buttons and inside the screen edges. */
  function fitName(p,word,W,H){
    var sh=shape(W,H), clr=nameClear(sh), b=bottle(W,H), lim=b.y+BOTTLE.capRest*b.s-12, nw=NAMEBOX.w*p.w;
    if(sh==="tall"){ nw=Math.min(nw,W-36); var pt=Math.max(104,H*0.13);   // where the number column used to start; the names keep that size
      if(pt>clr+30) lim=Math.min(lim,pt-8); }
    var band=lim-clr; if(band<20) return;
    nw=Math.min(nw,band*word.w/word.h);
    var nh=nw*word.h/word.w, y=Math.max(top(p,H)+NAMEBOX.y*p.h, clr);
    p.nw=nw; p.ny=Math.max(clr,Math.min(y,lim-nh));
  }

  /* One scene on one screen. f: the scent's frame for this shape (scene-frames.mjs, wide or tall).
     Gives {w, h} of the picture, plus y0 / x0 where it is not centred and ny / nw where the name was fitted: read them with top, left, nameTop, nameWidth. */
  function place(f,word,W,H){
    var sh=shape(W,H), p=cover(f,W,H);
    if(f.head && sh==="tall"){   /* anchored picture (TJ, 21 Nov): the people's heads land 14px under the bottle's base on every
         upright screen; the picture is only enlarged when that would leave a gap at the top or bottom */
      var b=bottle(W,H), want=b.y+BOTTLE.base*b.s+14;
      p.h=Math.max(W*SPARE*f.h/f.w, want/f.head, (H-want)/(1-f.head))*(f.zoom||1); p.w=p.h*f.w/f.h;   // zoom: the people a little larger
      p.y0=want-f.head*p.h;
    }
    fitName(p,word,W,H);
    if(f.headW && sh==="wide"){  /* (TJ, 21 Nov) the people's heads land just under the blend name on every desktop screen;
         headW is how far down the picture their heads start. The picture still covers the whole screen. */
      if(f.zoomW){ p.w*=f.zoomW; p.h*=f.zoomW; }   /* (TJ, 3 Dec) zoomW: a picture with little room above the heads is enlarged a touch, so the heads can rise into the name; the name keeps its size */
      var foot=(p.ny!=null?p.ny:nameClear(sh))+nameWidth(p)*word.h/word.w, wantW=Math.max(foot+28,H*0.3);
      if(f.headGap!=null) wantW=foot+f.headGap;   // (4 Dec) a page can pin the heads a set gap under the foot of its name
      p.y0=Math.min(0,Math.max(H-p.h, wantW-f.headW*p.h));
    }
    if(f.midX) p.x0=Math.min(0,Math.max(W-p.w, W/2-f.midX*p.w));   /* (TJ, 27 Nov) the couple's middle (midX, a fraction of the picture width) sits on the middle of the screen */
    if(f.keepR){  /* a picture with people near its right edge slides left until that edge is inside the screen (wide or tall) */
      var lim=W-16-f.keepR*p.w; if((W-p.w)/2>lim) p.x0=Math.max(W-p.w+1,lim);
    }
    return p;
  }

  /* How far a layer has moved, [x, y], kept inside the picture's spare edge. u: the scene's drift (0 to 1). depth: from DEPTH, or a frame's fgd.
     par: PARALLAX, or 0 for reduced motion. tx, ty: pointer or tilt (-0.5 to 0.5), left out = none. */
  function drift(p,W,H,u,depth,par,tx,ty){
    var x0=left(p,W), lt=-x0-1, rt=x0+p.w-W-1, y0=top(p,H), up=-y0-1, dn=y0+p.h-H-1;   // room to slide right (lt), left (rt), down (up) and up (dn)
    var ox=-(tx||0)*p.w*.012*depth*par*2, oy=(.5-u)*p.h*.06*depth*par*2-(ty||0)*p.h*.01*depth*par*2;
    return [Math.max(-Math.max(0,rt),Math.min(Math.max(0,lt),ox)), Math.max(-Math.max(0,dn),Math.min(Math.max(0,up),oy))];
  }

  window.ENZ=window.ENZ||{};
  window.ENZ.framing={NAMEBOX:NAMEBOX, DEPTH:DEPTH, PARALLAX:PARALLAX, REST_U:REST_U, NAVCLR:NAVCLR, BOTTLE:BOTTLE,
    shape:shape, nameClear:nameClear, bottle:bottle, cover:cover, place:place, top:top, left:left, nameTop:nameTop, nameWidth:nameWidth, drift:drift};
})();
