// Akcje poza decyzjami gracza: gole i groźne strzały powstają z rozegrania na boisku.
// Współrzędne u,v liczone są z punktu widzenia atakującej drużyny (u=1 to bramka rywala).
const pt=(t,u,v)=>t?{x:1-u,y:1-v}:{x:u,y:v};
const toU=(t,p)=>t?{u:1-p.x,v:1-p.y}:{u:p.x,v:p.y};
const plNm=p=>(p.t?L.M.opps:L.M.mates)[p.i].n;
const spd=()=>L.ph==='mom'?1:L.play?(L.skip?1.8:1+((L.sp||1)-1)*.45):L.skip?2.6:1+((L.sp||1)-1)*.45;
/* res: gol, obrona, obok, nad, slupek, blok; cb(tekst) wywołuje się, gdy piłka dotrze do końca; done() po celebracji */
function startPlay(o){const t=o.t,M=L.M,T=L.men[t],busy=p=>!t&&isMe(p)&&onP(M),b=toU(t,L.ball),turn=!(L.own?L.own.t===t:(L.pos?0:1)===t);
  const used=new Set(),who=(ids,u,v)=>{const q=ids.map(i=>T[i]).filter(p=>!busy(p)&&!used.has(p.i)),w=pt(t,u,v);const p=q.sort((a,c)=>dist(a,w)*(.7+R()*.6)-dist(c,w)*(.7+R()*.6))[0]||T.find(p=>p.i&&!busy(p)&&!used.has(p.i));used.add(p.i);return p.i;};
  const s=R()<.5?-1:1,sv=k=>.5+s*k,j=k=>(R()-.5)*2*k,st=[];let kind=o.kind,a,f;
  if(!kind){const far=b.u<.55;kind=turn&&far&&R()<.7?'kontra':pick(o.res==='gol'?['skrz','skrz','prost','prost','klepka','dyst','rog','karny','dobitka']:['skrz','prost','klepka','dyst','dyst','rog']);if(kind==='karny'&&R()<.5)kind='skrz';if(b.u>.82&&'prost klepka'.includes(kind))kind='skrz';}
  const P=L.play={t,kind,res:o.res,cb:o.cb,done:o.done,n:-1,w:0,tp:0,off:all().map(()=>[j(.03),j(.045)]),side:(s<0)?'left':'right'};
  // piłka najpierw musi trafić do atakującej drużyny
  const first=()=>{const n=near(t,L.ball).filter(p=>!busy(p))[0];if(L.own===n){used.add(n.i);return n.i;}used.add(n.i);const c=toU(t,L.ball);st.push({k:'pas',i:n.i,u:cl(c.u,.04,.93),v:cl(c.v,.06,.94),say:turn?(t?'They win the ball!':'Ball won! You push forward.'):''});return n.i;};
  if(kind==='bezp'){f=near(t,L.ball)[0].i;st.push({k:'pas',i:f,u:cl(b.u,.8,.93),v:b.v},{k:'str',i:f});}
  else if(kind==='karny'){if(!o.kind||o.pre){const m=first(),c=toU(t,L.ball);if(c.u<.45){const q=who([6,7,5],.5,.5);st.push({k:'pas',i:q,u:cl(c.u+.2,.3,.6),v:.5+j(.1)});}const q=who([8,10,9,7],.8,sv(.15));st.push({k:'pas',i:q,u:.79,v:sv(.16),say:'Into the box!'},{k:'go',i:q,u:.88,v:sv(.12)});}f=who([9,7,10,6],.88,.5);st.push({k:'stoi',i:f,u:.885,v:.5,run:[.855,.485],say:t?'Penalty to the opponents!':'Foul in the box! Penalty for your team.'},{k:'str',i:f,pen:1});}
  else if(kind==='rog'){if(b.u<.8){first();const c=toU(t,L.ball);if(c.u<.45){const q=who([6,7,5],.5,.5);st.push({k:'pas',i:q,u:cl(c.u+.2,.3,.6),v:.5+j(.1)});}}a=who([8,10,6,7],.8,sv(.38));if(b.u<.8)st.push({k:'pas',i:a,u:.77,v:sv(.38),say:`Attack down the ${P.side}.`},{k:'go',i:a,u:.92,v:sv(.4)});f=who([9,3,2,7,5],.92,.5);st.push({k:'stoi',i:a,u:.992,v:sv(.485),run:[.985,sv(.492)],box:1,say:t?'Cleared behind. Corner to the opponents.':'Cleared behind. Corner for your team.'},{k:'pas',i:f,u:.925+j(.012),v:.5+s*(.01+R()*.06),hi:1},{k:'str',i:f,head:1});}
  else{const o1=first();let c=toU(t,L.ball);
    if(kind==='kontra'){a=who([6,7,5,9],c.u+.2,.5);f=who([8,10,9],.85,sv(.2));const u1=cl(c.u+.2,.36,.66);st.push({k:'pas',i:a,u:u1,v:.5+s*.06+j(.05),say:t?'They break forward!':'Quick counter-attack!'},{k:'go',i:a,u:Math.max(u1+.1,.68),v:.5+j(.05)},{k:'pas',i:f,u:.86+j(.02),v:sv(.13+R()*.05),say:'Ball in behind the defence!'},{k:'str',i:f});}
    else{if(c.u<.48){const m=who([5,6,7],.52,.5);st.push({k:'pas',i:m,u:cl(c.u+.18,.3,.56),v:.5+j(.14)});}
      if(kind==='skrz'||kind==='dobitka'){a=who(s<0?[8,1,6]:[10,4,7],.75,sv(.38));f=who([9,7,s<0?10:8,6],.9,.5);st.push({k:'pas',i:a,u:.73+j(.03),v:sv(.37),say:`Attack down the ${P.side}.`},{k:'go',i:a,u:.89+j(.02),v:sv(.33)});
        if(kind==='skrz')st.push({k:'pas',i:f,u:.915+j(.015),v:.5-s*(.0+R()*.05),hi:1,say:'The cross comes in!'},{k:'str',i:f,head:R()<.65});
        else{const g=who([7,6,8,10],.85,.5);st.push({k:'pas',i:f,u:.86,v:.5+s*.07,say:'Cut back into the box.'},{k:'str',i:f,par:1},{k:'pas',i:g,u:.925,v:.5-s*(.04+R()*.05),luz:1,say:'The keeper spills it!'},{k:'str',i:g});a=f;f=g;}}
      if(kind==='prost'){a=who([6,7,5],.65,.5);f=who([9,8,10],.87,sv(.09));st.push({k:'pas',i:a,u:.63+j(.03),v:.5-s*.08},{k:'go',i:a,u:.7,v:.5-s*.04},{k:'pas',i:f,u:.875+j(.015),v:sv(.09+R()*.05),say:'Through ball!'},{k:'str',i:f});}
      if(kind==='klepka'){f=who([7,6,8,10],.74,sv(.08));a=who([9,7,6],.81,.5);st.push({k:'pas',i:f,u:.73,v:sv(.1)},{k:'pas',i:a,u:.81,v:.5-s*.02,say:'One-two!'},{k:'pas',i:f,u:.87,v:sv(.07)},{k:'str',i:f});}
      if(kind==='dyst'){a=who([9,7,8,10],.8,.5);f=who([6,5,7],.76,.5);st.push({k:'pas',i:a,u:.8,v:.5+s*.12},{k:'pas',i:f,u:.76+j(.02),v:.5-s*.05,say:'Laid back to the edge of the box.'},{k:'str',i:f});}}}
  P.st=st;P.a=T[a];P.f=T[f];L.pos=t?0:1;L.froz=0;L.dive=null;L.shown=null;L.kick=0;L.runP=null;L.legs=[];if(L.own&&L.own.t!==t)L.own=null;L.tg=new Map();$('#cm').textContent='';playNext();}
