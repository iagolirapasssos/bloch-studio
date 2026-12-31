from run import *
import numpy as np
J={}
for x,pp,ec in (('lda','Si.pz-vbc.UPF',40),('pbe','Si.pbe-rrkj.UPF',50)):
    for a in np.arange(9.8,10.75,.1): a=round(a,1); J[f'{x} {a}']=lambda x=x,pp=pp,ec=ec,a=a:pw(f'eos_{x}_{a}',si(ecut=ec,k=8,a=a,pp=pp))
r=pmap(J); out={'lda':[],'pbe':[]}
for j,o in r.items():
    x,a=j.split(); out[x].append((float(a),E(o),float(re.findall(r'P=\s*(\S+)',o)[0])))
from scipy.optimize import curve_fit
def bm(V,E0,V0,B,Bp): h=(V0/V)**(2/3); return E0+9*V0*B/16*((h-1)**3*Bp+(h-1)**2*(6-4*h))
for x in out:
    A=np.array(out[x]); V=A[:,0]**3/4
    p,_=curve_fit(bm,V,A[:,1],p0=(A[:,1].min(),260,.006,4))
    print(x,'a0(A)',(4*p[1])**(1/3)*.529177,'B GPa',p[2]*14710.5,'Bp',p[3],'E0',p[0]); print([(a,round(e,6),P) for a,e,P in out[x]])
json.dump(out,open('eos.json','w'))
