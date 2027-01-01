// Rynek transferowy, baraże, puchary z grupami i gala nagród.
/* ---------- puchary ---------- */
const euro2Name='Europe Shield';
const EURG={2:0,5:1,10:2},EURKO={17:1,22:2},LCUPW={4:0,9:1,14:2,20:3};
const euW=T=>T?.g?EURKO:EURW;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
function mkEuro(n,t){const a=t.slice(0,16),g=[[],[],[],[]];for(let i=0;i<4;i++)shuf(a.slice(i*4,i*4+4)).forEach((k,j)=>g[j].push(k));return {n,g,q:Object.fromEntries(a.map(k=>[k,[0,0,0,0]])),gi:0,t:a,r:0};}
const euTab=(T,g)=>[...g].sort((a,b)=>T.q[b][3]-T.q[a][3]||(T.q[b][1]-T.q[b][2])-(T.q[a][1]-T.q[a][2])||T.q[b][1]-T.q[a][1]||S.str[b]-S.str[a]);
function euDay(T,i,go){if(!T?.g||T.gi!==i)return;T.log=[];for(const g of T.g)for(const [x,y] of GP[i]){const r=go(g[x],g[y],0,0),f=(k,a,b)=>{const t=T.q[k];t[0]++;t[1]+=a;t[2]+=b;t[3]+=a>b?3:a===b?1:0;};f(g[x],r.x,r.y);f(g[y],r.y,r.x);T.log.push([g[x],g[y],r.x,r.y]);}
  T.gi++;if(i<2)return;const q=T.g.map(g=>euTab(T,g)),had=T.t.includes(S.club);T.t=[q[0][0],q[1][1],q[2][0],q[3][1],q[1][0],q[0][1],q[3][0],q[2][1]];T.r=1;
  if(had)news(T.n,T.t.includes(S.club)?'Through the group stage! The quarter-final awaits in spring.':'Your club is out after the group stage.');}
function euQual(){ // kto gra w Europie po tym sezonie
  const top=CC.flatMap(k=>table(k,0).slice(0,3).map((i,j)=>[i,j,S.str[i]])).sort((a,b)=>(a[1]>1)-(b[1]>1)||b[2]-a[2]).map(x=>x[0]),e1=top.slice(0,16),e2=top.slice(16);
  for(const i of [S.cup?.win,S.euro2?.win])if(i!=null&&!e1.includes(i)&&!e2.includes(i))e2.push(i);
  for(const p of [3,4,5])for(const i of CC.map(k=>table(k,0)[p]).sort((a,b)=>S.str[b]-S.str[a]))if(e2.length<16&&!e2.includes(i)&&!e1.includes(i))e2.push(i);
  return [e1,e2];}
function startCups(){const c=cCty(S.club),srt=t=>members(c,t).sort((a,b)=>S.str[b]-S.str[a]);
  const o=members(c,0).concat(srt(1).slice(0,4));if(!o.includes(S.club))o[15]=S.club;S.cup={n:LG[c].cup,t:shuf(o),r:0};
  S.lcup=mkLcup(c,16,1);const q=CC.flatMap(k=>members(k,0).sort((a,b)=>S.str[b]-S.str[a]).slice(0,6).map((i,j)=>[i,j])),bs=(a,b)=>S.str[b]-S.str[a];
  let e1=S.eq?.slice(),e2=S.eq2?.slice();if(!e1)e1=q.filter(x=>x[1]<3).map(x=>x[0]).sort(bs).slice(0,16);if(!e2)e2=q.map(x=>x[0]).filter(i=>!e1.includes(i)).sort(bs).slice(0,16);
  const ew=S.euro?.win,ew2=S.euro2?.win;S.euro=mkEuro(euroName,e1.sort(bs));S.euro2=mkEuro(euro2Name,e2.sort(bs));
  const ch=S.chs?.[c]||srt(0).slice(0,2),cw=S.cwin&&S.cwin.c===c?S.cwin.i:null;S.sup={n:LG[c].cup.replace('Cup','Super Cup'),t:[ch[0],cw!=null&&cw!==ch[0]?cw:ch[1]],r:3};
  S.esup=ew!=null&&ew2!=null&&ew!==ew2?{n:'European Super Cup',t:[ew,ew2],r:3}:null;S.po=null;}
function mkLcup(c,n,inn){const a=[...shuf(members(c,0)).slice(0,6),...shuf(members(c,1)).slice(0,5),...shuf(members(c,2)).slice(0,5)].filter(i=>i!==S.club);const t=(n<16?a.sort((x,y)=>S.str[y]-S.str[x]):a).slice(0,inn?n-1:n);if(inn)t.push(S.club);return {n:LG[c].cup.replace('Cup','League Cup'),t:shuf(t),r:0};}
function midCups(){ // nowy klub w innym kraju w trakcie sezonu
  const c=cCty(S.club);if(S.cup?.n===LG[c].cup)return;const done=W=>Object.keys(W).filter(w=>+w<S.w||+w===S.w&&(S.d>2||S.d===2&&S.played)).length;
  let r=done(CUPW),n=16>>r,inn=r===0||R()<.5,t=members(c,0).concat(members(c,1).slice(0,4)).filter(i=>i!==S.club).slice(0,inn?n-1:n);if(inn)t.push(S.club);S.cup={n:LG[c].cup,t:shuf(t),r};
  r=done(LCUPW);if(r<4)S.lcup={...mkLcup(c,16>>r,r===0||R()<.5),r};}
