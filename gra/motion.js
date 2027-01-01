// Ruch: każdy zawodnik ma własny cel, tempo i moment decyzji. Piłkę zawsze ktoś prowadzi albo leci ona po torze.
const MX=105, MY=68; // metry
const dist=(a,b)=>Math.hypot((a.x-b.x)*MX,(a.y-b.y)*MY);
const LINE=i=>i===0?0:i<5?1:i<8?2:3;
const isMe=p=>!p.t&&p.i===XI[S.p.pos];
const mkMen=M=>[0,1].map(t=>FORM.map(([x,y],i)=>({t,i,x:t?1-x*.6:x*.6,y:t?1-y:y,vx:0,vy:0,tx:t?1-x*.6:x*.6,ty:t?1-y:y,next:0,sp:.085+R()*.045,ag:2.5+R()*3.5,pace:.6,ph:R()*9,num:(n=>!t&&i!==XI[S.p.pos]&&n===S.p.num?n+20:n)((t?M.opps:M.mates)[i]?.num||i+1)})));
const all=()=>L.men[0].concat(L.men[1]);
const near=(t,pt,skip)=>L.men[t].filter(p=>p.i&&p!==skip).sort((a,b)=>dist(a,pt)-dist(b,pt));
const setT=(p,u,v)=>{p.tx=p.t?1-u:u;p.ty=p.t?1-v:v;};
function leg(to,o={}){const f={...(L.legs.length?L.legs.at(-1).end||L.ball:L.ball)};L.legs.push({f,to,path:o.path,d:o.d||.22+dist(f,to)/62,t:0,stop:o.stop||1,man:to.i!=null?to:null,end:to,fn:o.fn});L.own=null;}
function flyTo(...a){L.legs=[];leg(...a);}

/* decyzja pojedynczego zawodnika */
function think(p,now){
  const [fu,fv]=FORM[p.i],b=L.ball,bu=p.t?1-b.x:b.x,bv=p.t?1-b.y:b.y,ln=LINE(p.i),j=k=>(R()-.5)*2*k;
  p.next=now+500+R()*1500;p.pace=.45+R()*.4;
  if(L.kick>0||['pre','half','end'].includes(L.ph)){setT(p,fu*.6+j(.012),fv+j(.02));p.pace=L.kick>0?.9:.25;p.next=now+900+R()*2600;return;}
  if(!p.i){setT(p,.035+.05*bu+j(.006),.5+(bv-.5)*.24+j(.012));p.next=now+250+R()*500;return;}
  const att=L.own?L.own.t===p.t:(L.pos?0:1)===p.t;
  let u=fu+(bu-.5)*[0,.28,.34,.2][ln],v=fv+(bv-fv)*[0,.16,.22,.1][ln];
  if(L.own===p){setT(p,Math.min(.9,bu+.05+R()*.1),cl(bv+j(.16),.06,.94));p.pace=.55+R()*.35;p.next=now+400+R()*700;return;}
  if(att){const r=R();
    if(ln===3){if(r<.34){u=Math.max(u,bu+.14)+R()*.12;v+=j(.16);p.pace=1.25;}else if(r<.6){u-=.1;v+=(bv-v)*.45;p.pace=.8;}else{u+=j(.05);v+=j(.07);p.pace=.35;}}
    else if(ln===2){if(r<.5){const a=R()*6.3;u=bu+Math.cos(a)*.13;v=bv+Math.sin(a)*.2;p.pace=.95;}else if(r<.68){u+=.2;p.pace=1.2;}else{u+=j(.06);v+=j(.08);}}
    else{if((p.i===1||p.i===4)&&r<.3){u+=.26;v=fv<.5?.07:.93;p.pace=1.2;}else{u+=j(.03);v+=j(.05);p.pace=.4;}}
  }else{const q=near(p.t,b).indexOf(p);
    if(q===0){setT(p,bu-.012,bv);p.pace=1.2;p.next=now+160+R()*160;return;}
    if(q===1){setT(p,bu-.075,bv+(.5-bv)*.25+j(.03));p.pace=1;p.next=now+300+R()*300;return;}
    if(ln<3&&R()<.75){const o=near(1-p.t,{x:p.t?1-u:u,y:p.t?1-v:v})[0],ou=p.t?1-o.x:o.x,ov=p.t?1-o.y:o.y;u=u*.45+(ou-.03)*.55+j(.015);v=v*.45+ov*.55+j(.02);p.pace=.7+R()*.4;p.next=now+300+R()*800;}
    else{u+=j(.05);v+=j(.08);}
  }
  setT(p,cl(u,.1,.95),cl(v,.04,.96));
}
function passNow(){const o=L.own,dir=o.t?-1:1;const c=L.men[o.t].filter(p=>p!==o&&(p.i||R()<.05)).map(p=>{const d=dist(p,o),m=near(1-o.t,p)[0];return [p,(p.x-o.x)*dir*38-Math.abs(d-17)*.9+Math.min(8,dist(m,p))*1.6+R()*16];}).sort((a,b)=>b[1]-a[1])[0][0];flyTo(c);}
/* oba zespoły reagują na zmianę posiadania w różnym momencie */
function giveBall(t){L.pos=t?0:1;if(L.own&&L.own.t===t)return;const p=near(t,L.ball)[0];if(dist(p,L.ball)<4){L.own=p;L.legs=[];}else flyTo(p);for(const q of all())q.next=Math.min(q.next,performance.now()+R()*900);}

