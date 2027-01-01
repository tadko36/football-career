// Silnik: kalendarz, liga, rozwój, transfery, mecz. Bez dostępu do DOM.
const R = Math.random, ri = (a,b)=>a+Math.floor(R()*(b-a+1)), cl = (x,a=0,b=100)=>Math.max(a,Math.min(b,x)), pick = a=>a[Math.floor(R()*a.length)];
const hash = s => {let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return (h>>>0)/4294967296;};
const pois = l => {let k=0,p=Math.exp(-l),s=p,u=R();while(u>s&&k<9){k++;p*=l/k;s+=p;}return k;};
const cCty = i => CC[i<144?i/24|0:(i-144)/12|0], homeT = i => i>143?2:i%24<12?0:1, cName = i => i>143?CL3[cCty(i)].split('|')[i%12]:CLN[cCty(i)].split('|')[i%24], cShort = i => cName(i).normalize('NFD').replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase();
let S = null;
const me = () => S.p, grp = (p=S.p) => POS[p.pos][1];
const ovOf = (sk,g) => SK.reduce((a,k)=>a+sk[k]*WG[g][k],0), ov = () => ovOf(S.p.sk,grp());
const skn = k => (grp()==='GK'?SKG:SKN)[k];
const money = n => {n=Math.round(n);const a=Math.abs(n);return (n<0?'−':'')+'€'+(a>=1e6?(a/1e6).toFixed(a>=1e7?0:1)+'M':a.toLocaleString('en-GB'));};
const news = (t,x) => {S.news.unshift({t,x,d:dateOf(S.w,S.d).getTime()});S.news.length=Math.min(S.news.length,45);S.unread=(S.unread||0)+1;};
const wageFor = (o,c,mul=1) => Math.round(380*Math.exp((o-46)*.118)*LG[c].w*mul/10)*10;
const value = () => {const a=S.p.age,o=ov();return Math.round(60000*Math.exp((o-48)*.155)*(a<22?1.4:a<28?1.15:a<31?.75:.35)/1e4)*1e4;};

/* ---------- kalendarz ---------- */
const W_END = 24, W_T0 = 25, W_TE = 27;
const CUPW = {3:0,8:1,15:2}, EURW = {5:0,10:1,17:2}, NATW = [7,19];
const RN = ['round of 16','quarter-final','semi-final','final'];
function monday(y,m,d){const t=new Date(y,m,d);t.setDate(t.getDate()+((8-t.getDay())%7));return t;}
function dateOf(w,d){const y=S.y;const b=w<=11?monday(y,7,17):w<=24?monday(y+1,1,8):monday(y+1,5,8);const o=w<=11?w:w<=24?w-12:w-25;b.setDate(b.getDate()+o*7+d);return b;}
const roundOf = w => w>=1&&w<=11?w-1:w>=13&&w<=23?w-2:-1;
const memo = {};
const members = (c,t) => {const key=c+t+S.y,sg=S.tier.join('');if(memo.sg!==sg){for(const k in memo)delete memo[k];memo.sg=sg;}return (memo[key]||=members0(c,t)).slice();};
const members0 = (c,t) => {const o=CC.indexOf(c)*24,q=144+CC.indexOf(c)*12,a=[];for(let i=o;i<o+24;i++)if(S.tier[i]===t)a.push(i);for(let i=q;i<q+12;i++)if(S.tier[i]===t)a.push(i);return a.sort((x,y)=>hash(x+'s'+S.y)-hash(y+'s'+S.y));};
function pairs(c,t,r){const a=members(c,t),n=a.length,q=r%11,o=[];const rot=[a[0],...a.slice(1).map((_,i)=>a[1+(i+q)%(n-1)])];
  for(let i=0;i<n/2;i++){let h=rot[i],w=rot[n-1-i];if((i?i:q)%2)[h,w]=[w,h];if(r>=11)[h,w]=[w,h];o.push([h,w]);}return o;}
const table = (c,t) => members(c,t).sort((a,b)=>S.T[b][6]-S.T[a][6]||(S.T[b][4]-S.T[b][5])-(S.T[a][4]-S.T[a][5])||S.T[b][4]-S.T[a][4]||S.str[b]-S.str[a]);
const place = i => table(cCty(i),S.tier[i]).indexOf(i)+1;
const euroName = 'Champions Cup';

/* mecz użytkownika w danym dniu (lub null) */
function matchAt(w,d){
  const c=S.club;
  if(d===5&&roundOf(w)>=0){const p=pairs(cCty(c),S.tier[c],roundOf(w)).find(p=>p.includes(c));return mk('liga',LG[cCty(c)].n[S.tier[c]],`matchday ${roundOf(w)+1}`,p[0],p[1]);}
  const ko=(k,T,r,nm)=>{if(!T||T.r!==r)return null;for(let i=0;i<T.t.length;i+=2)if(T.t[i]===c||T.t[i+1]===c)return mk(k,nm,RN[r],T.t[i],T.t[i+1],1);return null;};
  if(d===2&&w in CUPW||w===W_END&&d===5)return ko('puchar',S.cup,w===W_END?3:CUPW[w],S.cup?.n);
  if(w===W_END&&(d===0||d===3))return poMatch(d);
  if(d===2&&w===0)return ko('super',S.sup,3,S.sup?.n);if(d===2&&w===1)return ko('super',S.esup,3,S.esup?.n);
  if(d===2&&w in LCUPW)return ko('lpuchar',S.lcup,LCUPW[w],S.lcup?.n);
  if(d===2)for(const [k,T] of [['euro',S.euro],['euro2',S.euro2]])if(T){if(T.g&&T.gi<3){if(T.gi===EURG[w])for(let j=0;j<4;j++)for(const [a,b] of GP[T.gi])if(T.g[j][a]===c||T.g[j][b]===c)return mk(k,T.n,`group ${'ABCD'[j]}, match ${T.gi+1}`,T.g[j][a],T.g[j][b]);}
    else{const m=ko(k,T,w===W_END?3:euW(T)[w],T.n||euroName);if(m)return m;}}
  if(d===2&&NATW.includes(w)&&S.nat?.w===w)return mk('kadra','Qualifiers','national team',S.p.nat,S.nat.o,0,1);
  if(w>=W_T0&&(d===2||d===5)&&S.tour&&S.tour.in){const T=S.tour,i=(w-W_T0)*2+(d===5?1:0);
    if(i<3){for(const g of T.g)for(const [a,b] of GP[i])if(g[a]===S.p.nat||g[b]===S.p.nat)return mk('turniej',T.n,`group, match ${i+1}`,g[a],g[b],0,1);}
    else if(T.ko&&T.r===i-3){for(let j=0;j<T.ko.length;j+=2)if(T.ko[j]===S.p.nat||T.ko[j+1]===S.p.nat)return mk('turniej',T.n,RN[i-2],T.ko[j],T.ko[j+1],1,1);}
    else if(T.ko&&i-3>T.r&&T.ko.includes(S.p.nat))return {tbd:1,comp:'turniej',n:T.n,rd:RN[i-2]};}
  return null;
}
const GP = [[[0,1],[2,3]],[[0,2],[3,1]],[[3,0],[1,2]]];
const mk = (comp,n,rd,h,a,ko=0,nat=0) => ({comp,n,rd,h,a,ko,nat,home:h===(nat?S.p.nat:S.club)});
const tStr = (i,nat) => nat?NAT[i][1]:S.str[i], tName = (i,nat) => nat?NAT[i][0]:cName(i);
function nextMatch(){for(let w=S.w,d=S.d;w<=(S.tour?.in?W_TE:W_END);d++){if(d>6){d=0;w++;}if(w===S.w&&d===S.d&&S.played)continue;const m=matchAt(w,d);if(m&&!m.tbd)return {...m,w,d};}return null;}
const daysTo = (w,d) => Math.round((dateOf(w,d)-dateOf(S.w,S.d))/864e5);

