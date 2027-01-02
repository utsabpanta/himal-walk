"""Lays the page's saved HTML over its saved 3D view, with WeasyPrint. Close to a browser, not the same as one."""
import sys,re,os,io
import weasyprint, pypdfium2 as pdf
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
for f in sys.argv[2:]:
    w,h=map(int,sys.argv[1].split('x')); t=open(f+'.html').read(); css=open(root+'/app.css').read(); b=os.path.abspath(f)
    css=re.sub(r'env\([^)]*,\s*0px\)','0px',css); css=re.sub(r'max\((\d+)px,0px\)',r'\1px',css); css=re.sub(r'url\(fonts/','url(file://'+os.path.abspath(root)+'/fonts/',css)
    M=[]
    def media(m):
        q=m.group(1); on=any(all((w<=int(a) if k=='width' else h<=int(a)) for k,a in re.findall(r'max-(width|height):(\d+)px',o)) for o in q.split(',')) and 'reduce' not in q; return m.group(2) if on else ''
    css=re.sub(r'@media\(([^{]*)\)\{((?:[^{}]*\{[^{}]*\})*)\}',media,css)
    css=re.sub(r'(\d+)vh',lambda m:f'{int(m.group(1))*h/100}px',css); css=re.sub(r'(\d+)vw',lambda m:f'{int(m.group(1))*w/100}px',css)
    css+=f'@page{{size:{w}px {h}px;margin:0}}html,body{{width:{w}px;height:{h}px}}dialog{{display:none}}dialog[open]{{display:block;z-index:99;position:fixed;right:0;top:0;height:{h}px}}#view{{object-fit:fill}}'
    css=re.sub(r'(?<![\w-])button(?![\w-])','.btn',css)+'.btn{display:inline-block;text-align:center;padding-top:10px!important}#days .btn{text-align:left}#tools .btn{display:block}#tearow,#tearow:not([hidden]){display:block;text-align:center}#tearow .btn{margin:0 4px 8px}#asklist,#askmode{display:block}#asklist .btn{display:block;margin:0 0 6px}#askmode .btn{width:30%}#guidehush{align-self:center}[hidden]{display:none!important}'
    t=re.sub(r'<button([^>]*)>',lambda m:'<div class="btn '+' '.join(re.findall(r'class="([^"]*)"',m.group(1)))+'"'+re.sub(r'class="[^"]*"','',m.group(1))+'>',t).replace('</button>','</div>')
    t=re.sub(r'<link rel="stylesheet"[^>]*>','<style>'+css.replace('\\','\\\\')+'</style>',t); t=re.sub(r'<canvas id="view"[^>]*></canvas>',f'<img id="view" src="file://{b}.view.jpg">',t); t=re.sub(r'<canvas id="profile"[^>]*></canvas>',f'<img id="profile" src="file://{b}.strip.png">',t)
    d=pdf.PdfDocument(weasyprint.HTML(string=t,base_url=root).write_pdf()); d[0].render(scale=96/72).to_pil().convert('RGB').save(f+'.jpg',quality=88); print(f+'.jpg',len(d),'page(s)')
