#!/usr/bin/env python3
"""
Porta da "Festa", em camadas: parede e piso (Coverr, contraluz), a festa lá fora (show real, Coverr, em luz quente e desfocado) e o
homem em silhueta por cima. Só o lado de fora é trocado; a pessoa não é alterada (fica em contraluz, sem rosto).
Uso: python3 scripts/compor-porta-festa.py porta <homem.mp4> <show.mp4> <saida.mp4|prefixo> <quadros> - <bandeirao.mp4>
     python3 scripts/compor-porta-festa.py travessia <homem.mp4> <publico.mp4> <saida.mp4|prefixo> <quadros> <festa.mp4> <bandeirao.mp4>
  grade      = <celular.mp4> <show.mp4> <saida>: a mão no celular em contraluz numa grade; o dia atrás da grade vira a festa desfocada.
  porta      = o homem parado diante da festa (gancho).
  travessia  = a mesma porta, sem ele: em 48 quadros a câmera atravessa o vão e segue dentro da festa, sem corte (virada). O público
               de costas é recortado pela própria contraluz; atrás dele passam bandeirões reais, em silhueta, que cortam os feixes de luz do
               palco; ao fundo, a festa do gancho, fora de foco.
Precisa de numpy e Pillow. Saída sem .mp4 = alguns quadros em PNG, para conferir.
"""
import os,subprocess,sys,numpy as np
from multiprocessing import Pool
from PIL import Image,ImageDraw,ImageFilter
MODO,HOMEM,SHOW,saida=sys.argv[1:5];n=int(sys.argv[5]) if len(sys.argv)>5 else 120
VIDEO=saida.endswith('.mp4')
W,H=1080,1920;L=1080;Y0=440                       # a tomada (1080×1080) começa em y=440: a frase fica livre em cima
COSTAS=56                                         # depois disso ele vira o rosto: estes quadros cobrem a cena toda
SHOW_DE=124                                       # 1º quadro usado do show na cena da mão. Entre 100 e 118 há um dedo erguido ao lado da cabeça: não usar
XMAX=905                                          # à direita disso há uma mão de dedo erguido: nunca entra no quadro
QUENTE=np.array([1.12,.80,.44],np.float32);LUM=np.array([.2126,.7152,.0722],np.float32)
FUNDO=np.array([7,10,18],np.float32)/255
def le(p,t,n,w,h,vf):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',str(t),'-i',p,'-vf',vf,'-frames:v',str(n),'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,h,w,3)
def borra(m,s): return np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s))).astype(np.float32)/255
def suave(v,a,b): t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
def teto(b,t=.94):
    """limita pelo canal mais alto, sem mudar o matiz: cortar canal por canal deixava o dourado verde-oliva"""
    m=b.max(-1,keepdims=True);j=.75*t;return b*np.where(m>j,(j+(t-j)*(1-np.exp(-(m-j)/(t-j))))/np.maximum(m,1e-4),1)
def esquenta(b,mistura=.96):
    l=(b@LUM)[...,None];return teto((1-mistura)*b+mistura*l**.9*QUENTE)
def contraste(b): b=np.clip((b-.05)/.95,0,1);return b*.55+.45*(b*b*(3-2*b))       # a festa perto da câmera perde o véu
def quadro__(i): return quadro_(i)
def grava(): return subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-an','-c:v','libx264','-crf','15','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','-g','15',saida],stdin=subprocess.PIPE)
if MODO=='grade':
    C=le(HOMEM,0,n,1920,1080,'null');S=le(SHOW,SHOW_DE/23.976,n,600,1080,'crop=600:1080:305:0');q=grava() if VIDEO else None
    # medido a cada 6 quadros: ponta esquerda, canto de cima e canto direito da tela do celular
    K=np.array([[885,520,1160,412,1180,425],[945,508,1240,381,1255,392],[980,500,1265,345,1290,355],[990,477,1260,335,1285,345],[950,452,1250,322,1262,330],[940,462,1240,343,1252,352],[930,515,1235,390,1250,397],[1010,570,1290,446,1300,455],[1035,583,1350,478,1365,485],[1050,575,1360,453,1372,462],[1000,575,1310,455,1322,463],[930,572,1225,453,1237,462],[860,585,1165,468,1178,478],[930,612,1160,504,1175,520],[1020,640,1190,555,1235,580],[1050,625,1255,546,1300,565]],float)
    def tela(i):
        u=min(i/6,len(K)-1);a=min(int(u),len(K)-2);u-=a;g=lambda j:K[min(max(j,0),len(K)-1)]
        return .5*(2*g(a)+(g(a+1)-g(a-1))*u+(2*g(a-1)-5*g(a)+4*g(a+1)-g(a+2))*u*u+(3*g(a)-g(a-1)-3*g(a+1)+g(a+2))*u**3)
    AL=900;LA=AL*W/H;E=H/AL
    pos=np.array([tela(i) for i in range(n)]);lisa=lambda v:np.convolve(np.pad(v,7,'edge'),np.hanning(17)[1:-1]/np.hanning(17).sum(),'valid')
    cx=np.clip(lisa(pos[:,4])-452,0,1920-LA);cy=np.clip(lisa(pos[:,5])-400,0,1080-AL)
    for i in range(0,n,1 if VIDEO else 30):
        c=np.asarray(Image.fromarray(C[i]).transform((W,H),Image.AFFINE,(1/E,0,cx[i],0,1/E,cy[i]),Image.BICUBIC)).astype(np.float32)/255;l=(c@LUM)[...,None]
        mk=Image.new('L',(W,H));P=[((pos[i,j]-cx[i])*E,(pos[i,j+1]-cy[i])*E) for j in (0,2,4)];ImageDraw.Draw(mk).polygon(P,fill=255)
        mk=np.asarray(mk.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2.5))).astype(np.float32)[...,None]/255
        s=esquenta(np.asarray(Image.fromarray(S[i]).filter(ImageFilter.GaussianBlur(9)).resize((W,H),Image.BICUBIC)).astype(np.float32)/255)
        luz=np.clip((l-.13)/.5,0,1)**1.3                  # a grade continua sendo a grade; só a luz que passa por ela muda
        baixo=1-.93*suave(np.arange(H,dtype=np.float32),1090,1430)[:,None,None]
        o=teto(s*luz*1.2)*baixo+np.minimum(l,.13)*np.array([1.7,1.1,.7],np.float32)
        o=o*(1-mk)+mk*l*np.array([.86,.74,.60],np.float32)*.85      # a tela acesa, inteira
        f=(np.clip(o+np.random.default_rng(i).normal(0,.0035,(H,W,1)),0,1)*255+.5).astype(np.uint8)
        if q: q.stdin.write(f.tobytes())
        else: Image.fromarray(f).save(f'{saida}_{i:03d}.png')
    if q: q.stdin.close();q.wait()
    sys.exit()
