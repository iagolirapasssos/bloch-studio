from run import *
# modos opticos em Gama (fonon congelado por ph.x)
def go(x,pp,a,ec):
    n=f'ph_{x}'; pw(n,si(ecut=ec,k=8,a=a,pp=pp))
    return pw(n,"fonons\n&inputph\n prefix='si',outdir='./',tr2_ph=1e-14,amass(1)=28.0855,fildyn='dyn'\n/\n0.0 0.0 0.0\n",'ph.x')
r=pmap({'lda':lambda:go('lda','Si.pz-vbc.UPF',10.2076,30)},1)
for x in r: print(x,re.findall(r'freq.*',r[x]) or r[x][-800:])