const TROF={[euroName]:9,[euro2Name]:6};

/* ---------- baraże ---------- */
function mkPO(){S.po=CC.flatMap(k=>[0,1].map(t=>{const lo=table(k,t+1);return {k,t,s:[lo[2],lo[3]],x:table(k,t)[9],w:null,win:null};}));
  const q=S.po.find(p=>p.s.includes(S.club)||p.x===S.club);if(q)news('Play-offs!',q.x===S.club?'Your club finished 10th. One match on Thursday decides whether you stay up.':'Your club made the play-offs. Two wins and you go up!');}
function poMatch(d){const c=S.club;for(const p of S.po||[]){if(d===0&&p.w==null&&p.s.includes(c))return mk('baraz','Promotion play-off','semi-final',p.s[0],p.s[1],1);if(d===3&&p.win==null&&p.w!=null&&(p.w===c||p.x===c))return mk('baraz',p.x===c?'Relegation play-off':'Promotion play-off','final',p.w,p.x,1);}return null;}
function poDay(d,go){for(const p of S.po||[]){if(d===0&&p.w==null){p.w=go(p.s[0],p.s[1],0,0).win;if(p.s.includes(S.club))news('Play-offs',p.w===S.club?'You win the semi-final! One more match to promotion.':'The play-off dream is over.');}
  else if(d===3&&p.win==null&&p.w!=null){p.win=go(p.w,p.x,0,3).win;if(p.w===S.club||p.x===S.club)news('Play-offs',p.win===S.club?(p.x===S.club?'You stay up!':'You did it! Promoted through the play-offs!'):(p.x===S.club?'You lose and go down.':'So close. You stay in this league for another year.'));}}}

/* ---------- rynek: zainteresowanie klubów i okna ---------- */
// przeciętna ocena na danej pozycji: bramkarz i obrońca rzadziej dostają ósemki
const AVB={ATT:6.95,WING:6.9,MID:6.9,DEF:6.65,GK:6.5};
const INTN=v=>v<35?'Watching':v<60?'Interested':v<80?'Very interested':'Ready to bid';
const ints=()=>S.int||(S.int=[]);
const winOpen=()=>S.phase==='zima'||S.phase==='lato'||S.phase==='sezon'&&(S.w<=1||S.w===12);
const avL=()=>S.lastR.length?S.lastR.slice(-5).reduce((a,b)=>a+b,0)/Math.min(5,S.lastR.length):6.3;
const inReach=(i,x=0)=>i!==S.club&&S.str[i]>=ov()-6&&S.str[i]<=ov()+4+x+cl((avL()-6.7)*5,-2,5);
function addInt(i,v,by){if(ints().some(x=>x.i===i)||i===S.club)return 0;S.int.push({i,v});news(by||'Scouts in the stands',`${cName(i)} (${LG[cCty(i)].n[S.tier[i]]}) ${by?'will keep an eye on you.':'sent a scout to watch you.'}`);return 1;}
function intWeek(){const a=avL(),up=cl((a-AVB[grp()])*7+(S.form-60)*.06-(S.inj>6?4:0)-.5,-8,5);
  for(const x of ints()){const b=x.v;x.v=cl(x.v+up+ri(-4,5)-(inReach(x.i,3)?0:7));if(b<60&&x.v>=60)news('Transfer talk',`${cName(x.i)} are very interested in you. Expect a bid when the window opens.`);if(x.v<=6&&b>25)news('Transfer talk',`${cName(x.i)} are looking at other players.`);}
  S.int=S.int.filter(x=>x.v>6&&x.i!==S.club);
  if(S.int.length<5&&S.sea.m>1&&R()<cl(.1+(a-AVB[grp()]+.2)*.25+S.fame/500+(S.p.age<22?.06:0)+(S.wantT?.25:0),.02,.6)){const l=S.str.map((s,i)=>i).filter(i=>inReach(i)&&!S.int.some(x=>x.i===i)).sort((p,q)=>S.str[q]-S.str[p]+(R()-.5)*16);if(l.length)addInt(l[0],ri(18,38));}
  if(S.w===1||S.w===12){if(S.offers.length)news('Window closed','The transfer window is shut. Unsigned offers are gone.');S.offers=[];}}
const askFee=()=>value()*(1+(roleAt()===2?.12:0)+(rel()>70?.08:0)-(S.wantT?.35:0));
function marketDay(){if(!winOpen()||S.phase!=='sezon')return;if(S.offers.length>2)return;for(const x of ints())if(x.v>=60&&!S.offers.some(o=>o.i===x.i)&&R()<.02+(x.v-60)*.002){const fee=S.con.y>0?Math.round(value()*(x.bid||(.85+R()*.4))/1e4)*1e4:0;
    if(S.con.y>0&&fee<askFee()){news('Bid rejected',`${cName(S.club)} turn down ${money(fee)} from ${cName(x.i)}. They may come back with more.`);x.bid=(x.bid||.9)+.15;x.v-=4;}
    else{S.offers.push(mkOffer(x.i,fee));S.bidN=x.i;news('Transfer offer!',`${cName(x.i)} have agreed a fee${fee?' of '+money(fee):''}. Now it is up to you.`);}return;}}
