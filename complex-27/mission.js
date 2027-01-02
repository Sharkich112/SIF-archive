/* СИФ / 27. Deterministic simulation for a given random source; no DOM or wall clock. */
class Mission {
 constructor(emit=()=>{},rnd=Math.random,mods={}){
  const o=this.mods=Object.freeze({...mods,...(mods.rhLamp?{steady:true}:{})});
  this.heatRate=o.rhCold?.5:o.hot?1.1:o.cool?.8:1;
  this.factor=o.rush?.5:o.loadUp?1.05:o.loadDown?.95:1;
  this.faultInterval=o.rare?3:o.rush?2:1;
  this.doorLimit=o.rush?3:o.spring?5:0;
  this.openAt=Infinity;this.readyAt=0;this.shield=!!o.rush;
  this.meetingAt=Infinity;this.fusion=null;
  this.phase=0;this.finaleQueue=[];this.specials={yin:'bounce',yang:'nova'};
  this.yinTrip=!o.fuses&&!o.rhFuse;
  this.scouts=!o.stealth&&!o.noYang;
  this.emit=emit;this.rand=(a,b)=>a+(b-a)*rnd();
  const r=this.rand;
  this.water=o.rush?100:o.dry?60:o.full?100:84;this.cooled=0;
  this.total=o.short?480:o.long?720:600;this.life=this.total;
  this.reserve=r(51,60);this.t=0;
  this.files=[['Исследования',4321],['Протоколы содержания',2862],['Архив персонала',1970]].map(([label,count])=>{
    const n=Math.floor(o.audit?r(10,15):r(5,9)),points=[];
    // Random order statistics then spread so neighbours stay at least 5% apart.
    for(let i=0;i<n;i++)points.push(Math.floor(r(0,97-5*(n-1))));
    points.sort((a,b)=>a-b);
    return {label,count,duration:r(65,84)+(o.rush?0:r(10,15))+(o.slow?r(10,15):0),points:points.map((p,i)=>3+p+5*i),p:0,done:0};
  });
  this.current=0;this.running=false;this.dialog=0;this.power=true;this.door=false;this.reset=0;
  this.episode=null;this.hitAt=-20;this.ringUntil=0;this.gasAt=0;this.mask=false;
  this.faultLoad=[10,15,20,25];
  this.faults=[0,0,0,0];this.offline=[0,0,0,0];
  this.scoutAt=null;this.nextPower=o.stable?Infinity:r(73,110)*(o.rush?2:1);this.nextFault=r(19,26)*this.faultInterval;
  // Частота каждого вида задаёт и долю в очереди, и общий темп.
  const rate=(off,up,down)=>off?0:o.rush?4:o.duo||up?1.5:down?.5:1;
  const both=o.rhRage?.2:o.rhCalm?-.3:0;
  const weight=(up,down)=>4*(1+both+(up?.2:down?-.3:0));
  const yin=o.rush?weight(o.rhYinUp,o.rhYinDown):rate(o.noYin,o.moreYin,o.lessYin),yang=o.rush?weight(o.rhYangUp,o.rhYangDown):rate(o.noYang,o.moreYang,o.lessYang);
  this.pace=(yin+yang)/2;this.speed=o.rush?this.pace/4:1;
  this.nextAttack=this.pace?r(34,45)/this.pace:Infinity;
  if(o.rush)this.nextAttack+=4/this.speed;
  this.attacks=[];
  if(o.rush&&yin!==yang){
    let share=rnd();
    for(let i=0;i<128;i++){
      share+=yin/(yin+yang);
      this.attacks.push(share>=1?'yin':'yang');
      if(share>=1)share--;
    }
  }
  while(this.pace&&this.attacks.length<64){
   if(yin===yang){this.attacks.push(...(rnd()<.5?['yang','yin']:['yin','yang']));continue}
   const group=[...Array(2*yin).fill('yin'),...Array(2*yang).fill('yang')];
   while(group.length)this.attacks.push(group.splice(Math.floor(rnd()*group.length),1)[0]);
  }
  this.repairs=0; this.blocks=0;this.blackouts=0;this.end='';this.saved=false;
 }
 get active(){return this.files[this.current]}
 get completion(){return this.files.reduce((n,f)=>n+f.p,0)/3}
 get warning(){return this.episode&&!this.episode.strike?this.episode.type:''}
 get attack(){return this.episode?.strike?this.episode.type:''}
 // Нагрев общий для двух контуров и не зависит от питания офиса.
 get heat(){return Math.max(0,Math.floor(this.t*this.heatRate+1e-8)-this.cooled)}
 get thermalLoad(){return Math.floor(this.heat/3)}
 drain(){
  if(this.end||this.water<=0)return false;
  const portion=Math.min(20,this.water);this.water-=portion;
  this.cooled+=Math.min(this.heat,portion*2.5);
  this.emit('confirm');
  return true;
 }
 get load(){
  const anomaly=this.episode?.type;
  const leaks=this.faults.reduce((sum,state,i)=>sum+(state?this.faultLoad[i]:0),0);
  return this.scaled(this.thermalLoad+leaks+(this.door?15:0)+(anomaly==='yang'?20:0));
 }
 scaled(n){return Math.round(n*this.factor*100)/100
 }
 get reactorRate(){return 1+this.load/100}
 get evac(){return Math.min(1,(this.total-this.life)/(this.total-this.reserve))}
 get gas(){return this.gasAt?Math.min(1,Math.max(0,(this.t-this.gasAt-this.gasDelay)/8)):0}
 get ring(){return Math.min(1,Math.max(0,(this.ringUntil-this.t)/this.ringTime||0))}
 copies(){
   if(this.mods.rhHard&&this.rand(0,1)<.3)return 2;
   if(this.mods.rhFew&&this.rand(0,1)<.3)return 0;
   return 1
 }
 cut(special){return (this.mods.rhRage?2:0)+(special&&this.mods.rhHard?this.rand(1,2):0)}
 // Пролёт начинается за секунду до удара. Учитываем и оставшееся
 // время закрытия, пока таймер перезарядки ещё не запущен.
 get doorAvailableAt(){return this.door?this.openAt+(this.mods.rush?5:10):this.readyAt}
 rushDue(due,kind){
   const lead=kind==='cross'?1:0;
   return Math.max(due,this.doorAvailableAt+1.75+lead)
 }
 start(){if(this.end||!this.power||this.running||!this.active)return;this.running=true;
  if(this.mods.rush)this.phase=this.current+1;
  if(this.phase===2){
    this.repeats={yin:2,yang:this.rand(0,1)<.5?2:3};
    for(const k of ['yin','yang']){
      let count=0;
      for(let i=0;i<this.repeats[k];i++)count+=this.copies();
      this.repeats[k]=count;
    }
    this.previousSpecial=null;
  }
  if(this.phase===3){
    this.finaleQueue=['relay','cross','double','eclipse','cross'].flatMap(k=>Array(this.copies()).fill(k));
    this.fusionsLeft=this.copies();
    this.meetingAt=this.fusionsLeft?this.t+this.rand(12,22):Infinity;
    this.nextAttack=Math.max(this.t+4,Math.min(this.nextAttack,this.t+6));
    this.scoutAt=null;
  }
  this.emit('start')}
 respond(which){
  if(this.end||!this.power||!this.dialog||!this.running)return;
  if(this.dialog===1&&which==='ok'){this.dialog=2;this.emit('click')}
  else if(this.dialog===2){
   if(which==='yes'){this.dialog=0;this.active.done++;this.emit('confirm')}
   else if(which==='no'){this.dialog=1;this.emit('deny')}
  }
 }
 trip(manual=false){
  if(this.end||!this.power||this.fusion&&!manual)return;
  if(this.fusion){
    this.fusion=null;if(--this.fusionsLeft>0)this.meetingAt=this.t+this.rand(15,25);this.emit('disarmed');
  }
  this.power=false;this.blackouts++;this.emit('blackout')
 }
 breaker(){if(!this.power&&!this.reset&&!this.end){this.reset=this.t+2.6;this.emit('click')}}
 restorePower(){
  if(this.end||this.power)return;
  this.power=true;this.reset=0;this.nextPower=Math.max(this.nextPower,this.t+20);
  if(this.mods.rush){
   // После ремонта привод готов. Пять секунд до нового предупреждения,
   // затем полное время реакции, даже если прошлый срок уже истёк.
   this.setDoor(false);this.readyAt=0;this.scoutAt=null;
   this.nextAttack=Math.max(this.nextAttack,this.t+5);
   this.meetingAt=Math.max(this.meetingAt,this.t+5);
  }else if(this.scouts&&this.attacks[0]==='yang'&&!this.episode&&this.evac<1&&this.scoutAt===null){
   this.nextAttack=Math.max(this.nextAttack,this.t+9);
  }
  this.emit('reset')
 }
 setDoor(closed){
  if(this.door===closed)return;
  this.door=closed;
  this.openAt=closed&&this.doorLimit?this.t+this.doorLimit:Infinity;
  if(!closed&&(this.mods.spring||this.mods.rush))this.readyAt=this.t+(this.mods.rush?5:10);
 }
 get cooldown(){return Math.max(0,Math.ceil(this.readyAt-this.t-1e-8))}
 get doorSeconds(){return this.door&&this.doorLimit?Math.ceil(this.openAt-this.t):0}
 toggle(){
  if(this.end||!this.power||this.cooldown)return;
  this.setDoor(!this.door);this.emit(this.door?'door':'open')
 }
 repair(i){
   if(!this.end&&this.power&&this.faults[i]===1&&this.offline[i]<=this.t){
    this.faults[i]=this.t+this.rand(2,4)*(this.mods.repair?2:this.mods.rush?.5:1);this.emit('click');
   }
 }
 progress(dt){
   const f=this.active;
   if(!this.running||this.dialog||!f)return;
   f.p+=100*dt/f.duration;
   if(f.done<f.points.length&&f.p>=f.points[f.done]){
    f.p=f.points[f.done];this.dialog=1;if(this.power)this.emit('prompt')
   }else if(f.p>=100-1e-10){
    f.p=100;this.running=false;this.current++;
    if(this.current===3){this.saved=true;
     this.faults.fill(0);
     this.emit('done')}
    else if(this.power)this.emit('folder');
   }
 }
 finish(outcome){this.end=outcome;this.emit('end')}
 tick(dt){
  if(this.end)return;
  // Resolve events in order even when they share a frame. At exact ties
  // the door opens before impact, and the final upload misses the deadline.
  let first=dt;
  if(this.door&&this.t+dt+1e-8>=this.openAt){
    const e=this.episode;
    const impact=e&&!e.strike?(e.whiteAt&&!e.whiteHit?e.whiteAt:e.due):Infinity;
    first=Math.min(impact,this.openAt)-this.t;
  }
  // An impact or a fusion can end the shift before the reactor runs out
  // within the same frame. Advance only to that instant, then recheck life.
  const deadline=this.episode?.due??this.fusion?.deadline;
  if(deadline>this.t&&deadline<this.t+dt){
    const maxRate=this.reactorRate+Math.ceil(dt*this.heatRate/3)*this.factor/100;
    if(this.life<=dt*maxRate+1e-8)first=Math.min(first,deadline-this.t)
  }
  if(this.current===2&&this.running&&!this.dialog&&!this.fusion){
    const f=this.active;
    if(f.done===f.points.length)first=Math.min(first,(100-f.p)*f.duration/100+1e-9)
  }
  if(first>1e-8&&dt-first>1e-8){
    this.tick(first);
    return this.tick(dt-first)
  }
  const rate=this.reactorRate,oldHeat=this.thermalLoad;
  const r=this.rand;this.t+=dt;
  const t=this.t;
  // Ускоряется только реактор. Перенос, ремонт и атаки идут по игровым секундам.
  this.life-=dt*rate;
  // Если шаг пересёк порог, добавка действует только после него.
  for(let n=oldHeat+1;n<=this.thermalLoad;n++)this.life-=Math.max(0,t-(this.cooled+3*n)/this.heatRate)*this.factor/100;
  if(this.life<=1e-8){this.life=0;return this.finish(this.saved?'saved':'blast')}
  if(this.door&&t+1e-8>=this.openAt){this.setDoor(false);this.emit('open')}
  if(!this.gasAt&&this.evac>=4/8){
   this.gasAt=t;this.gasDelay=r(40,50)*(this.mods.rush?2:1);this.emit('explosion')
  }
  if(this.gasAt&&!this.radio&&t-this.gasAt>=2){this.radio=true;this.emit('radio')}
  if(this.gas>.49&&!this.mask){this.mask=true;this.emit('mask')}
  if(this.reset&&t>=this.reset)this.restorePower();
  if(!this.fusion&&!this.saved&&t>this.nextPower&&!this.episode&&(this.mods.rush||this.nextAttack-t>12)&&this.power){
    this.trip();this.nextPower=t+r(110,155)*(this.mods.rush?2:1)
  }
  if(!this.saved&&t>=this.nextFault){
   const available=[0,1,2,3].filter(i=>!this.faults[i]);
   if(available.length){
     this.faults[available[Math.floor(r(0,available.length))]]=1;
     if(this.power)this.emit('alarm')
   }
   this.nextFault=t+r(20,33)*this.faultInterval;
  }
  this.faults.forEach((v,i)=>{if(v>1&&t>=v){
    this.faults[i]=0;this.repairs++;if(this.power)this.emit('fixed')
  }});
  // Слияние возможно только во время передачи третьей папки «Часа пик».
  if(!this.fusion&&this.phase===3&&!this.saved&&
     t>=this.meetingAt&&!this.episode&&this.power&&this.life>15){
    const path=this.emit('meet');
    if(path&&path.left&&path.right){
      this.fusion={path,since:t,contact:t+1.05,deadline:null};
      this.meetingAt=Infinity;this.scoutAt=null;
    }else this.meetingAt=t+.25;
  }
  if(this.fusion){
    const a=this.fusion;
    if(a.deadline===null&&t>=a.contact){
      a.deadline=t+r(7,9)-this.cut(true);
      this.emit('united');
    }
    if(a.deadline!==null&&t>=a.deadline)return this.finish('fusion');
    // Не выдаём запрос администратора поверх тревоги и не завершаем
    // передачу в середине проверки питания.
    return;
  }
  // Отсчёт начинается только при наличии питания карты.
  if(!this.finaleQueue.length&&!this.episode?.special&&this.scouts&&this.power&&(this.mods.rush||!this.episode)&&this.attacks[0]==='yang'&&this.scoutAt===null&&t>=this.nextAttack-5&&this.evac<1){
   // Если карта занята Инь, повторить попытку до запуска отсчёта.
   if(this.emit('scout')===false){
     if(!this.mods.rush)this.nextAttack=t+5.1;
   }else {
     this.scoutAt=t;
     if(!this.mods.rush)this.nextAttack=t+5
   }
  }
  if(this.power&&!this.episode&&t+1e-8>=this.nextAttack){
   this.scoutAt=null;
   const combo=this.finaleQueue.shift();
   const type=combo?(combo==='relay'||combo==='double'?'yang':'yin'):this.attacks.shift();
   if(type){
    let warning=combo?Math.max(combo==='eclipse'?14:combo==='cross'?9:8,this.readyAt-t+4):(type==='yin'?r(10,12):r(7,8))-(this.mods.rush?1.5:0);
    if(this.mods.rush){
      warning=Math.max(warning,this.doorAvailableAt-t+(combo==='cross'?4:3));
    }
    let special=combo||null;
    if(this.phase===2){
      if(this.repeats[type]>0&&this.previousSpecial!==type){
        special=this.specials[type];this.repeats[type]--;
      }
      this.previousSpecial=special?type:null;
    }
    const original=warning,cut=this.cut(special);
    if(cut)warning=this.rushDue(t+warning-cut,combo)-t;
    this.episode={type,due:t+warning,since:t,strike:false,special};
    if(combo){
      this.episode.combo=combo;
      if(combo==='cross'||combo==='eclipse')this.episode.whiteAt=this.episode.due-(combo==='cross'?1:0);
    }
    // Считаем интервал от начала предупреждения. Разведка Яна может
    // попасть в конец предыдущей атаки, но сами атаки не пересекаются.
    if(this.mods.rush)this.nextAttack=this.attacks.length?
      t+Math.max(warning+1,Math.max(original+1,(r(32,47)+original+2.5)/4)/this.speed):Infinity;
    if(this.mods.rush){
      if(this.phase<=1)this.nextAttack+=5/this.speed;
      if(combo)this.nextAttack=t+warning+6/this.speed;
      else if(special)this.nextAttack=Math.max(this.nextAttack,t+warning+7/this.speed);
    }
    this.emit('approach');
   }
  }
  const e=this.episode;
  if(e?.whiteAt&&!e.whiteFly&&t>=e.whiteAt-1){e.whiteFly=true;this.emit('whiteFly')}
  if(e?.whiteAt&&!e.whiteHit&&t>=e.whiteAt){
    e.whiteHit=true;
    if(!this.door&&e.combo==='cross'){
      this.ringTime=r(15,20);this.ringUntil=t+this.ringTime;
    }
    this.emit('whiteHit');
    if(e.combo==='cross'&&this.door)this.blocks++;
  }
  if(e&&!e.flying&&t>=e.due-1){e.flying=true;this.emit('fly')}
  if(e&&t>=e.due&&!e.strike){
   e.strike=true;this.hitAt=t;
   // Состояние комнаты фиксируется один раз в момент пересечения двери.
   e.blocked=e.special==='relayBack'?!this.power:
     e.special==='eclipse'||e.special==='doubleBack'?this.emit('cover')===true:this.door;
   if(e.type==='yang'&&!e.blocked){this.ringTime=r(30,40)*(this.mods.rush?.5:1);this.ringUntil=t+this.ringTime}
   if(!e.blocked&&e.type==='yin'&&this.shield){this.shield=false;e.absorbed=true}
   this.emit(e.type);
   if(!e.blocked){
    if(e.absorbed){this.emit('shield')}
    else if(e.type==='yin'||this.mods.lethal)return this.finish(this.saved?'savedYin':e.type);
    else this.emit('blinded')
   }else{
    this.blocks++;
    if(this.power&&e.type==='yin'&&this.yinTrip&&e.special!=='bounce'){
      this.offline=this.offline.map(()=>t+r(5,15));this.trip()
    }
   }
  }
  if(e&&t>=e.due+1){
   this.episode=null;
   if(!this.mods.rush){
    const span=e.due+1-e.since;
    this.nextAttack=this.attacks.length?t+Math.max(.15,(r(32,47)+span)/this.pace-span):Infinity;
   }

   this.emit('passed');
   if((e.special==='relay'||e.special==='double')&&!this.end){
     const due=this.rushDue(Math.max(e.due+10-this.cut(true),this.readyAt+2.5),e.special);
     this.episode={type:e.special==='relay'?'yin':'yang',special:e.special+'Back',combo:e.combo,since:t,due,strike:false,back:true};
     this.nextAttack=Math.max(due+6,this.nextAttack);
     this.emit('approach');
   }
   if(e.special==='bounce'&&!this.end){
     this.episode={type:'yin',special:'return',since:t,due:this.rushDue(t+9-this.cut(true),e.special),strike:false};
     this.nextAttack=Math.max(this.nextAttack,t+15);
     this.emit('approach');
   }
  }
  this.progress(dt)
 }
}
window.Mission=Mission;

