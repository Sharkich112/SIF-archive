/* Incident 1427 · 1.0. Only the front desk is visible before the blackout. */
(()=>{
 'use strict';
 const css=document.createElement('style');
 css.textContent=`
 #officeScene .day117{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none}
 html[data-day117] #officeScene .day117{display:block}
 html[data-day117].photo-ready #officeScene{filter:none!important;transition:none!important}
 html[data-day117] #coffee27 canvas:nth-child(-n+2){visibility:hidden}
 html[data-day117] #coffee27 .vapour{opacity:.8!important;filter:none!important}
 html[data-day117].sif-desk-lamp-on #sifWarmFront{opacity:.15!important}
 html:is([data-day117],[data-intro117=black]) :is(.edge07,.sif-edge,#sifEdgeHint,#sifTurnRight){display:none!important;pointer-events:none!important}
 `;
 document.head.append(css);
 const im=new Image(); im.className='day117';im.alt='';im.draggable=false;
 im.src='dayfront119.webp';
 const ready=im.decode().then(()=>document.getElementById('officeScene').appendChild(im));
 window.dayFrontReady=ready;
 document.addEventListener('power-cut117',()=>{im.remove();im.removeAttribute('src');delete window.dayFrontReady},{once:true});
})();
