"""Makes the voices of Maya and the others with Kokoro, an open text-to-speech model (Apache 2.0), on your own computer:
  node tools/voice/corpus.mjs /tmp/corpus.json
  python record.py /tmp/corpus.json MODELS [seconds]     makes what is missing in voice/, stops after that many seconds, and carries on next time
  python record.py /tmp/corpus.json MODELS seconds 1/2   only every second clip, from the first, so that two can work side by side (2/2 is the other half)
  python record.py --sample WHO OUT.mp3 MODELS [words]    three lines of Maya's, or your words, in one of the voices below
  python record.py --lines IN.json OUTDIR MODELS          the launch clip: [[name, words, voice, how fast], ...] as NAME.wav, loud and clean
MODELS is the folder with kokoro-v1.0.onnx and voices-v1.0.bin. Needs kokoro_onnx, numpy and ffmpeg. Two threads, so that the computer stays usable."""
import sys,os,re,json,time,subprocess,tempfile,fcntl
import numpy as np, onnxruntime as rt
from kokoro_onnx import Kokoro
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'../../voice'); SR=24000; LUFS=-18
# a voice is one style, or a mix of some: (name, share); then how fast, and whether names are said the American way ('us') or as they are in Nepali ('ne').
# Maya speaks American English. Trekkers do too. People who live here speak Nepali with a South Asian voice. The hosts, who say both, are half and half
CAST={'maya':([('af_heart',1)],.95,'us'),'trek1':([('am_michael',1)],1,'us'),'trek2':([('af_bella',1)],1,'us'),'trek3':([('am_puck',1)],1,'us'),'trek4':([('af_sarah',1)],1,'us'),'guest1':([('am_fenrir',1)],1.05,'us'),
  'man1':([('hm_omega',1)],.95,'ne'),'man2':([('hm_psi',1)],.95,'ne'),'guest2':([('hm_omega',.5),('hm_psi',.5)],1.05,'ne'),'woman1':([('hf_beta',1)],.95,'ne'),'woman2':([('hf_alpha',1)],.95,'ne'),
  'host1':([('hf_beta',.5),('af_kore',.5)],.95,'ne'),'host2':([('hf_alpha',.5),('af_aoede',.5)],.95,'ne')}
SAMPLE=["{nʌmˈʌsteː}, I'm {mˈɑːjɑː}. I'll walk just ahead of you.","Steep bit. Short steps, and breathe all the way out. Steady gets you up, not fast.","That's {mˌɑːʧʰɑːpˈuʧʧʰɾeː}. It's sacred here, and closed to climbers."]
def load(models):
    o=rt.SessionOptions(); o.intra_op_num_threads=2; o.inter_op_num_threads=1
    return Kokoro.from_session(rt.InferenceSession(os.path.join(models,'kokoro-v1.0.onnx'),o,providers=['CPUExecutionProvider']),os.path.join(models,'voices-v1.0.bin'))
# espeak's letters into the ones the American voices learnt with
SWAP=[('eɪ','A'),('aɪ','I'),('aʊ','W'),('ɔɪ','Y'),('oʊ','O'),('tʃ','ʧ'),('dʒ','ʤ'),('ɚ','əɹ'),('ɜːɹ','ɜɹ'),('ɜː','ɜɹ'),('ɪə','iə'),('ɐ','ə'),('r','ɹ'),('ʔ','t'),('ː',''),('o','ɔ'),('ɹɹ','ɹ'),('-',' ')]
def english(k,t):
    p=k.tokenizer.phonemize(t,'en-us')
    for a,b in SWAP: p=p.replace(a,b)
    return p
# a Nepali name as an American who knows it would say it: the sounds stay as near as English has them
AMERICAN=[('ʈ','t'),('ɖ','d'),('ʰ',''),('nː','n'),('lː','l'),('eːi','Ai'),('eː','A'),('oː','O'),('o','O'),('e','ɛ'),('ː',''),('ʧʧ','ʧ'),('tt','t')]
def name(part,how):
    ne,_,us=part.partition('/')
    if how!='us': return ne
    if us: return us
    for a,b in AMERICAN: ne=ne.replace(a,b)
    return ne
def phonemes(k,spoken,how):
    out=''
    for i,part in enumerate(re.split(r'\{([^}]*)\}',spoken)):
        if i%2: out+=name(part,how); continue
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
def say(k,spoken,who,pace=1):
    mix,speed,how=CAST[who]; speed*=pace; v=style(k,mix); p=phonemes(k,spoken,how); why=''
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
    if sys.argv[1]=='--lines':
        k=load(sys.argv[4]); os.makedirs(sys.argv[3],exist_ok=True)
        for n,words,who,pace in json.load(open(sys.argv[2])):
            a,p,why=say(k,words,who,pace); subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_s16le',os.path.join(sys.argv[3],n+'.wav')],input=(a/max(1e-6,np.abs(a).max())*.9).astype(np.float32).tobytes(),check=True); print(n,round(len(a)/SR,2),p,why)
        return
    if sys.argv[1]=='--sample':
        k=load(sys.argv[4]); gap=np.zeros(int(.6*SR),np.float32); parts=[]
        for s in (sys.argv[5:] or SAMPLE): a,p,why=say(k,s,sys.argv[2]); print(round(len(a)/SR,2),p,why); parts+=[a,gap]
        with tempfile.TemporaryDirectory() as t: write(np.concatenate(parts[:-1]),sys.argv[3],t)
        return
    todo=json.load(open(sys.argv[1])); stop=time.time()+float(sys.argv[3] if len(sys.argv)>3 else 1e9); os.makedirs(OUT,exist_ok=True); L=os.path.join(OUT,'list.json'); have=json.load(open(L)) if os.path.exists(L) else {}
    keys={q['key'] for q in todo}; have={a:b for a,b in have.items() if a in keys}
    for f in os.listdir(OUT):
        if f.endswith('.mp3') and f[:-4] not in keys: os.remove(os.path.join(OUT,f))      # a line that is no longer said
    left=[q for q in todo if q['key'] not in have or not os.path.exists(os.path.join(OUT,q['key']+'.mp3'))]; bad=[]
    if len(sys.argv)>4: a,b=map(int,sys.argv[4].split('/')); left=left[a-1::b]
    k=load(sys.argv[2]) if left else None; mine={}
    def save():
        with open(os.path.join(tempfile.gettempdir(),'voice-list.lock'),'w') as lock:
            fcntl.flock(lock,fcntl.LOCK_EX); d=json.load(open(L)) if os.path.exists(L) else {}; d={a:b for a,b in d.items() if a in keys}; d.update(mine); have.update(d); open(L,'w').write(json.dumps(dict(sorted(d.items())),separators=(',',':')))
    with tempfile.TemporaryDirectory() as t:
        for i,q in enumerate(left):
            if time.time()>stop: break
            a,p,why=say(k,q['spoken'],q['voice']); write(a,os.path.join(OUT,q['key']+'.mp3'),t); mine[q['key']]=round(len(a)/SR,2); bad+=[(why,q['id'],q['text'],round(len(a)/SR,2))] if why else []
            if i%10==9: save()
    save(); size=sum(os.path.getsize(os.path.join(OUT,f)) for f in os.listdir(OUT)); print(len(have),'of',len(todo),'clips,',round(size/1e6,2),'MB,',round(sum(have.values())/60,1),'minutes'); [print('listen to this one:',*b) for b in bad]
main()
