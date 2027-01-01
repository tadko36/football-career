# Własny podkład i efekty, zsyntezowane od zera (bez cudzych nagrań).
import numpy as np,json,sys,wave
SR=44100;K=sys.argv[1];J=json.load(open(K+'.json'));D=J['dur'];N=int(D*SR);rng=np.random.default_rng(3)
BEAT=14/30
tt=lambda d:np.arange(int(d*SR))/SR
def band(n,lo,hi):
    f=np.fft.rfftfreq(n,1/SR);X=np.fft.rfft(rng.standard_normal(n));X*=1/(1+(lo/np.maximum(f,1))**6)*1/(1+(f/hi)**6);y=np.fft.irfft(X,n);return y/np.abs(y).max()
def filt(x,lo,hi):
    n=len(x);f=np.fft.rfftfreq(n,1/SR);return np.fft.irfft(np.fft.rfft(x)/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4),n)
mus=np.zeros(N+SR*6);fx=np.zeros(N+SR*6)
def put(b,x,t,g=1):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:len(b)-i];b[i:i+len(x)]+=x*g
def kick():
    t=tt(.34);return np.tanh(2.6*np.sin(2*np.pi*(48*t+ (170/38)*(1-np.exp(-38*t))))*np.exp(-t*8))
def clap():
    t=tt(.22);n=band(len(t),900,7000);e=np.exp(-t*24)+.8*np.exp(-((t-.012)%1)*60)*(t<.05);return n*e*1.5
def hat(o=0):
    t=tt(.16 if o else .05);return band(len(t),7500,16000)*np.exp(-t*(20 if o else 75))
def saw(f,d):
    t=tt(d);return sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,18))
def bass(f,d):
    t=tt(d);x=np.tanh(1.8*(np.sin(2*np.pi*f*t)+.35*saw(f*2,d)));return filt(x,30,900)*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def bell(f,d=.3):  # cowbell w stylu phonk
    t=tt(d);x=np.sign(np.sin(2*np.pi*f*t))+np.sign(np.sin(2*np.pi*f*1.482*t));return filt(x,400,4200)*(np.exp(-t*13)+.25*np.exp(-t*5))*.5
KI,CL,HA,HO=kick(),clap(),hat(),hat(1)
m2f=lambda m:440*2**((m-69)/12)
ROOT=[41,41,44,39]   # F F As Es
MEL=[65,0,65,68, 0,65,72,0, 70,0,68,70, 0,68,63,0]
ev=J['ev'];T=lambda k:[t for t,q in ev if q==k]
goals=T('goal');drop=goals[0];end=(T('end') or [D])[0];dips=[(a,g) for g in goals for a in [max([t for t in T('riser') if t<g] or [g-1])]]
inside=lambda t:any(a-.02<=t<g-.01 for a,g in dips)
nb=int(D/BEAT)+2
for q in range(-int(drop/BEAT*4)-4,nb*4):   # siatka szesnastek, takt liczony od pierwszego gola
    t=drop+q*BEAT/4
    if t<-.01 or t>D or inside(t):continue
    b=q%16;bar=q//16;on=q>=0;r=ROOT[bar%4]
    if on:
        if b%4==0:put(mus,KI,t,.95)
        if b in(4,12):put(mus,CL,t,.55)
        if b%2==0:put(mus,HA,t,.16)
        if b%4==2:put(mus,HO,t,.2)
        if b%4 in(2,3):put(mus,bass(m2f(r),BEAT/4*.95),t,.5)
        n=MEL[b]
        if n:put(mus,bell(m2f(n+(0 if bar%2==0 else (3 if b>8 else 0)))),t,.34)
    else:
        if b in(0,10):put(mus,KI,t,.6)
        if b==0:put(mus,bass(m2f(r),BEAT*1.6),t,.36)
        if b in(4,12):put(mus,CL,t,.2)
        if b%2==0:put(mus,HA,t,.1+.05*(b%4==2))
        n=MEL[b]
        if n and b<8:put(mus,filt(bell(m2f(n-12)),200,1500),t,.3)
# trybuny: tło + pojedyncze głosy
def voices(d,n,f0,f1,form):
    t=tt(d);o=np.zeros(len(t))
    for _ in range(n):
        f=rng.uniform(130,330);g=np.linspace(f*f0,f*f1,len(t))*(1+.012*np.sin(2*np.pi*rng.uniform(4,7)*t+rng.uniform(0,6)));ph=2*np.pi*np.cumsum(g)/SR
        v=sum(np.sin(k*ph+rng.uniform(0,6))*sum(np.exp(-((k*f-F)/w)**2)*a for F,w,a in form)/k**.3 for k in range(1,12))
        a=rng.uniform(0,.25);o+=v*np.clip((t-a)*9,0,1)*rng.uniform(.5,1)
    return o/np.abs(o).max()
