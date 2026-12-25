// node uret.js cikti.json a.js b.js ... : desenleri üretir, renkleri gerçek Delica kodlarına eşler, tek parça mı denetler
const fs=require('fs'),path=require('path'),{D}=require('./motor.js');let L=[];for(const f of process.argv.slice(3))L=L.concat(require(path.resolve(f)).L);
const un=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function lab(c){const f=v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92};const[r,g,b]=c.map(f),h=t=>t>.008856?Math.cbrt(t):7.787*t+16/116,x=h((r*.4124+g*.3576+b*.1805)/.95047),y=h(r*.2126+g*.7152+b*.0722),z=h((r*.0193+g*.1192+b*.9505)/1.08883);return[116*y-16,500*(x-y),200*(y-z)]}
const DB=JSON.parse(fs.readFileSync(path.join(__dirname,'../../delica-db.json'))).colors.filter(c=>!c[3]).map(c=>({code:c[0],hex:'#'+c[1],lab:lab(un('#'+c[1]))}));const dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);let bad=0;
const out=L.map((o,i)=>{const d=new D(o.stitch,o.C,o.R);o.fn(d);d.clean();
 let a=0,b=o.R-1;const e=r=>{for(let q=0;q<o.C;q++)if(d.c[r*o.C+q]>=0)return false;return true};while(e(a))a++;while(e(b))b--;if(o.stitch==='brick'&&a%2){ // tek sayıda sıra kırpılınca tuğla kayması tersine döner: bütün desen yarım boncuk sağa ya da sola alınır
  const C=o.C,n=d.c.slice(),bos=(p,q)=>{for(let r=p;r<o.R;r+=2)if(d.c[r*C+q]>=0)return false;return true};
  if(bos(1,C-1)){for(let r=1;r<o.R;r+=2)for(let q=0;q<C;q++)n[r*C+q]=q?d.c[r*C+q-1]:-1}else if(bos(0,0)){for(let r=0;r<o.R;r+=2)for(let q=0;q<C;q++)n[r*C+q]=q<C-1?d.c[r*C+q+1]:-1}else throw Error('kırpılamadı '+o.id);d.c=n}
 const c=Array.from(d.c.slice(a*o.C,(b+1)*o.C)),used=[...new Set(c.filter(v=>v>=0))].sort((x,y)=>x-y),al=new Set(),codes=[],hex=[];let mx=0;
 for(const v of used){const l=lab(un(o.hex[v])),n=DB.filter(x=>!al.has(x.hex)).map(x=>[dd(x.lab,l),x]).sort((p,q)=>p[0]-q[0])[0];al.add(n[1].hex);codes.push(n[1].code);hex.push(n[1].hex);mx=Math.max(mx,n[0])}
 const t=new D(o.stitch,o.C,b-a+1);t.c=Int16Array.from(c);const nb=t.nb(),s=[c.findIndex(v=>v>=0)],g=new Set(s);while(s.length)for(const j of nb(s.pop()))if(c[j]>=0&&!g.has(j)){g.add(j);s.push(j)}
 const say=c.filter(v=>v>=0).length;if(g.size!==say){bad++;console.log('KOPUK',o.id)}
 let md=99;for(let x=0;x<codes.length;x++)for(let y=0;y<x;y++)md=Math.min(md,dd(lab(un(hex[x])),lab(un(hex[y]))));
 console.log(i+1,o.id,o.C+'x'+(b-a+1),codes.length+' renk',say+' boncuk','sapma',mx.toFixed(0),'en yakın iki renk',md.toFixed(0));
 return{no:i+1,id:o.id,name:o.name,tur:o.tur,acc:o.acc,col:o.col,lvl:o.lvl,stitch:o.stitch,cols:o.C,rows:b-a+1,hex,codes,cells:c.map(v=>v<0?-1:used.indexOf(v))}});
fs.writeFileSync(process.argv[2],JSON.stringify(out));console.log('kopuk desen:',bad,'toplam:',out.length)
