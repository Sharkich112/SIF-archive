
(() => {
 'use strict';
 const root=document.documentElement;
 const shortcutAtLaunch=new URLSearchParams(location.search).get('launch')==='desktop';
 const standaloneAtLaunch=shortcutAtLaunch || !!navigator.standalone || ['standalone','fullscreen','window-controls-overlay','minimal-ui'].some(mode=>matchMedia('(display-mode: '+mode+')').matches);
 let installed=standaloneAtLaunch, reg=null, dismissTimer=0, syncRunning=false, updateAvailable=false;
 const controls=document.createElement('div');
 controls.id='sifPwaControls';controls.dataset.pwaUi='true';
 controls.innerHTML='<a id="sifPwaInstall" href="./?launch=desktop" draggable="true" hidden title="Перетащите на рабочий стол" aria-label="Ярлык СИФ — перетащить на рабочий стол"><img src="pwa-icons/icon-192.png" alt="" draggable="false">Ярлык СИФ</a><a id="sifPwaIcon" href="./pwa-icons/SIF.ico" download="СИФ.ico" hidden title="Скачать фирменную иконку для ярлыка">Иконка (.ico)</a>';
 document.body.append(controls);
 const installButton=controls.querySelector('a');
 const notice=document.createElement('aside');notice.id='sifPwaNotice';notice.dataset.pwaUi='true';notice.hidden=true;
 notice.innerHTML='<div id="sifPwaNoticeHeader"><span>СИФ / ЛОКАЛЬНЫЙ АРХИВ</span><button type="button" aria-label="Закрыть уведомление">×</button></div><div id="sifPwaStatus" role="status" aria-live="polite"></div><progress id="sifPwaProgress" hidden max="1" value="0"></progress><button id="sifPwaRefresh" hidden type="button">Применить обновление</button>';
 document.body.append(notice);
 const status=notice.querySelector('#sifPwaStatus'),progress=notice.querySelector('progress'),refresh=notice.querySelector('#sifPwaRefresh');
 const close=notice.querySelector('#sifPwaNoticeHeader button');
 close.addEventListener('click',()=>{notice.hidden=true;clearTimeout(dismissTimer)});
 refresh.addEventListener('click',()=>location.reload());
 function show(message,options={}){
  clearTimeout(dismissTimer);notice.hidden=false;status.textContent=message;
  progress.hidden=!(options.total>0);if(!progress.hidden){progress.max=options.total;progress.value=options.done||0}
  refresh.hidden=!updateAvailable;
  if(options.auto&&!updateAvailable)dismissTimer=setTimeout(()=>{notice.hidden=true},options.auto);
 }
 function modeFullscreen(){return document.fullscreenElement||matchMedia('(display-mode: fullscreen)').matches}
 function full(){if(!modeFullscreen()&&root.requestFullscreen){root.requestFullscreen().catch(()=>{})}}
 // A web page cannot initiate browser fullscreen before trusted user input.
 // Do not consume the install prompt's own gesture or override Escape.
 function firstInteraction(event){
  if(!event.isTrusted||event.target.closest?.('[data-pwa-ui]'))return;
  document.removeEventListener('click',firstInteraction,true);full();
 }
 if(!modeFullscreen())document.addEventListener('click',firstInteraction,true);
 const titlebar=document.createElement('div');titlebar.id='sifPwaTitlebar';titlebar.hidden=true;titlebar.dataset.pwaUi='true';
 titlebar.innerHTML='<img src="pwa-icons/icon-192.png" alt=""><span></span>';document.body.append(titlebar);
 function setOverlay(){const visible=!!navigator.windowControlsOverlay?.visible;titlebar.hidden=!visible;root.classList.toggle('sif-pwa-overlay',visible);titlebar.querySelector('span').textContent=document.title}
 navigator.windowControlsOverlay?.addEventListener('geometrychange',setOverlay);
 new MutationObserver(setOverlay).observe(document.querySelector('title'),{childList:true});
 setOverlay();
 if(!standaloneAtLaunch){installButton.hidden=false;controls.querySelector('#sifPwaIcon').hidden=false;}
 installButton.addEventListener('click',event=>{
  event.preventDefault();
  show('Уменьшите окно браузера, чтобы был виден рабочий стол. Затем перетащите ссылку «Ярлык СИФ» мышью на рабочий стол. Браузер создаст ярлык, открывающий архив через браузер по умолчанию.',{auto:16000});
 });
 window.addEventListener('appinstalled',()=>{installed=true;sync('full',true)});
 function sync(kind='check',manual=false){
  if(!('serviceWorker' in navigator)){
   if(manual)show('Автономный режим не поддерживается этим браузером.');return
  }
  if(!navigator.onLine){if(manual||installed)show('Связь отсутствует. Используется сохранённая копия.',{auto:4500});return}
  if(syncRunning){if(manual)show('Подготовка локальных материалов уже выполняется.');return}
  syncRunning=true;
  if(manual)show('Проверка соединения с архивом…');
  navigator.serviceWorker.ready.then(r=>{
   if(!r.active)throw new Error('Нет активного модуля');
   r.active.postMessage({type:'SIF_SYNC',kind,manual});
  }).catch(()=>{syncRunning=false;if(manual)show('Не удалось запустить модуль синхронизации.')});
 }
 const tray=document.getElementById('systemTray');
 if(tray){
  const button=document.createElement('button');button.type='button';button.textContent='Синхронизация офлайн-кэша';button.dataset.pwaUi='true';button.addEventListener('click',()=>{tray.hidden=true;sync('full',true)});tray.append(button);
 }
 if(!('serviceWorker' in navigator))return;
 navigator.serviceWorker.addEventListener('message',event=>{
  const data=event.data||{};if(data.channel!=='sif-pwa')return;
  if(data.kind==='sync-start'){syncRunning=true;if(installed||data.manual)show('Подготовка локальных материалов…',{total:data.total,done:0});return}
  if(data.kind==='sync-progress'){if(installed||data.manual){if(!notice.hidden)show('Синхронизация архива: '+data.done+' из '+data.total,{total:data.total,done:data.done})}return}
  if(data.kind==='sync-complete'){
   syncRunning=false;if(data.changed)updateAvailable=true;
   if(updateAvailable)show('Получена новая версия архива. Текущий сеанс не прерывается. Примените обновление сейчас или при следующем запуске.');
   else if(installed||data.manual)show(data.partial?'Часть материалов недоступна. Сохранённые файлы доступны офлайн; повторите синхронизацию позже.':'Локальный архив синхронизирован. Автономный режим готов.',{auto:4500});
   return
  }
  if(data.kind==='sync-current'){syncRunning=false;if(data.manual)show('Локальный архив уже актуален.',{auto:3500});return}
  if(data.kind==='sync-error'){syncRunning=false;if(installed||data.manual)show('Связь потеряна. Новые файлы не получены. Сохранённые материалы остаются доступны.',{auto:5500})}
 });
 (async()=>{
  const existing=await navigator.serviceWorker.getRegistration('./');
  if(existing&&!navigator.onLine)return existing;
  return navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
 })().then(async r=>{
  reg=r;await navigator.serviceWorker.ready;
  if(installed)sync('full');
 }).catch(()=>{if(installed)show('Автономный модуль недоступен. Архив работает в сетевом режиме.')});
 window.addEventListener('online',()=>{if(installed)sync('full')});
 window.addEventListener('offline',()=>{if(installed)show('Связь с архивом отсутствует. Автономный режим.',{auto:4000})});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&installed&&navigator.onLine){reg?.update().catch(()=>{});sync('check')}});
 setInterval(()=>{if(installed&&!document.hidden&&navigator.onLine){reg?.update().catch(()=>{});sync('check')}},5*60*1000);
})();
