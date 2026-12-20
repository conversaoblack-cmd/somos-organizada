# uso: python3 -I acelerar.py <voz.wav> <tempos.json> <saida.wav> <mapa.json> <fatores json> <pausa_entre> <pausa_max_interna>
import sys, json, subprocess, numpy as np
voz, tempos, saida, mapa_p = sys.argv[1:5]
fat = json.loads(sys.argv[5]); gap = float(sys.argv[6]); pmax = float(sys.argv[7])
SR = 48000
raw = subprocess.run(['ffmpeg','-v','error','-i',voz,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
a = np.frombuffer(raw, np.float32).copy()
T = json.load(open(tempos))['falas']
W = 480  # 10 ms
def comprimir(seg, t0):
    n = len(seg)//W
    rms = np.sqrt((seg[:n*W].reshape(n,W)**2).mean(1)+1e-12)
    sil = 20*np.log10(rms) < -38
    pedacos=[]; mapa=[]; i=0; novo=0.0
    while i<n:
        j=i
        while j<n and sil[j]==sil[i]: j+=1
        ini,fim=i*W,j*W
        if j==n: fim=len(seg)
        dur=(fim-ini)/SR
        if sil[i] and dur>pmax and 0<i and j<n:
            meio=int(pmax*SR)//2
            pedacos+= [seg[ini:ini+meio], seg[fim-meio:fim]]
            mapa.append((t0+ini/SR, t0+fim/SR, novo, novo+2*meio/SR)); novo+=2*meio/SR
        else:
            pedacos.append(seg[ini:fim]); mapa.append((t0+ini/SR,t0+fim/SR,novo,novo+dur)); novo+=dur
        i=j
    return np.concatenate(pedacos), mapa
out=[]; M=[]; t=0.0
for k,f in enumerate(T):
    seg=a[int(f['inicioMs']/1000*SR):int(f['fimMs']/1000*SR)]
    c,mapa=comprimir(seg,f['inicioMs']/1000)
    r=fat.get(f['id'],1.0)
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'rubberband=tempo={r}:formant=preserved:pitchq=quality:window=short','-f','f32le','-'],input=c.tobytes(),capture_output=True).stdout
    s=np.frombuffer(p,np.float32)
    esc=(len(s)/SR)/(len(c)/SR)
    for (o0,o1,n0,n1) in mapa: M.append({'fala':f['id'],'de':[o0,o1],'para':[t+n0*esc,t+n1*esc]})
    out.append(s); t+=len(s)/SR
    if k<len(T)-1: out.append(np.zeros(int(gap*SR),np.float32)); t+=gap
cauda=0.8
out.append(np.zeros(int(cauda*SR),np.float32)); t+=cauda
y=np.concatenate(out)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ac','2',saida],input=y.tobytes())
json.dump(M,open(mapa_p,'w'))
print('duracao', round(t,3))
