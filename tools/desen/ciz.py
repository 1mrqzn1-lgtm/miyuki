# Kullanım: python ciz.py desenler.json cikti_klasoru  -> tek tek resimler + topluca bakış sayfaları
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
B={'brick':(1.6,1.3),'loom':(1.6,1.3),'peyote':(1.3,1.6)}
def rgb(h):return tuple(int(h[i:i+2],16) for i in(1,3,5))
def draw(d,k,bg='#efe7d8',m=3):
    w,h=B[d['stitch']];C,R=d['cols'],d['rows'];s=k*2
    W=(C+(.5 if d['stitch']=='brick' else 0))*w+2*m;H=(R+(.5 if d['stitch']=='peyote' else 0))*h+2*m
    im=Image.new('RGB',(int(W*s),int(H*s)),bg);g=ImageDraw.Draw(im);pal=[rgb(x) for x in d['hex']]
    for i,p in enumerate(d['cells']):
        if p<0:continue
        r,q=divmod(i,C);x=(q+(.5 if d['stitch']=='brick' and r%2 else 0))*w+m;y=(r+(.5 if d['stitch']=='peyote' and q%2 else 0))*h+m;c=pal[p]
        a=[x*s+.05*s,y*s+.05*s,(x+w)*s-.05*s,(y+h)*s-.05*s]
        g.rounded_rectangle(a,.32*s,fill=c,outline=tuple(int(v*.62) for v in c),width=max(1,int(.07*s)))
        g.ellipse([a[0]+.25*s,a[1]+.18*s,a[0]+.7*s,a[1]+.42*s],fill=tuple(int(v+(255-v)*.45) for v in c))
    return im.resize((im.width//2,im.height//2),Image.LANCZOS)
if __name__=='__main__':
    ds=json.load(open(sys.argv[1],encoding='utf-8'));out=sys.argv[2];os.makedirs(out,exist_ok=True)
    F=lambda n:ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',n);FB=lambda n:ImageFont.truetype('C:/Windows/Fonts/seguisb.ttf',n)
    for d in ds:draw(d,9).save(f"{out}/{d['no']:02d}-{d['id']}.png")
    AD={'brick':'brick (tuğla)','loom':'loom (tezgâh)','peyote':'peyote'}
    def sayfa(g,ad,W,kol,ch,bas):
        cw=(W-40)//kol;im=Image.new('RGB',(W,ch*((len(g)+kol-1)//kol)+100),'#f8f4ed');t=ImageDraw.Draw(im);t.text((30,24),bas,font=FB(38),fill='#2f2e33')
        for i,d in enumerate(g):
            x=20+cw*(i%kol);y=88+ch*(i//kol);t.rounded_rectangle([x+6,y+6,x+cw-6,y+ch-6],18,fill='#fffdf9',outline='#e6dccd')
            a=draw(d,9,'#fffdf9',1);z=min((cw-44)/a.width,(ch-112)/a.height);a=a.resize((int(a.width*z),int(a.height*z)),Image.LANCZOS);im.paste(a,(x+(cw-a.width)//2,y+18+(ch-112-a.height)//2))
            w,h=B[d['stitch']];t.text((x+24,y+ch-86),f"{d['no']}. {d['name']}",font=FB(28),fill='#2f2e33')
            t.text((x+24,y+ch-46),f"{d['tur']} · {AD[d['stitch']]} · {d['cols']*w/10:.1f} x {d['rows']*h/10:.1f} cm · {len(d['hex'])} renk",font=F(19),fill='#6b625b')
        im.save(f"{out}/{ad}.png")
    sayfa(ds[0:6],'1-kupeler',1740,3,820,'Küpeler 1-6');sayfa(ds[6:12],'2-kupeler',1740,3,820,'Küpeler 7-12');sayfa(ds[12:18],'3-kupe-ve-kolye-ucu',1740,3,820,'Küpeler ve kolye uçları 13-18')
    sayfa(ds[18:23],'4-genis-bileklikler',1740,1,460,'Geniş bileklikler 19-23');sayfa(ds[23:28],'5-genis-bileklikler',1740,1,460,'Geniş bileklikler 24-28');sayfa(ds[28:32],'6-ince-bileklikler',1740,1,390,'İnce bileklikler 29-32')
    sayfa(ds[32:36],'7-anahtarlik-ve-ayraclar',2100,4,1560,'Anahtarlık ve ayraçlar 33-36')