/* ---------- symulacja pozostałych meczów ---------- */
function simScore(a,b,neutral){const d=a-b+(neutral?0:2.5);return [pois(1.35*Math.exp(d*.042)),pois(1.25*Math.exp(-d*.042))];}
function tabAdd(h,a,x,y){const f=(i,g,l)=>{const t=S.T[i];t[0]++;t[4]+=g;t[5]+=l;if(g>l){t[1]++;t[6]+=3;}else if(g===l){t[2]++;t[6]++;}else t[3]++;};f(h,x,y);f(a,y,x);}
function simDay(res){
  const w=S.w,d=S.d,r=roundOf(w);
  const go=(h,a,nat,ko)=>{const mine=res&&((res.h===h&&res.a===a)&&res.nat===nat);let [x,y]=mine?res.sc:simScore(tStr(h,nat),tStr(a,nat),ko===3||nat);
    let win=x>y?h:y>x?a:mine&&res.win!=null?res.win:(R()<.5?h:a);return {x,y,win,mine};};
  if(d===5&&r>=0){S.last=[];for(const c of CC)for(const t of [0,1,2])for(const [h,a] of pairs(c,t,r)){const g=go(h,a,0,0);tabAdd(h,a,g.x,g.y);
      if(c===cCty(S.club)&&t===S.tier[S.club]){S.last.push([h,a,g.x,g.y]);for(const [i,n] of [[h,g.x],[a,g.y]]){for(let k=0;k<n;k++)if(R()<.42&&!(g.mine&&i===S.club&&grp()==='ATT'))S.sc[i]=(S.sc[i]||0)+1;}}}}
  const ko=(T,rr,nm)=>{if(!T||T.r!==rr)return;const o=[];T.log=[];for(let i=0;i<T.t.length;i+=2){const g=go(T.t[i],T.t[i+1],0,rr);o.push(g.win);T.log.push([T.t[i],T.t[i+1],g.x,g.y,g.win]);}
    const had=T.t.includes(S.club);T.t=o;T.r++;if(rr===3){T.win=o[0];if(o[0]===S.club){trophy(nm);}else news(nm,`${cName(o[0])} win the trophy.`);}else if(had&&o.includes(S.club))news(nm,`You're through! Next round: ${RN[rr+1]}.`);else if(had)news(nm,`You're out. Stage: ${RN[rr]}.`);};
  if(d===2&&w in CUPW)ko(S.cup,CUPW[w],S.cup.n);if(w===W_END&&d===5)ko(S.cup,3,S.cup.n);
  if(d===2){if(w===0)ko(S.sup,3,S.sup?.n);if(w===1)ko(S.esup,3,S.esup?.n);if(w in LCUPW)ko(S.lcup,LCUPW[w],S.lcup?.n);
    for(const T of [S.euro,S.euro2])if(T){if(w in EURG)euDay(T,EURG[w],go);if(w in euW(T))ko(T,euW(T)[w],T.n||euroName);if(w===W_END)ko(T,3,T.n||euroName);}}
  if(w===W_END&&(d===0||d===3))poDay(d,go);
  if(w>=W_T0&&(d===2||d===5)&&S.tour)tourStep((w-W_T0)*2+(d===5?1:0),go);
}
function tourStep(i,go){const T=S.tour;if(T.win)return;
  if(i<3){for(const g of T.g)for(const [a,b] of GP[i]){const r=go(g[a],g[b],1,0);const f=(k,x,y)=>{const t=T.t[k];t[0]++;t[1]+=x;t[2]+=y;t[3]+=x>y?3:x===y?1:0;};f(g[a],r.x,r.y);f(g[b],r.y,r.x);}
    if(i===2){const q=T.g.map(g=>tourTab(g));T.ko=[q[0][0],q[1][1],q[2][0],q[3][1],q[1][0],q[0][1],q[3][0],q[2][1]];T.r=0;
      if(T.in)news(T.n,T.ko.includes(S.p.nat)?'Out of the group! The quarter-final awaits.':'Your tournament ends in the group stage.');}}
  else{const o=[];for(let j=0;j<T.ko.length;j+=2)o.push(go(T.ko[j],T.ko[j+1],1,3).win);const had=T.ko.includes(S.p.nat);T.ko=o;T.r++;
    if(o.length===1){T.win=o[0];if(T.in&&o[0]===S.p.nat)trophy(T.n);else news(T.n,`The champions: ${NAT[o[0]][0]}.`);}else if(had&&!o.includes(S.p.nat))news(T.n,'Your tournament is over.');}
  if(T.in&&T.ko&&!T.ko.includes(S.p.nat))T.out=true;}
const tourTab = g => [...g].sort((a,b)=>S.tour.t[b][3]-S.tour.t[a][3]||(S.tour.t[b][1]-S.tour.t[b][2])-(S.tour.t[a][1]-S.tour.t[a][2])||NAT[b][1]-NAT[a][1]);
function trophy(n,f){S.troph.push({n,y:S.y});S.sea.tr.push(n);S.fame=cl(S.fame+(f??TROF[n]??(/Super|League Cup/.test(n)?2:5)));S.mor=cl(S.mor+15);S.fans=cl(S.fans+8);news('Trophy!',`${n}: winners! You lift the trophy with your team.`);}