function mkOffer(i,fee){const r=roleAt(i,0,1),o=ov();return {i,wage:Math.max(150,wageFor(o,cCty(i),[.85,1,1.12][r]*(.95+R()*.25)*[1.05,.85,.7][S.tier[i]])),yr:ri(2,5),role:r,fee:fee??(S.con.y>0?Math.round(value()*(.9+R()*.5)/1e4)*1e4:0),pat:3};}
const agFree=()=>S.agW!==S.y*100+S.w;
function agPush(i){const x=ints().find(x=>x.i===i);if(!x||!agFree())return '';S.agW=S.y*100+S.w;const ok=R()<cl(.55+(avL()-6.6)*.3,.25,.9);x.v=cl(x.v+(ok?ri(10,18):-3));if(R()<.3){S.rel=cl(rel()-5);return (ok?'They like what they hear. ':'They are not convinced. ')+'The press found out, and your club is annoyed.';}return ok?'They like what they hear.':'They are not convinced yet.';}
function agFind(k){if(!agFree())return '';S.agW=S.y*100+S.w;const l=S.str.map((s,i)=>i).filter(i=>cCty(i)===k&&inReach(i,2)&&!ints().some(x=>x.i===i)).sort((a,b)=>S.str[b]-S.str[a]+(R()-.5)*14);
  if(!l.length)return `No club in ${NAT[k][0]} fits your level right now.`;if(R()>.45+(avL()-6.5)*.35+S.fame/200)return 'Your agent made calls, but nobody is ready to listen yet. Play well and try again.';S.int.length>5&&S.int.sort((a,b)=>b.v-a.v).pop();addInt(l[0],ri(24,42),'Your agent at work');return `${cName(l[0])} will keep an eye on you.`;}

/* ---------- nagrody na koniec sezonu ---------- */
const AWF={ball:12,boot:6,pots:4,rise:5,young:3,glove:4,team:2,fans:1};
const clubB=i=>{const p=place(i);return (S.tier[i]?0:[3,2,1.5,1,.5][p-1]||0)+(S.euro?.win===i?3:0)+(S.euro2?.win===i?1.5:0)+(S.cup?.win===i?1:0);};
function starsOf(cl_){return cl_.flatMap(i=>{const b=clubB(i),tg=S.T[i][4],own=cCty(i)===cCty(S.club)&&S.tier[i]===S.tier[S.club];let n1=1;return squad(i).slice(0,11).map(x=>{const g=POS[x.p][1],h=hash(x.n+i+'f'+S.y);let q=Math.round(tg*({ATT:.42+h*.25,WING:.13+h*.1,MID:.07+h*.09,DEF:.03+h*.03})[g]||0);if(own&&x.p==='N'&&n1){n1=0;q=S.sc[i]||0;}
  return {n:x.n,i,p:x.p,gr:g,age:18+Math.floor(hash(x.n+i+'w')*16),g:q,s:x.r+b+h*7.5+q*.1-(g==='DEF'||g==='GK'?1:0)};});});}
function mkGala(){const b=S.sea,av=b.m?b.rs/b.m:0,c=S.club,t=S.tier[c],cc=cCty(c),ln=LG[cc].n[t],A=[],gr=grp();
  const M={n:S.p.name,i:c,p:S.p.pos,gr,age:S.p.age,me:1,g:b.g,lg:b.lg,s:ov()+(av-AVB[gr]+.15)*6.5+clubB(c)+Math.min(35,b.g)*.1+Math.min(20,b.a)*.06-Math.max(0,18-b.m)*2.5};
  const all=starsOf(CC.flatMap(k=>members(k,0))),lig=t?starsOf(members(cc,t)):all.filter(x=>cCty(x.i)===cc),by=(a,b)=>b.s-a.s;
  const add=(k,n,x,l,must,sz=3)=>{l=[...l,M].sort(by);const rk=l.findIndex(x=>x.me)+1;if(!must&&rk>3)return;A.push({k,n,x,rk,won:rk===1,l:l.slice(0,sz).map(o=>({n:o.n,i:o.i,p:o.p,g:o.g,me:o.me}))});};
  if(b.m>7)add('fans',"Fans' Player of the Season",cName(c),lig.filter(x=>x.i===c).map(x=>({...x,s:x.s+1})),0);
  if(gr==='GK')add('glove','Golden Glove',`Best goalkeeper, ${ln}`,lig.filter(x=>x.p==='BR'),0);
  if(M.age<22)add('young','Young Player of the Season',`${ln}, under 22`,lig.filter(x=>x.age<22),0);
  const F={GK:1,DEF:4,MID:3,WING:2,ATT:1},T=Object.entries(F).flatMap(([g,n])=>[...lig,M].filter(x=>x.gr===g).sort(by).slice(0,n));
  if(T.includes(M))A.push({k:'team',n:'Team of the Season',x:ln,rk:1,won:true,l:T.map(o=>({n:o.n,i:o.i,p:o.p,me:o.me}))});
  add('pots','Player of the Season',ln,lig,0);
  if(M.age<22&&t===0)add('rise','Rising Star Award','Best player under 22 in Europe',all.filter(x=>x.age<22),0);
  const bt=[...all,...(t?[]:[{...M,g:b.lg}])].sort((a,b)=>b.g-a.g||(a.me?-1:1)),br=bt.findIndex(x=>x.me)+1;A.push({k:'boot',n:'Golden Boot',x:'Most league goals in Europe',rk:br,won:br===1,l:bt.slice(0,5).map(o=>({n:o.n,i:o.i,p:o.p,g:o.g,me:o.me}))});
  const W={...M,s:M.s-t*14};const bl=[...all,W].sort(by),rk=bl.findIndex(x=>x.me)+1;A.push({k:'ball',n:'Golden Ball',x:'The best player in the world',rk,won:rk===1,l:bl.slice(0,10).map(o=>({n:o.n,i:o.i,p:o.p,g:o.g,me:o.me}))});
  return {a:A,i:0,o:0,y:S.y};}
