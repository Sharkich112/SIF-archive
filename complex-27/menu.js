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
.hot #ui{touch-action:pan-y pinch-zoom}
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
#stage.static *{animation:none!important;transition:none!important}
#stage.exit{cursor:default}
#stage.exit #frame{pointer-events:none}
#stage.exit #glass{overflow:hidden}
#stage.exit #glass:after{box-shadow:inset 0 0 1.8cqw rgba(var(--rgb),.18)}
#page #body button.quit{color:#ffc7ac;border-color:#925d50}
#page #body button:disabled{opacity:.72;cursor:default}
/* Blend excess image into the letterbox even when the moving shade fades. */
@media(aspect-ratio < 16/9){
 #office .aspect{overflow:hidden}
 #office .aspect:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(#020406,transparent 9%,transparent 94%,#020406)}
}
@media(aspect-ratio > 16/9){
 #office .aspect:after{content:'';position:absolute;inset:0 -25% 0 96%;pointer-events:none;background:linear-gradient(to right,transparent,#020406 87%)}
}
@media(max-aspect-ratio:4/3){
 .aspect{width:100vw}
 #ui{top:-14%;bottom:-14%}
 #shade{background:linear-gradient(90deg,#020406 20%,#020406aa 42%,transparent 68%),linear-gradient(0deg,#020406,transparent 22%,transparent 78%,#020406)}
 .micro,#mode .micro,footer.micro,#sound{font-size:1.12cqw}
 nav svg{height:2.65cqw}nav{gap:1.5cqw}
}
@media(max-aspect-ratio:1/1){
 #ui{top:calc(50% - 46vh);bottom:calc(50% - 46vh)}
 #title{width:88%;top:11%;height:auto}
 #sub{top:calc(11% + 11cqw);font-size:1.8cqw}
 .brand svg{width:7cqw;height:7cqw}
 .micro,#mode .micro,footer.micro,#sound{font-size:1.9cqw}
 #sound svg{width:3cqw;height:3cqw}
 nav{top:48%;gap:1.5cqw}
 nav button{height:8cqw}nav svg{height:4.5cqw}
 #mode{width:62%;bottom:11%}#name{font-size:3.4cqw}.arr{width:8cqw;height:9cqw;font-size:6cqw}
 #dots i{width:5cqw;height:.4cqw}
}
#page{position:absolute;left:0;top:28%;width:61%;aspect-ratio:840/496;--mint:#a3f6da;--ink:#d6fff5;--dim:#90bbb9;color:var(--ink);font-family:Consolas,'Courier New',monospace}
#case{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 1.1cqw 1.5cqw #000b);pointer-events:none}
#powerPad{position:absolute;left:92.1%;top:59.2%;width:5.5%;height:15.5%;border-radius:23%}
#powerPad:hover{background:#a3f6da21;box-shadow:0 0 1em #9cfada33}
#screen{position:absolute;inset:10.28% 10.95% 13.51%;border-radius:1% / 1.8%;overflow:hidden;container-type:inline-size;background:repeating-linear-gradient(#d3fff804 0 1px,transparent 1px 3px),linear-gradient(#143941,#09232c 52%,#0c262e);box-shadow:inset 0 0 1.6cqw #0007,0 0 2cqw #79ffdf0d}
#pane{height:100%;display:flex;flex-direction:column;padding:2cqw 2.8cqw;gap:1.55cqw}
#bar,#head,#tabs,#bottom{display:flex;align-items:center;gap:1.8cqw}
#bar,#bottom{color:var(--dim);font:bold 1.62cqw/1.2 monospace;letter-spacing:.1cqw}
#bar{padding-bottom:1.35cqw;border-bottom:1px solid #78ddce44}
#bar strong,#bar svg,#back{color:var(--mint)}
#bar time{margin-left:auto;color:var(--ink)}
#bar svg{width:5.6cqw}
#head{justify-content:space-between}
h2{font:bold 3.55cqw/1.1 monospace;letter-spacing:.12cqw;margin:0;text-transform:uppercase}
#status{font:bold 1.74cqw monospace;letter-spacing:.07cqw;color:var(--mint)}
#tabs:empty,#status:empty{display:none}
#tabs{gap:1cqw}
#page[data-view="1"] #tabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:.55cqw}
#page[data-view="1"] #tabs button{padding:1.24cqw 0;text-align:center;margin:0;font:700 2cqw Arial,sans-serif;min-width:0}
#page[data-view="1"] #body article small{font-size:2.16cqw;line-height:1.35;color:#c0d5d7}
@media(aspect-ratio < 3/4){
 #page[data-view="1"] #tabs{grid-auto-flow:row;grid-template-columns:repeat(2,1fr)}
 #page[data-view="1"] #tabs button{font-size:3.6cqw;padding:2cqw 0}
 #page[data-view="1"] #tabs button:nth-child(3):last-child{grid-column:span 2}
 #page[data-view="1"] #body article small{font-size:4cqw}
}
#tabs button,#back,#body button:not([aria-pressed]){font:700 1.94cqw monospace;border:1px solid #426e71;border-radius:.5cqw;background:#0a1f26;padding:1cqw 2.2cqw;text-align:center;color:#b1d2d0}
#tabs .reset{margin-left:auto;border-color:transparent;background:none;color:#edbc91}
#tabs button[aria-pressed=true]{color:var(--ink);background:#205256;border-color:#5eafa3;box-shadow:inset 0 -.31cqw var(--mint)}
#body{min-height:0;flex:1;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-color:#6ea59e #061c21;scrollbar-width:thin;padding-right:.8cqw;display:grid;grid-auto-rows:max-content;align-content:start;gap:1cqw;grid-template-columns:1fr;font:2cqw/1.35 Arial,sans-serif}
#body.grid{grid-template-columns:repeat(2,minmax(0,1fr))}
#body button[aria-pressed],#body article{display:flex;align-items:center;gap:1.35cqw;width:100%;border:1px solid #47787d88;border-radius:.7cqw;padding:1.48cqw;background:linear-gradient(110deg,#16383e,#0b252e);color:#e0f2ee;min-height:8.4cqw;font:bold 2.05cqw/1.18 Arial,sans-serif}
#body.grid button[aria-pressed]{min-height:8.95cqw;padding-block:.88cqw}
#body small{display:block;color:#9ebfbe;font:1.71cqw/1.25 Arial,sans-serif;margin-top:.52cqw}
#body svg{flex:none;width:4.7cqw;height:4.7cqw;color:#8ab9b6}
#body .lever{flex:none;margin-left:auto;width:4.55cqw;height:2.55cqw;border:1px solid #547277;border-radius:4cqw;display:flex;align-items:center;background:#061b21;padding:0 .36cqw}
.lever:after{content:'';width:1.59cqw;height:1.59cqw;background:#839b9f;border-radius:50%;transition:transform .17s}
#body button[aria-pressed=true]{border-color:#84e7bf;background:linear-gradient(120deg,#20534f,#10353a)}
#body [aria-pressed=true] svg,#body [aria-pressed=true] .copy{color:var(--mint)}
#body [aria-pressed=true] .lever{background:#25554e;border-color:var(--mint)}
[aria-pressed=true] .lever:after{background:var(--mint);transform:translateX(110%);box-shadow:0 0 1cqw #9cfada80}
#body button:not([aria-pressed]){justify-self:start}
#body p{margin:0 0 1cqw}
#body article{align-items:flex-start;gap:2cqw;padding:1.65cqw 2cqw}
#body article b{color:var(--mint);font:bold 2.12cqw monospace}
#body article small{font-size:1.88cqw}
#bottom{border-top:1px solid #78ddce44;padding-top:1.2cqw;justify-content:space-between}
#back{color:var(--mint);padding:.8cqw 1.9cqw}
#page button:focus-visible{outline:2px solid var(--mint);outline-offset:-2px}
#page #pane button:where(:not(#tabs [aria-pressed=true])):hover{border-color:var(--mint);color:white;background-color:#1b4446;box-shadow:inset 0 0 0 1px #a3f6da40}
#page button:active{transform:scale(.98)}
@media(min-aspect-ratio:3/4){
 @container(max-width:640px){
  #body:not(.grid) button[aria-pressed],#body article{padding-block:1.15cqw;min-height:8cqw}
  #body button[aria-pressed],#body article b{font-size:2.45cqw}
  #body small,#body article small{font-size:2.14cqw;line-height:1.2}
  #body.grid button[aria-pressed]{min-height:13.6cqw}
  #tabs button,#back,#body button:not([aria-pressed]){font-size:2.22cqw}
 }
}
@media(min-aspect-ratio:3/4) and (max-aspect-ratio:1/1){
 #page{left:50%;top:50%;translate:-50% -50%;width:min(97vw,calc(118vh - 50vw))}
}
@media(aspect-ratio < 3/4){
 #page{left:50%;top:50%;translate:-50% -50%;width:min(99vw,calc(41vh - 17vw));aspect-ratio:496/840}
 #case{rotate:90deg;inset:auto;left:50%;top:50%;translate:-50% -50%;width:169.355%;height:59.048%}
 #screen{inset:10.95% 10.28% 10.95% 13.51%}
 #powerPad{left:25%;top:92%;width:16%;height:6%}
}
@media(aspect-ratio < 3/4){
 #body.grid{grid-template-columns:1fr}
 #body.grid button[aria-pressed]{min-height:0;padding-block:3.6cqw}
}
@media(aspect-ratio < 3/4){
 #pane{padding:4cqw;gap:3cqw}
 #bar,#bottom{font-size:3.1cqw;gap:2cqw;padding-block:2cqw}
 #bar svg{width:9cqw}
 #bar span{display:none}
 h2{font-size:5.6cqw}
 #status{font-size:3cqw}
 #head{align-items:start;flex-direction:column;gap:1cqw}
 #tabs button,#back,#body button:not([aria-pressed]){font-size:3.45cqw;padding:2.4cqw 2cqw}
 #back{padding-inline:3cqw}
 #body{gap:2cqw;font-size:4cqw}
 #body button[aria-pressed],#body article{padding:3.6cqw 2.4cqw;gap:2cqw;font-size:4.6cqw}
 #body svg{width:8cqw;height:8cqw}
 #body small,#body article small{font-size:3.95cqw;margin-top:1.2cqw}
 #body article b{font-size:4.6cqw}
 #body .lever{width:9cqw;height:5.2cqw;padding:0 .7cqw}
 .lever:after{width:3.1cqw;height:3.1cqw}
}
#device{position:absolute;inset:0}
#marble{display:none;pointer-events:none;position:absolute;inset:1% .6% 2.2%;overflow:hidden;border-radius:4% / 7%}
.hot #device{animation:driftPad 6.4s ease-in-out infinite}
@keyframes driftPad{
 0%,100%{transform:translate3d(0,0,0)}
 26%{transform:translate3d(.35%,-1.05%,0) rotate(.36deg)}
 52%{transform:translate3d(.68%,-.16%,0) rotate(-.14deg)}
 76%{transform:translate3d(.2%,.82%,0) rotate(-.38deg)}
}
.hot #page{--mint:#fff;--ink:#f7f7f7;--dim:#ccc}
.hot #case{filter:grayscale(1) contrast(1.14) drop-shadow(0 1.1cqw 1.5cqw #000c)}
.hot #marble{display:block;opacity:.31}
#marble canvas{position:absolute;left:-18%;top:-23%;width:136%;height:146%;animation:liquidPad 14s ease-in-out alternate infinite}
#marble canvas+canvas{animation:liquidMist 10s ease-in-out alternate infinite;opacity:.32}
@keyframes liquidPad{from{transform:translate3d(-9%,6%,0) scale(1.04)}to{transform:translate3d(9%,-7%,0) scale(1.2)}}
@keyframes liquidMist{from{transform:translate3d(10%,-9%,0) scale(1.15);opacity:.16}to{transform:translate3d(-9%,10%,0);opacity:.78}}
.hot #screen{background:linear-gradient(105deg,#070707c9,#0d0d0d44 74%,#05050566);box-shadow:inset 0 0 2cqw #000,0 0 0 1px #9997}
.hot #pane{background:repeating-linear-gradient(#fff0 0 2px,#0002 2px 3px);text-shadow:0 1px 3px black}
.hot #bar,.hot #bottom{border-color:#fff4}
.hot #bar strong,.hot #current,.hot #body article b{color:var(--a)}
.hot #body button[aria-pressed],.hot #body article,.hot #back,.hot #body button:not([aria-pressed]){color:#f6f6f6;border-color:#aaa6;background:linear-gradient(115deg,#161616df,#05050585)}
.hot #body small{color:#dedede}
.hot #body svg{color:#eee}
.hot #body .lever{border-color:#aaa8;background:#080808}
.hot #body .lever:after{background:#aaa}
.hot #body button[aria-pressed=true]{border-color:#d6d6d6aa;background:linear-gradient(110deg,#484848a6,#131313bf)}
.hot #body [aria-pressed=true] .lever{background:#555;border-color:#fff}
.hot #body [aria-pressed=true] .lever:after{background:white;box-shadow:0 0 1cqw #fffa}
.hot #page #pane button:where(:not(#tabs [aria-pressed=true])):hover{border-color:white;background-color:#444;box-shadow:inset 0 0 0 1px #fff3}
.hot #powerPad:hover{background:#fff2;box-shadow:0 0 1em #fff3}
.hot #tabs button{background:#121212c9;color:#ccc;border-color:#fff5}
.hot #tabs button[aria-pressed=true]{color:white;border-color:#ff896daa;background:#252525df;box-shadow:inset 0 -.31cqw var(--a)}
.hot #tabs .reset{color:var(--a);border-color:transparent;background:none}
.hot #body.grid button[aria-pressed=true]{border-color:#ff896dcc;box-shadow:inset .35cqw 0 var(--a)}
.hot #body.grid [aria-pressed=true] svg,.hot #status,.hot #count{color:var(--a)}
.hot #body{scrollbar-color:#aaa #131313}
@media(aspect-ratio < 3/4){#marble{inset:.6% 1% .6% 2.2%;border-radius:7% / 4%}}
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
<footer class="micro">СИФ © 2027<i></i>V.1.0</footer></div>
<section id="page" hidden aria-labelledby="padTitle">
 <div id="device"><canvas id="case" width="1680" height="992" aria-hidden="true"></canvas>
 <div id="marble" aria-hidden="true"><canvas width="256" height="144"></canvas><canvas width="256" height="144"></canvas></div>
 <button id="powerPad" aria-label="Закрыть планшет"></button>
 <div id="screen"><div id="pane">
  <div id="bar"><strong>СИФ / 27</strong><span>АВТОНОМНОЕ ПИТАНИЕ</span><time></time><svg viewBox="0 0 52 21" fill="currentColor" aria-hidden="true"><rect x="1" y="1" width="45" height="19" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M48 6h4v9h-4zM5 5h7v11H5zm10 0h7v11h-7zm10 0h7v11h-7zm10 0h7v11h-7z"/></svg></div>
  <div id="head"><h2 id="padTitle"></h2><span id="status" aria-live="polite"></span></div>
  <div id="tabs"></div><div id="body"></div>
  <div id="bottom"><button id="back">← Назад</button><span id="current"></span></div>
 </div></div>
</div></section>
</div><div id="curtain" aria-hidden="true"></div></div>`;
const q=s=>root.querySelector(s),stage=q('#stage'),nav=q('#ui nav'),page=q('#page'),body=q('#body'),tabs=q('#tabs'),items=[...root.querySelectorAll('nav button')];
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
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const effects=()=>on('motionToggle')&&!reduced.matches;
function sync(){
 const opts=window.shiftOptions(),hot=!!opts.rush,count=Object.keys(opts).length-Number(hot);
 const refresh=hot!==stage.classList.contains('hot')||stage.classList.contains('static')===effects();
 stage.classList.toggle('hot',hot);stage.classList.toggle('static',!effects());
 if(refresh)reveal(hot);
 q('#name').textContent=hot?'Час пик':'Последние минуты';
 q('#glass strong').textContent='СИФ';
 q('#glass small').textContent='КОМПЛЕКС №27';
 q('#glass em').textContent='ОЖИДАНИЕ';
 q('#count').textContent=count?'· '+count:'';
 const s=on('soundToggle');q('#sound span').textContent=s?'ЗВУК ВКЛ':'ЗВУК ВЫКЛ';q('#wave').style.display=s?'':'none';
 q('#sound').setAttribute('aria-pressed',String(s));
 if(!page.hidden&&page.dataset.view==='3')syncMotion()
}
function syncMotion(){
 const toggleFx=q('[data-motion]');
 toggleFx.disabled=reduced.matches;
 toggleFx.setAttribute('aria-pressed',String(effects()));
 toggleFx.querySelector('small').textContent=reduced.matches?'Анимация ограничена системной настройкой движения':'Анимация фона и переходов'
}
function sound(){$('soundToggle').click();sync();const b=q('#body [data-sound]');if(b)b.setAttribute('aria-pressed',String(on('soundToggle')))}
q('#sound').onclick=sound;
let changing=false,firstFrame;
const loaded=new Promise(done=>{firstFrame=done});
async function cut(change,needRush=false){
 if(!effects()){change();return}
 const veil=q('#curtain');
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
  veil.style.opacity='0'
 }
}
function mode(){
 if(changing||leaving)return;
 const swap=()=>cut(()=>{api.change('rush');sync()},!window.shiftOptions().rush);
 if(!page.hidden)return travel(null,swap);
 changing=true;stage.classList.add('changing');
 return swap().finally(()=>{stage.classList.remove('changing');changing=false})
}
root.querySelectorAll('#mode button').forEach(b=>b.onclick=mode);
function select(i){index=i;items.forEach((b,j)=>b.classList.toggle('sel',i===j))}
function paintCase(){
 const c=q('#case').getContext('2d');c.scale(2,2);const padOn32=true;
 c.clearRect(0,0,840,496);
 function grad(x,y,u,v,...colors){const g=c.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
 function round(x,y,w,h,r,fill,line,width=1){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
  if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke()}
 }

 const metal=grad(0,0,820,510,'#616962','#232c2e','#394344','#1c2629','#515651');
 round(2,3,836,492,36,'#090d0d');
 round(5,5,830,480,33,metal,'#848780',3);
 round(13,12,814,464,27,grad(0,0,50,456,'#384044','#1c2428','#262e30'),'#0b1012',4);
 for(const x of [3,762])for(const y of [5,414]){
  round(x,y,75,72,21,'#141a1d','#454b49',2);
  for(let i=0;i<4;i++)round(x+9,y+19+i*11,56,6,2,'#0c1114','#292f32');
 }
 for(const x of [27,812])for(let i=0;i<9;i++)round(x-9,102+i*14,18,6,3,'#080c0e','#484d4e');
 for(const x of [61,779])for(const y of [58,427]){
  round(x-11,y-11,22,22,11,'#080a0b','#545a59');
  round(x-8,y-8,16,16,8,grad(x,y-8,x,y+8,'#80827b','#323538'),'#15191b');
  c.save();c.translate(x,y);c.rotate(Math.sin(x*y)*2);c.fillStyle='#111619';c.fillRect(-6,-2,12,4);c.restore();
 }
 let seed=789;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<15000;i++){
  const x=6+rand()*828,y=8+rand()*474;
  if((x<20||x>817)&&(y<28||y>454))continue;
  c.fillStyle=i%2?'#ffffff10':'#00000028';c.fillRect(x,y,1+rand()*2,1.3);
 }
 round(75,35,690,412,17,'#0a0e10','#535a59',2);
 round(83,42,674,396,12,'#161d20','#030505',4);
 round(92,51,656,378,7,grad(0,30,190,420,'#162026','#080e11','#030506'),'#030708',3);
 c.textAlign='center';c.fillStyle='#a1a39b';c.font='bold 17px monospace';c.fillText('С И Ф    /    ПТ-27',420,469);
 round(776,296,42,75,12,'#090d0f','#545a5b',2);
 round(780,299,34,65,10,grad(0,298,0,364,'#505956','#20272b'),'#0a1012',2);
 c.strokeStyle=padOn32?'#9cfada':'#d5d5c9';c.lineWidth=2.8;c.beginPath();c.arc(797,333,10,-1,Math.PI+1);c.stroke();c.fillStyle=c.strokeStyle;c.fillRect(795.5,319,3,13);
 round(792,264,10,10,5,padOn32?'#9cfada':'#080c0e');
}
paintCase();
const paths={
 rage:'M5 8l3 13-5 5 7 3-2 12 12-4 5 7 6-7 11 4-2-12 6-3-6-5 3-13-13 6-5-9-5 9zM12 20l8 4m15-4-7 4M16 32q8-10 16 0',
 ad:'M3 8h42v32H3zM3 16h42M35 10l5 4m-5 0 5-4M24 19a9 9 0 1 0 .01 18 9 9 0 0 0 0-18m0 0q-10 4 0 9t0 9',
 mute:'M4 20v10h9l10 8V12l-10 8zM31 19l12 12m0-12L31 31M6 5l36 38',
 encore:'M5 20Q11 3 28 7q8 1 13 9M41 5v12H29M43 29q-6 17-23 13-8-1-13-9M7 44V32h12M24 14v12m0 5v3',
 tea:'M6 20h30v6q0 14-13 14h-4Q6 40 6 26zM36 22h5q9 7-6 10M4 44h36M14 15C7 9 21 9 14 3M25 15C18 9 32 9 25 3',
 truth:'M6 4h35v40H6zM12 11h4m6 0h4m6 0h4M12 17h4m6 0h4m6 0h4M13 30l7 6 15-13',
 budget:'M5 7h38v33H5zM5 15h38M11 7l5 8m5-8 5 8m5-8 5 8M14 28h20',
 fan:'M24 3a21 21 0 1 0 .01 42A21 21 0 0 0 24 3M24 20a4 4 0 1 0 .01 8A4 4 0 0 0 24 20M24 20Q12 8 26 8q9 0 1 13M28 24q12-12 12 2 0 9-13 1M24 28Q36 40 22 40q-9 0-1-13M20 24Q8 36 8 22q0-9 13-1',

 sound:'M4 17h9L25 7v34L13 31H4zM31 16q9 8 0 16M36 9q16 15 0 30',
 moon:'M28 6A19 19 0 1 0 43 33A18 18 0 0 1 28 6Z M12 24h3m4 0h3m-9 6q4 4 9 0',
 sun:'M24 12a12 12 0 1 0 .01 0M24 3v5m0 32v5M3 24h5m32 0h5M9 9l4 4m22 22 4 4M9 39l4-4m22-22 4-4M16 21h16m-15 0 2 4h3l2-4 2 4h4l2-4M21 29h6',
 pair:'M24 5a19 19 0 1 0 .01 0M24 5a9.5 9.5 0 0 1 0 19 9.5 9.5 0 0 0 0 19M23 13h2v2h-2zM23 33h2v2h-2z',
 door:'M6 42V7h36v35H6M24 8v33M11 22l5 4-5 4m26-8-5 4 5 4',
 ghost:'M9 42V21a15 15 0 0 1 30 0v21l-8-6-7 6-7-6zM5 18h38M14 18l3 7h5l2-6 2 6h6l3-7',
 drop:'M24 4Q10 22 10 29a14 14 0 0 0 28 0Q38 22 24 4ZM16 29q0 6 6 8M14 24h20',
 wrench:'M31 6a12 12 0 0 0-13 16L5 35l8 8 13-13a12 12 0 0 0 16-14l-9 8-8-8zM12 36h1',
 bolt:'M26 3 8 28h14l-3 17 21-27H26zM6 7l5 6m26 17 6 6',
 switch:'M4 8h40v13H4zM4 28h40v13H4zM9 11v7m4-7v7m20 13v7m4-7v7',
 lock:'M10 19h28v23H10ZM15 19v-6a9 9 0 1 1 18 0v6M24 26v9M4 12l4 4m36-4-4 4',
 lamp:'M14 24 26 12l10 14-9 9zM22 14l-5-7L7 29l7 12M5 42h24M35 32l7 6m-11 0 2 5m5-15h6',
 clock:'M24 6a18 18 0 1 0 .01 0M24 12v13l9 4M6 9l6-5m24 0 6 5',
 skull:'M13 34A17 17 0 1 1 35 34v8H13zM14 19l7 7m0-7-7 7m13-7 7 7m0-7-7 7M20 37v5m8-5v5',
 paper:'M9 6h30v36H9zM17 4h14v6H17zM16 17h16m-16 6h12m-12 8 5 5 11-10',
 snail:'M5 38h30q7 0 7-10V18m-5 8-4-9M4 30a13 13 0 1 1 26 1H5M12 30a6 6 0 1 1 11-4h-5M31 14h3m7 1h3',
 temp:'M18 29V10a6 6 0 0 1 12 0v19a9 9 0 1 1-12 0M24 19v17M35 11h6m-6 7h4m-4 7h6',
 eye:'M4 24q20-25 40 0-20 25-40 0M24 17a7 7 0 1 0 .01 0M5 43 43 5',
 chip:'M10 10h28v28H10zM17 17h14v14H17zM16 5v5m8-5v5m8-5v5M16 38v5m8-5v5m8-5v5M5 16h5m-5 8h5m-5 8h5m28-16h5m-5 8h5m-5 8h5',
 shield:'M24 4 7 10v12q1 14 17 22 16-8 17-22V10zM15 22l7 7 12-14',
 cam:'M5 11h34v18H5zM39 16l6-3v14l-6-3M20 29v9H8v5M11 18h8m-8 5h4',
 plug:'M17 5v12M31 5v12M10 17h28v5q0 13-14 13T10 22zM24 35v8h14M18 23h2m8 0h2',
 rush:'M3 13h13M1 22h9M4 31h9M30 7a17 17 0 1 0 .01 0M30 7q16 9 0 17t0 17M24 16h2m8 15h2'
};
function icon([,,,key,tag]){
 return '<svg aria-hidden="true" viewBox="0 0 54 54"><path d="'+paths[key]+'" stroke="currentColor" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+(tag?'<rect x="30" y="30" width="23" height="23" rx="6" fill="currentColor"/><text x="41.5" y="47" text-anchor="middle" fill="#07181f" font-size="'+(tag.length>1?15:21)+'" font-weight="bold">'+tag+'</text>':'')+'</svg>'
}
let padClock;
function updateClock(){q('#bar time').textContent=new Date().toTimeString().slice(0,5)}
async function travel(i,swap){
 if(changing||leaving)return;
 changing=true;stage.classList.add('changing');
 const opening=i!=null,fx=effects(),out={transform:'translate3d(calc(-50vw - 55%),0,0) rotate(-3deg)'},home={transform:'translate3d(0,0,0) rotate(0deg)'};
 async function buttons(exit){
  const motions=items.map((button,j)=>{
   const at={translate:'0px 0px'},gone={translate:'-54vw 0px'};
   return button.animate(exit?[at,gone]:[gone,at],{duration:285,delay:24*j,easing:exit?'cubic-bezier(.58,.04,.84,.67)':'cubic-bezier(.15,.74,.18,1)',fill:'both'})
  });
  await Promise.all(motions.map(m=>m.finished));
  if(exit)nav.hidden=true;
  motions.forEach(m=>m.cancel())
 }
 try{
  if(opening){
   if(fx)await buttons(true);
   openPanel(i);stage.classList.add('panel');updateClock();padClock=setInterval(updateClock,10000);
   if(fx)await page.animate([out,{transform:'translate3d(1.1%,0,0) rotate(.25deg)',offset:.83},home],{duration:485,easing:'cubic-bezier(.19,.7,.25,1)'}).finished;
   (i===1?tabs.firstElementChild:q('#back')).focus({preventScroll:true})
  }else{
   clearInterval(padClock);
   if(fx)await page.animate([home,out],{duration:330,easing:'cubic-bezier(.58,0,.78,.42)'}).finished;
   page.hidden=true;stage.classList.remove('panel');nav.hidden=false;
   await Promise.all([swap?.(),fx&&buttons(false)]);
   items[index].focus({preventScroll:true})
  }
 }finally{stage.classList.remove('changing');changing=false}
}
function back(){return travel(null)}
q('#powerPad').onclick=back;
function padStatus(){
 const opts=window.shiftOptions();
 q('#status').textContent=page.dataset.view==='2'?'ВКЛЮЧЕНО · '+(Object.keys(opts).length-Number(!!opts.rush)):'';
 q('#current').textContent=opts.rush?'ЧАС ПИК':'ПОСЛЕДНИЕ МИНУТЫ'
}

q('#back').onclick=back;
function make(parent,tag,text){const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
function toggle(label,description,state,action,symbol){
 const el=make(body,'button',''),left=make(el,'span',label);
 left.className='copy';
 el.insertAdjacentHTML('afterbegin',icon(symbol||[,,,label==='Звук'?'sound':label==='Параллакс'?'cam':'lamp']));
 if(description)make(left,'small',description);
 const right=make(el,'span','');right.className='lever';right.setAttribute('aria-hidden','true');
 function paint(){const v=!!state();el.setAttribute('aria-pressed',String(v))}
 el.onclick=()=>{action();sync();paint()};paint();return el
}
function updateMods(){
 const opts=window.shiftOptions();
 padStatus();
 for(const button of body.querySelectorAll('[data-choice]'))button.setAttribute('aria-pressed',String(!!opts[button.dataset.choice]))
}
let tabMotion;
function switchContent(direction){
 tabMotion?.cancel();
 if(!effects()||!body.animate)return;
 tabMotion=body.animate([
  {transform:'translateX('+direction*1.35+'%)',opacity:.68},
  {transform:'none',opacity:1}
 ],{duration:155,easing:'cubic-bezier(.2,.62,.34,1)'})
}
function mods(){
 padStatus();body.classList.add('grid');
 tabs.replaceChildren();body.replaceChildren();body.scrollTop=0;
 ['Сложнее','Легче'].forEach((label,i)=>{
  const b=make(tabs,'button',label+' · '+api.groups[i].length);
  b.setAttribute('aria-pressed',String(tab===i));
  b.onclick=()=>{
   if(tab===i)return;
   const direction=i-tab;tab=i;mods();tabs.children[i].focus({preventScroll:true});switchContent(direction)
  }
 });
 const reset=make(tabs,'button','Сбросить');
 reset.className='reset';reset.onclick=()=>{api.reset();sync();updateMods()};
 api.groups[tab].forEach(row=>{
  const [id,label,desc]=row;
  const b=toggle(label,desc,()=>window.shiftOptions()[id],()=>{api.change(id);updateMods()},row);
  b.dataset.choice=id;
 })
}
function show(i){
 if(leaving||changing||!page.hidden)return;
 if(i)return travel(i);
 return launch()
}
// The game is already mounted under this opaque host. Keep it inert while the
// monitor powers on, then uncover the real level, including its running boot bar.
async function launch(){
 leaving=true;
 const fx=effects(),rush=stage.classList.contains('hot');
 cancelAnimationFrame(anim);cancelAnimationFrame(panFrame);cancelAnimationFrame(resizeFrame);
 clearInterval(padClock);clearTimeout(workerWatch);
 window.removeEventListener('resize',resize);
 reduced.removeEventListener?.('change',sync);
 stage.onpointerdown=stage.onpointermove=stage.onpointercancel=stage.onpointerleave=null;
 q('#frame').inert=true;stage.classList.add('exit');
 let guard;
 try{
  document.dispatchEvent(new Event('incident-menu-exit'));
  if(!on('powerControl'))$('powerControl').click();
  document.documentElement.classList.remove('incident-open');
  if(!host.animate)return;
  const run=(el,frames,duration,delay=0,easing='cubic-bezier(.36,0,.26,1)')=>
    el.animate(frames,{duration,delay,easing,fill:'both'});
  if(fx){
   const slide=(el,translate,delay=0)=>run(el,[{translate:'0px 0px',opacity:1},{translate,opacity:0}],360,delay,'cubic-bezier(.45,0,.45,1)');
   items.forEach((b,i)=>slide(b,'-9vw 0',i*30));
   slide(q('.brand'),'0 -6vh');slide(q('#title'),'0 -8vh',42);slide(q('#sub'),'0 -8vh',82);
   slide(q('#sound'),'6vw 0');slide(q('#mode'),'0 8vh',48);slide(q('footer'),'0 4vh');
   if(rush){
    // Let the emblem fill the field of view, then lose the signal.
    const disk=q('#rush');
    disk.style.transformOrigin='70% 48%';
    const zoom=innerWidth<innerHeight?'translate3d(-15%,2%,0) scale(1.65)':'translate3d(-14%,2%,0) scale(1.65) rotate(-3deg)';
    run(disk,[{transform:'none'},{transform:zoom}],790,0,'cubic-bezier(.45,0,.58,1)');
   }else{
    const glass=q('#glass'),monitor=glass.getBoundingClientRect();
    const target=$('loginScreen').getBoundingClientRect();
    const scale=target.width/monitor.width;
    if(isFinite(scale)&&scale>0){
     const dx=innerWidth*.5-(monitor.left+monitor.width*.5);
     const dy=innerHeight*.435-(monitor.top+monitor.height*.5);
     const initial=room.style.transform||'translate3d(0,0,0)';
     room.style.transformOrigin='50% 51.45%';
     run(room,[{transform:initial+' scale(1)'},{transform:initial+' translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')'}],765,0,'cubic-bezier(.33,.04,.32,1)');
    }
    run(q('#shade'),[{opacity:1},{opacity:0}],505);
    run(q('#dust'),[{opacity:1},{opacity:0}],400);
    // A single, low-contrast phosphor trace collapses into the monitor.
    run(glass,[{transform:'scale(1)',opacity:1},{transform:'scale(1,.018)',opacity:.78,offset:.7},{transform:'scale(.16,.008)',opacity:0}],310,255,'ease-in-out');
   }
   run(q('#curtain'),[{opacity:0},{opacity:1}],rush?435:345,rush?275:365,'ease-in');
  }
  // Fade the entire host. Fading its inner stage alone exposes a black
  // background and turns removal into a hard cut.
  const fade=run(host,[{opacity:1},{opacity:0}],fx?740:180,fx?690:0);
  await Promise.race([fade.finished.catch(()=>{}),new Promise(resolve=>{guard=setTimeout(resolve,fx?2100:500)})]);
 }finally{
  clearTimeout(guard);
  worker?.terminate();host.remove();
  document.removeEventListener('keydown',keys,true);
  paused.forEach(e=>e.inert=false);
  if(!$('archiveLogin').hidden&&on('powerControl'))$('sifKeyInput').focus({preventScroll:true})
 }
}
function fieldGuide(o,desktop){
 const rush=o.rush;
 const door=rush?'Дверь сама откроется через 3 с. Потом привод остывает 5 с. Дождись, пока угроза приблизится, и нажми перед пролётом.':o.spring?'С «Придержите лифт!» дверь откроется через 5 с. Следующие 10 с она недоступна. Закрывай ближе к пролёту.':'Дверь останется закрытой до повторного нажатия. Пока она закрыта, нагрузка выше. Открой её сразу после пролёта.';
 const hide=o.rhMute||o.rhLamp||o.rhGhost||o.steady||o.stealth;
 const chapters=[
 ['Управление',[
  ['paper','Задача смены','Успей передать все три папки в глобальную базу. Следи за общей строкой «Передано». Когда она покажет 3 / 3, данные спасены, даже если ты погибнешь.'],
  ['lock','Вход в систему','Посмотри на записку на кружке. Введи пароль на мониторе и нажми Enter. Пока горит потолочный свет, доступен только вид прямо. После отключения дождись перезапуска.'],
  ['cam','Как повернуться','Нажми у правого края экрана, чтобы посмотреть на камеры. Ещё раз вправо — к заднему столу. От компьютера один щелчок у левого края ведёт прямо к щитку.'],
  ['chip','Как начать передачу','Нажми на любую папку или перетащи её в «Глобальную базу». Пока передача идёт, можно отвернуться. Когда папка закончится, запусти следующую вручную.'],
  ['paper','Если процент замер','Вернись к компьютеру. В первом окне нажми «ОК», во втором — «Да». Оба запроса повторяются несколько раз за папку. «Нет» оставит передачу на паузе.'],
  ['door','Как закрыть дверь','Рычаг слева от монитора камер. Потяни вниз, чтобы закрыть дверь, вверх — открыть. Можно щёлкнуть по ручке. Полоса внизу рабочего стола только показывает состояние двери. '+door],
  ['eye','Осмотр предметов','На заднем столе нажми на фото или планшет. Кнопки под предметом позволяют перевернуть фото или включить планшет. Нажми Esc, чтобы положить предмет обратно. Время продолжает идти.'],
  ['switch','Клавиши меню','↑ и ↓ выбирают пункт, Enter открывает его. В архиве ↑ и ↓ прокручивают текст, Tab выбирает вкладку, Esc закрывает планшет. ← и → меняют режим.'+(desktop?' F11 или Alt + Enter меняют вид окна. Alt + F4 закрывает игру.':'')]
 ]],
 ['Офис',[
  ['clock','Монитор · время и нагрузка','На схеме справа показана эвакуация с этажа −06 к выходу. Чем выше нагрузка, тем быстрее уходит время до взрыва. После выхода людей перенос всё ещё нужно закончить.'],
  ['cam','Камеры · справа','Кнопка питания справа внизу на рамке. Нажми точку на плане внизу, чтобы выбрать камеру. По бокам от плана идут соседние трансляции. Нажми на одну из них или на стрелку. Для 03, 06 и 07 включи ИК справа вверху.'],
  ['wrench','Авария на линии','Найди номер неисправной камеры, включи монитор наблюдения и нажми «Устранить аварию». Если написано «Нет сигнала», дождись связи. Авария повышает нагрузку до конца ремонта.'],
  ['switch','Щиток · слева','Открой металлическую дверцу. Все десять рычагов должны смотреть вправо. Щёлкни по каждому выключенному или потяни вправо. Перепроверь оба ряда — иногда задеваешь соседний автомат.'],
  ['bolt','После отключения','Когда все автоматы включены, питание вернётся. Закрой дверцу, повернись вправо и дождись загрузки компьютера. Пароль повторно вводить не нужно. Проверь запросы передачи и связь с камерами.'],
  ['lamp','Задний стол · лампа','Выключатель находится на основании лампы. Держи её включённой, чтобы замечать изменения света. '+(rush?'При двойной атаке Яна понадобится быстро её погасить.':'Когда Инь рядом, свет может мигать. При приближении Яна он усиливается.')],
  ['temp','Планшет · нагрев','Подними планшет, нажми «Включить» и выбери «Нагрев». Каждые 3 °C сверх нормы добавляют '+(rush?'0,5':o.loadUp?'1,05':o.loadDown?'0,95':'1')+'% нагрузки. Отключение электричества нагрев не останавливает.'],
  ['drop','Планшет · бак воды','Открой «Бак воды» и нажми «Слить 20%». Полная порция снимает до 50 °C. Дождись хотя бы +50 °C, чтобы использовать её целиком. '+(rush?'У тебя пять полных сливов.':o.dry?'Запаса хватит на три слива.':o.full?'Запаса хватит на пять сливов.':'После четырёх сливов останется 4% воды. Этого хватит ещё на 10 °C.')]
 ]],
 ['Аномалии',[
  ['rush','Z-336 · как выжить',rush?'Первая пропущенная атака Иня расходует страховку. Вторая убьёт. Каждая новая папка запускает следующую фазу. Во второй и третьей смотри вкладку «Спецатаки».':'Увидел предупреждение — поворачивайся к камерам. Дверь должна быть закрыта именно в момент пролёта. После атаки проверь питание и передачу.'],
  ['moon','Инь · пропадает свет',o.noYin?'Атаки Иня отключены модификатором.':((o.rhLamp||o.steady?'': 'Лампа мигает. ')+(o.rhMute?'':'Слышен низкий гул. ')+'На ИК-камерах появляются ошибки. Закрой дверь перед ударом. '+(o.fuses||o.rhFuse?'Пробки защищены модификатором.':'Если после пролёта всё погасло, иди к щитку.'))],
  ['sun','Ян · нарастает яркость',o.noYang?'Атаки Яна отключены модификатором.':'Лампа и ИК-изображение становятся ярче, на цифровой панели появляется ERROR. Закрой дверь. '+(o.lethal?'С активным модификатором вспышка смертельна.':'Если пропустишь удар, вспышка ослепит, а звон заглушит звуки. Проверь экран, как только вернётся зрение.')],
  ['clock','Обычные атаки · ориентиры',rush?(o.rhRage?'С активным гневом Z-336 обычное предупреждение короче на 2 с. ':'')+'Без усилений Инь приближается за 8,5–10,5 с, Ян за 5,5–6,5 с. Если нажать при первом сигнале, дверь откроется слишком рано.':'Обычно от первого сигнала до Иня проходит 10–12 с, до Яна — 7–8 с. Не жди, пока аномалия окажется у двери.'],
  ['ghost','K-1188 · после взрыва на −04','После сообщения о газе краснеет воздух, противогаз надевается сам. Шаги, смех и лица на знакомых предметах могут быть галлюцинациями. Сверяйся со светом и камерами, прежде чем тратить время на дверь.'],
  ...(rush?[
   ['eye','Ложные показания','Если колба и температура скачут, подожди, пока показания успокоятся. '+(o.rhPanel?'Индикаторы щитка защищены модификатором.':'На щитке лампочки могут показывать обратное. Проверяй сами рычаги — все вправо.')],
   ['pair','Помехи Z-336','Короткая вспышка символа или обратное движение точек на карте сами по себе не требуют закрывать дверь.'+(o.rhLogo?' Постоянный знак и шум на экранах даёт твой модификатор.':'')]
  ]:[]),
  ...(hide?[['sound','Сигналы изменены',[o.rhMute&&'Атаки беззвучны.',(o.steady||o.rhLamp)&&'Инь не вызывает мерцание лампы.',o.rhGhost&&'Ян скрыт в коридорах.',o.stealth&&'Яна нет на карте.'].filter(Boolean).join(' ')]]:[])
 ]]
 ];
 if(rush)chapters.push(['Спецатаки',[
  ['encore','Фаза 2 · Инь возвращается','Парные провалы света предупреждают о повторном заходе. Закрой дверь на первом пролёте и оставайся у кнопки. Когда привод остынет, дождись второго сближения и закрой снова.'],
  ['sun','Фаза 2 · яркая вспышка','Если свет резко пульсирует и становится всё ярче, готовься к усиленной вспышке Яна. Держи дверь закрытой в момент удара.'],
  ['bolt','Фаза 3 · слияние','На карте появился обратный отсчёт и затрясло комнату — немедленно к щитку. Выключи один автомат до нуля на таймере. Когда отсчёт исчезнет, верни все рычаги вправо.'],
  ['switch','Ян, затем Инь','Свет ритмично меняется от яркого к тусклому. Встреть Яна закрытой дверью. На втором заходе доберись до щитка и выключи автомат. Оставь офис без питания до пролёта Иня.'],
  ['pair','Два пролёта с интервалом в секунду','Свет всё быстрее перебегает между экранами. Первым идёт Ян, за ним Инь. Закрой дверь прямо перед Яном и оставь закрытой до пролёта Иня. Одного закрытия хватает на обоих.'],
  ['lamp','Двойной Ян · 336-2','На цифровой панели дважды мелькает 336-2. Первый удар останови дверью. Сразу повернись к заднему столу, погаси лампу и оставайся лицом к столу до второй вспышки.'],
  ['moon','Затмение · полная темнота','Свет тускнеет и становится холодным. Выключи сам планшет кнопкой «Выключить» — просто положить его на стол недостаточно. Затем отключи автомат в щитке и дождись удара в темноте. После проверь все десять рычагов.']
 ]]);
 return chapters
}
function showGuide(){
 const chapters=fieldGuide(window.shiftOptions(),window.incidentDesktop);
 let selected=-1;
 const controls=chapters.map(([name],i)=>{
  const button=make(tabs,'button',name);
  button.onclick=()=>read(i);
  return button
 });
 function read(i){
  if(i===selected)return;
  controls.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  body.replaceChildren();
  for(const [symbol,title,copy] of chapters[i][1]){
   const entry=make(body,'article','');entry.innerHTML=icon([,,,symbol]);
   const text=make(entry,'div','');make(text,'b',title);make(text,'small',copy)
  }
  body.scrollTop=0;
  q('#status').textContent='ИНСТРУКЦИИ';
  if(selected!==-1)switchContent(Math.sign(i-selected));
  selected=i;
 }
 read(0)
}

function openPanel(i){
 decoratePad();
 nav.hidden=true;page.hidden=false;page.dataset.view=i;body.className='';padStatus();body.replaceChildren();tabs.replaceChildren();body.scrollTop=0;
 q('h2').textContent=items[i].getAttribute('aria-label');
 if(i===1){
  showGuide();
 }else if(i===2)mods();
 else{
  toggle('Звук','Музыка и звуки терминала',()=>on('soundToggle'),sound).dataset.sound='';
  toggle('Параллакс','Движение камеры в главном меню',()=>parallax,()=>{parallax=!parallax;sendPan();try{localStorage.setItem('incidentPan',parallax?'1':'0')}catch{}});
  toggle('Визуальные эффекты','Анимация фона и переходов',effects,()=>$('motionToggle').click()).dataset.motion='';
  syncMotion();
  const install=$('sifPwaInstall');
  if(window.incidentDesktop){
   const quit=make(body,'button','Выйти из игры');
   quit.className='quit';quit.onclick=()=>window.close()
  }else if(install&&!matchMedia('(display-mode: standalone)').matches)make(body,'button','Установить игру ↗').onclick=()=>install.click()
 }
}
items.forEach((b,i)=>{b.onpointerenter=()=>{if(!changing)select(i)};b.onfocus=()=>select(i);b.onclick=()=>{select(i);show(i)}});
root.addEventListener('pointerover',e=>{
 const button=e.target.closest('button');
 if(e.pointerType!=='touch'&&button&&!button.contains(e.relatedTarget))document.dispatchEvent(new Event('incident-hover'))
});
function movePanel(direction){
 if(page.dataset.view==='1'){
  body.scrollBy(0,direction*body.clientHeight*.65);
  return
 }
 const choices=[...page.querySelectorAll('#tabs button,#body button:enabled,#back')];
 const at=choices.indexOf(root.activeElement);
 const choice=choices[((at<0?choices.length-1:at)+direction+choices.length)%choices.length];
 choice.focus({preventScroll:true});choice.scrollIntoView({block:'nearest'})
}
function keys(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.key==='F11')return;
 if(changing||leaving||e.repeat&&['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();return}
 if($('sifPwaGuide')?.hidden===false)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')mode();
 else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  const direction=e.key==='ArrowDown'?1:-1;
  if(page.hidden){
   select((index+direction+items.length)%items.length);
   items[index].focus({preventScroll:true})
  }else movePanel(direction)
 }else if(e.key==='Escape'&&!page.hidden)back();
 else if(e.key==='Enter'&&page.hidden&&(!root.activeElement||items.includes(root.activeElement)))show(index);
 else return;
 e.preventDefault();e.stopImmediatePropagation()
}
const room=q('#room'),dust=q('#dust').getContext('2d'),motes=Array.from({length:60},()=>[Math.random()*1280,Math.random()*720,Math.random(),Math.random()*6]);
let panFrame,frameRect;
function sendPan(){
 if(!prepared||leaving||!effects()||!stage.classList.contains('hot')||panFrame)return;
 panFrame=requestAnimationFrame(()=>{
  panFrame=0;
  if(!leaving)worker.postMessage({pan:[parallax?tx:0,parallax?ty:0]})
 })
}
stage.onpointerdown=stage.onpointermove=e=>{
 const r=frameRect??=q('#frame').getBoundingClientRect();
 tx=Math.max(-1,Math.min(1,1-2*(e.clientX-r.left)/r.width));
 ty=Math.max(-1,Math.min(1,1-2*(e.clientY-r.top)/r.height));
 sendPan()
};
stage.onpointercancel=stage.onpointerleave=()=>{tx=ty=0;sendPan()};
// Rasterize once. Only opacity and transforms change during playback.
function flow(field,t){
  const {sin,cos}=Math;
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
let marbleReady=false;
function decoratePad(){
 if(marbleReady||!window.shiftOptions().rush)return;
 root.querySelectorAll('#marble canvas').forEach((layer,i)=>flow(layer,2+i*4));
 marbleReady=true
}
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
let worker,prepared=false,resizeFrame,workerWatch;
function size(){
 return {w:Math.max(1,Math.round(innerWidth*devicePixelRatio)),h:Math.max(1,Math.round(innerHeight*devicePixelRatio))}
}
function resize(){
 frameRect=null;
 cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>worker.postMessage(size()))
}
function reveal(hot){
 if(leaving||document.documentElement.classList.contains('sif-loading'))return;
 cancelAnimationFrame(panFrame);panFrame=0;
 cancelAnimationFrame(anim);
 stage.classList.toggle('showRush',hot);
 if(prepared)worker.postMessage({live:hot,fx:effects(),pan:[parallax?tx:0,parallax?ty:0]});
 if(!hot)anim=requestAnimationFrame(frame)
}
function prepare(){
 function ready(){
  clearTimeout(workerWatch);
  if(leaving)return;
  prepared=true;firstFrame();
  if(stage.classList.contains('hot'))reveal(true)
 }
 function fallback(){
  clearTimeout(workerWatch);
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
  const url=URL.createObjectURL(new Blob([flow.toString()+';('+painter.toString()+')('+abyss.toString()+')'],{type:'text/javascript'}));
  try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
  worker.onmessage=e=>e.data==='lost'?fallback():ready();
  worker.onerror=fallback;
  const canvas=q('#rush').transferControlToOffscreen();
  // A stalled worker must not leave the player behind an opaque mode curtain.
  workerWatch=setTimeout(fallback,4500);
  worker.postMessage({canvas,...size()},[canvas])
 }catch{fallback()}
}
let lastPan=0;
function frame(t){
 if(leaving||stage.classList.contains('hot'))return;
 const fx=effects(),move=fx&&parallax;
 const k=fx?1-Math.exp(-.00468*Math.min(100,t-lastPan)):1;
 lastPan=t;
 const nx=move?tx:0,ny=move?ty:0;
 if(nx!==x||ny!==y){
  x=Math.abs(nx-x)<.0001?nx:x+(nx-x)*k;
  y=Math.abs(ny-y)<.0001?ny:y+(ny-y)*k;
  room.style.transform='translate3d('+x*2.15+'%,'+y*3.95+'%,0)'
 }
 if(!fx){dust.clearRect(0,0,1280,720);return}
 if(dust&&t-last>33){
  const dt=Math.min(.1,(t-last)/1000);last=t;dust.clearRect(0,0,1280,720);
  if(fx)for(const m of motes){
   m[1]-=dt*(2+m[2]*5);if(m[1]<0)m[1]=720;
   dust.fillStyle='rgba(200,225,247,'+(.14+.1*Math.sin(t*.001+m[3]))+')';dust.beginPath();dust.arc(m[0]+x*m[2]*23+Math.sin(t*.0004+m[3])*5,m[1]+y*m[2]*10,.45+m[2],0,6.29);dust.fill()
  }
 }
 anim=requestAnimationFrame(frame)
}
// Use independent translation so menu selection and the room's parallax keep their transforms.
async function enterMenu(event){
 if(leaving||changing)return;
 reveal(stage.classList.contains('hot'));
 changing=true;stage.classList.add('changing');q('#frame').inert=true;
 const fx=effects()&&!event?.detail?.returning;
 const runs=[];
 try{
   runs.push(stage.animate([{opacity:0},{opacity:1}],{
     delay:fx?360:0,duration:fx?2250:190,easing:'cubic-bezier(.38,0,.32,1)',fill:'backwards'
   }));
   if(fx){
     const slide=(el,from,delay,duration)=>{
       runs.push(el.animate([{translate:from,opacity:0},{translate:'0px 0px',opacity:1}],
         {delay,duration,fill:'backwards',easing:'cubic-bezier(.21,.65,.22,1)'}))
     };
     slide(q('.brand'),'0 -16vh',620,1350);
     slide(q('#title'),'0 -32vh',755,1610);
     slide(q('#sub'),'0 -36vh',885,1540);
     items.forEach((item,i)=>slide(item,'-45vw 0',1080+i*155,1460));
     slide(q('#sound'),'22vw 0',870,1450);
     slide(q('#mode'),'0 30vh',1220,1580);
     slide(q('footer'),'0 15vh',1400,1440);
   }
   await Promise.allSettled(runs.map(run=>run.finished));
 }finally{
   q('#frame').inert=false;stage.classList.remove('changing');changing=false
 }
}
document.addEventListener('incident-enter',enterMenu,{once:true});
reduced.addEventListener?.('change',sync);
const paused=[...document.body.children].filter(e=>!e.inert&&!e.matches('script,style,link,#sifLoadingOverlay,[data-pwa-ui]'));
paused.forEach(e=>e.inert=true);
select(0);sync();document.body.append(host);document.title='INCIDENT №1427';document.documentElement.classList.add('incident-open');document.addEventListener('keydown',keys,true);prepare()
})();
