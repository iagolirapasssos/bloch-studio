from run import *
import numpy as np
# dispersão e densidade de modos a partir das constantes de força; matdyn aceita q em 2pi/a (cartesianas)
P=[('L',(.5,.5,.5)),('G',(0,0,0)),('X',(1,0,0)),('K',(.75,.75,0)),('G',(0,0,0))]
def md(a,name,inp):
    d=f'{D}/w/qha_{a}';open(f'{d}/{name}.in','w').write(inp);env=dict(os.environ,OMP_NUM_THREADS='1',LD_PRELOAD=D+'/shim.so',OMPI_ALLOW_RUN_AS_ROOT='1',OMPI_ALLOW_RUN_AS_ROOT_CONFIRM='1')
    r=subprocess.run(['matdyn.x','-in',f'{name}.in'],cwd=d,capture_output=True,text=True,env=env,timeout=300);return r.stdout+r.stderr
def freqs(f):
    L=open(f).read().split();i=L.index('/');v=np.array([float(x) for x in L[i+1:]]);return v.reshape(-1,9)
def path(a):
    q=[];x=[];t=0
    segs=[((.5,.5,.5),(0,0,0),20),((0,0,0),(1,0,0),24),((1,0,0),(1,.25,.25),6),((.75,.75,0),(0,0,0),24)]
    for A,B,n in segs:
        A=np.array(A);B=np.array(B);l=np.linalg.norm(B-A)
        for i in range(n+1): q.append(A+(B-A)*i/n);x.append(t+l*i/n)
        t+=l
    o=md(a,'md',f"&input\n asr='crystal',flfrc='si.fc',flfrq='si.freq',amass(1)=28.0855\n/\n{len(q)}\n"+''.join('%.6f %.6f %.6f\n'%tuple(z) for z in q))
    F=freqs(f'{D}/w/qha_{a}/si.freq');return x,F[:,3:]/33.35641
def dos(a,n=24):
    md(a,'mdd',f"&input\n asr='crystal',flfrc='si.fc',flfrq='si.dfreq',fldos='si.dos',amass(1)=28.0855,dos=.true.,nk1={n},nk2={n},nk3={n},deltaE=2.0\n/\n")
    return np.loadtxt(f'{D}/w/qha_{a}/si.dos')
if __name__=='__main__':
    R={}
    for a in ('10.1076','10.2076','10.3076'):
        x,f=path(a);R[a]=(x,f.round(3).tolist());d=dos(a);print(a,'L',f[0].round(2),'G',f[20].round(2),'X',f[45].round(2),'dos',d.shape,np.trapezoid(d[:,1],d[:,0]) if hasattr(np,'trapezoid') else np.trapz(d[:,1],d[:,0]))
    json.dump(R,open('siph.json','w'))
