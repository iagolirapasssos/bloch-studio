import json,numpy as np
from scipy.optimize import least_squares
K,E=json.load(open('gr.json'));K=np.array(K)[:,:2]*2*np.pi;d=json.load(open('pi.json'))
V=np.array(d['v']);ok=np.array([c is not None for c in d['c']]);C=np.array([c or 0 for c in d['c']]);g=np.array(d['g'])
R=lambda t:np.array([[np.cos(t),-np.sin(t)],[np.sin(t),np.cos(t)]])
D=[R(2*np.pi*j/3)@np.array([.5,-3**-.5/2]) for j in range(3)]
F=sum(np.exp(1j*K@x) for x in D);F3=sum(np.exp(-2j*K@x) for x in D)
print(abs(abs(F)-g).max())
def model(q):
    t,s,t2,t3=q;ee=-t2*(abs(F)**2-3)-3*t2;h=-t*F-t3*F3;S=s*F
    # det [[e-E, h-E S],[c.c., e-E]] = 0 : (e-E)^2=|h-ES|^2
    a=1-abs(S)**2;b=-2*ee+2*(h*S.conj()).real;c=ee**2-abs(h)**2;r=np.sqrt(np.maximum(b*b-4*a*c,0));return (-b-r)/(2*a),(-b+r)/(2*a)
def fit(free,m):
    idx=[('t','s','t2','t3').index(c) for c in free]
    def full(z): q=np.zeros(4);q[idx]=z;return q
    def r(z): a,b=model(full(z));return np.r_[(a-V)[m],(b-C)[m&ok]]
    z=least_squares(r,[2.6 if c=='t' else 0.02 for c in free]);return full(z.x).round(4),round((np.mean(r(z.x)**2))**.5*1000)
a=g<9;n=g<.6
for f in (['t'],['t','s'],['t','t2'],['t','t3'],['t','s','t3'],['t','t2','t3'],['t','s','t2','t3']): print(f,fit(f,a),fit(f,n))
