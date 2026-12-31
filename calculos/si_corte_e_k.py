from run import *
J={}
for e in (6,8,10,12,16,20,24,30,40,60): J['ec%d'%e]=lambda e=e:pw(f'si_ec{e}',si(ecut=e,k=6))
for k in (1,2,3,4,5,6,8,10,12): J['k%d'%k]=lambda k=k:pw(f'si_k{k}',si(ecut=20,k=k))
r=pmap(J)
print({j:E(o) for j,o in r.items()})
print({j:re.findall(r'P=\s*(\S+)',o) for j,o in r.items()})