function endGala(){const G=S.gala;if(!G)return;S.gala=null;for(const a of G.a)if(a.won){S.troph.push({n:a.n,y:G.y});S.hist.at(-1)?.tr.push(a.n);S.fame=cl(S.fame+AWF[a.k]);S.mor=cl(S.mor+4);if(a.k==='fans')S.fans=cl(S.fans+10);if(a.k==='ball')news('The Golden Ball is yours!','You are officially the best player in the world.');}
  const r=G.a.at(-1).rk;if(r<=30&&(!S.ballB||r<S.ballB))S.ballB=r;}

/* ---------- zapisy sprzed trzeciej ligi ---------- */
function mig(s){if(!s?.str||s.str.length>=216)return s;const old=S;S=s;CC.forEach(k=>{for(let j=0;j<12;j++){const [lo,hi]=LG[k].s[2];s.str.push(hi-(hi-lo)*j/11+(R()-.5)*2);s.tier.push(2);s.T.push([0,0,0,0,0,0,0]);}});
  const n=s.w>=24?22:Math.max(0,s.w<=11?s.w-1:s.w===12?11:s.w-2)+((roundOf(s.w)>=0&&(s.d>5||s.d===5&&s.played))?1:0);for(let r=0;r<Math.min(22,n);r++)for(const k of CC)for(const [h,a] of pairs(k,2,r)){const [x,y]=simScore(s.str[h],s.str[a]);tabAdd(h,a,x,y);}
  s.int=s.int||[];if(s.w===24&&s.d===0&&!s.played&&s.phase==='sezon')mkPO();S=old;return s;}

/* ---------- statystyki: sezon (S.sx) i kariera (S.cx) ---------- */
const newSt=()=>({m:0,min:0,g:0,a:0,rs:0,w:0,d:0,l:0,yel:0,red:0,cs:0,ga:0,ok:0,tr:0,top:0,hat:0,best:0,by:{}});
function statAdd(M,r,w,l,mins){for(const t of [S.sx||(S.sx=newSt()),S.cx||(S.cx=newSt())]){const c=t.by[M.comp]||(t.by[M.comp]={m:0,g:0,a:0,rs:0});
  for(const o of [t,c]){o.m++;o.g+=M.gl;o.a+=M.as;o.rs+=r;}
  t.min+=mins;t[w?'w':l?'l':'d']++;if(M.yel>1)t.red++;else if(M.yel)t.yel++;if(!M.g[1])t.cs++;t.ga+=M.g[1];t.ok+=M.ok;t.tr+=M.tr;if(r>=8)t.top++;if(M.gl>2)t.hat++;if(r>t.best)t.best=r;}}
const CMPN={liga:'League',puchar:'National cup',lpuchar:'League cup',super:'Super cups',euro:euroName,euro2:euro2Name,baraz:'Play-offs',kadra:'National team qualifiers',turniej:'National team tournaments'};

/* ---------- sponsorzy ---------- */
// umowa: b marka, w stawka, k tygodnie, p premia, e zarobione; premia: gole (atak) albo dobre mecze (reszta)
function deals(){if(!S.deals){const old=[0,8,12,5,18,17,11];S.deals=[];for(const i of S.spon||[]){const b=old[i];if(b!=null&&!S.deals.some(d=>SPON[d.b][1]===SPON[b][1]))S.deals.push({b,w:[150,700,3000,9000,24000,45000,110000][i],k:40,p:0,e:0});}S.spon=[];S.spO=[];for(let i=0;i<3;i++)sponNew();}return S.deals;}
const sponG=()=>'ATT WING'.includes(grp()),sponBt=()=>sponG()?'per goal':'per match rated 7.5+';
function mkSpon(b,mul=1){const s=SPON[b],q=s[3]*(.85+R()*.3)*(1+Math.max(0,S.fame-s[2])/120)*mul,perf=R()<.5,rd=x=>x<1000?Math.round(x/10)*10:Math.round(x/100)*100;return {b,w:rd(q*(perf?.7:1)),p:perf?rd(q*(sponG()?.45:.6)):0,k:ri(20,50),s:rd(q*(2+R()*3)),x:6,a:0};}
function sponNew(){S.spO=S.spO||[];if(S.spO.length>3)return;const ds=S.deals||[],c=SPON.map((s,b)=>b).filter(b=>{const s=SPON[b],d=ds.find(d=>SPON[d.b][1]===s[1]);return S.fame>=s[2]&&!S.spO.some(o=>SPON[o.b][1]===s[1])&&(!d||s[3]>SPON[d.b][3]);});if(!c.length)return;
  c.sort((a,b)=>SPON[b][3]*(.4+R())-SPON[a][3]*(.4+R()));S.spO.push(mkSpon(c[0]));S.spNew=(S.spNew||0)+1;news('Sponsor offer',`${SPON[c[0]][0]} want to work with you. See Finance, Sponsors.`);}
