/* СИФ · 27 — upper fluorescent lighting. Bake the fixed surfaces only once.
   The original photographed plates and interactive screens keep their geometry. */
(()=>{
'use strict';
const html=document.documentElement;
const lit=()=>html.hasAttribute('data-day117');
const style=document.createElement('style');style.textContent=`
#officeScene .day117,#left07 .stone07 .day117{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none}
html[data-day117] #officeScene .day117,html[data-day117] #left07 .stone07 .day117{display:block}
html[data-day117].photo-ready #officeScene{filter:none!important;transition:none!important}
html[data-day117] #coffee27 canvas:nth-child(-n+2){visibility:hidden}
html[data-day117] #coffee27 .vapour{opacity:.8!important;filter:none!important}
html[data-day117].sif-desk-lamp-on #sifWarmFront{opacity:.15!important}
html[data-day117] #left07 .stone07:before,html[data-day117] #left07 .stone07:after,html[data-day117] #left07 .cast19:before,html[data-day117] #left07 .cast19:after{opacity:0!important}
html[data-day117] #left07 .cab07{--surface18:1.55!important;--glass18:.83!important}
html[data-day117] #left07 .cab07:before{opacity:.68!important}
/* Same guard, glass and grille as during a trip, now under neutral ceiling light. */
html[data-day117] #left07 .fixture17 img{filter:brightness(1.25) saturate(.72) drop-shadow(0 1.1cqw 1.2cqw #0008)}
html[data-day117] #left07 .fixture17:after{opacity:.9;filter:contrast(1.48) brightness(1.35) sepia(.34)}
html[data-day117] #left07 .fixture17 .glow18{opacity:.52}
html[data-day117] #left07 .outer07:before{opacity:.14}
html[data-day117] #left07 .cab07:after{opacity:.13}
html[data-day117] #left07 .pool17{opacity:.82;background:radial-gradient(ellipse calc(var(--case-size)*.66) calc(var(--case-size)*.35) at 42.5% calc(42% - var(--case-size)*.59),#fff6d757,transparent);filter:none;mask-image:none}
html[data-day117] #sifWallView .pinbox.pinbox{filter:none!important;container-type:inline-size}
html[data-day117] #sifWallView .pinbox.pinbox:before{display:block!important;filter:brightness(2.35) contrast(.94) saturate(.7);border-radius:4%;box-shadow:.8cqw 2cqw 3cqw #17160f6b,1cqw 1cqw 1cqw #10100ed9}
html[data-day117] #sifWallView .pinbox.pinbox output:not(.smile86):not(.yang27){opacity:1;color:#b1ffe1;text-shadow:0 0 .23em #38feac90!important;font:bold 13cqw/1 monospace;letter-spacing:.13em;padding-top:5%;font-variant-numeric:tabular-nums}
html[data-day117] #sifWallView .pinbox:not(.large) button:hover{background:#ffffff14}
html[data-day117] #left07 .bank07{background-color:white;filter:brightness(1.3)}

html[data-day117] .padTable33{filter:brightness(1.6) saturate(.7)}
html[data-day117] #inspect .print{filter:brightness(1.47) saturate(.54)}
html[data-day117] .cam01-stage .dayCam117{display:block!important;opacity:1!important;position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.dayCam117{display:none!important}
`;document.head.append(style);
const layers={},feeds=[];
function surface(w,h){
 const result=document.createElement('canvas');result.width=w;result.height=h;return result
}
function load(src){
 return new Promise((ok,no)=>{const img=new Image();img.onload=()=>ok(img);img.onerror=no;img.src=src})
}
function glow(c,x,y,rx,ry,col){
 c.save();c.translate(x,y);c.scale(rx,ry);
 const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
// Use the very same photograph as the inspection dialog. Both room
// textures are registered to the 1672 by 941 original rear wall.
function photo118(c,source,warm){
  c.save();
  c.beginPath();c.moveTo(921,455);c.lineTo(1047,448);c.lineTo(1060,605);c.lineTo(935,615);c.closePath();c.clip();
  c.filter=warm?'brightness(1.47) saturate(.54)':'brightness(2.9) saturate(.15) sepia(.24)';
  c.drawImage(warm||source,900,430,200,215,900,430,200,215);
  c.restore()
}
// The stairwell has its own emergency circuit. Reuse CAM 02's actual
// diffuser and reflected light so neither shifts when mains power drops.
function stairLight(frame,dark){
 const c=frame.getContext('2d');
 c.save();c.scale(frame.width/1280,frame.height/720);
 c.globalCompositeOperation='screen';c.globalAlpha=.48;
 c.drawImage(dark,0,0,1280,720);
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 c.strokeStyle='#383736';c.lineWidth=2.7;
 c.shadowColor='#161c1dda';c.shadowOffsetX=1;c.shadowBlur=2;
 c.beginPath();c.moveTo(1144,171);c.lineTo(1126,266);c.stroke();
 c.beginPath();
 c.moveTo(1103,283);c.lineTo(1106,265);c.quadraticCurveTo(1110,258,1122,263);
 c.lineTo(1126,259);c.lineTo(1131,261);c.quadraticCurveTo(1139,264,1136,281);
 c.lineTo(1132,297);c.quadraticCurveTo(1118,300,1103,283);c.closePath();
 c.fillStyle='#414648';c.fill();c.clip();c.shadowColor='transparent';
 c.globalCompositeOperation='screen';c.drawImage(dark,0,0,1280,720);
 c.restore()
}
// External camera artwork uses each camera's existing crop. A missing atlas
// falls back to the project's infrared negative with an overhead light curve.
async function cameras117(){
 const cfg=window.day117Feeds;
 if(cfg?.src){
   try{
     const atlas=await load(cfg.src),w=atlas.naturalWidth/cfg.cols,h=atlas.naturalHeight/cfg.rows;
     const stair=await load('cameras/cam02-dark.webp').catch(()=>null);
     for(let k=0;k<Math.min(6,cfg.cols*cfg.rows);k++){
       const frame=surface(Math.floor(w),Math.floor(h));
       frame.getContext('2d').drawImage(atlas,k%cfg.cols*w+2,Math.floor(k/cfg.cols)*h+2,w-4,h-4,0,0,frame.width,frame.height);
       if(k===1&&stair)stairLight(frame,stair);
       feeds[k]=frame
     }
   }catch{}
 }
 for(let k=0;k<6;k++){
   if(feeds[k])continue;
   if(cfg?.[k])try{feeds[k]=await load(cfg[k]);continue}catch{}
   try{
     const cam=k===5?'cam01-ir-off':k===0?'cam01-ir-on':'cam0'+(k+1)+'-night';
     const base=await load('cameras/'+cam+'.webp'),c=surface(800,450).getContext('2d');
     c.filter='grayscale(1) brightness(1.59) contrast(1.07)';c.drawImage(base,0,0,800,450);c.filter='none';
     c.fillStyle='#cef7f910';c.fillRect(0,0,800,450);
     glow(c,405,0,520,300,'#e1fff93b');glow(c,387,385,132,90,'#e3fffc31');
     feeds[k]=c.canvas
   }catch{}
 }
}
// Infrared shares the daylight geometry. Expose bright ceiling fixtures to
// sensor bloom once per channel instead of loading the night-only footage.
const ir117=[];
function camera(num,infrared){
 const src=feeds[num];
 if(!src||!infrared)return src;
 if(ir117[num])return ir117[num];
 const w=src.width,h=src.height,out=surface(w,h);
 const c=out.getContext('2d',{willReadFrequently:true});
 c.drawImage(src,0,0);
 const frame=c.getImageData(0,0,w,h),v=frame.data;
 for(let i=0;i<v.length;i+=4){
   const y=.27*v[i]+.61*v[i+1]+.12*v[i+2];
   const gain=Math.min(255,y*1.16+42);
   const roll=Math.max(0,y-185)*1.53;
   v[i]=gain*.63+roll;v[i+1]=gain;v[i+2]=gain*.65+roll;
 }
 c.putImageData(frame,0,0);
 const low=surface(Math.ceil(w/8),Math.ceil(h/8)),g=low.getContext('2d');
 g.imageSmoothingQuality='high';g.filter='contrast(310%) brightness(70%)';
 g.drawImage(out,0,0,low.width,low.height);
 c.globalCompositeOperation='screen';c.globalAlpha=.16;c.drawImage(low,0,0,w,h);
 return ir117[num]=out
}
function linkCam(parent,num,isTile=false){
 const frame=surface(760,428);frame.className='dayCam117';frame.setAttribute('aria-hidden','true');
 if(isTile){
   const original=parent.querySelector('img,canvas');original.after(frame);parent.classList.add('dayTile117')
 }else parent.prepend(frame);
 const render=()=>{
   const ir=parent.dataset.night==='true';
   const picture=camera(num===0&&parent.dataset.lamp==='false'?5:num,ir)||camera(num,ir);
   if(picture)frame.getContext('2d').drawImage(picture,0,0,760,428);
 };
 render();if(!feeds[num])ready.then(render);
 if(!isTile)new MutationObserver(render).observe(parent,{attributes:true,attributeFilter:['data-lamp','data-night']});
}
style.textContent+=`
html[data-day117] #sifUtilityBody .cam01-stage>canvas:not(.dayCam117),html[data-day117] #sifUtilityBody .cam01-stage>img,html[data-day117] #sifUtilityBody .dayTile117>:is(canvas,img):not(.dayCam117){display:none!important}
html[data-day117] #sifUtilityBody .dayTile117>.dayCam117{display:block!important}
html[data-day117] #z336Door .dMetal{filter:brightness(.94) saturate(.86)}
`;
function read(im){
 if(im.complete)return im.naturalWidth?Promise.resolve(im):Promise.reject(Error('empty image'));
 return new Promise((ok,fail)=>{im.addEventListener('load',()=>ok(im),{once:true});im.addEventListener('error',fail,{once:true})})
}
let ready;
function init(plate,rearPlate,onChange){
 const framed=load('images/lamp-warm-rear-photoframe.webp').catch(()=>null);
 const loadLayer=async(kind,img,parent)=>{
   const [source,day]=await Promise.all([img, load('day'+kind+'118.webp').catch(()=>null)]);
   const w=kind==='front'?1670:1672,h=941;
   const layer=surface(w,h);layer.className='day117';
   const c=layer.getContext('2d');
   if(!day)c.filter='grayscale(.85) brightness(3.2)';
   c.drawImage(day||source,0,0,w,h);c.filter='none';
   if(kind==='rear'&&day)photo118(c,source,await framed);
   layers[kind]=layer;
   if(parent)document.querySelector(parent).append(layer);
   onChange();
 };
 ready=Promise.allSettled([loadLayer('front',load('images/office-sif.png'),'#officeScene'),loadLayer('wall',load('images/left14.webp'),'#left07 .stone07'),loadLayer('side',read(plate)),loadLayer('rear',read(rearPlate)),cameras117()]).then(()=>onChange());
 new MutationObserver(onChange).observe(html,{attributes:true,attributeFilter:['data-day117']});
 return ready
}
window.Day117={layers,feeds,lit,init,linkCam,camera};
})();
