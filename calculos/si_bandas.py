from run import *
import numpy as np
# bandas de Si em L-G-X-U|K-G e gap; LDA e PBE no parametro calculado e no medido
kp="K_POINTS crystal_b\n5\n0.5 0.5 0.5 30\n0 0 0 40\n0.5 0 0.5 10\n0.625 0.25 0.625 1\n0.375 0.375 0.75 30\n"
kp=kp.replace("5\n0.5 0.5 0.5","6\n0.5 0.5 0.5")+"0 0 0 1\n"
def bands(name,pp,a,ec):
    scf=pw(name,si(ecut=ec,k=8,a=a,pp=pp))
    inp=si(ecut=ec,a=a,pp=pp,calc='bands',kp=kp,nb=8).replace("tstress=.true.,tprnfor=.true.","verbosity='high'")
    d=f'{D}/w/{name}_b';os.makedirs(d,exist_ok=True)
    if not os.path.exists(d+'/si.save'): os.symlink(f'{D}/w/{name}/si.save',d+'/si.save')
    o=pw(name+'_b',inp)
    i=o.index('End of band structure'); bl=re.findall(r'k =\s*(-?\d\.\d+)\s*(-?\d\.\d+)\s*(-?\d\.\d+).*?\n\n(.*?)\n\n',o[i:],re.S)
    K=[[float(x) for x in b[:3]] for b in bl];Ek=[[float(x) for x in b[3].split()] for b in bl]
    return K,Ek
J={'lda':lambda:bands('bs_lda','Si.pz-vbc.UPF',10.2076,40),'pbe':lambda:bands('bs_pbe','Si.pbe-rrkj.UPF',10.3473,50),'ldaexp':lambda:bands('bs_ldaexp','Si.pz-vbc.UPF',10.2626,40)}
r=pmap(J,2); json.dump(r,open('bands.json','w'))
for j,(K,Ek) in r.items():
    A=np.array(Ek);v=A[:,3].max();c=A[:,4];iG=30
    print(j,len(K),'gap',c.min()-v,'at',K[c.argmin()],'direct G',A[30,4]-A[30,3],'X',A[70,4]-v,'L',A[0,4]-v,'width',v-A[:,0].min())
