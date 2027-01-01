# Transição de Mott: teoria dinâmica de campo médio na rede de Bethe, com perturbação iterada (IPT), meio enchimento.
import numpy as np, json
N=2**14;L=8.0;w=np.linspace(-L,L,N,endpoint=False);dw=w[1]-w[0];T=0.01;f=1/(np.exp(np.clip(w/T,-60,60))+1);et=0.005j
def conv3(a):
    M=4*N;F=np.fft.fft(a,M);r=np.fft.ifft(F**3).real*dw*dw  # índice n -> w = 3*w0 + n*dw
    i=int(round((w[0]-3*w[0])/dw));return r[i:i+N]
def kk(im):  # Re de uma função causal a partir da Im, por Hilbert com FFT e folga
    M=8*N;x=np.zeros(M);x[:N]=im;k=np.fft.fftfreq(M);h=np.fft.ifft(np.fft.fft(x)*(1j*np.sign(k))).real[:N];return h
def step(G,U):
    G0=1/(w+et-G/4);A0=-G0.imag/np.pi;im=-np.pi*U*U*(conv3(A0*f)+conv3(A0*(1-f)));im=(im+im[np.r_[0,N-1:0:-1]])/2
    S=kk(im)+1j*im;return 1/(w+et-G/4-S),S
def solve(U,G,n=4000,mix=.5):
    for i in range(n):
        g,S=step(G,U);d=np.abs(g-G).max();G=mix*g+(1-mix)*G
        if d<1e-5:break
    return G,S,i
def Z(S):
    m=np.abs(w)<0.02;s=np.polyfit(w[m],S.real[m],1)[0];return 1/(1-s)
if __name__=='__main__':
    # teste do KK: 1/(w-0.3+0.2i)
    g=1/(w-.3+.2j);print('kk',np.abs(kk(g.imag)-g.real)[N//4:3*N//4].max())
    z=w+et;G=2*(z-np.sign(w+1e-12)*np.sqrt(z*z-1+0j));G=np.where(G.imag>0,2*(z+np.sign(w+1e-12)*np.sqrt(z*z-1+0j)),G);print('norma',-G.imag.sum()*dw/np.pi)
    G00=G.copy();out={}
    for U in np.round(np.arange(0,4.01,.25),2):
        G,S,i=solve(U,G);A=-G.imag/np.pi;c=N//2;print('met',U,i,'A0',round(A[c],4),'Z',round(Z(S),3),'soma',round(A.sum()*dw,4),flush=True)
    for U in np.round(np.arange(4,1.99,-.25),2):
        G,S,i=solve(U,G);A=-G.imag/np.pi;print('iso',U,i,'A0',round(A[c],4),'soma',round(A.sum()*dw,4),flush=True)
