from run import *
def al(k,sm,dg,a=7.5,off=1): return f"""&control
 calculation='scf',prefix='al',outdir='./',pseudo_dir='{D}/pp'
/
&system
 ibrav=2,celldm(1)={a},nat=1,ntyp=1,ecutwfc=15,occupations='smearing',smearing='{sm}',degauss={dg}
/
&electrons
 conv_thr=1e-9
/
ATOMIC_SPECIES
Al 26.98 Al.pz-vbc.UPF
ATOMIC_POSITIONS alat
Al 0 0 0
K_POINTS automatic
{k} {k} {k} {off} {off} {off}
"""
J={}
for sm in ('gauss','mp','mv','fd'):
  for dg in (0.01,0.02,0.05,0.1):
    for k in (2,4,6,8,12,16,24): J[f'{sm} {dg} {k}']=lambda sm=sm,dg=dg,k=k:pw(f'al_{sm}_{dg}_{k}',al(k,sm,dg))
r=pmap(J,3); out={}
for j,o in r.items():
    s=re.findall(r'smearing contrib. \(-TS\)\s+=\s+(\S+)',o); out[j]=(E(o),float(s[-1]) if s else None)
json.dump(out,open('al.json','w'))
for sm in ('gauss','mp','mv','fd'):
  for dg in (0.01,0.02,0.05,0.1): print(sm,dg,[round((out[f'{sm} {dg} {k}'][0]+4.18)*13605.7,1) for k in (2,4,6,8,12,16,24)],out[f'{sm} {dg} 24'][1])
