# hepsi.json içindeki desenleri index.html'deki DZ6 bloğuna yazar (tekrar çalıştırılabilir)
import json,sys,re
TR={'earring':'küpe','pendant':'kolye ucu','bracelet':'bileklik','keychain':'anahtarlık','bookmark':'ayraç'};EN={'earring':'earring','pendant':'pendant','bracelet':'bracelet','keychain':'keychain','bookmark':'bookmark'}
E=dict(zip("cennet-kusu kolibri-fusya tavus-yelpazesi turna-hilal kugu-goleti goblen-sakayik gelincik-tarlasi mantar-ormani zumrut-bocek ay-evreleri gunes-ay deco-yelpaze murano-avize karanlik-gul tuy-gecisi kirkyama-cift yusufcuk-madalyon nar-kesiti gece-bahcesi vitray-susen nilufer-goleti karanfil-cini eli-belinde yorgan-gunlugu murano-mozaik deco-gokdelen cintemani saksagan yaban-cicegi yilan-pulu yuzu-dali neon-ekose kurbaga-prens goblen-papagan kutuphane-penceresi halk-nakisi".split(),
["Bird of Paradise","Hummingbird and Fuchsia","Peacock Fan","Crane and Crescent","Swan Lake","Tapestry Peony","Poppy Field","Mushroom Forest","Emerald Beetle","Moon Phases","Sun and Moon","Deco Fan","Murano Chandelier","Dark Rose","Feather Fade","Patchwork Diamond","Dragonfly Medallion","Pomegranate Slice","Midnight Garden","Stained Glass Iris","Water Lily Pond","Carnation Tile","Hands-on-Hips Kilim","Quilt Diary","Murano Mosaic","Deco Skyline","Chintamani","Magpie and Blackberry","Wildflower Band","Snake Scale","Yuzu Branch","Neon Plaid","Frog Prince","Tapestry Parrot","Library Window","Folk Tree of Life"]))
E2={'sahmeran-portresi': 'Shahmaran Portrait', 'sahmeran-kivrimi': 'Shahmaran Coil', 'tulpar': 'Tulpar Winged Horse', 'simurg-kuyrugu': 'Simurgh Tail', 'zumruduanka': 'Rising Phoenix', 'selcuklu-kartali': 'Double-Headed Seljuk Eagle', 'gok-kurt': 'Sky Wolf', 'altay-ejderi': 'Altai Dragon', 'alacahoyuk-gunesi': 'Alacahoyuk Sun', 'gogu-tutan-agac': 'Tree Holding the Sky', 'medusa-bakisi': "Medusa's Gaze", 'kanatli-skarabe': 'Winged Scarab', 'iki-kuzgun': 'Wise Raven', 'dokuz-kuyruk': 'Nine-Tailed Fox', 'kocboynuzu-bordur': "Ram's Horn Border", 'bereket-madalyonu': 'Fertility Medallion', 'akrep-muhafiz': 'Scorpion Guard', 'pitrak-tarlasi': 'Burdock Field', 'su-yolu': 'Running Water', 'kurt-izi': "Wolf's Track", 'sac-bagi': 'Hair Band', 'kilim-kupesi': 'Tasselled Kilim', 'ceyiz-sandigi': 'Dowry Chest', 'yedi-motif': 'Seven Motifs', 'hatayi-kesiti': 'Hatayi Blossom', 'saz-yapragi-lale': 'Saz Leaf and Tulip', 'rumi-sarmali': 'Rumi Scroll', 'sekiz-kose-cini': 'Eight-Point Tile', 'tezhip-semsesi': 'Illuminated Medallion', 'tarakli-ebru': 'Combed Marbling', 'biber-oyasi': 'Pepper Lace', 'buyuk-aycicegi': 'Grand Sunflower', 'yarim-aycicegi': 'Half Sunflower', 'aycicegi-tarlasi': 'Sunflower Field', 'tohum-sarmali': 'Seed Spiral', 'gunese-uzanan': 'Reaching for the Sun', 'aycicegi-ari': 'Sunflower and Bee', 'gece-aycicegi': 'Night Sunflower', 'aycicegi-zinciri': 'Sunflower Chain', 'ay-buyucusu': 'Moon Sorceress', 'samuray-kedi': 'Samurai Cat', 'tilki-maskeli-kiz': 'Fox Mask Girl', 'minik-ejderha': 'Little Dragon', 'firtina-gozleri': 'Storm Eyes', 'kutuphaneci-cadi': 'Librarian Witch', 'mercan-denizkizi': 'Coral Mermaid', 'golge-ninja': 'Shadow Ninja', 'yoruk-kizi': 'Nomad Warrior Girl', 'yildiz-tavsani': 'Star Bunny', 'renk-akisi': 'Colour Flow'}
# python ekle.py paket1.json paket2.json : anahtar sırası sabit (t1-t36, t37-t86); trend:2 = en yeni paket, listede önce gelir
P=[json.load(open(a,encoding='utf-8')) for a in sys.argv[1:3]];assert len(P[0])==36==len(E) and len(P[1])==50==len(E2) and not set(E)&set(E2);E.update(E2)
ds=[]
for i,p in enumerate(P):
    for d in p:d['pak']=i+1;d['no']=len(ds)+1;ds.append(d)
