"""Makes Maya's voice with Kokoro, an open text-to-speech model (Apache 2.0), on your own computer:
  node tools/voice/corpus.mjs /tmp/corpus.json
  python record.py /tmp/corpus.json MODELS [seconds]     makes what is missing in voice/, stops after that many seconds, and carries on next time
  python record.py --sample N OUT.mp3 MODELS             the same three lines in one of the voices below
MODELS is the folder with kokoro-v1.0.onnx and voices-v1.0.bin. Needs kokoro_onnx, numpy and ffmpeg. Two threads, so that the computer stays usable."""
import sys,os,re,json,time,subprocess,tempfile
import numpy as np, onnxruntime as rt
from kokoro_onnx import Kokoro
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'../../voice'); SR=24000; LUFS=-18
# a voice is one style, or a mix of some: (name, share). The Hindi voices bring the sound of a South Asian speaker, the British ones clear English
CAST={'maya':([('hf_alpha',.5),('bf_emma',.5)],.93),'sample1':([('hf_alpha',.5),('bf_emma',.5)],.93),'sample2':([('hf_beta',.5),('bf_isabella',.5)],.93),'sample3':([('hf_alpha',1)],.97),
  'pass1':([('hf_beta',1)],.95),'pass2':([('hm_omega',1)],.95),'pass3':([('hf_alpha',.6),('hf_beta',.4)],.95),'pass4':([('hm_psi',1)],.95)}
SAMPLE=["{nʌmˈʌsteː}, I'm {mˈɑːjɑː}. I'll walk just ahead of you.","Steep bit. Short steps, and breathe all the way out. Steady gets you up, not fast.","That's {mˌɑːʧʰɑːpˈuʧʧʰɾeː}. It's sacred here, and closed to climbers."]
def load(models):
    o=rt.SessionOptions(); o.intra_op_num_threads=2; o.inter_op_num_threads=1
    return Kokoro.from_session(rt.InferenceSession(os.path.join(models,'kokoro-v1.0.onnx'),o,providers=['CPUExecutionProvider']),os.path.join(models,'voices-v1.0.bin'))
# espeak's letters into the ones the English voices learnt with
SWAP=[('eɪ','A'),('aɪ','I'),('aʊ','W'),('ɔɪ','Y'),('əʊ','Q'),('tʃ','ʧ'),('dʒ','ʤ'),('eə','ɛː'),('iə','ɪə'),('ɐ','ə'),('r','ɹ')]
def english(k,t):
    p=k.tokenizer.phonemize(t,'en-gb')
    for a,b in SWAP: p=p.replace(a,b)
    return p
def phonemes(k,spoken):
    out=''
    for i,part in enumerate(re.split(r'\{([^}]*)\}',spoken)):
        if i%2: out+=part; continue
        if not re.search(r'\w',part): out+=part; continue
        a=re.match(r'\s*[,.?!]*\s*',part).group(0); z=re.search(r'\s*$',part).group(0); body=part[len(a):len(part)-len(z) or None]
        if re.match(r"'s\b",part): out+='z'; a=''; body=part[2:].strip(); out+=' ' if body[:1].isalnum() else ''
        say_=english(k,body) if re.search(r'\w',body) else body; small=re.search(r'(?:^| )(in|to|of|at|and|by|on|for|with|from|is|a|the)$',body) if z and i<spoken.count('{')*2 else None
        if small: w=say_.split(' '); w[-1]={'to':'tə','a':'ə','the':'ðə'}.get(small.group(1)) or re.sub('[ˈˌ]','',w[-1]); say_=' '.join(w)      # a small word before a name is not stressed
        out+=(a if a.strip() else (' ' if a else ''))+say_+(' ' if z else '')
    return re.sub(r'\s+',' ',out).strip()
