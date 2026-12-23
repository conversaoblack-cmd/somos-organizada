#!/usr/bin/env python3
"""
Porta da "Festa", em camadas: parede e piso (Coverr, contraluz), a festa lá fora (show real, Coverr, em luz quente e desfocado) e o
homem em silhueta por cima. Só o lado de fora é trocado; a pessoa não é alterada (fica em contraluz, sem rosto).
Uso: python3 scripts/compor-porta-festa.py porta <homem.mp4> <show.mp4> <saida.mp4|prefixo> [quadros]
     python3 scripts/compor-porta-festa.py travessia <homem.mp4> <show.mp4> <saida.mp4|prefixo> [quadros]
  porta      = o homem parado diante da festa (gancho).
  travessia  = a mesma porta, sem ele: a câmera atravessa o vão até a festa (virada).
Precisa de numpy e Pillow. Saída sem .mp4 = alguns quadros em PNG, para conferir.
"""
import subprocess,sys,numpy as np
from PIL import Image,ImageFilter
MODO,HOMEM,SHOW,saida=sys.argv[1:5];n=int(sys.argv[5]) if len(sys.argv)>5 else 120
VIDEO=saida.endswith('.mp4')
W,H=1080,1920;L=1080;Y0=440                       # a tomada (1080×1080) começa em y=440: a frase fica livre em cima
COSTAS=56                                         # depois disso ele vira o rosto: estes quadros cobrem a cena toda
SHOW_DE=1.87
QUENTE=np.array([1.12,.80,.44],np.float32);LUM=np.array([.2126,.7152,.0722],np.float32)
FUNDO=np.array([7,10,18],np.float32)/255
def le(p,t,n,w,h,vf):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',str(t),'-i',p,'-vf',vf,'-frames:v',str(n),'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,h,w,3)
def borra(m,s): return np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s))).astype(np.float32)/255
def suave(v,a,b): t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
def esquenta(b,mistura=.82):
    l=(b@LUM)[...,None];return np.minimum((1-mistura)*b+mistura*np.clip(l**.9*QUENTE,0,1),.94)
X,Y=np.meshgrid(np.arange(L,dtype=np.float32),np.arange(L,dtype=np.float32))
A=le(HOMEM,0.1,COSTAS+2,L,L,'crop=1080:1080:440:0')

# --- cenário sem o homem: ele balança, então cada ponto do piso atrás dele vem das colunas vizinhas (espelhadas) ---
cen=np.median(A[::7],0).astype(np.float32)/255
cen=.35*cen+.65*(cen@LUM)[...,None]*np.array([1.06,1.,.92],np.float32)   # tira o azul do dia das paredes
VL,VR,VT=22,1010,219                              # vão: esquerda, direita (a parede direita é inclinada) e verga
HOR=688                                           # onde o piso começa
bordaD=VR-np.clip((Y-VT)/475,0,1)*30
VAO=suave(X,VL-3,VL+3)*(1-suave(X,bordaD-3,bordaD+3))*suave(Y,VT-3,VT+3)
piso=cen.copy()
def remenda(x0,x1,y0,y1,origem,s):
    """cobre a caixa com o piso da coluna `origem`, com borda suave (nunca retângulo colado)"""
    m=suave(X,x0-s,x0)*(1-suave(X,x1,x1+s))*suave(Y,y0-s,y0)*(1-suave(Y,y1,y1+s))
    fonte=np.roll(piso,x0-origem,axis=1);return piso*(1-m[...,None])+fonte*m[...,None]
piso=remenda(20,120,560,735,150,26)               # caixa e poste à esquerda
piso=remenda(385,560,660,1080,190,30)             # as pernas: metade do piso da esquerda…
piso=remenda(560,700,660,1080,740,30)             # …metade do da direita
chao=suave(Y,HOR-70,HOR+40)                       # a festa some no piso, sem linha

def mascara_homem(i):
    """silhueta: escuro no meio do quadro, menos a lixeira que encostava no braço direito"""
    j=i*COSTAS/max(1,n-1);g=int(j);u=j-g
    a=(A[g]*(1-u)+A[g+1]*u).astype(np.float32)/255
    m=1-suave(a@LUM,.17,.33)
    m*=suave(X,384,392)*(1-suave(X,706,714))*suave(Y,300,306)
    # contorno do braço direito medido em 3 quadros (0, 28 e 56): manga → ponta → barra da manga → braço
    t=j/28.;q=lambda p0,p1,p2:p0+(p1-p0)*t+(p2-2*p1+p0)*t*(t-1)/2
    P=[(400+q(504,526,541)/2,440+q(150,166,180)/2),(400+q(530,550,566)/2,440+q(212,228,244)/2),(400+q(553,572,588)/2,440+q(291,307,332)/2),(400+q(508,520,539)/2,440+q(323,333,359)/2),(400+q(508,521,538)/2,440+q(372,384,400)/2)]
    lim=np.interp(Y[:,0],[p[1] for p in P],[p[0] for p in P],left=9e3,right=9e3)[:,None]
    m*=1-suave(X-lim,-.6,1.6)
    # fecha o fio de luz picotado entre o braço direito e o corpo (só nessa caixa: o filtro é lento no quadro inteiro)
    cx=(slice(600,900),slice(560,700));im=Image.fromarray((np.clip(m[cx],0,1)*255).astype(np.uint8))
    for _ in range(4): im=im.filter(ImageFilter.MaxFilter(5))
    for _ in range(4): im=im.filter(ImageFilter.MinFilter(5))
    m[cx]=np.maximum(m[cx],np.asarray(im).astype(np.float32)/255)
    return borra(m,.9)
