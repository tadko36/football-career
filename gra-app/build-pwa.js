// Wersja na iPhone'a instalowana z Safari: te same pliki co w aplikacji + manifest, ikony i praca offline.
process.env.PWA='1';require('./build-www.js');const fs=require('fs'),p=require('path'),W=p.join(__dirname,'www'),O=p.join(__dirname,'pwa');
(async()=>{fs.rmSync(O,{recursive:true,force:true});fs.cpSync(W,O,{recursive:true});for(const f of ['capacitor.js','native.js'])fs.rmSync(`${O}/${f}`);
let h=fs.readFileSync(O+'/index.html','utf8').replace('<script src="capacitor.js"></script>\n','').replace('<script src="native.js"></script>','<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");document.addEventListener("visibilitychange",()=>{if(!document.hidden)return;if(V==="mecz"&&L?.ph==="run"&&!L.pause)A.mpause();else if(S&&V!=="mecz")save();});</script>');
h=h.replace('</head>','<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-180.png">\n<link rel="icon" href="icon-192.png">\n<meta name="theme-color" content="#0c1714">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Boots &amp; Glory">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n</head>');fs.writeFileSync(O+'/index.html',h);
fs.appendFileSync(O+'/style.css','button{touch-action:manipulation}\n');
fs.writeFileSync(O+'/manifest.webmanifest',JSON.stringify({name:'Football Career: Boots & Glory',short_name:'Boots & Glory',lang:'en',start_url:'./',scope:'./',display:'standalone',orientation:'portrait',background_color:'#0c1714',theme_color:'#0c1714',icons:[192,512].map(s=>({src:`icon-${s}.png`,sizes:`${s}x${s}`,type:'image/png',purpose:'any'}))}));
for(const z of [180,192,512])fs.copyFileSync(`${__dirname}/icons-pwa/icon-${z}.png`,`${O}/icon-${z}.png`);
const files=fs.readdirSync(O,{recursive:true}).filter(f=>fs.statSync(`${O}/${f}`).isFile());const v=require('crypto').createHash('sha1').update(files.map(f=>fs.readFileSync(`${O}/${f}`).toString('base64')).join()).digest('hex').slice(0,10);
fs.writeFileSync(O+'/sw.js',`// kopia gry w telefonie; nowa wersja pobiera się w tle i działa od następnego uruchomienia
const V='football-career-${v}',F=${JSON.stringify(['./',...files])};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('football-career-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
`);console.log('pwa gotowe',files.length,v);})();
