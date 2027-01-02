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
html[data-day117] #coffee27 canvas:not(.vapour){opacity:0!important}
html[data-day117] #coffee27 .vapour{opacity:.42!important}
html[data-day117].sif-desk-lamp-on #sifWarmFront{opacity:.15!important}
html[data-day117] #left07 .stone07:before,html[data-day117] #left07 .stone07:after,html[data-day117] #left07 .cast19:before,html[data-day117] #left07 .cast19:after{opacity:0!important}
html[data-day117] #left07 .cab07{--surface18:1.55!important;--glass18:.83!important}
html[data-day117] #left07 .cab07:before{opacity:.68!important}
html[data-day117] #left07 .fixture17{filter:brightness(1.7) grayscale(.65)}
html[data-day117] #left07 .bank07{background-color:white;filter:brightness(1.3)}
html[data-day117] #sifTurnFilm,html[data-day117] #fly07{filter:url(#tube117)}
html[data-day117] .padTable33{filter:brightness(1.6) saturate(.7)}
html[data-day117] #inspect .print{filter:brightness(1.7) saturate(.68)}
html[data-day117] .cam01-stage[data-night=false] .dayCam117{display:block!important;opacity:1!important;position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.dayCam117{display:none!important}
`;document.head.append(style);
const curves=Array.from({length:256},(_,i)=>((10+239*i/(i+17))/255).toFixed(4)).join(' ');
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none';
svg.setAttribute('aria-hidden','true');
svg.innerHTML='<filter id="tube117" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%"><feColorMatrix type="matrix" values=".31 .53 .16 0 0 .24 .61 .16 0 0 .24 .52 .27 0 0 0 0 0 1 0"/><feComponentTransfer>'+['R','G','B'].map(k=>'<feFunc'+k+' type="table" tableValues="'+curves+'"/>').join('')+'</feComponentTransfer><feColorMatrix type="matrix" values=".65 .21 .07 0 0 .11 .84 .08 0 0 .13 .18 .72 0 0 0 0 0 1 0"/></filter>';
document.body.append(svg);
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
function shadow(c,x,y,rx,ry){glow(c,x,y,rx,ry,'#0a1116ab')}
function tube(c,x,y,w,h,ang=0){
 c.save();c.translate(x,y);c.rotate(ang);
 c.fillStyle='#061116a6';c.fillRect(-w*.5-5,-h*.5-3,w+10,h+7);
 c.fillStyle='#96a49f';c.fillRect(-w*.5-3,-h*.5-2,w+6,h+4);
 c.fillStyle='#344543';c.fillRect(-w*.5-2,-h*.5-1,w+4,h+1);
 c.fillStyle='#efffff';c.shadowColor='#ddfff5';c.shadowBlur=15;
 for(const dy of [-.24,.24]){c.beginPath();c.roundRect(-w*.5,dy*h-h*.16,w,h*.32,h*.16);c.fill()}
 c.shadowBlur=0;glow(c,0,0,w*.95,h*4,'#e1fff950');c.restore()
}
function grade(im,kind){
 const front=kind==='front',side=kind==='side',back=kind==='rear',wall=kind==='wall';
 const w=front?1670:1254,h=front?941:705;
 const layer=surface(w,h);layer.className='day117';
 const c=layer.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0,w,h);
 const frame=c.getImageData(0,0,w,h),a=frame.data;
 let seed=147;
 const xLight=Float32Array.from({length:w},(_,k)=>Math.exp(-(((k/w-.5)/.19)**2)));
 for(let j=0,i=0;j<h;j++){
   const y=j/h;
   const bg=1/(1+Math.exp((y-.698)*20)),ceiling=1/(1+Math.exp((y-.3)*15));
   const spill=.36*Math.exp(-(((y-.82)/.12)**2));
   const rearGain=1-.19/(1+Math.exp((.586-y)*40)),sideGain=1/(1+Math.exp((.84-y)*32));
   for(let k=0;k<w;k++,i+=4){
     const x=k/w,r=a[i],g=a[i+1],b=a[i+2];
     const l=.25*r+.53*g+.22*b;
     let light=1,spot=0,base=8;
     if(front){
       light=.95+bg*(1.9-.94*(2*x-1)**2);
       base=5+ceiling*25;spot=ceiling*22;
       light*=1-xLight[k]*spill;
     }else if(back){
       light=.84+1.1*(x-.5)**2;
       light*=rearGain;
       spot=Math.max(0,1-y*1.68)*43;
     }else if(side){
       light=.83+1.13*x;
       spot=28*(1-y);
       light+=(.96-light)*sideGain
     }else if(wall){
       light=.62+2.55*(x-.46)**2;
       spot=Math.max(0,1-y)*34;
     }
     const v=l*light;
     const Y=base+(236-base)*v/(v+20)+spot;
     const chroma=Math.min(1.7,35/(l+10));
     seed=Math.imul(seed,1664525)+1013904223|0;
     const grain=(seed/2147483648)*3.1;
     const shade=1-.18*(x-.49)**2-.18*(y-.45)**2;
     const neutral=Y*shade+grain;
     a[i]=neutral*.936+(r-l)*chroma*.7;
     a[i+1]=neutral*1.025+(g-l)*chroma*.5;
     a[i+2]=neutral*1.024+(b-l)*chroma*.37
   }
 }
 c.putImageData(frame,0,0);c.save();c.scale(w/800,h/450);
 if(front){
   glow(c,430,-22,405,173,'#d7fef734');
   glow(c,570,105,166,135,'#ddfff91c');
   glow(c,212,80,150,182,'#d4f4ec1a');
   tube(c,460,6,56,11,-1.035);tube(c,431,59,24,7,-1.04);
   tube(c,297,57,25,6,1.08);tube(c,263,7,56,11,1.06);
   shadow(c,392,357,230,25);shadow(c,138,387,74,14);
   c.save();c.beginPath();c.rect(221,127,355,222);c.clip();c.drawImage(im,0,0,800,450);
   const v=c.createLinearGradient(0,126,0,350);v.addColorStop(0,'#eaffff54');v.addColorStop(.025,'#eaffff0f');v.addColorStop(.9,'#21333322');v.addColorStop(.99,'#a1bbc040');
   c.fillStyle=v;c.fillRect(221,127,355,222);c.restore();
   glow(c,392,400,240,45,'#e9fff912');
 }else if(side){
   glow(c,375,45,413,142,'#eefffc45');
   for(const [x,y,w,h] of [[172,64,234,121],[421,64,212,121],[172,197,234,124],[421,197,212,124]]){
     const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#edffff60');g.addColorStop(.04,'#8eb0b420');g.addColorStop(.68,'#11212a1c');g.addColorStop(1,'#e6ffff17');
     c.fillStyle=g;c.fillRect(x,y,w,h);
     c.fillStyle='#f9ffff82';c.fillRect(x+1,y,w-2,.7);
   }
   shadow(c,420,332,274,18);
 }else if(back){
   glow(c,402,0,486,264,'#d9fff539');glow(c,312,328,220,72,'#e1fffa18');
   shadow(c,491,302,86,17);shadow(c,624,285,88,16);
 }else{
   glow(c,387,64,492,210,'#dcefe954');
 }
 c.restore();return layer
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
function linkCam(parent,num,isTile=false){
 const frame=surface(760,428);frame.className='dayCam117';frame.setAttribute('aria-hidden','true');
 if(isTile){
   const original=parent.querySelector('img,canvas');original.after(frame);parent.classList.add('dayTile117')
 }else parent.prepend(frame);
 const render=()=>{
   const picture=feeds[num===0&&parent.dataset.lamp==='false'?5:num]||feeds[num];
   if(picture)frame.getContext('2d').drawImage(picture,0,0,760,428);
 };
 render();if(!feeds[num])ready.then(render);
 if(!num&&!isTile)new MutationObserver(render).observe(parent,{attributes:true,attributeFilter:['data-lamp']});
}
style.textContent+=`
html[data-day117] #sifUtilityBody .cam01-stage[data-night=false]>canvas:not(.dayCam117),html[data-day117] #sifUtilityBody .cam01-stage[data-night=false]>img,html[data-day117] #sifUtilityBody .dayTile117>:is(canvas,img):not(.dayCam117){visibility:hidden}
html[data-day117] #sifUtilityBody .dayTile117>.dayCam117{display:block!important}
html[data-day117] #z336Door .dMetal{filter:brightness(.94) saturate(.86)}
`;
function read(im){
 if(im.complete)return im.naturalWidth?Promise.resolve(im):Promise.reject(Error('empty image'));
 return new Promise((ok,fail)=>{im.addEventListener('load',()=>ok(im),{once:true});im.addEventListener('error',fail,{once:true})})
}
let ready;
function init(plate,rearPlate,onChange){
 const desk=load('dayfront117.webp').catch(()=>null);
 const loadLayer=async(kind,img,parent)=>{
   const source=await img;
   await new Promise(resolve=>setTimeout(resolve,0));
   const plate=kind==='front'?await desk:null;
   let layer;
   if(plate){
     layer=surface(1670,941);layer.className='day117';
     layer.getContext('2d').drawImage(plate,0,0,1670,941);
   }else layer=grade(source,kind);
   layers[kind]=layer;
   if(parent)document.querySelector(parent).append(layer);
   onChange();
 };
 ready=Promise.allSettled([loadLayer('front',load('images/office-sif.png'),'#officeScene'),loadLayer('wall',load('images/left14.webp'),'#left07 .stone07'),loadLayer('side',read(plate)),loadLayer('rear',read(rearPlate)),cameras117()]).then(()=>onChange());
 new MutationObserver(onChange).observe(html,{attributes:true,attributeFilter:['data-day117']});
 return ready
}
window.Day117={layers,feeds,lit,init,linkCam};
})();
