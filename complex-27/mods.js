(()=>{
const groups=[
[
['moreYin','Тьма по подписке','Инь атакует на 50% чаще.','moon','+'],
['moreYang','Второе солнце','Ян атакует на 50% чаще.','sun','+'],
['duo','Семейный подряд','Инь и Ян атакуют на 50% чаще каждый.','pair'],
['spring','Придержите лифт!','Дверь закрывается на 5 с. После открытия остывает 10 с.','door','5'],
['stealth','Режим инкогнито','Ян обходит сотрудников. Его нет на карте, даже на −7.','ghost'],
['dry','Кто выпил антифриз?','В баке осталось 60% охлаждающей жидкости.','drop','−'],
['repair','Мастер уже выехал','Ремонт каждой аварии занимает вдвое больше времени.','wrench'],
['allOff','Страйк!','Если Инь выбивает пробки, отключаются все 10 автоматов.','bolt','10'],
['double','Пальцы в варежках','С вероятностью 50% переключится ещё один автомат.','switch'],
['jam','Дёрни ещё раз','Дверца щитка иногда заедает. Второй рывок её откроет.','lock'],
['steady','Лампочка в доле','При приближении Иня настольная лампа не мигает.','lamp'],
['short','А часы-то спешат','До взрыва осталось меньше времени.','clock','−'],
['lethal','Убийственная фотогеничность','Вспышка Яна при открытой двери теперь смертельна.','skull'],
['audit','А справка есть?','Администратор запрашивает 10–14 подтверждений на папку.','paper'],
['slow','Интернет по талонам','Каждая папка передаётся на 10–15 секунд дольше.','snail'],
['hot','Батареи дали','Системы нагреваются на 10% быстрее.','temp','+'],
['blind','Всё штатно, товарищ','На ПК скрыты нагрузка и сводка аварий. Проверяй камеры.','eye'],
['loadUp','К майнеру вопросов нет','Нагрузка от каждого источника выше на 5%.','chip','+']
],[
['lessYin','Тьма на полставки','Инь атакует на 50% реже.','moon','−'],
['lessYang','Облачно с прояснениями','Ян атакует на 50% реже.','sun','−'],
['fuses','Пробки с гарантией','Инь больше не отключает электричество.','shield'],
['noYin','Тьма в отпуске','Инь не появляется ни в офисе, ни на плане эвакуации.','moon','×'],
['noYang','Солнце село','Ян пропускает смену. В том числе на плане эвакуации.','sun','×'],
['long','Ещё пять минуточек','До взрыва реактора 12 минут.','clock','+'],
['full','До полного, пожалуйста','Бак с охлаждающей жидкостью заполнен на 100%.','drop','+'],
['cool','Окно приоткрыли','Системы нагреваются на 20% медленнее.','temp','−'],
['rare','ТО пройдено','Интервалы между авариями на камерах втрое длиннее.','cam'],
['stable','Электрик трезв','Случайных отключений питания нет. Инь всё ещё опасен.','plug'],
['loadDown','Энергосберегайка','Нагрузка от каждого источника ниже на 5%.','chip','−']
],[
['rush','Час пик','Атаки ×4, на реакцию меньше на 1,5 с. Дверь держится 3 с, остывает 5 с. Ян слепит даже за дверью на 5 с. Инь чаще на карте и выбивает 6–10 автоматов. Загрузка ПК 4–6 с. Нагрузка, аварии и оглушение вдвое слабее. Первый удар Иня можно пережить.','rush']
]];
const paths={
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
const conflicts=['moreYin lessYin noYin duo','moreYang lessYang noYang duo','spring rush','dry full','hot cool','short long','loadUp loadDown','allOff fuses','noYin allOff','noYin fuses','noYin steady','noYang stealth','noYang lethal'].map(x=>x.split(' '));
const form=document.getElementById('archiveLogin'),screen=form.parentElement;
const choices=new Set(),key='sifMods67';
let tab=0,page=0;
function select(id){
 if(choices.delete(id))return;
 if(id==='rush'||choices.has('rush'))choices.clear();
 for(const group of conflicts)if(group.includes(id))for(const other of group)choices.delete(other);
 choices.add(id)
}
try{for(const id of JSON.parse(sessionStorage.getItem(key)||'[]'))if(groups.flat().some(row=>row[0]===id))select(id)}catch{}
window.shiftOptions=()=>Object.fromEntries([...choices].map(id=>[id,true]));
const open=document.createElement('button');open.id='modsOpen';open.type='button';form.append(open);
const panel=document.createElement('section');panel.id='mods67';panel.hidden=true;screen.append(panel);
panel.innerHTML='<header><button type="button">← Вход</button><b>МОДИФИКАТОРЫ</b><button type="button">Сброс</button></header><nav></nav><article></article><footer><button type="button" aria-label="Предыдущая страница">◀</button><span></span><button type="button" aria-label="Следующая страница">▶</button></footer>';
const [back,reset,prev,next]=panel.querySelectorAll('button'),nav=panel.querySelector('nav'),list=panel.querySelector('article');
const tabs=['Сложнее','Легче','Мини-режим'].map((name,i)=>{
 const b=document.createElement('button');b.type='button';nav.append(b);
 b.onclick=()=>{tab=i;page=0;paint()};return [b,name]
});
function paint(){
 try{sessionStorage.setItem(key,JSON.stringify([...choices]))}catch{}
 open.textContent='Модификаторы'+(choices.size?' · '+choices.size:'')+'  →';
 panel.dataset.tab=tab;
 tabs.forEach(([b,name],i)=>{
  const count=groups[i].filter(([id])=>choices.has(id)).length;
  b.textContent=name+(count?' · '+count:'');b.setAttribute('aria-pressed',String(tab===i))
 });
 const rows=groups[tab],pages=Math.ceil(rows.length/4);
 page=(page+pages)%pages;
 list.replaceChildren();
 for(const row of rows.slice(page*4,page*4+4)){
  const [id,title,desc]=row,b=document.createElement('button');
  b.type='button';b.dataset.mod=id;
  b.innerHTML=icon(row)+'<span><b>'+title+'</b><small>'+desc+'</small></span><i></i>';
  b.setAttribute('aria-pressed',String(choices.has(id)));
  b.onclick=()=>{select(id);paint();list.querySelector('[data-mod="'+id+'"]').focus({preventScroll:true})};
  list.append(b)
 }
 prev.disabled=next.disabled=pages===1;
 panel.querySelector('footer span').textContent=tab===2?'Отдельная смена · без других настроек':(page+1)+' / '+pages+'   •   Выбрано: '+choices.size;
}
prev.onclick=()=>{page--;paint()};next.onclick=()=>{page++;paint()};
reset.onclick=()=>{choices.clear();paint()};
open.onclick=()=>{panel.hidden=false;form.inert=true;paint();back.focus({preventScroll:true})};
function close(){if(!panel.hidden)panel.hidden=true;form.inert=false}
back.onclick=()=>{close();document.getElementById('sifKeyInput').focus({preventScroll:true})};
panel.onkeydown=e=>{
 if(e.key==='Escape')back.click();
 else if(e.key==='ArrowRight')next.click();
 else if(e.key==='ArrowLeft')prev.click();
 else return;
 e.preventDefault();e.stopPropagation()
};
new MutationObserver(()=>{if(!panel.hidden&&(form.hidden||screen.hidden))close()}).observe(screen,{attributes:true,subtree:true,attributeFilter:['hidden']});
paint();
})();