def monta(show,ganho,homem=None):
    """show = imagem quente do lado de fora (L×L); devolve a cena em L×L"""
    luz=show[VT:HOR,VL:VR].mean((0,1))
    par=cen*np.array([.40,.42,.52],np.float32)+luz*.035
    # a luz da festa lambe a borda do vão e o piso
    d=np.maximum(np.maximum(VL-X,X-bordaD),np.maximum(VT-Y,0));lambe=np.exp(-np.clip(d,0,None)/70)[...,None]
    par=par+cen*luz*lambe*.55
    ch=piso*(luz*1.05+np.array([.02,.025,.04],np.float32))*(1-.25*suave(Y,HOR,1080))[...,None]
    c=(chao*VAO)[...,None];v=VAO[...,None]
    abaixo=suave(Y,HOR-10,HOR+30)[...,None]
    dentro=show*ganho*(1-chao[...,None])+ch*chao[...,None]
    o=par*(1-v)+dentro*v
    o=o*(1-abaixo)+ch*abaixo                      # do horizonte para baixo é tudo piso (sem emenda na linha do vão)
    if homem is not None:
        m=homem[...,None];fino=np.clip(homem-borra(homem,3.2),0,1)*2.2*(1-suave(Y,HOR-40,HOR+120))
        o=o*(1-m)+m*(np.array([.012,.014,.022],np.float32)+luz*fino[...,None]*.55)
    return np.clip(o,0,1)
grade=np.ones(L,np.float32);grade[:200]=suave(np.arange(200),0,200);grade[-340:]=1-suave(np.arange(340),0,340)
def quadro(o):
    q=np.broadcast_to(FUNDO,(H,W,3)).copy();g=grade[:,None,None]
    q[Y0:Y0+L]=q[Y0:Y0+L]*(1-g)+o*g;return q
p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-an','-c:v','libx264','-crf','15','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','-g','15',saida],stdin=subprocess.PIPE) if VIDEO else None
def sai(q,i):
    f=(np.clip(q+np.random.default_rng(i).normal(0,.0035,(H,W,1)),0,1)*255+.5).astype(np.uint8)   # pontilhado: o degradê escuro não faixa
    if p: p.stdin.write(f.tobytes())
    else: Image.fromarray(f).save(f'{saida}_{i:03d}.png')
S=le(SHOW,SHOW_DE,n,1920,1080,'null')
if MODO=='porta':
    for i in range(0,n,1 if VIDEO else 40):
        b=Image.fromarray(S[i]).crop((360,0,1560,1080)).resize((L,972),Image.BICUBIC).filter(ImageFilter.GaussianBlur(7))
        show=np.zeros((L,L,3),np.float32);show[40:1012]=np.asarray(b).astype(np.float32)/255
        sai(quadro(monta(esquenta(show),1.08,mascara_homem(i))),i)
else:
    # 2,5D: a parede cresce muito mais que a festa (está mais perto); a festa entra em foco enquanto a câmera passa
    CX,CY=507.,462.                                # ponto de fuga dentro do vão
    for i in range(0,n,1 if VIDEO else max(1,n//5)):
        t=i/(n-1);z=1.07*(5.6/1.07)**(t**1.9);zs=.9+(1.86-.9)*(t**1.9);foco=float(7*(1-suave(t,.15,.85)))
        dy=(960-(Y0+CY))*suave(t,.1,1.)            # o centro sobe até o meio da tela
        yc=Y0+CY+dy;xc=CX+(540-CX)*suave(t,0,1.)
        im=Image.fromarray(S[i])                       # o mesmo clarão do gancho
        # festa na tela inteira, em torno do mesmo ponto de fuga
        sh=im.transform((W,H),Image.AFFINE,(1/zs,0,960-xc/zs,0,1/zs,540-yc/zs),Image.BICUBIC)
        if foco>.3: sh=sh.filter(ImageFilter.GaussianBlur(foco))
        sh=esquenta(np.asarray(sh).astype(np.float32)/255)
        luz=sh[int(yc-150*zs):int(yc+150*zs)].mean((0,1))
        # parede, piso e o recorte do vão, ampliados em torno do ponto de fuga
        cenario=monta(np.broadcast_to(luz,(L,L,3)).astype(np.float32),1.)
        abre=VAO*(1-chao)
        af=(1/z,0,CX-xc/z,0,1/z,CY-yc/z)
        rgb=np.asarray(Image.fromarray((cenario*255).astype(np.uint8)).transform((W,H),Image.AFFINE,af,Image.BICUBIC)).astype(np.float32)/255
        k=np.asarray(Image.fromarray((abre*255).astype(np.uint8)).transform((W,H),Image.AFFINE,af,Image.BICUBIC)).astype(np.float32)/255
        g=np.asarray(Image.fromarray((np.broadcast_to(grade[:,None],(L,L))*255).astype(np.uint8)).transform((W,H),Image.AFFINE,af,Image.BICUBIC)).astype(np.float32)[...,None]/255
        q=FUNDO*(1-g)+rgb*g
        sai(q*(1-k[...,None])+sh*1.08*k[...,None],i)
if p: p.stdin.close();p.wait()
