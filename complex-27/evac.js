/* СИФ • Монитор эвакуации. Every position, casualty and alarm depends only
   on the progress supplied by the reactor, never the number of frames drawn. */
(() => {
  'use strict';
  const W=640, H=420;
  const sea='#7de3c2', light='#c7f7e6', green='#71ffa1', red='#ff796f', yellow='#ffc950';
  const clamp=x=>Math.max(0,Math.min(1,x));
  const pad=x=>String(x).padStart(2,'0');
  // The drawing and the walkers use the same orthogonal polylines.
  // Routes alternate x and y after the first pair. Rooms use x, y, w, h, style, label.
  const layout=[
   {routes:[[39,202,603],[39,202,150,99,495,202,603],[39,202,150,300,495,202,603]],
    rooms:[[23,77,99,97,0],[23,229,99,100,0],[178,125,280,52,0,'СКЛАД'],[178,230,136,44,2],[325,230,133,44,2],[520,78,97,95,0],[520,229,97,98,0]]},
   {routes:[[39,307,175,185,368,95,602],[39,307,175,185,490,95,602],[39,307,368,95,602]],
    rooms:[[21,71,125,202,3],[201,71,138,84,0,'ЛАБ. 04'],[200,211,139,70,1],[395,123,67,37,2],[395,213,218,115,0],[518,123,96,60,3]]},
   {routes:[[39,97,100,305,538,97,602],[39,97,100,205,538,97,602]],
    rooms:[[130,71,380,103,2],[130,236,108,42,1],[264,236,108,42,1],[398,236,108,42,1],[23,146,49,185,0],[566,146,51,185,0]]},
   {routes:[[39,202,122,93,307,317,510,202,602],[39,202,122,317,307,93,510,202,602]],
    rooms:[[23,70,70,100,2],[23,232,70,100,2],[151,119,128,168,0,'АРХИВ'],[335,119,146,77,0],[335,209,146,78,0],[539,70,74,100,3],[539,232,74,100,3]]},
   {routes:[[39,310,306,95,602],[39,310,143,95,602],[39,310,482,95,602]],
    rooms:[[22,70,92,205,3],[171,124,105,66,3],[171,208,105,69,3],[335,124,118,153,3,'ОФИСЫ'],[510,121,102,208,3]]},
   {routes:[[39,106,210,302,423,106,602],[39,106,210,207,423,106,602]],
    rooms:[[22,135,156,194,0],[238,74,157,103,0,'ШЛЮЗ'],[242,235,151,38,2],[452,135,164,194,1]]},
   {routes:[[39,203,221,94,436,203,602],[39,203,221,314,436,203,602]],
    rooms:[[24,73,166,99,3],[24,233,166,97,3],[249,121,159,165,1,'ЛИФТЫ'],[470,73,146,99,0],[470,233,146,97,0]]},
   {routes:[[39,203,124,98,305,203,602],[39,203,124,307,305,203,602],[39,203,602]],
    rooms:[[22,72,74,101,2],[22,234,74,94,2],[151,127,124,48,3],[151,232,124,48,3],[350,75,125,93,3,'КПП'],[350,238,125,93,3]]}
  ];
  // Комната, маршрут, отрезок коридора, выход через верхнюю стену.
  const exits=[
    [], [[0,0,0,0],[1,1,2,0],[2,0,2,1]],
    [[1,0,2,0],[2,0,2,0],[3,1,2,1]],
    [[2,0,2,1],[3,1,4,1],[4,0,4,0]],
    [[0,0,0,0],[2,0,0,0],[3,0,2,1]],
    [[0,0,0,1],[1,1,2,0],[2,0,2,0]],
    [[0,0,0,0],[1,1,0,1],[2,1,2,0]],
    [[0,0,0,0],[2,0,2,1],[3,1,2,0]]
  ];
  for(const [k,floor] of layout.entries()){
   for(const [room,,,top] of exits[k])floor.rooms[room][6]=top;
   floor.routes=floor.routes.map(([x,y,...rest])=>{
    const route=[[x,y]];
    rest.forEach((v,i)=>{if(i%2)y=v;else x=v;route.push([x,y])});
    return route;
   });
   floor.tracks=floor.routes.map(track);
  }

  function text(c,t,x,y,size,color,align='left'){
    c.fillStyle=color;
    c.font='bold '+size+'px "Consolas","DejaVu Sans Mono",monospace';
    c.textAlign=align;
    c.textBaseline='middle';
    c.fillText(t,x,y);
  }
  function line(c,x,y,u,v,col,w=1){
    c.strokeStyle=col; c.lineWidth=w;
    c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); c.stroke();
  }
  function box(c,x,y,w,h,fill,border,weight=1) {
    if(fill){ c.fillStyle=fill; c.fillRect(x,y,w,h); }
    if(border){ c.lineWidth=weight; c.strokeStyle=border; c.strokeRect(x,y,w,h); }
  }
  function circle(c,x,y,r,fill,border,weight=1){
    c.beginPath(); c.arc(x,y,r,0,Math.PI*2);
    if(fill){c.fillStyle=fill;c.fill();}
    if(border){c.lineWidth=weight;c.strokeStyle=border;c.stroke();}
  }
  function haze(c,x,y,r,rgb,opacity){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba('+rgb+','+opacity+')'); g.addColorStop(1,'rgba('+rgb+',0)');
    box(c,x-r,y-r,2*r,2*r,g);
  }

  // Construct all trajectories once, with bounded variation between attempts.
  function path(phase,id,seed,assigned){
    const routes=layout[phase].routes,lane=assigned??(id+phase)%routes.length;
    const dx=Math.round(seed()*14-7),dy=Math.round(seed()*14-7);
    const nodes=routes[lane].map(([x,y])=>[x+dx,y+dy]);
    let len=0;
    for(let i=1;i<nodes.length;i++){
      const n=nodes[i],p=nodes[i-1];
      len+=Math.abs(n[0]-p[0])+Math.abs(n[1]-p[1]); n.push(len);
    }
    nodes[0].push(0);
    return {nodes,len,lane,id,offset:seed()*Math.PI*2};
  }
  function joinFloor(k,id,index,seed){
    const [room,lane,segment,top]=exits[k][index%3];
    const [x,y,w,h]=layout[k].rooms[room];
    const door=x+w*(top?.73:.27),edge=top?y:y+h;
    const route=layout[k].routes[lane],cy=route[segment][1];
    const slot=Math.floor(index/3),row=Math.floor(slot/3);
    const inside=edge+(top?1:-1)*h*((row?.68:.29)+(seed()-.5)*.09);
    const sx=x+w*([.17,.50,.83][slot%3]+(seed()-.5)*.07);
    const nodes=[[sx,inside],[door,inside],[door,cy],...route.slice(segment+1)];
    const {nodes:steps,length}=track(nodes);
    const depart=.02+seed()*.032+slot*.045;
    return {nodes:steps,len:length,id,lane,offset:seed()*Math.PI*2,start:0,depart,
      end:Math.min(.97,depart+.13+length/layout[k].tracks[lane].length*(.66+seed()*.17)),
      sprint:k===4,dead:Infinity};
  }
  // Роли закреплены за людьми. На каждом этаже заново подбираем проводников и пары.
  function role(id){
    const n=(id*7)%16;
    return n<2?'guard':n===2?'wounded':n===3?'slow':n<6?'runner':'staff';
  }
  function organize(list,k,seed){
    const lanes=layout[k].routes.length,guards=[],strays=[],guides=[];
    for(const r of list){
      r.role=role(r.id);r.phase=k;
      if(r.depart){
        if(r.role==='runner')r.end=r.depart+.70*(r.end-r.depart);
        if(r.role==='wounded'||r.role==='slow')r.end=Math.min(.99,r.end+.11);
        continue;
      }
      if(r.role==='guard')guards.push(r);
      if(r.role==='wounded'||r.role==='slow'){
        r.start=-.12+seed()*.23;r.end=.91+seed()*.085;
        strays.push(r);
      }
      if(r.role==='runner'){
        r.start=-.43+seed()*.38;r.end=.26+seed()*.24;
      }
    }
    for(let i=0;i<lanes&&guards.length;i++){
      const g=guards.shift();
      Object.assign(g,path(k,g.id,seed,i));
      g.start=-.44+seed()*.07;g.end=.53+seed()*.08;
      g.regroup=.24+seed()*.26;guides.push(g);
    }
    for(const r of list){
      const guide=guides[r.lane];
      if(r.depart||!guide||r.role!=='staff')continue;
      // Выпускаем людей волнами вслед за ведущим своего коридора.
      const delay=Math.floor(seed()*6)*.095+seed()*.065;
      r.start=guide.start+delay;
      r.end=guide.end+.05+delay*.52+seed()*.065;
      r.regroup=guide.regroup+delay*.7;
    }
    strays.sort((a,b)=>(b.role==='wounded')-(a.role==='wounded')||b.start-a.start);
    for(const g of guards){
      const r=strays.shift();if(!r)break;
      g.nodes=r.nodes;g.len=r.len;g.lane=r.lane;g.end=r.end;
      g.start=r.start-.12;g.partner=r;Object.defineProperty(r,"helper",{value:g});
      r.wait=.20+seed()*.31;
      r.rest=r.role==='wounded'?.12:.08;
    }
  }
  function pace(r,t){
    const startTime=r.depart??r.start;
    let f=clamp((t-startTime)/(r.end-startTime));
    if(r.sprint){
      const start=Math.max(startTime,.06);
      const x=clamp((t-start)/(r.end-start));
      f+=.36*x*(1-x);
    }
    return f;
  }
  function progress(r,t){
    const startTime=r.depart??r.start;
    let f=pace(r,t);
    if(r.regroup){
      const wait=r.regroup;
      f-=.045*(clamp((f-wait)/.055)-clamp((f-wait-.055)/.165));
    }
    if(r.role==='wounded'||r.role==='slow'){
      const at=r.wait??(.28+.14*Math.sin(r.offset));
      const rest=r.rest??(r.role==='slow'?.09:.14);
      // Остановка, затем движение с поддержкой либо самостоятельный рывок.
      if(f>at){
        const u=clamp((f-at-rest)/(1-at-rest));
        f=at+u*(1-at);
        if(r.helper){
          const support=1-clamp((t-r.helper.dead)/.12);
          f+=support*.15*u*(1-u);
        }
      }
    }
    const hit=r.yellow;
    if(hit!==undefined&&t>=hit){
      const slow=r.recovery-hit;
      const after=t-hit;
      const robbed=.60*slow/(r.end-startTime);
      f-=robbed*(clamp(after/slow)-clamp((t-r.recovery)/(r.end-r.recovery)));
    }
    // Короткая заминка у каждого своя. Отставание нагоняется до лестницы.
    const pause=f-.14-.49*(.5+.5*Math.cos(r.offset));
    const ease=x=>x*x*(3-2*x);
    const lag=ease(clamp(pause/.045))-ease(clamp((pause-.045)/.17));
    f+=.006*Math.sin(Math.PI*f)*Math.sin(24*f+r.offset)-(.012+.009*(r.id%3)/2)*lag;
    return clamp(f);
  }
  function locate(r,t){
    if(t<(r.depart??r.start))return [r.nodes[0][0],r.nodes[0][1],0,0];
    let f=progress(r,t),escort=0;
    const buddy=r.partner;
    if(buddy){
      // Возвращаемся по тому же коридору и дальше держимся рядом с подопечным.
      const phase=pace(buddy,t);
      const u=clamp((phase-buddy.wait+.035)/(buddy.rest+.015));
      escort=u*u*(3-2*u);
      const follow=progress(buddy,t);
      if(t>=buddy.dead)escort*=1-clamp((t-buddy.dead)/.12);
      if(t>=r.yellow&&t<r.recovery)escort*=1-Math.sin(Math.PI*(t-r.yellow)/(r.recovery-r.yellow));
      f+=(follow-f)*escort;
    }
    const hit=r.yellow;
    let d=clamp(f)*r.len;
    const hurt=hit!==undefined&&t>=hit&&t<r.recovery;
    const wobble=hurt?Math.sin((t-hit)/(r.recovery-hit)*Math.PI):0;
    d=Math.min(r.len,Math.max(0,d+wobble*5*Math.sin(71*t+2*r.offset)));
    const drift=escort*(r.nodes[0][1]>layout[r.phase].routes[r.lane][0][1]?-8:8)+1.7*Math.sin(d*.047+r.offset)+wobble*5.5*Math.sin(97*t+r.offset);
    const nodes=r.nodes;
    let j=1;
    while(j<nodes.length-1&&nodes[j][2]<d)j++;
    const a=nodes[j-1],b=nodes[j];
    let vx=Math.sign(b[0]-a[0]),vy=Math.sign(b[1]-a[1]);
    let x=a[0]+vx*(d-a[2]),y=a[1]+vy*(d-a[2]);
    // На поворотах сбрасывают скорость и срезают угол по дуге.
    const i=d-a[2]<14?j-1:j;
    if(i>0&&i<nodes.length-1&&Math.abs(d-nodes[i][2])<14){
      const o=nodes[i],u=(d-o[2]+14)/28,v=1-u;
      const ax=Math.sign(o[0]-nodes[i-1][0]),ay=Math.sign(o[1]-nodes[i-1][1]);
      const bx=Math.sign(nodes[i+1][0]-o[0]),by=Math.sign(nodes[i+1][1]-o[1]);
      x=o[0]+14*(bx*u*u-ax*v*v);y=o[1]+14*(by*u*u-ay*v*v);
      vx=ax*v+bx*u;vy=ay*v+by*u;
    }
    return [x-vy*drift,y+vx*drift,vx,vy];
  }
  function crowd(list,t){
    const people=[],cells=new Map();
    for(const r of list){
      if(t<r.start||(t>=r.end&&r.dead===Infinity))continue;

      const pos=locate(r,Math.min(t,r.dead));
      const cell=(pos[0]>>5)+32*(pos[1]>>5);
      const item={r,pos,cell,side:0,lag:0};
      people.push(item);
      if(r.missing&&t>=r.dead)continue;
      if(!cells.has(cell))cells.set(cell,[]);
      cells.get(cell).push(item);
    }
    // Сосед впереди заставляет притормозить и чуть сместиться для обгона.
    for(const a of people){
      if(t>=a.r.dead)continue;
      const [x,y,vx,vy]=a.pos;
      let side=0,lag=0;
      for(let j=-32;j<=32;j+=32)for(let i=-1;i<=1;i++){
       const near=cells.get(a.cell+i+j);if(!near)continue;
       for(const b of near){
        if(a===b||(b.r.missing&&t>=b.r.dead))continue;
        const dx=b.pos[0]-x,dy=b.pos[1]-y;
        const ahead=dx*vx+dy*vy,cross=dy*vx-dx*vy;
        if(ahead<=-14||ahead>=26||Math.abs(cross)>=15)continue;
        const w=(1-(cross/15)**2)*(1-((ahead-6)/20)**2);
        side+=w*w*Math.tanh(((a.r.id>b.r.id?3:-3)-cross)/4);
        lag=Math.max(lag,w*w*clamp((ahead+3)/12));
      }
      }
      const fade=clamp(Math.min(t-(a.r.depart??a.r.start),a.r.end-t,a.r.dead-t)*90);
      const runner=a.r.role==='runner';
      const narrow=a.r.depart&&Math.abs(x-a.r.nodes[1][0])<6;
      a.side=(narrow?1:runner?6:4)*Math.tanh(side)*fade;
      a.lag=(runner?1.5:5)*lag*fade;
    }
    return people;
  }
  // Аномалии идут по осевым линиям тех же коридоров, что и сотрудники.
  function track(points){
    let length=0;
    const nodes=points.map(([x,y],i)=>{
      if(i)length+=Math.hypot(x-points[i-1][0],y-points[i-1][1]);
      return [x,y,length]
    });
    return {nodes,length};
  }
  function pointAt(route,d){
    const {nodes,length}=route;
    d=Math.max(0,Math.min(length,d));
    let i=1;
    while(i<nodes.length-1&&d>nodes[i][2])i++;
    const [x,y,s]=nodes[i-1],[u,v,e]=nodes[i],q=(d-s)/(e-s);
    return [x+q*(u-x),y+q*(v-y)];
  }
  function contacts(list,route,start,span){
    const hits=[];
    for(const r of list){
      if(start>=r.dead||start>=r.end||start+span<r.start)continue;
      // Отбрасываем далёкие участки, перед контактом проверяем каждые 4 пикселя.
      for(let d=0;d<=route.length;){
        const t=start+span*d/route.length;
        if(t>=r.dead||t>=r.end)break;
        if(t<r.start){d+=4;continue}
        const [x,y]=pointAt(route,d),[px,py]=locate(r,t);
        const dist=Math.hypot(x-px,y-py);
        if(dist<17){hits.push({r,t});break}
        d+=Math.max(4,Math.floor((dist-17)/8)*4);
      }
    }
    return hits;
  }
  function sweep(list,t,limit){
    const span=.0105;
    const paths=layout[list.phase].tracks.map(route=>({route,hits:contacts(list,route,t,span)}));
    const {route,hits}=paths.sort((a,b)=>b.hits.length-a.hits.length)[0];
    // Опаснее всего ядро тумана. Край потока не забирает всю колонну.
    for(const hit of hits){
      const [x,y]=locate(hit.r,hit.t);
      hit.distance=Math.min(...route.nodes.slice(1).map(([u,v],i)=>{
        const [a,b]=route.nodes[i];
        return Math.hypot(x-clamp((x-a)/(u-a||1))*(u-a)-a,y-clamp((y-b)/(v-b||1))*(v-b)-b);
      }));
    }
    hits.sort((a,b)=>a.distance-b.distance);
    for(const hit of hits.slice(0,limit)){hit.r.dead=hit.t;hit.r.missing=true}
    return {route,t,span};
  }
  function drawPass(c,route,q,dark){
    if(q<0||q>1.21)return;
    const {length,nodes}=route,head=length*q,tail=length*.21;
    c.save();c.lineCap='round';c.lineJoin='round';
    if(!dark)c.globalCompositeOperation='lighter';
    const rgb=dark?'0,0,0':'255,232,144';
    // Каждый отрезок следа заканчивается на изгибе маршрута.
    for(let i=1;i<nodes.length;i++){
      const lo=Math.max(head-tail,nodes[i-1][2]),hi=Math.min(head,nodes[i][2]);
      if(hi<=lo)continue;
      const a=pointAt(route,lo),b=pointAt(route,hi);
      const g=c.createLinearGradient(...a,...b);
      for(const [f,d] of [[0,lo],[1,hi]])g.addColorStop(f,'rgba('+rgb+','+((1-(head-d)/tail)*(dark?1:.72))+')');
      line(c,...a,...b,g,31);line(c,...a,...b,g,10);
    }
    if(q<=1){
      const [x,y]=pointAt(route,head);
      haze(c,x,y,18,rgb,1);
      circle(c,x,y,10,dark?'#000':'#ffffee',dark?'#476463':'#fff7b2',1.5);
    }
    c.restore();
  }
  function room(c,x,y,w,h,kind,name,flip){
    if(w<20||h<18)return;
    const edge='#477d77',detail='#315c59', shadow='#153330';
    box(c,x,y,w,h,'#112927',edge,2);
    const cx=x+w/2, cy=y+h/2;
    const door=x+w*(flip?.73:.27),dy=flip?y:y+h;
    line(c,door-8,dy,door+8,dy,'#112927',4);
    line(c,door+7,dy,door+7,dy+(flip?11:-11),'#53978b',1.25);
    if(name){
      text(c,name,cx,cy,17,'#7baea3','center');
      line(c,x+3,y+3,x+12,y+3,edge,2);
      line(c,x+w-12,y+h-3,x+w-3,y+h-3,edge,2);
    } else if(kind===0) {
      // banks of lab consoles
      for(let xx=x+8;xx<x+w-17;xx+=19) {
        box(c,xx,y+7,12,h-14,shadow,detail);
        line(c,xx+4,y+11,xx+4,y+h-10,edge);
      }
    } else if(kind===1) {
      const r=Math.min((h-11)/2,(w-9)/4,16);
      for(const a of [-1,1]){
        const xx=cx+a*(r+3);
        circle(c,xx,cy,r,shadow,edge);
        circle(c,xx,cy,r*.46,null,detail,2);
        line(c,xx,cy-r,xx,cy+r,detail);
      }
    } else if(kind===2) {
      box(c,x+6,y+6,w-12,h-12,null,detail,1);
      line(c,x+7,y+6,x+w-7,y+h-6,detail);
      line(c,x+w-7,y+6,x+7,y+h-6,detail);
    } else {
      const a=x+w*.56;
      line(c,a,y,a,y+h,edge,1.3);
      box(c,x+6,y+6,a-x-12,7,detail);
      box(c,a+5,y+h-14,x+w-a-10,8,detail);
      line(c,a,cy-5,a,cy+5,'#112927',3);
    }
  }

  function plan(c,k){
    const floor=layout[k];
    box(c,0,0,W,H,'#061819');
    for(let i=0;i<640;i+=20)line(c,i,51,i,354,'#0e2725');
    for(let i=55;i<355;i+=20)line(c,0,i,W,i,'#0e2725');
    box(c,8,55,624,296,null,'#33615b',2);
    for(const args of floor.rooms)room(c,...args);
    if(k===2)for(let x=174;x<510;x+=72){
      circle(c,x,122,30,'#102b2b','#528f83',2);
      circle(c,x,122,21,null,'#32665e',3);
    }
    if(k===7){
      for(let y=72;y<342;y+=26)line(c,503,y,622,y,'#2c504b',3);
      text(c,'ВЫХОД',560,149,22,sea,'center');
    }
    c.lineJoin='round';
    for(const [color,width] of [['#396964',44],['#102d2b',40],['#29524c',2]]){
      for(const path of floor.routes){
        c.beginPath();c.moveTo(...path[0]);
        for(const pt of path.slice(1))c.lineTo(...pt);
        c.strokeStyle=color;c.lineWidth=width;c.stroke();
      }
    }
    for(const [x,y] of [floor.routes[0][0],floor.routes[0].at(-1)]){
      box(c,x-18,y-19,36,38,'#0e322a',sea,2);
      if(k===7&&x>500){
       for(let j=-9;j<=9;j+=9){line(c,x+j-4,y-8,x+j+3,y,sea,2);line(c,x+j+3,y,x+j-4,y+8,sea,2)}
      }else for(let j=-12;j<=12;j+=6)line(c,x-11,y+j,x+11,y+j,sea,2);
    }
  }

  function layer(k){
    let el;
    if(typeof document!=='undefined')el=document.createElement('canvas');
    else if(typeof OffscreenCanvas!=='undefined')el=new OffscreenCanvas(W,H);
    if(!el)return null;
    el.width=W;el.height=H;
    plan(el.getContext('2d',{willReadFrequently:true}),k);
    return el;
  }
  // Готовые значки вместо сотни радиальных градиентов на каждом кадре.
  const markers=new Map();
  function marker(c,x,y,kind){
    const guard=kind==='guard',wound=kind==='wounded',blind=kind==='blind';
    const color=guard?'#72dcff':wound?'#ffac69':blind?yellow:kind==='runner'?'#d8ffe3':green;
    if(!markers.has(kind)){
      const el=typeof document!=='undefined'?document.createElement('canvas'):
        typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(26,26):null;
      if(!el){circle(c,x,y,4,color);return}
      el.width=el.height=26;
      const ctx=el.getContext('2d',{willReadFrequently:true});
      const drop=()=>{if(markers.get(kind)===el)markers.delete(kind)};
      el.addEventListener?.('contextlost',drop);
      el.addEventListener?.('contextrestored',drop);
      haze(ctx,13,13,guard||blind?13:10,guard?'72,186,255':wound||blind?'255,176,35':'44,255,140',.31);
      if(guard){
        for(const [ink,w] of [['#081f27',6],[color,3.3]]){
          line(ctx,7,16,13,10,ink,w);line(ctx,13,10,19,16,ink,w);
        }
      }else if(wound){
        for(const [ink,w] of [['#251815',6],[color,3.5]]){
          line(ctx,7,13,19,13,ink,w);line(ctx,13,7,13,19,ink,w);
        }
      }else circle(ctx,13,13,blind?5:3.85,color,'#09251b',1.25);
      markers.set(kind,el);
    }
    c.drawImage(markers.get(kind),x-13,y-13);
  }
  class Evac {
    constructor(seed=Math.random){
      const target=147+Math.floor(seed()*7),total=50+Math.floor(seed()*5), squad=Array.from({length:total},(_,i)=>i);
      this.total=total;
      this.stats={floor:-6,escaped:0,lost:0,alive:total,total,event:''};
      this.levels=[];
      this.cacheIndex=-1;
      this.random=seed;this.pass=null;
      const yin=seed()>.5?2:3,limit=12+Math.floor(seed()*4);
      let losses=0,nextId=total;
      for(let k=0;k<8;k++){
        const current=squad.map(id=>{
          const r=path(k,id,seed);
          // One rearguard leaves on the phase boundary even if others are lost.
          r.start=-.52+seed()*.60;
          r.end=.62+seed()*.35;
          r.sprint=k===4;
          r.dead=Infinity;
          return r;
        });
        // Новые сигналы регистрируются только при переходе на их этаж.
        const left=target-nextId;
        const locals=k?Math.min(left-12*(7-k),Math.max(left-16*(7-k),12+Math.floor(seed()*5))):0;
        for(let i=0;i<locals;i++){
          squad.push(nextId);
          current.push(joinFloor(k,nextId++,i,seed));
        }
        organize(current,k,seed);
        current.registered=nextId;
        current.phase=k;
        current.waves=[];
        if(k===yin){
          current.waves.push(sweep(current,.39+seed()*.085,limit));
          losses+=current.filter(r=>r.missing).length;
        }
        // 21 пропавший за всю эвакуацию, включая независимые потери.
        const halt=k<yin?(k===1?1:0):k===yin?0:Math.ceil((21-losses)/(8-k));
        const pool=current.filter(r=>r.dead===Infinity);
        for(let n=0;n<halt;n++){
          const r=pool.splice(Math.floor(seed()*pool.length),1)[0];
          const from=Math.max(.22,(r.depart||0)+.16);
          r.dead=from+seed()*(Math.min(.70,r.end-.04)-from);
          losses++;
        }
        let last=null;
        for(let i=current.length-1;i>=0;i--){
          const r=current[i];
          if(r.dead!==Infinity)squad.splice(i,1);
          else if(!r.partner&&!r.wait&&r.role!=="runner"&&(!last||last.end<r.end))last=r;
        }
        if(last)last.end=1;
        this.levels.push(current);
      }
      this.total=nextId;
      this.finalCount=squad.length;
    }
    passYang(progress,now,secondsPerFloor){
      const p=clamp(progress)*8,k=Math.floor(p),t=p-k;
      if(k>=8)return;
      // Дать жёлтым точкам восстановиться до Инь и дождаться конца его тревоги.
      if(this.levels[k].waves.some(a=>t>=a.t-.22&&t<=a.t+.09))return false;
      const span=.58/secondsPerFloor;
      const paths=layout[k].tracks.map(route=>({route,hits:contacts(this.levels[k],route,t,span)}));
      const choice=this.random()<.35?paths.sort((a,b)=>a.hits.length-b.hits.length)[0]:paths[Math.floor(this.random()*paths.length)];
      this.pass={now,k,route:choice.route};
      for(const {r,t:hit} of choice.hits){
        if(hit>=r.end-.035)continue;
        r.yellow=hit;r.recovery=hit+Math.min(.18,(r.end-hit)*.67);
      }
    }
    invalidateGraphics(){
      // Сбрасываем только графику. Люди, маршруты и потери остаются прежними.
      this.cacheIndex=-1;
      this.cache=null;
      markers.clear();
    }
    draw(canvas,progress,remaining,now){
      const c=canvas.getContext('2d');
      const p=clamp(Number(progress)||0)*8;
      const k=Math.floor(p),t=p-k,final=k===8,floor=final?1:k-6;
      if(k!==this.cacheIndex){
        this.cache=layer(Math.min(k,7));
        this.cacheIndex=k;
        const plate=this.cache;
        const drop=()=>{if(this.cache===plate)this.invalidateGraphics()};
        plate?.addEventListener?.('contextlost',drop);
        plate?.addEventListener?.('contextrestored',drop);
      }
      c.save();
      c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
      if(this.cache)c.drawImage(this.cache,0,0);
      else plan(c,Math.min(k,7));
      const registered=final?this.total:this.levels[k].registered;
      let escaped=0,lost=0,event='',alarm=yellow,injured=0;
      if(final){
        escaped=this.finalCount;
        lost=this.total-escaped;
        box(c,8,54,624,298,'#160e10','#bd6752',3);
        const seconds=Math.max(0,Math.ceil(remaining||0));
        text(c,'ДО ВЗРЫВА РЕАКТОРА',320,123,33,'#f8ad84','center');
        text(c,pad(Math.floor(seconds/60))+':'+pad(seconds%60),320,226,131,seconds<=10?'#ff6657':'#ffd09d','center');
        text(c,'КОМПЛЕКС №27',320,318,23,'#c2806e','center');
      }else{
        const list=this.levels[k];
        lost=registered-list.length;
        if(k===4&&t<.14){ event='ГАЗ НА −04'; }
        for(const a of list.waves){
          const elapsed=t-a.t;
          if(elapsed<0||elapsed>.09)continue;
          event='ИНЬ • НЕТ СВЯЗИ';alarm=red;
          drawPass(c,a.route,elapsed/a.span,true);
        }
        if(k===7)for(const r of list)if(t>=r.end&&r.dead===Infinity)escaped++;
        const icons=[],trails=new Map();
        for(const {r,pos,side,lag} of crowd(list,t)){
          const [px,py,vx,vy]=pos;
          const x=px-vy*side-vx*lag,y=py+vx*side-vy*lag;
          if(t>=r.dead){
            lost++;
            if(r.missing){
              if(t-r.dead<.025)continue;
              for(const d of [-1,1])line(c,x-5,y-5*d,x+5,y+5*d,red,2.7);
            }else{
              haze(c,x,y,15,'255,52,48',.6);
              circle(c,x,y,5,red,'#501815',1.5);
            }
            continue;
          }
          const hurt=t>=r.yellow&&t<r.recovery;
          if(hurt)injured++;
          const [tx,ty]=locate(r,Math.max(r.start,t-.015));
          const x0=tx+x-px,y0=ty+y-py;
          const kind=hurt?'blind':r.role;
          const trail=hurt?'#b47524':kind==='guard'?'#3e94bd':kind==='wounded'?'#b67043':'#297960';
          if(!trails.has(trail))trails.set(trail,[]);
          trails.get(trail).push(x0,y0,x,y);
          icons.push([x,y,kind]);
        }
        for(const [color,pts] of trails){
          c.beginPath();c.strokeStyle=color;c.lineWidth=2;
          for(let j=0;j<pts.length;j+=4){
            c.moveTo(pts[j],pts[j+1]);c.lineTo(pts[j+2],pts[j+3]);
          }
          c.stroke();
        }
        for(const [x,y,kind] of icons)if(kind!=='guard'&&kind!=='wounded')marker(c,x,y,kind);
        for(const [x,y,kind] of icons)if(kind==='guard'||kind==='wounded')marker(c,x,y,kind);
        if(injured&&!event)event='ЯН • ДЕЗОРИЕНТАЦИЯ';
        const age=this.pass?.k===k?now-this.pass.now:Infinity;
        if(age>=0&&age<1.6&&alarm!==red){
          drawPass(c,this.pass.route,age/.58,false);
          event='ЯН • ПРОЛЁТ';alarm=yellow;
        }
      }
      const alive=registered-lost-escaped;
      Object.assign(this.stats,{floor,escaped,lost,alive,total:registered,event});
      text(c,'ЭТАЖ '+(floor<0?'−':'')+pad(Math.abs(floor)),17,24,25,light);
      for(let i=0;i<8;i++){
        box(c,156+i*15,17,11,12,i<k?'#42796a':i===k?green:'#213f38');
      }
      const info=final?'ЭВАКУАЦИЯ ЗАВЕРШЕНА':k===7?'К ВЫХОДУ':'ПОДЪЁМ НА '+(floor<-1?'−':'')+pad(Math.abs(floor+1));
      text(c,event||info,622,24,22,event?alarm:sea,'right');
      const counts=[['В ПУТИ',alive,green],['ПОТЕРИ',lost,red],['ВЫШЛИ',escaped,sea]];
      for(let i=0;i<3;i++){
        const [label,num,color]=counts[i],x=21+211*i;
        if(i)line(c,x-18,374,x-18,406,'#32564c',1.5);
        if(i===2){
          line(c,x-5,390,x,396,color,3);
          line(c,x,396,x+10,383,color,3);
        }else circle(c,x,390,5.7,color);
        text(c,label,x+16,391,21,'#a2c9bd');
        text(c,pad(num),x+184,391,27,color,'right');
      }
      c.restore();
      return this.stats;
    }
  }
  window.Evac=Evac;
})();