/* ustawienia pod konkretną akcję: a = partnerzy, d = obrońcy, run = kto i dokąd wbiega */
const LAY={
 sam:{a:[[.82,.7],[.73,.27],[.68,.62]],d:[[.79,.42],[.785,.6],[.73,.33],[.7,.72]],run:[.91,.63],gx:.945},
 pole:{a:[[.88,.6],[.8,.3],[.78,.66]],d:[[.875,.4],[.89,.55],[.84,.5],[.82,.66]],run:[.92,.57]},
 szesn:{a:[[.8,.8],[.84,.33],[.7,.3]],d:[[.84,.47],[.86,.58],[.83,.38],[.79,.68]],run:[.9,.74]},
 skrz:{a:[[.83,.5],[.8,.68],[.66,.36]],d:[[.77,.17],[.86,.44],[.86,.6],[.78,.4]],run:[.91,.46]},
 kon:{a:[[.88,.52],[.84,.66],[.78,.4]],d:[[.86,.26],[.91,.44],[.88,.6],[.82,.48]],run:[.915,.58]},
 kontra:{a:[[.66,.2],[.67,.74],[.5,.6]],d:[[.75,.4],[.76,.6],[.56,.3],[.54,.7]],run:[.85,.26]},
 wolny:{a:[[.86,.62],[.85,.36],[.7,.6]],d:[[.88,.6],[.87,.34],[.86,.5]],run:[.92,.6],wall:4},
 rozg:{a:[[.7,.42],[.68,.8],[.64,.18]],d:[[.745,.46],[.75,.62],[.72,.28],[.61,.52]],run:[.87,.4]},
 dyst:{a:[[.82,.46],[.78,.82],[.77,.22]],d:[[.79,.51],[.84,.42],[.84,.62],[.81,.3]],run:[.91,.5]},
 roznyA:{a:[[.92,.42],[.91,.58],[.86,.5]],d:[[.93,.44],[.92,.52],[.9,.6],[.94,.55]],run:null},
 poj1:{a:[[.8,.5],[.78,.7],[.62,.42]],d:[[.735,.27],[.85,.44],[.85,.6],[.79,.4]],run:null},
 poj2:{a:[[.68,.75],[.6,.2],[.52,.6]],d:[[.69,.46],[.72,.66],[.6,.3],[.58,.74]],run:null},
 poj3:{a:[[.88,.6],[.82,.32],[.8,.6]],d:[[.9,.46],[.9,.58],[.85,.36],[.84,.66]],run:null},
 poj4:{a:[[.66,.42],[.62,.8],[.6,.16]],d:[[.55,.5],[.74,.6],[.73,.36],[.6,.66]],run:null},
 wypr:{a:[[.62,.4],[.58,.86],[.46,.2]],d:[[.4,.36],[.66,.46],[.67,.62],[.62,.8]],run:[.8,.36]},
 wykop:{a:[[.5,.14],[.56,.52],[.5,.86]],d:[[.6,.2],[.64,.5],[.62,.7],[.4,.45]],run:[.74,.16]}};
