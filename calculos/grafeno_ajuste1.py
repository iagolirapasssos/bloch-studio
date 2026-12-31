import json,numpy as np
from scipy.optimize import least_squares
K,E=json.load(open('gr.json'));K=np.array(K);E=np.array(E);EF=E[64,3:5].mean();e=E-EF
def fc(k):
    kx,ky=2*np.pi*k[0],2*np.pi*k[1];return 1+np.exp(1j*kx)+np.exp(1j*(kx/2+ky*3**.5/2))
g=abs(np.array([fc(k) for k in K]))
x=np.r_[0,np.cumsum(np.linalg.norm(np.diff(K[:,:2],axis=0),axis=1))]
# valencia: polinomio em g ajustado de novo a cada passo
p=np.array([-2.55,0,0]);G=np.c_[g,g**2,g**3]
sel=g<1.2;V=np.array([e[i][np.argmin(abs(e[i]-G[i]@p))] for i in range(len(K))])
for lim in (1.2,1.7,2.1,2.4,2.7,3.01):
    s=g<lim;p=np.linalg.lstsq(G[s],V[s],rcond=None)[0];V=np.array([e[i][np.argmin(abs(e[i]-G[i]@p))] for i in range(len(K))])
print(p,abs(V-G@p).max());print([(round(a,2),round(b,2)) for a,b in zip(g[::5],V[::5])])
C=np.array([e[i][4] for i in range(len(K))]);C[64]=0;V[64]=0
ok=C<4.5;print(ok.sum(), C[40],V[40],V[0])
json.dump({'x':x.round(4).tolist(),'g':g.round(4).tolist(),'v':V.round(3).tolist(),'c':[round(float(c),3) if o else None for c,o in zip(C,ok)],'all':e[:,:8].round(2).tolist()},open('pi.json','w'))
def rms(d,m): return (np.mean(d[m]**2))**.5
def run(cols,m,w=None):
    # E± = (e0 ± t g - ... )  : nn com sobreposicao ; e2 = segundo vizinho t2*(g²-3)
    def model(q):
        t,s,t2=[q[cols.index(c)] if c in cols else 0 for c in ('t','s','t2')]
        ee=t2*(g**2-3)+3*t2;return (ee-t*g)/(1+s*g),(ee+t*g)/(1-s*g)
    def r(q):
        a,b=model(q);return np.r_[(a-V)[m],(b-C)[m&ok]]
    z=least_squares(r,[2.7 if c=='t' else 0.0 for c in cols]);a,b=model(z.x);R=r(z.x)
    return z.x,(np.mean(R**2))**.5
allm=np.ones(len(K),bool);near=(g<.6)
for c in (['t'],['t','s'],['t','t2'],['t','s','t2']):
    for n,m in(('zona',allm),('cone',near)): print(c,n,run(c,m))
i=np.argsort(abs(x-x[64]));j=[65,63];print('slope',[(V[64]-V[q])/(g[q]) for q in (63,65,62,66)],[C[q]/g[q] for q in (63,65)])
