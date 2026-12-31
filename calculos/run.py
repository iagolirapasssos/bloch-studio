import subprocess,re,sys,os,json
from concurrent.futures import ThreadPoolExecutor
D=os.environ.get('CALC',os.getcwd())
def pw(name,inp,exe='pw.x',t=600):
    d=f'{D}/w/{name}';os.makedirs(d,exist_ok=True)
    open(f'{d}/in','w').write(inp)
    if os.path.exists(f'{d}/out') and 'JOB DONE' in open(f'{d}/out').read() and os.path.exists(f'{d}/in.done') and open(f'{d}/in.done').read()==inp: return open(f'{d}/out').read()
    env=dict(os.environ,OMP_NUM_THREADS='1',OMPI_ALLOW_RUN_AS_ROOT='1',OMPI_ALLOW_RUN_AS_ROOT_CONFIRM='1')
    r=subprocess.run([exe,'-in','in'],cwd=d,capture_output=True,text=True,env=env,timeout=t)
    open(f'{d}/out','w').write(r.stdout+r.stderr);open(f'{d}/in.done','w').write(inp)
    return r.stdout
def E(o):
    m=re.findall(r'^!\s+total energy\s+=\s+(\S+) Ry',o,re.M);return float(m[-1]) if m else None
def si(ecut=24,k=8,a=10.2,pp='Si.pz-vbc.UPF',extra='',ctl='',calc='scf',kp=None,sysx='',nb=8,off=0,ele=''):
    return f"""&control
 calculation='{calc}',prefix='si',outdir='./',pseudo_dir='{D}/pp',tstress=.true.,tprnfor=.true. {ctl}
/
&system
 ibrav=2,celldm(1)={a},nat=2,ntyp=1,ecutwfc={ecut},nbnd={nb} {sysx}
/
&electrons
 conv_thr=1e-9 {ele}
/
ATOMIC_SPECIES
Si 28.0855 {pp}
ATOMIC_POSITIONS alat
Si 0 0 0
Si 0.25 0.25 0.25
"""+(kp or f"K_POINTS automatic\n{k} {k} {k} {off} {off} {off}\n")+extra
def pmap(jobs,n=4):
    with ThreadPoolExecutor(n) as ex: return dict(zip(jobs,ex.map(lambda j:jobs[j](),jobs)))