/* ---------- skład ---------- */
function squad(i,nat){const c=nat?null:cCty(i),st=tStr(i,nat),base=NM[nat?(CC.includes(i)?i:CC[Math.floor(hash(i)*6)]):c].split(' '),k=S.y>>1;const o=[];
  const ps=['BR','LO','ŚO','ŚO','PO','DP','ŚP','OP','LS','N','PS','BR','ŚO','LP','ŚP','PP','N','N'];
  ps.forEach((p,j)=>{const alt=!nat&&hash(i+'q'+j+k)<.35?NM[CC[Math.floor(hash(j+'w'+i+k)*6)]].split(' '):base;let n=alt[Math.floor(hash(i+'n'+j+k)*alt.length)];for(let q=0;q<base.length&&o.some(x=>x.n===n);q++)n=base[(j*5+q)%base.length];
    o.push({n,p,num:j<11?j+1:j+3+Math.floor(hash(i+'u'+j)*4)*10,r:Math.round(st+(j<11?1:-4)+(hash(i+'r'+j+k)-.5)*7)});});return o;}
function rivals(i=S.club,nat=0){const g=grp(),st=tStr(i,nat),n=squad(i,nat).filter(x=>POS[x.p][1]===g);const nm=[...n.map(x=>x.n),...squad(i,nat).slice(-5).map(x=>x.n)];
  return [2.2,-2.5,-6].map((o,j)=>({n:nm[j],r:Math.round(st+o+(hash(i+'v'+j+S.y)-.5)*3)}));}
const roleScore = () => ov()+(S.form-55)/14+(S.coach-50)/14+(rel()-55)/18;
function roleAt(i=S.club,nat=0,fresh=0){const r=rivals(i,nat),s=fresh?ov()+1:roleScore();const pr=S.con&&!nat&&i===S.club?(S.con.role||0):0;return s+pr>=r[0].r?2:s+pr>=r[1].r?1:0;}
const ROLE = ['Substitute','Rotation','Starter'];
const called = () => ov()>=NAT[S.p.nat][1]-9;

/* ---------- rozwój ---------- */
const ageF = a => a<18?1.35:a<20?1.25:a<22?1.1:a<24?.95:a<27?.75:a<30?.45:a<33?.22:.1;
function gain(k,m=1){const p=S.p,c=cl((p.cap[k]-p.sk[k])/22,.03,1.15);const own=(S.own.mata?.05:0)+(S.own.trener?.12:0)+(S.own.dom?.05:0);
  const g=.105*m*ageF(p.age)*c*(1+own)*(.9+S.str[S.club]/500)*(S.en<25?.5:1);p.sk[k]=Math.min(99,p.sk[k]+g);S.wk[k]=(S.wk[k]||0)+g;return g;}
const lagging = () => {const g=WG[grp()];return SK.filter(k=>g[k]>=.1).sort((a,b)=>(S.p.sk[a]-g[a]*26)-(S.p.sk[b]-g[b]*26))[0];};
const nightE = () => 19+(S.own.fizjo?3:0)+(S.own.krio?4:0)+S.p.sk.FIZ/25;
const actE = a => a[0]==='+'?(a==='+MEN'?-7:-13):ACT[a][1];
const actN = a => a[0]==='+'?`Training: ${skn(a.slice(1))}`:ACT[a][0];
const physioCost = () => Math.max(100,Math.round(S.con.wage*.12/10)*10);
function doAct(a){
  if(a[0]==='+'){if(S.inj>0){S.en=cl(S.en+6);return;}S.en=cl(S.en-(a==='+MEN'?7:13));gain(a.slice(1));if(R()<.0012+(S.en<20?.02:0))injure(ri(4,16),'in training');return;}
  S.en=cl(S.en+ACT[a][1]);
  if(a==='fiz'){const c=physioCost();if(S.cash>=c){S.cash-=c;if(S.inj>0)S.inj--;}else S.en=cl(S.en-14);}
  if(a==='med'){S.fame=cl(S.fame+.5*(1-S.fame/110));S.fans=cl(S.fans+.8);}
  if(a==='jez')langUp(.28);if(a==='bli')S.mor=cl(S.mor+5);if(a==='roz')S.coach=cl(S.coach+1.6*(1-S.coach/130));if(a==='ana')S.ana=1;
}
const langUp = v => {const c=cCty(S.club);S.lang[c]=Math.min(8,(S.lang[c]||0)+v);};
const lang = () => S.lang[cCty(S.club)]||0;
function injure(d,wh){S.inj=d;S.adI=0;news('Injury',`You got hurt ${wh}. Out for ${d} days.`);S.mor=cl(S.mor-8);}
function forecast(){let e=S.en;const o=[];for(let d=0;d<7;d++){if(d<S.d){o.push(null);continue;}const m=matchAt(S.w,d);if(m&&!(d===S.d&&S.played))e=cl(e-30);for(const a of S.plan[d])if(a)e=cl(e+actE(a));o.push(Math.round(e));e=cl(e+nightE());}return o;}
function fillPlan(kind){S.tpl=kind;const f=()=>S.focus==='auto'?lagging():S.focus;const top=SK.slice().sort((a,b)=>WG[grp()][b]-WG[grp()][a]);const needL=lang()<8;
  for(let d=S.d;d<7;d++){const m=matchAt(S.w,d),nx=d<6&&matchAt(S.w,d+1),pv=d>0&&matchAt(S.w,d-1);let s;const F='+'+f(),T='+'+top[d%3];
    if(S.inj>0)s=['fiz','odp','bli'];else if(m)s=[null,null,'odp'];else if(nx)s=[kind==='ostro'?F:null,'ana','odp'];else if(pv)s=['odp',kind==='lekko'?'med':'fiz','bli'];
    else s=kind==='ostro'?[F,T,needL?'jez':d%2?'roz':'med']:kind==='lekko'?[F,'odp',d%2?'med':'bli']:d%2?[F,'odp','bli']:[F,T,needL?'jez':d%3?'med':'roz'];
    if(d===S.d&&S.played)s[1]=null;S.plan[d]=s;}}

