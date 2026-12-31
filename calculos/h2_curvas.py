import pyscf,json
from pyscf import gto,scf,dft,fci,cc
pyscf.lib.num_threads(1)
import numpy as np
# H2+ e H2 ao longo da distancia
out={}
b='aug-cc-pvtz'
for R in np.r_[np.arange(.8,4,.2),np.arange(4,10.1,.5)]:
    R=round(float(R),2);d={}
    m=gto.M(atom=f'H 0 0 0;H 0 0 {R}',basis=b,unit='B',charge=1,spin=1,verbose=0)
    d['h2p_ex']=scf.UHF(m).kernel()
    for x in('lda,vwn','pbe'): k=dft.UKS(m);k.xc=x;d['h2p_'+x[:3]]=k.kernel()
    m=gto.M(atom=f'H 0 0 0;H 0 0 {R}',basis=b,unit='B',verbose=0)
    h=scf.RHF(m);d['h2_hf']=h.kernel();d['h2_fci']=cc.CCSD(h).run().e_tot
    k=dft.RKS(m);k.xc='pbe';d['h2_pbe']=k.kernel()
    out[R]=d
json.dump(out,open('h2.json','w'))
for R in out: print(R,{k:round(v,5) for k,v in out[R].items()})
at={'H':1,'C':2,'N':3,'O':2,'F':1}