X,Y=np.meshgrid(np.arange(L,dtype=np.float32),np.arange(L,dtype=np.float32))
A=le(HOMEM,0.1,COSTAS+2,L,L,'crop=1080:1080:440:0')

# --- cenário sem o homem: ele balança, então cada ponto do piso atrás dele vem das colunas vizinhas (espelhadas) ---
cen=np.median(A[::7],0).astype(np.float32)/255
cen=.35*cen+.65*(cen@LUM)[...,None]*np.array([1.06,1.,.92],np.float32)   # tira o azul do dia das paredes
VL,VR,VT=22,1010,219                              # vão: esquerda, direita (a parede direita é inclinada) e verga
HOR=688                                           # onde o piso começa
CENTRO=(VT+HOR)/2
bordaD=VR-np.clip((Y-VT)/475,0,1)*30
VAO=suave(X,VL-3,VL+3)*(1-suave(X,bordaD-3,bordaD+3))*suave(Y,VT-3,VT+3)
piso=cen.copy()
def remenda(x0,x1,y0,y1,origem,s):
    """cobre a caixa com o piso da coluna `origem`, com borda suave (nunca retângulo colado)"""
    m=suave(X,x0-s,x0)*(1-suave(X,x1,x1+s))*suave(Y,y0-s,y0)*(1-suave(Y,y1,y1+s))
    fonte=np.roll(piso,x0-origem,axis=1);return piso*(1-m[...,None])+fonte*m[...,None]
piso=remenda(0,120,560,860,150,26)               # caixa e poste à esquerda
piso=remenda(960,1079,560,900,850,30)             # poste à direita (espelhado na borda, virava caleidoscópio)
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
    # riscos da manga direita: abertura (some o que é fino)
    cx=(slice(420,760),slice(640,760));im=Image.fromarray((np.clip(m[cx],0,1)*255).astype(np.uint8))
    m[cx]=np.minimum(m[cx],np.asarray(im.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(9))).astype(np.float32)/255)
    return np.clip((borra(m,1.6)-.22)/.78,0,1)    # recua ~1 px: sem contorno duplo
def monta(show,ganho,homem=None,chao=chao):
    """show = imagem quente do lado de fora (L×L); devolve a cena em L×L"""
    luz=show[VT:HOR,VL:VR].mean((0,1))
    par=cen*np.array([.40,.42,.52],np.float32)+luz*.035
    # a luz da festa lambe a borda do vão e o piso
    d=np.maximum(np.maximum(VL-X,X-bordaD),np.maximum(VT-Y,0));lambe=np.exp(-np.clip(d,0,None)/70)[...,None]
    par=par+cen*luz*lambe*.55
    fora=(suave(X,bordaD-6,bordaD)*suave(Y,VT-2,VT+4))[...,None];par=par*(1-fora)+par*fora*np.array([.26,.17,.10],np.float32)   # batente direito na luz da festa
    esq=(1-suave(X,VL-6,VL))[...,None];par=par*(1-esq)+par*esq*np.array([.62,.46,.34],np.float32)
    ch=piso*(luz*1.05+np.array([.02,.025,.04],np.float32))*(1-.25*suave(Y,HOR,1080))[...,None]
    c=(chao*VAO)[...,None];v=VAO[...,None]*(1-fora)
    abaixo=suave(Y,HOR-10,HOR+30)[...,None]
    dentro=show*ganho*(1-chao[...,None])+ch*chao[...,None]
    o=par*(1-v)+dentro*v
    o=o*(1-abaixo)+ch*abaixo                      # do horizonte para baixo é tudo piso (sem emenda na linha do vão)
    if homem is not None:
        m=homem[...,None];fino=np.clip(homem-borra(homem,3.2),0,1)*2.2*(1-suave(Y,HOR-40,HOR+120))
        o=o*(1-m)+m*(np.array([.012,.014,.022],np.float32)+luz*fino[...,None]*.16)
    return np.clip(o,0,1)