/* ---------- dzień ---------- */
function endDay(){ // zwraca zdarzenie do pokazania albo null
  if(!S.played)simDay(null);
  for(const a of S.plan[S.d])if(a)doAct(a);
  S.en=cl(S.en+nightE());if(S.inj>0&&--S.inj===0)news('Back again','The doctors give the green light. You can play again.');
  const b=60+(S.own.mieszk?6:0)+(S.own.dom?6:0);S.mor+=(b-S.mor)*.05;S.played=false;S.d++;
  if(S.d>6){S.d=0;weekEnd();S.w++;if(S.w===7||S.w===19)natCall();
    if(S.w===12){S.offers=mkOffers(1);S.phase='zima';S.en=100;S.bidN=null;news('Winter break','The first half of the season is done. The winter transfer window opens.');}
    if(S.w===W_T0){seasonEnd();return null;}
    if(S.w>W_TE||S.tour?.out&&S.w>=W_T0){endTour();return null;}
    if(S.w===W_END&&S.phase==='sezon')mkPO();fillPlan(S.tpl);}
  marketDay();
  if(S.tour?.out&&S.w>=W_T0){endTour();return null;}
  if(S.w<W_T0&&R()<.075&&S.evL!==S.w){S.evL=S.w;let i;do i=ri(0,EV.length-1);while((S.evU||[]).includes(i));S.evU=[...(S.evU||[]),i].slice(-9);return i;}
  return null;
}
function weekEnd(){const n=Math.round(S.con.wage*(1-LG[cCty(S.club)].tax/100));let sp=0;S.spon=S.spon.filter(i=>{const ok=S.fame>=SPON[i][1]-8;if(!ok)news('Sponsor',`${SPON[i][0]}: deal over, your fame has dropped.`);else sp+=SPON[i][2];return ok;});
  const cost=Math.round(S.con.wage*.18);S.cash+=n+sp-cost;S.fin=[n,sp,-cost];langUp(.12);S.form+=(55-S.form)*.03;const q=rel();S.rel=q+(55-q)*.015;if(q<20&&!S.relA){S.relA=1;news('Cold war with the club','The board has had enough. A place in the team and a new deal are harder to get. Fix it before it is too late.');}if(q>30)S.relA=0;S.wkp=S.wk;S.wk={};if(S.phase==='sezon'&&S.w<W_END)intWeek();}
/* ---------- relacje z klubem i trening specjalny ---------- */
function rel(){return S.rel??(S.rel=55);}
const clubFree = () => S.relW!==S.y*100+S.w;
const raiseP = () => cl(.3+(rel()-50)*.007+[-.12,0,.12][roleAt()]-(S.sea.up||0)*.3,.03,.85);
function clubDo(i){const c=CLUB[i];S.relW=S.y*100+S.w;let x='The club will remember this.',e='';
  if(c[3]==='pod'){const ok=R()<raiseP();if(ok){S.con.wage=Math.round(S.con.wage*1.12/5)*5;S.sea.up=(S.sea.up||0)+1;x=`The director sighs and signs. You now earn ${money(S.con.wage)} a week.`;e=applyFx(c[2]);}else{x='The director refuses and ends the meeting after two minutes.';e=applyFx({r:-7,m:-2});}}
  else{if(c[3]==='tra'){S.wantT=1;x="Your request is on the chairman's desk. Other clubs already know.";news('You want out',`The media say you want to leave ${cName(S.club)}.`);}else if(c[2].r>0)x='They speak well of you upstairs.';else x='It just got colder upstairs.';e=applyFx(c[2]);}
  return {x,fx:e};}
const specWait = () => Math.max(0,(S.spN||0)-S.w);
function specDone(k,pts){gain(k,2+pts*.5);S.en=cl(S.en-15);S.spN=S.w+2;} // pts 0-10
const FXN = {m:['mor','morale'],c:['coach','manager'],r:['rel','club'],k:['fans','fans'],s:['fame','fame'],e:['en','energy']};
const fxTxt = f => [...Object.keys(FXN).filter(k=>f[k]).map(k=>`${FXN[k][1]} ${f[k]>0?'+':'−'}${Math.abs(f[k])}`),...(f.h?[money(f.h*S.con.wage)]:[])].join(' · ');
function applyFx(f){rel();const o=[];const ad=(k,n,v)=>{S[k]=cl(S[k]+v);o.push(`${n} ${v>0?'+':'−'}${Math.abs(v)}`);};
  if(f.m)ad('mor','morale',f.m);if(f.c)ad('coach','manager',f.c);if(f.r)ad('rel','club',f.r);if(f.k)ad('fans','fans',f.k);if(f.s)ad('fame','fame',f.s);if(f.e)ad('en','energy',f.e);
  if(f.h){let v=f.h==='ryzyko'?(R()<.3?4:-3)*S.con.wage:f.h*S.con.wage;v=Math.max(v,-S.cash);S.cash+=v;o.push(money(v));}
  if(f.x){const ks=SK.filter(k=>WG[grp()][k]>=.1).sort((a,b)=>S.p.sk[a]-S.p.sk[b]);const k=f.x==='slaba'?ks[0]:f.x==='atut'?ks.at(-1):f.x;gain(k,3);o.push(`${skn(k)} up`);}
  return o.join(' · ')||'No effect';}
function natCall(){S.nat=null;if(called()&&S.inj<3){const o=pick(Object.keys(NAT).filter(k=>k!==S.p.nat&&NAT[k][3]===NAT[S.p.nat][3]));S.nat={w:S.w,o};news('Called up!',`You are in the ${NAT[S.p.nat][0]} squad. Wednesday's opponents: ${NAT[o][0]}.`);S.mor=cl(S.mor+6);S.fame=cl(S.fame+1);}}

