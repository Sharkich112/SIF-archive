/* Incident 1427 · final pressure wave. All times are relative to the impact. */
(()=>{
'use strict';
const still=new Image();
still.decoding='async';still.src='blast117.webp';
const clamp=x=>Math.max(0,Math.min(1,x));
function ramp(a,b,t){const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
const canvas=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});

// The opacity of each billow is sampled only once. During the blast the clouds
// advect independently, without a full-frame pixel read or a per-frame noise pass.
function cloudTexture(seed,lit){
 const size=160,im=canvas(size,size),c=im.getContext('2d'),img=c.createImageData(size,size);
 const lut=Float32Array.from({length:4096},()=>Math.random());
 function noise(u,v){
   const x=Math.floor(u),y=Math.floor(v),n=(x+64*y+seed)&4095;
   u-=x;v-=y;u*=u*(3-2*u);v*=v*(3-2*v);
   return (1-v)*((1-u)*lut[n]+u*lut[(n+1)&4095])+v*((1-u)*lut[(n+64)&4095]+u*lut[(n+65)&4095])
 }
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const j=4*(y*size+x),u=(x-80)/80,v=(y-80)/80,r=u*u+v*v;
   if(r>1)continue;
   let a=3*u+.63*noise(u*6,v*6),b=3*v+.7*noise(4*u+21,4*v-5),n=0;
   for(let p=.56;p>.01;p*=.53){
     n+=p*Math.abs(noise(a,b)*2-1);
     const z=a;a=1.72*z-1.11*b+19;b=1.11*z+1.72*b
   }
   const grain=Math.random()*.04;
   const d=clamp(1.05-r+(n-.55)*1.6);
   const k=clamp(.65+n*1.35-r*.37-.65+grain);
   const a0=ramp(1,.4,r)*d;
   if(lit){
     img.data[j]=255*clamp(k*2.35);
     img.data[j+1]=222*k*k+26*k;
     img.data[j+2]=185*k**4;
   }else{
     const light=(1-d)*k*126+grain*160;
     img.data[j]=17+light*1.46;
     img.data[j+1]=11+light*.76;
     img.data[j+2]=9+light*.42;
   }
   img.data[j+3]=255*a0;
 }
 c.putImageData(img,0,0);return im
}
function run(screen,motion,cutPower,black){
 const started=performance.now(),small=innerWidth<830||navigator.deviceMemory<=4;
 const W=Math.min(small?1050:1600,Math.round(innerWidth*Math.min(devicePixelRatio,1.35)));
 const H=Math.max(1,Math.round(W*innerHeight/innerWidth));
 const layer=canvas(W,H),c=layer.getContext('2d');
 layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 layer.setAttribute('aria-hidden','true');
 screen.className='quake';
 screen.append(layer);
 let struck=false,finished=false,id=0;
 const impact=()=>{
   if(struck)return;
   struck=true;
   cutPower();
   screen.className='rupture117'
 };
 const hitTimer=setTimeout(impact,3000);
 // setTimeout remains the safety net when animation frames pause in background tabs.
 const finish=()=>{
   if(finished)return;
   finished=true;cancelAnimationFrame(id);clearTimeout(hitTimer);
   impact();black()
 };
 setTimeout(finish,6240);
 if(!c)return;
 const random=(a,b)=>a+(b-a)*Math.random(),tau=2*Math.PI;
 const f=Math.max(.77*W,1.06*H),cx=W*.44,cy=H*.49;
 const tiles=[];
 const dust=Array.from({length:115},()=>({
   at:random(.3,2.93),x:W*Math.random(),z:random(1.3,6),vx:random(-.17,.17),r:random(.35,2.2),a:random(.08,.4)
 }));
 const clouds=Array.from({length:small?26:42},(_,i)=>{
   const hot=i%3===0,angle=i*2.39996;
   const dist=random(.22,.88);
   return {hot,tex:i%4,at:hot?random(.03,.44):random(.16,.76),
     x:Math.cos(angle)*dist,y:Math.sin(angle)*dist*.77,r:random(.22,.56),
     depth:random(.43,1),v:random(1.75,4.2),drift:random(-.6,.6),angle}
 });
 const puffs=canvas(Math.round(W*.4),Math.round(H*.4)),fog=puffs.getContext('2d');
 const particles=Array.from({length:small?180:365},(_,i)=>{
   // Three-dimensional initial position and velocity in metres and m/s.
   const angle=random(0,tau),speed=random(1,12),z=random(2.2,7);
   const spark=i%5!==0;
   return {spark,z,x:random(-1.3,1.3),y:random(-.8,.7),
     at:i%7?random(0,.27):random(.2,1.25),
     vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed*.72-random(.6,2.8),
     vz:random(1.7,16),drag:spark?random(1.35,3.8):random(.3,1.1),
     a:angle,spin:random(-29,29),r:spark?random(.001,.005):random(.008,.045),
     life:random(.42,1.45),col:i%3,shape:random(.23,.71)}
 });
 const warm=['#ff7227','#ffbb62','#fff4c2'];
 const stones=['#13100f','#2a1c17','#261510'];
 const drawDust=(t)=>{
   for(const p of dust){
     const u=t-p.at;if(u<0)continue;
     const y=-15+f*4.9*u*u/p.z;
     if(y>H)continue;
     c.fillStyle='#ffddb0';c.globalAlpha=p.a*clamp(t*.42);
     c.fillRect(p.x+f*u*p.vx/p.z,y,p.r,p.r+u*f*.04/p.z)
   }
   c.globalAlpha=1
 };
 function drawClouds(t){
   if(!fog)return;
   fog.setTransform(1,0,0,1,0,0);fog.clearRect(0,0,puffs.width,puffs.height);
   fog.scale(puffs.width/W,puffs.height/H);
   for(const p of clouds){
     const age=t-p.at;
     const tex=tiles[p.tex+(p.hot?4:0)];
     if(age<=0||!tex)continue;
     const travel=1-Math.exp(-p.v*age);
     const far=p.depth*(p.hot?.58:1);
     const size=f*p.r*(.28+travel*1.7+age*.44)*far;
     fog.save();
     fog.translate(cx+f*p.x*travel*far,cy+f*(p.y*travel-age*age*.093)*far);
     fog.rotate(p.angle+p.drift*age);
     fog.globalCompositeOperation=p.hot?'lighter':'source-over';
     fog.globalAlpha=p.hot?.62*ramp(0,.18,age)*ramp(.8,.19,age):ramp(0,.55,age)*ramp(2.25,1.22,age)*.84;
     fog.drawImage(tex,-size/2,-size/2,size,size);fog.restore()
   }
   c.drawImage(puffs,0,0,W,H)
 }
 function fragments(t){
   for(const p of particles){
     const a=t-p.at;
     if(a<0||a>=p.life)continue;
     // Exact integration under gravity and linear drag. Projection and apparent
     // shutter length change as a fragment approaches and passes the camera.
     const d=(1-Math.exp(-a*p.drag))/p.drag,z=p.z-p.vz*d;
     if(z<.16)continue;
     const m=f/z,x=cx+(p.x+p.vx*d)*m,y=cy+(p.y+p.vy*d+9.81*(a-d)/p.drag)*m;
     if(x< -100||x>W+100||y< -100||y>H+100)continue;
     const r=m*p.r,alpha=ramp(p.life,p.life*.65,a)*ramp(0,.024,a);
     if(p.spark){
       const lag=Math.max(0,a-.008),v=(1-Math.exp(-lag*p.drag))/p.drag,pers=f/(p.z-p.vz*v);
       const ox=cx+pers*(p.x+p.vx*v),oy=cy+pers*(p.y+p.vy*v+9.81*(lag-v)/p.drag);
       c.beginPath();c.moveTo(ox,oy);c.lineTo(x,y);
       c.globalAlpha=alpha*.18;c.strokeStyle='#ff610b';c.lineWidth=Math.min(9,1.6+r*3);c.stroke();
       c.globalAlpha=alpha;c.strokeStyle=warm[p.col];c.lineWidth=Math.max(.58,Math.min(3.2,r));c.stroke();
     }else{
       c.save();c.globalAlpha=alpha;c.translate(x,y);c.rotate(p.a+p.spin*a);
       c.scale(r,r*Math.cos(a*17+p.a));
       c.beginPath();c.moveTo(-1,-.38);c.lineTo(.18,-p.shape);c.lineTo(1,.23);c.lineTo(-.5,p.shape);c.closePath();
       c.fillStyle=stones[p.col];c.fill();
       c.strokeStyle='#f6b278';c.lineWidth=.044;c.stroke();c.restore()
     }
   }
   c.globalAlpha=1
 }
 function fill(col,opacity){
   c.fillStyle=col;c.globalAlpha=clamp(opacity);c.fillRect(0,0,W,H);c.globalAlpha=1
 }
 function frame(now){
   if(finished)return;
   const t=(now-started)*.001-3;
   c.clearRect(0,0,W,H);
   if(t<0){
     if(motion){
       if(tiles.length<8)tiles.push(cloudTexture(tiles.length*323,tiles.length>=4));
       // Different angular frequencies and an accelerating envelope keep the
       // ceiling tremor irregular while avoiding any change in focal length.
       drawDust(t+3);
       fill('#ff7d21',.19*ramp(-.52,0,t))
     }
   }else{
     impact();
     const shock=motion?Math.exp(-t*4.4):0;
     const hasImage=still.complete&&still.naturalWidth;
     if(hasImage){
       const scale=Math.max(W/still.width,H/still.height)*1.085;
       const w=still.width*scale,h=still.height*scale;
       const x=shock*W*.021*Math.sin(91*t),y=shock*H*.033*Math.cos(122*t);
       c.drawImage(still,(W-w)/2+x,(H-h)/2+y,w,h)
     }else fill('#963411',.76);
     if(motion){
       fill('#100806',.86*ramp(.36,1.25,t));
       drawClouds(t);fragments(t);
       fill('#fff2d6',.93*ramp(.22,.015,t));
       fill('#020101',ramp(.9,2.1,t));
     }else fill('#030202',1-.41*ramp(0,.35,t)*ramp(1.55,.55,t));
     if(t>2.12){fill('#000',1);return}
   }
   id=requestAnimationFrame(frame)
 }
 if(motion&&document.body.animate){
   const frames=Array.from({length:96},(_,i)=>{
     const u=i/95,p=(1+u*u*15);
     const x=p*Math.sin(i*2.13),y=p*(Math.sin(i*2.74)+.35*Math.cos(i*.72));
     return {transform:'translate3d('+x+'px,'+y+'px,0)'}
   });
   document.body.animate(frames,{duration:3000})
 }
 id=requestAnimationFrame(frame)
}
window.blast117=run;
})();
