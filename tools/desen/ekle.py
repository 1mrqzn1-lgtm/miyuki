# hepsi.json içindeki desenleri index.html'deki DZ6 bloğuna yazar (tekrar çalıştırılabilir)
import json,sys,re
TR={'earring':'küpe','pendant':'kolye ucu','bracelet':'bileklik','keychain':'anahtarlık','bookmark':'ayraç'};EN={'earring':'earring','pendant':'pendant','bracelet':'bracelet','keychain':'keychain','bookmark':'bookmark'}
E=dict(zip("cennet-kusu kolibri-fusya tavus-yelpazesi turna-hilal kugu-goleti goblen-sakayik gelincik-tarlasi mantar-ormani zumrut-bocek ay-evreleri gunes-ay deco-yelpaze murano-avize karanlik-gul tuy-gecisi kirkyama-cift yusufcuk-madalyon nar-kesiti gece-bahcesi vitray-susen nilufer-goleti karanfil-cini eli-belinde yorgan-gunlugu murano-mozaik deco-gokdelen cintemani saksagan yaban-cicegi yilan-pulu yuzu-dali neon-ekose kurbaga-prens goblen-papagan kutuphane-penceresi halk-nakisi".split(),
["Bird of Paradise","Hummingbird and Fuchsia","Peacock Fan","Crane and Crescent","Swan Lake","Tapestry Peony","Poppy Field","Mushroom Forest","Emerald Beetle","Moon Phases","Sun and Moon","Deco Fan","Murano Chandelier","Dark Rose","Feather Fade","Patchwork Diamond","Dragonfly Medallion","Pomegranate Slice","Midnight Garden","Stained Glass Iris","Water Lily Pond","Carnation Tile","Hands-on-Hips Kilim","Quilt Diary","Murano Mosaic","Deco Skyline","Chintamani","Magpie and Blackberry","Wildflower Band","Snake Scale","Yuzu Branch","Neon Plaid","Frog Prince","Tapestry Parrot","Library Window","Folk Tree of Life"]))
ds=json.load(open(sys.argv[1],encoding='utf-8'));assert len(ds)==36==len(E)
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
    L.append(f" {{id:'ay-{d['id']}-t-v1',key:'{k}',cols:{d['cols']},acc:'{d['acc']}',jt:'{jt}',stitch:'{d['stitch']}',lvl:{d['lvl']},trend:1,col:'{d['col']}',hex:{json.dumps([h.lower() for h in d['hex']],separators=(',',':'))},z:'{rle(d['cells'])}'}}")
    n=d['name'].replace(' Kilim',' Kilim');tr.append(f"{k}:'{n} {TR[d['acc']]}'");en.append(f"{k}:'{E[d['id']]} {EN[d['acc']]}'")
blk="""// DZ6 BAŞ: Yeni moda koleksiyonu, 36 özgün desen (kaynak: tools/desen). z: harf=renk, nokta=boş, sayı=tekrar. Fiziksel olarak örülmedi.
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
