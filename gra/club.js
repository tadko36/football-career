// Trening specjalny (co dwa tygodnie) i relacje z klubem (jeden ruch w tygodniu).
let X=null,xR=0;
const relW=v=>v<20?'Terrible':v<40?'Tense':v<60?'Fair':v<80?'Good':'Excellent';
const relC=v=>v<20?'r':v<40?'o':v<60?'':'g';
const go20=()=>IC.go.replace('<svg','<svg width="20"');
function homeExtra(){const sw=specWait(),cl0=clubFree();
  return `<div class="ext"><button class="${sw?'':'rdy'}" data-a="spec" ${sw?'disabled':''}><small>Special training</small><b>${sw?`In ${sw===1?'a week':sw+' weeks'}`:'Choose a skill'}</b></button><button class="${cl0?'rdy':''}" data-a="rel"><small>Club relations: ${Math.round(rel())}</small><b>${cl0?'Make a move':'Next move in a week'}</b></button>${trBtn()}</div>`;}
/* ---------- trening specjalny ---------- */
function specPick(){const no=S.inj>0?'Recover from your injury first.':S.en<20?'Not enough energy. You need at least 20.':'';
  sheet(`<div class="row sp"><h2>Special training</h2><button class="ib" data-a="close" aria-label="Close">${IC.x}</button></div><p>Choose one skill and make five attempts. The more accurate you are, the more you gain. It costs 15 energy and returns every two weeks.</p>${no?`<p class="r"><b>${no}</b></p>`:''}${SK.map(k=>{const v=S.p.sk[k],full=S.p.cap[k]-v<1;return `<button class="li" data-a="specgo" data-v="${k}" ${no?'disabled':''}><div><b>${skn(k)}</b>${WG[grp()][k]>=.15?' <span class="y">•</span>':''}<br><small>${full?'near your limit, little to gain':WG[grp()][k]>=.15?'key in your position':'secondary'}</small></div><b class="n" style="font-size:26px">${Math.floor(v)}</b></button>`;}).join('')}`);}
function specGo(k){if(specWait()||S.inj>0||S.en<20)return;X={k,i:0,pts:0,hits:[],m:0,dir:1,on:0,wait:.7,msg:'Get ready',t:0,z:.5,w:.26,last:performance.now()};
  sheet(`<h2>${skn(k)}</h2><p>Press when the marker is in the bright zone. The centre counts double.</p><div class="row sp"><span class="pens xp">${'<i></i>'.repeat(5)}</span><b id="xm" aria-live="polite">Get ready</b></div><div class="dbar"><i id="xz"></i><s id="xc"></s><u id="xk"></u></div><button class="b p hitb" id="xhit">Now!</button>`);
  $('#ov').dataset.lock='1';cancelAnimationFrame(xR);xR=requestAnimationFrame(specTick);}
function specNext(){X.on=1;X.t=0;X.w=.26-X.i*.025;X.z=.2+R()*.6;X.sp=.95+X.i*.17;X.m=R()<.5?0:1;X.dir=X.m?-1:1;X.msg=`Attempt ${X.i+1} of 5`;}
function specTick(now){if(!X||!$('#xk')){X=null;return;}const dt=Math.min(.05,(now-X.last)/1000);X.last=now;
  if(X.wait>0){X.wait-=dt;if(X.wait<=0){if(X.i>=5)return specEnd();specNext();}}
  else if(X.on){X.t+=dt;X.m+=X.dir*X.sp*dt;if(X.m>1){X.m=2-X.m;X.dir=-1;}if(X.m<0){X.m=-X.m;X.dir=1;}if(X.t>5)specHit(1);}
  $('#xk').style.left=X.m*100+'%';const z=$('#xz').style,c=$('#xc').style;z.left=(X.z-X.w/2)*100+'%';z.width=X.w*100+'%';c.left=(X.z-X.w/6)*100+'%';c.width=X.w/3*100+'%';if($('#xm').textContent!==X.msg)$('#xm').textContent=X.msg;
  xR=requestAnimationFrame(specTick);}
function specHit(late){if(!X?.on||!late&&X.t<.2)return;const d=Math.abs(X.m-X.z),p=late?0:d<=X.w/6?2:d<=X.w/2?1:0;X.on=0;X.pts+=p;X.i++;X.wait=.6;X.msg=['Miss','Good!','Perfect!'][p];snd(p?'ok':'zle');
  const i=$('.xp').children[X.i-1];i.className=p?'ok':'no';if(p===2)i.style.boxShadow='0 0 0 3px var(--gold)';}
function specEnd(){const {k,pts}=X,a=S.p.sk[k];X=null;specDone(k,pts);const g=S.p.sk[k]-a;save();render();delete $('#ov').dataset.lock;
  sheet(`<h2>${pts>=8?'Great session!':pts>=4?'Good work':'Not your day'}</h2><p>${pts} out of 10 points. Next special training in two weeks.</p><p class="n y" style="font-size:44px">${skn(k)} +${g.toFixed(1)}</p><p>Before: ${a.toFixed(1)}, now: ${S.p.sk[k].toFixed(1)}.</p><button class="b p" data-a="close">Next</button>`);}
document.addEventListener('pointerdown',e=>{if(e.target.closest?.('#xhit')){e.preventDefault();specHit();}});
document.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat&&X){e.preventDefault();specHit();}});
/* ---------- relacje z klubem ---------- */
function relSheet(){const v=rel(),f=clubFree();const row=(c,i)=>{const no=!f||c[2].h&&S.cash<-c[2].h*S.con.wage||c[2].e<0&&S.en<-c[2].e;return `<button class="li" data-a="relgo" data-v="${i}" ${no?'disabled':''}><div><b>${c[0]}</b><br><small>${c[1]}</small><br><small class="${(c[2].r||0)>0?'g':'r'}">${c[3]==='pod'?`${Math.round(raiseP()*100)}% chance of +12% wages`:fxTxt(c[2])}</small></div></button>`;};
  sheet(`<div class="row sp"><h2>Club relations</h2><button class="ib" data-a="close" aria-label="Close">${IC.x}</button></div><div class="row sp"><b class="${relC(v)==='o'?'y':relC(v)}">${relW(v)}</b><span class="n">${Math.round(v)}</span></div>${pct(v)}<p>Good relations help you win a place and a better new deal. Below 15 the club will not renew your contract.</p>${f?'':'<p><b>You have already made your move this week.</b></p>'}<h3>Improve relations</h3>${CLUB.map((c,i)=>c[2].r>0?row(c,i):'').join('')}<h3>Stand your ground</h3>${CLUB.map((c,i)=>c[2].r<0?row(c,i):'').join('')}`);}
function relGo(i){if(!clubFree())return;const t=clubDo(i);save();render();sheet(`<h2>${CLUB[i][0]}</h2><p>${t.x}</p><p><b class="y">${t.fx}</b></p><button class="b p" data-a="close">Next</button>`);}
