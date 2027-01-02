/* Incident 1427 · Reactor failure, viewed from the player's current position. */
(()=>{
 'use strict';
 window.blast117=(screen,black)=>{
  const pulse=document.createElement('div'),cut=document.createElement('div');
  pulse.className='blastPulse';cut.className='blastCut';
  pulse.setAttribute('aria-hidden','true');cut.setAttribute('aria-hidden','true');
  screen.append(pulse,cut);
  // A single exposure, then a cut. Let the compositor cover a late JS frame.
  const exposure=60;
  const timer=setTimeout(black,exposure);
  if(!cut.animate)return;
  const shutter=cut.animate([{opacity:0},{opacity:1}],{
   duration:exposure,easing:'steps(1,end)',fill:'forwards'
  });
  shutter.onfinish=()=>{clearTimeout(timer);black()};
 };
})();