grade=np.ones(L,np.float32);grade[:200]=suave(np.arange(200),0,200);grade[-280:]=1-suave(np.arange(280),0,280)
PE=np.array([13,10,12],np.float32)/255;_b=suave(np.arange(H,dtype=np.float32),1000,1500)[:,None,None]
FUNDOV=np.broadcast_to(FUNDO*(1-_b)+PE*_b,(H,W,3)).astype(np.float32)   # embaixo, o escuro é quente como a festa
LADO=70;PZ=1080/(1080+2*LADO);LP=round(L*PZ);YP=round(Y0+VT*(1-PZ))                       # abre o quadro para os dois batentes aparecerem
def alarga(o):
    """parede continua reta para os lados (borda repetida, escurecendo); o piso espelha"""
    d3=((0,0),(LADO,LADO))+((0,0),)*(o.ndim-2);e=np.pad(o,d3,'edge');m=np.pad(o,d3,'reflect')
    k=suave(np.arange(o.shape[0],dtype=np.float32),HOR-6,HOR+6).reshape((-1,)+(1,)*(o.ndim-1));return e*(1-k)+m*k
def quadro(o):
    o=np.asarray(Image.fromarray((np.clip(alarga(o),0,1)*255+.5).astype(np.uint8)).resize((W,LP),Image.LANCZOS)).astype(np.float32)/255
    q=FUNDOV.copy();g=np.interp(np.arange(LP)/PZ,np.arange(L),grade).astype(np.float32)[:,None,None]
    q[YP:YP+LP]=q[YP:YP+LP]*(1-g)+o*g;return q
p=grava() if VIDEO else None
def sai(q,i):
    f=(np.clip(q+np.random.default_rng(i).normal(0,.0035,(H,W,1)),0,1)*255+.5).astype(np.uint8)   # pontilhado: o degradê escuro não faixa
    if p: p.stdin.write(f.tobytes())
    else: Image.fromarray(f).save(f'{saida}_{i:03d}.png')
LIMPA='deblock=filter=strong:block=8,hqdn3d=3:2:5:4'   # tira os blocos do clipe antes de ampliar
S=le(SHOW,(104 if MODO=='porta' else SHOW_DE)/23.976,n,1920,1080,'null' if MODO=='porta' else LIMPA)
if MODO!='porta': S=S[[round(154.5-5.5*np.cos(np.pi*i/24))-SHOW_DE for i in range(n)]]   # vai e volta entre 149 e 160: luz acesa e mão sempre aberta (de 130 a 140 ela fecha um "OK", que ofende)
B=le(sys.argv[6],186/23.976,64,1920,1080,LIMPA) if MODO!='porta' and len(sys.argv)>6 else None   # travessia: a festa do gancho ao fundo
for q_ in ([S.copy()] if MODO=='porta' else [B.copy()] if B is not None else []):      # o clipe do show tem a moldura escurecida: repete o que está logo dentro
    q_[:,:26]=q_[:,26:27];q_[:,:,1880:]=q_[:,:,1879:1880];q_[:,:,:26]=q_[:,:,26:27]
    for x_ in q_:                                    # nas laterais, a cor repetida é desfocada na vertical (senão vira risco)
        for l_,e_ in ((slice(0,90),26),(slice(1830,1920),1879)):
            c_=np.stack([np.convolve(np.pad(x_[:,e_,ch].astype(np.float32),30,'edge'),np.ones(61)/61,'valid') for ch in range(3)],-1)[:,None];f_=np.linspace(0,1,90)[None,:,None];f_=f_ if l_.start==0 else f_[:,::-1]
            x_[:,l_]=(c_*(1-f_)+x_[:,l_]*f_).astype(np.uint8)
    if MODO=='porta': S=q_
    else: B=q_