/* cel i tempo tak dobrane, żeby zawodnik zdążył w czasie d (w granicach sprintu) */
function runTo(p,u,v,d,lo=.4,hi=1.05){const P=L.play,w=pt(P.t,cl(u,.01,.99),cl(v,.02,.98));L.tg.set(p,[w.x,w.y]);p.next=0;p.pace=cl(dist(p,w)/(d*p.sp*MX*1.5)*1.25,lo,hi);}
function playShape(bu,bv,cast,box){const P=L.play,t=P.t,D=L.men[1-t],kon=P.kind==='kontra';
  L.men[t].forEach((p,i)=>{if(cast.has(p))return;const[fu,fv]=FORM[i],ln=LINE(i),o=P.off[t*11+i];if(!i)return runTo(p,.05+bu*.06,.5,1.5,.2,.5);
    let u=ln===1?fu*.4+bu*.5:ln===2?Math.min(bu-.03,fu*.45+bu*.5):cl(bu+.03,.45,.88);let v=ln===3&&bu>.75?.5+(fv-.5)*.7:fv+(bv-fv)*.15;if(box&&ln>1){u=.86+o[0]*1.6;v=.5+(fv-.5)*.65;}runTo(p,u+o[0],v+o[1],1.2,.3,.8);});
  D.forEach((p,i)=>{const[fu,fv]=FORM[i],ln=LINE(i),o=P.off[(1-t)*11+i];if(!i)return runTo(p,.968-(bu<.6?.02:0),.5+(bv-.5)*.16,.6,.3,.8);
    let u,v=.5+(.5-fv)*.62+(bv-.5)*.3;if(ln===1){u=cl(bu+.09,.6,.9);if(kon&&(i===1||i===4))u=bu-.05;}else if(ln===2)u=kon?bu-.1:cl(bu+.03,.45,.86);else u=kon?bu-.3:cl(bu-.2,.35,.6);
    if(box&&ln<3){u=.93-Math.abs(o[0])*1.4;v=.5+(.5-fv)*.5;}runTo(p,u+o[0]*.6,v+o[1],1.1,.3,.75);});}