function sponWeek(){let t=0;S.deals=deals().filter(d=>{t+=d.w;d.e+=d.w;d.k--;const s=SPON[d.b];if(S.fame<s[2]-10){news('Sponsor',`${s[0]} end the deal because your fame has dropped.`);return false;}
    if(d.k<=0){news('Sponsor',`Your deal with ${s[0]} is over.`);if(S.fame>=s[2]&&!S.spO.some(o=>SPON[o.b][1]===s[1])&&S.spO.length<5){S.spO.push(mkSpon(d.b,1.1));S.spNew=(S.spNew||0)+1;news('Sponsor offer',`${s[0]} are happy with you and want to renew.`);}return false;}return true;});
  S.spO=S.spO.filter(o=>--o.x>0);if(R()<.4)sponNew();return t;}
function sponMatch(M,r){const n=sponG()?M.gl:r>=7.5?1:0;if(n)for(const d of deals())if(d.p){S.cash+=d.p*n;d.e+=d.p*n;}}
function sponSign(i){const o=S.spO[i],c=SPON[o.b][1];S.deals=deals().filter(d=>SPON[d.b][1]!==c);S.deals.push({b:o.b,w:o.w,k:o.k,p:o.p,e:o.s});S.cash+=o.s;S.fame=cl(S.fame+.5);S.spO.splice(i,1);}
const sponAskP=o=>cl(.5+(S.fame-SPON[o.b][2])*.012,.35,.85);
function sponAsk(i){const o=S.spO[i];if(o.a)return 0;if(R()<sponAskP(o)){o.a=1;o.w=Math.round(o.w*1.2/10)*10;o.s=Math.round(o.s*1.2/10)*10;o.p=Math.round(o.p*1.2/10)*10;return 1;}S.spO.splice(i,1);return -1;}

/* ---------- ekrany ---------- */
const sLogo=b=>{const [x,y]=colr('sp'+SPON[b][0]),n=SPON[b][0].split(' ').map(q=>q[0]).filter(q=>/[A-Z]/.test(q)).slice(0,2).join('');return svg('0 0 44 44',`<rect width="44" height="44" rx="${[10,22,4][Math.floor(hash(SPON[b][0])*3)]}" fill="${x}"/><path d="M0 34 44 20v10L0 44z" fill="${y}" opacity=".3"/><text x="22" y="30" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-style="italic" font-weight="800" font-size="23" fill="${y}">${n}</text>`,'slg');};
function sponHTML(){const ds=deals();S.spNew=0;const up=SPON.filter(s=>s[2]>S.fame).sort((a,b)=>a[2]-b[2])[0],tot=ds.reduce((a,d)=>a+d.w,0);
  return `<div class="pan tight"><div class="row sp"><h3>Your deals</h3><b class="g">${money(tot)}/week</b></div>${ds.map(d=>`<div class="row spd">${sLogo(d.b)}<div style="flex:1"><b>${SPON[d.b][0]}</b><br><small>${money(d.w)}/week${d.p?` + ${money(d.p)} ${sponBt()}`:''}</small></div><small style="text-align:right">${d.k} ${d.k===1?'week':'weeks'} left<br>earned ${money(d.e)}</small></div>`).join('')||'<p>No sponsors yet. Pick an offer below.</p>'}</div>
  ${S.spO.map((o,i)=>{const s=SPON[o.b],old=ds.find(d=>SPON[d.b][1]===s[1]);return `<details class="pan offr" name="sp" ${i?'':'open'}><summary class="row">${sLogo(o.b)}<div style="flex:1"><h3>${s[0]}</h3><small>${SPCAT[s[1]]} · <b class="y">${money(o.w)}</b>/week</small></div><span class="tag o">Offer</span></summary><dl class="of"><dt>Signing bonus</dt><dd>${money(o.s)}</dd>${o.p?`<dt>Bonus</dt><dd class="g">${money(o.p)} ${sponBt()}</dd>`:''}<dt>Length</dt><dd>${o.k} weeks</dd><dt>Offer ends</dt><dd>in ${o.x} ${o.x===1?'week':'weeks'}</dd>${old?`<dt>Replaces</dt><dd class="r">${SPON[old.b][0]} (${money(old.w)}/week)</dd>`:''}</dl><div class="row"><button class="b p" data-a="spsg" data-v="${i}">Sign</button>${o.a?'':`<button class="b" data-a="spask" data-v="${i}">Ask +20% (${Math.round(sponAskP(o)*100)}%)</button>`}</div></details>`;}).join('')}
  <small>One deal in each category: ${SPCAT.join(', ').toLowerCase()}. ${up?`Next brand at fame ${up[2]}: ${up[0]}. You have ${Math.round(S.fame)}.`:'Every brand in the world wants you.'}</small>`;}
