# python sayfa.py desenler.json klasor onek [ilk] [son] : 3'lü sayfalar, bileklikler tam genişlik
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
from ciz import draw,B
F=lambda n,b=0:ImageFont.truetype('C:/Windows/Fonts/'+('seguisb.ttf' if b else 'segoeui.ttf'),n)
AD={'brick':'brick (tuğla)','loom':'loom (tezgâh)','peyote':'peyote'}
def kart(im,t,d,x,y,cw,ch):
    t.rounded_rectangle([x+6,y+6,x+cw-6,y+ch-6],18,fill='#fffdf9',outline='#e6dccd');a=draw(d,9,'#fffdf9',1);z=min((cw-44)/a.width,(ch-112)/a.height);a=a.resize((int(a.width*z),int(a.height*z)),Image.LANCZOS);im.paste(a,(x+(cw-a.width)//2,y+18+(ch-112-a.height)//2))
    w,h=B[d['stitch']];t.text((x+22,y+ch-86),f"{d['no']}. {d['name']}",font=F(27,1),fill='#2f2e33');t.text((x+22,y+ch-46),f"{d['tur']} · {AD[d['stitch']]} · {d['cols']*w/10:.1f} x {d['rows']*h/10:.1f} cm · {len(d['hex'])} renk",font=F(18),fill='#6b625b')
def sayfa(g,yol,bas,kol,ch,W=1740):
    cw=(W-40)//kol;im=Image.new('RGB',(W,ch*((len(g)+kol-1)//kol)+100),'#f8f4ed');t=ImageDraw.Draw(im);t.text((30,24),bas,font=F(38,1),fill='#2f2e33')
    for i,d in enumerate(g):kart(im,t,d,20+cw*(i%kol),88+ch*(i//kol),cw,ch)
    im.save(yol)
def hepsi(ds,out,bas):
    os.makedirs(out,exist_ok=True);n=0;yol=[]
    for tip,kol,ch,per in[('dik',3,820,6),('yatay',1,430,5),('ayrac',4,1500,4)]:
        g=[d for d in ds if (d['acc']=='bracelet')==(tip=='yatay') and (d['acc']=='bookmark')==(tip=='ayrac')]
        for s in range(0,len(g),per):
            n+=1;p=f"{out}/{bas}-{n}.png";sayfa(g[s:s+per],p,f"Yeni desenler {n}",kol,ch,2100 if tip=='ayrac' else 1740);yol.append(p)
    return yol
if __name__=='__main__':print(*hepsi(json.load(open(sys.argv[1],encoding='utf-8')),sys.argv[2],sys.argv[3]),sep='\n')
