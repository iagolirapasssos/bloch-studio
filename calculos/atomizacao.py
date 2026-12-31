import pyscf
from pyscf import gto,scf,dft,cc
pyscf.lib.num_threads(1)
import json
M={'H2':'H 0 0 0;H 0 0 0.741','N2':'N 0 0 0;N 0 0 1.098','O2':'O 0 0 0;O 0 0 1.208','F2':'F 0 0 0;F 0 0 1.412','H2O':'O 0 0 0.1173;H 0 0.7572 -0.4692;H 0 -0.7572 -0.4692','CH4':'C 0 0 0;H .6276 .6276 .6276;H .6276 -.6276 -.6276;H -.6276 .6276 -.6276;H -.6276 -.6276 .6276','CO':'C 0 0 0;O 0 0 1.128'}
at={'H':1,'C':2,'N':3,'O':2,'F':1};n={'H2':{'H':2},'N2':{'N':2},'O2':{'O':2},'F2':{'F':2},'H2O':{'O':1,'H':2},'CH4':{'C':1,'H':4},'CO':{'C':1,'O':1}}
def en(a,s,x):
    m=gto.M(atom=a,spin=s,basis='def2-tzvpp',verbose=0)
    if x=='hf': return scf.UHF(m).kernel()
    k=dft.UKS(m);k.xc=x;k.grids.level=4;return float(k.kernel())
X=['hf','lda,vwn','pbe','pbesol','scan','pbe0','b3lyp'];o={}
for x in X:
    A={e:en(f'{e} 0 0 0',s,x) for e,s in at.items()}
    o[x]={m:(sum(A[e]*c for e,c in n[m].items())-en(M[m],2 if m=='O2' else 0,x))*627.5095 for m in M}
    print(x,{k:round(v,1) for k,v in o[x].items()},flush=True)
json.dump(o,open('atom.json','w'))
