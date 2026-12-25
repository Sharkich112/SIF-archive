/* СИФ · 27. Self-contained score and sound design. Only the music and PA are streamed. */
(() => {
  'use strict';
  let ctx, master, noise, room, music, radio, musicBus, radioBus, radioPan;
  let active=false, paused=false, volume=.8, radioPending=false, generation=0;
  let state={}, listeners=[], score=.44, duckUntil=0, nextBreath=0, lastMix=-1;
  let roomFilter, machinery, doorMotor, darkness, whine, low, high, maskMix, wind;
  const clamp=x=>Math.min(1,Math.max(0,+x||0));
  const file=name=>window.assetURL?.(name)||name;
  const now=()=>ctx?.currentTime||0;
  const ease=(param,x,t=.07)=>param.setTargetAtTime(x,now(),t);
  const gain=(x,to)=>{const a=ctx.createGain(); a.gain.value=x; a.connect(to);return a};
  function filter(type,f,q,to) {
    const a=ctx.createBiquadFilter();a.type=type;a.frequency.value=f;a.Q.value=q;a.connect(to);return a;
  }
  // Two streaming players, one shared score bus. Only overlap during a handoff.
  const sections=[
    // entry, crossfade trigger, reprise (all in seconds of the eight-minute edit)
    [0,25.9,9.619], [28.442,148.3,84.913],
    [150.795,298.9,226.089], [301.383,459,419.031]
  ];
  let decks=null,slot=0,phase=0,target=0,cross=null;
  function setupScore(){
    const next=new Audio();
    next.preload='auto';next.src=music.src;
    decks=[music,next].map((audio,i)=>{
      let level=null;
      if(musicBus){
        level=gain(i?0:1,musicBus);
        ctx.createMediaElementSource(audio).connect(level);
      }
      audio.volume=i&&!level?0:1;
      return {audio,level};
    });
    next.currentTime=sections[1][0];
  }
  function section(n){
    if(!decks||n<=target||n>3)return;
    target=n;
    // Finish an in-progress reprise within 100 ms of the folder request.
    if(cross&&cross.to===phase){
      cross.finishFrom=cross.ratio;
      cross.finishAt=decks[1-slot].audio.currentTime;
    }
    advanceScore();
  }
  function advanceScore(){
    if(!decks||paused||!active)return;
    const a=decks[slot],b=decks[1-slot];
    if(!cross){
      if(target===phase&&a.audio.currentTime<sections[phase][1])return;
      const start=sections[target][target===phase?2:0];
      if(Math.abs(b.audio.currentTime-start)>.03)b.audio.currentTime=start;
      const change=cross={start,to:target,ratio:0};
      b.audio.play().catch(()=>{
        if(cross!==change||paused)return;
        // A browser may only allow playback on the first, user-activated element.
        a.audio.currentTime=start;phase=change.to;cross=null;
        a.audio.play().catch(()=>{});
      });
      return;
    }
    if(b.audio.seeking||b.audio.readyState<2)return;
    const p=clamp(Math.max((b.audio.currentTime-cross.start)/2.35,
      cross.finishAt===undefined?0:cross.finishFrom+(b.audio.currentTime-cross.finishAt)*10));
    if(p===cross.ratio)return;
    cross.ratio=p;
    const down=Math.cos(p*Math.PI/2),up=Math.sin(p*Math.PI/2);
    if(a.level){
      ease(a.level.gain,down,.035);ease(b.level.gain,up,.035);
    }else{
      a.audio.volume=down*deckVolume;b.audio.volume=up*deckVolume;
    }
    if(p<1)return;
    a.audio.pause();slot=1-slot;phase=cross.to;cross=null;
    a.audio.currentTime=phase<3?sections[phase+1][0]:sections[3][2];
  }
  let deckVolume=0;
  function playScore(){
    if(!decks){if(!music.ended)music.play().catch(()=>{});return}
    decks[slot].audio.play().catch(()=>{});
    if(cross)decks[1-slot].audio.play().catch(()=>{});
  }
  let fadeAt=null;
  function init(rush) {
    music=new Audio();radio=new Audio();
    music.preload='auto';radio.preload='auto';
    music.loop=!rush;
    music.src=file(rush?'Rush-Hour.m4a':'stormbound.mp3');radio.src=file('corner43.mp3');
    const AC=window.AudioContext||window.webkitAudioContext;
    if (!AC) return;
    try {ctx=new AC({latencyHint:'interactive'})} catch {return}
    const limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-10;limiter.knee.value=9;limiter.ratio.value=8;
    limiter.attack.value=.003;limiter.release.value=.17;limiter.connect(ctx.destination);
    master=gain(volume,limiter);
    // Media elements avoid decoding the entire seven-minute track up front.
    if(location.protocol!=='file:'||music.src.startsWith('data:')) {
      for(const player of [music,radio]) {
        try {
          let output=master;
          if(player===radio&&ctx.createStereoPanner){
            radioPan=ctx.createStereoPanner();radioPan.pan.value=.55;
            radioPan.connect(master);output=radioPan;
          }
          const g=gain(0,output);if(player!==music||!rush)ctx.createMediaElementSource(player).connect(g);
          if(player===music)musicBus=g;else radioBus=g;
        }catch{}
      }
    }
    const length=3*ctx.sampleRate;
    noise=ctx.createBuffer(1,length,ctx.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<length;i++) samples[i]=(Math.random()*2-1);
  }
  function tone(f,type,to) {
    const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.connect(to);return o;
  }
  function hiss(to,loop) {
    const s=ctx.createBufferSource();s.buffer=noise;s.loop=loop;s.connect(to);return s;
  }
  function bed(node) {node.start();listeners.push(node);return node}
  const fusionBuffers=[];
  let fusionBus=null;
  function preloadFusion(){
    ['impact73.mp3','surge73.mp3'].forEach((name,i)=>{
      fetch(file(name)).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b))
        .then(b=>fusionBuffers[i]=b).catch(()=>console.warn('Z-336 audio unavailable:',name));
    });
  }
  function cutFusion(){
    if(!fusionBus)return;
    const {bus,sources}=fusionBus,t=now();
    fusionBus=null;
    // 4 мс убирают цифровой щелчок, без слышимого хвоста.
    bus.gain.setValueAtTime(1,t);
    bus.gain.linearRampToValueAtTime(0,t+.004);
    sources.forEach(s=>s.stop(t+.005));
    mix(true);
  }
  function fusion(seconds){
    if(!ctx||!active||paused||seconds<=0)return;
    cutFusion();
    const t=now(),bus=gain(1,master),sources=[];
    fusionBus={bus,sources};
    fusionBuffers.forEach((buffer,i)=>{
      const s=ctx.createBufferSource();
      s.buffer=buffer;
      const level=gain(i ? .66 : 1.28,bus);
      if(i){
        s.playbackRate.value=buffer.duration/seconds;
        level.gain.setValueAtTime(.66,t);
        level.gain.linearRampToValueAtTime(1.48,t+seconds);
      }
      s.connect(level);sources.push(s);s.start(t);
    });
    mix(true);
  }
  function setup() {
    room=gain(0,master);ease(room.gain,1,.28);
    roomFilter=filter('lowpass',17500,.6,room);
    machinery=gain(1,roomFilter);doorMotor=gain(0,roomFilter);
    darkness=gain(0,roomFilter);whine=gain(0,room);maskMix=gain(0,room);
    bed(tone(49.8,'sine',gain(.026,machinery)));
    bed(tone(100.1,'sine',gain(.009,machinery)));
    bed(tone(201.25,'triangle',gain(.004,machinery)));
    bed(hiss(filter('bandpass',540,.73,gain(.026,machinery)),true));
    bed(tone(82,'triangle',gain(.03,doorMotor)));
    bed(hiss(filter('bandpass',190,.95,gain(.12,doorMotor)),true));
    low=bed(tone(47,'sine',gain(.18,darkness)));
    high=bed(tone(98,'triangle',gain(.13,darkness)));
    wind=filter('lowpass',270,.9,gain(.63,darkness));
    bed(hiss(wind,true));
    bed(tone(2380,'sine',gain(.031,whine)));
    bed(tone(2384,'sine',gain(.01,whine)));
    bed(hiss(filter('bandpass',3500,2,gain(.055,whine)),true));
  }
  function envelope(to,t,d,v,attack) {
    const g=gain(0,to);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(v,t+Math.min(d*.75,attack));
    g.gain.exponentialRampToValueAtTime(.00005,t+d);
    return g;
  }
  function ping(f,end,d,v,type='sine',delay=0,attack=.005,to=roomFilter) {
    const t=now()+delay, o=tone(f,type,envelope(to,t,d,v,attack));
    o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);
    o.start(t);o.stop(t+d+.01);
  }
  function burst(f,end,d,v,delay=0,attack=.005,q=.7,to=roomFilter,pan=0) {
    const t=now()+delay;
    let out=to;
    if(pan&&ctx.createStereoPanner){
      out=ctx.createStereoPanner();out.connect(to);
      out.pan.setValueAtTime(-pan,t);out.pan.linearRampToValueAtTime(pan,t+Math.min(d,.84));
    }
    const g=envelope(out,t,d,v,attack);
    const b=filter('bandpass',f,q,g);b.frequency.setValueAtTime(f,t);
    b.frequency.exponentialRampToValueAtTime(end,t+d);
    const s=hiss(b,true);s.start(t,Math.random()*2);s.stop(t+d+.01);
  }
  function breathe(danger) {
    const rate=1-.32*danger;
    burst(860,1510,1.66*rate,.2,0,.54*rate,.94,maskMix);
    burst(210,330,1.4*rate,.11,0,.5*rate,1,maskMix);
    burst(1240,270,2.1*rate,.19,1.39*rate,.39*rate,.68,maskMix);
    burst(350,125,2.15*rate,.23,1.39*rate,.46*rate,1.6,maskMix);
    nextBreath=now()+(3.8+Math.random()*.32)*rate;
  }
  function mix(force=false) {
    if(!music)return;
    const t=now();
    if(ctx&&!force&&t-lastMix<.045)return;
    lastMix=t;
    const ring=clamp(state.ring), hum=clamp(state.hum), soft=state.reduced ? .65:1;
    const a=(fadeAt===null?score:score*clamp(1-(performance.now()-fadeAt)/4200)**2)*(radioPending ? .21 : fusionBus ? .46 : t<duckUntil ? .4 : 1)*(1-hum*.4)*(1-ring*.75);
    if(musicBus) ease(musicBus.gain,a,.1);
    else if(decks){deckVolume=clamp(a*volume);if(!cross)decks[slot].audio.volume=deckVolume}
    else music.volume=clamp(a*volume);
    if(radioPan)ease(radioPan.pan,state.radioPan??.55,.14);
    if(radioBus)ease(radioBus.gain,.82,.04);else radio.volume=.82*volume;
    if(!ctx||!room)return;
    ease(roomFilter.frequency,state.mask?3000-ring*1900:17500-ring*16200,.18);
    ease(machinery.gain,state.power===false?0:1);
    ease(doorMotor.gain,state.door?1:0);
    ease(darkness.gain,Math.pow(hum,.72)*soft,.16);
    ease(low.frequency,44+hum*19,.18);ease(high.frequency,90+hum*42,.18);
    ease(wind.frequency,245+hum*425,.18);
    ease(whine.gain,Math.sqrt(ring)*soft,.13);
    ease(maskMix.gain,state.mask?1:0,.3);
    if(state.mask&&t>=nextBreath&&score>0)breathe(clamp(state.danger));
  }
  function stopSpeech(){
    if(radio){radio.onended=radio.onerror=null;radio.pause();radio.currentTime=0}
    radioPending=false;
  }
  function announce() {
    stopSpeech();
    const id=generation;
    radioPending=true;mix(true);
    function finish(){
      if(id!==generation||!radioPending)return;
      radioPending=false;
      if(ctx&&room)burst(2310,1050,.24,.14);
      mix(true);
    }
    radio.onended=radio.onerror=finish;
    radio.play().catch(()=>{if(!paused)finish()});
  }
  function play(name) {
    if(!active||paused)return;
    if(name==='radio')announce();
    if(['blast','death','win'].includes(name)){score=0;stopSpeech();mix(true)}
    if(!ctx||!room)return;
    const safe=state.reduced ? .64:1;
    switch(name) {
      case 'click':
        burst(3100,1600,.065,.115);ping(900,480,.045,.045,'triangle');break;
      case 'deny':
        ping(210,140,.18,.115,'triangle');ping(180,110,.22,.11,'triangle',.13);break;
      case 'confirm':
        ping(690,690,.095,.07);ping(930,930,.175,.057,'sine',.055);break;
      case 'folder':
        ping(415,415,.24,.1);ping(622,622,.26,.085,'sine',.075);
        ping(830,830,.28,.07,'sine',.15);break;
      case 'done':
        [415,622,830,1046].forEach((f,i)=>ping(f,f,.78,.08,'sine',i*.108));break;
      case 'door': case 'open': {
        const shut=name==='door';
        burst(430,shut?95:940,.69,.43,0,.12);
        ping(shut?190:64,shut?48:231,.53,.105,'triangle');
        const end=shut ? .29 : .38;
        burst(1100,110,.5,.5,end);ping(113,44,.64,.26,'sine',end);
        ping(472,439,.58,.055,'sine',end+.01);burst(2200,910,.18,.17,end+.08);
        break;
      }
      case 'blackout':
        burst(3000,350,.21,.36);ping(190,29,.78,.23,'triangle');
        for(let i=0;i<4;i++)burst(6700,1600,.06,.12,i*.058);break;
      case 'reset':
        burst(1650,220,.19,.38);ping(52,147,.95,.15,'triangle',.08,.23);
        ping(540,570,.19,.057,'sine',.41);break;
      case 'explosion': case 'blast': {
        const final=name==='blast';
        if(final){room.gain.cancelScheduledValues(now());room.gain.setValueAtTime(1,now())}
        duckUntil=now()+2.1;
        ping(100,31,3.8,.41*safe,'sine',.02,.054);
        burst(1250,87,1.7,(final ? .8 : .45)*safe,.02,.034);
        burst(317,68,4.1,1.3*safe,.11,.21);
        burst(170,64,3.2,.88*safe,.49,.35);
        for(let i=0;i<12;i++)
          burst(680+Math.random()*1400,320,.31,.16*safe,.36+Math.random()*1.45,.006,1.6);
        if(final)ease(room.gain,0,1.62);break;
      }
      case 'radio':break; // Шум и щелчок уже в записи и звучат из того же угла.
      case 'mask':
        burst(2100,390,.47,.23,0,.09);burst(620,130,.4,.32,.34);
        ping(144,57,.22,.13,'triangle',.5);nextBreath=now()+.52;break;
      case 'yin':
        duckUntil=now()+1.43;
        ping(90,31,1.37,.38*safe,'triangle',0,.17);
        burst(488,64,1.56,1.12*safe,0,.3,1,roomFilter,-.94);
        burst(1347,185,1.23,.37*safe,.08,.23);break;
      case 'yang':
        duckUntil=now()+1.1;
        burst(550,3600,.67,.55*safe,0,.31,.86,roomFilter,.9);
        burst(3700,230,1.06,.48*safe,.25,.12,.8,roomFilter,.9);
        ping(770,74,.68,.13*safe,'sine',.15,.18);break;
      case 'alarm':
        ping(455,477,.37,.09,'triangle');ping(455,477,.4,.085,'triangle',.39);break;
      case 'death':
        ping(136,29,1.8,.28*safe,'triangle');burst(715,50,2.1,.71*safe,.04,.05);
        ease(room.gain,0,.8);break;
      case 'win':
        [207.65,311.13,415.3,493.88].forEach((f,i)=>ping(f,f,3.2,.12,'sine',i*.26,.08,master));
        ease(room.gain,0,.84);break;
    }
  }
  function stop() {
    cutFusion();
    active=false;paused=false;generation++;
    if(decks){
      for(const d of decks)d.audio.pause();
      cross=null;slot=phase=target=0;
      if(decks[0].level){ease(decks[0].level.gain,1);ease(decks[1].level.gain,0)}
    }
    if(music){music.pause();music.currentTime=0}
    stopSpeech();
    if(room){
      const retiring=room;
      ease(retiring.gain,0,.045);
      listeners.forEach(s=>s.stop(now()+.25));listeners=[];
      setTimeout(()=>retiring.disconnect(),300);room=null;
    }
  }
  function start(rush=false) {
    if(active)stop();
    if(!music){init(rush);if(rush)setupScore()}
    if(ctx&&rush&& !fusionBuffers[1])preloadFusion();
    active=true;paused=false;generation++;
    state={power:true};score=.44;duckUntil=0;nextBreath=0;
    if(ctx){ctx.resume().catch(()=>{});setup()}
    mix(true);music.currentTime=0;music.play().catch(()=>{});
  }
  function pause(flag) {
    if(!active||paused===!!flag)return;
    paused=!!flag;
    if(paused){
      if(decks)decks.forEach(d=>d.audio.pause());else music.pause();radio.pause();ctx?.suspend().catch(()=>{});
    }else{
      ctx?.resume().catch(()=>{});playScore();
      if(radioPending)radio.play().catch(()=>{if(!paused)radio.onerror?.()});
    }
  }
  function setVolume(value) {
    volume=clamp(value);
    if(master)ease(master.gain,volume,.025);
    mix(true);
  }
  function update(s) {
    if(!active||paused)return;
    Object.assign(state,s);mix();
  }
  function fadeScore(){fadeAt=performance.now()}
  function finale(blast){
    stop();
    if(!ctx)return;
    master.disconnect();
    const limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-12;limiter.ratio.value=10;limiter.attack.value=.002;
    limiter.connect(ctx.destination);
    const out=gain(volume,limiter);
    if(blast){
      const t=now();
      // Дальний гул переходит в рёв, затем удар и короткий треск пламени.
      for(const [f,end,v] of [[34,76,.32],[53,106,.13]]){
        const o=tone(f,'sine',envelope(out,t,3.55,v,2.95));
        o.frequency.exponentialRampToValueAtTime(end,t+3);o.start();o.stop(t+3.55)
      }
      burst(86,1250,4.1,1.2,0,3,.68,out);
      burst(320,2700,3.2,.65,.88,2.12,.8,out);
      ping(162,28,.76,1.35,'triangle',3,.004,out);
      burst(3800,86,.88,2.5,3,.006,.56,out);
      burst(110,48,.85,3.2,3,.012,.88,out);
    }else{
      for(const [f,v] of [[50,.022],[100.3,.008],[151,.003]])tone(f,'sine',gain(v,out)).start();
      hiss(filter('bandpass',1350,.56,gain(.012,out)),true).start()
    }
    return ()=>{limiter.disconnect();out.disconnect()}
  }
  window.sfx={section,advanceScore,fusion,cutFusion,fadeScore,finale,start,stop,pause,play,setVolume,update};
})();