def acima(im,n):
    """n linhas de céu acima do clipe: a cor da primeira linha, desfocada (repetir a linha virava listra na vertical)"""
    l=im[:40].mean(0);r=max(80,im.shape[1]//10);nu=np.hanning(2*r+1);nu/=nu.sum()
    l=np.stack([np.convolve(np.pad(l[:,c_],r,'edge'),nu,'valid') for c_ in range(3)],-1);im=im.copy();f=np.linspace(0,1,60)[:,None,None]
    im[:60]=(l*(1-f)+im[:60]*f).astype(np.uint8);return np.concatenate([np.broadcast_to(l,(n,)+l.shape).astype(np.uint8),im])
def silhueta(v,ceu):
    """bandeira contra o céu azul → (opacidade, luz do pano). O que o céu não alcança pela borda é bandeira (o azul do centro não vira furo);
    o desenho do pano some: em contraluz fica só a dobra."""
    M=[];Z=[]
    for f in v:
        c=f.astype(np.float32)/255;r,g,b=c[...,0],c[...,1],c[...,2];azul=suave(b-g,*ceu)*suave(b-r,.10,.2)*suave(b,.22,.34)
        # quem é céu se decide em meia resolução; a beira do pano e do mastro vem do clipe inteiro, sem degrau
        duro=Image.fromarray(((azul>.5)*255).astype(np.uint8)).resize((960,540),Image.BILINEAR).point(lambda p:255 if p>127 else 0);k=ImageDraw.Draw(duro)
        k.line([(0,0),(959,0),(959,539),(0,539),(0,0)],fill=255);ImageDraw.floodfill(duro,(0,0),128);d=np.asarray(duro)
        grande=lambda m,s:np.asarray(Image.fromarray(m).filter(ImageFilter.MaxFilter(s)).filter(ImageFilter.GaussianBlur(1.5)).resize((1920,1080),Image.BICUBIC)).astype(np.float32)/255
        fora=grande(((d==128)*255).astype(np.uint8),7)
        # só a bandeira e o mastro: fiapo solto some
        yy,xx=np.nonzero(d!=128);c0=np.argmin((yy-yy.mean())**2+(xx-xx.mean())**2);so=Image.fromarray(((d!=128)*255).astype(np.uint8)).copy();ImageDraw.floodfill(so,(int(xx[c0]),int(yy[c0])),64)
        so=grande(((np.asarray(so)==64)*255).astype(np.uint8),5)
        m=(1-azul*fora)*np.clip(so*1.6,0,1);l=c@LUM
        # o desenho some: cada cor do pano vai para o mesmo brilho médio, sobra a dobra
        am=suave(r-b,.12,.3);bl_=(1-fora)*suave(b-g,.05,.15)*(1-am);ve=np.clip(1-am-bl_,0,1);med=lambda w:(l*w*m).sum()/max((w*m).sum(),1)
        l=l*.38/np.maximum(am*med(am)+bl_*med(bl_)+ve*med(ve),.05)
        # onde havia desenho fica só o claro e escuro largo do pano em volta (senão as dobras formavam um olho)
        des=np.clip(borra(np.clip(am+bl_,0,1),16)*2.2,0,1);liso=borra(l*ve*m,70)/np.maximum(borra(ve*m,70),.03);l=l*(1-des*.9)+np.clip(liso,0,1)*des*.9;l=.36+(l-.38)*.62;M.append((m*255).astype(np.uint8));Z.append((np.clip(borra(l,22)*.8+borra(l,9)*.2,0,1)*255).astype(np.uint8))
    return inteira(np.array(M),np.array(Z))
def inteira(M,Z,mais=420,pe=1200):
    """o clipe corta a barra do pano e o pé do mastro: arredonda a barra, troca o mastro (com gancho e corda de repartição) por uma haste lisa
    que segue para baixo, até sumir atrás do público"""
    sm=[];sz=[]
    for m,z in zip(M,Z):
        p=Image.fromarray(m).resize((480,270),Image.BILINEAR);a=p.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(11))   # abre: some tudo o que é fino
        pano=np.minimum(m,np.clip(np.asarray(a.filter(ImageFilter.GaussianBlur(1)).resize((1920,1080),Image.BICUBIC)).astype(np.float32)*1.6,0,255))
        ys=np.array([y for y in (*range(150,330,12),*range(870,950,8),*range(1000,1070,8)) if (m[y]>128).any()]);xs=np.array([np.nonzero(m[y]>128)[0].max() for y in ys])
        ok=(xs<1912)&(xs>1380);ys=ys[ok];xs=xs[ok]
        for _ in range(3):
            c=np.polyfit(ys,xs,1);e=np.abs(np.polyval(c,ys)-xs);q=e<=max(6,np.median(e)*2);ys,xs=(ys[q],xs[q]) if q.sum()>=4 else (ys,xs)
        topo=np.nonzero((pano>128).any(1))[0].min()
        q=Image.new('L',(1920+mais,1080+pe));q.paste(Image.fromarray(pano.astype(np.uint8)),(0,0));d=ImageDraw.Draw(q)
        col=np.nonzero(pano[1072]>128)[0]
        if len(col)>30:                              # barra cortada: fecha em curva
            xa,xb=col.min(),col.max();f=.17*(xb-xa);d.pieslice([xa,1072-f,xb,1072+f],0,180,fill=255);d.rectangle([xa,1064,xb,1074],fill=255)
        X=lambda y:float(np.polyval(c,y))-15
        d.line([(X(topo-34),topo-34),(X(1080+pe),1080+pe)],fill=255,width=27);sm.append(np.asarray(q.filter(ImageFilter.GaussianBlur(1.6))))
        sz.append(np.pad(z,((0,pe),(0,mais)),'edge'))
    return np.array(sm),np.array(sz)
if len(sys.argv)>7:
    # bandeirão: dois trechos em que o pano cabe inteiro no quadro, bem aberto (um para cada bandeira)
    FA=le(sys.argv[7],182/23.976,26,1920,1080,'null');FB=le(sys.argv[7],284/23.976,44,1920,1080,'null')
    with Pool(4) as p_: _r=p_.starmap(silhueta,[(x,(.10,.2)) for x in (FA[:13],FA[13:],FB[:11],FB[11:22],FB[22:33],FB[33:])],chunksize=1)
    FA=[np.concatenate([q[j] for q in _r[:2]]) for j in (0,1)];FB=[np.concatenate([q[j] for q in _r[2:]]) for j in (0,1)]