function playNext(){const P=L.play,s=P.st[++P.n];if(!s)return;const p=L.men[P.t][s.i],b=L.ball;
  // podający czeka (najwyżej 2 s), aż partner będzie w zasięgu miejsca, na które ma dostać piłkę
  if(s.k==='pas'&&P.n&&!s.luz){const w=pt(P.t,s.u,s.v),d=.28+dist(b,w)/(s.hi?27:34);if((P.wt||0)<2&&dist(p,w)>d*11+1.5){P.wt=(P.wt||0)+.1;P.n--;P.w=.1;runTo(p,s.u-.05,s.v+(s.v-.5)*.2,.8,.7,1.1);return;}P.wt=0;}
 if(s.say)$('#cm').textContent=s.say;P.w=0;P.go=0;
  const cast=new Set([p]);P.st.slice(P.n+1).forEach(q=>cast.add(L.men[P.t][q.i]));if(L.own&&L.own.t===P.t)cast.add(L.own);
  if(s.k!=='str'){playShape(s.u,s.v,cast,s.box||P.kind==='rog');
    // kolejni uczestnicy akcji ustawiają się wcześniej, ale czekają za linią obrony
    const seen=new Set([p]);P.st.slice(P.n+1).forEach(q=>{const m=L.men[P.t][q.i];if(q.u==null||seen.has(m))return;seen.add(m);runTo(m,Math.min(q.u-.06,Math.max(s.u+.05,.4)),q.v+(q.v-.5)*.25,1.1,.4,.85);});}
  if(s.k==='pas'){const w=pt(P.t,s.u,s.v),d=(s.luz?.3:.28)+dist(b,w)/(s.hi?27:34),from=L.own;runTo(p,s.u,s.v,d,.4,s.luz?1.2:1.1);if(from&&from!==p){const c=toU(P.t,from);runTo(from,Math.min(.9,c.u+.05),c.v+(.5-c.v)*.15,1.2,.3,.6);}
    flyTo(p,{d,fn(){if(!L?.play||L.play!==P)return;L.own=p;P.w=P.st[P.n+1]?.k==='str'?(P.st[P.n+1].head?.01:.16):.14;}});}
  else if(s.k==='go'){L.own=p;runTo(p,s.u,s.v,1,.5,.68);P.go=2.2;}
  else if(s.k==='stoi'){L.own=null;const w=pt(P.t,s.u,s.v);runTo(p,...s.run,1.3,.4,1.1);if(P.kind==='karny'){all().forEach(q=>{if(q!==p&&q.i)runTo(q,cl(toU(P.t,q).u,.55,.8),toU(P.t,q).v,1.2,.4,.9);});}flyTo(w,{d:.8,fn(){if(L?.play===P)P.w=1.15;}});}
  else playShot(p,s);}
function playShot(p,s){const P=L.play,t=P.t,M=L.M,D=L.men[1-t],gk=D[0],a={x:L.ball.x,y:L.ball.y},c=toU(t,a),g=toU(t,gk),res=s.par?'obrona':P.res;L.own=null;
  const free=v=>{const e=pt(t,1,v);let m=9;for(const q of D)if(q.i)for(let k=.12;k<.95;k+=.06)m=Math.min(m,dist({x:a.x+(e.x-a.x)*k,y:a.y+(e.y-a.y)*k},q));return Math.min(m,2.5);};
  const inV=[.455,.468,.532,.545].map(v=>[v,free(v)*2+Math.min(3,Math.abs(v-g.v)*68)*1+R()]).sort((x,y)=>y[1]-x[1])[0][0],sd=inV<.5?-1:1;
  const v={gol:inV,obrona:.5+sd*(.02+R()*.03),blok:inV,obok:.5+sd*(.072+R()*.03),nad:.5+sd*R()*.05,slupek:.5+sd*.0605}[res],e=pt(t,res==='gol'?.996:1,v),dd=dist(a,e);
  const o={x:(a.x+e.x)/2,y:(a.y+e.y)/2+(s.head||s.pen?0:(R()-.5)*dd*.09)/MY},cum=[0,dist(a,o),dist(a,o)+dist(o,e)],f=arc({a,b:e,pts:[a,o,e],cum,tot:cum[2]},e);
  f.lift=res==='nad'?1.6:s.pen?.15:cl((dd-7)/22,.12,.7);let stop=1;
  if(res==='obrona'){for(let k=.3;k<1;k+=.01)if(toU(t,bez(f,k)).u>.966){stop=k;break;}const q=bez(f,stop);L.dive={p:gk,x:q.x,y:q.y};}
  else if(res==='blok'){const q=near(1-t,bez(f,.35))[0],w=bez(f,.42);stop=.42;L.tg.set(q,[w.x,w.y]);q.next=0;q.pace=1.6;}
  else{const w=pt(t,.978,g.v+(v-g.v)*(res==='gol'?(s.pen?-.5:.5):.75));L.dive={p:gk,x:w.x,y:w.y};}
  const n=plNm(p);if(!s.par)$('#cm').textContent=s.head?`${n} heads it!`:`${n} shoots!`;snd('klik');P.shot=1;
  leg(e,{path:f,stop,d:(s.head?.22:.2)+dd/(s.head?38:52),fn(){if(!L||L.play!==P)return;P.shot=0;if(s.par){setTimeout(()=>{if(L)L.dive=null;},350);return playNext();}playEnd(p);}});}
