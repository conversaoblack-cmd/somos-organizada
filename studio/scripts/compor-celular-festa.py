#!/usr/bin/env python3
"""
O celular da "Festa": mão real rolando um celular de tela verde (Coverr, scrolling-on-green-screen-iphone). A tela recebe a conversa
do grupo (inventada, `campanhas/2026-12-23-festa/captura/grupo.html`), que rola junto com o polegar; o jardim atrás vira a festa
desfocada e a luz do dia vira noite. A mão não é alterada (só a luz).
Uso: python3 scripts/compor-celular-festa.py <celular.mp4> <festa.mp4> <saida.mp4|prefixo> [quadros]
"""
import subprocess,sys,os,numpy as np
from multiprocessing import Pool
from PIL import Image,ImageFilter
CEL,FESTA,saida=sys.argv[1:4];n=int(sys.argv[4]) if len(sys.argv)>4 else 91;VIDEO=saida.endswith('.mp4')
W,H=1080,1920;LUM=np.array([.2126,.7152,.0722],np.float32)
def le(p,n,w,h,vf,t=0):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',str(t),'-i',p,'-vf',vf,'-frames:v',str(n),'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,h,w,3)
def suave(v,a,b): t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
def morfo(im,*ns):
    """cresce (+n) ou encolhe (-n) a máscara com quadrado de n px, em passes de 3×3: igual ao filtro grande e ~8x mais rápido"""
    for n in ns:
        for _ in range((abs(n)-1)//2): im=im.filter(ImageFilter.MaxFilter(3) if n>0 else ImageFilter.MinFilter(3))
    return im
def borra(m,s): return np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s))).astype(np.float32)/255
V=le(CEL,n,1920,1080,'null');B=le(FESTA,n,540,960,'crop=608:1080:900:0,scale=540:960,gblur=sigma=26',5.6)

# --- cantos da tela verde: reta robusta em cada borda (o polegar tapa parte dela) ---
def reta(t,v):
    r=np.random.default_rng(1);best=None
    for _ in range(300):
        a,b=r.choice(len(t),2,replace=False)
        if abs(t[a]-t[b])<60: continue
        m=(v[a]-v[b])/(t[a]-t[b]);d=np.abs(v-m*t-(v[a]-m*t[a]))<2
        if best is None or d.sum()>best.sum(): best=d
    return np.polyfit(t[best],v[best],1)
def cantos(i):
    f=V[i].astype(np.int16);g=(f[...,1]-np.maximum(f[...,0],f[...,2])>30)&(f[...,1]>90);ys=np.arange(120,1000,4);xs=np.arange(660,1300,4)
    ys=[y for y in ys if g[y].sum()>100];xs=[x for x in xs if g[:,x].sum()>200];P=lambda l:np.array(l,float).T
    l,r=reta(*P([(y,np.argmax(g[y])) for y in ys])),reta(*P([(y,1919-np.argmax(g[y][::-1])) for y in ys]))
    t,b=reta(*P([(x,np.argmax(g[:,x])) for x in xs])),reta(*P([(x,1079-np.argmax(g[::-1,x])) for x in xs]))
    X=lambda h,v:((lambda y:(v[0]*y+v[1],y))((h[0]*v[1]+h[1])/(1-h[0]*v[0])))
    return [*X(t,l),*X(t,r),*X(b,r),*X(b,l)]
E=1.26;X0=985-W/2/E;TOPO=560                       # o clipe entra abaixo da frase
SW,SH=1125,2001                                   # a tela, em px do print (375 × 667 a 3x)
TP=Image.open('public/festa/telas/grupo-topo.png').convert('RGB');CV=Image.open('public/festa/telas/grupo.png').convert('RGB')
def tela(i):
    # o polegar encosta em ~27 e puxa até ~47; depois a lista desliza sozinha e para
    r=float(suave(i,27,47))*.78+.22*(1-np.exp(-max(0,i-44)/7)) if i>27 else 0
    y=int(round(ROLA*min(1,r)+290*float(suave(i,66,82))+50*(1-np.exp(-max(0,i-80)/6))));y=min(y,CV.height-(SH-TP.height))      # e puxa de novo
    t=Image.new('RGB',(SW,SH),(16,18,19));t.paste(CV.crop((0,y,SW,min(CV.height,y+SH-TP.height))),(0,TP.height));t.paste(TP,(0,0));return t
ROLA=1000
def perspectiva(dst,src):
    A=[];b=[]
    for (x,y),(u,v) in zip(dst,src): A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]];b+=[u,v]
    return np.linalg.solve(np.array(A,float),np.array(b,float))
