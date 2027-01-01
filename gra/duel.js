// Pojedynki. 'czas': traf w strefę, do dwóch wygranych rund. 'tap': stukaj szybciej niż rywal ciągnie.
function newDuel(id){const D=MOM[id],M=L.M,o=D.o[0],me=o.s.reduce((a,k)=>a+S.p.sk[k],0)/o.s.length,man=L.men[1][D.l[0]>.45?3:9],r=Math.round(cl(M.sO+ri(-5,5),25,97)),df=me-r+drawMods(M)*100*.6+(o.s.includes(STY[S.sty][1])?4:0);
  return {typ:D.duel,man,n:M.opps[man.i].n,r,me:Math.round(me),on:0,won:0,lost:0,last:'',w:cl(.165+df*.004,.09,.34),sp:1.15,pos:.5,pull:cl(.215-df*.004,.11,.36),z:.5,m:0,dir:1,t:0,by:{x:D.l[0],y:D.l[1]}};}
function duelRound(){const d=L.duel;d.on=1;d.t=0;d.m=R()<.5?0:1;d.dir=d.m?-1:1;d.z=.22+R()*.56;d.sp=1.15+(d.won+d.lost)*.17;duelUI();}
function duelStart(){const d=L.duel;if(!d||d.on||L.res)return;d.last='';if(d.typ==='czas')duelRound();else{d.on=1;d.t=0;}panel();$('#dhit')?.focus({preventScroll:true});}
function duelHit(){const d=L?.duel;if(!d||!d.on||L.res)return;
  if(d.typ==='tap'){d.pos=Math.min(1,d.pos+.045);const b=$('#dhit');b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');return;}
  if(d.t<.25)return; // przypadkowe drugie dotknięcie
  duelEnd(Math.abs(d.m-d.z)<=d.w/2);}
function duelEnd(ok){const d=L.duel;d.on=0;ok?d.won++:d.lost++;d.last=ok?'You win the round!':'Round lost.';snd(ok?'ok':'zle');duelMen();
  if(d.won===2||d.lost===2){d.wait=.45;d.fin=d.won===2?1:2;}else d.wait=.75;panel();}
/* zawodnicy na boisku pokazują przebieg starcia */
function duelMen(){const d=L.duel,me=L.men[0][XI[S.p.pos]],k=d.typ==='tap'?(d.pos-.5)*.09:(d.won-d.lost)*.022,att=MOM[L.id].l[0]>.45,x=d.by.x+(d.typ==='tap'?d.t*.012:0);
  L.tg.set(me,[x+k,d.by.y]);L.tg.set(d.man,[x+(att?.026:.034)-k,d.by.y+.03]);me.next=d.man.next=0;me.pace=d.man.pace=2;}
function duelTick(dt){const d=L.duel;if(!d||L.res||L.ph!=='mom')return;
  if(d.typ!=='czas'||d.on||d.won+d.lost){const h=MOM[L.id].l[0]>.45?L.men[0][XI[S.p.pos]]:d.man;L.legs=[];L.ball={x:h.x+(h.t?-.013:.013),y:h.y+.012,h:0};}
  if(d.wait){d.wait-=dt;if(d.wait<=0){d.wait=0;if(d.fin)return duelDone(d.fin===1);duelRound();panel();}return;}
  if(!d.on)return;d.t+=dt;
  if(d.typ==='czas'){d.m+=d.dir*d.sp*dt;if(d.m>1){d.m=2-d.m;d.dir=-1;}if(d.m<0){d.m=-d.m;d.dir=1;}if(d.t>4.5)return duelEnd(false);}
  else{d.pos-=d.pull*dt;duelMen();if(d.pos>=1||d.pos<=0||d.t>=6)return duelDone(d.pos>=.5);}
  duelUI();}
function duelUI(){const d=L.duel,m=$('#dmk');if(!m)return;if(d.typ==='czas'){m.style.left=d.m*100+'%';const z=$('#dzn');z.style.left=(d.z-d.w/2)*100+'%';z.style.width=d.w*100+'%';}else{m.style.width=d.pos*100+'%';$('#dtm').textContent=Math.max(0,6-d.t).toFixed(1)+' s';}}
function duelDone(win){L.duel.on=0;L.sel=0;L.res=resolve(L.M,L.id,0,null,win);L.M.log.push(L.res.v);if(lossPlay(L.res))return;outcome(L.res);if(['dalej','plus'].includes(L.res.v))boom('Duel won!');reveal();}
function duelHTML(){const d=L.duel,o=MOM[L.id].o[0],c=d.typ==='czas';
  return `<div class="pan du"><div class="vs"><div><b>${esc(S.p.name.split(' ').pop())}</b><span class="n y">${d.me}</span></div><small>${o.s.map(skn).join(' + ')}</small><div><b>${d.n}</b><span class="n">${d.r}</span></div></div>
  ${c?`<div class="row sp"><span class="pens">${[0,1].map(i=>`<i class="${d.won>i?'ok':''}"></i>`).join('')}</span><b aria-live="polite">${d.last||'First to two'}</b><span class="pens">${[0,1].map(i=>`<i class="${d.lost>i?'no':''}"></i>`).join('')}</span></div><div class="dbar"><i id="dzn"></i><u id="dmk"></u></div>`:`<div class="row sp"><b>${d.on?'Tap!':'Push the bar to the right'}</b><b id="dtm">6.0 s</b></div><div class="dbar tug"><i id="dmk"></i></div>`}
  ${d.on||d.wait?`<button class="b p hitb" id="dhit">${c?'Now!':'Tap, tap, tap!'}</button>`:`<p class="s">${c?'Press when the marker is in the bright zone. The better you are than your opponent, the wider the zone.':'Tap the button as fast as you can. The better you are than your opponent, the weaker the pull.'}</p><button class="b p" data-a="dst">${IC.play}Start the duel</button>`}</div>`;}
document.addEventListener('pointerdown',e=>{if(e.target.closest?.('#dhit')){e.preventDefault();duelHit();}});
document.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat&&L?.duel?.on){e.preventDefault();duelHit();}});
