// Scena wideo: pionowe boisko na cały kadr, rysowane z prawdziwego stanu gry (L).
window.VID=(()=>{const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
let s0=7;const rnd=()=>{s0=s0*16807%2147483647;return s0/2147483647;};
const G='#d6f24e',INK='#f7f5ea',DK='#0c1410',F=(z,i=1)=>`${i?'italic ':''}800 ${z}px "Barlow Condensed"`;
const V={cv,T:0,cam:{x:91,y:34,z:25,a:540,b:1040},shake:0,flash:0,conf:[],trail:[],txt:[],score:1,mode:'pitch',finger:null,slow:1,party:-1,line:null,spin:0,cards:null,imgs:{}};
const crowd=Array.from({length:900},()=>({x:rnd()*1400-160,y:rnd(),c:['#e8762c','#f5f3e6','#9fb3aa','#3b5148','#e8762c','#26382f','#d6f24e'][rnd()*7|0],p:rnd()*6.3}));
const sx=y=>V.cam.a+(y*68-V.cam.y)*V.cam.z,sy=x=>V.cam.b-(x*105-V.cam.x)*V.cam.z;V.sx=sx;V.sy=sy;
const back=t=>{t=Math.min(1,Math.max(0,t));const k=2.2;return 1+(k+1)*(t-1)**3+k*(t-1)**2;};const eo=t=>1-(1-Math.min(1,Math.max(0,t)))**3;V.eo=eo;
const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
// napis: [[tekst,'s' = na limonkowej płytce],...] w wierszach
V.say=(lines,o={})=>{V.txt=V.txt.filter(t=>t.keep);V.txt.push({lines,t0:V.T,y:330,z:128,...o});};
function drawTxt(t){const a=V.T-t.t0;if(a<0)return;let y=t.y;t.lines.forEach(([s,k],i)=>{const q=back((a-i*3)/8);if(a<i*3)return;c.save();c.translate(540,y);c.rotate(-.035);c.scale(.4+.6*q,.4+.6*q);let z=t.z*(k==='b'?1.25:1);c.font=F(z);let w=c.measureText(s).width;if(w>900){z*=900/w;c.font=F(z);w=900;}c.textAlign='center';c.textBaseline='middle';
  if(k){c.fillStyle='#0009';rr(-w/2-26,-z*.5+10,w+60,z*1.02,14);c.fill();c.fillStyle=G;rr(-w/2-32,-z*.52,w+64,z*1.02,14);c.fill();c.fillStyle='#14180c';c.fillText(s,0,z*.02);}
  else{c.lineJoin='round';c.strokeStyle='#08110e';c.lineWidth=z*.2;c.strokeText(s,0,z*.02);c.fillStyle=INK;c.fillText(s,0,z*.02);}c.restore();y+=z*1.13;});}
function pitch(){const C=V.cam,z=C.z;c.fillStyle='#0b1511';c.fillRect(-60,-60,W+120,H+120);
  // trawa
  const top=sy(1);for(let i=0;i<14;i++){const a=sy((i+1)*7.5/105),h=7.5*z+1;c.fillStyle=i%2?'#2f7a42':'#286b39';c.fillRect(-80,a,W+160,h);}
  // trybuny i bandy
  const gt=top-4.2*z;c.fillStyle='#14231c';c.fillRect(-80,-400,W+160,gt+400);const jp=V.party>=0?Math.max(0,1-(V.T-V.party)/90):0;
  for(const p of crowd){const Y=gt-40-p.y*900;if(Y<-30)continue;const b=(Math.sin(V.T*(.12+jp*.35)+p.p))*(3+jp*16);c.fillStyle=p.c;c.globalAlpha=.55+.35*jp;c.beginPath();c.arc(p.x+(C.a-540),Y+b,13,0,7);c.fill();}c.globalAlpha=1;
  const gr=c.createLinearGradient(0,0,0,gt);gr.addColorStop(0,'#08110ef5');gr.addColorStop(.75,'#08110e99');gr.addColorStop(1,'#08110e33');c.fillStyle=gr;c.fillRect(-80,-400,W+160,gt+400);
  c.fillStyle='#0c1410';c.fillRect(-80,gt-46,W+160,50);c.fillStyle=G;c.font=F(38);c.textAlign='left';c.textBaseline='middle';for(let i=-1;i<5;i++)c.fillText('BOOTS & GLORY  ●  ',-((V.T*1.5)%310)+i*310,gt-20);
  c.fillStyle='#235f33';c.fillRect(-80,gt+4,W+160,top-gt-4);
  // linie
  c.strokeStyle='#eef6ea';c.lineWidth=Math.max(4,z*.17);const ln=(...p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(sx(y),sy(x)):c.moveTo(sx(y),sy(x)));c.stroke();};
  ln([0,0],[1,0],[1,1],[0,1]);ln([.5,0],[.5,1]);for(const [d,h] of [[.157,.593],[.052,.27]])ln([1,.5-h/2],[1-d,.5-h/2],[1-d,.5+h/2],[1,.5+h/2]);c.beginPath();c.arc(sx(.5),sy(.5),9.15*z,0,7);c.stroke();c.save();c.beginPath();c.rect(-99,sy(1-.157),W+200,H);c.clip();c.beginPath();c.arc(sx(.5),sy(94/105),9.15*z,0,7);c.stroke();c.restore();c.fillStyle='#eef6ea';c.beginPath();c.arc(sx(.5),sy(94/105),6,0,7);c.fill();
  // bramka z siatką
  const gl=sx(.44),gw=sx(.56)-gl,gh=2.6*z,bul=V.net?Math.max(0,1-(V.T-V.net.t)/26):0;c.strokeStyle='#ffffff88';c.lineWidth=2;
  const np=(u,v)=>{let X=gl+u*gw,Y=top-v*gh;if(bul){const d=Math.exp(-(((X-V.net.x)/60)**2));Y-=d*v*46*bul;}return [X,Y];};
  for(let i=0;i<=16;i++){c.beginPath();for(let j=0;j<=8;j++)c.lineTo(...np(i/16,j/8));c.stroke();}for(let j=1;j<=6;j++){c.beginPath();for(let i=0;i<=32;i++)c.lineTo(...np(i/32,j/6));c.stroke();}
  c.strokeStyle='#fff';c.lineWidth=11;c.lineJoin='round';c.beginPath();c.moveTo(...np(0,1));c.lineTo(gl,top);c.lineTo(gl+gw,top);c.lineTo(...np(1,1));c.stroke();}
function men(){const z=V.cam.z,M=L.M,[ca,cb]=colr(M.mine);let oc=colr(M.opp);const rad=z*1.28;
  if(V.line&&V.line.length>1){for(const [cc,w] of [['#0007',26],['#d6f24e55',38],[G,15]]){c.strokeStyle=cc;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();V.line.forEach(p=>c.lineTo(sx(p.y),sy(p.x)));c.stroke();}c.lineCap='butt';}
  for(const p of all().sort((a,b)=>b.x-a.x)){const me=isMe(p),x=sx(p.y),y=sy(p.x),r=me?rad*1.16:rad,t=p.t;if(y<-80||y>H+80)continue;
    c.fillStyle='#0005';c.beginPath();c.ellipse(x+7,y+r*.6,r*1.02,r*.72,0,0,7);c.fill();
    if(me){const u=(V.T%28)/28;c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.arc(x,y,r+13,0,7);c.stroke();c.globalAlpha=1-u;c.lineWidth=5;c.beginPath();c.arc(x,y,r+13+u*36,0,7);c.stroke();c.globalAlpha=1;}
    const sp=Math.hypot(p.vx,p.vy);if(sp>1.5){const a=Math.atan2(-p.vx,p.vy);c.fillStyle=t?oc[1]:cb;c.beginPath();c.moveTo(x+Math.cos(a)*r*1.45,y+Math.sin(a)*r*1.45);c.lineTo(x+Math.cos(a+.7)*r,y+Math.sin(a+.7)*r);c.lineTo(x+Math.cos(a-.7)*r,y+Math.sin(a-.7)*r);c.fill();}
    c.save();c.translate(x,y);if(me&&V.spin)c.rotate(V.spin);const g=c.createRadialGradient(-r*.3,-r*.4,r*.1,0,0,r*1.1);const base=t?(p.i?oc[0]:'#54c7ec'):ca;g.addColorStop(0,'#ffffff');g.addColorStop(.001,base);c.fillStyle=base;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.fillStyle='#ffffff26';c.beginPath();c.ellipse(-r*.1,-r*.42,r*.7,r*.42,0,0,7);c.fill();c.strokeStyle=t?oc[1]:'#fff';c.lineWidth=5;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.fillStyle=t?oc[1]:'#fff';c.font=F(r*1.25);c.textAlign='center';c.textBaseline='middle';c.fillText(me?S.p.num:p.num,-1,3);c.restore();
    if(me&&!V.cards&&!V.nolab){c.textAlign='center';c.textBaseline='middle';c.font=F(44);const w=c.measureText('YOU').width+30;c.fillStyle=G;rr(x-w/2,y+r+24,w,52,10);c.fill();c.fillStyle='#14180c';c.fillText('YOU',x,y+r+51);}}
  const b=L.ball,bx=sx(b.y),by=sy(b.x),h=b.h||0,br=z*.5*(1+h*.6);V.trail.push([bx,by-h*70]);if(V.trail.length>16)V.trail.shift();
  if(V.hot)V.trail.forEach(([x,y],i)=>{const k=i/V.trail.length;c.globalAlpha=k*.6;c.fillStyle=i>10?'#fff':G;c.beginPath();c.arc(x,y,br*(.3+k*.75),0,7);c.fill();});c.globalAlpha=1;
  c.fillStyle='#0006';c.beginPath();c.ellipse(bx+6+h*36,by+9+h*20,br,br*.8,0,0,7);c.fill();c.save();c.translate(bx,by-h*70);c.rotate(V.hot?V.T*.5:0);c.fillStyle='#fff';c.strokeStyle='#14180c';c.lineWidth=4;c.beginPath();c.arc(0,0,br,0,7);c.fill();c.stroke();c.fillStyle='#14180c';c.beginPath();for(let i=0;i<5;i++)c.lineTo(Math.sin(i*1.257)*br*.42,-Math.cos(i*1.257)*br*.42);c.fill();c.restore();
  if(V.finger){const [x,y]=V.finger;c.fillStyle='#ffffff55';c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(x,y,52,0,7);c.fill();c.stroke();}}
function hud(){const M=L.M;c.save();c.translate(540,150);c.fillStyle='#08110ee8';rr(-250,-46,500,92,20);c.fill();c.font=F(58);c.textBaseline='middle';c.textAlign='center';c.fillStyle=INK;c.fillText('STO',-122,4);c.fillText('HUL',122,4);if(V.imgs.a){c.drawImage(V.imgs.a,-234,-34,59,68);c.drawImage(V.imgs.b,175,-34,59,68);}c.fillStyle=G;const k=V.party>=0?Math.max(0,1-(V.T-V.party)/14):0;c.font=F(70+k*40);c.fillText(V.sc||M.g[0]+'–'+M.g[1],0,4);
  c.fillStyle=G;rr(-52,40,104,48,10);c.fill();c.fillStyle='#14180c';c.font=F(40);c.fillText(M.min+"'",0,66);c.restore();}
V.goal=()=>{V.sc=null;V.party=V.T;V.flash=1;V.shake=26;if(typeof L!=='undefined'&&L)V.net={x:sx(L.ball.y),t:V.T};for(let i=0;i<170;i++)V.conf.push({x:540+(rnd()-.5)*700,y:sy(1)+40,vx:(rnd()-.5)*38,vy:-rnd()*32-6,r:rnd()*6,w:12+rnd()*18,c:[G,'#fff','#e8762c','#7ed392','#ffd34d'][rnd()*5|0],s:(rnd()-.5)*.5});};
function goalTxt(){if(V.party<0||!V.big)return;const a=V.T-V.party;if(a>34)return;const q=a<7?2.6-1.6*eo(a/7):1+.0015*a,o=a>27?1-(a-27)/7:1;c.save();c.globalAlpha=o;c.translate(540,1030);c.rotate(-.07);c.scale(q,q);c.font=F(400);c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';for(let i=2;i;i--){c.strokeStyle=G;c.globalAlpha=o*.3*(3-i);c.lineWidth=6;c.strokeText('GOAL!',0,i*58*eo((a-5)/8));c.strokeText('GOAL!',0,-i*58*eo((a-5)/8));}c.globalAlpha=o;c.strokeStyle='#08110e';c.lineWidth=54;c.strokeText('GOAL!',0,0);c.fillStyle=G;c.fillText('GOAL!',0,0);c.restore();}
// karty wyboru (nazwy i szanse z gry)
function cards(){const K=V.cards;if(!K)return;K.list.forEach((o,i)=>{const a=V.T-K.t0-i*5;if(a<0)return;let x=90+(1-back(a/10))*1000,y=1100+i*184,sc=1,al=1;if(K.sel!=null){const d=V.T-K.ts;if(i!==K.sel){x-=eo(d/10)*1300;al=1-d/10;}else{sc=1+.07*back(d/8);al=d>22?1-(d-22)/8:1;y+=(1284-y)*eo((d-4)/10);}}if(al<=0)return;
  c.save();c.globalAlpha=al;c.translate(x+430,y+84);c.scale(sc,sc);c.translate(-430,-84);const on=i===K.sel;c.fillStyle='#0008';rr(8,12,860,168,26);c.fill();c.fillStyle=on?G:'#15261f';rr(0,0,860,168,26);c.fill();c.strokeStyle=on?'#fff':'#4d6a61';c.lineWidth=5;c.stroke();const fg=on?'#14180c':INK;c.fillStyle=on?'#14180c':G;rr(24,34,100,100,20);c.fill();c.fillStyle=on?G:'#14180c';c.font=F(86);c.textAlign='center';c.textBaseline='middle';c.fillText(i+1,72,88);
  c.fillStyle=fg;c.textAlign='left';let z=74;c.font=F(z);while(c.measureText(o[0]).width>500)c.font=F(--z);c.fillText(o[0],152,88);const p=o[1]/100,col=on?'#14180c':p>=.4?'#8ff0a4':p>=.18?'#f7bd4a':'#ff8d7d';c.lineWidth=13;c.strokeStyle=on?'#14180c33':'#2c443b';c.beginPath();c.arc(766,84,58,0,7);c.stroke();c.strokeStyle=col;c.beginPath();c.arc(766,84,58,-1.57,-1.57+6.283*p*eo((a-6)/14));c.stroke();c.fillStyle=fg;c.textAlign='center';c.font=F(52);c.fillText(Math.round(o[1]*eo((a-6)/14))+'%',764,88);c.restore();});
  if(K.cd!=null&&K.sel==null){const a=V.T-K.cdT;c.save();c.translate(880,860);const q=1+.9*(1-eo(a/8));c.scale(q,q);c.font=F(300);c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle='#08110e';c.lineWidth=44;c.strokeText(K.cd,0,0);c.fillStyle=K.cd==1?'#ff8d7d':G;c.fillText(K.cd,0,0);c.restore();}}
// kariera
function career(){const K=V.car,a=V.T-K.t0,q=K.list[K.i],[ca,cb]=q.col;c.fillStyle=ca;c.fillRect(-60,-60,W+120,H+120);c.fillStyle=cb;c.globalAlpha=.16;for(let i=-3;i<9;i++){c.beginPath();const o=i*300+(V.T*5)%300;c.moveTo(o,H+60);c.lineTo(o+150,H+60);c.lineTo(o+850,-60);c.lineTo(o+700,-60);c.fill();}c.globalAlpha=1;
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#08110ef2');g.addColorStop(.3,'#08110e55');g.addColorStop(.55,'#08110e66');g.addColorStop(.8,'#08110ef5');c.fillStyle=g;c.fillRect(-60,-60,W+120,H+120);
  const pop=back(a/8),R0=290;c.save();c.translate(540,770);c.scale(.86+.14*pop,.86+.14*pop);c.fillStyle=G;c.beginPath();c.arc(0,0,R0+16,0,7);c.fill();if(q.av.complete)c.drawImage(q.av,-R0,-R0,R0*2,R0*2);c.restore();
  c.save();c.translate(275,1010);c.scale(pop,pop);c.rotate((1-pop)*.5);c.drawImage(q.cr,-92,-106,184,212);c.restore();
  const pv=K.i?K.list[K.i-1].ov:q.ov0,ov=Math.round(pv+(q.ov-pv)*eo(a/9));c.save();c.translate(800,1010);c.scale(1.25-.25*eo(a/8),1.25-.25*eo(a/8));c.fillStyle='#08110e';rr(-125,-115,250,230,34);c.fill();c.strokeStyle=G;c.lineWidth=8;c.stroke();c.fillStyle=G;c.textAlign='center';c.textBaseline='middle';c.font=F(180);c.fillText(ov,-4,-8);c.font=F(40);c.fillStyle=INK;c.fillText('RATING',0,82);c.restore();
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.font=F(84);let z=84;while(c.measureText(q.club).width>860)c.font=F(--z);c.fillText(q.club,540,1190);c.fillStyle='#c8d6cf';c.font=F(56);c.fillText(`${q.g} goals this season`,540,1262);
  const n=Math.round((K.i?K.list[K.i-1].tr:0)+(q.tr-(K.i?K.list[K.i-1].tr:0))*eo(a/9)),per=12,sz=62;for(let i=0;i<n;i++){const x=540+((i%per)-(Math.min(n-(i/per|0)*per,per)-1)/2)*72,y=1362+(i/per|0)*76;c.save();c.translate(x,y);c.scale(sz/24,sz/24);c.translate(-12,-12);const p=new Path2D('M7 4h10v6a5 5 0 0 1-10 0zM10.500 14h3v4h-3zM7.500 18h9v3h-9z');c.fillStyle='#ffd34d';c.fill(p);c.strokeStyle='#ffd34d';c.lineWidth=1.6;c.stroke(new Path2D('M7 6H3.500q0 5 4.500 5M17 6h3.500q0 5-4.500 5'));c.restore();}}
function endc(){const a=V.T-V.end;c.fillStyle=G;c.fillRect(-60,-60,W+120,H+120);c.fillStyle='#c5e13f';for(let i=-3;i<9;i++){c.beginPath();const o=i*300+(V.T*3)%300;c.moveTo(o,H+60);c.lineTo(o+150,H+60);c.lineTo(o+850,-60);c.lineTo(o+700,-60);c.fill();}
  const put=(y,d,f)=>{const q=back((a-d)/9);if(a<d)return;c.save();c.translate(540,y);c.scale(.5+.5*q,.5+.5*q);f();c.restore();};c.textAlign='center';c.textBaseline='middle';
  put(600,0,()=>{c.rotate(-.05);c.fillStyle='#14180c';rr(-150,-150,300,300,74);c.fill();c.fillStyle=G;c.translate(-150,-150);c.scale(300/34,300/34);c.fill(new Path2D('M8 27V7h18v5.4H14v3.400h8.500v5H14V27z'));c.beginPath();c.arc(24,24.500,3,0,7);c.fill();});
  put(890,3,()=>{c.fillStyle='#14180c';c.font=F(104);c.fillText('FOOTBALL CAREER',0,0);});put(1040,5,()=>{c.fillStyle='#14180c';c.font=F(190);c.fillText('BOOTS & GLORY',0,0,900);});
  put(1260,10,()=>{const k=1+.03*Math.sin(V.T*.45);c.scale(k,k);c.fillStyle='#14180c';rr(-350,-76,700,152,34);c.fill();c.fillStyle=G;c.font=F(96);c.fillText('COMING SOON',0,4);});put(1400,13,()=>{c.fillStyle='#14180c';c.font=F(62);c.fillText('to iPhone & Android',0,0);});}
V.draw=()=>{c.setTransform(1,0,0,1,0,0);c.save();if(V.shake>.5){c.translate((rnd()-.5)*V.shake*2,(rnd()-.5)*V.shake*2);V.shake*=.86;}
  if(V.end!=null)endc();else if(V.car)career();else{pitch();men();}
  for(const q of V.conf){q.x+=q.vx;q.y+=q.vy;q.vy+=1.05;q.vx*=.97;q.vy=Math.min(q.vy,15);q.r+=q.s;c.save();c.translate(q.x,q.y);c.rotate(q.r);c.scale(1,Math.cos(q.r*2));c.fillStyle=q.c;c.fillRect(-q.w/2,-q.w*.3,q.w,q.w*.6);c.restore();}V.conf=V.conf.filter(q=>q.y<H+40);
  if(V.end==null){const vg=c.createRadialGradient(540,1000,700,540,1000,1250);vg.addColorStop(0,'#0000');vg.addColorStop(1,'#000a');c.fillStyle=vg;c.fillRect(-60,-60,W+120,H+120);if(!V.car){cards();hud();goalTxt();}V.txt.forEach(drawTxt);}
  c.restore();if(V.flash>.02){c.fillStyle=`rgba(255,255,255,${V.flash*.85})`;c.fillRect(0,0,W,H);V.flash*=.72;}V.T++;return cv.toDataURL('image/jpeg',.93);};
V.img=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;const m=s.match(/viewBox="0 0 (\d+) (\d+)"/);i.src='data:image/svg+xml,'+encodeURIComponent(s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="'+m[1]*6+'" height="'+m[2]*6+'"'));});
return V;})();