function statsHTML(){const car=SUB.staty!=='sezon',t=(car?S.cx:S.sx)||newSt(),b=S.sea,gk=grp()==='GK',df=gk||grp()==='DEF',H=S.hist;
  const big=car?{...S.tot,av:(()=>{const m=H.reduce((a,h)=>a+h.m,0)+b.m;return m?(H.reduce((a,h)=>a+h.avg*h.m,0)+b.rs)/m:0;})()}:{m:b.m,g:b.g,a:b.a,av:b.m?b.rs/b.m:0};
  const nums=(l,c='')=>`<div class="nums ${c}">${l.map(([v,n,y])=>`<div><span class="n ${y?'y':''}">${v}</span><small>${n}</small></div>`).join('')}</div>`,per=(a,m)=>m?(a/m).toFixed(2):'–',pc=(a,m)=>m?Math.round(a/m*100)+'%':'–';
  const rows=[['Minutes played',t.min.toLocaleString('en-GB')],['Goals per match',per(big.g,big.m)],['Goals + assists per match',per(big.g+big.a,big.m)],['Actions won',t.tr?pc(t.ok,t.tr):'–'],['Highest rating',t.best?t.best.toFixed(1):'–'],['Matches rated 8 or more',t.top],['Hat-tricks',t.hat],...(df?[['Clean sheets',t.cs],['Goals conceded per match',per(t.ga,t.m)]]:[]),['Yellow cards',t.yel],['Red cards',t.red]];
  const by=Object.keys(CMPN).filter(k=>t.by[k]),top=(f)=>H.length?[...H].sort((a,c)=>f(c)-f(a))[0]:null,g1=top(h=>h.g),r1=top(h=>h.m>9?h.avg:0),clubs=[...new Set([...H.map(h=>h.c),S.club])];
  const miss=car?S.tot.m>t.m:b.m+(t.by.kadra?.m||0)+(t.by.turniej?.m||0)>t.m;
  const det=(l)=>`<dl class="dt2">${l.map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join('')}</dl>`,nav=subs('staty',[['sezon','Season'],['kariera','Career'],['mecze','Matches'],['hist','History']]);
  if(SUB.staty==='mecze')return nav+(S.lastR.length?`<div class="pan"><div class="row sp"><h3>Last ratings</h3><small>newest on the right</small></div><div class="rts">${S.lastR.map(r=>`<b class="${r>=7.5?'hi':r<6?'lo':''}">${r.toFixed(1)}</b>`).join('')}</div></div>`:'')+`<div class="pan"><h3>Recent matches</h3>${S.res.slice(0,7).map(resRow).join('')||'<p>No matches played yet this season.</p>'}</div>`;
  if(SUB.staty==='hist')return nav+(g1?`<div class="pan"><h3>Career bests</h3>${det([['Most goals in a season',`${g1.g} (${sea(g1.y)})`],['Best average',r1.m>9?`${r1.avg.toFixed(2)} (${sea(r1.y)})`:'–'],['Highest rating',Math.max(Math.round(ov()),...H.map(h=>h.ov))],['Best Golden Ball finish',S.ballB?ord(S.ballB):'–']])}</div>`+histHTML():'<div class="pan"><p>Your finished seasons will be listed here.</p></div>');
  return `${nav}<div class="pan"><div class="row sp"><h3>${car?'Career totals':cName(S.club)}</h3><small>${car?`${S.troph.length} ${S.troph.length===1?'trophy':'trophies'} · ${clubs.length} ${clubs.length>1?'clubs':'club'}`:sea(S.y)}</small></div>${nums([[big.m,'Matches'],[big.g,'Goals',1],[big.a,'Assists'],[big.m?big.av.toFixed(2):'–','Average']])}${nums([[t.w,'Wins'],[t.d,'Draws'],[t.l,'Losses'],[pc(t.w,t.m),'Win rate']])}</div>
  <div class="pan"><h3>In detail</h3>${det([...rows,['National team',`${S.natS.m} (${S.natS.g} ${S.natS.g===1?'goal':'goals'})`]])}</div>
  ${by.length?`<div class="pan"><table class="bc"><tr><th>Competition</th><th>P</th><th>G</th><th>A</th><th>Avg</th></tr>${by.map(k=>{const c=t.by[k];return `<tr><td>${CMPN[k]}</td><td>${c.m}</td><td>${c.g}</td><td>${c.a}</td><td>${(c.rs/c.m).toFixed(1)}</td></tr>`;}).join('')}</table></div>`:''}
  ${miss?'<small>Results and details count matches played since this tab was added.</small>':!car&&t.m>b.m?'<small>Results and details include national team matches.</small>':''}`;}
const roundBox=(a,b,c,x='')=>`<div class="tie ${a===c||b===c?'me':''}">${crest(a)}<span>${cName(a)}</span><b>${x}</b><span>${cName(b)}</span>${crest(b)}</div>`;
function cupCard(T,sub){if(!T)return '';const c=S.club,inn=T.t.includes(c),grpS=T.g&&T.gi<3;let b='';
  if(T.win!=null)b=`<div class="row">${crest(T.win)}<div><small>Winners</small><br><b>${cName(T.win)}</b></div></div>`;
  else if(grpS){const j=T.g.findIndex(g=>g.includes(c)),sh=j>=0?[j]:[0,1,2,3];b=sh.map(j=>`<h3>Group ${'ABCD'[j]}</h3><table><tr><th>#</th><th>Club</th><th>P</th><th>Goals</th><th>Pts</th></tr>${euTab(T,T.g[j]).map((i,k)=>`<tr class="${i===c?'me':''} ${k<2?'up':''}"><td>${k+1}</td><td>${cName(i)}</td><td>${T.q[i][0]}</td><td>${T.q[i][1]}:${T.q[i][2]}</td><td><b>${T.q[i][3]}</b></td></tr>`).join('')}</table>`).join('')+'<small>The top two go through to the quarter-finals.</small>';}
  else b=`<b>${RN[T.r][0].toUpperCase()+RN[T.r].slice(1)}</b>${T.t.map((k,i)=>i%2?'':roundBox(k,T.t[i+1],c,'v')).join('')}`;
  const tag=T.win===c?['o','Winners!']:T.win!=null?['x','Finished']:inn?['','Still in']:['x','Not in it'];
  return `<details class="pan cupc" ${inn&&T.win==null?'open':''}><summary class="row sp"><span><h2>${T.n||euroName}</h2><small>${sub}</small></span><span class="tag ${tag[0]}">${tag[1]}</span></summary>${b}</details>`;}