function scene(){const id=L.id,D=MOM[id],[x,y]=D.l,pi=XI[S.p.pos],j=k=>(R()-.5)*2*k,A=L.men[0],B=L.men[1];L.tg=new Map();L.legs=[];L.dr=null;L.froz=0;L.runP=null;
  const put=(p,a,b)=>{L.tg.set(p,[cl(a,.01,.99),cl(b,.03,.97)]);};const me=A[pi];
  const lay=LAY[id];L.ball0={x:x+.014,y:y+.012};
  if(D.pen){const lf=id==='karnyB',q=[...A,...B].filter(p=>p.i&&p!==me&&!(lf&&p===B[9])).sort(()=>R()-.5);q.forEach((p,k)=>put(p,(lf?.21:.76)+j(.035),.1+k/q.length*.8+j(.02)));put(B[0],lf?.95:.99,.5+j(.012));put(A[0],lf?.012:.05,.5);
    if(lf){put(B[9],.15,.5);L.ball0={x:.115,y:.5};}else{put(me,.86,.485);L.ball0={x:.885,y:.5};}}
  else if(lay){const ms=[9,8,10,7,6,5].filter(i=>i!==pi);A.forEach(p=>{const[u,v]=FORM[p.i];put(p,p.i?u*.55+x*.42+j(.03)-.08:.05,p.i?v+j(.05):.5);});B.forEach(p=>{const[u,v]=FORM[p.i];put(p,1-(p.i<5?.2:.38)-u*.12-(1-x)*.25+j(.03),1-v+j(.06));});
    // partner zajmuje najbliższe pasujące miejsce
    const free=ms.slice(0,5);lay.a.forEach((s,k)=>{const n=free.sort((a,b)=>Math.abs(FORM[a][1]-s[1])-Math.abs(FORM[b][1]-s[1])).shift();put(A[n],s[0]+j(.022),s[1]+j(.035));if(!k&&lay.run)L.runP={p:A[n],x:lay.run[0]+j(.015),y:lay.run[1]+j(.04)};});
    [2,3,1,4].slice(0,lay.d.length).forEach((i,k)=>put(B[i],lay.d[k][0]+j(.018),lay.d[k][1]+j(.03)));
    if(lay.wall){const dx=(1-x)*MX,dy=(.5-y)*MY,l=Math.hypot(dx,dy);for(let k=0;k<lay.wall;k++){const o=(k-1.5)*1.5-1.2;put(B[[4,5,6,7][k]],x+(dx/l*9.2-dy/l*o)/MX,y+(dy/l*9.2+dx/l*o)/MY);}}
    put(B[0],lay.gx||.968,.5+(y-.5)*.12+j(.026));}
  else{A.forEach(p=>{const[u,v]=FORM[p.i];put(p,p.i?.06+u*.5+j(.03):.03,v+j(.05));});B.forEach(p=>{const[u,v]=FORM[p.i];put(p,p.i?1-u*.95-.02+j(.05):.95,1-v+j(.06));});
    const bx=id==='obr2'?.24:id==='wrzut'||id==='obr3'?.13:x+.07,by=id==='wrzut'||id==='obr3'?.1:y+j(.03);put(B[9],bx+.008,by);L.ball0={x:bx,y:by};if(id==='wrzut'||id==='obr3'){put(B[8],.1,.58);put(B[10],.11,.46);}}
  put(me,D.pen?L.tg.get(me)[0]:x,D.pen?L.tg.get(me)[1]:y);L.duel=D.duel?newDuel(id):null;if(L.duel){const m=L.duel.man;if(LAY[id]){L.tg.set(B[2],L.tg.get(m));put(m,x+.032,y+.028);}else put(m,x+(id==='poj7'?.1:.034),y+.03);}
  for(const p of all()){p.pace=1.9+R()*.9;p.next=0;}L.own=null;flyTo({...L.ball0},{d:.55});}

