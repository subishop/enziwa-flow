/* Small helpers shared by scenes.js and its parts. */
export function cl(x){return x<0?0:x>1?1:x}
export function rng(t,a,b){return cl((t-a)/(b-a))}
export function ease(x){return x*x*(3-2*x)}
export function toward(v,goal,maxStep){return v<goal?Math.min(goal,v+maxStep):Math.max(goal,v-maxStep)}
export function mk(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
export function rgbOf(h){ h=h.replace("#",""); return [0,2,4].map(function(k){return parseInt(h.substr(k,2),16)}); }
export var FILTER_OK=(function(){ try{ var t=mk(1,1).getContext("2d"); t.filter="blur(2px)"; return t.filter==="blur(2px)"; }catch(e){ return false; } })();   // Safari has no canvas filter
