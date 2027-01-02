/* СИФ • Монитор эвакуации. Every position, casualty and alarm depends only
   on the progress supplied by the reactor, never the number of frames drawn. */
(() => {
  'use strict';
  const W=640, H=420;
  const sea='#7de3c2', light='#c7f7e6', green='#71ffa1', red='#ff796f', yellow='#ffc950';
  const clamp=x=>Math.max(0,Math.min(1,x));
  const pad=x=>String(x).padStart(2,'0');
  // Each pair [junction, row] is a turn into another gallery.
  // Corridors, doorways and rescue routes use the same coordinates.
  const specs=[
   ['ХРАНИЛИЩА', [86,132,215,279,320],104,2,532,2,
    [[158,1,389,2],[218,3,471,2],[158,1,304,3,471,2],[389,1,471,2]], 
    [[155,387],[89,488],[89,547],[193,501],[237,489]],['СКЛАД','ЗИП','ГСМ']],
   ['ЛАБОРАТОРИИ',[66,112,173,237,298,340],59,4,581,1,
    [[126,1],[217,2,442,1],[126,3,342,1],[217,2,342,3,509,1],[342,1]],
    [[104,465],[92,596],[43,597],[43,535],[43,535],[122,396]],['ЛАБ 04','БОКС','АНАЛИЗ']],
   ['ТЕХБЛОК',[62,103,206,302,345],38,1,601,3,
    [[139,3],[240,2,497,3],[354,3],[139,2,354,1,497,3],[240,3]],
    [[23,450],[23,601],[23,617],[23,617],[155,617]],['ГАЗ','НАСОСЫ','ТУРБ.']],
   ['АРХИВ',[64,107,166,235,298,343],119,3,518,2,
    [[175,1,388,2],[257,4,468,2],[175,2],[257,1,330,4,468,2]],
    [[158,425],[105,481],[105,534],[105,534],[156,534],[242,501]],['АРХИВ','СЕЙФ','ФОНД']],
   ['УПРАВЛЕНИЕ',[77,119,178,240,300,340],42,4,597,1,
    [[117,1],[196,2,417,1],[278,1],[117,3,278,4,523,1],[417,1]],
    [[61,391],[27,613],[27,613],[27,554],[27,554],[48,298]],['ШТАБ','МЕД','СВЯЗЬ']],
   ['ОХРАНА',[70,112,174,238,296,338],83,1,558,4,
    [[165,4],[254,2,401,4],[329,3,498,4],[165,2,329,1,498,4]],
    [[67,358],[67,515],[114,515],[150,575],[150,575],[319,575]],['ОХРАНА','ШЛЮЗ','БК']],
   ['ПРИЁМНАЯ',[65,106,210,301,341],66,2,575,2,
    [[153,1,367,2],[229,3,462,2],[153,3,229,1,462,2],[367,3,522,2]],
    [[124,402],[50,485],[50,591],[50,591],[206,553]],['ХОЛЛ','ЛИФТЫ','БЮРО']],
   ['ПЕРИМЕТР',[69,115,205,290,337],40,2,602,2,
    [[105,1,248,2],[105,3,248,2],[],[181,1,248,2],[181,3,248,2]],
    [[24,265],[24,265],[24,265],[24,265],[24,265]],['ПОСТ 1','ХОЛЛ','ДЕЖ.']]
  ];
  const layout=[],exits=[];
  for(const [k,[name,Y,start,first,end,last,turns,limits,labels]] of specs.entries()){
    const rooms=[],aisles=[],cuts=Y.map(()=>new Set()),entries=[];
    const routes=turns.map((moves,lane)=>{
      const points=[[start,Y[first]]];let row=first;
      for(let j=0;j<moves.length;j+=2){
        const x=moves[j],next=moves[j+1];
        points.push([x,Y[row]],[x,Y[next]]);
        for(let b=Math.min(row,next);b<Math.max(row,next);b++)cuts[b].add(x);
        row=next;
      }
      if(row!==last)throw Error('Missing stair connection');
      if(k===7){
        const road=[146,258,205,146,258][lane];
        if(road!==205)points.push([312,205],[312,road],[442,road],[442,205]);
      }
      points.push([end,Y[last]]);
      return points;
    });
    for(let i=1;i<Y.length-1;i++){
      const bounds=[limits[i===1?0:i-1],limits[i===Y.length-2?i+1:i]];
      const left=Math.min(...bounds.map(r=>r[0])),right=Math.max(...bounds.map(r=>r[1]));
      aisles.push([[left,Y[i]],[Math.min(right,k===7?265:620),Y[i]]]);
    }
    for(let b=0;b<Y.length-1;b++){
      const top=b===0?Y[b]:Y[b]+14, bottom=b===Y.length-2?Y[b+1]:Y[b+1]-14;
      const [left,right]=limits[b===0?0:b===Y.length-2?b+1:b];
      let a=left;
      for(const x of [...Array.from(cuts[b]).sort((a,b)=>a-b),right+14]){
        const width=x-14-a,h=bottom-top;
        if(width>=24&&h>=18){
          const hall=k===6&&a===243;
          const rows=!hall&&h>=58&&width>64&&((a+b+k)%3!==1)?2:1;
          for(let j=0;j<rows;j++){
            const unit=[61,46,74,43,48,54,60,55][k]+(a+b*5+j*9)%21-10;
            const count=hall?1:Math.max(1,Math.floor(width/unit+.35));
            const flip=b===0?false:b===Y.length-2?true:rows===2?j===0:(b+a+k)%2===0;
            let prev=a;
            for(let col=0;col<count;col++){
              const next=col===count-1?a+width:Math.round(a+width*(col+1)/count)+((b*7+j*3+col*13+k)%11-5);
              const w=next-prev,kind=(k===2?1:k===3?0:k===4?3:(col+j+k+b)%4);
              const room=[prev,top+j*h/rows,w,h/rows,hall?4:kind,hall?(b===1?'АТРИУМ':'ВЕСТИБЮЛЬ'):'',flip];
              const door=prev+w*(flip ? .73 : .27),cy=Y[flip?b:b+1];
              const links=[];
              routes.forEach((route,lane)=>{
                for(let z=0;z<route.length-1;z+=2){
                  if(route[z][1]===cy&&route[z][0]+10<door&&door<route[z+1][0]-10)links.push([rooms.length,lane,z,flip]);
                }
              });
              if(links.length&&w>=32&&!hall)entries.push(links[(rooms.length+k)%links.length]);
              rooms.push(room);prev=next;
            }
          }
        }
        a=x+14;
      }
    }
    // Locals enter through real doors spread along the escape paths.
    const count=Math.min(entries.length,7);
    exits.push(Array.from({length:count},(_,i)=>entries[Math.floor(((i*3)%count+.5)*entries.length/count)]));
    for(const label of labels){
      const available=rooms.filter(r=>!r[5]&&r[2]>=label.length*8.6+10&&r[3]>=28);
      const best=available.sort((a,b)=>b[2]*b[3]-a[2]*a[3])[0];
      if(best)best[5]=label;
    }
    if(k===1||k===3||k===5){
      for(const path of [...routes,...aisles])for(const point of path)point[0]=W-point[0];
      for(const room of rooms){room[0]=W-room[0]-room[2];room[7]=true}
    }
    layout.push({name,rooms,aisles,routes,tracks:routes.map(track)});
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
    const dx=Math.round(seed()*8-4),dy=Math.round(seed()*8-4);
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
    const [room,lane,segment,top]=exits[k][index%exits[k].length];
    const [x,y,w,h,,,,mirror]=layout[k].rooms[room];
    const door=x+w*((top!==!!mirror) ? .73 : .27),edge=top?y:y+h;
    const route=layout[k].routes[lane],cy=route[segment][1];
    const slot=Math.floor(index/exits[k].length),row=Math.floor(slot/3);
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
          const support=1-clamp((t-r.helper.dead-(r.helper.missing ? .014 : 0))/.12);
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
  function locate(r,t,rewind=0){
    if(t<(r.depart??r.start))return [r.nodes[0][0],r.nodes[0][1],0,0];
    let f=progress(r,t),escort=0;
    const buddy=r.partner;
    if(buddy){
      // Возвращаемся по тому же коридору и дальше держимся рядом с подопечным.
      const phase=pace(buddy,t);
      const u=clamp((phase-buddy.wait+.035)/(buddy.rest+.015));
      escort=u*u*(3-2*u);
      const follow=progress(buddy,t);
      if(t>=buddy.dead)escort*=1-clamp((t-buddy.dead-(buddy.missing ? .014 : 0))/.12);
      if(t>=r.yellow&&t<r.recovery)escort*=1-Math.sin(Math.PI*(t-r.yellow)/(r.recovery-r.yellow));
      f+=(follow-f)*escort;
    }
    const hit=r.yellow;
    let d=Math.max(0,clamp(f)*r.len-rewind);
    const hurt=hit!==undefined&&t>=hit&&t<r.recovery;
    const wobble=hurt?Math.sin((t-hit)/(r.recovery-hit)*Math.PI):0;
    d=Math.min(r.len,Math.max(0,d+wobble*5*Math.sin(71*t+2*r.offset)));
    const drift=escort*(r.nodes[0][1]>layout[r.phase].routes[r.lane][0][1]?-4:4)+1.7*Math.sin(d*.047+r.offset)+wobble*2.7*Math.sin(97*t+r.offset);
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
      const wave=list.waves[0];
      const calm=wave?clamp((Math.abs(t-(wave.t+.0065))-.0065)/.016):1;
      const fade=calm*clamp(Math.min(t-(a.r.depart??a.r.start),a.r.end-t,a.r.dead-t)*90);
      const runner=a.r.role==='runner';
      const narrow=a.r.depart&&Math.abs(x-a.r.nodes[1][0])<6;
      a.side=(narrow?1:runner?3:2.5)*Math.tanh(side)*fade;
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
  const LOSSES=20, TAIL=.21, YIN_SPAN=.0105;
  // Пересекаем весь движущийся след с траекторией человека. Проверка
  // идёт по отрезкам коридора и не зависит от частоты обновления экрана.
  function yinHits(list,route,start,budget=Infinity,samples=new Map()){
    const hits=[], {length,nodes}=route;
    const steps=48,dt=YIN_SPAN/steps;
    // Оставляем на каждом шаге только участки внутри тёмного следа.
    const segments=Array.from({length:Math.ceil((1+TAIL)*steps)},(_,j)=>{
      const lo=Math.max(0,length*(j/steps-TAIL)),hi=Math.min(length,(j+1)*length/steps),part=[];
      for(let i=1;i<nodes.length;i++){
        const [a,b,s]=nodes[i-1],[u,v,e]=nodes[i];
        if(e>=lo&&s<=hi)part.push({a,b,s,dx:Math.sign(u-a),dy:Math.sign(v-b),start:Math.max(s,lo),end:Math.min(e,hi)});
      }
      return part
    });
    for(const r of list){
      if(hits.length>budget)return hits; // Весь маршрут будет отброшен.
      if(r.end<=start||r.start>start+YIN_SPAN*(1+TAIL))continue;
      let positions=samples.get(r);
      if(!positions)samples.set(r,positions=[]);
      for(let j=0;j<(1+TAIL)*steps;j++){
        const t=start+j*dt;
        if(t>=r.end)break;
        if(t+dt<r.start)continue;
        const pos=positions[j]??(positions[j]=locate(r,t)),x=pos[0],y=pos[1];
        let hit=false;
        for(const piece of segments[j]){
          const {a,b,s,dx,dy}=piece;
          // Радиус тумана плюс радиус метки сотрудника.
          const along=(x-a)*dx+(y-b)*dy,cross=(x-a)*dy-(y-b)*dx;
          if(Math.abs(cross)>17)continue;
          const half=Math.sqrt(17*17-cross*cross);
          const contact=Math.max(piece.start,s+along-half);
          if(contact>Math.min(piece.end,s+along+half))continue;
          const at=Math.max(t,start+YIN_SPAN*contact/length,r.start);
          if(at<r.end){hits.push({r,t:at});hit=true;break}
        }
        if(hit)break;
      }
    }
    return hits;
  }
  function sweep(list,seed,budget){
    const routes=layout[list.phase].tracks;
    const offset=Math.floor(seed()*routes.length);
    let best=null;
    // Подбираем время и коридор до старта смены. Никого из попавших
    // в туман не исключаем, даже если на перекрёстке собралась толпа.
    let previous, samples=new Map();
    function consider(route,t){
      if(t!==previous){samples.clear();previous=t}
      const hits=yinHits(list,route,t,budget,samples);
      if(hits.length<=budget&&(!best||hits.length>best.hits.length))
        best={route,t,hits};
    }
    for(const t of [.34+seed()*.18,.59,.22,.71,.81,.9,.96]){
      for(let i=0;i<routes.length;i++){
        consider(routes[(i+offset)%routes.length],t);
        if(best&&best.hits.length>=Math.min(12,budget))break;
      }
      if(best&&best.hits.length>=Math.min(12,budget))break;
    }
    // Для крайне плотного потока можно пройти между двумя перекрёстками.
    if(!best){
      for(const path of layout[list.phase].routes)
        for(let i=1;i<path.length;i++)consider(track(path.slice(i-1,i+1)),.86);
    }
    if(!best)consider(track(layout[list.phase].routes[0].slice(0,2)),.97);
    for(const {r,t} of best.hits){r.dead=t;r.missing=true}
    return {route:best.route,t:best.t,span:YIN_SPAN};
  }

  function drawPass(c,route,q,dark,rush,narrow=false){
    if(q<0||q>1+TAIL)return;
    const {length,nodes}=route,head=length*q,tail=length*TAIL;
    c.save();c.lineCap='round';c.lineJoin='round';
    if(!dark)c.globalCompositeOperation='lighter';
    const rgb=dark?'0,0,0':rush?'255,255,255':'255,232,144';
    // Каждый отрезок следа заканчивается на изгибе маршрута.
    for(let i=1;i<nodes.length;i++){
      const lo=Math.max(head-tail,nodes[i-1][2]),hi=Math.min(head,nodes[i][2]);
      if(hi<=lo)continue;
      const a=pointAt(route,lo),b=pointAt(route,hi);
      const g=c.createLinearGradient(...a,...b);
      for(const [f,d] of [[0,lo],[1,hi]])g.addColorStop(f,'rgba('+rgb+','+((1-(head-d)/tail)*(dark?1:.72))+')');
      if(rush&&!narrow){c.globalAlpha=.14;line(c,...a,...b,g,26);c.globalAlpha=1}
      line(c,...a,...b,g,narrow?5:17);line(c,...a,...b,g,narrow?3:8);
    }
    if(q<=1){
      const [x,y]=pointAt(route,head);
      if(rush)haze(c,x,y,narrow?16:31,rgb,.42);
      haze(c,x,y,narrow?8:17,rgb,.88);
      circle(c,x,y,narrow?3.6:8,dark?'#000':rush?'#fff':'#ffffee',dark?'#476463':'#fff7b2',1.5);
    }
    c.restore();
  }
  function room(c,x,y,w,h,kind,name,flip,mirror=false){
    if(w<20||h<18)return;
    const edge='#56897e',detail='#315c59', shadow='#153330';
    box(c,x,y,w,h,'#112927',edge,2);
    const cx=x+w/2, cy=y+h/2;
    const door=x+w*((flip!==mirror) ? .73 : .27),dy=flip?y:y+h;
    line(c,door-6,dy,door+6,dy,'#112927',4);
    line(c,door+5,dy,door+5,dy+(flip?7:-7),'#53978b',1.25);
    if(kind===4){
      for(let xx=x+10;xx<x+w-5;xx+=25)for(let yy of [y+8,y+h-8])box(c,xx-2,yy-2,4,4,'#598f81');
      if(name==='АТРИУМ'){
        box(c,x+18,y+16,w-36,h-32,'#071d1c',detail,1.5);
        for(let xx=x+21;xx<x+w-21;xx+=9)line(c,xx,y+22,xx+5,y+18,detail,1);
      }
    }
    if(name){
      text(c,name,cx,cy,13,'#7baea3','center');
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

  function yard(c){
    // Fence, patrol huts, vehicle bays and a divided inspection lane.
    box(c,278,65,338,274,'#0a2021','#46776c',1.8);
    for(let x=282;x<615;x+=18)for(const y of [65,339])box(c,x,y-2,4,4,'#649a85');
    for(const y of [68,229])for(let a=y;a<y+107;a+=14)line(c,554,a,560,a+7,'#77a994',2);
    for(const x of [287,340,393]){
      box(c,x,75,47,45,'#162f2e','#669487',1.7);
      box(c,x+8,78,31,22,'#1b3934','#446f62');
      for(let y=105;y<=116;y+=4)line(c,x+5,y,x+42,y,'#659485',2);
    }
    text(c,'ГАРАЖИ',365,89,13,light,'center');
    for(let j=0;j<5;j++){
      const x=290+29*j;
      box(c,x,279,26,48,null,'#42665f');
      if(j===1||j===4)continue;
      box(c,x+5,284,16,37,'#28504b','#629184');
      box(c,x+7,291,12,6,'#0c2928');box(c,x+7,310,12,5,'#0c2928');
    }
    for(const y of [104,307]){
      box(c,470,y-22,72,44,'#163532','#60998b',2);
      text(c,y<200?'ПОСТ 2':'ПОСТ 3',506,y,14,sea,'center');
      line(c,482,y+12,531,y+12,'#51796e',2);
    }
    for(const y of [169,241]){
      box(c,484,y-12,54,24,'#243b33','#b8ce98',1.5);
      if(y<200)text(c,'КПП',511,y,16,'#e1e9b9','center');
      else for(let j=490;j<532;j+=9)line(c,j,y+7,j+6,y-7,'#98a880',3);
    }
    for(const y of [76,320])for(let x=575;x<609;x+=19){
      circle(c,x,y,7,'#163a30','#44725f');circle(c,x,y,3,'#316351');
    }
    for(let x=330;x<=413;x+=21)for(const y of [176,234]){
      box(c,x-8,y-7,17,14,'#17372f','#375b50');
      circle(c,x,y,4,'#2c5742');
    }
  }
  // Административно-жилой этаж комплекса №27, координаты с плана 1536×1024.
  function officePlan(c,security=false){
    if(!security){
    box(c,0,0,W,H,'#061819');
    box(c,8,50,624,306,null,'#28514e',2);
    for(let i=16;i<630;i+=16)line(c,i,51,i,355,'#0c2424');
    for(let j=64;j<355;j+=16)line(c,9,j,631,j,'#0c2424');
    c.save();
    c.translate(5,32);
    c.scale(.313,.313);
    }else{c.save();}
    const wall='#75b5a8',hall='#225550',room='#0d2828';
    function shape(path,fill=room,width=5,edge=wall){
      c.beginPath();
      for(let i=0;i<path.length;i+=2)c.lineTo(path[i],path[i+1]);
      c.closePath();c.fillStyle=fill;c.fill();
      c.lineWidth=width;c.strokeStyle=edge;c.stroke();
    }
    function rect(x,y,u,v,fill=room){box(c,x,y,u-x,v-y,fill,wall,5)}
    shape([55,127,284,127,284,146,411,146,411,127,594,127,594,107,752,107,752,128,836,128,836,107,918,107,918,71,1481,71,1481,247,1431,247,1431,359,1392,359,1392,445,1374,445,1374,545,1474,545,1474,634,1431,634,1431,587,1376,587,1376,650,1398,650,1398,702,923,702,923,766,1127,766,1127,925,979,925,979,1015,863,1015,863,925,717,925,717,849,102,849,102,731,68,731,68,664,95,664,95,539,51,539,51,442,87,442,87,286,55,286],hall,9);
    shape([55,127,284,127,284,297,193,297,193,283,55,283]);
    rect(284,146,411,297,'#174439');rect(411,127,594,297);
    shape([594,107,752,107,752,128,836,128,836,107,920,107,920,323,834,323,834,302,594,302]);
    line(c,834,322,834,357,wall,6);
    rect(920,71,1108,244);rect(1108,71,1285,244);rect(1285,71,1481,244);
    shape([130,323,162,323,162,332,470,332,470,463,130,463]);
    const gap='#061819';
    shape([509,338,796,338,796,422,645,422,645,462,509,462],gap);
    shape([836,388,869,388,869,359,963,359,963,280,1098,280,1098,316,998,316,998,435,862,435,862,524,836,524],gap);
    rect(1131,280,1392,316,gap);rect(998,316,1198,438);rect(1198,316,1392,438);
    rect(95,500,211,662);rect(251,500,555,662);
    shape([555,500,684,500,684,458,796,458,796,662,555,662]);
    shape([836,564,903,564,903,662,876,662,876,697,836,697],gap);
    rect(903,474,1132,662);rect(1132,474,1336,662);
    rect(103,705,262,849);rect(262,705,382,849);rect(382,705,540,849);
    shape([540,705,780,705,780,761,759,761,759,805,717,805,717,849,540,849]);
    shape([759,761,812,761,812,734,874,734,874,804,759,804],gap);
    rect(717,804,907,925);rect(950,766,1127,925);rect(863,964,979,1015);
    for(let x=736;x<890;x+=53){
      rect(x,807,x+50,845);line(c,x,807,x+50,845,wall,3);line(c,x,845,x+50,807,wall,3);
    }
    for(let y=810;y<=895;y+=12)line(c,953,y,1124,y,wall,3);
    line(c,1038,808,1038,897,wall,5);
    for(const [x,y,d] of [[227,297],[358,297],[519,297],[686,302],[1002,244],[1185,244],[1370,244],[1096,316,1],[1269,316,1],[159,500,1],[471,500,1],[642,500,1],[960,474,1],[1231,474,1],[154,662],[418,662],[675,662],[1026,662],[1243,662],[165,705,1],[286,705,1],[433,705,1],[601,705,1],[903,964],[924,964]]){
      line(c,x,y,x+25,y,hall,9);line(c,x,y,x,y+(d?20:-20),wall,3);
    }
    for(const [x,y] of [[470,404],[907,853],[950,899]])line(c,x,y,x,y+25,hall,10);
    line(c,1098,302,1098,315,hall,9);
    for(const [x,y,name,size=34] of [
      [168,208,'АРХИВ'],[348,183,'ОФИС',41],[502,214,'КАБИНЕТЫ',32],[757,208,'РАБОЧИЙ ЗАЛ'],
      [1014,147,'СПАЛЬНИ'],[1196,147,'СПАЛЬНИ'],[1383,147,'СПАЛЬНИ'],
      [1014,190,'1–8'],[1196,190,'9–16'],[1383,190,'17–24'],
      [300,398,'ПЕРЕГОВОРНАЯ'],[1098,380,'ДУШЕВЫЕ'],[1295,380,'ПРАЧЕЧНАЯ',30],
      [153,555,'МАЛАЯ',29],[153,595,'КУХНЯ',29],[403,580,'СТОЛОВАЯ'],[675,580,'КУХНЯ'],
      [1018,565,'ОТДЫХ'],[1234,565,'ИГРОВАЯ'],[182,779,'СЕРВЕРНАЯ',26],[322,779,'СКЛАД',31],
      [461,779,'ВЕНТИЛЯЦИЯ',24],[646,779,'ЭЛЕКТРОЩИТОВАЯ',23],[812,884,'ЛИФТЫ'],[1038,790,'ЛЕСТНИЦА',31],[921,991,'ВХОД']
    ])text(c,name,x,y,size,name==='ОФИС'?light:'#94c4b8','center');
    if(security){c.restore();return}
    haze(c,348,246,61,'60,255,140',.65);
    circle(c,348,246,33,null,'#4eaf84',4);
    circle(c,348,246,18,green,'#caffdd',4);
    // CAM 06, floor-plan coordinates. Sightline along the west corridor.
    c.save();
    c.translate(1380,692);
    const cyan='#82e4ff';
    shape([0,0,-94,-31,-94,4],'rgba(110,222,255,.32)',3,cyan);
    line(c,0,0,39,-31,cyan,4);
    line(c,39,-31,90,-31,cyan,4);
    circle(c,0,0,16,cyan,'#03161b',6);
    text(c,'CAM 06',108,-31,52,cyan);
    c.restore();
    // CAM 07 looks into the ventilation room from its upper-right corner.
    c.save();
    c.translate(519,712);
    shape([0,0,-83,19,-20,51],'rgba(110,222,255,.32)',3,cyan);
    line(c,0,0,19,37,cyan,4);line(c,19,37,19,152,cyan,4);line(c,19,152,8,152,cyan,4);
    circle(c,0,0,16,cyan,'#03161b',6);
    text(c,'CAM 07',0,188,52,cyan,'center');
    c.restore();
    c.restore();
    box(c,469,261,152,83,'#1b1111','#b5634c',2);
    text(c,'ДО ВЗРЫВА',545,280,18,'#ffc399','center');
  }
  function plan(c,k){
    if(k===8)return officePlan(c);
    const floor=layout[k];
    box(c,0,0,W,H,'#061819');
    for(let i=0;i<640;i+=20)line(c,i,51,i,354,'#0e2725');
    for(let i=55;i<355;i+=20)line(c,0,i,W,i,'#0e2725');
    box(c,8,55,624,296,null,'#33615b',2);
    if(k===7)yard(c);
    c.lineJoin='round';c.lineCap='butt';
    const paths=floor.aisles.concat(floor.routes);
    for(const [color,width] of [['#498277',28],['#123431',25]]){
      for(const path of paths){
        c.beginPath();c.moveTo(...path[0]);
        for(const pt of path.slice(1))c.lineTo(...pt);
        c.strokeStyle=color;c.lineWidth=width;c.stroke();
      }
    }
    c.setLineDash([6,7]);
    for(const path of floor.routes){
      c.beginPath();c.moveTo(...path[0]);for(const pt of path.slice(1))c.lineTo(...pt);
      c.strokeStyle=k===7?'#548279':'#31635a';c.lineWidth=1.35;c.stroke();
    }
    c.setLineDash([]);
    for(const args of floor.rooms)room(c,...args);
    for(const [[a,y],[b]] of floor.aisles){
      for(const x of [a,b])if(k!==7||x!==265||y!==205)line(c,x,y-14,x,y+14,'#498277',1.5);
    }
    if(k===7){
      for(let y of [106,304]){
        line(c,456,y,456,y+(y===106?24:-24),'#466c62',1.5);
        for(let x=463;x<=539;x+=9)line(c,x,y+(y===106?25:-25),x+4,y+(y===106?19:-19),'#608577',1.3);
      }
      for(let x=273;x<=293;x+=5)line(c,x,194,x,216,'#85b9a2',2);
      for(const y of [183,227]){
        line(c,551,y,573,y,'#bfce98',3);
        circle(c,551,y,3,'#e6ecae');
      }
      text(c,'ВЫХОД',591,164,13,sea,'center');
    }
    for(const [x,y] of [floor.routes[0][0],floor.routes[0].at(-1)]){
      box(c,x-14,y-14,28,28,'#0e322a',sea,2);
      if(k===7&&x>500){
       for(let j=-7;j<=7;j+=7){line(c,x+j-3,y-7,x+j+3,y,sea,2);line(c,x+j+3,y,x+j-3,y+7,sea,2)}
      }else for(let j=-9;j<=9;j+=4.5)line(c,x-9,y+j,x+9,y+j,sea,1.8);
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
  // От двери лестницы до развилок у столовой и комнаты отдыха.
  const stairs7=[[945,911],[928,911],[928,783],[897,783]];
  const routes7=[
    [[897,716],[815,716],[815,315]],
    [[897,680],[1355,680],[1355,455],[882,455],[882,544],[815,544],[815,315]],
    [[897,716],[815,716],[815,682],[231,682],[231,482],[108,482],[108,315]],
    [[897,716],[815,716],[815,682],[231,682],[231,482],[489,482],[489,315]]
  ].map(path=>{
    const door=[371,315],turn=path[path.length-1];
    const exit=turn[0]<door[0]?[[815,315],[815,528]]:[[108,315],[108,482],[296,482]];
    const points=[...stairs7,...path,door,...exit].map(([x,y])=>[5+x*.313,32+y*.313]);
    const route=track(points);
    route.door=route.nodes[stairs7.length+path.length][2];
    return route;
  });
  function officeFlight(c,route,e,now,rush){
    const reverse=e.special==='return'||e.special==='doubleBack',t=(now-e.due)*(reverse?-1:1),dark=e.type==='yin';
    // Последняя секунда подлёта и секунда после двери совпадают со звуком.
    const from=e.entry||0;
    const d=t<0?from+(route.door-from)*clamp(1+t)**1.55:
      route.door+(route.length-route.door)*(1-(1-clamp(t))**1.55);
    const [x,y]=pointAt(route,d),rgb=dark?'0,0,0':rush?'255,255,255':'255,239,153';
    c.save();c.lineCap='round';
    for(let i=14;i>0;i--){
      const b=reverse?d+3*i:d-3*(i-1);if(b<=0)continue;
      const a=Math.max(0,b-3);
      for(let j=1;j<route.nodes.length;j++){
        const lo=Math.max(a,route.nodes[j-1][2]),hi=Math.min(b,route.nodes[j][2]);
        if(hi>lo)line(c,...pointAt(route,lo),...pointAt(route,hi),'rgba('+rgb+','+(1-i/15)+')',5.4-i*.27);
      }
    }
    const pulse=clamp(1-Math.abs(t)*6);
    if(rush)haze(c,x,y,19+pulse*6,rgb,.32);
    haze(c,x,y,8+pulse*3,rgb,.78);
    circle(c,x,y,3.55+pulse*.45,dark?'#000':'#ffffed',dark?'#aabdc5':'#ffe176',1.5);
    if(pulse)line(c,117,125,125,125,dark?'#abb9c5':'#fff4ae',3);
    c.restore();
  }
  class Evac {
    constructor(seed=Math.random,mods={}){
      this.rush=!!mods.rush;
      this.ghost=!!mods.rhGhost;this.hideYang=mods.stealth||mods.noYang;
      const target=147+Math.floor(seed()*7),total=50+Math.floor(seed()*5), squad=Array.from({length:total},(_,i)=>i);
      this.total=total;
      this.stats={floor:-6,escaped:0,lost:0,alive:total,total,event:''};
      this.levels=[];
      this.cacheIndex=-1;
      this.random=seed;this.pass=null;
      const yin=mods.noYin?-1:seed()>.5?2:3;
      // По одному проходу на четырёх разных этажах. Общий счёт потерь прежний.
      const visits=this.rush?[seed()<.5?0:1,yin,4,5]:[yin];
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
        if(visits.includes(k)){
          const remaining=visits.length-visits.indexOf(k);
          current.waves.push(sweep(current,seed,Math.ceil((LOSSES-losses)/remaining)));
          losses+=current.filter(r=>r.missing).length;
        }
        // Оператор не входит в список эвакуируемых.
        const halt=this.rush?(k>=6?Math.ceil((LOSSES-losses)/(8-k)):0):yin<0?(k?Math.ceil((LOSSES-losses)/(8-k)):0):k<yin?(k===1?1:0):k===yin?0:Math.ceil((LOSSES-losses)/(8-k));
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
        if(last&&!current.waves.length)last.end=1;
        this.levels.push(current);
      }
      this.total=nextId;
      this.finalCount=squad.length;
    }
    meeting(progress,now,secondsPerFloor){
      const p=clamp(progress)*8,k=Math.floor(p),t=p-k;
      // Не переносим столкновение через лестницу на другой этаж.
      const window=2/secondsPerFloor;
      if(k<8&&(t+window>=1||this.levels[k].waves.some(a=>a.t<t+window&&a.t+.09>t)))return null;
      if(this.pass?.k===k&&now-this.pass.now<1.6)return null;
      const lanes=k===8?[[[108,315],[815,315]].map(([x,y])=>[5+x*.313,32+y*.313])]:layout[k].aisles;
      let best=null,width=0;
      // Ищем свободный отрезок коридора с учётом движения людей до встречи.
      const people=[];
      if(k<8)for(const r of this.levels[k]){
        if(r.end<t||r.dead<=t||r.start>t+window)continue;
        for(let i=0;i<=6;i++){
          const at=t+i*window/6;
          if(at>=r.start&&at<r.end&&at<r.dead)people.push(locate(r,at));
        }
      }
      for(const [[a,y],[b]] of lanes){
        const lo=Math.min(a,b)+9,hi=Math.max(a,b)-9;
        const occupied=people.filter(q=>Math.abs(q[1]-y)<28).map(q=>q[0]).sort((a,b)=>a-b);
        let x=lo;
        for(const stop of [...occupied,hi+28]){
          const end=Math.min(stop-28,hi);
          if(end-x>width){width=end-x;best=[x,end,y]}
          x=Math.max(x,stop+28);
          if(x>=hi)break;
        }
      }
      if(width<100)return null;
      const [x0,x1,y]=best,center=[(x0+x1)/2,y];
      return {k,left:track([[x0,y],center]),right:track([[x1,y],center])};
    }
    passYang(progress,now,secondsPerFloor){
      if(this.hideYang)return;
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
      this.inset75=null;
      // Сбрасываем только графику. Люди, маршруты и потери остаются прежними.
      this.cacheIndex=-1;
      this.cache=null;
      markers.clear();
    }
    officeAttack(e){
      if(e.combo){
        // Подходы с разных сторон двери. При развороте сохраняем тот же коридор.
        this.officeEpisode=e;
        this.officeRoute=routes7[e.combo==='double'?1:2];
        if(e.whiteAt){
          // На лестнице оба маркера видны, затем расходятся на развилке.
          this.darkFlight={...e,entry:169};
          this.whiteFlight={type:'yang',due:e.whiteAt,entry:219};
        }
        this.whiteRoute=routes7[0];
        return;
      }
      if(e.special==='return'&&this.officeEpisode?.special==='bounce'){
        this.officeEpisode=e;return;
      }
      // Не повторять предыдущий путь даже при двух разных аномалиях.
      const options=routes7.filter(p=>p!==this.officeRoute);
      this.officeRoute=options[Math.floor(this.random()*options.length)];
      this.officeEpisode=e;
    }
    comboPlan(c,e,now,final){
      if(this.officeEpisode!==e)this.officeAttack(e);
      c.save();
      if(!final){
        // Врезка не меняет этаж толпы или счётчики эвакуации.
        this.inset75??=layer(8);
        c.translate(324,136);c.scale(.66,.66);
        box(c,0,0,470,326,'#061819','#ffbb77',4);
        if(this.inset75)c.drawImage(this.inset75,0,40,466,321,2,2,466,321);
        text(c,'−07 / ОФИС',458,303,21,'#ffce87','right');
      }
      const show=(route,flight)=>{
        const rev=flight.special==='doubleBack';
        const dark=flight.type==='yin';if(this.ghost&&!dark)return;
        const dt=now-flight.due;
        if(dt>=-1&&dt<1){officeFlight(c,route,flight,now,true);return}
        if(dt>=1)return;
        const initial=dark?2:34;
        const end=rev?route.length:e.whiteAt?initial+(flight.entry-initial)*clamp((now-e.since)/(flight.due-1-e.since)):0;
        const [x,y]=pointAt(route,end);
        haze(c,x,y,12,dark?'0,0,0':'255,255,255',.87);
        circle(c,x,y,3.8,dark?'#020407':'#fff',dark?'#90b8ce':'#f9d776',2);
        if(rev)text(c,'↶',x+23,y+8,30,'#ffe394','center');
      };
      show(this.officeRoute,e.whiteAt?this.darkFlight:e);
      if(e.whiteAt)show(this.whiteRoute,this.whiteFlight);
      c.restore();
    }
    draw(canvas,progress,remaining,now,episode=null,backdrop=null,fusion=null,reverse=null){
      const c=canvas.getContext('2d');
      const p=clamp(Number(progress)||0)*8;
      const k=Math.floor(p),t=p-k,final=k===8,floor=final?-7:k-6;
      if(k!==this.cacheIndex){
        this.cache=layer(k);
        this.cacheIndex=k;
        // План этажа меняется только при переходе и при восстановлении контекста.
        if(backdrop&&this.cache)backdrop.getContext('2d').drawImage(this.cache,0,0);
        const plate=this.cache;
        const drop=()=>{if(this.cache===plate)this.invalidateGraphics()};
        plate?.addEventListener?.('contextlost',drop);
        plate?.addEventListener?.('contextrestored',drop);
      }
      c.save();
      c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
      if(backdrop&&this.cache)c.clearRect(0,0,W,H);
      else if(this.cache)c.drawImage(this.cache,0,0);
      else plan(c,k);
      const registered=final?this.total:this.levels[k].registered;
      let escaped=0,lost=0,event='',alarm=yellow,injured=0;
      if(final){
        escaped=this.finalCount;
        lost=this.total-escaped;
        if(episode&&!episode.combo&&!((this.hideYang||this.ghost)&&episode.type==='yang')&&now>=episode.due-1&&now<episode.due+1){
          if(this.officeEpisode!==episode)this.officeAttack(episode);
          officeFlight(c,this.officeRoute,episode,now,this.rush);
          const dark=episode.type==='yin';
          event=(dark?'ИНЬ':'ЯН')+(Math.abs(now-episode.due)<.2?' • У ДВЕРИ':' • ПРОЛЁТ');
          alarm=dark?red:yellow;
        }
        const seconds=Math.max(0,Math.ceil(remaining||0));
        text(c,pad(Math.floor(seconds/60))+':'+pad(seconds%60),545,318,43,seconds<=10?'#ff6657':'#ffd09d','center');
      }else{
        const list=this.levels[k];
        lost=registered-list.length;
        if(k===4&&t<.14){ event='ГАЗ НА −04'; }
        for(const a of list.waves){
          const elapsed=t-a.t;
          if(elapsed<0||elapsed>.09)continue;
          event='ИНЬ • НЕТ СВЯЗИ';alarm=red;
          drawPass(c,a.route,elapsed/a.span,true,this.rush);
        }
        if(k===7)for(const r of list)if(t>=r.end&&r.dead===Infinity)escaped++;
        const icons=[],trails=new Map();
        // Only the rendered path rewinds. Real evacuation, casualties and AI always use locate(r,t).
        const age90=this.rush&&reverse?.floor===k?now-reverse.at:-1;
        const offset90=u=>u<=0||u>=5.6?0:Math.sin(Math.PI*u/5.6)**2;
        for(const {r,pos:actual,side,lag} of crowd(list,t)){
          const reverse90=age90>0&&age90<5.6&&(r.id+reverse.salt)%11<3&&t<r.dead&&!(t>=r.yellow&&t<r.recovery);
          const span90=reverse90?Math.min(136,r.len*.24)*Math.min(1,Math.max(0,(Math.min(r.end,r.dead)-t)/.06))*(r.id%3+5)/7:0;
          const pos=reverse90?locate(r,t,span90*offset90(age90)):actual;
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
          const [tx,ty]=reverse90?locate(r,Math.max(r.start,t-.005),span90*offset90(age90-.26)):locate(r,Math.max(r.start,t-.015));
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
        if(!this.ghost&&age>=0&&age<1.6&&alarm!==red){
          drawPass(c,this.pass.route,age/.58,false,this.rush);
          event='ЯН • ПРОЛЁТ';alarm=yellow;
        }
      }
      if(episode?.combo){
        this.comboPlan(c,episode,now,final);
        event='';
      }
      if(fusion&&fusion.path.k===k&&fusion.deadline===null){
        const q=clamp((now-fusion.since)/(fusion.contact-fusion.since))**1.75;
        const {left,right}=fusion.path;
        const [x,y]=pointAt(left,left.length);
        haze(c,x,y,18+q*45,'255,42,18',q*.58);
        drawPass(c,left,q,true,true,final);
        if(!this.ghost)drawPass(c,right,q,false,true,final);
        event='';
      }
      const alive=registered-lost-escaped;
      Object.assign(this.stats,{floor,office:final?1:0,escaped,lost,alive,total:registered,event});
      text(c,'ЭТАЖ '+(floor<0?'−':'')+pad(Math.abs(floor)),17,24,25,light);
      for(let i=0;i<8;i++){
        box(c,156+i*15,17,11,12,i<k?'#42796a':i===k?green:'#213f38');
      }
      const info=final?'ЭВАКУАЦИЯ ЗАВЕРШЕНА':k===7?'К ВЫХОДУ':'ПОДЪЁМ НА '+(floor<-1?'−':'')+pad(Math.abs(floor+1));
      if(!event&&!final)text(c,layout[k].name,352,24,16,'#8dc6b4','center');
      text(c,event||info,622,24,22,event?alarm:sea,'right');
      const counts=[[final?'В ОФИСЕ':'В ПУТИ',final?1:alive,green],['ПОТЕРИ',lost,red],['ВЫШЛИ',escaped,sea]];
      for(let i=0;i<3;i++){
        const [label,num,color]=counts[i],x=21+211*i;
        if(i)line(c,x-18,374,x-18,406,'#32564c',1.5);
        if(i===2){
          line(c,x-5,390,x,396,color,3);
          line(c,x,396,x+10,383,color,3);
        }else if(!final||i)circle(c,x,390,5.7,color);
        text(c,label,x+16,391,21,'#a2c9bd');
        text(c,pad(num),x+184,391,27,color,'right');
      }
      c.restore();
      return this.stats;
    }
  }
  Evac.drawSecurityPlan=c=>officePlan(c,true);
  window.Evac=Evac;
})();