/* ---------- mecz ---------- */
function mkMatch(m){
  const nat=m.nat,mine=nat?S.p.nat:S.club,opp=m.home?m.a:m.h,role=roleAt(mine,nat);let on=null;
  if(!S.inj&&!S.ban){const u=R();on=role===2?(u<.94?0:60):role===1?(u<.5?0:ri(55,70)):u<.12?0:u<.6?ri(66,80):null;}
  const M={...m,mine,opp,sM:tStr(mine,nat),sO:tStr(opp,nat),role,on,min:0,g:[0,0],xg:[0,0],rt:6.1,gl:0,as:0,ok:0,tr:0,yel:0,out:false,eff:1,en0:S.en,log:[],used:[],pens:null,mates:squad(mine,nat),opps:squad(opp,nat),ana:S.ana||0};
  if(on!==null){const len=90-on,n=Math.max(1,Math.round(len/90*(4.3+R()*1.6)));M.mm=new Set();while(M.mm.size<n)M.mm.add(ri(on+3,89));}else M.mm=new Set();
  return M;
}
const onP = M => M.on!==null&&M.min>=M.on&&!M.out;
const mate = (M,att) => pick(M.mates.filter(x=>att?['ATT','WING','MID'].includes(POS[x.p][1]):x.p!=='BR')).n;
function lam(M,mine){const adv=M.nat||M.ko&&M.rd===RN[3]?0:M.home?2.5:-2.5;const d=(M.sM-M.sO+adv)*(mine?1:-1);const u=onP(M)?(mine?({ATT:.62,WING:.7,MID:.78,DEF:.92,GK:1})[grp()]:({GK:.62,DEF:.78,MID:.94})[grp()]||1):1;return 1.35*Math.exp(d*.042)*u;}
function step(M){ // kolejna minuta
  if(M.pens)return penStep(M);
  if(M.min>=90){if(M.ko&&M.g[0]===M.g[1]){M.pens={a:[],b:[]};return {k:'info',x:'Level after 90 minutes. It goes to penalties!',big:'Penalties'};}return {k:'end'};}
  M.min++;
  if(onP(M)){S.en=cl(S.en-.34*[.72,1,1.35][M.eff]*(1.35-S.p.sk.FIZ/200));if(R()<.00012+(S.en<15?.002:0)){M.out=true;const d=ri(6,45);injure(d,'in the match');return {k:'info',x:`You stay down. Injured, out for ${d} days.`,big:'Injury'};}}
  if(M.min===M.on&&M.on>0)return {k:'info',x:`The manager calls: you're on! Number ${ri(7,21)} comes off.`,big:"You're on"};
  if(M.min===45)return {k:'half',x:`Half-time. Score ${M.g[0]}:${M.g[1]}.`,big:'Half-time'};
  if(M.mm.has(M.min)&&onP(M)){const g=grp();if(R()<.055&&(g==='ATT'||g==='WING'||g==='MID'))return {k:'mom',id:'karny',x0:`Foul in the box by ${pick(M.opps).n}!`};if(g==='GK'&&R()<.06)return {k:'mom',id:'karnyB'};
    let l=Object.keys(MOM).filter(k=>MOM[k].g.split(' ').includes(g)&&!M.used.includes(k));if(!l.length){M.used=[];l=Object.keys(MOM).filter(k=>MOM[k].g.split(' ').includes(g));}const id=pick(l);M.used.push(id);return {k:'mom',id};}
  const a=lam(M,1)/90,b=lam(M,0)/90,u=R();
  if(u<a){M.g[0]++;M.xg[0]+=.35;const s=mate(M,1);return {k:'goal',me:1,x:pick([`Goal! ${s} finishes a fine move.`])};}
  if(u<a+b){M.g[1]++;M.xg[1]+=.35;if(onP(M)&&'GK DEF'.includes(grp()))M.rt-=.15;return {k:'goal',me:0,x:pick([`Goal for the opponents by ${pick(M.opps.slice(7)).n}.`])};}
  if(u<a+b+.055){const q=R()<a/(a+b);M.xg[q?0:1]+=.09;return {k:'miss',me:q,x:q?pick([`${mate(M,1)} shoots wide.`,`${mate(M,1)} heads it, the keeper saves.`,`Corner for your team.`]):pick([`${pick(M.opps.slice(6)).n} shoots over the bar.`,'They pin you in your own half.',`${pick(M.opps.slice(6)).n} hits the side netting.`])};}
  return null;
}
function penStep(M){const P=M.pens,n=P.a.length+P.b.length,turn=n%2===0;const s=a=>a.filter(Boolean).length;const la=Math.max(0,Math.max(5,P.b.length)-P.a.length),lb=Math.max(0,Math.max(5,P.a.length)-P.b.length);
  if(s(P.a)>s(P.b)+lb||s(P.b)>s(P.a)+la){M.pw=s(P.a)>s(P.b);return {k:'end'};}
  if(!M.out&&M.on!==null){if(grp()==='GK'&&!turn&&P.b.length===2)return {k:'mom',id:'karnyB',pen:1};if(grp()!=='GK'&&turn&&P.a.length===2)return {k:'mom',id:'karny',pen:1};}
  const ok=R()<.76;(turn?P.a:P.b).push(ok);return {k:'pen',me:turn,ok,x:turn?`${mate(M)}: ${ok?'scores with confidence.':'saved!'}`:`Opponent: ${ok?'scores.':'misses!'}`};}
const drawMods = M => (S.form-55)*.0012+(S.mor-60)*.0008+[-.03,0,.03][M.eff]+Math.min(0,(S.en-60)*.0022)+(S.own.korki?.01:0)+(S.own.menta?.02:0)+(M.ana?.02:0);
function resolveDraw(M,j,cv,pen){ // j: wynik judge()
  const ok=R()<j.p,out={ok,p:j.p,x:'',v:'nic',draw:1},rate=v=>{M.rt=cl(M.rt+v,3,10);},fl=ok&&cv>.1?.2:0;M.tr++;if(ok)M.ok++;
  if(j.k==='s'){if(pen){M.pens.a.push(ok);rate(ok?.5+fl:-.4);}else M.xg[0]+=j.p;
    if(ok){if(!pen){M.g[0]++;M.gl++;rate(1.05+fl);}out.v='gol';out.x=cv>.1?'GOAL! It curls past everyone and into the net!':pick(['GOAL! Right where you wanted it!','Goal! You strike it sweetly and it flies into the net!']);}
    else{if(!pen)rate(-.12);out.blk=!j.wide&&R()<(j.bl||0);out.v=out.blk?'blok':'obrona';out.wide=j.wide;out.post=!out.blk&&!j.wide&&j.edge;out.x=out.blk?'A defender throws himself in and blocks the shot.':out.wide?'Wide of the goal.':out.post?'Off the post! Centimetres away.':'The keeper stretches and saves!';}return out;}
  if(ok){M.xg[0]+=j.q;if(R()<j.q){M.g[0]++;M.as++;rate(.75+fl);out.v='ast';out.x=`Assist! Perfect pass, ${j.n} finds the net!`;}else if(j.q<.1){rate(.1+fl);out.v='plus';out.x=`Good pass. ${j.n} keeps the ball.`;}else{rate(.22+fl);out.v='podanie';out.x=`Great ball, but ${j.n} wastes the chance.`;}}
  else{rate(-.16);if(R()<.1){M.g[1]++;M.xg[1]+=.3;rate(-.3);out.v='strata';out.x='Ball lost! They break and score.';}else{out.v='blok';out.x=j.bl>.3?'A defender cuts out the pass.':'Not accurate enough, they take the ball.';}}
  return out;}
function odds(M,o,id){const pen=MOM[id].pen,sk=o.s.reduce((a,k)=>a+S.p.sk[k],0)/o.s.length;let p=o.b*(!pen&&o.r==='gol'?(typeof L!=='undefined'&&L&&L.M===M&&!M.auto?.95:.68):1)+(pen?(sk-60)*.0035:(sk-(M.sO*.94+3))*(o.r==='gol'?.006:.0085));
  p+=(S.form-55)*.0012+(S.mor-60)*.0008+[-.03,0,.03][M.eff]+Math.min(0,(S.en-60)*.0022)+(S.own.korki?.01:0)+(S.own.menta?.02:0)+(M.ana?.02:0);
  if(!pen&&!M.nat&&lang()<4)p-=(4-lang())*.01;if(o.s.includes(STY[S.sty][1]))p+=.04;return cl(p,.04,pen?.93:.94);}
