from run import *
import sys,time
a=float(sys.argv[1]);n=f'qha_{a}';d=f'{D}/w/{n}'
pw(n,si(ecut=24,k=6,a=a,nb=4))
def ex(exe,name,inp,t=3000):
    open(f'{d}/{name}.in','w').write(inp);env=dict(os.environ,OMP_NUM_THREADS='1',LD_PRELOAD=D+'/shim.so',OMPI_ALLOW_RUN_AS_ROOT='1',OMPI_ALLOW_RUN_AS_ROOT_CONFIRM='1')
    r=subprocess.run([exe,'-in',f'{name}.in'],cwd=d,capture_output=True,text=True,env=env,timeout=t);open(f'{d}/{name}.out','w').write(r.stdout+r.stderr);return r.stdout
t=time.time();o=ex('ph.x','ph',"fonons\n&inputph\n prefix='si',outdir='./',fildyn='si.dyn',ldisp=.true.,nq1=4,nq2=4,nq3=4,tr2_ph=1e-14,amass(1)=28.0855\n/\n");print(a,'ph',time.time()-t,'JOB DONE' in o)
o=ex('q2r.x','q2r',"&input\n fildyn='si.dyn',zasr='crystal',flfrc='si.fc'\n/\n");print('q2r','JOB DONE' in o)