VAI=lambda i,n,meio:round(n/2-n/2*np.cos(np.pi*i/meio))      # vai e volta suave entre os quadros 0 e n
def poe(F,i,e,x,y,ang,desf):
    """bandeira com o pé do mastro (canto de baixo, à direita do clipe) em (x,y) do quadro final, girada em torno dele"""
    h,w=1080,1920;e/=2;s=[];co,se=np.cos(np.radians(ang)),np.sin(np.radians(ang))
    for a in F:
        o=Image.fromarray(a[i]).transform((W,H),Image.AFFINE,(co/e,se/e,w-(co*x+se*y)/e,-se/e,co/e,h-(-se*x+co*y)/e),Image.BICUBIC).filter(ImageFilter.GaussianBlur(desf));s.append(np.asarray(o).astype(np.float32)/255)
    return s
def feixes(l,cx,cy,passos=6):
    """feixes: a luz do fundo se arrasta para longe do palco e as bandeiras cortam (borrão radial em 1/4 do tamanho)"""
    im=Image.fromarray((np.clip(l,0,1)*255).astype(np.uint8)).resize((W//4,H//4),Image.BILINEAR);a=np.asarray(im).astype(np.float32);cx/=4;cy/=4;d=.62
    for _ in range(passos):
        k=1-d/2;b=np.asarray(Image.fromarray(a.astype(np.uint8)).transform(im.size,Image.AFFINE,(k,0,cx*(1-k),0,k,cy*(1-k)),Image.BILINEAR)).astype(np.float32);a=(a+b)/2;d*=.5
    return np.asarray(Image.fromarray(a.astype(np.uint8)).resize((W,H),Image.BICUBIC)).astype(np.float32)/255
if B is not None: B=B[[i if i<36 else round(47-11*np.cos(np.pi*(i-36)/26)) for i in range(n)]]   # do impacto em diante a bandeira aberta balança, vai e volta
lm=np.array([(x[200:760:9,40:XMAX:9].astype(np.float32)/255@LUM).mean() for x in S]);lm=np.convolve(np.pad(lm,4,'edge'),np.ones(9)/9,'valid')   # o refletor do clipe acende e apaga: compensa
if MODO=='porta':
    alvo=float(np.percentile(lm,85))
    def quadro_(i):
        # aqui o show é o clipe da bandeira de verdade: o público fica do tamanho do porteiro para menos, e a bandeira à direita dele
        v=.6;b=Image.fromarray(np.pad(acima(S[i],200),((0,0),(0,240),(0,0)),'edge')).transform((L,L),Image.AFFINE,(1/v,0,1158-545/v,0,1/v,614-CENTRO/v),Image.BICUBIC).filter(ImageFilter.GaussianBlur(2.5))
        show=np.asarray(b).astype(np.float32)/255
        # atrás do pescoço dele não fica cabeça nenhuma (parecia gola de pelo): só a luz do palco
        yy_,xx_=np.mgrid[:L,:L].astype(np.float32);yn=(872-YP)/PZ;xn=538/PZ-LADO;tira=(1-suave(np.hypot((xx_-xn)/118,(yy_-yn)/78),.72,1.15))[...,None];viz=(1-tira[...,0])*(1-suave(yy_,yn+5,yn+35));peso=borra(viz,42)+1e-3;show=show*(1-tira)+np.stack([borra(show[...,c_]*viz,42)/peso for c_ in range(3)],-1)*tira
        if len(sys.argv)>7:                           # os mesmos bandeirões da virada, ao longe, saindo de trás do público
            pe=(1-suave(np.arange(H,dtype=np.float32),545,600))[:,None]
            m2,z2=poe(FB,round(21.5-21.5*np.cos(np.pi*i/43)),.29,1000,548,4*np.sin(i/16.+1),2.2);m1,z1=poe(FA,VAI(i,25,31),.41,372+8*np.sin(i/13.),556,4*np.sin(i/13.),1.6)
            ceu=suave(borra(show@LUM,2),.13,.30);pe=(1-suave(np.arange(H,dtype=np.float32),585,625))[:,None];pe=pe*np.pad(ceu,((0,H-L),(0,0)))
            for m,z,o in ((m2*pe,z2,.9),(m1*pe,z1,1.)): m=(m*o)[:L,:,None];show=show*(1-m)+m*(.05+.24*z[:L,:,None])
        return quadro(monta(teto(esquenta(show)*float(np.clip(alvo/lm[i],.85,2.4))),1.06,mascara_homem(i)))
    with Pool(4) as pp:
        I=range(n) if VIDEO else [0,30,60,90,n-1]
        for i,q in zip(I,pp.imap(quadro__,I)): sai(q,i)
else:
    # 2,5D: a parede cresce muito mais que a festa (está mais perto); a festa entra em foco enquanto a câmera passa
    ENTRA=48
    # alguém escondido atrás do cabelo fica fora do recorte: só sobravam um pedaço de mão solto e um risco de óculos; vira o céu do próprio clipe
    CABELO=np.interp(np.arange(149,161),[149,152,153,154,155,157,158,160],[464,463,459,456,452,449,444,438])
    xx,yy=np.meshgrid(np.arange(1920,dtype=np.float32),np.arange(1080,dtype=np.float32));S=S.copy()
    for i in range(n):
        h=CABELO[round(154.5-5.5*np.cos(np.pi*i/24))-149]+.2*np.maximum(0,xx-735)
        m=suave(xx,703,712)*(1-suave(xx,755,763))*suave(yy,398,408)*(1-suave(yy,h-1,h+3))
        o=(suave(xx,644,656)*(1-suave(xx,692,704))*suave(yy,452,464)*(1-suave(yy,502,514)))[430:540,620:730,None]
        z=S[i][430:540,620:730];fecha=np.asarray(Image.fromarray(z).filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.MinFilter(11)))   # apaga só o risco fino; o cabelo fica
        S[i][430:540,620:730]=(z*(1-o)+fecha*o).astype(np.uint8);m=m[...,None]
        esc=np.maximum(np.exp(-(((xx-450)/84)**2+((yy-556)/40)**2)**2),suave(xx,500,550)*(1-suave(xx,640,672))*suave(yy,730,775))[380:,300:700,None]
        z=S[i][380:,300:700].astype(np.float32);tom=np.percentile(S[i][620:700,380:520],60,axis=(0,1));S[i][380:,300:700]=(z*(1-esc)+np.minimum(z,tom+.15*np.maximum(z-tom,0))*esc).astype(np.uint8)
        z=S[i][440:640,495:640].astype(np.float32);bx=(suave(xx,500,520)*(1-suave(xx,618,636))*suave(yy,474,488)*(1-suave(yy,600,636)))[440:640,495:640]
        cg=np.percentile(S[i][420:470,560:620]@LUM,60);lz=borra((z@LUM)/255,2.5)*255/cg;bo=bx*(1-suave(lz,.80,.93))*suave(lz,.34,.52);S[i][440:640,495:640]=(z*(1-.52*bo[...,None])).astype(np.uint8)
        ceu_=S[i][385:400,690:775].mean((0,1));S[i]=(S[i]*(1-m)+ceu_*m).astype(np.uint8)
    ceu=np.array([np.percentile(x[60:420:9,300:XMAX:9]@LUM,80) for x in S])/255;ceu=np.convolve(np.pad(ceu,4,'edge'),np.ones(9)/9,'valid')
    luzB=np.array([np.percentile(x[250:520:9,500:1300:9]@LUM,85) for x in B])/255;luzB=np.convolve(np.pad(luzB,4,'edge'),np.ones(9)/9,'valid')
    BASE=suave(np.arange(H,dtype=np.float32),1250,1920)[:,None,None]
    QB=1.85;LINHA=1010.;AX=([0,24,48,106],[1158,1120,970,955])     # zoom, linha do público e caminho da bandeira no clipe de fundo
    # no fundo, uma nuca muito perto da câmera tapava a bandeira: vira luz do palco
    _x,_y=np.meshgrid(np.arange(1920.),np.arange(1080.));NUCA=(1-suave(np.hypot((_x-1172)/152,np.minimum(_y-500,0)/166),.86,1.14))[...,None].astype(np.float32)
    CX,CY=507.,462.                                # ponto de fuga dentro do vão
    def quadro_(i):
        dentro_=i>=ENTRA;t=min(1.,i/(ENTRA-1));z=.93*(9/.93)**(t**1.6);foco=float(3.2*(1-suave(t,.2,.9)))
        dy=(960-(Y0+CY))*suave(t,.1,1.)            # o centro sobe até o meio da tela
        yc=Y0+CY+dy;xc=CX+(540-CX)*suave(t,0,1.)
        # começa no tamanho em que se via do gancho e chega perto junto com a câmera: a borda direita segue parada antes de XMAX
        zs=.62*(1.62/.62)**float(suave(t,.02,1.))+.13*(1-np.exp(-max(0,i-ENTRA)/45))
        xs=XMAX-min(540.,(VR+2-CX)*z)/zs;yv=470+(494-470)*float(suave(t,.1,1.))
        pulo=(13*np.exp(-((i-ENTRA)%13.5)/4.2)*np.exp(-(i-ENTRA)/90) if i>=ENTRA else 0.)      # 133 batidas por minuto
        # na borda esquerda do clipe há alguém no palco: acima do público, vira a luz do próprio clipe (espelhado, virava uma coluna)
        pal=(1-suave(np.arange(1920,dtype=np.float32),105,165))[None]*(1-suave(np.arange(1080,dtype=np.float32),505,560))[:,None];c_=ceu[i]*255*.95
        im=np.pad((S[i]*(1-pal[...,None])+np.maximum(S[i],c_)*pal[...,None]).astype(np.uint8),((160,0),(850,0),(0,0)),'reflect')
        # à esquerda do clipe entra só luz e vulto (o espelho nítido parecia defeito)
        ta=np.asarray(Image.fromarray(im[:,:950]).resize((238,310),Image.BILINEAR).filter(ImageFilter.GaussianBlur(5)).resize((950,1240),Image.BICUBIC)).astype(np.float32)*.8;kk=suave(np.arange(950,dtype=np.float32),810,930)[None,:,None]
        im[:,:950]=(ta*(1-kk)+im[:,:950]*kk).astype(np.uint8);im=Image.fromarray(im);xs+=850;yv+=160       # a porta mostra mais do que o clipe tem à esquerda
        w=float(suave(t,.55,1.));im=Image.fromarray(np.pad(np.asarray(im),((0,120),(0,0),(0,0)),'edge'))
        sh=im.transform((W,H),Image.AFFINE,(1/zs,0,xs-xc/zs,0,1/zs,yv-(yc+(CENTRO-CY)*min(z,1.)+125*(1-float(suave(t,.05,.62)))-pulo)/zs),Image.BICUBIC)
        sh=np.asarray(sh).astype(np.float32)/255
        # ao fundo, a mesma festa do gancho: luz do palco e bandeira, mais longe (cresce menos) e fora de foco
        qs=.6*(QB/.6)**float(suave(t,.08,1.))+.05*(1-np.exp(-max(0,i-ENTRA)/40));xa=545+(640-545)*float(suave(t,0,1.));ax=float(np.interp(i,*AX))
        bg=np.asarray(Image.fromarray(np.pad(acima((B[i]*(1-NUCA)+NUCA*255*luzB[i]*.97).astype(np.uint8),200),((0,0),(0,260),(0,0)),'edge')).transform((W,H),Image.AFFINE,(1/qs,0,ax-xa/qs,0,1/qs,701-LINHA/qs),Image.BICUBIC).filter(ImageFilter.GaussianBlur(.6))).astype(np.float32)/255/luzB[i]
        # o público é recortado pela própria contraluz: quanto do céu do clipe passa em cada ponto
        k=np.clip(((sh@LUM)/ceu[i]-.16)/.44,0,1)[...,None];k=k*k*(3-2*k)*(1-w*suave(np.arange(H,dtype=np.float32)[:,None]-60*suave(np.arange(W,dtype=np.float32),780,830)[None],1060,1240)[...,None])      # embaixo só gente: nenhuma cabeça translúcida
        alto=(1-suave(np.arange(H,dtype=np.float32),450,540))[:,None,None]*w*.30;bg=.12+.88*np.clip(bg,0,1.08)**2.1;bg=bg*(1-alto)+.86*alto      # a treliça do palco não disputa com a frase
        if len(sys.argv)>7:
            # bandeirões entre o palco e o público: o grande sobe no impacto, por trás da frase; o de trás fica à direita, menor
            u=float(suave(t,.12,1.));j=max(0,i-ENTRA);ef=(2.6/.8)**u/(2.6/.8)*(1+.05*(1-np.exp(-j/40)));base=yc+(1030-yc)*u
            sobe=float(suave(i,34,60));bal=np.sin(i/13.)
            m2,z2=poe(FB,round(21.5-21.5*np.cos(np.pi*i/43)),ef*.80,930+(1150-930)*u,base+20*u-pulo*.45,5*np.sin(i/16.+1),1.8+foco*.4)
            m1,z1=poe(FA,12+VAI(i,13,21),ef*1.0,470+(850-470)*u+520*u*(1-u)+22*bal,base+(1-sobe)*150*u+80*u-pulo*.7,(1-sobe)*24*u+4.5*bal,.7+foco*.4)
            # gente é opaca: nem céu nem bandeira aparecem por dentro de mão, cabelo e boné; só a beira tem passagem
            fx=suave(np.arange(H,dtype=np.float32),860+120*(1-u),960+70*(1-u))[:,None]*max(u,.85);k=k[...,0];k=(k*np.clip((k-(.30+.42*fx))/(.50-.24*fx),0,1))[...,None]      # quem está mais longe é mais claro: na faixa das cabeças o corte é mais exigente
        # primeiro recorta nítido, depois tira de foco: ao contrário, os dedos finos sumiam e a mão aberta parecia um dedo só
        gente=esquenta(np.clip((sh/ceu[i]-.10)/.9,0,1)*.62)*(1-k)
        mac=max(foco,1.1);k=borra(k[...,0],mac)[...,None];gente=np.stack([borra(gente[...,c],mac) for c in range(3)],-1)      # nunca abaixo da maciez da própria lente
        if len(sys.argv)>7:
            LX,LY=640+(915-640)*u,yc+(612-yc)*u        # o refletor do palco, meio escondido pelo bandeirão de trás
            _d=np.hypot((np.arange(W,dtype=np.float32)[None]-LX)/1.05,np.arange(H,dtype=np.float32)[:,None]-LY)
            nucleo=1-(.40*u)*(1-np.exp(-(_d/560)**2));foco_=u*(1.0*np.exp(-(_d/80)**2)+.38*np.exp(-_d/155))
            livre=(1-m1)*(1-m2*.9);bl=np.clip((bg@LUM)*nucleo*.8+foco_*.7,0,1);raio=feixes(bl*livre*(.35+.65*k[...,0]),LX,LY)
            if u>.02:                                   # perto, a festa do fundo é só luz e névoa (a bandeira antiga, borrada, virava mancha)
                nevoa=np.asarray(Image.fromarray((np.clip(bg,0,1)*255).astype(np.uint8)).resize((W//8,H//8),Image.BILINEAR).filter(ImageFilter.GaussianBlur(16)).resize((W,H),Image.BICUBIC)).astype(np.float32)/255;nu_=u*(.35+.57*suave(np.arange(H,dtype=np.float32),300,560))[:,None,None];bg=bg*(1-nu_)+nevoa*nu_      # em cima, a treliça do palco ainda se lê
            noite=(1-.28*(1-suave(np.arange(H,dtype=np.float32),150,640))[:,None]*(1-.6*np.exp(-(_d/420)**2))*float(suave(i,ENTRA+8,ENTRA+30)))[...,None];bg=bg*nucleo[...,None]*noite;bg=bg*(1-m2[...,None]*.9)+(m2*(.09+.26*z2))[...,None]*.9
            bg=bg*(1-m1[...,None])+(m1*(.04+.25*z1))[...,None];bg=bg*(1-.10*u)+(raio*.62*u*(1-.92*m1)*(1-.6*m2))[...,None]
        fundo=esquenta(bg*(1.02+.14*u))
        if len(sys.argv)>7:
            # perto do refletor a luz é clara; longe, laranja fundo: é isso que dá profundidade à festa
            longe=(u*(1-np.exp(-(_d/620)**2)))[...,None];fundo=fundo*(1-longe*np.array([.03,.20,.37],np.float32))
            fundo=fundo+(foco_*(1-m1)*(1-m2*.97))[...,None]*np.array([1.,.82,.52],np.float32)
            # contorno: a contraluz passa pela beira dos cabelos e do pano
            claro=np.clip(fundo@LUM,0,1)*k[...,0];beira=np.pad((borra(claro,8)*.45+borra(claro,26)*.25),((0,0),(0,16)),'edge')[:,16:]*(1-k[...,0])*suave(np.arange(W,dtype=np.float32),300,720)[None]*(1-borra(m1,12))*u
        gente=gente*(1-.75*(suave(k[...,0],.05,.5)*(1-suave(np.arange(W,dtype=np.float32),300,420))[None])[...,None]*w)      # sem fio claro do lado oposto ao refletor
        fl=.55*np.exp(-max(0,i-ENTRA)/22)*(i>=ENTRA-3)
        sh=(fundo*k+gente)*(1+fl)
        if len(sys.argv)>7: sh=sh+(raio*.10*u)[...,None]*QUENTE*(1-k)*(1-suave(np.arange(H,dtype=np.float32),1000,1500)[:,None,None])
        if len(sys.argv)>7: sh=sh+(beira*(.35+.65*np.exp(-_d/480)))[...,None]*np.array([.95,.56,.24],np.float32)*(1-suave(np.arange(H,dtype=np.float32),1050,1450)[:,None,None])
        if len(sys.argv)>7: sh=sh*(1-(1-suave(sh@LUM,.10,.55))[...,None]*u*np.array([-.04,.13,.16],np.float32))      # sombra marrom, nunca oliva
        sh=teto(sh)*(1-.42*w*BASE)
        if dentro_: return sh
        luz=sh[int(yc-150*zs):int(yc+150*zs)].mean((0,1))
        # parede, piso e o recorte do vão, ampliados em torno do ponto de fuga
        # o piso acaba numa soleira (a faixa não cresce com a câmera) e sai por baixo do quadro: ninguém se dissolve nele
        cz=suave(Y,HOR-(20*(1-suave(t,.05,.3))+104)/z,HOR+66/z)
        cenario=monta(np.broadcast_to(luz,(L,L,3)).astype(np.float32),1.,chao=cz)
        abre=VAO*(1-cz)
        af=(1/z,0,CX+LADO-xc/z,0,1/z,CY-yc/z)
        rgb=np.asarray(Image.fromarray((np.clip(alarga(cenario),0,1)*255).astype(np.uint8)).transform((W,H),Image.AFFINE,af,Image.BICUBIC)).astype(np.float32)/255
        k=np.asarray(Image.fromarray((np.pad(abre,((0,0),(LADO,LADO)))*255).astype(np.uint8)).transform((W,H),Image.AFFINE,af,Image.BICUBIC)).astype(np.float32)/255
        g=np.asarray(Image.fromarray((np.broadcast_to(grade[:,None],(L,L+2*LADO))*255).astype(np.uint8)).transform((W,H),Image.AFFINE,af,Image.BICUBIC)).astype(np.float32)[...,None]/255
        q=FUNDOV*(1-g)+rgb*g
        ys=yc+(HOR-CY)*z;som=np.exp(-np.clip(ys-np.arange(H,dtype=np.float32),0,None)/(230*z**.5))[:,None,None]*(.62+.28*float(suave(t,.1,.5)))
        # a luz não passa da soleira: o piso junto dela fica escuro
        q=q*(1-(.55+.40*float(suave(t,.1,.45)))*np.exp(-np.clip(np.arange(H,dtype=np.float32)-ys,0,None)/(520*z**.5))*suave(np.arange(H,dtype=np.float32),ys-190,ys-120))[:,None,None]
        sh=teto(sh*(1+.62*(1-float(suave(t,.1,.6)))))*(1-som)                              # sombra de contato na soleira
        return q*(1-k[...,None])+sh*k[...,None]
    with Pool(4) as pp:
        I=list(range(0,n,1 if VIDEO else 7))
        if not VIDEO: I=[int(x) for x in os.environ.get('QUADROS','0,14,28,36,42,48,60,72,84,100').split(',')]
        for i,q in zip(I,pp.imap(quadro__,I)): sai(q,i)
if p: p.stdin.close();p.wait()