const PAY = r => r==='gol'?4:r.startsWith('dalej')?3:r.startsWith('ast')?(+r.slice(4)>.32?3:2):r==='stop'?3:1;
const PAYN = ['','low','medium','high','decisive'];
function resolve(M,id,i,pen,force){ // force: wynik pojedynku rozegranego przez gracza
  const o=MOM[id].o[i],p=odds(M,o,id),ok=force??R()<p,fl=ok?(o.f||0):0;M.tr++;if(ok)M.ok++;
  const out={ok,p,x:'',v:'nic'};const rate=v=>{M.rt=cl(M.rt+v,3,10);};
  if(pen){(id==='karny'?M.pens.a:M.pens.b).push(id==='karny'?ok:!ok);rate(ok?.5+fl:-.4);out.v=id==='karny'?(ok?'gol':'obrona'):(ok?'stop':'strata');out.x=ok?(id==='karny'?'Flawless! Straight into the net.':'Saved! You read him perfectly.'):(id==='karny'?'The keeper guesses right. Not this time.':'He fooled you. Goal for the opponents.');return out;}
  if(o.r==='gol')M.xg[0]+=o.b;
  if(ok){
    if(o.r==='gol'){M.g[0]++;M.gl++;rate(1.05+fl);out.v='gol';out.x=pick(['GOAL! The net ripples and the stadium erupts!','Yes! The keeper did not even move!','Goal! You run to the corner with the team behind you!']);}
    else if(o.r.startsWith('ast')){const n=mate(M,1),q=cl(+o.r.slice(4)+(M.sM-M.sO)*.008,.08,.8);M.xg[0]+=q;if(R()<q){M.g[0]++;M.as++;rate(.75+fl);out.v='ast';out.x=`Assist! Right on the boot, ${n} finds the net!`;}else{rate(.22+fl);out.v='podanie';out.x=`Great ball, but ${n} wastes the chance.`;}}
    else if(o.r.startsWith('dalej')){rate(.18+fl);out.v='dalej';out.next=o.r.slice(6);out.x='You did it! The attack goes on.';}
    else if(o.r==='stop'){rate((grp()==='GK'?.42:.36)+fl);out.v='stop';out.x=grp()==='GK'?pick(['Saved! What a stop!','Safe hands. Your teammates applaud.']):pick(['Clean! The ball is yours.','Great challenge, danger over.']);}
    else{rate(.09+fl);out.v='plus';out.x='Calm and clever. Your team keeps the ball.';}
  }else{
    const z=o.z||'nic';rate(o.r==='gol'?-.12:-.16);
    const conc=t=>{M.g[1]++;M.xg[1]+=.4;rate(grp()==='GK'?-.2:-.35);out.v='strata';out.x=t;};
    if(z==='gol')conc('The ball hits the net. Goal for the opponents.');
    else if(z.startsWith('kontra')){if(R()<+z.slice(7)*.6)conc('Ball lost! They punish the mistake and score.');else{M.xg[1]+=.2;out.near=1;out.x='It did not come off. Luckily they miss.';}}
    else if(z==='faul'||z==='karny'){M.yel++;const red=M.yel>1;if(red){M.out=true;S.ban=1;rate(-.8);}
      if(z==='karny'&&R()<.75)conc(`Foul in the box! ${red?'Red card':'Yellow card'} and they score the penalty.`);else out.x=red?'Second yellow, red card! You are off.':'Late tackle. Yellow card.';out.card=red?'red':'yel';}
    else out.x=o.r==='gol'?pick(['The keeper stretches and saves!','Past the post! So close.','It hits the bar!']):pick(['The defender reads it and takes the ball.','Too strong, it runs out of play.','Your opponent was quicker.']);
    if(o.r==='gol')out.v='obrona';
  }
  if(MOM[id].duel){if(!ok&&out.v==='nic'&&!out.card&&(o.z||'nic')==='nic')out.x='Your opponent was better and takes the ball.';out.x=(ok?'Duel won! ':'Duel lost. ')+out.x.replace('You did it! ','');}
  return out;
}
function finish(M){
  const w=M.g[0]>M.g[1]||M.pw===true,l=M.g[0]<M.g[1]||M.pw===false,played=M.on!==null&&(M.on===0||M.min>=M.on),mins=played?90-M.on:0;
  if(played){M.rt+=w?.3:l?-.2:0;if(M.g[1]===0&&'GK DEF'.includes(grp()))M.rt+=.45;M.rt=cl(M.rt,3,10);}
  const r=Math.round(M.rt*10)/10,b=M.nat?S.natS:S.sea;const old={form:S.form,coach:S.coach,fans:S.fans,fame:S.fame};
  if(played){statAdd(M,r,w,l,mins);
    b.m++;b.g+=M.gl;b.a+=M.as;b.rs+=r;if(M.g[1]===0&&grp()==='GK')b.cs=(b.cs||0)+1;if(M.comp==='liga'){S.sea.lg+=M.gl;}
    S.tot.m++;S.tot.g+=M.gl;S.tot.a+=M.as;S.lastR=[...S.lastR,r].slice(-8);
    S.form=cl(S.form*.78+cl(45+(r-6)*25)*.22*(mins>45?1:1));S.coach=cl(S.coach+(r-6.5)*1.7);S.fans=cl(S.fans+(r-6.4)*2.2+M.gl*.8);
    const lv=S.str[S.club]/75*(M.comp==='euro'||M.nat?1.8:1);S.fame=cl(S.fame+Math.max(-.4,((r-6.6)*.55+M.gl*.4+M.as*.2)*.6*lv*(1-S.fame/112)));
    const k=SK.filter(k=>WG[grp()][k]>.1);for(let i=0;i<3;i++)gain(pick(k),.9*mins/90*cl(r-5.4,.4,2.4));gain('MEN',.4);
    if(M.gl>=3)news('Hat-trick!',`${M.gl} goals in one match. The match ball goes home with you.`);else if(r>=8.5)news('Man of the week',`Rated ${String(r)} against ${tName(M.opp,M.nat)}. Everyone is talking about you.`);
    if(S.tot.g>0&&S.tot.g-M.gl===0&&M.gl)news('First goal','The first goal of your career. You will never forget it.');
  }else{S.mor=cl(S.mor-(S.inj||S.ban?0:3));S.form+=(50-S.form)*.05;}
  if(S.ban&&!(M.yel>1))S.ban=0;S.mor=cl(S.mor+(w?4:l?-4:0));S.ana=0;S.played=true;S.plan[S.d][0]=S.plan[S.d][1]=null;
  const sc=M.home?[...M.g]:[M.g[1],M.g[0]];simDay({h:M.h,a:M.a,nat:M.nat,sc,win:M.pw==null?null:M.pw?M.mine:M.opp});
  S.res.unshift({c:M.comp,n:M.n,h:M.h,a:M.a,nat:M.nat,sc,r:played?r:null,gl:M.gl,as:M.as,p:M.pw==null?null:M.pw,w:w?1:l?-1:0});S.res.length=Math.min(S.res.length,30);
  return {r,w,l,played,mins,d:{form:S.form-old.form,coach:S.coach-old.coach,fans:S.fans-old.fans,fame:S.fame-old.fame}};
}
/* szybka symulacja: wybiera opcję o najlepszym oczekiwanym zysku */
function autoOpt(M,id){const val=r=>r==='gol'?1:r==='stop'?.7:r.startsWith('dalej')?.45:r.startsWith('ast')?.1+ +r.slice(4)*.75:.08;return MOM[id].o.map((o,i)=>[odds(M,o,id)*val(o.r),i]).sort((a,b)=>b[0]-a[0])[0][1];}
function autoPlay(M){M.auto=1;for(let i=0;i<400;i++){const e=step(M);if(!e)continue;if(e.k==='end')break;if(e.k==='mom'){let id=e.id;while(id){id=resolve(M,id,autoOpt(M,id),e.pen).next;}}}return M;}

