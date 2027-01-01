// Warstwa aplikacji na telefon: przycisk Wstecz, pauza w tle, trwały zapis, wibracje.
(()=>{const C=window.Capacitor;if(!C?.isNativePlatform?.())return;
const App=C.registerPlugin('App'),Pref=C.registerPlugin('Preferences'),Hap=C.registerPlugin('Haptics');
let started=false;const web=save;save=()=>{web();if(S)Pref.set({key:KEY,value:JSON.stringify(S)}).catch(()=>{});};
const boom0=snd;snd=t=>{boom0(t);if(t==='gol')Hap.impact({style:'HEAVY'}).catch(()=>{});};
// system może wyczyścić dane przeglądarki aplikacji, wtedy wracamy do kopii
Pref.get({key:KEY}).then(({value})=>{started=true;if(!value)return;const k=JSON.parse(value);if((k.ts||0)>(S?.ts||0)&&!touched){S=mig(toEn(k));V=S.ret?'koniec':'home';N=null;localStorage.setItem(KEY,value);render();}}).catch(()=>{});
App.addListener('backButton',()=>{const o=$('#ov');if(!o.hidden){if(!o.dataset.lock)close();return;}
  if(V==='mecz'){if(L?.ph==='run'){A.mpause();}return;}
  if(V==='nowa'&&(N.step||S))return A.nback();if(['kariera','kasa','klub','news'].includes(V))return A.go('home');App.minimizeApp();});
App.addListener('appStateChange',({isActive})=>{if(isActive)return;if(V==='mecz'&&L?.ph==='run'&&!L.pause)A.mpause();if(V!=='mecz')save();});})();
