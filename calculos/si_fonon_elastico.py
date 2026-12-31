from run import *
import numpy as np
a=10.2076;ec=24
def disp(d):
    s=si(ecut=ec,k=8,a=a).replace('Si 0.25 0.25 0.25',f'Si {0.25+d} {0.25+d} {0.25+d}').replace("tstress","nosym=.false.,tstress") if 0 else si(ecut=ec,k=8,a=a).replace('Si 0.25 0.25 0.25',f'Si {0.25+d} {0.25+d} {0.25+d}')
    o=pw(f'fp_{d}',s);F=re.findall(r'atom\s+2 type\s+1\s+force =\s*(\S+)\s+(\S+)\s+(\S+)',o);return E(o),float(F[0][0])
D=[0,.002,.004,.006,-.002,-.004];r=pmap({d:(lambda d=d:disp(d)) for d in D},4)
for d in D: print(d,r[d])
u=np.array(D)*a*3**.5; e=np.array([r[d][0] for d in D]); p=np.polyfit(u,e,3);K=2*p[1]/2 # Ry->Ha, bohr
mu=28.0855*1822.888/2;w=(K/mu)**.5;print('K Ha/b2',K,'cm-1',w*219474.63,'THz',w*6579.68)
f=r[.002][1]*3**.5;print('forca',f/(.002*a*3**.5)/2)
# elasticas por tensao: celda triclinica via ibrav=0
def cell(eps):
    A=np.array([[-.5,0,.5],[0,.5,.5],[-.5,.5,0]])*a@(np.eye(3)+eps)
    t=np.array([.25,.25,.25])*a@(np.eye(3)+eps)
    s=si(ecut=ec,k=8,a=a).replace('ibrav=2,celldm(1)=%s,'%a,'ibrav=0,');s=re.sub(r'ATOMIC_POSITIONS.*?K_POINTS',"ATOMIC_POSITIONS bohr\nSi 0 0 0\nSi %.8f %.8f %.8f\nCELL_PARAMETERS bohr\n"%tuple(t)+'\n'.join('%.9f %.9f %.9f'%tuple(x) for x in A)+"\nK_POINTS",s,flags=re.S);return s
def st(n,eps,relax=False):
    s=cell(eps)
    if relax: s=s.replace("calculation='scf'","calculation='relax',forc_conv_thr=1e-5").replace('ATOMIC_SPECIES','&ions\n/\nATOMIC_SPECIES')
    o=pw(n,s);b=re.findall(r'total   stress.*?\n\s*(\S+)\s+(\S+)\s+(\S+).*?\n\s*(\S+)\s+(\S+)\s+(\S+).*?\n\s*(\S+)\s+(\S+)\s+(\S+)',o)[-1];return np.array([float(x) for x in b]).reshape(3,3)*14710.5078
h=.004;e1=np.zeros((3,3));e1[0,0]=h;g=np.zeros((3,3));g[1,2]=g[2,1]=h
R=pmap({'0':lambda:st('el0',e1*0),'p':lambda:st('elp',e1),'m':lambda:st('elm',-e1),'g':lambda:st('elg',g),'gr':lambda:st('elgr',g,True)},4)
S=(R['p']-R['m'])/(2*h);print('C11',-S[0,0],'C12',-S[1,1],'B',-(S[0,0]+2*S[1,1])/3,'C44 preso',-R['g'][1,2]/(2*h),'C44 relax',-R['gr'][1,2]/(2*h),'P0',R['0'][0,0])
