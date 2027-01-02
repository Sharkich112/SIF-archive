/* Incident 1427. Keep both boot sequences on the same clock as the PA. */
(()=>{
'use strict';
const html=document.documentElement,$=id=>document.getElementById(id);
const style=document.createElement('style');
style.textContent=`
html[data-intro117] #powerControl{pointer-events:none}
html[data-intro117] #bootFill{transition:none}
html[data-intro117=black] #officeScene{filter:brightness(.062) saturate(.38)!important;transition:none!important}
html[data-intro117=black] #monitor,html[data-intro117=black] #sifWarmFront,html[data-intro117=black] #officeDust{visibility:hidden!important}
html[data-intro117=black] body::before{content:'';position:fixed;inset:0;background:#000d;z-index:2147483645;pointer-events:none}
html[data-intro117=black] #sifWallView{pointer-events:none}
#cc117{position:fixed;z-index:2147483645;bottom:5vh;left:50%;transform:translateX(-50%);text-align:center;max-width:85vw;width:max-content;padding:.45em 1em;color:#e5f5f8;background:#000d;font:clamp(12px,1.3vw,20px)/1.4 monospace;pointer-events:none}
`;
document.head.append(style);
const clips={pa:13.45,tech:19.65,cut:1.8};
const words={
 pa:[[0,'Внимание! Всем сотрудникам комплекса.'],[2.60,'В результате неизвестного саботажа главный реактор комплекса начал перегреваться с невероятной скоростью.'],[8.85,'Просим сохранять спокойствие и как можно скорее покинуть комплекс.']],
 tech:[[0,'Сообщение заведующим информационной частью комплекса. Говорит старший техник.'],[4.36,'Срочно, любой ценой сохраните всю документацию, хранящуюся на серверах комплекса №27.'],[10.87,'Для уменьшения нагрузки на реактор во всём комплексе было отключено большинство систем, включая свет.'],[16.25,'У вас на это не более девяти минут.'],[18.79,'Удачи!']]
};
const buffers={};
let pending,started=false;
function decode(ctx){
 if(!ctx)return Promise.resolve();
 return pending??=Promise.allSettled(Object.keys(clips).map(async k=>{
   const url=window.assetURL(k+(k==='cut'?'117':'1000')+'.mp3');
   const res=await fetch(url,typeof AbortSignal!=='undefined'&&AbortSignal.timeout?{signal:AbortSignal.timeout(6000)}:{});
   if(!res.ok)throw Error(k);
   const b=buffers[k]=await ctx.decodeAudioData(await res.arrayBuffer());
   clips[k]=b.duration
 }))
}
document.addEventListener('incident-menu-exit',()=>{html.dataset.day117=''}, {once:true});
window.intro117=(done)=>{
 if(started)return;
 started=true;
 const rush=!!window.shiftOptions().rush;
 const muted=()=>$('soundToggle')?.getAttribute('aria-pressed')==='false';
 const label=$('bootText'),fill=$('bootFill'),percent=$('bootPct');
 $('archiveLogin').hidden=true;$('sifKeyInput').blur();$('bootMessage').hidden=false;
 html.dataset.intro117='access';
 document.dispatchEvent(new Event('intro-start117'));
 const ctx=sfx.prime117(rush),bus=ctx?.createGain();
 if(bus)bus.connect(ctx.destination);
 let volume=-1;
 function mix(){
   const level=muted()?0:.66;
   if(volume===level)return;
   volume=level;sfx.setVolume(volume);
   if(bus)bus.gain.setTargetAtTime(level? .83:0,ctx.currentTime,.015)
 }
 mix();
 let ready=false;
 decode(ctx).finally(()=>{ready=true});
 let cc=document.createElement('div');cc.id='cc117';cc.hidden=true;document.body.append(cc);
 function caption(key,t){
   if(!words[key]||(!muted()&&buffers[key]&&ctx?.state==='running')){cc.hidden=true;return}
   const text=words[key].filter(([at])=>at<=t).at(-1)?.[1];
   if(text&&cc.textContent!==text)cc.textContent=text;
   cc.hidden=!text
 }
 function play(key){
   const b=buffers[key];
   if(b&&ctx.state==='running'){
     const src=ctx.createBufferSource();src.buffer=b;src.connect(bus);src.start()
   }
 }
 let wasHidden=document.hidden,last=performance.now(),seconds=0,base=0,lastAudio=ctx?.currentTime||0;
 let phase='access',score=false,complete=false;
 function visibility(){
   wasHidden=document.hidden;last=performance.now();lastAudio=ctx?.currentTime||0;
   if(score)sfx.pause(wasHidden);
   else if(ctx)(wasHidden?ctx.suspend():ctx.resume()).catch(()=>{})
 }
 document.addEventListener('visibilitychange',visibility);
 function go(next){
   base=seconds;phase=next;
   if(next!=='tail')html.dataset.intro117=next;
 }
 function show(n){
   fill.style.width=n+'%';
   const v=Math.floor(n)+'%';if(percent.textContent!==v)percent.textContent=v
 }
 label.textContent='ДОСТУП ПОДТВЕРЖДЁН / ОТКРЫТИЕ СЕАНСА';
 show(0);
 function tick(stamp){
   if(document.hidden||wasHidden){requestAnimationFrame(tick);return}
   const a=ctx?.currentTime||0,delta=Math.max(0,stamp-last)/1000;
   seconds+=ctx?.state==='running'&&a>=lastAudio?a-lastAudio:delta;
   lastAudio=a;last=stamp;mix();
   const t=seconds-base;
   if(phase==='access'){
     show(Math.min(30,t/4.5*30));
     if(t>=4.5&&ready){go('pa');play('pa')}
   }else if(phase==='pa'){
     show(30+69*Math.min(1,t/clips.pa));caption('pa',t);
     if(t>=clips.pa+.16){
       go('black');cc.hidden=true;play('cut');sfx.trip117();
       html.removeAttribute('data-day117');html.classList.remove('sif-powered');
       $('loginScreen').hidden=true;
       document.dispatchEvent(new Event('power-cut117'))
     }
   }else if(phase==='black'){
     if(t>=1.8){
       go('restart');show(0);label.textContent='ПЕРЕЗАПУСК / АВАРИЙНОЕ ПИТАНИЕ';
       $('loginScreen').hidden=false;html.classList.add('sif-powered');
       sfx.start(rush,true,1.65+clips.tech);score=true;
       document.dispatchEvent(new CustomEvent('sif-chime',{detail:'boot'}))
     }
   }else if(phase==='restart'){
     show(Math.min(10,10*t/1.65));
     if(t>=1.65){go('tech');play('tech')}
   }else if(phase==='tech'||phase==='tail'){
     caption('tech',t);
     const span=clips.tech-3;
     if(!complete){
       show(10+90*Math.min(1,t/span));
       if(t>=span){
         complete=true;phase='tail';html.removeAttribute('data-intro117');
         document.removeEventListener('visibilitychange',visibility);
         $('bootMessage').hidden=true;done()
       }
     }
     if(t>=clips.tech){
       cc.remove();bus?.disconnect();pending=null;for(const k in buffers)delete buffers[k];return
     }
   }
   if(score&&!complete){sfx.update({power:true});if(rush)sfx.advanceScore()}
   requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
};
})();
