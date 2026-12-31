from run import *
import numpy as np
a=2.46
def g(calc,kp,nb,extra=''):
    return f"""&control
 calculation='{calc}',prefix='g',outdir='./',pseudo_dir='{D}/pp',verbosity='high'
/
&system
 ibrav=4,a={a},c=12.0,nat=2,ntyp=1,ecutwfc=30,ecutrho=240,nbnd={nb},occupations='smearing',smearing='mv',degauss=0.01
/
&electrons
 conv_thr=1e-8
/
ATOMIC_SPECIES
C 12.011 C.pbe-rrkjus.UPF
ATOMIC_POSITIONS crystal
C 0.333333333333 0.666666666667 0
C 0.666666666667 0.333333333333 0
{kp}"""
o=pw('gr',g('scf',"K_POINTS automatic\n18 18 1 0 0 0\n",8)); print(E(o))
import os
d=D+'/w/gr_b';os.makedirs(d,exist_ok=True)
if not os.path.exists(d+'/g.save'): os.symlink(D+'/w/gr/g.save',d+'/g.save')
o=pw('gr_b',g('bands',"K_POINTS crystal_b\n4\n0 0 0 40\n0.5 0 0 24\n0.333333333333 0.333333333333 0 46\n0 0 0 1\n",12))
i=o.index('End of band structure');bl=re.findall(r'k =\s*(-?\d\.\d+)\s*(-?\d\.\d+)\s*(-?\d\.\d+).*?\n\n(.*?)\n\n',o[i:],re.S)
K=[[float(x) for x in b[:3]] for b in bl];Ek=[[float(x) for x in b[3].split()] for b in bl];json.dump([K,Ek],open('gr.json','w'))
print(len(K));
for j in (0,40,64): print(K[j],Ek[j])
