import numpy as np,json
kB=8.617333e-5;h=4.135667696e-3 # eV/THz
c=1/33.35641
A=[10.1076,10.2076,10.3076];b=.529177210903
g=[];f0=None
for a in A:
    d=np.loadtxt(f'w/qha_{a}/si.dos');f=d[:,0]*c;w=d[:,1].copy();w[f<.05]=0;w=np.clip(w,0,None);w*=6/w.sum();g.append((f,w))
def U(x): return x/np.expm1(np.clip(x,1e-9,600))
def Fv(i,T):
    f,w=g[i];m=w>0;f=f[m];w=w[m];e=h*f;z=(w*e/2).sum()
    return z+(kB*T*(w*np.log(-np.expm1(-e/(kB*T)))).sum() if T>0 else 0)
def Cv(i,T):
    f,w=g[i];m=w>0;x=h*f[m]/(kB*T);x=np.clip(x,1e-9,500);return (w[m]*x*x*np.exp(x)/np.expm1(x)**2).sum()
V=np.array([(a*b)**3/4 for a in A])
B0=94.2/160.21766;Bp=4.19;V0=5.4017**3/4
def E(v): x=(V0/v)**(1/3);return 9*V0*B0/16*((x*x-1)**3*Bp+(x*x-1)**2*(6-4*x*x))
def Veq(T):
    F=[Fv(i,T) for i in range(3)];p=np.polyfit(V-V[1],F,2)
    v=V[1]
    for _ in range(50):
        G=lambda v:(E(v+1e-4)-E(v-1e-4))/2e-4+2*p[0]*(v-V[1])+p[1]
        dv=-G(v)/((G(v+1e-3)-G(v-1e-3))/2e-3);v+=dv
        if abs(dv)<1e-12:break
    return v
Ts=[5,10,15,20,25,30,40,50,60,70,80,90,100,110,120,130,140,160,180,200,250,293.15,300,400,500,600,700,800,900,1000]
out=[]
for T in Ts:
    dT=max(.5,T*.01);al=(Veq(T+dT)-Veq(T-dT))/(2*dT)/Veq(T)/3*1e6;out.append([T,round(al,4),round(Cv(1,T)*8.314462618/2,4)]);print(*out[-1])
a0=(4*V0)**(1/3);print('a LDA',a0,'com ponto zero',(4*Veq(0))**(1/3),'300K',(4*Veq(300))**(1/3),'ZPE meV/atomo',Fv(1,0)*500)
f,w=g[1]
json.dump({'al':out,'dos':[[round(float(x),3),round(float(y/(f[1]-f[0])/6),5)] for x,y in zip(f,w)]},open('qha.json','w'))
