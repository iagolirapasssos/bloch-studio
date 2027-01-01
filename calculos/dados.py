import json,numpy as np
from multiprocessing import Pool
import magico as m, mott_ipt as I
def mg(th):
    x,t,E=m.bands(th,.0797,.0975,npts=14);return th,x,t,E
if __name__=='__main__':
    for ns in (4,5,6): 
        x,t,E=m.bands(1.0,.0797,.0975,npts=6,Nsh=ns);print('casca',ns,round(E[:,2:4].max()-E[:,2:4].min(),3))
    A=[.8,.9,.95,1.0,1.05,1.08,1.1,1.15,1.2,1.3,1.4,1.5,1.75,2,2.5,3]
    with Pool(4) as p:R=p.map(mg,A)
    for th,x,t,E in R:print(th,'largura',round(E[:,2:4].max()-E[:,2:4].min(),2),'gap',round(min(E[:,4].min()-E[:,3].max(),E[:,2].min()-E[:,1].max()),1),'E(K)',np.round(E[0],2))
    mag={'x':R[0][1],'t':R[0][2],'a':A,'e':[[[round(float(v),1 if abs(v)>20 else 2) for v in r] for r in E] for _,_,_,E in R],'w':[round(float(E[:,2:4].max()-E[:,2:4].min()),2) for *_,E in R]}
    w=I.w;z=w+I.et;G=2*(z-np.sign(w+1e-12)*np.sqrt(z*z-1+0j));G=np.where(G.imag>0,2*(z+np.sign(w+1e-12)*np.sqrt(z*z-1+0j)),G)
    gr=np.arange(0,3.41,.04);met=[];ins=[];Us=[round(.25*i,2) for i in range(17)]
    def s(G):
        a=-G.imag/np.pi;return [round(float(v),3) for v in np.interp(gr,w,a)]
    for U in Us:
        G,S,i=I.solve(U,G);met.append([U,round(max(0,float(I.Z(S))),3),s(G)])
    for U in Us[::-1]:
        G,S,i=I.solve(U,G)
        if 2.6<U<3.4:ins.append([U,0,s(G)])
    js="// Dados calculados para este livro. Programas em calculos/.\n// Grafeno bicamada torcido, modelo contínuo com w0 = 79,7 e w1 = 97,5 meV: seis bandas por ângulo, em meV.\nexport const MAGIC = %s;\n// Rede de Bethe, IPT, T = 0,01 D: [U/D, Z, A(w) de 0 a 3,4 D].\nexport const MOTT = %s;\n"%(json.dumps(mag,separators=(',',':')),json.dumps({'dw':.04,'met':met,'ins':ins},separators=(',',':')))
    open('/home/claude/bloch/js/sims/mat-data.js','w').write(js);print(len(js),[i[0] for i in ins])
