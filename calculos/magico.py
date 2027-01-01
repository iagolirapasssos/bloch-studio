# Modelo contínuo de Bistritzer e MacDonald para o grafeno bicamada torcido: bandas planas por ângulo.
import numpy as np, json, sys
from multiprocessing import Pool
HV=2.1354*2.46      # eV·Å: t=2.7 -> hv = sqrt3/2 a t ; aqui 5.253 (Koshino 2018)
KD=4*np.pi/(3*2.46)
def bands(th,w0,w1,npts=16,Nsh=5,keep=6):
    t=np.radians(th);kt=2*KD*np.sin(t/2)
    qb=kt*np.array([0,-1.]);qtr=kt*np.array([np.sqrt(3)/2,.5]);qtl=kt*np.array([-np.sqrt(3)/2,.5])
    b1=qtr-qb;b2=qtl-qb
    G=[(i,j) for i in range(-Nsh,Nsh+1) for j in range(-Nsh,Nsh+1) if abs(i-j)<=Nsh+1 and np.linalg.norm(i*b1+j*b2)<=Nsh*np.linalg.norm(b1)*1.001]
    ix={g:n for n,g in enumerate(G)};n=len(G);H0=np.zeros((4*n,4*n),complex);ph=np.exp(2j*np.pi/3)
    T=[np.array([[w0,w1],[w1,w0]]),np.array([[w0,w1*ph.conj()],[w1*ph,w0]]),np.array([[w0,w1*ph],[w1*ph.conj(),w0]])]
    # camada 1 em K1 com vetores G; camada 2 em K2: acopla k -> k+q_j, q_j = qb + {0,b1,b2}
    for (i,j),a in ix.items():
        for g,M in zip([(0,0),(1,0),(0,1)],T):
            b=ix.get((i+g[0],j+g[1]))
            if b is not None:
                H0[2*a:2*a+2,2*n+2*b:2*n+2*b+2]=M;H0[2*n+2*b:2*n+2*b+2,2*a:2*a+2]=M.conj().T
    Gv=np.array([i*b1+j*b2 for i,j in G])
    def ev(k):
        H=H0.copy()
        for l,(s,off) in enumerate([(-1,np.zeros(2)),(1,qb)]):
            q=k+Gv+off;c,sn=np.cos(s*t/2),np.sin(s*t/2);z=HV*((q[:,0]+1j*q[:,1])*np.exp(1j*s*t/2*0+0j)) # sem rotação dos espinores (aprox. padrão)
            for a in range(n):
                p=2*n*l+2*a;H[p,p+1]=z[a].conjugate();H[p+1,p]=z[a]
        w=np.linalg.eigvalsh(H);m=2*n;return w[m-keep//2:m+keep//2]
    # caminho K - Gama - M - K' na mini zona, com K em k=0 (camada 1) e K' em k=-qb (camada 2)
    K=np.zeros(2);Kp=-qb;Gm=np.array([kt*np.sqrt(3)/2,kt/2]);M=(K+Kp)/2
    P=[K,Gm,M,Kp];x=[];E=[];tick=[0];s=0
    for a,b in zip(P,P[1:]):
        L=np.linalg.norm(b-a)/kt;m=max(4,int(round(npts*L)))
        for i in range(m+(b is P[-1])):
            f=i/m;x.append(round(s+f*L,4));E.append(ev(a+(b-a)*f)*1000)
        s+=L;tick.append(round(s,4))
    return x,tick,np.array(E)
def job(a):
    th,w0,w1=a;x,t,E=bands(th,w0,w1);c=E[:,2:4];return th,x,t,E,float(c.max()-c.min()),float(E[:,4].min()-c.max()),None
if __name__=='__main__':
    # teste: limite sem acoplamento e velocidade renormalizada
    for th in (1.05,1.08,1.2,2,3): 
        r=job((th,.110,.110));r2=job((th,.0797,.0975));print(th,'BM w=110:',round(r[4],2),'relax:',round(r2[4],2),round(r2[5],1),flush=True)