function cupsHTML(){const cc=cCty(S.club),L=[[S.euro,'The best clubs in Europe'],[S.euro2,'Europe, second competition'],[S.cup,'National cup'],[S.lcup,'Clubs from all three divisions'],[S.sup,'Champions against cup winners'],[S.esup,'The two European winners']].filter(x=>x[0]);
  const po=(S.po||[]).filter(p=>p.k===cc).map(p=>`<div class="pan"><h2>Play-offs</h2><small>${LG[cc].n[p.t+1]} → ${LG[cc].n[p.t]}</small>${roundBox(p.s[0],p.s[1],S.club,p.w==null?'v':'›')}${p.w!=null?roundBox(p.w,p.x,S.club,'v'):''}${p.win!=null?`<b>${cName(p.win)} ${p.win===p.w?'go up!':'stay up.'}</b>`:''}</div>`).join('');
  const on=T=>T.t.includes(S.club)&&T.win==null?0:T.win===S.club?1:2;return po+L.sort((a,b)=>on(a[0])-on(b[0])).map(x=>cupCard(...x)).join('');}
let lt=null;
function tableHTML(){const c=S.club,cc=cCty(c),t=lt??S.tier[c],cls=k=>t?(k<2?'up':k<4?'po':t<2&&k===9?'po':t<2&&k>9?'dn':''):k<3?'up':k<5?'eu':k===9?'po':k>9?'dn':'';
  return `<div class="seg s3">${[0,1,2].map(q=>`<button data-a="lt" data-v="${q}" class="${q===t&&tab!=='strzelcy'?'on':''}">${['1st','2nd','3rd'][q]} div.</button>`).join('')}<button data-a="tab" data-v="strzelcy" class="${tab==='strzelcy'?'on':''}">Scorers</button></div>${tab==='strzelcy'?'':`<div class="pan tight"><h3>${LG[cc].n[t]}</h3><table><tr><th>#</th><th>Club</th><th>P</th><th>Goals</th><th>Pts</th></tr>${table(cc,t).map((i,k)=>`<tr class="${i===c?'me':''} ${cls(k)}"><td>${k+1}</td><td>${cName(i)}</td><td>${S.T[i][0]}</td><td>${S.T[i][4]}:${S.T[i][5]}</td><td><b>${S.T[i][6]}</b></td></tr>`).join('')}</table>
  <div class="leg">${(t?[['up','1–2 promoted'],['po','3–4 promotion play-offs']]:[['up',`1–3 ${euroName}`],['eu',`4–5 ${euro2Name}`]]).concat(t<2?[['po','10 relegation play-off'],['dn','11–12 relegated']]:[]).map(([k,x])=>`<small class="${k}">${x}</small>`).join('')}</div></div>`}`;}
const winTxt=()=>winOpen()?['Open',`closes on ${DN[6]}, ${dt(S.w<=1?1:12,6)}`]:S.w<12?['Closed','opens in the winter break']:['Closed','opens after the season'];
function trHTML(){const [a,b]=winTxt(),l=[...ints()].sort((x,y)=>y.v-x.v),f=agFree();
  return `<div class="pan win1 ${winOpen()?'gold':''}"><div class="row sp"><h3>Transfer window</h3><span class="tag ${winOpen()?'':'x'}">${a}</span></div><small>It ${b}. Your value: ${money(value())}</small></div>${subs('tr',[['of',`Offers (${S.offers.length})`],['int','Interest'],['ag','Agent']])}${SUB.tr==='of'?S.offers.length?S.offers.map(offHTML).join(''):'<div class="pan"><p>No offers right now. They come when the window is open and a club is very interested.</p></div>':SUB.tr==='int'?`<div class="pan"><h2>Clubs watching you</h2>${l.length?l.map(x=>{const d=Math.round(S.str[x.i]-S.str[S.club]);return `<div class="int"><div class="row">${crest(x.i)}<div style="flex:1"><b>${cName(x.i)}</b><br><small>${LG[cCty(x.i)].n[S.tier[x.i]]} · <span class="${d>=0?'g':'r'}">${d>=0?'+':'−'}${Math.abs(d)}</span> · ${INTN(x.v)}</small></div><button class="b" style="flex:none;min-height:44px;font-size:17px" data-a="agp" data-v="${x.i}" ${f?'':'disabled'}>Talk</button></div>${pct(x.v)}</div>`;}).join(''):'<p>Nobody yet. Play well and scouts will come to your matches.</p>'}<small>Good ratings raise interest, poor ones lower it. A very interested club makes a bid when the window is open.</small></div>`:`<div class="pan"><h2>Your agent</h2><p>${f?'Ask your agent to find a club in a country you choose. One task a week.':'Your agent is busy. New task next week.'}</p><div class="fl6">${CC.map(k=>`<button data-a="agf" data-v="${k}" ${f?'':'disabled'}>${flag(k)}${NAT[k][0]}</button>`).join('')}</div></div>`}`;}
