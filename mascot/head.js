(()=>{
 const contour='M357 95 L350 95 Q336 50 297 12 Q270 36 260 91 Q243 164 246 195 C250 249 296 287 357 287 C418 287 464 249 467 195 Q470 164 456 91 Q447 36 421 12 Q382 51 364 95 Z';
 const clamp=x=>Math.max(0,Math.min(x,1));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 window.sharkHead=function(box){
  let frame,timer,blinkFrame,origin;
  const eye=(id,x,flip)=>`<g transform="translate(${x} 208) scale(${flip} 1)">
   <clipPath id="lid${id}"><path/></clipPath>
   <g clip-path="url(#lid${id})">
    <g class="iris">
     <ellipse rx="25" ry="29" cx="4" cy="-1" stroke="#fff" stroke-width="2.6" fill="url(#irisLight)"/>
     <ellipse cx="9" cy="8" rx="8.6" ry="9.5" fill="#fff"/>
     <circle cx="-6" cy="-7" r="4.7" fill="#fff"/>
     <circle cx="6" cy="-12" r="1.8" fill="#fff"/>
    </g>
   </g>
   <path class="rim" fill="none" stroke="#fff" stroke-linejoin="round" stroke-width="3.3"/>
  </g>`;
  box.innerHTML=`<svg viewBox="176.5 -30 360 360" width="100%" height="100%" role="img" aria-label="Шарк" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <radialGradient id="irisLight" cx=".5" cy=".9" r=".83"><stop stop-color="#b6dfff" stop-opacity=".42"/><stop offset="1" stop-color="#05080e" stop-opacity=".05"/></radialGradient>
   <radialGradient id="tipLight"><stop stop-color="white"/><stop offset=".14" stop-color="white" stop-opacity=".9"/><stop offset=".36" stop-color="#c5e1ff" stop-opacity=".36"/><stop offset="1" stop-color="#80bfff" stop-opacity="0"/></radialGradient>
  </defs>
  <g style="filter:drop-shadow(0 0 2px #e2f1ff99) drop-shadow(0 0 8px #8bc5ff55)">
   <path class="outline" d="${contour}" fill="none" stroke="white" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
   <g class="eyes">${eye('L',309,1)}${eye('R',404,-1)}</g>
  </g>
  <path class="tail" d="${contour}" stroke="#c3e3ff" stroke-width="7" stroke-linecap="round" fill="none" style="filter:blur(4px)"/>
  <g class="tip"><circle r="31" fill="url(#tipLight)"/><circle r="4.6" fill="white"/></g></svg>`;
  const el=s=>box.querySelector('.'+s),path=el('outline'),tip=el('tip'),tail=el('tail'),eyes=el('eyes');
  const rims=box.querySelectorAll('.rim,clipPath path'),len=path.getTotalLength();
  function face(happy,closed){
   const top=-28-11*happy, bottom=37-26*happy;
   const mix=v=>v+(5-v)*closed;
   const d=`M-39 0 C-39 ${mix(top)} 35 ${mix(top-6+happy*6)} 39 0 C34 ${mix(bottom)} -34 ${mix(bottom+3)} -39 0 Z`;
   for(const p of rims)p.setAttribute('d',d);
  }
  function idle(){
   timer=setTimeout(()=>{
    let start;
    function wink(now){
     start??=now;
     const t=now-start;
     face(1,smooth(t/75)-smooth((t-85)/125));
     if(t<210)blinkFrame=requestAnimationFrame(wink);else idle()
    }
    blinkFrame=requestAnimationFrame(wink)
   },2750+Math.random()*4350)
  }
  function stop(){
   clearTimeout(timer);cancelAnimationFrame(frame);cancelAnimationFrame(blinkFrame);
   box.hidden=true;
  }
  function play(done){
   stop();box.hidden=false;origin=null;
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   eyes.style.opacity=0;tip.style.opacity=0;tail.style.opacity=0;
   path.style.strokeDasharray=len+' '+(len+2);path.style.strokeDashoffset=len;
   function draw(now){
    origin??=now;
    const t=reduced?5200:now-origin;
    const s=len*smooth((t-230)/2820),point=path.getPointAtLength(s);
    path.style.strokeDashoffset=len-s;
    const glow=smooth(t/200)*(1-smooth((t-3020)/310));
    tip.setAttribute('transform','translate('+point.x+' '+point.y+')');
    tip.style.opacity=glow;
    tail.style.strokeDasharray='0 '+Math.max(0,s-62)+' '+Math.min(s,62)+' '+(len+5);
    tail.style.opacity=.8*glow;
    eyes.style.opacity=smooth((t-2950)/430);
    const blink=x=>smooth(x/80)-smooth((x-100)/128);
    face(smooth((t-4400)/500),blink(t-3570)+blink(t-3960));
    if(t<4900)frame=requestAnimationFrame(draw);
    else{if(!reduced)idle();done?.()}
   }
   draw(performance.now());
  }
  return {play,stop};
 };
})();
