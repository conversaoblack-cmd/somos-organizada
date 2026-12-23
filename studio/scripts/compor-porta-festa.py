#!/usr/bin/env python3
"""
Primeira cena da "Festa": homem de costas no vão da entrada (Coverr, contraluz) e, no lugar do dia lá fora, um show real
desfocado em luz quente (Coverr). Só o fundo claro é trocado; a pessoa não é alterada e não dá para reconhecê-la.
Uso: python3 scripts/compor-porta-festa.py <homem.mp4> <show.mp4> <saida.mp4> [quadros]   (precisa de numpy e Pillow)
"""
import subprocess,sys,numpy as np
from PIL import Image,ImageFilter
HOMEM,SHOW,saida=sys.argv[1:4];n=int(sys.argv[4]) if len(sys.argv)>4 else 80;ini=0.1;COSTAS=56;passo=1 if saida.endswith('.mp4') else 26
def le(p,t,n,w,h,vf):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',str(t),'-i',p,'-vf',vf,'-frames:v',str(n),'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,h,w,3)
W,H=1080,1920
cw,ch=1200,1080; ew,eh=1080,972; y0=280; cx=380
A=le(HOMEM,ini,n,ew,eh,f'crop={cw}:{ch}:{cx}:0,scale={ew}:{eh}:flags=lanczos')
B=le(SHOW,1.6,n,540,486,'crop=1200:1080:200:0,scale=540:486,gblur=sigma=5')
p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-an','-c:v','libx264','-crf','15','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','-g','15',saida],stdin=subprocess.PIPE) if saida.endswith('.mp4') else None
X,Y=np.meshgrid(np.arange(ew),np.arange(eh))
faixa=lambda v,a,b,s:np.clip((v-a)/s,0,1)*np.clip((b-v)/s,0,1)
VAO=(np.maximum(faixa(X,72,400,6),faixa(X,690,952,6))*faixa(Y,206,560,6))[...,None].astype(np.float32)
yy=np.linspace(0,1,eh)[:,None,None]
for i in range(0,n,passo):
    # ele começa a virar o rosto no quadro ~62 da câmera: os quadros parados de costas cobrem a cena toda (mistura dos vizinhos)
    j=i*min(1,COSTAS/max(1,n-1));g=int(j);u=j-g
    a=(A[g]*(1-u)+A[min(g+1,len(A)-1)]*u).astype(np.float32)/255
    b=np.asarray(Image.fromarray(B[i]).resize((ew,eh),Image.BICUBIC)).astype(np.float32)/255
    a=a.copy();a[500:660,70:160]=a[500:660,160:250][:,::-1]   # base da placa de rua → piso vizinho
    l=a@np.array([.2126,.7152,.0722],np.float32)
    k=np.clip((l-0.30)/0.32,0,1);k=k*k*(3-2*k)              # recorte pelo claro: o vão
    k=np.asarray(Image.fromarray((k*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)[...,None]/255
    # fora do homem, o vão é só festa (some a placa de rua e a orla); a pessoa fica como foi filmada
    k=np.maximum(k,VAO)
    chao=np.clip((yy-0.545)/0.05,0,1)                         # abaixo do horizonte: piso iluminado pela festa
    lb=(b@np.array([.2126,.7152,.0722],np.float32))[...,None]
    b=0.18*b+0.82*np.clip(lb**0.9*np.array([1.12,.80,.44],np.float32),0,1)     # luz quente da festa
    luz=b.mean((0,1))*1.9
    festa=np.clip(b*1.35,0,1)
    piso=a*(luz*0.55+np.array([.03,.035,.05]))
    fora=festa*(1-chao)+piso*chao
    dentro=a*np.array([.42,.44,.55])+luz*0.02
    dentro[420:620,640:705]*=.12                              # resto da orla ao lado do braço, que já é preto
    o=dentro*(1-k)+fora*k
    q=np.zeros((H,W,3),np.float32)+np.array([7,10,18],np.float32)/255
    m=np.ones(eh,np.float32);m[:170]=np.linspace(0,1,170)**1.3;m[-330:]=np.linspace(1,0,330)**1.2
    q[y0:y0+eh]=q[y0:y0+eh]*(1-m[:,None,None])+o*m[:,None,None]
    f=(np.clip(q,0,1)*255+0.5).astype(np.uint8)
    if p: p.stdin.write(f.tobytes())
    else: Image.fromarray(f).resize((360,640)).save(f'{saida}_{i:03d}.png')
if p: p.stdin.close();p.wait()
