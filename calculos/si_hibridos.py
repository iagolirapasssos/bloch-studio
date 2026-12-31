from run import *
import sys
# Si com PBE e HSE: autovalores em malha 4x4x4 (tem X); fonon congelado; constantes elasticas
A=10.2626
def eig(o):
    i=o.rindex('End of self-consistent') ; bl=re.findall(r'k =\s*(-?\d\.\d+)\s*(-?\d\.\d+)\s*(-?\d\.\d+).*?\n\n(.*?)\n\n',o[i:],re.S)
    return {tuple(round(abs(float(x)),2) for x in b[:3]):[float(x) for x in b[3].split()] for b in bl}
def hy(name,extra,k=4,ec=25):
    o=pw(name,si(ecut=ec,k=k,a=A,pp='Si.pbe-rrkj.UPF',nb=8,sysx=extra).replace("tstress=.true.,tprnfor=.true.","verbosity='high'"),t=900)
    try: e=eig(o)
    except Exception as x: return name,o[-600:]
    G=e[(0,0,0)];X=[v for q,v in e.items() if sorted(q)==[0,0,1]][0];L=[v for q,v in e.items() if sorted(q)==[.5,.5,.5]]
    return name,'G-G',round(G[4]-G[3],3),'G-X',round(X[4]-G[3],3),'L',round(L[0][4]-G[3],3) if L else None
J={'pbe':lambda:hy('hy_pbe',''),'hse2':lambda:hy('hy_hse2',",input_dft='hse',nqx1=2,nqx2=2,nqx3=2,ecutfock=50"),'hse4':lambda:hy('hy_hse4',",input_dft='hse',nqx1=4,nqx2=4,nqx3=4,ecutfock=50"),'pbe02':lambda:hy('hy_pbe0',",input_dft='pbe0',nqx1=2,nqx2=2,nqx3=2,ecutfock=50")}
r=pmap(J,4)
for j in r: print(j,r[j],flush=True)
