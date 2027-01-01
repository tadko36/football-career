// Składa katalog www z plików gry (../gra) i dokłada to, czego potrzebuje aplikacja offline.
const fs=require('fs'),p=require('path'),G=p.join(__dirname,'../gra'),W=p.join(__dirname,'www'),F=p.join(W,'fonts');
fs.rmSync(W,{recursive:true,force:true});fs.mkdirSync(F,{recursive:true});
const need=(s,a,b)=>{if(!s.includes(a))throw Error('brak fragmentu: '+a);return s.replace(a,b);};
for(const f of ['data','engine','season','art','motion','duel','play','match','club','ads','casino','ui'])fs.copyFileSync(`${G}/${f}.js`,`${W}/${f}.js`);
let ui=fs.readFileSync(W+'/ui.js','utf8');ui=need(ui,'<claude-share></claude-share>','');ui=need(ui,"'Your career is saved in this browser.'","'Your career is saved on this phone.'");fs.writeFileSync(W+'/ui.js',ui);
let css='';for(const [fam,pk,list] of [['Archivo','archivo',['400-normal','500-normal','600-normal','700-normal']],['Barlow Condensed','barlow-condensed',['800-normal','700-italic','800-italic']]])for(const v of list)for(const [sub,r] of [['latin-ext','U+0100-02BA,U+1E00-1E9F,U+20A0-20C0'],['latin','U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+2122,U+2212']]){const n=`${pk}-${sub}-${v}.woff2`,[w,st]=v.split('-');fs.copyFileSync(`${__dirname}/node_modules/@fontsource/${pk}/files/${n}`,`${F}/${n}`);css+=`@font-face{font-family:'${fam}';font-weight:${w};font-style:${st};src:url(fonts/${n}) format('woff2');unicode-range:${r}}\n`;}
const top='var(--safe-area-inset-top,env(safe-area-inset-top,0px))',bot='max(0px,var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)) - 20px)'; // kreska iPhone'a zajmuje ok. 13 z 34 px, cały zapas robi pustą szparę
css+=fs.readFileSync(G+'/style.css','utf8').replace(/env\(safe-area-inset-bottom,0(px)?\)/g,bot);
css+=`\n/* aplikacja */\nhtml,body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}input{-webkit-user-select:text;user-select:text}\n#app{padding-top:${top};box-sizing:border-box}.foot:last-child{padding-bottom:calc(10px + ${bot})}#scr:last-child{padding-bottom:calc(16px + ${bot})}\n`;
fs.writeFileSync(W+'/style.css',css);
let h=fs.readFileSync(G+'/index.html','utf8').replace(/<meta name="claude:search"[^>]*>\n/,'').replace(/<link rel="stylesheet" href="https:[^>]*>\n/,'');
h=need(h,'initial-scale=1"','initial-scale=1,maximum-scale=1,viewport-fit=cover"');h=need(h,'<script src="data.js">','<script src="capacitor.js"></script>\n<script src="data.js">');h=need(h,'<script src="ui.js"></script>','<script src="ui.js"></script>\n<script src="native.js"></script>');
// strona do Safari pokazuje reklamy testowe (PWA=1), aplikacje do sklepów czekają na AdMob
if(!process.env.PWA)h=need(h,"ADMODE='test'","ADMODE=''");
if(/https?:\/\//.test(h))throw Error('zewnętrzny adres w index.html');fs.writeFileSync(W+'/index.html',h);
fs.copyFileSync(__dirname+'/native.js',W+'/native.js');fs.copyFileSync(__dirname+'/node_modules/@capacitor/core/dist/capacitor.js',W+'/capacitor.js');console.log('www gotowe');
