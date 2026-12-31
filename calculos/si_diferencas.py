from run import *
J={(e,a):(lambda e=e,a=a:(lambda o:(E(o),re.findall(r'P=\s*(\S+)',o)))(pw(f'cd_{e}_{a}',si(ecut=e,k=6,a=a)))) for e in (12,16,20,30,40) for a in (10.0,10.4)}
r=pmap(J,3)
for e in (12,16,20,30,40): print(e,'dE meV/atomo',(r[(e,10.0)][0]-r[(e,10.4)][0])*13605.7/2,'E abs',r[(e,10.0)][0],r[(e,10.0)][1])
