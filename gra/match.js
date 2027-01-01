// Ekran meczu na żywo: boisko na canvasie, zegar, decyzje.
let L = null; // stan ekranu
const $ = s => document.querySelector(s);
const lite = matchMedia('(prefers-reduced-motion:reduce)').matches;
let AC = null;
function snd(t){if(S.mute||AD.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const n=AC.currentTime,g=AC.createGain();g.connect(AC.destination);
  if(t==='gol'){const b=AC.createBuffer(1,AC.sampleRate*1.6,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1);const s=AC.createBufferSource(),f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;s.buffer=b;s.connect(f);f.connect(g);g.gain.setValueAtTime(.001,n);g.gain.linearRampToValueAtTime(.2,n+.2);g.gain.linearRampToValueAtTime(.001,n+1.6);s.start();return;}
  const o=AC.createOscillator();o.connect(g);o.type=t==='gwizd'?'square':'triangle';o.frequency.value={gwizd:2300,klik:520,zle:170,ok:760}[t]||500;g.gain.setValueAtTime(t==='gwizd'?.03:.09,n);g.gain.exponentialRampToValueAtTime(.0008,n+(t==='gwizd'?.45:.2));o.start();o.stop(n+.5);}catch(e){}}
const FORM = [[.05,.5],[.25,.16],[.2,.38],[.2,.62],[.25,.84],[.38,.5],[.5,.32],[.52,.68],[.7,.16],[.76,.5],[.7,.84]];
const XI = {BR:0,LO:1,ŚO:2,PO:4,DP:5,LP:8,ŚP:6,PP:10,OP:7,LS:8,N:9,PS:10};
function openMatch(m){const M=mkMatch(m);
  if(M.on===null){autoPlay(M);const why=S.inj?'You are injured and watch from the stands.':S.ban?'You are suspended after a red card.':'The manager left you on the bench for the whole match.';const f=finish(M);save();render();return sheet(`<h2>${tName(M.h,M.nat)} – ${tName(M.a,M.nat)}</h2><p class="n" style="font-size:52px">${(M.home?M.g:[M.g[1],M.g[0]]).join(' : ')}</p><p>${why}</p><button class="b p" data-a="close">Next</button>`);}
  L={M,ph:'pre',sp:S.sp||1,log:[],ball:{x:.5,y:.5,h:0},ball0:{x:.5,y:.5},legs:[],own:null,passAt:0,kick:0,cam:{x:52.5,y:34,z:0},tl:0,pos:1,sel:null,res:null};
  L.men=mkMen(M);V='mecz';render();requestAnimationFrame(frame);}
const leftG = M => M.home?M.g:[M.g[1],M.g[0]];
function matchHTML(){const M=L.M,sh=(i)=>M.nat?i.toUpperCase():cShort(i);
  const team=i=>`<div>${emb(i,M.nat)}<span>${sh(i)}</span></div>`,g=leftG(M);
  return `<div class="sb"><div class="t">${team(M.h)}<div class="c" style="display:block"><div class="res" id="mres">${g[0]} : ${g[1]}</div></div>${team(M.a)}</div><div class="c" style="margin-top:6px"><span class="clock" id="mclk">0'</span></div>
  <div class="mst"><div>Chances (xG)<span class="n" id="mxg"></span></div><div>Your rating<span class="n g" id="mrt"></span></div><div>Energy<span class="n" id="men"></span><div class="bar"><i id="meb"></i></div></div></div></div>
  <div class="fld"><canvas id="cv" role="img" aria-label="Pitch with both teams"></canvas><div class="cm" id="cm" aria-live="polite"></div><div class="boom" id="boom"></div></div><div id="mp"></div>`;}