/* jeden krok czasu */
function move(dt,now){
  if(L.pause)return;const mom=L.ph==='mom',f=spd();if(!mom)dt*=f;if(L.kick>0)L.kick-=dt;
  for(const p of all()){
    if(L.froz&&!(L.dive&&p===L.dive.p))continue;
    if(L.dive&&p===L.dive.p){p.tx=L.dive.x;p.ty=L.dive.y;p.pace=3.4;}
    else if(L.tg){if(now>p.next){const g=L.tg.get(p);if(g){const s=L.res?.018:.004;p.tx=g[0]+(R()-.5)*s;p.ty=g[1]+(R()-.5)*s*1.6;}p.next=now+400+R()*1100;}}
    else if(now>p.next)think(p,now);
    let dx=(p.tx-p.x)*MX,dy=(p.ty-p.y)*MY;const d=Math.hypot(dx,dy)||1,mv=p.sp*MX*p.pace*(L.tg?1.5:1),sp=Math.min(mv,d*3.2);dx=dx/d*sp;dy=dy/d*sp;
    if(!L.tg)for(const q of L.men[p.t])if(q!==p){const e=dist(p,q);if(e<4&&e>.01){dx+=(p.x-q.x)*MX/e*(4-e)*1.3;dy+=(p.y-q.y)*MY/e*(4-e)*1.3;}}
    const k=Math.min(1,dt*p.ag*(L.tg?2:1));p.vx+=(dx-p.vx)*k;p.vy+=(dy-p.vy)*k;p.x=cl(p.x+p.vx*dt/MX,.008,.992);p.y=cl(p.y+p.vy*dt/MY,.02,.98);
  }
  const b=L.ball,g=L.legs[0];
  if(g){g.t=Math.min(g.stop,g.t+dt/g.d*(g.path?1.4-.8*g.t:1));const e=g.to,t=g.t;if(g.path){const q=bez(g.path,t);b.x=q.x;b.y=q.y;}else{b.x=g.f.x+(e.x-g.f.x)*t;b.y=g.f.y+(e.y-g.f.y)*t;}b.h=g.path?Math.sin(Math.PI*Math.min(1,t))*(g.path.lift||0):Math.sin(Math.PI*t)*Math.min(1,dist(g.f,e)/40);
    if(g.t>=g.stop){L.legs.shift();if(L.legs[0])L.legs[0].f={x:b.x,y:b.y};else if(g.man&&!L.tg){L.own=g.man;L.pos=g.man.t?0:1;g.man.next=0;L.passAt=now+(350+R()*1300)/f;}g.fn?.();}}
  else if(L.own){const o=L.own,s=Math.hypot(o.vx,o.vy)||1;b.h=0;b.x+=(o.x+o.vx/s*.011-b.x)*Math.min(1,dt*14);b.y+=(o.y+o.vy/s*.017-b.y)*Math.min(1,dt*14);if(L.ph==='run'&&!L.tg&&!(L.kick>0)&&now>L.passAt)passNow();}
}
/* kamera: w grze jedzie za piłką na całą szerokość, w akcji kadruje piłkę, bramkę i partnerów */
function camera(W,H,dt){const C=L.cam,b=L.ball;let z=W/72,x=b.x*MX,y=MY/2,first=!C.z;
  if(L.ph==='mom'){const q=L.ball0,up=q.x>.45||LAY[L.id],P=[q,{x:up?1.055:-.055,y:.42},{x:up?1:0,y:.58}];
    if(L.runP)P.push(L.runP);if(up&&MOM[L.id].dr&&MOM[L.id].dr!=='s'&&L.tg)for(const [p,t] of L.tg)if(!p.t&&p.i&&t[0]>q.x-.05)P.push({x:t[0],y:t[1]});
    const a=P.map(p=>p.x*MX),e=P.map(p=>p.y*MY),x0=Math.min(...a)-(up?6:0),x1=Math.max(...a)+(up?0:6),y0=Math.min(...e)-4,y1=Math.max(...e)+4;z=Math.min(H/(x1-x0),W/(y1-y0),12.5);x=up?x1-H/z/2:x0+H/z/2;y=(y0+y1)/2;}
  if(L.play){z=W/54;y=b.y*MY;}
  const h=H/z/2,w=W/z/2,T=6.5;x=h*2>MX+2*T?MX/2:cl(x,h-T,MX+T-h);y=w*2>MY+5?MY/2:cl(y,w-2.5,MY+2.5-w);
  const k=first?1:Math.min(1,dt*4.5);C.z+=(z-C.z)*k;C.x+=(x-C.x)*k;C.y+=(y-C.y)*k;return C;}

