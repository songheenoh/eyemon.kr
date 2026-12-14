(function(){
var c=document.getElementById('card');if(!c)return;
var inner=c.querySelector('.inner'),g=document.querySelector('.ground'),sh=c.querySelectorAll('.shade');
var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var a=0,from=0,to=0,t0=0,run=false,D=950;
function ease(p){return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;}
function draw(){
  var r=a*Math.PI/180,s=Math.abs(Math.sin(r)),k=Math.abs(Math.cos(r)),w=c.offsetWidth;
  /* lift toward the viewer and tip back a little while side-on */
  inner.style.transform='translateZ('+(s*w*.1).toFixed(2)+'px) rotateX('+(s*5).toFixed(2)+'deg) rotateY('+a.toFixed(2)+'deg)';
  var o=(s*.9).toFixed(3);sh[0].style.opacity=o;sh[1].style.opacity=o;
  /* shadow on the ground narrows as the card turns, drops and softens as it lifts */
  g.style.transform='translateY('+(w*(.045+s*.07)).toFixed(1)+'px) scaleX('+(.1+.9*k).toFixed(3)+') scale('+(1+s*.06).toFixed(3)+')';
  g.style.opacity=(.95-.4*s).toFixed(3);
}
function step(now){var p=Math.min(1,(now-t0)/D);a=from+(to-from)*ease(p);draw();
  if(p<1)requestAnimationFrame(step);else{run=false;a=to;draw();}}
function flip(){
  from=a;to+=180;t0=performance.now();
  c.setAttribute('aria-pressed',(Math.round(to/180)%2===1)?'true':'false');
  document.body.classList.add('seen');
  if(rm){a=to;draw();return;}
  if(!run){run=true;requestAnimationFrame(step);}
}
document.addEventListener('click',flip);
draw();
})();
