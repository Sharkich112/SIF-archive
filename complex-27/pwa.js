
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
 const ua=navigator.userAgent;
 const detectedBrowser=/YaBrowser\//i.test(ua)?'yandex':/Edg(?:A|iOS)?\//i.test(ua)?'edge':/Firefox\//i.test(ua)?'firefox':/OPR\//i.test(ua)?'other':/CriOS\/|Chrome\//i.test(ua)?'chrome':/Safari\//i.test(ua)?'safari':'other';
 const browserHelp={
  yandex:{name:'Яндекс Браузер',mark:'⋯',where:'address',label:'Кнопка действий справа в Умной строке',steps:['Откройте меню действий в конце Умной строки. Найдите «Установить как приложение».','Выберите «Отдельное окно». В настройках приложения включите «Добавить ярлык».'],fallback:'Если пункта нет, откройте «Приложения» на боковой панели и выберите «Добавить сайт как приложение».',url:'https://browser.yandex.ru/help/ru/personalization/web-app'},
  chrome:{name:'Google Chrome',mark:'⋮',where:'toolbar',label:'Меню с тремя точками — справа вверху',steps:['Откройте ⋮ → «Транслировать, сохранить, поделиться» → «Установить страницу как приложение». Если справа от адреса есть значок установки, можно нажать его.','Подтвердите установку. Для создания ярлыка откройте chrome://apps, нажмите правой кнопкой на СИФ и выберите «Создать ярлык».'],fallback:'Название пунктов может немного различаться в разных версиях.',url:'https://support.google.com/chrome/answer/9658361?hl=ru'},
  edge:{name:'Microsoft Edge',mark:'⋯',where:'toolbar',label:'Меню с тремя точками — справа вверху',steps:['Откройте ⋯ → «Дополнительные инструменты» → «Приложения» → «Установить этот сайт как приложение».','В edge://apps откройте сведения о СИФ и выберите создание ярлыка на рабочем столе.'],fallback:'Если справа в адресной строке есть значок установки приложения, можно использовать его.',url:'https://support.microsoft.com/en-US/edge/install-manage-or-uninstall-apps-in-microsoft-edge'},
  firefox:{name:'Mozilla Firefox',mark:'▣',where:'address',label:'Значок веб-приложений в адресной строке',steps:['В Firefox для Windows нажмите значок веб-приложения справа в адресной строке.','СИФ появится в меню «Пуск» и на панели задач Windows; закрепите его, если появится предложение.'],fallback:'Нужен Firefox 143+ (или 150+ из Microsoft Store). На macOS и Linux эта функция Firefox недоступна.',url:'https://support.mozilla.org/en-US/kb/web-apps-firefox-windows'},
  safari:{name:'Safari (Mac)',mark:'↥',where:'toolbar',label:'Кнопка «Поделиться» на верхней панели',steps:['Нажмите «Поделиться» на панели Safari или откройте меню «Файл». Выберите «Добавить в Dock».','Подтвердите добавление. Значок СИФ появится в Dock и в «Приложениях».'],fallback:'Необходима macOS Sonoma 14 или новее.',url:'https://support.apple.com/ru-ru/104996'},
  other:{name:'Другой браузер',mark:'⋯',where:'toolbar',label:'Меню браузера или кнопка установки около адреса',steps:['Проверьте меню браузера: ищите «Установить приложение» или «Установить сайт как приложение».','Если браузер поддерживает веб-приложения, подтвердите установку и создание ярлыка.'],fallback:'Если такой функции нет, используйте обычный интернет-ярлык ниже или откройте СИФ в поддерживаемом браузере.',url:''}
 };
 guide.innerHTML=`
 <header><strong id="sifPwaGuideTitle">Установка СИФ</strong><button type="button" aria-label="Закрыть инструкцию">×</button></header>
 <ol class="sifInstallSteps">
  <li><strong>Верните верхнюю панель браузера.</strong>
    <p>Если вкладок не видно, нажмите <kbd>Esc</kbd> или <kbd>F11</kbd> (на некоторых ноутбуках <kbd>Fn</kbd>+<kbd>F11</kbd>).</p>
    <button id="sifPwaExitFull" type="button">Показать панель браузера</button>
    <p id="sifPwaExitFullStatus" class="sifInstallMuted" role="status" hidden></p>
    <p class="sifInstallMuted">Адресная строка — длинное поле сверху, где указан адрес сайта. <kbd>Ctrl</kbd>+<kbd>L</kbd> выделяет его (на Mac <kbd>⌘</kbd>+<kbd>L</kbd>).</p>
  </li>
  <li><strong>Установите СИФ как приложение.</strong>
    <button id="sifPwaNativeInstall" type="button" hidden>Установить приложение</button>
    <span class="sifBrowserLabel" id="sifPwaBrowserLabel">Ваш браузер</span>
    <details id="sifPwaBrowserChoice"><summary aria-labelledby="sifPwaBrowserLabel sifPwaBrowserSelection"><span id="sifPwaBrowserSelection"></span></summary><div class="sifBrowserOptions" role="group" aria-labelledby="sifPwaBrowserLabel"></div></details>
    <figure id="sifBrowserDiagram" aria-label="Условная схема верхней панели браузера">
      <div class="sifBrowserTabs" aria-hidden="true"><span>СИФ | Терминал</span><span class="sifBrowserPlus">＋</span><span class="sifBrowserWindow">— □ ×</span></div>
      <div class="sifBrowserBar" aria-hidden="true"><span class="sifBrowserNav">← ⟳</span><div class="sifBrowserAddress"><span class="sifBrowserUrl">sharkich112.github.io/SIF-archive/complex-27/</span><span class="sifBrowserAction" id="sifDiagramAddress">⋯</span></div><span class="sifBrowserAction" id="sifDiagramToolbar">⋯</span></div>
      <div class="sifBrowserCallouts" aria-hidden="true"><span>↑ Адресная строка</span><span id="sifDiagramCallout">↑ Нажмите здесь</span></div>
      <figcaption id="sifDiagramLabel"></figcaption>
    </figure>
    <div id="sifPwaManualInstall"></div>
  </li>
  <li><strong>Запускайте приложение с его ярлыка.</strong><p>Обычная ссылка не гарантирует отдельное окно. Если вы уже сделали старый интернет-ярлык, замените его ярлыком приложения.</p></li>
 </ol>
 <details id="sifPwaLegacy"><summary>Обычный интернет-ярлык (вкладка браузера)</summary><p>Этот вариант открывает сайт в браузере по умолчанию, без гарантии отдельного окна. Перетащите ссылку на рабочий стол.</p><a id="sifPwaShortcut" href="./?launch=desktop" draggable="true" title="Перетащите на рабочий стол"><img src="pwa-icons/icon-192.png" alt="" draggable="false">Ярлык СИФ</a><p>Чтобы сменить значок обычного ярлыка, скачайте файл:</p><a id="sifPwaIcon" href="./pwa-icons/SIF.ico" download="СИФ.ico">Скачать иконку</a></details>
 <div id="sifPwaGuideStatus" role="status" hidden></div>`;
 const browserChoice=guide.querySelector('#sifPwaBrowserChoice');
 const browserSummary=browserChoice.querySelector('summary'), browserSelection=browserChoice.querySelector('#sifPwaBrowserSelection'), browserOptions=browserChoice.querySelector('.sifBrowserOptions');
 let selectedBrowser=detectedBrowser;
 const browserButtons=Object.entries(browserHelp).map(([key,item])=>{
  const button=document.createElement('button');button.type='button';button.textContent=item.name;
  button.addEventListener('click',()=>{selectedBrowser=key;browserChoice.open=false;browserSummary.focus();renderBrowserHelp()});
  browserOptions.append(button);return [key,button];
 });
 guide.addEventListener('click',event=>{if(!browserChoice.contains(event.target))browserChoice.open=false});
 browserChoice.addEventListener('focusout',event=>{if(event.relatedTarget&&!browserChoice.contains(event.relatedTarget))browserChoice.open=false});
 browserChoice.addEventListener('keydown',event=>{if(event.key==='Escape'&&browserChoice.open){event.preventDefault();event.stopPropagation();browserChoice.open=false;browserSummary.focus()}});
 function renderBrowserHelp(){
  const item=browserHelp[selectedBrowser]||browserHelp.other;
  browserSelection.textContent=item.name;
  browserButtons.forEach(([key,button])=>button.setAttribute('aria-pressed',String(key===selectedBrowser)));
  const address=guide.querySelector('#sifDiagramAddress'),toolbar=guide.querySelector('#sifDiagramToolbar'),diagram=guide.querySelector('#sifBrowserDiagram');
  diagram.dataset.where=item.where;
  address.classList.toggle('highlight',item.where==='address');toolbar.classList.toggle('highlight',item.where==='toolbar');
  address.textContent=item.where==='address'?item.mark:'⋯';toolbar.textContent=item.where==='toolbar'?item.mark:'☰';
  guide.querySelector('#sifDiagramLabel').textContent=item.label+' (примерное расположение и значок).';
  const manual=guide.querySelector('#sifPwaManualInstall');manual.replaceChildren();
  item.steps.forEach((step,i)=>{const p=document.createElement('p');p.className='sifInstallRoute';const number=document.createElement('b');number.textContent=(i+1)+'. ';p.append(number,step);manual.append(p)});
  const hint=document.createElement('p');hint.className='sifInstallMuted';hint.textContent=item.fallback;manual.append(hint);
  if(item.url){const help=document.createElement('a');help.className='sifOfficialHelp';help.textContent='Официальная инструкция ↗';help.href=item.url;help.target='_blank';help.rel='noopener noreferrer';manual.append(help)}
 }
 renderBrowserHelp();
 guide.querySelector('#sifPwaExitFull').addEventListener('click',async()=>{
  const tip=guide.querySelector('#sifPwaExitFullStatus');tip.hidden=false;
  if(document.fullscreenElement){try{await document.exitFullscreen();tip.textContent='Панель браузера должна появиться сверху. Если не появилась, нажмите F11.'}catch{tip.textContent='Нажмите Esc или F11, чтобы показать панель браузера.'}}
  else{tip.textContent='Если верхней панели всё ещё нет, нажмите F11 (на Mac — Ctrl+⌘+F).'}
 });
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
 function setGuide(open){guide.hidden=!open;if(!open)browserChoice.open=false;installButton.setAttribute('aria-expanded',String(open))}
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
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!guide.hidden&&!document.fullscreenElement&&!matchMedia('(display-mode: fullscreen)').matches)setGuide(false)});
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
 // Touch users can enter fullscreen before turning the terminal on.
 if(!standaloneAtLaunch && matchMedia('(pointer:coarse), (hover:none) and (any-pointer:coarse)').matches){
  const button=document.createElement('button'), hint=document.createElement('div');
  button.type='button';button.id='sifMobileFull';button.dataset.pwaUi='true';
  button.innerHTML='<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6"/></svg><span>На весь экран</span>';
  button.setAttribute('aria-label','На весь экран');
  hint.id='sifMobileHelp';hint.hidden=true;hint.setAttribute('role','status');
  hint.textContent='Браузер не включил полный экран. Попробуйте «Установить приложение» в меню браузера и запустите СИФ с иконки.';
  const css=document.createElement('style');
  css.textContent=`
   #sifMobileFull,#sifMobileHelp{position:fixed;right:max(9px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));z-index:140;background:#07161ee8;color:#b3d6da;border:1px solid #45606b;border-radius:4px;padding:8px 11px;font:12px/1.35 monospace;letter-spacing:0;text-transform:none;box-shadow:none;clip-path:none;transform:none;touch-action:manipulation}
   #sifMobileFull{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px}
   #sifMobileFull[hidden],#sifMobileHelp[hidden]{display:none!important}
   #sifMobileHelp{top:calc(max(8px,env(safe-area-inset-top)) + 48px);width:min(300px,85vw);pointer-events:none}
   html.sif-powered #sifMobileFull span,html:has(#sifWallView:not([hidden])) #sifMobileFull span{display:none}
   #sifWallView:not([data-rear=side]) .wall-tools{bottom:calc(max(8px,env(safe-area-inset-bottom)) + var(--sif-bottom-gap,0px))}
   @media(display-mode:fullscreen){#sifMobileFull,#sifMobileHelp{display:none!important}}
  `;
  document.head.append(css);document.body.append(button,hint);
  let timer;
  function fit(){
   const v=window.visualViewport;
   const gap=v && v.scale===1 ? Math.max(0,innerHeight-v.height-v.offsetTop) : 0;
   root.style.setProperty('--sif-bottom-gap',gap+'px');
   button.hidden=!!(document.fullscreenElement||document.webkitFullscreenElement);
   if(button.hidden)hint.hidden=true;
  }
  function explain(){hint.hidden=false;clearTimeout(timer);timer=setTimeout(()=>hint.hidden=true,6500)}
  button.addEventListener('click',async e=>{
   e.stopPropagation();
   try{
    if(root.requestFullscreen && document.fullscreenEnabled!==false)await root.requestFullscreen({navigationUI:'hide'});
    else if(root.webkitRequestFullscreen)root.webkitRequestFullscreen();
    else return explain();
    fit();
   }catch{explain()}
  });
  document.addEventListener('fullscreenchange',fit);
  document.addEventListener('webkitfullscreenchange',fit);
  document.addEventListener('webkitfullscreenerror',explain);
  window.visualViewport?.addEventListener('resize',fit);
  window.addEventListener('resize',fit);
  fit();
 }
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
