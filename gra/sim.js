const fs=require('fs');eval(fs.readFileSync('data.js','utf8').replace(/^const /gm,'var ')+fs.readFileSync('engine.js','utf8').replace(/^const /gm,'var ').replace(/^let S/m,'var S')+`
for(const pos of [process.argv[2]])for(const nat of ['pl','en']){newCareer({name:'A',nat,pos,bg:'akad',sty:'lis',look:{},club:starters(nat)[1]});let o=[];
for(let y=0;y<20;y++){let g=0;while(S.phase!=='lato'){if(++g>800)throw 'loop '+S.phase+S.w;if(S.phase==='podsum'){let s=S.sum;o.push(S.p.age+':'+s.ov1.toFixed(0)+' str'+S.str[S.club].toFixed(0)+' '+s.m+'m '+s.g+'g '+s.a+'a '+s.avg.toFixed(2)+' p'+s.pl+' '+s.tr.length+'t f'+S.fame.toFixed(0)+' '+money(S.cash)+' rel'+Math.round(rel()));afterSummary();continue}
if(S.phase==='zima')S.phase='sezon';let m=matchAt(S.w,S.d);if(m&&!m.tbd&&!S.played)finish(autoPlay(mkMatch(m)));if(!specWait()&&S.en>=20&&!S.inj)specDone(lagging(),+(process.argv[3]||6));if(clubFree()&&R()<.12)clubDo(ri(0,CLUB.length-1));const e=endDay();if(e!=null)applyFx(pick(EV[e][2])[1]);}
const c=S.offers.filter(x=>x.role>0).sort((a,b)=>S.str[b.i]-S.str[a.i])[0]||S.renew||S.offers[0];if(c&&(S.con.y<=0||S.str[c.i]>S.str[S.club]))sign(c);S.y++;startSeason();
if(JSON.stringify(S).includes('null,null,null,null,null,null,null,null'))throw 1;}
console.log(pos,nat,legacy(),'size',JSON.stringify(S).length,'nat',S.natS.m,S.natS.g);console.log(o.join('\\n'));}`);
