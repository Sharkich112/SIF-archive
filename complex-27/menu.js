/* INCIDENT №1427 · Front office. The original terminal owns the shift. */
(()=>{
'use strict';
try{if(sessionStorage.getItem('retry27')==='yes')return}catch{}
const $=id=>document.getElementById(id),api=window.incidentMods;
if(!api)return;
const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
host.id='incidentMenu';
host.style.cssText='position:fixed;inset:0;z-index:2147483645;background:#020406;overflow:clip;isolation:isolate';
const emblem=$('sifLoadingLogo').querySelector('svg').cloneNode(true);
emblem.removeAttribute('width');emblem.removeAttribute('height');
const mark=emblem.outerHTML;
root.innerHTML=`
<style>
*{box-sizing:border-box}
:host{color:#e6edef;font-family:Arial,sans-serif;user-select:none;touch-action:manipulation;letter-spacing:normal}
[hidden]{display:none!important}
#stage{position:absolute;inset:0;overflow:clip;--a:#a6e2f5;--rgb:116,201,246;background:#020406}
#stage.hot{--a:#ff896d;--rgb:251,86,52}
#frame{position:absolute;width:min(100vw,177.7778vh);aspect-ratio:16/9;left:50%;top:50%;transform:translate(-50%,-50%);container-type:inline-size}
#room{width:110%;aspect-ratio:1670/941;position:absolute;left:15%;top:-5%;background:url(images/office-sif.png) center/100% 100% no-repeat;will-change:transform;transition:filter .6s}
#room:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 49%,rgba(var(--rgb),.1),transparent 46%);pointer-events:none}
.hot #room{filter:sepia(.32)}
#glass{position:absolute;left:28.8%;top:29.9%;width:42.4%;height:43.1%;color:var(--a);background:radial-gradient(ellipse at 50% 45%,rgba(var(--rgb),.22),rgba(var(--rgb),.055) 82%),#020509;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:.8cqw;box-shadow:0 0 4cqw rgba(var(--rgb),.08),inset 0 0 3cqw #0009;transition:color .6s}
#glass:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(#0002 0 1px,transparent 1px 3px);pointer-events:none}
#glass svg{width:10.4cqw;height:10.4cqw;filter:drop-shadow(0 0 .75cqw rgba(var(--rgb),.28))}
#glass strong{font:700 1.65cqw monospace;letter-spacing:.58cqw;padding-left:.58cqw}
#glass small{font:.77cqw monospace;letter-spacing:.18cqw;opacity:.65}
#glass em{position:absolute;bottom:5%;right:3.6%;font:.63cqw monospace;letter-spacing:.1cqw;opacity:.6}
#glass em:before{content:'● ';animation:pulse 3s infinite}
@keyframes pulse{50%{opacity:.3}}
#glass .yin,.hot #glass .lock{display:none}
.hot #glass .yin{display:block;animation:rotate 24s linear infinite}
@keyframes rotate{to{transform:rotate(360deg)}}
#shade,#dust{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#shade{background:linear-gradient(90deg,#020406 0%,#020406 20%,rgba(2,4,6,.94) 27%,rgba(2,4,6,.73) 36%,rgba(2,4,6,.19) 49%,transparent 66%),linear-gradient(0deg,#010204ee,transparent 24%,transparent 87%,#01020470)}
#ui{position:absolute;inset:0}
button{color:inherit;border:0;background:none;font:inherit;letter-spacing:inherit;padding:0;cursor:pointer;text-align:left;transition:color .2s,transform .25s,opacity .2s}
button:focus-visible{outline:1px solid var(--a);outline-offset:.45cqw}
button:hover{color:white}
.micro{font:600 .85cqw 'Courier New',monospace;letter-spacing:.2cqw;white-space:nowrap;color:#97a7b0}
.brand{position:absolute;left:4.7%;top:4.2%;display:flex;align-items:center;gap:1cqw}
.brand svg{width:3.9cqw;height:3.9cqw;color:#d4dfe3}
#title{position:absolute;left:4.8%;top:14.1%;width:39%;height:auto;color:#e9eef0;margin:0}
#title svg{width:100%;height:auto;display:block;overflow:visible}
#sub{position:absolute;left:5%;top:24.6%;font-size:.77cqw;letter-spacing:.33cqw;color:#849097}
nav{position:absolute;left:5%;top:40.7%;display:grid;gap:1.04cqw}
nav button{display:flex;align-items:center;height:3.55cqw;position:relative;color:#9daab0}
nav svg{display:block;height:2.33cqw;width:auto;overflow:visible}
nav button:before{content:'';position:absolute;right:calc(100% + .65cqw);top:49%;height:.15cqw;width:0;background:var(--a);box-shadow:0 0 .5cqw rgba(var(--rgb),.6);transition:width .25s}
nav button.sel{transform:translateX(1.15cqw);color:white;filter:drop-shadow(0 0 .5cqw #c8dce537)}
nav button.sel:before{width:1.25cqw}
#count{font:1.1cqw monospace;color:var(--a);margin-left:.5cqw}
#sound{position:absolute;right:4.8%;top:4.3%;display:flex;gap:.7cqw;align-items:center;padding:1cqw 0;font-size:.81cqw}
#sound svg{width:1.2cqw;height:1.2cqw}
#mode{position:absolute;bottom:9.5%;right:4.7%;width:26%;text-align:right}
#mode .micro{font-size:.71cqw;letter-spacing:.17cqw}
.row{display:flex;align-items:center;justify-content:space-between;margin:.25cqw 0}
#name{font:700 1.43cqw Arial,sans-serif;letter-spacing:.085cqw;text-transform:uppercase;white-space:nowrap}
.arr{font:2.4cqw monospace;color:#aab8bc;width:3cqw;height:3.6cqw;text-align:center}
.arr:hover{transform:scale(1.25)}
#dots{display:flex;gap:.5cqw;justify-content:center}
#dots i{height:.16cqw;width:2cqw;background:#ffffff35}
#stage:not(.hot) #dots i:first-child,.hot #dots i:last-child{background:var(--a);box-shadow:0 0 .5cqw rgba(var(--rgb),.6)}
footer{position:absolute;left:5%;right:4.8%;bottom:4.15%;display:flex;align-items:center;gap:3cqw}
footer.micro{font-size:.72cqw;color:#72818b;letter-spacing:.12cqw}
footer i{flex:1;height:1px;background:linear-gradient(90deg,transparent,#ffffff20,transparent)}
#page{position:absolute;inset:0;background:linear-gradient(90deg,#030608fa,#04090dfa 50%,#0306079c);padding:5% 7%;display:flex;flex-direction:column;gap:1.55cqw;animation:show .3s ease}
@keyframes show{from{opacity:0;transform:translateX(-1%)}}
h2{font-size:2.6cqw;font-weight:600;letter-spacing:.24cqw;margin:0;text-transform:uppercase}
#body{overflow:auto;scrollbar-color:#506974 #0b1115;max-width:76cqw;flex:1;font-size:1.48cqw;line-height:1.52;color:#bdcbd3;padding:.5cqw 1cqw .5cqw .3cqw;overscroll-behavior:contain}
#body button,#back,#tabs button{display:block;padding:.68cqw 0;font-size:1.45cqw}
#back{color:var(--a);align-self:flex-start}
#body button{width:100%;max-width:62cqw;display:flex;align-items:center;justify-content:space-between;gap:1.4cqw;border-bottom:1px solid #ffffff16}
#body button small{display:block;font:1.1cqw/1.5 Arial;color:#91a5b2;margin-top:.25cqw}
#body button[aria-pressed=true],#tabs button[aria-pressed=true],#body b{color:var(--a)}
#body button span:last-child{font-family:monospace;flex-shrink:0}
#tabs{display:flex;gap:2.6cqw;color:#98aab4}
#tabs:empty{display:none}
#body p{max-width:56cqw;margin:0 0 1.6cqw}
#stage.static *{animation:none!important;transition:none!important}
#stage.exit{opacity:0;transition:opacity .42s}
@media(max-aspect-ratio:4/3){
 #frame{width:100vw}
 #ui,#page{top:-14%;bottom:-14%}
 #shade{background:linear-gradient(90deg,#020406 20%,#020406aa 42%,transparent 68%),linear-gradient(0deg,#020406,transparent 22%,transparent 78%,#020406)}
 .micro,#mode .micro,footer.micro,#sound{font-size:1.12cqw}
 nav svg{height:2.65cqw}nav{gap:1.5cqw}
 #body,#body button,#tabs button,#back{font-size:2cqw}
 #body button small{font-size:1.7cqw}
}
@media(max-aspect-ratio:1/1){
 #ui,#page{top:calc(50% - 46vh);bottom:calc(50% - 46vh)}
 #room{top:-20%}
 #title{width:88%;top:11%;height:auto}
 #sub{top:calc(11% + 11cqw);font-size:1.8cqw}
 .brand svg{width:7cqw;height:7cqw}
 .micro,#mode .micro,footer.micro,#sound{font-size:1.9cqw}
 #sound svg{width:3cqw;height:3cqw}
 nav{top:48%;gap:1.5cqw}
 nav button{height:8cqw}nav svg{height:4.5cqw}
 #mode{width:62%;bottom:11%}#name{font-size:3.4cqw}.arr{width:8cqw;height:9cqw;font-size:6cqw}
 #dots i{width:5cqw;height:.4cqw}
 #page{padding-top:12cqw}h2{font-size:5cqw}
 #body{max-width:100%;padding:3cqw 1cqw}
 #body,#body button,#tabs button,#back{font-size:3.8cqw}
 #body button{padding:2.6cqw 0;max-width:none}#body button small{font-size:3cqw}
 #body p{max-width:none;margin-bottom:4cqw}
 #tabs{gap:3cqw}#tabs button{font-size:3.1cqw}
}
</style>
<div id="stage"><div id="frame">
<div id="room"><div id="glass"><div class="lock">${mark}</div>
<svg class="yin" viewBox="0 0 124 124"><circle cx="62" cy="62" r="53" fill="#060708" stroke="currentColor" stroke-width="1.5"/><path d="M62 9A53 53 0 0 1 62 115A26.5 26.5 0 0 1 62 62A26.5 26.5 0 0 0 62 9" fill="currentColor"/><circle cx="62" cy="35.5" r="7" fill="currentColor"/><circle cx="62" cy="88.5" r="7" fill="#060708"/></svg>
<strong></strong><small></small><em></em></div></div>
<canvas id="dust" width="1280" height="720"></canvas><div id="shade"></div>
<div id="ui">
<div class="brand micro">${mark}СИФ / КОМПЛЕКС №27</div>
<h1 id="title" aria-label="INCIDENT №1427"></h1><span id="sub" class="micro">АРХИВ ПРОИСШЕСТВИЙ</span>
<nav aria-label="Главное меню"><button aria-label="Начать игру"></button><button aria-label="Архив"></button><button aria-label="Модификаторы"></button><button aria-label="Настройки"></button></nav>
<button id="sound" class="micro"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9H7L13 4V20L7 15H3Z"/><path id="wave" d="M16 8Q20 12 16 16M19 5Q26 12 19 19" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span></span></button>
<div id="mode"><span class="micro">ВЫБРАННЫЙ РЕЖИМ</span><div class="row"><button class="arr" aria-label="Предыдущий режим">‹</button><button id="name" aria-live="polite"></button><button class="arr" aria-label="Следующий режим">›</button></div><div id="dots"><i></i><i></i></div></div>
<footer class="micro">СИФ © 2027<i></i>V.0.93</footer></div>
<div id="page" hidden><div class="micro">СИФ / КОМПЛЕКС №27</div><h2></h2><div id="tabs"></div><div id="body"></div><button id="back">← Назад</button></div>
</div></div>`;
const q=s=>root.querySelector(s),stage=q('#stage'),ui=q('#ui'),page=q('#page'),body=q('#body'),tabs=q('#tabs'),items=[...root.querySelectorAll('nav button')];
const glyph={
 I:'M1.5 0V10',N:'M0 10V0L8 10V0',C:'M8 0H1.5L0 1.5V8.5L1.5 10H8',D:'M0 0H6L8 2V8L6 10H0Z',E:'M8 0H0V10H8M0 5H6',T:'M0 0H8M4 0V10',
 '№':'M0 10V0L6 10V0M9 0H12V4H9ZM9 6H12','1':'M1 2.5L4 0H5V10M1 10H8','4':'M2 0L0 6H8M6 0V10','2':'M0 1.6L1.6 0H6.5L8 1.5V4L0 9V10H8','7':'M0 0H8L3 10',
 А:'M0 10V2L2 0H6L8 2V10M0 6H8',В:'M0 0H6L8 2V4L7 5H0M7 5L8 6V8L6 10H0V0',Г:'M0 10V0H8',Д:'M0 12V10H10V12M1 10L3 0H8V10',И:'M0 0V10L8 0V10',Й:'M0 0V10L8 0V10M2 -2.6L4 -1.6L6 -2.6',К:'M0 0V10M8 0L4 5H0M4 5L8 10',М:'M0 10V0L4 5L8 0V10',Н:'M0 0V10M8 0V10M0 5H8',О:'M2 0H6L8 2V8L6 10H2L0 8V2Z',Р:'M0 10V0H6L8 2V4L6 6H0',У:'M0 0L4 6L8 0M4 6L1 10H0',Ф:'M5 0V10M2 2H8L10 4V6L8 8H2L0 6V4Z',Х:'M0 0L8 10M8 0L0 10',Ч:'M0 0V4L2 6H8M8 0V10',Ь:'M0 0V10H6L8 8V6L6 4H0',Ы:'M0 0V10H5L7 8V6L5 4H0M10 0V10'
};
glyph.Т=glyph.T;glyph.С=glyph.C;
function lettering(button,large=false){
 let x=1.5,paths='';
 for(const ch of button.getAttribute('aria-label').toUpperCase()){
  if(ch===' '){x+=large?2.3:5;continue}
  const num=ch==='№';
  paths+='<path d="'+glyph[ch]+'" transform="translate('+x+' 0)'+(num?' scale(.57)':'')+'" stroke="'+(num?'var(--a)':large&&'1427'.includes(ch)?'#c6d1d6':'currentColor')+'"/>';
  x+=(ch==='I'?3:num?8:'ДФЫ'.includes(ch)?10:8)+(large?3.95:3.3)
 }
 button.innerHTML='<svg aria-hidden="true" viewBox="0 '+(large?'-1.5':'-3.5')+' '+x+' '+(large?13:16)+'" preserveAspectRatio="xMinYMid meet" fill="none" stroke-width="'+(large?2.45:1.04)+'" stroke-linecap="square" stroke-linejoin="bevel" style="aspect-ratio:'+x+'/'+(large?13:16)+'">'+paths+'</svg>';
}
lettering(q('#title'),true);items.forEach(el=>lettering(el));
items[2].insertAdjacentHTML('beforeend','<span id="count"></span>');
let index=0,parallax=true,anim,tx=0,ty=0,x=0,y=0,last=0,leaving=false,tab=0;
try{parallax=localStorage.getItem('incidentPan')!=='0'}catch{}
const on=id=>$(id).getAttribute('aria-pressed')==='true';
function sync(){
 const opts=window.shiftOptions(),hot=!!opts.rush,count=Object.keys(opts).length;
 stage.classList.toggle('hot',hot);stage.classList.toggle('static',!on('motionToggle'));
 q('#name').textContent=hot?'Час пик':'Последние минуты';
 q('#glass strong').textContent=hot?'Z-336':'СИФ';
 q('#glass small').textContent=hot?'ИНЬ / ЯН':'КОМПЛЕКС №27';
 q('#glass em').textContent=hot?'ТРЕВОГА':'ОЖИДАНИЕ';
 q('#count').textContent=!hot&&count?'· '+count:'';
 const s=on('soundToggle');q('#sound span').textContent=s?'ЗВУК ВКЛ':'ЗВУК ВЫКЛ';q('#wave').style.display=s?'':'none';
 q('#sound').setAttribute('aria-pressed',String(s))
}
function sound(){$('soundToggle').click();sync()}
q('#sound').onclick=sound;
function mode(){
 api.change('rush');sync();
 if(on('motionToggle'))q('#glass').animate([{opacity:.12},{opacity:1}],{duration:480})
}
root.querySelectorAll('#mode button').forEach(b=>b.onclick=mode);
function select(i){index=i;items.forEach((b,j)=>b.classList.toggle('sel',i===j))}
function back(){page.hidden=true;ui.hidden=false;items[index].focus({preventScroll:true})}
q('#back').onclick=back;
function make(parent,tag,text){const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
function toggle(label,description,state,action){
 const el=make(body,'button',''),left=make(el,'span',label);
 if(description)make(left,'small',description);
 const right=make(el,'span','');
 function paint(){const v=!!state();right.textContent=v?'ВКЛ':'ВЫКЛ';el.setAttribute('aria-pressed',String(v))}
 el.onclick=()=>{action();sync();paint()};paint();return el
}
function mods(){
 tabs.replaceChildren();body.replaceChildren();body.scrollTop=0;
 if(window.shiftOptions().rush){
  make(body,'p','«Час пик» запускается без дополнительных модификаторов.');
  make(body,'button','Перейти в «Последние минуты» →').onclick=()=>{mode();mods()};return
 }
 ['Сложнее','Легче'].forEach((label,i)=>{
  const b=make(tabs,'button',label+' · '+api.groups[i].length);
  b.setAttribute('aria-pressed',String(tab===i));b.onclick=()=>{tab=i;mods();tabs.children[i].focus()}
 });
 make(tabs,'button','Сбросить').onclick=()=>{api.reset();sync();mods()};
 api.groups[tab].forEach(([id,label,desc])=>{
  const b=toggle(label,desc,()=>window.shiftOptions()[id],()=>api.change(id));
  b.onclick=()=>{const scroll=body.scrollTop;api.change(id);sync();mods();body.scrollTop=scroll;q('[data-choice="'+id+'"]').focus({preventScroll:true})};b.dataset.choice=id;
 })
}
function show(i){
 if(leaving)return;
 if(!i){
  leaving=true;stage.classList.add('exit');host.inert=true;paused.forEach(e=>e.inert=false);
  if(!on('powerControl'))$('powerControl').click();
  setTimeout(()=>{cancelAnimationFrame(anim);host.remove();document.removeEventListener('keydown',keys,true);document.documentElement.classList.remove('incident-open')},420);
  return
 }
 ui.hidden=true;page.hidden=false;body.replaceChildren();tabs.replaceChildren();body.scrollTop=0;
 q('h2').textContent=items[i].getAttribute('aria-label');
 if(i===1){
  for(const [title,desc] of [['INCIDENT №1427','Комплекс №27. Этаж −07. Идёт эвакуация. До уничтожения комплекса перенесите три папки в глобальный архив.'],['Z-336 / Инь и Ян','Мигание настольной лампы предупреждает о приближении Иня. При появлении Яна свет становится ярче. Кнопка гермодвери находится под камерами.'],['K-1188','После взрыва на этаже −04 возможны зрительные и слуховые галлюцинации.']]){
   make(body,'b',title);make(body,'p',desc)
  }
 }else if(i===2)mods();
 else{
  toggle('Звук','',()=>on('soundToggle'),sound);
  toggle('Параллакс','Движение камеры в главном меню',()=>parallax,()=>{parallax=!parallax;try{localStorage.setItem('incidentPan',parallax?'1':'0')}catch{}});
  toggle('Визуальные эффекты','',()=>on('motionToggle'),()=>$('motionToggle').click());
  const install=$('sifPwaInstall');
  if(install&&!matchMedia('(display-mode: standalone)').matches)make(body,'button','Установить игру ↗').onclick=()=>install.click()
 }
 q('#back').focus({preventScroll:true})
}
items.forEach((b,i)=>{b.onpointerenter=()=>select(i);b.onfocus=()=>select(i);b.onclick=()=>{select(i);show(i)}});
root.addEventListener('pointerover',e=>{
 const button=e.target.closest('button');
 if(e.pointerType!=='touch'&&button&&!button.contains(e.relatedTarget))document.dispatchEvent(new Event('incident-hover'))
});
function keys(e){
 if(leaving||$('sifPwaGuide')?.hidden===false)return;
 if(!page.hidden){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();back()}return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){select((index+(e.key==='ArrowDown'?1:3))%4);items[index].focus()}
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight')mode();
 else if(e.key==='Enter'&&!root.activeElement)show(index);
 else return;
 e.preventDefault();e.stopImmediatePropagation()
}
const room=q('#room'),dust=q('#dust').getContext('2d'),motes=Array.from({length:60},()=>[Math.random()*1280,Math.random()*720,Math.random(),Math.random()*6]);
stage.onpointermove=e=>{const r=q('#frame').getBoundingClientRect();tx=Math.max(-1,Math.min(1,1-2*(e.clientX-r.left)/r.width));ty=Math.max(-1,Math.min(1,1-2*(e.clientY-r.top)/r.height))};
stage.onpointerleave=()=>{tx=ty=0};
function frame(t){
 const fx=on('motionToggle'),move=fx&&parallax;
 x+=((move?tx:0)-x)*.075;y+=((move?ty:0)-y)*.075;
 room.style.transform='translate3d('+x*2.15+'%,'+y*3.95+'%,0)';
 if(dust&&t-last>33){
  const dt=Math.min(.1,(t-last)/1000);last=t;dust.clearRect(0,0,1280,720);
  if(fx)for(const m of motes){
   m[1]-=dt*(2+m[2]*5);if(m[1]<0)m[1]=720;
   dust.fillStyle='rgba(200,225,247,'+(.14+.1*Math.sin(t*.001+m[3]))+')';dust.beginPath();dust.arc(m[0]+x*m[2]*23+Math.sin(t*.0004+m[3])*5,m[1]+y*m[2]*10,.45+m[2],0,6.29);dust.fill()
  }
 }
 anim=requestAnimationFrame(frame)
}
const paused=[...document.body.children].filter(e=>!e.inert&&!e.matches('script,style,link,#sifLoadingOverlay,[data-pwa-ui]'));
paused.forEach(e=>e.inert=true);
select(0);sync();document.body.append(host);document.title='INCIDENT №1427';document.documentElement.classList.add('incident-open');document.addEventListener('keydown',keys,true);frame(0);document.dispatchEvent(new Event('incident-menu-ready'))
})();
