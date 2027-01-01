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
.aspect{position:absolute;width:min(100vw,177.7778vh);aspect-ratio:16/9;left:50%;top:50%;transform:translate(-50%,-50%);container-type:inline-size}
/* The screen center is 29.9% + 43.1% / 2 down the office image. */
#room{width:110%;aspect-ratio:1670/941;position:absolute;left:15%;top:40%;translate:0 -51.45%;background:url(images/office-sif.png) center/100% 100% no-repeat;will-change:transform;transition:filter .6s}
#room:before{content:'';position:absolute;inset:-1px 0 auto;height:9%;background:linear-gradient(#020406,transparent);pointer-events:none}
#room:after{content:'';position:absolute;inset:0;background:linear-gradient(to top,#020406,transparent 4%),radial-gradient(ellipse at 50% 49%,rgba(var(--rgb),.1),transparent 46%);pointer-events:none}
#office{position:absolute;inset:0;background:#020406;overflow:hidden;--a:#a6e2f5;--rgb:116,201,246;}
.showRush #office{visibility:hidden}
#curtain{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:10}
#frame{z-index:11}
#stage.changing #frame{pointer-events:none}
#stage.changing #curtain{pointer-events:auto}
.hot #ui{touch-action:pinch-zoom}
#ui{transform:translateZ(0)}
#title path,.micro,#name{transition:color .75s,stroke .85s}