bed=band(N+SR*6,250,2200);lv=np.interp(np.arange(N+SR*6)/SR,*zip(*sorted([(0,.05),(D+6,.03)]+[x for a,g in dips for x in((a,.07),(g-.05,.2),(g+.05,.34),(g+1.6,.2),(g+3,.07))])))
if K[0]=='3':lv*=.6
fx+=bed*lv*(1+.25*band(N+SR*6,.5,3))
AH=[(750,220,1),(1150,260,.8),(2600,500,.25)];OH=[(480,160,1),(850,200,.6)]
for a,g in dips:
    d=max(.4,g-a);put(fx,voices(d+.1,40,.92,1.12,OH)*np.linspace(.1,1,int((d+.1)*SR))**1.5,a,.24)
    t=tt(d);n=band(len(t),500,9000)*(t/d)**2.5;put(fx,n,a,.3);s=np.sin(2*np.pi*np.cumsum(200*2**(3*t/d))/SR)*(t/d)**2;put(fx,s,a,.1)
    t=tt(3);put(fx,(voices(3,70,1.05,.96,AH)*.6+band(len(t),400,4500)*.4)*np.minimum(1,t*16)*np.exp(-t*.95),g,.62)
    t=tt(1.3);put(fx,np.tanh(2*np.sin(2*np.pi*(36*t+20*(1-np.exp(-5*t)))))*np.exp(-t*3.2),g,.7)          # uderzenie
    t=tt(.3);put(fx,band(len(t),2500,9000)*np.exp(-t*16),g-.02,.35)                                         # siatka
def whistle():
    o=[]
    for d in(.16,.42):
        t=tt(d);o+=[(np.sin(2*np.pi*2750*t+1.6*np.sin(2*np.pi*38*t))+.6*np.sin(2*np.pi*3120*t+1.6*np.sin(2*np.pi*38*t))+.15*band(len(t),2500,5000))*np.minimum(1,t*90)*np.minimum(1,(d-t)*60),np.zeros(int(.05*SR))]
    return np.concatenate(o)*.5
for t0,k in ev:
    if k=='whistle':put(fx,whistle(),t0,.3)
    if k=='kick':
        t=tt(.25);put(fx,np.sin(2*np.pi*(75*t+4*(1-np.exp(-50*t))))*np.exp(-t*17),t0,1);put(fx,band(int(.03*SR),1200,6000)*np.exp(-tt(.03)*130),t0,.7)
    if k=='tick':
        t=tt(.35);put(fx,(np.sin(2*np.pi*880*t)+.4*np.sin(2*np.pi*1760*t))*np.exp(-t*14),t0,.45);put(fx,KI,t0,.5)
    if k=='pop':
        t=tt(.12);put(fx,np.sin(2*np.pi*(420*t+1800*t*t))*np.exp(-t*26),t0,.5)
    if k=='whoosh':
        t=tt(.36);put(fx,band(len(t),500,5000)*np.sin(np.pi*t/.36)**2,t0-.08,.35)
    if k=='draw':
        t=tt(.85);put(fx,band(len(t),2500,8000)*(.5+.5*np.sin(2*np.pi*17*t))*np.sin(np.pi*t/.85),t0,.13);put(fx,np.sin(2*np.pi*np.cumsum(330*2**(1.3*t/.85))/SR)*np.sin(np.pi*t/.85)*.5,t0,.16)
    if k in('boom','end'):
        t=tt(1);put(fx,np.sin(2*np.pi*(40*t+9*(1-np.exp(-9*t))))*np.exp(-t*4),t0,.8);put(fx,band(len(t),200,6000)*np.exp(-t*9),t0,.3)
    if k=='stamp':
        put(fx,KI,t0,.8);put(fx,CL,t0,.35)
    if k=='coin':
        for i,f in enumerate((1319,1976)):
            t=tt(.3);put(fx,np.sin(2*np.pi*f*t)*np.exp(-t*11),t0+i*.06,.17)
# muzyka przycicha pod reakcją trybun
duck=np.ones(len(mus))
for g in goals:
    i=int(g*SR);d=int(1.1*SR);duck[i:i+d]*=np.linspace(.62,1,d)[:len(duck)-i]
if end<D:i=int(end*SR);duck[i:i+200]*=.9
x=(mus*duck*.62+fx*.72)[:N]
ff=np.fft.rfftfreq(N,1/SR);db=np.interp(np.log10(np.maximum(ff,20)),np.log10([20,45,110,250,700,2500,7000,16000]),[-14,-9,-7,-1,3,6,6,4]);x=np.fft.irfft(np.fft.rfft(x)*10**(db/20),N);x=np.tanh(x*1.25);f=int(.35*SR);x[-f:]*=np.linspace(1,0,f)
d=int(.011*SR);w=filt(x,180,15000)*.14;L=x+np.roll(w,d);R=x-np.roll(w,d);S=np.stack([L,R],1);S/=np.abs(S).max()*1.05
w=wave.open(K+'.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((S*32767).astype('<i2').tobytes());print(K,'audio',round(D,2),'s; gole',goals)