const lastWords27={
 fusion:['Z-336 восстановил целостность. Сигнал оператора потерян.',
  'Между светом и тьмой оставался один выключатель.',
  'Протокол при слиянии Z-336 — обесточить офис. Дверь бесполезна.'],
 yang:['Свет в конце тоннеля оказался встречным.','Последний кадр был снят с передержкой.','СИФ напоминает: дверь также защищает от света.'],
 yin:[
  'Сотрудник снят с учёта. Основание — отсутствие сотрудника.',
  'На записи видно, как погас свет. Дверь осталась открытой.',
  'На плане этажа ваша точка всё ещё движется.',
  'Вы успели моргнуть. Инь тоже.',
  'Отдел кадров просит вас лично подтвердить своё исчезновение.',
  'На седьмом подземном этаже стало на одну тень меньше.',
  'Дверь закрывается одной кнопкой. Мы проверили.',
  'Ваша кружка всё ещё тёплая.',
  'Поисковая группа вернулась в полном составе. Без вас.',
  'Камера 04 зафиксировала темноту. Темнота посмотрела в ответ.',
  'В пустом офисе кто-то снова ввёл ваш пароль.',
  'Последний звук в офисе — щелчок реле.',
  'Инструкция по выживанию осталась по ту сторону двери.',
  'Инь ушёл. Свет вернулся. Вы — нет.',
  'В журнале смены напротив вашей фамилии так и не поставили время ухода.'
 ],
 blast:[
  'Связь с комплексом №27 потеряна. Повторный запрос отправлять некуда.',
  'Температура в пределах нормы. Датчик находится в трёх километрах от комплекса.',
  'Оставшееся время передачи — около вечности.',
  'Последняя резервная копия хранилась в соседнем кабинете.',
  'Дверь выдержала. Стены — нет.',
  'Реактор успешно остановлен. Вместе с комплексом.',
  'На поверхности решили, что уже рассвело.',
  'Система охлаждения просит ещё один шанс.',
  'Ваш запрос на продление смены отклонён.',
  'На карте появился новый водоём. Через год ему дадут имя.',
  'Служба безопасности подтверждает, что утечка данных исключена.',
  'Взрыв был слышен за сорок километров. Ближе спросить было некого.',
  'До конца смены оставалось ровно столько, сколько показывал таймер.',
  'Архив не получен. Источник недоступен.',
  'В итоговом отчёте это назовут «локальным перегревом».'
 ]
};

