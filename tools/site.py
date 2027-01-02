"""Makes the folder that a normal website serves: python3 site.py OUT https://address/ picture.jpg
Adds the page's address, a description and a sharing picture, and puts the program and its look in a folder named after their content,
a/<stamp>/, so that a returning visitor never mixes old files with new ones. A stamp behind a question mark isn't enough for that: the server
ignores it, and hands today's file to yesterday's page. The plain names, src/main.js and app.css, stay too. A page that is kept somewhere
while the site changes finds its own folder gone, and falls back to them. Fonts have one address for the whole site: give a changed font a new name."""
import sys,re,os,shutil,hashlib
src=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); out,url,pic=sys.argv[1:4]; assert url.startswith('https://') and url.endswith('/')
read=lambda p:open(os.path.join(src,p),'rb').read(); tag=lambda b:hashlib.sha256(b).hexdigest()[:8]; done={}
def put(p,b): os.makedirs(os.path.dirname(os.path.join(out,p)) or out,exist_ok=True); open(os.path.join(out,p),'wb').write(b); done[p]=tag(b)
for d in ('treks','fonts','licenses','voice'):
    for f in sorted(os.listdir(os.path.join(src,d))):
        if d=='voice' or not f.endswith('.json'): put(f'{d}/{f}',read(f'{d}/{f}'))
put('picture.jpg',open(pic,'rb').read())
def js(name):                                   # dependencies first, so a file's stamp covers what it loads
    p=f'src/{name}'
    if p in done: return done[p]
    t=read(p).decode(); t=re.sub(r"from '\./([\w-]+\.js)'",lambda m:f"from './{m.group(1)}?v={js(m.group(1))}'",t)
    t=re.sub(r"'(treks/[\w-]+\.pack)'",lambda m:f"'{m.group(1)}?v={done[m.group(1)]}'",t).replace("'list.json'",f"'list.json?v={done['voice/list.json']}'"); put(p,t.encode()); return done[p]
js('main.js'); left=set(f for f in os.listdir(os.path.join(src,'src')))-set(p[4:] for p in done if p.startswith('src/')); assert not left,left
css=read('app.css').decode(); put('app.css',css.encode())
plain=lambda f:re.sub(r"'(treks/[\w-]+\.pack)'",lambda m:f"'{m.group(1)}?v={done[m.group(1)]}'",read('src/'+f).decode()).encode()
own={f:plain(f) for f in sorted(os.listdir(os.path.join(src,'src')))}; own['app.css']=css.replace('url(fonts/','url(../../fonts/').encode()
a='a/'+tag(b''.join(k.encode()+v for k,v in own.items())); shutil.rmtree(os.path.join(out,'a'),ignore_errors=True)
for f,b in own.items(): put(f'{a}/{f}',b)
t=read('index.html').decode(); name='Himal Walk: trekking in Nepal'
say='Walk to Everest Base Camp, Annapurna Base Camp, Mardi Himal, Rara Lake or Shey Phoksundo, or around the Manaslu Circuit, in your browser, in 3D, along the real mapped path and the real shape of the Himalaya.'
head=f'''<meta name="description" content="{say}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:title" content="{name}"><meta property="og:description" content="{say}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{url}picture.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A trekker on the trail below snow mountains, with the words Himal Walk.">
<meta name="twitter:card" content="summary_large_image">'''
t,n=re.subn(r'<meta name="claude:search"[^>]*>',lambda m:head,t); assert n==1
for k,b in (('href="app.css"',f"""href="{a}/app.css" onerror="this.onerror=null;this.href='app.css'\""""),('src="src/main.js" onerror="noApp()"',f"""src="{a}/main.js" onerror="import('./src/main.js').catch(noApp)\"""")): assert t.count(k)==1; t=t.replace(k,b)
put('index.html',t.encode()); print(len(done),'files',sum(os.path.getsize(os.path.join(out,p)) for p in done)//1000,'kB')