def style(k,mix): return sum(k.voices[n]*np.float32(w) for n,w in mix)
def trim(a):
    w=240; e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same')); on=np.where(e>max(.004,e.max()*.018))[0]
    if not len(on): return a[:0]
    a=a[max(0,on[0]-960):on[-1]+1900].copy(); n=min(480,len(a)//4); a[:240]*=np.linspace(0,1,240); a[-n:]*=np.linspace(1,0,n); return a
def longest_gap(a):
    w=480; m=len(a)//w; e=np.sqrt((a[:m*w].reshape(m,w)**2).mean(1)); q=e<max(.003,e.max()*.02); b=c=0
    for x in q: c=c+1 if x else 0; b=max(b,c)
    return b*w/SR
def wrong(a,p):
    """what a listener would call broken: silent, torn, running away or swallowed"""
    s=len(a)/SR; n=len(re.sub(r'[^\w]|[ˈˌː]','',p)); 
    return 'silent' if s<.25 or np.abs(a).max()<.05 else 'runaway' if s>n*.155+1.2 else 'swallowed' if s<n*.042 else 'long gap' if longest_gap(a)>1.0 else ''
def say(k,spoken,who):
    mix,speed=CAST[who]; v=style(k,mix); p=phonemes(k,spoken); why=''
    for s in (speed,speed*1.04,speed*.96):
        a=trim(k.create(p,v,s,is_phonemes=True,trim=False)[0].astype(np.float32)); why=wrong(a,p)
        if not why: break
    return a,p,why
def loudness(f):
    t=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','apad=pad_dur=1,loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; return float(json.loads(t[t.rindex('{'):])['input_i'])
def write(a,out,tmp):
    raw=os.path.join(tmp,'a.wav'); ff=['ffmpeg','-hide_banner','-loglevel','error','-y']; subprocess.run(ff+['-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_f32le',raw],input=a.tobytes(),check=True)
    gain=LUFS-loudness(raw); subprocess.run(ff+['-i',raw,'-af',f'volume={gain:.2f}dB,alimiter=limit=0.84:level=0:attack=2:release=40','-ac','1','-ar',str(SR),'-c:a','libmp3lame','-b:a','40k','-id3v2_version','0','-map_metadata','-1',out],check=True)
def main():
    if sys.argv[1]=='--sample':
        k=load(sys.argv[4]); gap=np.zeros(int(.6*SR),np.float32); parts=[]
        for s in SAMPLE: a,p,why=say(k,s,'sample'+sys.argv[2]); print(round(len(a)/SR,2),p,why); parts+=[a,gap]
        with tempfile.TemporaryDirectory() as t: write(np.concatenate(parts[:-1]),sys.argv[3],t)
        return
    todo=json.load(open(sys.argv[1])); stop=time.time()+float(sys.argv[3] if len(sys.argv)>3 else 1e9); os.makedirs(OUT,exist_ok=True); L=os.path.join(OUT,'list.json'); have=json.load(open(L)) if os.path.exists(L) else {}
    keys={q['key'] for q in todo}; have={a:b for a,b in have.items() if a in keys}
    for f in os.listdir(OUT):
        if f.endswith('.mp3') and f[:-4] not in keys: os.remove(os.path.join(OUT,f))      # a line that is no longer said
    left=[q for q in todo if q['key'] not in have or not os.path.exists(os.path.join(OUT,q['key']+'.mp3'))]; k=load(sys.argv[2]) if left else None; bad=[]
    save=lambda: open(L,'w').write(json.dumps(dict(sorted(have.items())),separators=(',',':')))
    with tempfile.TemporaryDirectory() as t:
        for i,q in enumerate(left):
            if time.time()>stop: break
            a,p,why=say(k,q['spoken'],q['voice']); write(a,os.path.join(OUT,q['key']+'.mp3'),t); have[q['key']]=round(len(a)/SR,2); bad+=[(why,q['id'],q['text'],round(len(a)/SR,2))] if why else []
            if i%10==9: save()
    save(); size=sum(os.path.getsize(os.path.join(OUT,f)) for f in os.listdir(OUT)); print(len(have),'of',len(todo),'clips,',round(size/1e6,2),'MB,',round(sum(have.values())/60,1),'minutes'); [print('listen to this one:',*b) for b in bad]
main()