function endShift27(outcome,motion,makeFlash,cutPower){
 const won=outcome==='saved'||outcome==='savedYin',blast=outcome==='blast'||outcome==='saved';
 const screen=document.createElement('dialog');
 screen.id='end27';screen.oncancel=e=>e.preventDefault();
 document.body.append(screen);screen.showModal();
 const stopBlast=won&&!blast?sfx.stop():sfx.finale(blast);
 function black(){
  if(blast){stopBlast?.();if(!won)sfx.finale(false)}
  screen.replaceChildren();screen.className='black';
  setTimeout(()=>{
   const line=document.createElement('p');
   if(won){
    line.textContent='СИФ не забудет вас';
    const thanks=document.createElement('small');thanks.textContent='Спасибо, что играли :)';
    screen.append(line,thanks);
   }else{
    const options=lastWords27[outcome];
    line.textContent=options[Math.floor(Math.random()*options.length)];
    screen.append(line);
   }
   const actions=document.createElement('div');actions.className='actions27';
   function action(label,retry){
    const button=document.createElement('button');button.type='button';button.textContent=label;
    button.onclick=()=>{
     if(!retry&&window.returnToMenu27){window.returnToMenu27();return}
     try{
      if(retry)sessionStorage.setItem('retry27','yes');
      else sessionStorage.removeItem('retry27');
     }catch{}
     location.reload();
    };
    actions.append(button)
   }
   if(!won)action('Заново',true);
   action('В меню',false);
   screen.append(actions);
   actions.firstElementChild.focus({preventScroll:true});
  },blast&&window.blast117?1500:3000);
 }
 if(!blast)return black();
 if(window.blast117)return window.blast117(screen,motion,cutPower,black);
 screen.className='quake';
 if(motion){
  const frames=Array.from({length:81},(_,i)=>{
   const k=i/80,s=(1+17*k*k)*(i%2?1:-1);
   return {transform:'translate('+s*Math.sin(i*1.72)+'px,'+s*Math.cos(i*.32)+'px)'}
  });
  document.body.animate(frames,{duration:3000});
 }
 const flash=makeFlash();
 flash.setAttribute('aria-hidden','true');
 setTimeout(()=>{
  cutPower();
  screen.className=motion?'impact':'impact subdued';
  screen.append(flash);
  // Один удар без затухания. Весь свет обрывается вместе со звуком.
  setTimeout(black,100)
 },3000)
}