/* ---------- sezon i transfery ---------- */
const newSea = () => ({m:0,g:0,a:0,rs:0,lg:0,cs:0,tr:[],ov0:0});
function startSeason(){S.spN=0;S.w=0;S.d=0;S.phase='sezon';S.T=S.str.map(()=>[0,0,0,0,0,0,0]);S.sc={};S.last=[];S.res=[];S.sea=newSea();S.sx=newSt();S.sea.ov0=ov();S.wk={};S.plan=Array.from({length:7},()=>[null,null,null]);S.tour=null;S.nat=null;S.played=false;S.en=100;S.offers=[];
  startCups();
  fillPlan(S.tpl);for(const T of [S.euro,S.euro2])if(T.t.includes(S.club))news(T.n,`Your club plays in the ${T.n} this season!`);if(S.sup.t.includes(S.club))news(S.sup.n,'The season opens with a final on Wednesday!');}
function seasonEnd(){
  const c=S.club,cc=cCty(c),t=S.tier[c],pl=place(c),b=S.sea,ln=LG[cc].n[t];if(pl===1)trophy(ln,[5,3,2][t]);
  const rep=scorers();if(rep[0]?.me&&S.sea.lg>7){b.tr.push('Top scorer');S.troph.push({n:'Top scorer',y:S.y});S.fame=cl(S.fame+4);}
  const avg=b.m?b.rs/b.m:0;S.gala=mkGala();
  S.hist.push({y:S.y,c,t,pl,m:b.m,g:b.g,a:b.a,avg,ov:Math.round(ov()),tr:[...b.tr]});
  // awanse, spadki i kwalifikacja do pucharów
  [S.eq,S.eq2]=euQual();S.chs=Object.fromEntries(CC.map(k=>[k,table(k,0).slice(0,2)]));S.cwin=S.cup?.win!=null?{c:cCty(S.cup.win),i:S.cup.win}:null;
  if(!S.po)mkPO();const sim=(h,a,n,k)=>{const [x,y]=simScore(S.str[h],S.str[a],k===3);return {win:x>y?h:y>x?a:R()<.5?h:a};};poDay(0,sim);poDay(3,sim);
  const up=[],dn=[];for(const k of CC)for(const q of [0,1]){dn.push(...table(k,q).slice(-2));up.push(...table(k,q+1).slice(0,2));}for(const p of S.po)if(p.win===p.w){up.push(p.w);dn.push(p.x);}
  for(const i of up){S.tier[i]--;S.str[i]+=2.5;}for(const i of dn){S.tier[i]++;S.str[i]-=2.5;}
  const mt=S.tier[c];S.moved=t-mt;if(S.moved)news(S.moved>0?'Promoted!':'Relegated',`Next year you play in the ${LG[cc].n[mt]}.`);
  // siła wraca do poziomu klubu, ale kto awansował, ten dorasta do nowej ligi; klub gracza utrzymuje swój postęp
  if(S.str[c]<84)S.str[c]+=Math.min(2,b.tr.length*.6);
  for(let i=0;i<216;i++){const k=cCty(i),h=homeT(i),q=S.tier[i],[lo,hi]=LG[k].s[h];let bs=hi-(hi-lo)*(i%12)/11;if(q<h)bs=Math.max(bs,LG[k].s[q][0]+1.5);if(q>h)bs=Math.min(bs,LG[k].s[q][1]-1);if(i===c)bs=Math.max(bs,S.str[i]-4);S.str[i]=cl(S.str[i]+(bs-S.str[i])*.15+(R()-.5)*3.2,36,92);}
  S.sum={y:S.y,c,pl,ln,t,...b,avg,ov1:ov(),tr:[...b.tr]};S.phase='podsum';
}
function afterSummary(){const y=S.y+1;
  if(y%2===0){const eu=NAT[S.p.nat][3],E=Object.keys(NAT).filter(k=>NAT[k][3]),N=Object.keys(NAT).filter(k=>!NAT[k][3]);let t,n;
    if(y%4===0&&eu){t=E;n=`European Championship ${y}`;}else{n=y%4===0?`Continental Cup ${y}`:`World Championship ${y}`;const e=E.filter(k=>k!==S.p.nat).sort((a,b)=>NAT[b][1]+R()*8-NAT[a][1]-R()*8);t=[...N,...(eu?[S.p.nat]:[]),...e].slice(0,16);}
    t=[...t].sort((a,b)=>NAT[b][1]-NAT[a][1]);const g=[[],[],[],[]];for(let i=0;i<4;i++){const s=t.slice(i*4,i*4+4).sort(()=>R()-.5);s.forEach((k,j)=>g[j].push(k));}
    S.tour={n,g,t:Object.fromEntries(t.map(k=>[k,[0,0,0,0]])),in:called()&&S.inj<20};
    if(S.tour.in){S.phase='turniej';S.w=W_T0;S.d=0;S.en=100;S.inj=0;S.ban=0;S.natS=S.natS||newSea();S.plan=Array.from({length:7},()=>[null,null,null]);fillPlan('lekko');news(n,'You made the tournament squad!');return;}
    S.w=W_T0;for(let i=0;i<6;i++)tourStep(i,(h,a)=>{const [x,z]=simScore(NAT[h][1],NAT[a][1],1);return {x,y:z,win:x>z?h:z>x?a:R()<.5?h:a};});}
  toSummer();}
