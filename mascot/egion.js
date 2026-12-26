(()=>{
 const contour='M357 95 L350 95 Q336 50 297 12 Q270 36 260 91 Q243 164 246 195 C250 249 296 287 357 287 C418 287 464 249 467 195 Q470 164 456 91 Q447 36 421 12 Q382 51 364 95 Z';
 const clamp=x=>Math.max(0,Math.min(x,1));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 window.sharkHead=function(box){
  let frame,timer,blinkFrame,origin;
  const eye=(id,x,flip)=>`<g transform="translate(${x} 210) scale(${flip} 1)">
   <clipPath id="lid${id}" class="socket"><path/></clipPath>
   <g clip-path="url(#lid${id})">
    <g class="iris">
     <ellipse fill="none" stroke="#eff5ff" stroke-width="2.15" rx="29" ry="31" cx="3" cy="0"/>
     <g fill="#fff" filter="url(#catchlight)">
      <circle cx="6" cy="9" r="10.4"/>
      <circle cx="-10" cy="-6" r="4.6"/>
      <circle cx="-1" cy="-10" r="1.85"/>
     </g>
    </g>
   </g>
   <path class="rim" fill="none" stroke="#f4f8ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.85"/>
  </g>`;
  box.innerHTML=`<svg viewBox="176.5 -30 360 360" width="100%" height="100%" role="img" aria-label="Шарк" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <filter id="catchlight" x="-100%" y="-100%" width="300%" height="300%" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="5.6" result="halo"/>
    <feGaussianBlur in="SourceGraphic" stdDeviation="1.65" result="core"/>
    <feMerge><feMergeNode in="halo"/><feMergeNode in="core"/><feMergeNode in="SourceGraphic"/></feMerge>
   </filter>
   <radialGradient id="tipLight"><stop stop-color="white"/><stop offset=".14" stop-color="white" stop-opacity=".9"/><stop offset=".36" stop-color="#c5e1ff" stop-opacity=".36"/><stop offset="1" stop-color="#80bfff" stop-opacity="0"/></radialGradient>
  </defs>
  <g style="filter:drop-shadow(0 0 1.65px #eaf6ffcc) drop-shadow(0 0 7px #88caff80)">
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
  // Same quadratic arc in both directions, split into three upper and two lower cubics.
  function closedArc(w,y,h){
   const points=[-w,y+h];
   for(const [a,b] of [[-1,-1/3],[-1/3,1/3],[1/3,1],[1,0],[0,-1]]){
    const d=(b-a)/3;
    points.push(w*(a+d),y+h*a*(a+2*d),w*(b-d),y+h*b*(b-2*d),w*b,y+h*b*b)
   }
   return points
  }
  const shut=closedArc(36,-3,14),rest=closedArc(36,16,-10);
  const round=[-44,0,-44,-16,-36,-29,-24,-36,-9,-45,10,-45,24,-36,36,-29,44,-16,44,0,44,23,24,41,0,41,-24,41,-44,23,-44,0];
  const angry=[-44,-11,-44,-23,-43,-31,-40,-32,-14,-21,14,-11,39,-6,44,-5,44,-3,44,0,44,23,24,35,0,35,-24,35,-44,19,-44,-11];
  const sad=[-43,4,-43,0,-42,-3,-38,-4,-12,-6,14,-21,36,-31,42,-30,44,-16,44,-2,44,24,22,39,0,39,-22,39,-43,24,-43,4];
  const tired=[-44,5,-44,0,-43,-1,-39,-1,-17,-1,18,-1,39,-1,43,-1,44,0,44,5,44,23,25,31,0,31,-25,31,-44,23,-44,5];
  const squint=[-39,4,-39,0,-38,-2,-33,-3,-9,-7,9,-7,33,-3,38,-2,39,0,39,4,36,12,22,19,0,19,-22,19,-36,12,-39,4];
  const pose=(shape,scale=1,y=0,reach=12)=>[...shape,scale,y,reach,+(shape===shut||shape===rest)];
  const happy=pose(happyEyes,1.06,-9),neutral=pose(relaxed),wide=pose(round,.98,-2);
  const fear=[-42,0,-42,-23,-34,-33,-25,-36,-12,-40,8,-37,25,-30,37,-25,43,-17,43,-1,43,22,25,32,0,32,-27,32,-42,25,-42,0];
  const tender=[-39,15,-42,6,-44,0,-42,-10,-37,-41,34,-41,41,-10,44,0,42,6,40,15,27,11,15,9,0,9,-15,9,-27,11,-39,15];
  const stern=[-42,-8,-42,-16,-41,-21,-36,-20,-12,-15,14,-9,36,-5,41,-4,42,-3,42,1,39,12,22,17,0,17,-24,17,-42,9,-42,-8];
  const moods=[
   ['Спокойствие','спокоен',neutral],
   ['Радость','радуется',happy],
   ['Удивление','удивлён',wide],
   ['Скепсис','смотрит скептически',pose(relaxed,1,0),pose(round,1,-2)],
   ['Злость','злится',pose(angry,1,1,9)],
   ['Грусть','грустит',pose(sad,1,3,10)],
   ['Усталость','выглядит сонным',pose(tired,.96,2,7)],
   ['Прищур','щурится',pose(squint,.83,1,5)],
   ['Подмигивание','подмигивает',happy,pose(shut)],
   ['Испуг','испуган',pose(fear,.59,-2,14)],
   ['Нежность','смотрит с нежностью',pose(tender,1.05,-10,9)],
   ['Досада','раздосадован',pose(angry,.91,4),pose(tired,.93,6,6)],
   ['Решимость','смотрит решительно',pose(stern,.8,-2,7)],
   ['Смех','смеётся',pose(shut)],
   ['Покой','прикрыл глаза',pose(rest)],
   ['Растерянность','растерян',pose(round,.89),pose(sad,.95,3)],
   ['Недоверие','смотрит с недоверием',pose(squint,.9,4,5),pose(angry,.91,3)],
   ['Восторг','в восторге',pose(round.map((n,i)=>n*.55+happyEyes[i]*.45),1.19,-5,10)]
  ];
  const pupils=box.querySelectorAll('.iris'),lids=box.querySelectorAll('.socket path'),edges=box.querySelectorAll('.rim');
  const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const curve=v=>'M'+v.slice(0,2).join(' ')+' C'+v.slice(2,32).join(' ')+' Z';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current=[neutral,neutral],look=[0,0],selected=1,aim=[0,0],intro=false;
  // One continuous contour drives both the visible rim and the pupil clip.
  const sleepy=closedArc(37,13,-8),smile=closedArc(36,5,10);
  let blinkStart=-Infinity;
  function paint(blink=0){
   current.forEach((v,i)=>{
    const amount=blink*(1-v[35]);
    const arc=blend(sleepy,smile,smooth((v[19]-v[25]+18)/26));
    const d=curve(blend(v.slice(0,32),arc,amount));
    lids[i].setAttribute('d',d);edges[i].setAttribute('d',d);
    pupils[i].style.opacity=1-smooth((Math.max(blink,v[35])-.7)/.28);
    const x=(i?-1:1)*look[0]*15,y=v[33]+v[34]*look[1];
    pupils[i].setAttribute('transform','translate('+x+' '+y+') scale('+v[32]+')');
   })
  }
  const ease=t=>{t=clamp(t);return t*t*t*(10+t*(6*t-15))};
  const lidAt=t=>smooth(t/99)-smooth((t-127)/181);
  function follow(x,y){
   box.style.setProperty('--shift-x',(x*1.65)+'%');
   box.style.setProperty('--shift-y',(y*1.25)+'%');
  }
  function idle(){
   if(reduced)return;
   timer=setTimeout(()=>{
    const start=blinkStart=performance.now();
    function blink(now){
     const t=now-start;
     paint(lidAt(t));
     if(t<308)blinkFrame=requestAnimationFrame(blink);else idle()
    }
    blinkFrame=requestAnimationFrame(blink)
   },2750+Math.random()*4350)
  }
  function set(index,x,y){
   selected=index;aim=[x,y];follow(x,y);
   cancelAnimationFrame(frame);clearTimeout(timer);cancelAnimationFrame(blinkFrame);
   if(intro){
    intro=false;eyes.style.opacity=1;tip.style.opacity=tail.style.opacity=0;path.style.strokeDashoffset=0;
   }
   const from=current,prev=look,start=performance.now(),[, ,left,right=left]=moods[index];
   const duration=from[0].every((v,i)=>v===left[i])&&from[1].every((v,i)=>v===right[i])?320:500;
   function step(now){
    const t=reduced?500:now-start,p=ease(t/500);
    current=t>=duration?[left,right]:[blend(from[0],left,p),blend(from[1],right,p)];
    look=blend(prev,aim,smooth(t/245));paint(lidAt(now-blinkStart));
    if(t<duration)frame=requestAnimationFrame(step);else idle()
   }
   step(start)
  }
  function stop(){
   clearTimeout(timer);cancelAnimationFrame(frame);cancelAnimationFrame(blinkFrame);
   intro=false;box.hidden=true;
  }
  function play(done){
   selected=1;aim=[0,0];box.hidden=false;
   clearTimeout(timer);cancelAnimationFrame(frame);cancelAnimationFrame(blinkFrame);
   intro=true;blinkStart=-Infinity;follow(0,0);origin=null;look=[0,0];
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
    if(t>=4400)follow(...aim);
    const m=moods[selected],p=ease((t-4400)/500);
    current=[blend(neutral,m[2],p),blend(neutral,m[3]||m[2],p)];
    look=blend([0,0],aim,p);paint(lidAt(t-3440)+lidAt(t-3970));
    if(t<4900)frame=requestAnimationFrame(draw);
    else{intro=false;idle();done?.()}
   }
   draw(performance.now());
  }
  function cue({emotion=moods[selected][0],gaze=aim}){
   const index=moods.findIndex(m=>m[0]===emotion);
   set(index<0?selected:index,...gaze);
  }
  return {play,stop,cue};
 };
})();
