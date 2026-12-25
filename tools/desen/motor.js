// Desen motoru: şekiller mm uzayında çizilir, her boncuk merkezinden örneklenir (kayma doğru hesaplanır).
const BEAD={brick:[1.6,1.3],loom:[1.6,1.3],peyote:[1.3,1.6],square:[1.3,1.6]};
class D{constructor(st,C,R,bg=-1){this.st=st;this.C=C;this.R=R;[this.w,this.h]=BEAD[st];this.c=new Int16Array(C*R).fill(bg);this.W=C*this.w;this.H=R*this.h;this.cx=this.W/2;this.cy=this.H/2}
 at(i){const r=Math.floor(i/this.C),q=i%this.C;return[(q+.5+(this.st==='brick'&&r%2?.5:0))*this.w,(r+.5+(this.st==='peyote'&&q%2?.5:0))*this.h,r,q]}
 f(pred,v,on){for(let i=0;i<this.c.length;i++){const[x,y,r,q]=this.at(i);if(on!==undefined&&!(Array.isArray(on)?on.includes(this.c[i]):this.c[i]===on))continue;if(pred(x,y,r,q)){const k=typeof v==='function'?v(x,y,r,q,this.c[i]):v;if(k!==null&&k!==undefined)this.c[i]=k}}return this}
 all(v){return this.f(()=>true,v)}
 el(cx,cy,rx,ry,v,a=0,on){const s=Math.sin(a),k=Math.cos(a);return this.f((x,y)=>{const dx=x-cx,dy=y-cy,u=dx*k+dy*s,t=-dx*s+dy*k;return(u/rx)**2+(t/ry)**2<=1},v,on)}
 ring(cx,cy,r1,r0,v,on){return this.f((x,y)=>{const d=Math.hypot(x-cx,y-cy);return d<=r1&&d>=r0},v,on)}
 rect(x0,y0,x1,y1,v,on){return this.f((x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1,v,on)}
 poly(p,v,on){return this.f((x,y)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)s=!s}return s},v,on)}
 // kalınlığı baştan sona değişebilen çizgi
 ln(p,t0,v,t1=t0,on){const S=[];let L=0;for(let i=0;i<p.length-1;i++){const l=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]);S.push([p[i],p[i+1],L,l]);L+=l}
  return this.f((x,y)=>S.some(([a,b,s,l])=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(l*l||1)));return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)<=t0+(t1-t0)*(s+l*t)/L}),v,on)}
 cur(p,t0,v,t1=t0,on){return this.ln(spl(p),t0,v,t1,on)}
 // yaprak/taç yaprağı: kökten uca sivri
 leaf(x0,y0,a,L,w,v,pw=.8,on){const s=Math.sin(a),k=Math.cos(a);return this.f((x,y)=>{const dx=x-x0,dy=y-y0,u=dx*k+dy*s,t=-dx*s+dy*k;return u>=0&&u<=L&&Math.abs(t)<=w*Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(u/L,pw))),.85)},v,on)}
 // simetri: sol yarıyı sağa aynalar (geometriyle)
 mir(){const s=this.c.slice();for(let i=0;i<s.length;i++){const[x,y,r,q]=this.at(i);if(x<=this.cx+1e-6)continue;const q2=this.C-1-q-(this.st==='brick'&&r%2?1:0);this.c[i]=q2>=0?s[r*this.C+q2]:-1}return this}
 edge(v,on){const n=this.nb();const o=this.c.slice();for(let i=0;i<o.length;i++)if(this.c[i]>=0&&(on===undefined||this.c[i]===on)&&n(i,true).some(j=>j<0||this.c[j]<0))o[i]=v;this.c=o;return this}
 nb(){const{C,R,st}=this;return(i,all)=>{const r=Math.floor(i/C),q=i%C;let a;if(st==='brick'){const o=r%2?0:-1;a=[[r,q-1],[r,q+1],[r-1,q+o],[r-1,q+o+1],[r+1,q+o],[r+1,q+o+1]]}else if(st==='peyote'){const o=q%2?0:-1;a=[[r-1,q],[r+1,q],[r+o,q-1],[r+o+1,q-1],[r+o,q+1],[r+o+1,q+1]]}else a=[[r-1,q],[r+1,q],[r,q-1],[r,q+1]];
   a=a.map(([y,x])=>y<0||x<0||y>=R||x>=C?-1:y*C+x);return all?a:a.filter(j=>j>=0)}}
 // zayıf bağlı (en çok 1 komşulu) boncukları ve kopuk adaları temizler; bağlantı uygulanabilir kalır
 clean(){const n=this.nb();for(let k=0;k<4;k++){let ch=0;const o=this.c.slice();for(let i=0;i<o.length;i++)if(o[i]>=0&&n(i).filter(j=>o[j]>=0).length<=1){this.c[i]=-1;ch++}if(!ch)break}
  const id=new Int32Array(this.c.length),sz=[0];for(let i=0;i<id.length;i++)if(this.c[i]>=0&&!id[i]){const s=[i],k=sz.length;let z=0;id[i]=k;while(s.length){const j=s.pop();z++;for(const m of n(j))if(this.c[m]>=0&&!id[m]){id[m]=k;s.push(m)}}sz.push(z)}
  const b=sz.indexOf(Math.max(...sz));for(let i=0;i<id.length;i++)if(id[i]&&id[i]!==b)this.c[i]=-1;return this}
 // saçak: üst sınır y0(x), alt sınır y1(x); her sütun bir ip
 fringe(top,bot,v){return this.f((x,y)=>y>=top(x)&&y<=bot(x),v)}
}
function spl(p,n=10){if(p.length<3)return p;const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(z=>.5*(2*b[z]+(c[z]-a[z])*t+(2*a[z]-5*b[z]+4*c[z]-d[z])*t2+(3*b[z]-a[z]-3*c[z]+d[z])*t3)))}}o.push(p[p.length-1]);return o}
module.exports={D,spl,PI:Math.PI};
