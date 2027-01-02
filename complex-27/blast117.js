/* Incident 1427 · Reactor failure, viewed from the player's current position. */
(()=>{
 'use strict';
 window.blast117=(screen,black,motion=true)=>{
  const rise=3000,exposure=75,animations=[];
  let done=false;
  function finish(){
   if(done)return;
   done=true;clearTimeout(timer);
   black();
   for(const a of animations)a.cancel();
  }
  const timer=setTimeout(finish,rise+exposure);
  if(!motion||!screen.animate)return;
  // Move the existing scene, including a tablet in the modal top layer.
  // Reserve just enough overscan to hide the edges throughout the shake.
  // Accelerating lateral shoves with faster vertical jolts near the impact.
  const frames=Array.from({length:181},(_,i)=>{
   const u=i/180,t=u*3,k=(.13+.28*u+.59*u*u)*Math.min(1,t*9);
   const p=2*Math.PI*(3.25*t+.55*t*t);
   const x=k*(3.5*Math.sin(p)+1.2*Math.sin(1.63*p)+.7*Math.sin(13*t));
   const y=k*(3.25*Math.sin(1.19*p)+1.45*Math.sin(.71*p)+.65*Math.sin(2.2*p));
   return {translate:x+'vmin '+y+'vmin',scale:String(1+.111*k)};
  });
  for(const node of [document.body,...document.querySelectorAll('dialog[open]:not(#end27)')]){
   animations.push(node.animate(frames,{duration:rise,fill:'forwards'}));
  }
  const pulse=document.createElement('div'),cut=document.createElement('div');
  pulse.className='blastPulse';cut.className='blastCut';
  pulse.setAttribute('aria-hidden','true');cut.setAttribute('aria-hidden','true');
  screen.append(pulse,cut);
  for(const [el,delay] of [[pulse,rise],[cut,rise+exposure]]){
   animations.push(el.animate([{opacity:0},{opacity:1}],{
    duration:delay,easing:'steps(1,end)',fill:'both'
   }));
  }
  animations.at(-1).onfinish=finish;
 };
})();
