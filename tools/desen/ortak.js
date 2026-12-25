// İkinci paket (50 desen) için ortak yardımcılar
const{D,PI,spl}=require('./motor.js');const S=Math.sin,K=Math.cos,A=Math.abs,HY=Math.hypot;
const mod=(a,n)=>((a%n)+n)%n,no=(d,r,q)=>A(Math.round(q-(d.C-1)/2+(d.st==='brick'&&r%2?.5:0)));
const liste=()=>{const L=[];return{L,add:(id,name,tur,acc,col,lvl,st,C,R,hex,fn)=>L.push({id,name,tur,acc,col,lvl,stitch:st,C,R,hex,fn})}};
const kemer=(d,w,h,b)=>(x,y)=>A(x-d.cx)<=w&&y<=b&&(y>=h||HY((x-d.cx)/w,(y-h)/h)<=1);
const oval=(d,y0,rx,ry)=>(x,y)=>HY((x-d.cx)/rx,(y-y0)/ry)<=1;
const cer=(d,m,t,v)=>d.f((x,y)=>m(x,y)&&!(m(x-t,y)&&m(x+t,y)&&m(x,y-t*1.1)&&m(x,y+t*1.1)),v);
const kirp=(d,m)=>d.f((x,y)=>!m(x,y),-1);
// saçak yalnız boş hücrelere: ust(x) başlangıç, len orta ip boyu, eg kenara doğru kısalma
function sacak(d,ust,hw,len,eg,col){const u=typeof ust==='function'?ust:()=>ust,o=d.c.slice();d.f((x,y,r,q)=>o[r*d.C+q]<0&&A(x-d.cx)<=hw&&y>u(x)&&y<=u(d.cx)+len-A(x-d.cx)*eg,(x,y,r,q)=>col(u(d.cx)+len-A(x-d.cx)*eg-y,no(d,r,q),(y-u(x))/(u(d.cx)+len-A(x-d.cx)*eg-u(x)),x,y))}
const altOval=(d,y0,rx,ry)=>x=>y0+ry*Math.sqrt(Math.max(0,1-((x-d.cx)/rx)**2))-1.4;
const kenar=(d,...v)=>d.f((x,y,r)=>Math.min(r,d.R-1-r)<v.length,(x,y,r,q)=>{const z=v[Math.min(r,d.R-1-r)];return Array.isArray(z)?z[Math.floor(q/2)%z.length]:z});
// karakter ızgarası: '.'=boş bırak, rakam/harf=renk; ay=1 yatay ayna
const px=(d,q,r,v)=>{if(q>=0&&q<d.C&&r>=0&&r<d.R)d.c[r*d.C+q]=v};
const bas=(d,M,q0,r0,fx,fy)=>M.forEach((t,i)=>[...t].forEach((h,j)=>{if(h!=='.')px(d,fx?q0+t.length-1-j:q0+j,fy?r0+M.length-1-i:r0+i,parseInt(h,16))}));
const yildiz8=(d,x,y,r,v,on)=>d.f((X,Y)=>{const a=A(X-x),b=A(Y-y);return Math.max(a,b)<=r*.76||a+b<=r*1.07},v,on);
module.exports={D,PI,spl,S,K,A,HY,mod,no,liste,kemer,oval,cer,kirp,sacak,altOval,kenar,px,bas,yildiz8};
