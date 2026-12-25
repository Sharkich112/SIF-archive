(()=>{
 const contour='M357 95 L350 95 Q336 50 297 12 Q270 36 260 91 Q243 164 246 195 C250 249 296 287 357 287 C418 287 464 249 467 195 Q470 164 456 91 Q447 36 421 12 Q382 51 364 95 Z';
 const clamp=x=>Math.max(0,Math.min(x,1));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 window.sharkHead=function(box){
  let frame,timer,blinkFrame,origin;
  const eye=(id,x,flip)=>`<g transform="translate(${x} 210) scale(${flip} 1)">
   <clipPath id="lid${id}" class="socket"><path/></clipPath>
   <clipPath id="blink${id}"><path class="shutter"/></clipPath>
   <g clip-path="url(#blink${id})">
    <g clip-path="url(#lid${id})">
     <g class="iris" fill="none" stroke="#f1f7ff" stroke-width="1.85">
      <ellipse rx="32" ry="34" cx="3" cy="0"/>
      <circle cx="6" cy="9" r="10.4"/>
      <circle cx="-10" cy="-6" r="4.6"/>
      <circle cx="-1" cy="-10" r="1.65" stroke-width="1.35"/>
     </g>
    </g>
    <path class="rim" fill="none" stroke="#f4f8ff" stroke-linejoin="round" stroke-width="2.85"/>
   </g>
   <g clip-path="url(#lid${id})"><path class="moving" fill="none" stroke="white" stroke-width="2.7"/></g>
   <path class="lash" fill="none" stroke="white" stroke-linecap="round" stroke-width="3"/>
  </g>`;
  box.innerHTML=`<svg viewBox="176.5 -30 360 360" width="100%" height="100%" role="img" aria-label="Шарк" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <radialGradient id="tipLight"><stop stop-color="white"/><stop offset=".14" stop-color="white" stop-opacity=".9"/><stop offset=".36" stop-color="#c5e1ff" stop-opacity=".36"/><stop offset="1" stop-color="#80bfff" stop-opacity="0"/></radialGradient>
  </defs>
  <g style="filter:drop-shadow(0 0 2px #e2f1ff99) drop-shadow(0 0 8px #8bc5ff55)">
   <path class="outline" d="${contour}" fill="none" stroke="white" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
   <g class="eyes">${eye('L',307,1)}${eye('R',406,-1)}</g>
  </g>
  <path class="tail" d="${contour}" stroke="#c3e3ff" stroke-width="7" stroke-linecap="round" fill="none" style="filter:blur(4px)"/>
  <g class="tip"><circle r="31" fill="url(#tipLight)"/><circle r="4.6" fill="white"/></g></svg>`;
  const el=s=>box.querySelector('.'+s),path=el('outline'),tip=el('tip'),tail=el('tail'),eyes=el('eyes');
  const len=path.getTotalLength();
  // Upper and lower lids share endpoints. The pupil stays round behind them.
  const relaxed=[-44,-6, -44,-16,-43,-18,-38,-18, -18,-18,18,-16,38,-16, 43,-16,44,-14,44,-6,
                 44,20,25,40,0,40, -25,40,-44,20,-44,-6];
  const happyEyes=[-32,26, -40,20,-44,9,-44,-1, -44,-50,44,-50,44,-1, 44,9,40,20,32,26,
                   23,21,10,18,0,18, -10,18,-23,21,-32,26];
  const shut=[-38,11, -32,5,-27,2,-22,0, -9,-5,9,-5,22,0, 27,2,32,5,38,11,
              26,2,13,0,0,0, -13,0,-26,2,-38,11];
  const round=[-44,0,-44,-16,-36,-29,-24,-36,-9,-45,10,-45,24,-36,36,-29,44,-16,44,0,44,23,24,41,0,41,-24,41,-44,23,-44,0];
  const angry=[-44,-11,-44,-23,-43,-31,-40,-32,-14,-21,14,-11,39,-6,44,-5,44,-3,44,0,44,23,24,35,0,35,-24,35,-44,19,-44,-11];
  const sad=[-43,4,-43,0,-42,-3,-38,-4,-12,-6,14,-21,36,-31,42,-30,44,-16,44,-2,44,24,22,39,0,39,-22,39,-43,24,-43,4];
  const tired=[-44,5,-44,0,-43,-1,-39,-1,-17,-1,18,-1,39,-1,43,-1,44,0,44,5,44,23,25,31,0,31,-25,31,-44,23,-44,5];
  const squint=[-39,4,-39,0,-38,-2,-33,-3,-9,-7,9,-7,33,-3,38,-2,39,0,39,4,36,12,22,19,0,19,-22,19,-36,12,-39,4];
  const pose=(shape,scale=1,y=0,reach=12)=>[...shape,scale,y,reach,+(shape===shut)];
  const happy=pose(happyEyes,1.06,-9),neutral=pose(relaxed),wide=pose(round,.98,-2);
  const moods=[
   ['Спокойствие','спокоен',neutral],
   ['Радость','радуется',happy],
   ['Удивление','удивлён',wide],
   ['Скепсис','смотрит скептически',pose(relaxed,1,0),pose(round,1,-2)],
   ['Злость','злится',pose(angry,1,1,9)],
   ['Грусть','грустит',pose(sad,1,3,10)],
   ['Усталость','выглядит сонным',pose(tired,.96,2,7)],
   ['Прищур','щурится',pose(squint,.83,1,5)],
   ['Подмигивание','подмигивает',happy,pose(shut)]
  ];
  const pupils=box.querySelectorAll('.iris'),lids=box.querySelectorAll('.socket path'),edges=box.querySelectorAll('.rim');
  const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const curve=v=>'M'+v.slice(0,2).join(' ')+' C'+v.slice(2,32).join(' ')+' Z';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current=[neutral,neutral],look=[0,0],selected=1,aim=[0,0],intro=false;
  const shutters=box.querySelectorAll('.shutter'),moving=box.querySelectorAll('.moving'),lashes=box.querySelectorAll('.lash');
  function paint(blink=0){
   current.forEach((v,i)=>{
    const wink=v[35];
    const lidShape=v.slice(0,32);
    const lift=(v[25]-5)*.44*blink;
    for(const n of [1,19,21,23,25,27,29,31])lidShape[n]-=lift;
    const d=curve(lidShape);
    lids[i].setAttribute('d',d);edges[i].setAttribute('d',d);
    // Reveal only the part of the eye below the descending upper lid.
    const bottom=lidShape[25],top=Math.min(v[9],v[11],v[3]);
    const y0=top-6+(bottom-top+10)*blink;
    const arc=(v[19]>v[25]?-9:12)*blink;
    const lid='M-50 '+(y0-arc)+' Q0 '+(y0+arc)+' 50 '+(y0-arc);
    shutters[i].setAttribute('d',lid+' V54 H-50 Z');
    moving[i].setAttribute('d',lid);
    moving[i].style.opacity=(1-smooth((blink-.84)/.14))*(1-wink);
    const depth=bottom-2,curveY=v[19]>v[25]?-5:5;
    lashes[i].setAttribute('d','M-30 '+(depth-curveY)+' Q0 '+(depth+curveY)+' 30 '+(depth-curveY));
    lashes[i].style.opacity=smooth((blink-.75)/.22)*(1-wink);

    edges[i].style.opacity=(1-smooth((blink-.73)/.23))*(1-smooth((wink-.8)/.2));
    pupils[i].style.opacity=(1-smooth((blink-.70)/.21))*(1-smooth((wink-.55)/.4));
    if(wink>.8){
     lashes[i].setAttribute('d','M-35 10 Q0 -17 35 10');
     lashes[i].style.opacity=smooth((wink-.8)/.2);
    }
    const x=(i?-1:1)*look[0]*18,y=v[33]+v[34]*look[1];
    pupils[i].setAttribute('transform','translate('+x+' '+y+') scale('+v[32]+')');
   })
  }
  function idle(){
   if(reduced)return;
   timer=setTimeout(()=>{
    const start=performance.now();
    function blink(now){
     const t=now-start;
     paint(smooth(t/85)-smooth((t-115)/160));
     if(t<275)blinkFrame=requestAnimationFrame(blink);else idle()
    }
    blinkFrame=requestAnimationFrame(blink)
   },2750+Math.random()*4350)
  }
  function set(index,x,y){
   selected=index;aim=[x,y];
   cancelAnimationFrame(frame);clearTimeout(timer);cancelAnimationFrame(blinkFrame);
   if(intro){
    intro=false;eyes.style.opacity=1;tip.style.opacity=tail.style.opacity=0;path.style.strokeDashoffset=0;
   }
   const from=current,prev=look,start=performance.now(),[, ,left,right=left]=moods[index];
   const duration=from[0].every((v,i)=>v===left[i])&&from[1].every((v,i)=>v===right[i])?190:500;
   function step(now){
    const t=reduced?500:now-start,p=smooth(t/500);
    current=t>=duration?[left,right]:[blend(from[0],left,p),blend(from[1],right,p)];
    look=blend(prev,aim,smooth(t/190));paint();
    if(t<duration)frame=requestAnimationFrame(step);else idle()
   }
   step(start)
  }
  function play(){
   clearTimeout(timer);cancelAnimationFrame(frame);cancelAnimationFrame(blinkFrame);
   intro=true;origin=null;look=[0,0];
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
    const blink=x=>smooth(x/85)-smooth((x-112)/155);
    const m=moods[selected],p=smooth((t-4400)/500);
    current=[blend(neutral,m[2],p),blend(neutral,m[3]||m[2],p)];
    look=blend([0,0],aim,p);paint(blink(t-3510)+blink(t-3980));
    if(t<4900)frame=requestAnimationFrame(draw);
    else{intro=false;idle()}
   }
   draw(performance.now());
  }
  return {play,set,moods,curve};
 };
})();
