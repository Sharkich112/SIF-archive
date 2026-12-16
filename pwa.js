
(() => {
 'use strict';
 const root=document.documentElement;
 const shortcutAtLaunch=new URLSearchParams(location.search).get('launch')==='desktop';
 const standaloneAtLaunch=!!navigator.standalone || ['standalone','fullscreen','window-controls-overlay','minimal-ui'].some(mode=>matchMedia('(display-mode: '+mode+')').matches);
 let installed=standaloneAtLaunch||shortcutAtLaunch, installPrompt=null, reg=null, dismissTimer=0, syncRunning=false, updateAvailable=false;
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();installPrompt=event;
  const native=document.getElementById('sifPwaNativeInstall');if(native)native.hidden=false;
 });
 const controls=document.createElement('div');
 controls.id='sifPwaControls';controls.dataset.pwaUi='true';
 const dismissKey='sif-pwa-install-dismissed';
 let installDismissed=false,restoreInstallButton=null;
 try{installDismissed=localStorage.getItem(dismissKey)==='1'}catch{}
 controls.hidden=standaloneAtLaunch||installDismissed;
 controls.innerHTML='<button id="sifPwaInstall" type="button" aria-expanded="false" aria-controls="sifPwaGuide"><img src="pwa-icons/icon-192.png" alt="" draggable="false">Установить СИФ</button><button id="sifPwaDismiss" type="button" aria-label="Скрыть предложение установки СИФ" title="Больше не показывать">×</button>';
 document.body.append(controls);
 const installButton=controls.querySelector('#sifPwaInstall'),dismissInstallButton=controls.querySelector('#sifPwaDismiss');
 const guide=document.createElement('section');guide.id='sifPwaGuide';guide.dataset.pwaUi='true';guide.hidden=true;guide.setAttribute('role','dialog');guide.setAttribute('aria-labelledby','sifPwaGuideTitle');
 const isYandex=/YaBrowser\//i.test(navigator.userAgent);
 const manualInstall=isYandex?'В адресной строке Яндекс Браузера выберите «Установить как приложение», затем «Отдельное окно». В настройках приложения включите «Добавить ярлык».':'В меню браузера выберите установку сайта как приложения. Включите создание ярлыка на рабочем столе, если браузер предложит этот вариант.';
 guide.innerHTML='<header><strong id="sifPwaGuideTitle">Установка СИФ</strong><button type="button" aria-label="Закрыть инструкцию">×</button></header><ol><li>Выйдите из полноэкранного режима (Esc или F11).</li><li>Установите СИФ как приложение, чтобы запускать его в отдельном окне.<button id="sifPwaNativeInstall" type="button" hidden>Установить приложение</button><span id="sifPwaManualInstall">'+manualInstall+'</span></li><li>Запускайте СИФ с созданного браузером ярлыка на рабочем столе.</li></ol><details id="sifPwaLegacy"><summary>Обычный интернет-ярлык (вкладка браузера)</summary><p>Этот вариант открывает сайт в браузере по умолчанию, без гарантии отдельного окна. Перетащите ссылку на рабочий стол.</p><a id="sifPwaShortcut" href="./?launch=desktop" draggable="true" title="Перетащите на рабочий стол"><img src="pwa-icons/icon-192.png" alt="" draggable="false">Ярлык СИФ</a><p>Чтобы сменить значок обычного ярлыка, скачайте файл:</p><a id="sifPwaIcon" href="./pwa-icons/SIF.ico" download="СИФ.ico">Скачать иконку</a></details><div id="sifPwaGuideStatus" role="status" hidden></div>';
 document.body.append(guide);
 const nativeInstall=guide.querySelector('#sifPwaNativeInstall');
 nativeInstall.hidden=!installPrompt;
 nativeInstall.addEventListener('click',async()=>{
  if(document.fullscreenElement){try{await document.exitFullscreen()}catch{}const tip=guide.querySelector('#sifPwaGuideStatus');tip.hidden=false;tip.textContent='Повторно нажмите «Установить приложение».';return}
  const prompt=installPrompt;
  if(!prompt)return;
  installPrompt=null;nativeInstall.hidden=true;
  const tip=guide.querySelector('#sifPwaGuideStatus');
  try{
   await prompt.prompt();
   const choice=await prompt.userChoice;
   if(choice?.outcome==='accepted'){tip.hidden=false;tip.textContent='Подтвердите установку в браузере. Для запуска используйте ярлык приложения.'}
   else{tip.hidden=false;tip.textContent='Установка отменена. Её можно повторить через меню браузера.'}
  }catch{tip.hidden=false;tip.textContent='Используйте установку приложения через меню браузера.'}
 });
 function setGuide(open){guide.hidden=!open;installButton.setAttribute('aria-expanded',String(open))}
 function setInstallDismissed(dismissed){
  installDismissed=dismissed;
  try{if(dismissed)localStorage.setItem(dismissKey,'1');else localStorage.removeItem(dismissKey)}catch{}
  controls.hidden=standaloneAtLaunch||dismissed;
  if(dismissed)setGuide(false);
  if(restoreInstallButton)restoreInstallButton.hidden=!dismissed||standaloneAtLaunch;
 }
 dismissInstallButton.addEventListener('click',()=>setInstallDismissed(true));
 installButton.addEventListener('click',()=>setGuide(guide.hidden));
 guide.querySelector('header button').addEventListener('click',()=>{setGuide(false);installButton.focus()});
 guide.querySelector('#sifPwaShortcut').addEventListener('click',event=>{event.preventDefault();const tip=guide.querySelector('#sifPwaGuideStatus');tip.hidden=false;tip.textContent='Зажмите ссылку левой кнопкой мыши и перенесите её на рабочий стол.'});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!guide.hidden)setGuide(false)});
 document.addEventListener('sif-power',event=>{if(!event.detail)setGuide(false)});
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
 window.addEventListener('appinstalled',()=>{installed=true;installPrompt=null;nativeInstall.hidden=true;setInstallDismissed(true);sync('full',true)});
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
  if(!standaloneAtLaunch){
   restoreInstallButton=document.createElement('button');restoreInstallButton.type='button';restoreInstallButton.id='sifPwaRestore';restoreInstallButton.textContent='Показать кнопку установки СИФ';restoreInstallButton.hidden=!installDismissed;
   restoreInstallButton.addEventListener('click',()=>{setInstallDismissed(false);tray.hidden=true;installButton.focus()});
   tray.append(restoreInstallButton);
  }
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