YY,XX=np.mgrid[0:H,0:W].astype(np.float32)
MARCAS=[(.165,.076),(.835,.076),(.5,.5),(.165,.905),(.835,.905)]   # alvos de rastreio, em fração da tela
def quadro(i):
    K=(QS[i].reshape(4,2)-[X0,0])*E+[0,TOPO];
    c=Image.fromarray(V[i]).transform((W,H),Image.AFFINE,(1/E,0,X0,0,1/E,-TOPO/E),Image.BICUBIC)
    c=np.asarray(c).astype(np.float32)/255;r,g,b=c[...,0],c[...,1],c[...,2]
    # 1) onde é tela: verde; em cima dos alvos (preto e branco) quem decide é a cor da pele
    P=perspectiva([tuple(k) for k in K],[(0,0),(SW,0),(SW,SH),(0,SH)]);d=P[6]*XX+P[7]*YY+1;U=(P[0]*XX+P[1]*YY+P[2])/d/SW;T=(P[3]*XX+P[4]*YY+P[5])/d/SH
    verde=suave(g-np.maximum(r,b),.03,.20)
    pele=suave(r-g,.015,.06)*suave(r-b,.0,.05)
    alvo=np.zeros((H,W),np.float32)
    for u,v in MARCAS: alvo=np.maximum(alvo,1-suave(np.hypot((U-u)*1,(T-v)*1.78),.095,.115))
    dentro=np.minimum(np.minimum(suave(U,-.004,.004),1-suave(U,.996,1.004)),np.minimum(suave(T,-.002,.002),1-suave(T,.998,1.002)))
    firme=suave(r-g,.055,.09)*suave(c@LUM,.22,.36)                        # pele de verdade: o branco e o preto do alvo não passam
    fi=morfo(Image.fromarray((firme*255).astype(np.uint8)),-5,15,15,-15,-11)
    m=dentro*np.maximum(verde,alvo*(1-borra(np.asarray(fi).astype(np.float32)/255,1.6)))
    m=np.minimum(m,1);perto_=borra(np.asarray(fi).astype(np.float32)/255,14)>.03;m=np.where(perto_,borra(m,1.5),m)[...,None]      # a beira do dedo tem a maciez da lente
    # 2) tira o verde que a tela joga na mão e na moldura
    c=c.copy();c[...,1]=np.minimum(g,(r+b)/2*1.02);l=(c@LUM)[...,None]
    # 3) a noite: mão e aparelho na luz quente da festa, mais escuros longe da tela
    dist=np.maximum(np.maximum(-U,U-1)*.62,np.maximum(-T,T-1));perto=np.exp(-np.clip(dist,0,None)/.16)[...,None]
    mao=(l**1.25)*np.array([1.0,.66,.42],np.float32)*(.42+.30*perto)+c*np.array([.30,.32,.38],np.float32)*perto*.55*l
    # 4) o jardim vira a festa desfocada: só pele e aparelho ficam
    aparelho=(1-suave(np.maximum(-U,U-1),.075,.095))*(1-suave(-T,.115,.125))
    mp=morfo(Image.fromarray((np.clip(suave(r-g,.03,.07)*suave(l[...,0],.12,.25),0,1)*255).astype(np.uint8)),-21,21,13,-13)
    fora=(1-np.maximum(aparelho,suave(borra(np.asarray(mp).astype(np.float32)/255,7),.3,.75)))
    fundo=np.asarray(Image.fromarray(B[i]).resize((W,H),Image.BICUBIC)).astype(np.float32)/255;fl=(fundo@LUM)[...,None]
    fundo=np.clip(fl**1.15*1.25,0,1)*np.array([1.0,.60,.27],np.float32)*(.34+.40*suave(YY,430,900))[...,None]      # atrás da frase a festa fica mais baixa
    o=mao*(1-fora[...,None])+fundo*fora[...,None]
    # 5) a tela, com o brilho dela e um reflexo leve do ambiente
    s=np.asarray(tela(i).transform((W,H),Image.PERSPECTIVE,P,Image.BICUBIC)).astype(np.float32)/255
    s=s*np.array([1.0,.97,.92],np.float32)*1.02+.02+.045*np.clip(1-np.abs(U*.8+T*1.1-.35)*3.2,0,1)[...,None]*np.array([1,.8,.55],np.float32)
    o=o*(1-m)+s*m
    # 6) em cima e embaixo o quadro cai para o escuro da cena
    k=(suave(YY,TOPO-4,TOPO+45)*(1-.88*suave(YY,1560,1900)))[...,None];cima=(YY<TOPO+50)[...,None];o=o*k+(1-k)*np.where(cima,fundo,np.array([20,11,6],np.float32)/255*.9)
    return (np.clip(o+np.random.default_rng(i).normal(0,.004,(H,W,1)),0,1)*255+.5).astype(np.uint8).tobytes()
if __name__=='__main__':
    with Pool(4) as p:
        QS=np.array(p.map(cantos,range(n)))
        QS=np.array([[np.convolve(np.pad(QS[:,j],2,'edge'),[.1,.2,.4,.2,.1],'valid')] for j in range(8)])[:,0].T    # tira o tremor da medida
    with Pool(4) as p:
        I=range(n) if VIDEO else range(0,n,10)
        if VIDEO: q=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-an','-c:v','libx264','-crf','15','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','-g','15',saida],stdin=subprocess.PIPE)
        for i,f in zip(I,p.imap(quadro,I)):
            if VIDEO: q.stdin.write(f)
            else: Image.frombytes('RGB',(W,H),f).save(f'{saida}_{i:03d}.png')
        if VIDEO: q.stdin.close();q.wait()