js=lambda t:"'"+t.replace('\\','\\\\').replace("'","\\'")+"'"
def rle(c):
    o='';i=0
    while i<len(c):
        j=i
        while j<len(c) and c[j]==c[i]:j+=1
        o+=('.' if c[i]<0 else chr(97+c[i]))+(str(j-i) if j-i>1 else '');i=j
    return o
L=[];tr=[];en=[]
for d in ds:
    k=f"t{d['no']}";jt={'keychain':'custom','bookmark':'custom'}.get(d['acc'],d['acc'])
    L.append(f" {{id:'ay-{d['id']}-t-v1',key:'{k}',cols:{d['cols']},acc:'{d['acc']}',jt:'{jt}',stitch:'{d['stitch']}',lvl:{d['lvl']},trend:{d['pak']},col:'{d['col']}',hex:{json.dumps([h.lower() for h in d['hex']],separators=(',',':'))},z:'{rle(d['cells'])}'}}")
    n=d['name'].replace(' Kilim',' Kilim');tr.append(k+':'+js(n+' '+TR[d['acc']]));en.append(k+':'+js(E[d['id']]+' '+EN[d['acc']]))
blk="""// DZ6 BAŞ: Yeni moda koleksiyonu, 86 özgün desen (kaynak: tools/desen). z: harf=renk, nokta=boş, sayı=tekrar. Fiziksel olarak örülmedi.
const dzZ=z=>{const o=[];for(const m of z.matchAll(/([.a-z])(\\d*)/g)){const v=m[1]==='.'?-1:m[1].charCodeAt(0)-97;for(let n=+m[2]||1;n--;)o.push(v)}return Int16Array.from(o)};
const DZ6=[
"""+",\n".join(L)+"""
];
DZ6.forEach(d=>d.build=()=>dzZ(d.z));DZ.push(...DZ6);
Object.assign(NT.tr.d,{"""+",".join(tr)+"""});
Object.assign(NT.en.d,{"""+",".join(en)+"""});
// DZ6 SON
"""
f='index.html';s=open(f,encoding='utf-8',newline='').read()
if '// DZ6 BAŞ' in s:s=re.sub(r"// DZ6 BAŞ.*?// DZ6 SON\n",lambda m:blk,s,flags=re.S)
else:
    a="const OLDD=[['heart'";assert s.count(a)==1;s=s.replace(a,blk+"\n"+a)
open(f,'w',encoding='utf-8',newline='').write(s);print('blok',len(blk),'index',len(s.encode()))