/* ---------- rysowanie toru ---------- */
/* Rysunek gracza: surowa linia. Prawdziwy lot liczą arc() i flight(). */
function fit(raw){const a={x:L.ball0.x,y:L.ball0.y};let pts=[a,...raw.filter((p,i)=>i===raw.length-1||dist(p,a)>1.2)],shot=null;
  for(let i=1;i<pts.length;i++)if(pts[i].x>=1){const p=pts[i-1],q=pts[i],k=(1-p.x)/((q.x-p.x)||1);const y=p.y+(q.y-p.y)*k;pts=[...pts.slice(0,i),{x:1,y}];shot=y;break;}
  const drawn=pts.length;const e=pts.at(-1);
  // linia urwana tuż przed bramką: piłka leci dalej prosto w tym samym kierunku
  if(shot==null&&(1-e.x)*MX<3.5&&pts.length>1){let k=pts.length-2;while(k>0&&dist(pts[k],e)<2)k--;const q=pts[k],dx=e.x-q.x;if(dx>0){const y=e.y+(e.y-q.y)/dx*(1-e.x);if(Math.abs(y-.5)<.16){pts.push({x:1,y});shot=y;}}}
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+dist(pts[i-1],pts[i]));const b=pts.at(-1),l=dist(a,b)||1;
  // długość i zygzak liczone na punktach co ~1,5 m, żeby drżenie palca nie psuło szansy
  const sm=[a];for(const p of pts)if(dist(p,sm.at(-1))>1.5)sm.push(p);if(dist(sm.at(-1),b)>.3)sm.push(b);let len=0,cv=0;const dx=(b.x-a.x)*MX,dy=(b.y-a.y)*MY;
  for(let i=1;i<sm.length;i++){len+=dist(sm[i-1],sm[i]);cv=Math.max(cv,Math.abs((sm[i].x-a.x)*MX*-dy+(sm[i].y-a.y)*MY*dx)/l/l);}
  return {a,b,pts,cum,drawn,tot:cum.at(-1)||1,cv,ex:Math.max(0,len/l-1),l,shot};}
/* Kopnięta piłka skręca tylko w jedną stronę, więc z rysunku zostaje kierunek, cel i jeden łuk (najlepiej dopasowany). */
function arc(g,e=g.b,bend=1){const a=g.a,dx=(g.b.x-a.x)*MX,dy=(g.b.y-a.y)*MY,l=Math.hypot(dx,dy)||1;let n=0,m=0;
  for(let i=1;i<20;i++){const t=i/20,p=bez(g,t),w=2*t*(1-t);const o=((p.x-a.x)*MX*-dy+(p.y-a.y)*MY*dx)/l;n+=o*w;m+=w*w;}
  const h=cl(n/m,-l*.55,l*.55)*bend,ex=(e.x-a.x)*MX,ey=(e.y-a.y)*MY,k=Math.hypot(ex,ey)||1,c={x:a.x+(ex/2-ey/k*h)/MX,y:a.y+(ey/2+ex/k*h)/MY};
  const pts=[],cum=[0];for(let i=0;i<=28;i++){const t=i/28,u=1-t;pts.push({x:u*u*a.x+2*u*t*c.x+t*t*e.x,y:u*u*a.y+2*u*t*c.y+t*t*e.y});if(i)cum.push(cum[i-1]+dist(pts[i-1],pts[i]));}
  return {a,b:e,pts,cum,tot:cum.at(-1)||1,l:k,cv:Math.abs(h)/2/k};}
const gauss=()=>Math.sqrt(-2*Math.log(1-R()))*Math.cos(6.2832*R());
/* Odchylenie w metrach: rośnie z odległością i rotacją, maleje z umiejętnościami i energią. */
const spread=(g,shot)=>{const k=S.p.sk;return g.l*(.012+(100-(shot?(k.STR+k.TEC)/2:(k.POD+k.TEC)/2))/100*.055)*(1+arc(g).cv*1.5)*(S.en<35?1.3:1);};
/* Lot zgodny z wynikiem akcji r; może zmienić r, gdy piłka minie słupek. */
function flight(g,r,j){const shot=j.k==='s',sd=spread(g,shot);let y=g.b.y+cl(gauss(),-2,2)*sd/MY,x=1;const side=g.b.y<.5?-1:1;
  if(shot){if(r.ok)y=cl(y,.449,.551);else if(r.wide)y=.5+side*Math.max(.068,Math.abs(g.b.y-.5)+(y-g.b.y)*side);else if(r.post)y=.5+side*.0605;
    else if(r.v==='obrona'&&Math.abs(y-.5)>.062){r.wide=1;y=.5+Math.sign(y-.5)*Math.max(.07,Math.abs(y-.5));r.x='The ball drifts away and past the post.';}}
  else{const m=r.ok?.8:1.7;y=cl(g.b.y+(y-g.b.y)*m,.015,.985);x=cl(g.b.x+cl(gauss(),-2,2)*sd*m/MX,.01,.985);}
  const f=arc(g,{x,y},.85+R()*.3);f.lift=shot?cl((f.l-9)/22,.08,.75):f.l>26?cl(f.l/38,.6,1.3):.06;return f;}
