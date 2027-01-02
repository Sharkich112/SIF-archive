/* Incident 1427 · Reactor failure, viewed from the player's current position. */
(()=>{
 'use strict';
 window.blast117=(screen,black,motion=true)=>{
  const rise=2000,exposure=75,animations=[];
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
  const frames=Array.from({length:67},(_,i)=>{
   const u=i/66,k=.085*u+.915*u*u;
   const x=k*(.92*Math.sin(2.28*i)+.38*Math.sin(1.37*i));
   const y=k*(1.12*Math.sin(2.56*i)+.48*Math.sin(.93*i));
   return {translate:x+'vmin '+y+'vmin',scale:String(1+.036*k)};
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