function playText(p){const P=L.play,f=plNm(p),a=P.a?plNm(P.a):'',h={kontra:' on the counter',skrz:' from a cross',rog:' from a corner',klepka:' after a one-two',dyst:' from distance',karny:' from the penalty spot'}[P.kind]||'';
  if(P.res==='gol')return (P.t?'They score':'Goal')+h+'! '+({kontra:`${a} passes, ${f} finishes.`,skrz:`${a} crosses from the ${P.side}, ${f} scores.`,rog:`${a} delivers, ${f} heads it in.`,klepka:`${a} lays it back, ${f} scores.`,dyst:`${f} gives the keeper no chance.`,karny:`${f} sends the keeper the wrong way.`,prost:`${a} plays it through, ${f} wins the one-on-one.`,dobitka:`The keeper saves from ${a}, but ${f} buries the rebound.`}[P.kind]||`${f} scores.`);
  return f+{obrona:` shoots${h}, but the keeper saves.`,obok:` shoots wide${h}.`,nad:` shoots over the bar${h}.`,slupek:` hits the post${h}!`,blok:` shoots${h}, a defender blocks it.`}[P.res];}
function playEnd(p){const P=L.play,t=P.t,b=L.ball,x=playText(p);P.fin=1;P.w=P.res==='gol'?1.9:.75;
  if(P.res==='gol'){const w=pt(t,.95,toU(t,p).v<.5?.1:.9),q=toU(t,w);runTo(p,q.u,q.v,1.4,.5,.8);L.men[t].forEach((m,i)=>{if(m!==p&&i)runTo(m,q.u-.03-R()*.07,q.v+(R()-.5)*.14,2,.4,.75);});L.men[1-t].forEach((m,i)=>{if(i){const c=toU(t,m);runTo(m,c.u-.05-R()*.08,c.v,2.5,.15,.3);}});L.own=null;}
  else{const sd=b.y<.5?-1:1,c=toU(t,b);if(P.res==='slupek'){const w=pt(t,.91,c.v+(R()-.5)*.2);flyTo(w,{d:.4});}else if(P.res==='blok'){const w=pt(t,c.u-.06,cl(c.v+(R()-.5)*.3,.05,.95));flyTo(w,{d:.45});}else if(P.res==='obrona'&&R()<.4){const w=pt(t,.95,cl(c.v+(c.v<.5?-1:1)*.12,.05,.95));flyTo(w,{d:.4});}}
  P.cb?.(x);}
/* zegar akcji; dt jest już przeskalowane tempem meczu */
function playTick(dt){const P=L?.play;if(!P||L.pause)return;
  if((P.tp-=dt)<0&&!P.fin&&!P.shot&&L.own&&P.kind!=='karny'){P.tp=.22;const h=toU(P.t,L.own),q=L.men[1-P.t].filter(m=>m.i).sort((a,b)=>dist(a,L.own)-dist(b,L.own))[0];runTo(q,Math.min(.95,h.u+.024),h.v+(.5-h.v)*.08,.35,.4,.82);}
  if(P.go){P.go-=dt;const s=P.st[P.n],p=L.own;if(P.go<=0||!p||dist(p,pt(P.t,s.u,s.v))<2){P.go=0;playNext();}return;}
  if(P.w>0&&(P.w-=dt)<=0){P.w=0;if(!P.fin)return playNext();if(P.done){L.play=null;L.tg=null;L.dive=null;P.done();}}}
/* po niecelnym strzale piłkę ma broniąca drużyna */
function afterMiss(t){const gk=L.men[1-t][0];L.pos=t?1:0;L.own=null;const b=toU(t,L.ball);flyTo(b.u>.9?gk:near(1-t,L.ball)[0],{d:.5});for(const p of all())p.next=performance.now()+R()*500;}
