// Reklamy. ADMODE: 'test' (udawana reklama do sprawdzania gry), '' (bez reklam i bez przycisków).
// Prawdziwe reklamy w sklepach: AdMob podłącza się w adShow, gdy będzie konto.
const AD={ok:typeof ADMODE==='string'&&ADMODE==='test',busy:false,mute:false,games:0};
const adKey=()=>S.y*100+S.w;
const AD_PRIZE={
  en:{n:'Full energy',x:'Once a week',on:()=>S.en<70&&S.adE!==adKey(),give(){S.en=100;S.adE=adKey();return 'Energy is back to 100';}},
  inj:{n:'Recover twice as fast',x:'Once per injury',on:()=>S.inj>1&&!S.adI,give(){S.inj=Math.ceil(S.inj/2);S.adI=1;return `Back in ${S.inj} ${S.inj===1?'day':'days'}`;}},
  pay:{n:'Double this week\'s wage',x:'Once a week',on:()=>S.fin?.[0]>0&&S.adP!==adKey(),give(){S.cash+=S.fin[0];S.adP=adKey();return `+${money(S.fin[0])}`;}},
  retry:{n:'Try that action again',x:'Once per match',on:()=>!!(L&&L.ph==='mom'&&L.res&&!L.res.ok&&!L.busy&&L.snap&&!L.adR),give(){retryMom();return 'Second chance!';}}};
const adBtn=k=>{const p=AD_PRIZE[k];return AD.ok&&p.on()?`<button class="li adb" data-a="reward" data-v="${k}">${IC.ad}<div><b>${p.n}</b><br><small>${p.x}</small></div><span class="tag">Watch ad</span></button>`:'';};
function adPause(on){AD.mute=on;if(AC){try{on?AC.suspend():AC.resume();}catch(e){}}}
// zwraca: true (obejrzana), false (brak lub błąd)
async function showAd(type){if(!AD.ok||AD.busy)return false;AD.busy=true;
  const c=document.createElement('div');c.id='adv';c.innerHTML='<b>Loading ad…</b>';document.body.append(c);let r=false;
  try{r=await adShow(c,type);}catch(e){}
  adPause(false);c.remove();AD.busy=false;return r;}
const adShow=(c,type)=>new Promise(ok=>{adPause(true);let n=3;const d=()=>{c.innerHTML=`<small>TEST AD</small><b>${n}</b><small>${type==='rewarded'?'Your reward is coming':'The game continues in a moment'}</small>`;};d();const i=setInterval(()=>{if(--n<1){clearInterval(i);ok(true);}else d();},1000);});
async function reward(k){const p=AD_PRIZE[k],s=S,m=L;if(!AD.ok||!p.on())return;const ok=await showAd('rewarded');if(S!==s||L!==m)return;
  if(ok&&p.on()){const t=p.give();if(k!=='retry')save();render();toast(t);if(k==='retry')AD.seen=1;}else{render();toast('No ad available right now');}}
// reklama między meczami: co drugi mecz, nigdy po pierwszym i nie zaraz po reklamie z nagrodą
function adBreak(){AD.games++;const s=AD.seen;AD.seen=0;if(AD.games>1&&AD.games%2===0&&!s&&S.tot.m>1)showAd('midgame');}
/* powtórka akcji: stan meczu sprzed decyzji */
function snapMom(){L.snap=AD.ok&&!L.adR?{M:structuredClone(L.M),id:L.id,pen:L.isPen,x0:L.x0,ban:S.ban,log:L.log.slice()}:null;}
function retryMom(){const q=L.snap;L.M=q.M;L.id=q.id;L.isPen=q.pen;L.x0=q.x0;S.ban=q.ban;L.log=q.log;L.adR=1;L.snap=null;L.res=null;L.sel=null;L.shown=null;L.dive=null;L.play=null;L.hold=null;L.duel=null;L.busy=0;$('#cm').textContent='';scene();}