.hot #ui{transform:translateZ(0);text-shadow:0 1px 3px #000,0 0 6px #000}.hot nav button,.hot #title{filter:drop-shadow(0 1px 3px black)}.hot .micro{color:#c6c6c6}
#glass{position:absolute;left:28.8%;top:29.9%;width:42.4%;height:43.1%;color:var(--a);background:radial-gradient(ellipse at 50% 45%,rgba(var(--rgb),.22),rgba(var(--rgb),.055) 82%),#020509;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:.8cqw;box-shadow:0 0 4cqw rgba(var(--rgb),.08),inset 0 0 3cqw #0009;transition:color .6s}
#glass:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(#0002 0 1px,transparent 1px 3px);pointer-events:none}
#glass svg{width:10.4cqw;height:10.4cqw;filter:drop-shadow(0 0 .75cqw rgba(var(--rgb),.28))}
#glass strong{font:700 1.65cqw monospace;letter-spacing:.58cqw;padding-left:.58cqw}
#glass small{font:.77cqw monospace;letter-spacing:.18cqw;opacity:.65}
#glass em{position:absolute;bottom:5%;right:3.6%;font:.63cqw monospace;letter-spacing:.1cqw;opacity:.6}
#glass em:before{content:'● ';animation:pulse 3s infinite}
@keyframes pulse{50%{opacity:.3}}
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
#page{position:absolute;inset:0;background:linear-gradient(90deg,#030608fa,#04090dfa 50%,#0306079c);padding:5% 7%;display:flex;flex-direction:column;gap:1.55cqw}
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
 .aspect{width:100vw}
 #ui,#page{top:-14%;bottom:-14%}
 #shade{background:linear-gradient(90deg,#020406 20%,#020406aa 42%,transparent 68%),linear-gradient(0deg,#020406,transparent 22%,transparent 78%,#020406)}
 .micro,#mode .micro,footer.micro,#sound{font-size:1.12cqw}
 nav svg{height:2.65cqw}nav{gap:1.5cqw}
 #body,#body button,#tabs button,#back{font-size:2cqw}
 #body button small{font-size:1.7cqw}
}
@media(max-aspect-ratio:1/1){
 #ui,#page{top:calc(50% - 46vh);bottom:calc(50% - 46vh)}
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
<div id="stage"><canvas id="rush" style="position:absolute;inset:0;width:100%;height:100%"></canvas><div id="office"><div class="aspect">
<div id="room"><div id="glass"><div class="lock">${mark}</div>

<strong></strong><small></small><em></em></div></div>
<canvas id="dust" width="1280" height="720"></canvas><div id="shade"></div>
</div></div><div class="aspect" id="frame"><div id="ui">
<div class="brand micro">${mark}СИФ / КОМПЛЕКС №27</div>
<h1 id="title" aria-label="INCIDENT №1427"></h1><span id="sub" class="micro">АРХИВ ПРОИСШЕСТВИЙ</span>
<nav aria-label="Главное меню"><button aria-label="Начать игру"></button><button aria-label="Архив"></button><button aria-label="Модификаторы"></button><button aria-label="Настройки"></button></nav>
<button id="sound" class="micro"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9H7L13 4V20L7 15H3Z"/><path id="wave" d="M16 8Q20 12 16 16M19 5Q26 12 19 19" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span></span></button>
<div id="mode"><span class="micro">ВЫБРАННЫЙ РЕЖИМ</span><div class="row"><button class="arr" aria-label="Предыдущий режим">‹</button><button id="name" aria-live="polite"></button><button class="arr" aria-label="Следующий режим">›</button></div><div id="dots"><i></i><i></i></div></div>
<footer class="micro">СИФ © 2027<i></i>V.0.105</footer></div>
<div id="page" hidden><div class="micro">СИФ / КОМПЛЕКС №27</div><h2></h2><div id="tabs"></div><div id="body"></div><button id="back">← Назад</button></div>
</div><div id="curtain" aria-hidden="true"></div></div>`;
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

 if(hot!==stage.classList.contains('hot')||hot&&stage.classList.contains('static')===on('motionToggle')){
  reveal(hot);
 }
 stage.classList.toggle('hot',hot);stage.classList.toggle('static',!on('motionToggle'));
 q('#name').textContent=hot?'Час пик':'Последние минуты';
 q('#glass strong').textContent='СИФ';
 q('#glass small').textContent='КОМПЛЕКС №27';
 q('#glass em').textContent='ОЖИДАНИЕ';
 q('#count').textContent=!hot&&count?'· '+count:'';
 const s=on('soundToggle');q('#sound span').textContent=s?'ЗВУК ВКЛ':'ЗВУК ВЫКЛ';q('#wave').style.display=s?'':'none';
 q('#sound').setAttribute('aria-pressed',String(s))
}
function sound(){$('soundToggle').click();sync()}
q('#sound').onclick=sound;
let changing=false,firstFrame;
const loaded=new Promise(done=>{firstFrame=done});
async function cut(change,needRush=false){
 if(changing||leaving)return;
 if(!on('motionToggle')){change();return}
 const veil=q('#curtain');
 changing=true;stage.classList.add('changing');
 try{
  const fade=veil.animate([{opacity:0},{opacity:1}],{duration:125,easing:'ease-in',fill:'forwards'});
  await fade.finished;
  veil.style.opacity='1';fade.cancel();
  if(needRush&&!prepared)await loaded;
  change();
  await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
  veil.style.opacity='0';
  await veil.animate([{opacity:1},{opacity:0}],{duration:175,easing:'ease-out'}).finished
 }finally{
  veil.style.opacity='0';stage.classList.remove('changing');changing=false
 }
}
function mode(){
 cut(()=>{api.change('rush');sync();if(!page.hidden)mods()},!window.shiftOptions().rush)
}
root.querySelectorAll('#mode button').forEach(b=>b.onclick=mode);
function select(i){index=i;items.forEach((b,j)=>b.classList.toggle('sel',i===j))}
function back(){cut(()=>{page.hidden=true;ui.hidden=false;items[index].focus({preventScroll:true})})}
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
  make(body,'button','Перейти в «Последние минуты» →').onclick=mode;return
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
 if(leaving||changing)return;
 if(i)return cut(()=>openPanel(i));
 if(!i){
  leaving=true;cancelAnimationFrame(panFrame);panFrame=0;cancelAnimationFrame(resizeFrame);window.removeEventListener("resize",resize);stage.classList.add('exit');host.inert=true;paused.forEach(e=>e.inert=false);
  if(!on('powerControl'))$('powerControl').click();
  setTimeout(()=>{cancelAnimationFrame(anim);worker?.terminate();host.remove();document.removeEventListener('keydown',keys,true);document.documentElement.classList.remove('incident-open')},420);
  return
 }
}
function openPanel(i){
 ui.hidden=true;page.hidden=false;body.replaceChildren();tabs.replaceChildren();body.scrollTop=0;
 q('h2').textContent=items[i].getAttribute('aria-label');
 if(i===1){
  for(const [title,desc] of [['INCIDENT №1427','Комплекс №27. Этаж −07. Идёт эвакуация. До уничтожения комплекса перенесите три папки в глобальный архив.'],['Z-336 / Инь и Ян','Мигание настольной лампы предупреждает о приближении Иня. При появлении Яна свет становится ярче. Кнопка гермодвери находится под камерами.'],['K-1188','После взрыва на этаже −04 возможны зрительные и слуховые галлюцинации.']]){
   make(body,'b',title);make(body,'p',desc)
  }
 }else if(i===2)mods();
 else{
  toggle('Звук','',()=>on('soundToggle'),sound);
  toggle('Параллакс','Движение камеры в главном меню',()=>parallax,()=>{parallax=!parallax;sendPan();try{localStorage.setItem('incidentPan',parallax?'1':'0')}catch{}});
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
 if(changing){e.preventDefault();e.stopImmediatePropagation();return}
 if(leaving||$('sifPwaGuide')?.hidden===false)return;
 if(!page.hidden){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();back()}return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){select((index+(e.key==='ArrowDown'?1:3))%4);items[index].focus()}
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight')mode();
 else if(e.key==='Enter'&&!root.activeElement)show(index);
 else return;
 e.preventDefault();e.stopImmediatePropagation()
}
const room=q('#room'),dust=q('#dust').getContext('2d'),motes=Array.from({length:60},()=>[Math.random()*1280,Math.random()*720,Math.random(),Math.random()*6]);
let panFrame;
function sendPan(){
 if(!prepared||leaving||!stage.classList.contains('hot')||panFrame)return;
 panFrame=requestAnimationFrame(()=>{
  panFrame=0;
  if(!leaving)worker.postMessage({pan:[parallax?tx:0,parallax?ty:0]})
 })
}
stage.onpointerdown=stage.onpointermove=e=>{const r=q('#frame').getBoundingClientRect();tx=Math.max(-1,Math.min(1,1-2*(e.clientX-r.left)/r.width));ty=Math.max(-1,Math.min(1,1-2*(e.clientY-r.top)/r.height));sendPan()};
stage.onpointercancel=stage.onpointerleave=()=>{tx=ty=0;sendPan()};
// Rasterize once. Only opacity and transforms change during playback.
function abyss(sign,ink,mist){
 const {sin,cos,PI}=Math,tau=PI*2;
 let seed=336;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const c=sign.getContext('2d');
 c.translate(450,450);
 function arc(h,x,y,r){h.beginPath();h.arc(x,y,r,0,tau)}
 
 // Frayed concentric rings and tangled hairlines.
 for(let i=0;i<1800;i++){
  const a=rand()*tau,r=300+rand()*43,len=rand()**5*110+12;
  c.strokeStyle=rand()<.66?'#00000085':'#ffffff41';c.lineWidth=.25+rand()*1.5;
  c.beginPath();c.moveTo(r*cos(a),r*sin(a));
  c.quadraticCurveTo((r+len*.5)*cos(a+.12),(r+len*.5)*sin(a+.12),(r+len)*cos(a+.14),(r+len)*sin(a+.14));c.stroke()
 }
 for(let i=0;i<64;i++){
  const a=rand()*tau;
  c.strokeStyle=i%4?'#0009':'#fff7';c.lineWidth=.3+rand()*1.6;
  c.beginPath();c.arc(rand()*13-6,rand()*13-6,318+rand()**2*71,a,a+rand()*3);c.stroke()
 }
 const yin=new Path2D('M0 -310A310 310 0 0 1 0 310A155 155 0 0 1 0 0A155 155 0 0 0 0 -310Z');
 arc(c,0,0,310);c.fillStyle='#080808';c.fill();
 c.save();c.clip();c.fillStyle='#ebebeb';c.fill(yin);
 arc(c,0,-155,58);c.fill();
 c.fillStyle='#080808';arc(c,0,155,58);c.fill();
 c.restore();
 c.lineWidth=6;c.strokeStyle='#000';arc(c,0,0,311);c.stroke();
 c.lineWidth=1.5;c.strokeStyle='#eee';arc(c,0,0,315);c.stroke();
 const tex=c.getImageData(0,0,900,900),d=tex.data;
 for(let j=0;j<d.length;j+=4)if(d[j+3]){
  const n=rand(),v=d[j]+(n-.5)*38+(n<.035?rand()*145-70:0);
  d[j]=d[j+1]=d[j+2]=v
 }
 c.putImageData(tex,0,0);
 function flow(field,t){
  const ctx=field.getContext('2d',{alpha:false}),pixels=ctx.createImageData(field.width,field.height);
  const w=field.width,h=field.height,buf=pixels.data;
  for(let j=0,p=0;j<h;j++){
   const v=(j/h-.45)*5;
   for(let i=0;i<w;i++,p+=4){
    const u=(i/w-.69)*5*w/h;
    const a=u+.72*sin(1.42*v+.52*t)+.32*sin(2*u-v-.29*t);
    const b=v+.83*cos(a*1.6-.41*t)+.34*sin(u+v*1.9+.43*t);
    const f=2.7*a+2.35*sin(2*b+t*.32)+1.4*cos(2*a-b+t*.3)+.45*sin(4*b+3*a)+.16*cos(8*b-5*a);
    const z=.5+.46*sin(f)+.08*cos(3*f+.5)+.043*sin(f*9);
    buf[p]=buf[p+1]=buf[p+2]=12+230*z*z;buf[p+3]=255
   }
  }
  ctx.putImageData(pixels,0,0)
 }
 flow(ink,0);flow(mist,4)
}
function painter(draw,port=self,software=false){
 const make=(w,h)=>typeof OffscreenCanvas==='function'?new OffscreenCanvas(w,h):Object.assign(document.createElement('canvas'),{width:w,height:h});
 let gpu;
 // One full-resolution pass. Avoid software GL on machines without acceleration.
 function pipeline(canvas,images){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,failIfMajorPerformanceCaveat:true});
  if(!gl)return null;
  const program=gl.createProgram();
  function attach(type,code){
   const shader=gl.createShader(type);
   gl.shaderSource(shader,code);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader);gl.deleteShader(shader)
  }
  attach(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=p*vec2(.5,-.5)+.5;gl_Position=vec4(p,0.,1.);}');
  attach(gl.FRAGMENT_SHADER,`
   precision highp float;
   varying vec2 uv;
   uniform sampler2D disk,ink,mist;
   uniform vec4 flowA,flowB,pose;
   uniform vec2 aspect;
   float ramp(float a,float b,float t){return clamp((t-a)/(b-a),0.,1.);}
   void main(){
    vec2 d=uv-.5;
    float a=texture2D(ink,(d-flowA.xy)*flowA.z+.5).r;
    float b=texture2D(mist,(d-flowB.xy)*flowB.z+.5).r;
    float c=mix(a,b,flowB.w);
    float x=uv.x,y=uv.y;
    if(aspect.x>aspect.y){
     float v=.866667*(1.-ramp(0.,.27,y))+.8*ramp(.67,.87,y)+.2*ramp(.87,1.,y);
     float h=1.-.066667*ramp(0.,.19,x)-.333333*ramp(.19,.37,x)-.6*ramp(.37,.65,x);
     c=mix(mix(c,2./255.,v),3./255.,h);
    }else{
     float v=1.-.066667*ramp(0.,.22,y)-.933333*ramp(.22,.41,y)+.933333*ramp(.55,.82,y)+.066667*ramp(.82,1.,y);
     float h=1.-.133333*ramp(0.,.38,x)-.866667*ramp(.38,.66,x);
     c*= (1.-v)*(1.-h);
    }
    vec2 pos=mat2(pose.x,-pose.y,pose.y,pose.x)*(d*aspect-pose.zw)+.5;
    if(all(lessThan(abs(pos-.5),vec2(.5)))){
     vec4 s=texture2D(disk,pos);
     c=s.r+c*(1.-s.a);
    }
    gl_FragColor=vec4(vec3(c),1.);
   }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const p=gl.getAttribLocation(program,'p');
  gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
  const loc=n=>gl.getUniformLocation(program,n);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  images.forEach((image,i)=>{
   gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
   for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
   for(const filter of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,filter,gl.LINEAR);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
   gl.uniform1i(loc(['disk','ink','mist'][i]),i)
  });
  const fa=loc('flowA'),fb=loc('flowB'),pose=loc('pose'),aspect=loc('aspect');
  return (a,b,w,h,u,diameter,angle,cx,cy)=>{
   gl.viewport(0,0,w,h);
   gl.uniform4f(fa,a[0]*1.24,a[1]*1.24,1/(1.24*a[2]),1);
   gl.uniform4f(fb,b[0]*1.24,b[1]*1.24,1/(1.24*b[2]),b[3]);
   gl.uniform2f(aspect,w/u,h/u);
   gl.uniform4f(pose,Math.cos(angle)*u/diameter,Math.sin(angle)*u/diameter,cx,cy);
   gl.drawArrays(gl.TRIANGLES,0,3)
  }
 }

 let dx=0,dy=0,aimX=0,aimY=0;
 let target,g,layers,shade,liquid,mix,last,clock=0,id=0,live=false,fx=true;
 const ease=v=>.5-.5*Math.cos(Math.PI*v);
 const oscillate=(t,period)=>1-Math.abs(1-(t/period)%2);
 function render(now){
  if(last!=null&&fx)clock+=Math.min(.1,(now-last)*.001);
  const follow=1-Math.exp(-Math.min(.1,last==null ? .016 : (now-last)*.001)*8);
  dx=fx?dx+(aimX-dx)*follow:0;dy=fx?dy+(aimY-dy)*follow:0;
  last=now;
  const w=target.width,h=target.height,t=clock;
  const a=ease(oscillate(t,13)),p=oscillate(t,9),b=ease(p<.55?p/.55:(p-.55)/.45);
  const A=[-.05+.09*a,.02-.06*a,1+.12*a];
  const B=p<.55?[.04-.06*b,-.03+.06*b,1.1-.1*b,.08+.53*b]:[-.02-.03*b,.03-.03*b,1+.18*b,.61+.27*b];
  const u=Math.min(w,h*16/9),mobile=w<=h,size=u*(mobile?.66:.53)*(.97+.055*oscillate(t,26));
  // Move the two liquid layers farther than the disk, within their 12% margins.
  A[0]+=.044*dx;A[1]+=.042*dy;B[0]+=.068*dx;B[1]+=.058*dy;
  const cx=.2+dx*(mobile?.018:.034),cy=(mobile?0:-.0275)+dy*.022;
  const angle=(t/52-1/15)*Math.PI*2;
  if(gpu)gpu(A,B,w,h,u,size,angle,cx,cy);
  else{
  function paint(source,x,y,scale){
   const w=liquid.width,h=liquid.height,sw=w*1.24*scale,sh=h*1.24*scale;
   mix.drawImage(source,(w-sw)*.5+w*1.24*x,(h-sh)*.5+h*1.24*y,sw,sh)
  }
  paint(layers[1],...A);
  mix.globalAlpha=B[3];paint(layers[2],...B);
  mix.globalAlpha=1;
  g.drawImage(liquid,0,0,w,h);
  g.drawImage(shade,0,0);
  g.save();g.translate(w*.5+cx*u,h*.5+cy*u);g.rotate(angle);
  g.drawImage(layers[0],-size/2,-size/2,size,size);g.restore();
  }
  if(live&&fx)id=self.requestAnimationFrame(render)
 }
 port.stop=()=>cancelAnimationFrame(id);
 port.onmessage=({data})=>{
  if(data.pan){
   [aimX,aimY]=data.pan;
   if(data.live==null)return
  }
  if(data.canvas){
   target=data.canvas;
   layers=[[900,900],[384,216],[384,216]].map(size=>make(...size));draw(...layers);
   if(!software){
    gpu=pipeline(target,layers);
    if(gpu)target.addEventListener('webglcontextlost',()=>port.postMessage('lost'))
   }
   if(!gpu){
    g=target.getContext('2d',{alpha:false});
    // Blend the two 384 x 216 maps at double their native dimensions.
    // The mask and the rotating emblem stay at full display resolution.
    liquid=make(768,432);mix=liquid.getContext('2d',{alpha:false});
    layers=layers.map(c=>c.transferToImageBitmap?.()||c)
   }
  }
  if(data.w){
   const w=target.width=data.w,h=target.height=data.h;
   if(!gpu){
   shade=make(w,h);
   const c=shade.getContext('2d');
   function gradient(x,y,stops){
    const fill=c.createLinearGradient(0,0,x,y);
    for(const [pos,color] of stops)fill.addColorStop(pos,color);
    c.fillStyle=fill;c.fillRect(0,0,w,h)
   }
   if(w>h){
    gradient(w,0,[[0,'#030303'],[.19,'#030303ee'],[.37,'#03030399'],[.65,'#03030300']]);
    gradient(0,h,[[0,'#020202dd'],[.27,'#02020200'],[.67,'#02020200'],[.87,'#020202cc'],[1,'#020202']])
   }else{
    gradient(w,0,[[0,'#000'],[.38,'#000d'],[.66,'#0000']]);
    gradient(0,h,[[0,'#000'],[.22,'#000e'],[.41,'#0000'],[.55,'#0000'],[.82,'#000e'],[1,'#000']])
   }
   shade=shade.transferToImageBitmap?.()||shade
   }
  }
  if(data.live!=null)live=data.live;
  if(data.fx!=null)fx=data.fx;
  cancelAnimationFrame(id);last=null;render(performance.now());
  if(data.canvas)port.postMessage(true)
 }
}
let worker,prepared=false,resizeFrame;
function size(){
 return {w:Math.max(1,Math.round(innerWidth*devicePixelRatio)),h:Math.max(1,Math.round(innerHeight*devicePixelRatio))}
}
function resize(){
 cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>worker.postMessage(size()))
}
function reveal(hot){
 if(!prepared||leaving)return;
 cancelAnimationFrame(panFrame);panFrame=0;
 cancelAnimationFrame(anim);
 stage.classList.toggle('showRush',hot);
 worker.postMessage({live:hot,fx:on('motionToggle'),pan:[parallax?tx:0,parallax?ty:0]});
 if(!hot)anim=requestAnimationFrame(frame)
}
function prepare(){
 function ready(){
  prepared=true;firstFrame();
  if(stage.classList.contains('hot'))reveal(true)
 }
 function fallback(){
  if(leaving)return;
  worker?.terminate();prepared=false;
  const old=q('#rush'),canvas=old.cloneNode(false);old.replaceWith(canvas);
  const local={postMessage:ready};
  painter(abyss,local,true);
  worker={postMessage:data=>local.onmessage({data}),terminate:local.stop};
  worker.postMessage({canvas,...size()})
 }
 window.addEventListener('resize',resize);
 try{
  if(!window.Worker||!window.OffscreenCanvas||!q('#rush').transferControlToOffscreen)return fallback();
  const url=URL.createObjectURL(new Blob(['('+painter.toString()+')('+abyss.toString()+')'],{type:'text/javascript'}));
  try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
  worker.onmessage=e=>e.data==='lost'?fallback():ready();
  worker.onerror=fallback;
  const canvas=q('#rush').transferControlToOffscreen();
  worker.postMessage({canvas,...size()},[canvas])
 }catch{fallback()}
}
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
select(0);sync();document.body.append(host);document.title='INCIDENT №1427';document.documentElement.classList.add('incident-open');document.addEventListener('keydown',keys,true);frame(0);prepare();document.dispatchEvent(new Event('incident-menu-ready'))
})();