function trBtn(){const o=S.offers.length,n=ints().length,w=winOpen();return `<button class="${o||w?'rdy':''}" data-a="tr"><small>Transfers${w?': open':''}</small><b>${o?`${o} ${o>1?'offers':'offer'}!`:n?`${n} ${n>1?'clubs':'club'}`:'No interest'}</b></button>`;}
function bidSheet(){const i=S.bidN;S.bidN=null;if(i==null||!S.offers.some(o=>o.i===i))return;const o=S.offers.find(o=>o.i===i);sheet(`<div class="row big">${crest(i)}<div><h2>${cName(i)} want you!</h2><small>${NAT[cCty(i)][0]} · ${LG[cCty(i)].n[S.tier[i]]}</small></div></div><p>${o.fee?`The clubs have agreed a fee of <b>${money(o.fee)}</b>.`:'You can move for free.'} They offer <b>${money(o.wage)}</b> a week. You earn ${money(S.con.wage)} now.</p><button class="b p" data-a="tr">See the offer</button><button class="b" data-a="close">Later</button>`);}

/* ---------- gala ---------- */
const AWI={ball:'<circle cx="60" cy="48" r="34" fill="url(#gg)"/><path d="m60 32 13 10-5 15H52l-5-15zM60 32V15M73 42l17-7M68 57l10 17M52 57 42 74M47 42l-17-7" fill="none" stroke="#8a5c0c" stroke-width="3.500" stroke-linejoin="round"/><path d="M44 84h32l5 16H39z" fill="#6b4710"/><path d="M34 100h52v10H34z" fill="#3f2a0a"/>',
 boot:'<path d="M26 28h26l8 26q24 4 36 14 6 6 4 16H26z" fill="url(#gg)"/><path d="M50 40l12-4M53 50l12-4M26 84h74v7H26z" stroke="#8a5c0c" stroke-width="3.500" fill="#8a5c0c"/><path d="M34 100h56v10H34z" fill="#3f2a0a"/>',
 glove:'<path d="M38 88V52l-8-16q-2-8 6-8l10 14V20q6-8 11 0v18-22q6-7 11 0v22-18q6-7 11 1v20-12q6-6 10 1v34q0 16-9 24z" fill="url(#gg)"/><path d="M36 90h46v10H36z" fill="#8a5c0c"/><path d="M34 102h52v8H34z" fill="#3f2a0a"/>',
 cup:'<path d="M36 16h48v26q0 24-24 26-24-2-24-26z" fill="url(#gg)"/><path d="M36 24H20q0 24 20 26M84 24h16q0 24-20 26" fill="none" stroke="#e0a92c" stroke-width="6"/><path d="M55 66h10v20H55z" fill="#c98f1f"/><path d="M42 86h36v10H42z" fill="#6b4710"/><path d="M34 98h52v12H34z" fill="#3f2a0a"/>'};
const awIco=k=>svg('0 0 120 116',`<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#f3c23f"/><stop offset="1" stop-color="#b97f16"/></linearGradient></defs>${AWI[k]||AWI.cup}`,'awi');
function galaHTML(){const G=S.gala,a=G.a[G.i],o=G.o,val=x=>a.k==='boot'?`${x.g} goals`:PSH[x.p];
  const row=(x,k)=>`<div class="li ${x.me?'on':''}">${a.k==='team'?`<b class="ps">${PSH[x.p]}</b>`:o?`<b class="n" style="font-size:22px;width:24px">${k+1}</b>`:''}${crest(x.i)}<div><b>${esc(x.n)}</b><br><small>${cName(x.i)}</small></div>${a.k==='team'?'':`<small>${val(x)}</small>`}</div>`;
  const W=a.l[0],nom=[...a.l].slice(0,a.k==='ball'||a.k==='boot'?5:3).sort((x,y)=>hash(x.n+a.k)-hash(y.n+a.k));let b;
  if(!o)b=a.k==='team'?'<p class="c">Eleven names. Are you one of them?</p>':`<span class="lb c">The nominees</span>${nom.map(row).join('')}`;
  else if(a.k==='team')b=`<h2 class="c y">You are in!</h2>${a.l.map(row).join('')}`;
  else b=`<div class="c win"><small>The winner is</small><h1 class="${W.me?'y':''}">${W.me?'You!':esc(W.n)}</h1><span>${W.me?esc(W.n)+', ':''}${cName(W.i)}</span></div>${a.l.map(row).join('')}${a.rk>a.l.length?`<p class="c">You finish <b class="y">${a.rk<=100?ord(a.rk):'outside the top 100'}</b>${a.k==='boot'&&a.rk<=100?` with ${S.sum.lg} league goals`:''}.</p>`:''}`;
  return `<div class="gala ${o?'op':''} ${o&&a.l.length>5?'lng':''} ${o&&a.won?'me':''}">${o&&a.won?'<div class="conf">'+Array.from({length:26},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%9)*.14}s;background:${['#d6f24e','#f3c23f','#fff','#7ed392'][i%4]}"></i>`).join('')+'</div>':''}<small class="c">Awards night ${sea(G.y)} · ${G.i+1} of ${G.a.length}</small>${awIco(a.k)}<h1 class="c">${a.n}</h1><p class="c dim">${a.x}</p>${b}</div>
  <button class="b p" data-a="gal">${o?(G.i<G.a.length-1?'Next award':'Finish'):a.k==='team'?'Show the team':'Open the envelope'}</button>${G.i<G.a.length-1?'<button class="b" data-a="gskip">Skip the ceremony</button>':''}`;}