function endTour(){for(let i=S.tour.ko?3+S.tour.r:3;i<6&&!S.tour.win;i++)tourStep(i,(h,a)=>{const [x,z]=simScore(NAT[h][1],NAT[a][1],1);return {x,y:z,win:x>z?h:z>x?a:R()<.5?h:a};});toSummer();}
function toSummer(){S.phase='lato';S.p.age++;S.con.y--;S.inj=0;S.ban=0;
  const p=S.p;if(p.age>=31){const f=(p.age-30)*.55;for(const k of SK)p.sk[k]=cl(p.sk[k]-f*(({TEM:1.5,FIZ:1.2,MEN:-.2,POD:.3})[k]??.7),20,99);for(const k of SK)p.cap[k]=Math.max(p.sk[k],p.cap[k]-f);}
  if(p.age>=31)for(const k of SK)p.sk[k]=cl(p.sk[k],20,99);
  S.offers=mkOffers(0);S.renew=S.con.y<=1?renewal():null;S.fund=Math.round((S.fund||0)*(1.01+R()*.07));}
function renewal(){const r=roleAt();if(rel()<15)return null;if(r===0&&S.con.y<=0&&R()<.5)return null;return {i:S.club,wage:Math.max(Math.round(S.con.wage*.8),Math.round(wageFor(ov(),cCty(S.club),[.85,1,1.15][r])*(1+(rel()-55)/300)/5)*5),yr:3,role:r,fee:0,pat:3,ren:1};}
function mkOffers(win){const o=ov(),av=S.sea.m?S.sea.rs/S.sea.m:6.3,hot=(av-6.6)*4+(S.fame-30)/25+(S.p.age<22?2:0),out=[];
  const cand=S.str.map((s,i)=>i).filter(i=>i!==S.club&&S.str[i]>=o-7&&S.str[i]<=o+3+cl(hot,-2,5));const w=S.wantT?2:0;S.wantT=0;for(const x of ints().filter(x=>x.v>=50&&inReach(x.i,4)).sort((a,b)=>b.v-a.v).slice(0,4))out.push(mkOffer(x.i));const n=(win?(R()<.35?1:0):cl(3+Math.round(hot/2),2,5))+w;
  let pool=cand.length?cand:S.str.map((s,i)=>[Math.abs(s-o),i]).sort((a,b)=>a[0]-b[0]).slice(1,9).map(x=>x[1]).filter(i=>i!==S.club);
  pool=pool.filter(i=>!out.some(x=>x.i===i));
  while(out.length<n&&pool.length){pool.sort((a,b)=>S.str[b]+R()*14-S.str[a]-R()*14);const i=pool.shift();if(out.filter(x=>cCty(x.i)===cCty(i)).length>1)continue;out.push(mkOffer(i));}
  return out.sort((a,b)=>S.str[b.i]-S.str[a.i]);}
const askP = (o,m) => cl(.92-(m-1)*2.6+(S.fame-30)*.003+(3-o.pat)*-.12,.05,.95);
function sign(o,winter){const old=S.club;if(o.ren){S.con={wage:o.wage,y:o.yr,role:o.prom?2:0};news('New contract',`You stay at the club. ${money(o.wage)} a week.`);return;}
  S.int=ints().filter(x=>x.i!==o.i);S.bidN=null;if(cCty(old)!==cCty(o.i)||S.tier[old]!==S.tier[o.i])S.sea.lg=0;S.club=o.i;S.con={wage:o.wage,y:o.yr,role:o.prom?2:0};S.coach=52;S.rel=55;S.wantT=0;S.relA=0;S.fans=45;S.cash+=Math.round(o.wage*3);S.fame=cl(S.fame+Math.max(0,(S.str[o.i]-S.str[old])*.25));S.clubs=(S.clubs||1)+1;
  news('Transfer!',`New club: ${cName(o.i)}. Signing bonus: ${money(o.wage*3)}.`);if(cCty(o.i)===S.p.nat)S.lang[S.p.nat]=8;S.mor=cl(S.mor+8);S.offers=[];}
function scorers(){const c=cCty(S.club),a=members(c,S.tier[S.club]).map(i=>({n:squad(i).find(x=>x.p==='N').n,i,g:S.sc[i]||0}));a.push({n:S.p.name,i:S.club,g:S.sea.lg,me:1});return a.sort((x,y)=>y.g-x.g||(x.me?-1:1));}
function newCareer(c){
  const g=POS[c.pos][1],w=WG[g],sk={},cap={},b=BG[c.bg][2],pot=ri(87,94);
  for(const k of SK)sk[k]=40+w[k]*34+(b[k]||0)+R()*3;let d=48-ovOf(sk,g);for(const k of SK){sk[k]=cl(sk[k]+(w[k]?d:0),18,70);cap[k]=cl(pot-9+w[k]*42+(b[k]||0)*.8+(w[k]?0:-22),35,98);}
  const str=[],tier=[];CC.forEach(k=>{for(let j=0;j<24;j++){const t=j<12?0:1,[lo,hi]=LG[k].s[t];str.push(hi-(hi-lo)*(j%12)/11+(R()-.5)*2);tier.push(t);}});CC.forEach(k=>{for(let j=0;j<12;j++){const [lo,hi]=LG[k].s[2];str.push(hi-(hi-lo)*j/11+(R()-.5)*2);tier.push(2);}});
  S={v:1,p:{name:c.name.trim().slice(0,24)||'Jack New',nat:c.nat,pos:c.pos,age:17,look:c.look,sk,cap,num:c.pos==='BR'?1:c.pos==='N'?9:ri(12,39)},y:2026,str,tier,club:c.club,con:{wage:wageFor(48,cCty(c.club),.9),y:2,role:2},en:100,form:55,mor:70,cash:3000,fame:3,coach:50,rel:55,fans:40,lang:{[c.nat]:8},inj:0,ban:0,own:{},spon:[],fund:0,sty:c.sty,styY:0,focus:'auto',tpl:'balans',news:[],unread:0,troph:[],hist:[],tot:{m:0,g:0,a:0},natS:newSea(),lastR:[],w:0,d:0,fin:null};
  startSeason();news('First contract',`Welcome to ${cName(S.club)}. Your locker is waiting.`);}
const starters = c => {const o=CC.indexOf(c)*24+12;return [o+5,o+10,144+CC.indexOf(c)*12+3];};
const legacy = () => Math.round(S.tot.g*2+S.tot.a*1.5+S.tot.m*.5+S.troph.length*40+S.natS.m*3+Math.max(0,...S.hist.map(h=>h.ov))*4);