const bez=(g,t)=>{const d=t*g.tot;let i=1;while(i<g.cum.length-1&&g.cum[i]<d)i++;const p=g.pts[i-1],q=g.pts[i],k=cl((d-g.cum[i-1])/((g.cum[i]-g.cum[i-1])||1),0,1);return {x:p.x+(q.x-p.x)*k,y:p.y+(q.y-p.y)*k};};
const xgAt=p=>{const dx=(1-p.x)*MX,dy=(p.y-.5)*MY,d=Math.hypot(dx,dy);return .6*Math.exp(-Math.max(0,d-6)/13)*(.35+.65*dx/Math.max(d,.1));};
/* szansa samego strzału: z dystansu i z ostrego kąta mniejsza, ale dobry strzał zawsze ma sens */
const shotAt=p=>{const dx=(1-p.x)*MX,d=Math.hypot(dx,(p.y-.5)*MY);return .74*Math.exp(-Math.max(0,d-8)/18)*(.4+.6*dx/Math.max(d,.1));};
function judge(g){const M=L.M,pen=MOM[L.id].pen,sh=g.shot!=null,sk=S.p.sk,B=L.men[1],gk=B[0],F=arc(g);let bl=0,at=null;
  for(const p of B.slice(1)){let m=99,mt=0;for(let t=.1;t<=(sh?.97:.9);t+=.04){const d=dist(bez(F,t),p);if(d<m){m=d;mt=t;}}const w=sh?(m<.9?.5:m<1.7?.18:0):m<.9?.6:m<1.9?.32:m<3?.1:0;if(w){bl=1-(1-bl)*(1-w*(!sh&&g.l>30?.5:1));if(!at||w>at.w)at={w,t:mt};}}
  const cv=g.cv=F.cv,curve=cl((1-cv*1.7*(1.35-sk.TEC/100))*Math.exp(-Math.max(0,g.ex-F.tot/F.l+.94)*1.6),.03,1),mods=drawMods(M);
  const md=MOM[L.id].dr;if(sh&&md==='p')return {k:'x',p:0,l:'You have to pass here'};if(!sh&&md==='s')return {k:'x',p:0,l:'You have to shoot here'};
  if(sh){const e=Math.abs(g.b.y-.5)/.06;if(e>1)return {k:'s',p:.01,wide:1,l:'Wide of the goal'};const dk=Math.min(1,Math.abs(g.b.y-(gk.y+(g.cv>.1?(g.b.y>gk.y?-.008:.008):0)))/.055),s=g.cv>.06?(sk.STR+sk.TEC)/2:sk.STR,edge=e>.9?.85:1;
    if(pen)return {k:'s',p:cl(((.46+.4*dk)*edge+((s+sk.MEN)/2-60)*.0035+mods)*curve,.02,.93),edge:edge<1,l:g.ex>.35?"The ball can't bend like that":edge<1?'Right by the post, risky':dk<.4?'Close to the keeper':'Shot'};
    return {k:'s',p:cl((shotAt(g.a)*(.45+.8*dk)*edge+(s-(M.sO*.94+3))*.006+mods)*curve*(1-bl),.02,.9),at,bl,edge:edge<1,l:bl>.45?'Defender in the way':g.ex>.35?"The ball can't bend like that":edge<1?'Right by the post, risky':dk<.35?'Straight at the keeper':g.cv>.06?'Curled shot':'Shot'};}
  const R0=L.runP;let best=null;for(const p of L.men[0]){if(isMe(p)||!p.i)continue;const d=dist(p,g.b);if(!best||d<best.d)best={d,p};if(R0&&R0.p===p){const r=dist(R0,g.b);if(r-1<best.d)best={d:Math.max(0,r-1),p,run:1};}}
  if(best.d>10)return {k:'p',p:.04,at,bl,man:best.p,q:0,l:'Nobody is there'};
  const gd=dist(gk,g.b)<6?.45:1,s=(sk.POD*2+sk.TEC*(g.cv>.06?1:0)+sk.MEN*(g.cv>.06?0:1))/3,p=cl((.97-g.l/130-Math.max(0,best.d-1.5)*.055)*curve*(1-bl)*gd+(s-(M.sO*.94+3))*.006*(1-bl)+mods,.03,.96),
    q=cl(xgAt(g.b)*1.15+(best.run?.12:0)+(M.sM-M.sO)*.006,.02,.75);
  return {k:'p',p,q,man:best.p,run:best.run,at,bl,n:M.mates[best.p.i].n,l:bl>.45?'Defender may cut it out':g.ex>.35?"The ball can't bend like that":best.run?'Pass into space':'Pass'};}