function mUp(){const M0=L.M,H=L.hold,M=H?{...M0,g:M0.g.map((v,i)=>v-(i===H.t&&H.g?1:0)),xg:M0.xg.map((v,i)=>v-(i===H.t?H.x:0))}:M0,g=leftG(M);if(!$('#mres'))return;$('#mres').textContent=g.join(' : ');$('#mclk').textContent=M.pens?'Pens':L.ph==='end'?'Full-time':M.min+"'";const x=M.home?M.xg:[M.xg[1],M.xg[0]];$('#mxg').textContent=x.map(v=>v.toFixed(1)).join(' : ');$('#mrt').textContent=onP(M)||M.out?M.rt.toFixed(1):'–';$('#men').textContent=Math.round(S.en);$('#meb').style.width=S.en+'%';}
const say = x => {$('#cm').textContent=x;L.log.unshift([L.M.pens?'K':L.M.min+"'",x]);};
const boom = x => {const b=$('#boom');b.textContent=x;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');};
const EFF = ['Save energy','Normal','All out'];
const effSeg = () => `<div class="seg" role="group" aria-label="Effort">${EFF.map((e,i)=>`<button data-a="eff" data-v="${i}" class="${L.M.eff===i?'on':''}">${e}</button>`).join('')}</div>`;
function panel(){const M=L.M,p=$('#mp');if(!p)return;$('#scr').dataset.ph=L.ph;$('#scr').dataset.du=L.ph==='mom'&&L.duel?1:'';let h='';
  if(L.ph==='pre')h=`<div class="pan"><div class="row sp"><h2>${M.n}</h2><small>${M.rd}</small></div><p>${M.on===0?'You are in the starting eleven.':'You start on the bench. The manager has plans for you in the second half.'} Team strength: you <b>${Math.round(M.sM)}</b>, them <b>${Math.round(M.sO)}</b>.</p><span class="lb">How do you play?</span>${effSeg()}<small>“All out” adds 3% to your chances but tires you faster. You attack up the pitch.</small><div class="row"><button class="b" data-a="msim">Simulate</button><button class="b p" data-a="mgo">${IC.play}Kick off</button></div></div>`;
  if(L.ph==='half')h=`<div class="pan"><h2>Half-time</h2><p>${M.g[0]>M.g[1]?'You lead. The manager asks for calm.':M.g[0]<M.g[1]?'You are behind. It is loud in the dressing room.':'All square. The second half will decide it.'}</p>${effSeg()}<button class="b p" data-a="mgo">${IC.play}Second half</button></div>`;
  if(L.ph==='run')h=`<div style="display:grid;gap:12px"><div id="${M.pens?'pn':'ef'}">${M.pens?pensHTML():effSeg()}</div><div class="row"><button class="ib" data-a="mpause" aria-label="${L.pause?'Resume':'Pause'}" style="width:52px;height:50px">${L.pause?IC.play:IC.pause}</button><button class="b" data-a="msp">Speed ×${L.sp}</button><button class="b" data-a="mskip">${IC.ff}${onP(M)||M.min<M.on?'To my action':'To the end'}</button></div><div class="pan log" id="lg"></div></div>`;
  if(L.ph==='mom'){const D=MOM[L.id],dm=!!D.dr;
    h=`<div class="opts"><p style="padding:2px 4px"><span class="clock" style="margin-right:8px">${M.pens?'Pens':M.min+"'"}</span>${L.res&&!L.busy?`<b class="${L.res.ok?'g':'r'}">${L.res.x}</b>`:(L.x0?L.x0+' ':'')+D.x}</p>${L.res&&!L.busy?`<button class="b p" data-a="mcont">${L.res.next?'Play on':'Back to the match'}</button>${adBtn('retry')}`:''}
    ${D.duel?(L.res?'':duelHTML()):dm?(L.res?'':`<div class="pan" id="dp"></div>`):D.o.map((o,i)=>{const pr=Math.round(odds(M,o,L.id)*100),pv=PAY(o.r),c=L.res?(i===L.sel?(L.res.ok?'win':'bad'):'no'):'';return `<button class="opt ${c}" data-a="opt" data-v="${i}" ${L.res?'disabled':''}><span class="pc" style="--p:${pr};--c:${pr>=50?'var(--gr)':pr>=20?'var(--mid)':'var(--red)'}"><b>${L.res&&i===L.sel?Math.round(L.res.p*100):pr}<small>%</small></b></span><span><b style="font-size:17px">${o.t}</b><br><small><span class="lv">${[1,2,3,4].map(k=>`<i class="${k<=pv?'on':''}" style="height:${3+k*3}px"></i>`).join('')}</span><span class="y">stakes: ${PAYN[pv]}</span> · ${o.s.map(skn).join(' + ')}</small>${o.f?` <span class="tag o">flair +${String(o.f)}</span>`:''}</span></button>`;}).join('')}</div>`;}
  if(L.ph==='end'){const f=L.fin;h=`<div class="pan">${M.pens?pensHTML():''}<div class="row sp"><h2>${f.w?'Victory!':f.l?'Defeat':'Draw'}</h2>${f.played&&f.r>=8.3?'<span class="tag o">Man of the match</span>':''}</div>${f.played?`<div class="nums"><div><span class="n ${f.r>=7?'g':f.r<6?'r':''}">${String(f.r.toFixed(1))}</span><small>Rating</small></div><div><span class="n">${M.gl}</span><small>Goals</small></div><div><span class="n">${M.as}</span><small>Assists</small></div><div><span class="n">${M.ok}/${M.tr}</span><small>Good actions</small></div></div><div class="row wrap">${[['form','form'],['manager','coach'],['fans','fans'],['fame','fame']].map(([n,k])=>{const v=Math.round(f.d[k]*10)/10;return `<span class="tag ${v<0?'x':v>0?'':'o'}">${n} ${v>0?'+':''}${String(v)}</span>`;}).join('')}</div>`:'<p>The match ended before the manager called on you.</p>'}<button class="b p" data-a="mend">To the dressing room</button></div>`;}
  p.innerHTML=h;logUp();drawInfo();if(L.duel&&L.ph==='mom')duelUI();
}
function logUp(){const lg=$('#lg');if(L.M.pens&&$('#pn'))$('#pn').innerHTML=pensHTML();if(lg)lg.innerHTML=L.log.slice(0,8).map(l=>`<p><b>${l[0]}</b><span>${esc(l[1])}</span></p>`).join('')||'<small>The commentary appears here.</small>';
}
const pensHTML = () => {const P=L.M.pens,r=(n,a)=>`<div class="row sp"><b>${n}</b><span class="pens">${Array.from({length:Math.max(5,a.length)},(_,i)=>`<i class="${a[i]===undefined?'':a[i]?'ok':'no'}"></i>`).join('')}</span></div>`;return `<div class="pan">${r('You',P.a)}${r('Them',P.b)}</div>`;};
let tm=0;const later=(f,t)=>{clearTimeout(tm);tm=setTimeout(f,t);};
function tick(){if(!L||L.ph!=='run'||L.pause||L.play)return;const M=L.M,e=step(M),fast=L.skip;let dl=(fast?28:430/L.sp);
  if(!e){if(!L.legs.length&&R()<.3)giveBall(R()<.5+(M.sM-M.sO)*.01?0:1);}
  else{
    if(e.k==='end')return endM();
    if(e.k==='mom'){L.skip=0;L.id=e.id;L.x0=e.x0;L.isPen=e.pen;L.ph='mom';L.res=null;L.sel=null;scene();snapMom();snd('klik');mUp();$('#cm').textContent='';$('#boom').classList.remove('on');panel();$('#mp').scrollIntoView({block:'nearest',behavior:lite?'auto':'smooth'});return;}
    if(e.k==='goal'||e.k==='miss'&&!fast){const t=e.me?0:1,gol=e.k==='goal';L.hold={t,g:gol,x:gol?.35:.09};mUp();
      return startPlay({t,res:gol?'gol':pick(['obrona','obrona','obok','nad','blok','slupek']),cb(x){L.hold=null;say(x);if(gol){boom(t?'They score':'Goal!');goalFx(!t);snd(t?'zle':'gol');}mUp();logUp();},done(){gol?kickoff(1-t):afterMiss(t);later(tick,(gol?1100:500)/L.sp);}});}
    say(e.x);if(e.big)boom(e.big);
    if(e.k==='half'){L.ph='half';L.skip=0;kickoff(1);snd('gwizd');mUp();return panel();}
    if(e.k==='info'){dl=1100;L.skip=e.x.startsWith('The manager')?0:L.skip;}
    if(e.k==='miss')giveBall(e.me?1:0);
    if(e.k==='pen'){penKick(e);snd(e.ok?'ok':'zle');dl=fast?250:1100/L.sp;}
    if(e.k==='info')panel();else logUp();
  }
  mUp();later(tick,dl);}
// t: drużyna, która zaczyna od środka (po golu ta, która go straciła)
function kickoff(t=0){L.play=null;L.hold=null;L.pos=t?0:1;L.tg=null;L.froz=0;L.dive=null;L.kick=1.1;L.legs=[];L.own=null;flyTo({x:.5,y:.5},{d:.6,fn(){if(L){L.own=L.men[t][9];L.passAt=performance.now()+1200;}}});for(const p of all())p.next=R()*300+performance.now();}
function penKick(e){const A=L.men[0],B=L.men[1],t=e.me?0:1;L.froz=0;L.tg=new Map();const k=L.men[t][5+Math.floor(R()*5)];all().filter(p=>p.i&&p!==k).forEach((p,n)=>L.tg.set(p,[.6+p.t*.03+(n%3)*.012,.1+n*.04]));L.tg.set(k,[.87,.49]);const g=L.men[1-t][0],o=L.men[t][0];L.tg.set(g,[.988,.5]);L.tg.set(o,[.8,.05]);g.x=.988;o.x=.8;o.y=.05;const y=R()<.5?.455:.545;L.dive={p:g,x:.985,y:e.ok?1-y:y};L.ball={x:.885,y:.5,h:0};flyTo({x:e.ok?.99:.975,y},{d:.4});all().forEach(p=>{p.pace=1.6+R();p.next=0;});}
function outcome(r,after){const up=R()<.5?.455:.545,gk=L.men[1][0],fin=(x,y)=>leg({x,y},{d:.42});L.froz=0;for(const p of all())p.next=0;const near1=near(1,L.ball)[0];
  if(r.v==='gol'){flyTo({x:.99,y:up},{d:.5});L.dive={p:gk,x:.975,y:1-up};}
  else if(r.v==='ast'||r.v==='podanie'){const m=L.runP?.p||near(0,{x:.88,y:.5},L.men[0][XI[S.p.pos]])[0];if(L.runP){L.tg.set(m,[L.runP.x,L.runP.y]);m.pace=3;}L.legs=[];leg(L.runP?{x:L.runP.x,y:L.runP.y}:m,{d:.5});if(r.v==='ast'){fin(.99,up);L.dive={p:gk,x:.975,y:1-up};}else fin(.985,up<.5?.38:.62);}
  else if(r.v==='obrona'){flyTo({x:.965,y:.5+(up-.5)*1.3},{d:.5});L.dive={p:gk,x:.966,y:.5+(up-.5)*1.3};}
  else if(r.v==='strata'){L.legs=[];if(L.ball.x>.3)leg(near1,{d:.4});leg({x:.012,y:up},{d:.7});L.dive={p:L.men[0][0],x:.02,y:1-up};}
  else if(r.v==='stop'){flyTo({x:.3,y:R()<.5?.05:.95},{d:.5});}
  else if(r.v==='dalej'){const me=L.men[0][XI[S.p.pos]];L.tg.set(me,[Math.min(.92,me.x+.09),me.y]);flyTo({x:Math.min(.93,me.x+.1),y:me.y+.01},{d:.6});}
  else flyTo(r.ok?near(0,L.ball,L.men[0][XI[S.p.pos]])[0]:near1);}
function reveal(){const r=L.res,M=L.M;if(['gol','ast','strata'].includes(r.v))goalFx(r.v!=='strata');if(r.v==='gol'){boom('GOAL!');snd('gol');}else if(r.v==='ast'){boom('Assist!');snd('gol');}else if(r.v==='strata'){boom('They score');snd('zle');}else if(r.v==='stop'){boom('Saved!');snd('ok');}else snd(r.ok?'ok':'zle');
  if(r.card)boom(r.card==='red'?'Red card!':'Yellow card');L.log.unshift([M.pens?'K':M.min+"'",r.x]);L.busy=0;mUp();panel();}
function choose(i){if(L.res||L.busy)return;L.sel=i;L.res=resolve(L.M,L.id,i,L.isPen);L.M.log.push(L.res.v);L.dr=null;if(lossPlay(L.res))return;outcome(L.res);reveal();}
/* strata: rywale naprawdę wyprowadzają akcję, wynik pojawia się dopiero po strzale */
function lossPlay(r){if(L.isPen||r.v!=='strata'&&!r.near)return false;const close=L.ball.x<.2,kind=r.x.includes('score the penalty')?'karny':close?'bezp':'kontra';L.busy=1;L.sel??=0;panel();
  startPlay({t:1,kind,res:r.near?pick(['obrona','obok','nad']):'gol',cb(x){if(kind==='kontra')r.x=(MOM[L.id].duel?'Duel lost. ':'Ball lost! ')+x;reveal();}});return true;}
function shootDrawn(){const d=L.dr;if(!d||L.res||L.busy||d.j.k==='x')return;const g=d.g,j=d.j,r=L.res=resolveDraw(L.M,j,g.cv,L.isPen);L.sel=null;L.busy=1;L.froz=1;L.M.log.push(r.v);panel();
  const gk=L.men[1][0],T=0;L.legs=[];L.ball={...L.ball0,h:0};L.shown=g;L.dr=null;
  // rysunek wyznacza cel i łuk, a lot ma naturalne odchylenie, wytraca prędkość i może się odbić
  const f=flight(g,r,j);let stop=r.v==='blok'?(j.at?.t||.92):1;const save=j.k==='s'&&r.v==='obrona'&&!r.post&&!r.wide;
  if(j.k==='s'&&!r.wide){if(save){stop=.99;for(let t=.3;t<1;t+=.01)if(bez(f,t).x>.968){stop=t;break;}const q=bez(f,stop);L.dive={p:gk,x:cl(q.x+.004,.9,.985),y:q.y};}else if(r.v!=='blok')L.dive={p:gk,x:.975,y:gk.y+(f.b.y-gk.y)*(r.ok?.45:.7)};}
  leg({...f.b},{path:f,d:j.k==='s'?.3+f.tot/68:.35+f.tot/46,stop,fn(){if(!L)return;if(r.v==='ast'||r.v==='podanie'){const y=r.v==='ast'?(R()<.5?.455:.545):(R()<.5?.39:.61);L.dive={p:gk,x:.972,y:r.v==='ast'?1-y:y};flyTo({x:.99,y},{d:.45,fn(){L&&reveal();}});}else if(r.v==='strata'){lossPlay(r);}
    else{const b=L.ball,sd=b.y<.5?-1:1;if(r.post)flyTo({x:.93,y:f.b.y+sd*.05},{d:.35});else if(save&&R()<.55)flyTo({x:.955,y:cl(b.y+sd*(.08+R()*.08),.05,.95)},{d:.4});else if(r.v==='blok'&&j.k==='s')flyTo({x:b.x-.03-R()*.05,y:cl(b.y+(R()-.5)*.2,.05,.95)},{d:.45});reveal();}}});
  if(j.k==='p'&&r.ok){L.froz=0;L.tg.set(j.man,[f.b.x,f.b.y]);j.man.pace=3.2;j.man.next=0;for(const p of all())if(p!==j.man)p.next=0;}}
function cont(){const r=L.res;L.shown=null;L.dive=null;L.duel=null;if(r.next){L.id=r.next;L.x0='';L.res=null;L.sel=null;scene();snapMom();return panel();}L.res=null;L.ph='run';const gl=['gol','ast','strata'].includes(r.v);L.play=null;if(gl&&!L.M.pens)kickoff(r.v==='strata'?0:1);else if(!L.M.pens){L.tg=null;giveBall(r.ok?0:1);}panel();later(tick,gl?1100:500);}
function drawInfo(){const e=$('#dp');if(!e||!L)return;const d=L.dr,cv=$('#cv');if(!d){e.innerHTML=`<h2>${{s:'Shoot!',p:'Pass!',sp:'Shoot or pass!'}[MOM[L.id].dr]}</h2><p>Drag from the ball ${{s:'to the goal. Aim away from the keeper.',p:'to a teammate or to the end of the arrow.',sp:'to the goal or to a teammate.'}[MOM[L.id].dr]}</p><small>The line is your intention. The ball follows a similar curve but can drift a little; better technique means less drift.</small>`;return;}
  const p=Math.round(d.j.p*100);if(d.live&&e.dataset.l){$('#dpp').textContent=p;$('#dpc').style.cssText=dpc(p);$('#dpl').textContent=d.j.l;$('#dpq').textContent=dq(d);return;}
  e.dataset.l=d.live?'1':'';e.innerHTML=`<div class="row"><span class="pc" id="dpc" style="${dpc(p)}"><b><span id="dpp">${p}</span><small>%</small></b></span><div style="flex:1"><b style="font-size:18px" id="dpl">${d.j.l}</b><br><small id="dpq">${dq(d)}</small></div></div>${d.live?'':`<button class="b p" data-a="dgo" ${d.j.k==='x'?'disabled':''}>${d.j.k==='p'?'Pass':'Shoot'}</button><small class="c">You can draw it again.</small>`}`;}
const dpc=p=>`--p:${p};--c:${p>=50?'var(--gr)':p>=20?'var(--mid)':'var(--red)'}`;
const dq=d=>d.j.k==='p'&&d.j.n?`${d.j.n} · then ${Math.round(d.j.q*100)}% to score`:d.j.k==='s'?`${Math.round(d.g.l)} m to goal${d.g.cv>.06?' · curl':''}`:'';
function bindDraw(){const cv=$('#cv');let pts=null;const can=()=>L&&L.ph==='mom'&&!L.res&&!L.busy&&MOM[L.id].dr;
  const at=e=>{const r=cv.getBoundingClientRect(),C=L.cam;return {x:((r.height/2-e.clientY+r.top)/C.z+C.x)/MX,y:((e.clientX-r.left-r.width/2)/C.z+C.y)/MY};};
  const upd=live=>{const g=fit(pts);if(g.tot<2.5)return;L.dr={g,j:judge(g),live};};
  cv.onpointerdown=e=>{if(!can())return;const p=at(e),px=dist(p,L.ball0)*L.cam.z;if(px>62){toast('Start drawing from the ball');return;}e.preventDefault();L.legs=[];L.ball={...L.ball0,h:0};L.froz=1;pts=[p];const dp=$('#dp');if(dp)dp.style.minHeight=dp.offsetHeight+'px'; /* stała wysokość, żeby boisko nie przesunęło się pod palcem */L.dr=null;cv.setPointerCapture(e.pointerId);};
  cv.onpointermove=e=>{if(!pts||!can())return;pts.push(at(e));upd(1);drawInfo();};
  cv.onpointerup=cv.onpointercancel=e=>{if(!pts)return;if(pts.length>1&&e.type==='pointerup')upd(0);if(L)L.froz=L.dr?1:0;pts=null;if(L&&$('#dp'))$('#dp').dataset.l='';if(L)drawInfo();};
  cv.addEventListener('touchstart',e=>{if(can())e.preventDefault();},{passive:false});}
function endM(){snd('gwizd');clearTimeout(tm);L.fin=finish(L.M);L.ph='end';L.tg=null;L.froz=0;L.dive=null;L.shown=null;L.legs=[];for(const p of all())p.next=R()*600;save();mUp();panel();$('#mp').scrollIntoView({block:'nearest'});}
function simM(){autoPlay(L.M);endM();}
/* Boisko w pionie: atakujesz w górę. Kamera trzyma środek kadru w metrach (x wzdłuż, y wszerz) i z = piksele na metr. */
const FAN=Array.from({length:150},(_,i)=>({v:(i*37.7)%92-12,r:(i*7.13)%9,c:['#3b5148','#f5f3e6','#9fb3aa','#26382f','#d6f24e',0,0][i%7],p:i*1.7}));
function frame(){const cv=$('#cv');if(!L||!cv)return;const dpr=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
  const now=performance.now(),dt=Math.min(.05,(now-(L.tl||now))/1000);L.tl=now;move(dt,now);if(L.play)playTick(dt*spd());duelTick(dt);if(!L)return;const C=camera(W,H,dt),z=C.z,c=cv.getContext('2d'),M=L.M,T=now/900;c.setTransform(dpr,0,0,dpr,0,0);
  const X=y=>W/2+(y*MY-C.y)*z,Y=x=>H/2-(x*MX-C.x)*z,hd=f=>`italic 800 ${f}px "Barlow Condensed",sans-serif`;
  const [ca,cb]=M.nat?['#17191f','#fff']:colr(M.mine);let oc=M.nat?['#f3f1e8','#222']:colr(M.opp);if(oc[0]===ca)oc=[oc[1],oc[0]];
  c.fillStyle='#235f33';c.fillRect(0,0,W,H);for(let i=0;i<14;i++){c.fillStyle=i%2?'#2f7a42':'#286b39';c.fillRect(0,Y((i+1)/14),W,MX/14*z+1);}
  // trybuny i bandy za bramkami
  for(const s of [1,-1]){const e=Y(s>0?1:0)-s*3.4*z;if(s>0?e<=0:e>=H)continue;c.fillStyle='#14231c';s>0?c.fillRect(0,0,W,e):c.fillRect(0,e,W,H-e);for(const f of FAN){c.fillStyle=f.c||ca;c.globalAlpha=.55;c.beginPath();c.arc(W/2+(f.v-C.y)*z,e-s*(1.9+f.r+(lite?0:Math.sin(T*3+f.p)*(L.party?.5:.12)))*z,.55*z,0,7);c.fill();}c.globalAlpha=1;
    c.fillStyle='#0c1410';c.fillRect(0,s>0?e-1.5*z:e,W,1.5*z);c.fillStyle='#d6f24e';c.font=hd(1.25*z);c.textAlign='left';c.textBaseline='middle';for(let i=-1;i<7;i++)c.fillText('BOOTS & GLORY',W/2+(i*13-C.y)*z,e-s*.7*z);}
  c.strokeStyle='#e6f1e4';c.lineWidth=Math.max(1.4,z*.17);c.lineJoin='round';const ln=(...p)=>{c.beginPath();p.forEach(([x,y])=>c.lineTo(X(y),Y(x)));c.stroke();},ring=(x,r,a=0,b=7)=>{c.beginPath();c.arc(X(.5),Y(x),r*z,a,b);c.stroke();};
  ln([0,0],[1,0],[1,1],[0,1],[0,0]);ln([.5,0],[.5,1]);ring(.5,9.15);ring(.895,9.15,.93,2.21);ring(.105,9.15,-2.21,-.93);
  for(const s of [0,1]){const u=x=>s?1-x:x;for(const [d,h] of [[.157,.593],[.052,.27]])ln([u(0),.5-h/2],[u(d),.5-h/2],[u(d),.5+h/2],[u(0),.5+h/2]);c.fillStyle='#e6f1e4';c.beginPath();c.arc(X(.5),Y(u(.105)),Math.max(1.5,z*.2),0,7);c.fill();
    // siatka wybrzusza się po golu
    const g0=X(.44),gw=X(.56)-g0,y0=Y(u(0)),gd=(s?-1:1)*2.4*z,N=L.net&&L.net.s===s?Math.max(0,1-(now-L.net.t)/600):0,np=(a,b)=>{const x=g0+a*gw;return [x,y0+gd*b+(N?Math.sign(gd)*b*1.5*z*N*Math.exp(-(((x-X(L.net.y))/(1.6*z))**2)):0)];};
    c.save();c.strokeStyle='#ffffff80';c.lineWidth=.8;for(let i=0;i<=10;i++){c.beginPath();for(let k=0;k<=4;k++)c.lineTo(...np(i/10,k/4));c.stroke();}for(let k=1;k<=4;k++){c.beginPath();for(let i=0;i<=20;i++)c.lineTo(...np(i/20,k/4));c.stroke();}
    c.strokeStyle='#fff';c.lineWidth=Math.max(2.5,z*.3);c.beginPath();c.moveTo(g0,y0+gd);c.lineTo(g0,y0);c.lineTo(g0+gw,y0);c.lineTo(g0+gw,y0+gd);c.stroke();c.restore();}
  const b=L.ball,on=onP(M)||L.ph==='pre'&&M.on===0,dm=L.ph==='mom'&&MOM[L.id].dr&&!L.res,ty=dm&&MOM[L.id].dr;
  if(dm){if(ty!=='p'){c.strokeStyle='#d6f24e';c.lineWidth=3;c.strokeRect(X(.44),Y(1)-2.4*z,X(.56)-X(.44),2.4*z);}
    const q=L.runP;if(q&&ty!=='s'){const x0=X(q.p.y),y0=Y(q.p.x),x1=X(q.y),y1=Y(q.x),a=Math.atan2(y1-y0,x1-x0);c.setLineDash([5,5]);c.lineWidth=2;c.strokeStyle='#fff';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.setLineDash([]);c.fillStyle='#fff';c.beginPath();for(const k of [0,2.4,-2.4])c.lineTo(x1+Math.cos(a+k)*7,y1+Math.sin(a+k)*7);c.fill();}}
  const g=L.dr?.g||L.shown;if(g){const pr=L.dr?L.dr.j.p:L.res?.p||0,col=pr>=.5?'#8ff0a4':pr>=.2?'#f7bd4a':'#ff8d7d';c.lineCap='round';for(const [cc,w] of [['#0008',9],[col,5]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();g.pts.slice(0,g.drawn).forEach(p=>c.lineTo(X(p.y),Y(p.x)));c.stroke();}
    if(g.pts.length>g.drawn){const e=g.pts[g.drawn-1];c.setLineDash([2,6]);c.lineWidth=3;c.beginPath();c.moveTo(X(e.y),Y(e.x));c.lineTo(X(g.b.y),Y(g.b.x));c.stroke();c.setLineDash([]);}c.lineCap='butt';c.fillStyle=col;c.beginPath();c.arc(X(g.b.y),Y(g.b.x),6,0,7);c.fill();}
  const tags=[],lab=(t,x,y,f,hot)=>tags.push(()=>{c.font=hd(f);c.textAlign='center';c.textBaseline='middle';const w=c.measureText(t).width+8,lx=cl(x,w/2+2,W-w/2-2);c.fillStyle=hot?'#d6f24e':'#0b1512d0';c.fillRect(lx-w/2,y-f*.6,w,f*1.2);c.fillStyle=hot?'#17190f':'#f5f3e6';c.fillText(t,lx,y+.5);});
  const r0=cl(z*1.2,7,15);
  for(const p of all().sort((a,b)=>b.x-a.x)){const t=p.t,me=isMe(p),px=X(p.y),py=Y(p.x),r=r0*(me&&on?1.2:1);if(py<-30||py>H+30||px<-30||px>W+30)continue;
    const f=p.i?t?oc[0]:ca:t?(ca==='#58a7de'||oc[0]==='#58a7de'?'#f29ad2':'#54c7ec'):'#c9a6ff',s=p.i?t?oc[1]:cb:'#14181c';
    c.fillStyle='#0005';c.beginPath();c.ellipse(px+r*.15,py+r*.55,r,r*.75,0,0,7);c.fill();
    if(Math.hypot(p.vx,p.vy)>1.2){const a=Math.atan2(-p.vx,p.vy);c.fillStyle=s;c.beginPath();c.moveTo(px+Math.cos(a)*r*1.5,py+Math.sin(a)*r*1.5);c.lineTo(px+Math.cos(a+.75)*r,py+Math.sin(a+.75)*r);c.lineTo(px+Math.cos(a-.75)*r,py+Math.sin(a-.75)*r);c.fill();}
    if(me&&on){const u=lite?0:T%1;c.strokeStyle='#d6f24e';c.lineWidth=2.6;c.beginPath();c.arc(px,py,r+4,0,7);c.stroke();if(u){c.globalAlpha=1-u;c.lineWidth=2;c.beginPath();c.arc(px,py,r+4+u*11,0,7);c.stroke();c.globalAlpha=1;}}
    else if(dm&&ty!=='s'&&!t&&p.i){c.strokeStyle='#8ff0a4';c.lineWidth=2;c.beginPath();c.arc(px,py,r+3,0,7);c.stroke();}
    c.fillStyle=f;c.beginPath();c.arc(px,py,r,0,7);c.fill();c.fillStyle='#ffffff26';c.beginPath();c.ellipse(px-r*.1,py-r*.42,r*.7,r*.42,0,0,7);c.fill();c.strokeStyle=s;c.lineWidth=1.7;c.beginPath();c.arc(px,py,r,0,7);c.stroke();
    c.fillStyle=s;c.font=hd(r*1.25);c.textAlign='center';c.textBaseline='middle';c.fillText(me&&on?S.p.num:p.num,px,py+.5);
    if(me&&on){const y=py+r+14;lab(S.p.name.split(' ').pop().toUpperCase(),px,y>H-9?py-r-14:y,14,1);}else if(dm&&ty!=='s'&&!t&&p.i&&p.x>L.ball0.x-.12)lab(M.mates[p.i].n,px,py+r+10,12);}
  tags.forEach(f=>f());
  // piłka ze smugą po kopnięciu
  const h=b.h||0,bx=X(b.y),by=Y(b.x),br=cl(z*.48,3.4,6.5)*(1+h*.5),up=h*16,tr=L.tr||(L.tr=[]);tr.push([b.x,b.y,h]);if(tr.length>12)tr.shift();
  if(!lite&&L.legs[0]&&(L.ph==='mom'||L.play))tr.forEach(([x,y,q],i)=>{c.globalAlpha=i/tr.length*.45;c.fillStyle='#fff';c.beginPath();c.arc(X(y),Y(x)-q*16,br*(.3+.6*i/tr.length),0,7);c.fill();});c.globalAlpha=1;
  c.fillStyle='#0006';c.beginPath();c.arc(bx+1+up*.5,by+2+up*.2,br*.9,0,7);c.fill();c.fillStyle='#fff';c.strokeStyle='#17190f';c.lineWidth=1.3;c.beginPath();c.arc(bx,by-up,br,0,7);c.fill();c.stroke();
  if(dm&&!L.dr){c.strokeStyle='#fff';c.lineWidth=2;c.globalAlpha=.85;c.beginPath();c.arc(X(L.ball0.y),Y(L.ball0.x),br+6+(lite?0:(T*2%1)*9),0,7);c.stroke();c.globalAlpha=1;}
  if(L.party){for(const q of L.party){q.x+=q.a*dt;q.y+=q.b*dt;q.b+=420*dt;c.save();c.translate(q.x,q.y);c.rotate(q.r+=q.s*dt);c.fillStyle=q.c;c.fillRect(-q.w/2,-q.w/4,q.w,q.w/2);c.restore();}if(L.party.every(q=>q.y>H))L.party=null;}
  requestAnimationFrame(frame);}
/* gol: siatka i konfetti tam, gdzie wpadła piłka */
function goalFx(mine){const cv=$('#cv');if(!L||!cv)return;L.net={s:L.ball.x>.5?1:0,y:L.ball.y,t:performance.now()};if(!mine||lite)return;const C=L.cam,x=cv.clientWidth/2+(34-C.y)*C.z,y=cv.clientHeight/2-(MX-C.x)*C.z,cs=['#d6f24e','#fff','#7ed392','#f7bd4a',colr(L.M.mine)[0]];
  L.party=Array.from({length:70},(_,i)=>({x:x+(R()-.5)*cv.clientWidth*.6,y:Math.max(0,y),a:(R()-.5)*300,b:-R()*260,r:R()*6,s:(R()-.5)*14,w:6+R()*6,c:cs[i%5]}));}
