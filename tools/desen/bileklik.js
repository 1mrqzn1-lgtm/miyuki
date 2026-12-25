const{D,PI}=require('./motor.js');const{cicek,sakayik}=require('./kupe.js');const S=Math.sin,K=Math.cos,A=Math.abs,HY=Math.hypot;
const L=[];const add=(id,name,tur,acc,col,lvl,st,C,R,hex,fn)=>L.push({id,name,tur,acc,col,lvl,stitch:st,C,R,hex,fn});
const kenar=(d,...v)=>d.f((x,y,r)=>Math.min(r,d.R-1-r)<v.length,(x,y,r,q)=>{const z=v[Math.min(r,d.R-1-r)];return Array.isArray(z)?z[Math.floor(q/2)%z.length]:z});
const mod=(a,n)=>((a%n)+n)%n;const G='Geniş bileklik',N='İnce bileklik';
// küçük kuş, s=yön
function kus(d,x,y,z,s,g,k,b,gz){d.leaf(x-s*3*z,y+.5*z,s>0?PI-.25:.25,9*z,1.8*z,k,.6);d.el(x,y,5*z,3.4*z,g,s*-.35);d.el(x+s*4.4*z,y-3*z,2.7*z,2.5*z,g);d.el(x+s*1.8*z,y+1*z,3*z,2.1*z,b,s*-.35);d.leaf(x+s*1.6*z,y-1.2*z,s>0?PI-.12:.12,8*z,2*z,k,.55);d.ln([[x+s*7*z,y-2.8*z],[x+s*9*z,y-2.2*z]],.7,gz);d.el(x+s*5*z,y-3.4*z,.8,.66,gz)}

add('gece-bahcesi','Gece Bahçesi',G,'bracelet','garden',3,'loom',105,27,['#161d3d','#d9a62e','#7d1530','#c23a55','#ec8a93','#f8d9cc','#3f7a4f','#93b56c','#2c8fa8','#e8734a'],d=>{const c=d.cx,y=d.cy;d.all(0);
 for(const s of[1,-1]){const X=u=>c+s*u;d.cur([[X(12),y+2],[X(24),y+8],[X(36),y-2],[X(48),y-8],[X(60),y+3],[X(72),y+7],[X(84),y-3]],.85,6);
  [[20,8,.9,9],[28,5,-.9,9],[33,1,.8,8],[42,-6,.9,10],[47,-8,-.4,8],[54,-3,-.7,9],[58,1,1.4,8],[66,6,-.8,9],[74,6,.4,8],[78,2,-.9,8]].forEach(([u,v,a,l],i)=>{const an=s>0?a:PI-a;d.leaf(X(u),y+v,an,l,2.1,i%2?7:6,.8)});
  cicek(d,X(35),y+7,6.6,5,9,5,1,.3*s,.48);cicek(d,X(62),y-7,6,5,8,5,1,.5*s,.48);cicek(d,X(80),y+6,5.4,5,3,5,1,.1,.48);
  d.el(X(24),y-6,1.7,1.7,4);d.el(X(52),y+7,1.6,1.6,4);d.el(X(71),y-3,1.5,1.5,9);kus(d,X(43),y+1.5,.0001,s,8,1,5,1)}
 sakayik(d,c,y,13,[2,3,4,5,1]);for(const s of[1,-1]){d.leaf(c+s*11,y-5,s>0?-.5:PI+.5,9,2.5,7);d.leaf(c+s*11,y+5,s>0?.5:PI-.5,9,2.5,6)}
 kenar(d,1,[2,1]);});

add('vitray-susen','Vitray Süsen',G,'bracelet','garden',3,'loom',105,27,['#14110f','#0b3c8c','#7a1f9a','#b98be0','#f2b21c','#0f7d5b','#7fc9a4','#f6e7c4','#4fa9d6'],d=>{const c=d.cx,y=d.cy;
 d.all((X,Y)=>{const u=mod(X-c+28,56)-28;return A(u)/28+A(Y-y)/17.5<1?7:Y<y?8:1});
 d.f((X,Y)=>{const u=mod(X-c+28,56)-28,e=A(u)/28+A(Y-y)/17.5;return A(e-1)<.05},0);
 for(const X0 of[c-56,c,c+56]){d.f((X,Y)=>A(X-X0)<28&&A(X-X0)>8.6&&(A(mod((X-X0)*.5+(Y-y)+7,14)-7)<.62||A(mod((X-X0)*.5-(Y-y)+7,14)-7)<.62)&&A(X-X0)/28+A(Y-y)/17.5<1,0);
  [[14,1],[-14,-1]].forEach(([u,s])=>{d.leaf(X0+s*2,y+13,s>0?-.62:PI+.62,18,3.1,0,.7);d.leaf(X0+s*2.4,y+12.6,s>0?-.62:PI+.62,16,1.9,s>0?5:6,.7)});d.ln([[X0,y+3],[X0,y+15]],1.5,0);d.ln([[X0,y+3],[X0,y+15]],.8,5);
  const p=(a,l,w,v)=>{d.leaf(X0,y+1.5,a,l+1.6,w+1.3,0,1.1);d.leaf(X0,y+1.5,a,l,w,v,1.1)};p(-PI/2-.62,13,2.9,3);p(-PI/2+.62,13,2.9,3);p(-PI/2,13.8,3.2,2);p(.38,13,3.2,2);p(PI-.38,13,3.2,2);p(PI/2,9.6,3,2);d.leaf(X0,y+2,PI/2,6,1.1,4,.8);d.leaf(X0,y+1.8,.38,7,.9,4,.8);d.leaf(X0,y+1.8,PI-.38,7,.9,4,.8);d.el(X0,y+1.4,1.5,1.3,4)}
 for(const X0 of[c-28,c+28,c-84,c+84])for(const s of[1,-1]){d.f((X,Y)=>A(X-X0)/8+A(Y-y-s*9)/6.6<1,0);d.f((X,Y)=>A(X-X0)/6+A(Y-y-s*9)/4.8<1,s>0?4:2);d.f((X,Y)=>A(X-X0)/2.6+A(Y-y-s*9)/2.1<1,s>0?7:3)}
 kenar(d,0,4,0);});

add('nilufer-goleti','Nilüfer Göleti',G,'bracelet','nature',3,'loom',105,27,['#173f45','#2b7a78','#5fb3a6','#3f5a2c','#7f9f4a','#b9cf6a','#e86f92','#fbd3da','#fff6ea','#f0b429','#6b4a2b','#1a1c18'],d=>{const c=d.cx,y=d.cy;
 d.all((X,Y)=>{const w=S(X*.16+S(Y*.9)*1.4+Y*.7);return w>.72?2:w>-.1?1:0});
 const yap=(X0,Y0,r,a,v)=>{d.f((X,Y)=>{const u=(X-X0)/r,t=(Y-Y0)/(r*.62);return HY(u,t)<=1&&!(A(mod(Math.atan2(t,u)-a+PI,2*PI)-PI)<.26)},(X,Y)=>{const u=(X-X0)/r,t=(Y-Y0)/(r*.62),e=HY(u,t);return e>.84?3:A(S(Math.atan2(t,u)*4))<.2&&e>.2?5:v})};
 [[c-73,y+6,9,-.6],[c-58,y-7,8,.5],[c-15,y-8,8,.4],[c+3,y+7,11,-1.0],[c+22,y-7,8.6,2.4],[c+62,y+6,10,-2.2],[c+76,y-7,8,2.6],[c-35,y+10,7,3.6],[c+42,y+9,6,.4]].forEach(([a,b,r,t],i)=>yap(a,b,r,t,4));
 const nil=(X0,Y0,z)=>{[[-.18,1],[-.62,1],[-1.1,.98]].forEach(([a,l],i)=>{d.leaf(X0,Y0,a,12*z*l,2.6*z,i%2?7:6,.9);d.leaf(X0,Y0,PI-a,12*z*l,2.6*z,i%2?7:6,.9)});d.leaf(X0,Y0,-PI/2,12*z,2.9*z,8,.9);[-.95,-2.19].forEach(a=>d.leaf(X0,Y0,a,8.6*z,1.9*z,8,.9));[-.35,-2.79].forEach(a=>d.leaf(X0,Y0,a,8*z,1.5*z,7,.9));d.el(X0,Y0-1.6*z,2.5*z,2.1*z,9)};
 nil(c-41,y+5.5,1.12);nil(c+43,y+4.5,1.12);
 // kurbağa
 const X=c+3,Y=y+1.5;d.el(X-7.4,Y+4.6,3.6,2.5,4,.4);d.el(X+7.4,Y+4.6,3.6,2.5,4,-.4);d.el(X,Y+2.6,7,5.4,5);d.el(X,Y+5,4.8,2.9,8);d.el(X,Y-3,6.4,4.2,5);d.el(X-3.8,Y-6.6,2.3,2.2,5);d.el(X+3.8,Y-6.6,2.3,2.2,5);d.el(X-3.8,Y-6.8,1.1,1,11);d.el(X+3.8,Y-6.8,1.1,1,11);d.ln([[X-3.6,Y-2],[X,Y-.8],[X+3.6,Y-2]],.62,3);
 // kamışlar
 for(const s of[1,-1])for(const[u,h]of[[81,-9],[77,-5],[69,-11]]){d.cur([[c+s*u,d.H],[c+s*(u-1),y+2],[c+s*(u-2.4),y+h+4]],.62,4);d.el(c+s*(u-2.4),y+h+2,1.15,3.6,10)}
 kenar(d,3,[9,3]);});

add('karanfil-cini','Karanfil Çini',G,'bracelet','anatolia',3,'loom',105,27,['#fbf8ee','#14409a','#1f9fb0','#d2322a','#2c7d4a','#8a1c1c'],d=>{d.all(0);
 const px=(q,r,v)=>{if(q>=0&&q<d.C&&r>=3&&r<d.R-3)d.c[r*d.C+q]=v};
 const Ka=["...3...3...3...",".3.33.333.33.3.",".33333333333333".slice(0,14)+".","333533353335333","33353335333533.".slice(0,14)+"3",".3335335335333.","..33353535333..","...333535333...","....3355533....",".....11111.....",".....12221.....","......121......","...4..444..4...","..44...4...44..",".444...4...444.",".44.44.4.44.44.","....4444444....",".......4......."];
 const Yp=["..11.....",".1121....","..1221...","...1221..","....1221.","....1221.",".3...1221",  "333..1221",".3...1221","....1221.","....1221.","...1221..","..1221...",".1121....","..11....."];
 for(let k=0;k<5;k++){const c=8+Math.round(k*22.25),f=k%2;Ka.forEach((t,i)=>[...t].forEach((h,j)=>{if(h!=='.')px(c-7+j,f?22-i:4+i,+h)}))}
 for(let k=0;k<4;k++){const c=19+Math.round(k*22.25),f=k%2;Yp.forEach((t,i)=>[...t].forEach((h,j)=>{if(h!=='.')px(f?c+4-j:c-4+j,6+i,+h)}))}
 for(let k=0;k<4;k++)for(const r of[4,22]){const c=19+Math.round(k*22.25);if((k+(r>9))%2<3)[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,e])=>px(c+a+(k%2?2:-2)*(r>9?1:1)*0,r+e,a||e?2:3))}
 kenar(d,1,2,1);});

add('eli-belinde','Eli Belinde Kilim',G,'bracelet','anatolia',3,'loom',105,27,['#7b1e1c','#c2452d','#f0dfba','#1d2f55','#d99a2b','#3f6b52','#171314'],d=>{const m=52,n=13;d.all((x,y,r,q)=>0);
 const px=(q,r,v)=>{if(q>=0&&q<d.C&&r>=0&&r<d.R)d.c[r*d.C+q]=v};
 // basamaklı madalyonlar
 for(const c of[m-35,m,m+35]){d.f((x,y,r,q)=>A(q-c)<=16,(x,y,r,q)=>{const e=Math.floor(A(q-c)/2)*2+A(r-n)*1.15;return e<=11?2:e<=12.6?6:e<=14.6?4:e<=16?6:null});}
 const E=["....11.11....","...1.....1...","...11.1.11...","......1......","..1111111111.".slice(0,13),".11...1...11.",".1...111...1.",".11.11111.11.","..111111111..","....11111....","...1111111...","..111111111..","....1...1...."];
 E[4]="..111111111..";for(const c of[m-35,m,m+35])E.forEach((s,i)=>[...s].forEach((h,j)=>{if(h==='1')px(c-6+j,n-6+i,c===m?0:3)}));
 for(const c of[m-35,m,m+35])[[0,1]].forEach(()=>{px(c,n+2,4);px(c-1,n+3,4);px(c+1,n+3,4);px(c,n+4,4)});
 // aradaki koçboynuzu
 const B=["333.....333","3.33...33.3","3..3...3..3","33.3...3.33","...3...3...","...33.33...","....333....",".....3....."];
 for(const c of[m-17.5,m+17.5])for(const s of[1,-1])B.forEach((t,i)=>[...t].forEach((h,j)=>{if(h!=='.')px(Math.round(c-5+j),s>0?3+i:23-i,2)}));
 for(const c of[m-17.5,m+17.5]){d.f((x,y,r,q)=>A(q-c)+A(r-n)*1.0<=3.2,4);d.f((x,y,r,q)=>A(q-c)+A(r-n)<=1.6,5)}
 for(const s of[1,-1])B.forEach((t,i)=>[...t].forEach((h,j)=>{if(h!=='.')px(m+s*(51-i*1),n-5+j,2)}));
 // tarak kenar
 d.f((x,y,r)=>{const e=Math.min(r,d.R-1-r);return e<3},(x,y,r,q)=>{const e=Math.min(r,d.R-1-r),k=A(q-m);return e===0?6:e===1?(k%4<2?4:3):(k%4===0?6:3)});});

add('yorgan-gunlugu','Yorgan Günlüğü',G,'bracelet','geo',3,'loom',106,28,['#f4e3b5','#fd652d','#de3848','#f37e9b','#a9c04e','#2b8f8a','#1d3a6b','#ffffff','#f5b51c'],d=>{
 const T=[(a,b)=>a>b?1:0,(a,b)=>(Math.floor(a/2.7)+Math.floor(b/2.7))%2?6:7,(a,b)=>A(a-3.5)+A(b-3.5)<=3.5?(A(a-3.5)+A(b-3.5)<=1.2?8:2):3,(a,b)=>{const u=a<4?a:7-a,v=b<4?b:7-b;return u>v?5:7},(a,b)=>b%3===1?4:0,(a,b)=>HY(a-3.5,b-3.5)<=3.4?(HY(a-3.5,b-3.5)<=1.3?8:7):2,(a,b)=>(a+b)%4<2?3:7,(a,b)=>{const q=a<4,p=b<4;const u=q?a:a-4,v=p?b:b-4;return(q===p)?(u+v<4?6:8):(u>=v?6:8)},(a,b)=>(a%4===1||a%4===2)&&(b%4===1||b%4===2)?1:6,(a,b)=>A(a-3.5)<1||A(b-3.5)<1?2:0,(a,b)=>HY(a-(b<4?0:8),b)<4&&b<4?5:HY(a-4,b-4)<3.6&&b>=4?1:8];
 const M=[[0,5,1,9,3,2,6,7,10,4,8,0],[4,7,2,8,0,1,3,5,6,2,9,7],[8,3,6,4,7,10,9,0,1,5,3,2]];
 d.f((x,y,r,q)=>true,(x,y,r,q)=>{const R=r,Q=q;const i=Math.floor((R-0)/9),j=Math.floor(Q/9),b=R%9-1,a=Q%9-1;if(a<0||b<0)return(R+Q)%2?6:0;return T[M[i%3][j%12]](a,b)});});

add('murano-mozaik','Murano Mozaik',G,'bracelet','geo',3,'loom',105,27,['#14110f','#0b3c8c','#0f7d6b','#7a1f7a','#d32568','#f2a900','#f7ecd8','#58b8d8'],d=>{const c=d.cx,y=d.cy;d.all(0);
 // düzenli tohumla sıkışık daire yerleşimi
 let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;const P=[];const RR=[7.4,6.2,5,4,3,2.2];for(const r of RR)for(let t=0;t<2600;t++){const X=rn()*d.W,Y=4+rn()*(d.H-8);if(Y-r<2.6||Y+r>d.H-2.6||X-r<.6||X+r>d.W-.6)continue;if(P.every(p=>HY(p[0]-X,p[1]-Y)>=p[2]+r+1.0))P.push([X,Y,r])}
 const V=[[1,7,6,4],[4,6,5,3],[2,6,5,4],[5,4,6,1],[3,6,7,5],[7,1,6,5],[4,5,6,2]];P.forEach(([X,Y,r],i)=>{const v=V[i%7];d.el(X,Y,r,r,v[0]);if(r>2.5)d.el(X,Y,r*.72,r*.72,v[1]);if(r>3.6){if(i%2)for(let k=0;k<7;k++){const a=k*2*PI/7+i;d.el(X+r*.52*K(a),Y+r*.52*S(a),r*.17,r*.17,v[3])}d.el(X,Y,r*.42,r*.42,v[2]===v[1]?v[0]:v[2])}if(r>2.5)d.el(X,Y,r*.2+.3,r*.2+.3,v[3])});
 kenar(d,0,[5,5]);});

add('deco-gokdelen','Deco Gökdelen',G,'bracelet','geo',2,'loom',105,25,['#121417','#c9a24b','#c8ccd2','#2b3a67','#f3ead2','#0f7d6b'],d=>{const c=d.cx,b=d.H-3.4;
 d.all((x,y)=>{const u=mod(x-c+28,56)-28,a=Math.atan2(b-y,u);return Math.floor(a/PI*18)%2?3:0});
 const kule=(X0,w,h,s)=>{for(let k=0;k<3;k++){const ww=w-k*w*.27,hh=h*(.62+k*.19);d.rect(X0-ww-1.4,b-hh-1.1,X0+ww+1.4,b,0);d.rect(X0-ww,b-hh,X0+ww,b,k===1?2:1)}
  d.rect(X0-w*.46,b-h*.96,X0+w*.46,b,0);d.f((x,y,r)=>A(x-X0)<=w*.46-.1&&y>b-h*.94&&y<b&&r%2===0,4);d.ln([[X0,b-h-4],[X0,b-h]],.75,s?4:1);d.f((x,y,r)=>A(A(x-X0)-w*.8)<.8&&y>b-h*.56&&r%2===0,0)};
 for(const m of[c-56,c,c+56]){for(const s of[1,-1]){kule(m+s*22,4,11,0);kule(m+s*12.6,4.6,17,0)}kule(m,6,22.5,1)}
 for(const m of[c-28,c+28,c-84,c+84]){d.f((x,y)=>HY(x-m,y-b)<=7.6,(x,y)=>{const e=HY(x-m,y-b);return e>6?1:e>4.8?0:e>3?5:e>1.8?0:1})}
 kenar(d,1,0);d.f((x,y,r)=>r===d.R-3,1);});

add('cintemani','Çintemani',G,'bracelet','anatolia',2,'loom',105,27,['#b8261f','#fbf4e2','#14409a','#e8b02c','#14110f'],d=>{const c=d.cx,y=d.cy;d.all(0);
 const ben=(X,Y,r)=>{d.el(X,Y,r,r,1);d.el(X+.5,Y+r*.2,r*.7,r*.7,2);d.el(X+.8,Y+r*.36,r*.38,r*.38,3)};
 for(let k=-2;k<=2;k++){const X=c+k*40,s=k%2?-1:1;ben(X,y-s*6,4.7);ben(X-6.2,y+s*5,4.7);ben(X+6.2,y+s*5,4.7);d.el(X,y+s*.6,.9,.7,3)}
 for(let k=-2;k<2;k++){const X=c+20+k*40;for(const v of[-7.4,0,7.4]){const p=[[X-7,y+v+1.6],[X-3.4,y+v-1.6],[X,y+v],[X+3.4,y+v+1.6],[X+7,y+v-1.6]];d.cur(p,1.95,4,1.95);d.cur(p,1.1,3,1.1)}}
 kenar(d,4,[3,2],4);});

add('saksagan','Saksağan ve Böğürtlen',G,'bracelet','animal',3,'loom',105,27,['#f6ead2','#17152a','#2a5fa8','#fffdf6','#6d1b4e','#b53a7c','#4b7a48','#9bb868','#c9973a'],d=>{const c=d.cx,y=d.cy;d.all(0);
 const bog=(X,Y,r)=>{for(const[a,b]of[[0,-.9],[-.85,-.35],[.85,-.35],[-.5,.55],[.5,.55],[0,0],[0,1.25]])d.el(X+a*r*.62,Y+b*r*.62,r*.46,r*.44,4);d.el(X-r*.4,Y-r*.4,.8,.66,5);d.el(X+r*.4,Y+r*.3,.8,.66,5);d.leaf(X,Y-r*.7,-2.4,3.2,1,6);d.leaf(X,Y-r*.7,-.7,3.2,1,6)};
 for(const s of[1,-1]){const X=u=>c+s*u,an=a=>s>0?a:PI-a;
  d.cur([[X(0),y+9.6],[X(16),y+10],[X(30),y+7.6],[X(44),y+9.6],[X(58),y+3],[X(70),y-3],[X(84),y+2]],.95,8);
  d.cur([[X(48),y+8],[X(54),y-3],[X(48),y-9]],.7,8);d.cur([[X(66),y-1],[X(72),y+7],[X(79),y+9]],.7,8);
  [[10,10,-.7,8],[42,9,-1.9,9],[50,2,-.2,8],[52,-5,-.4,9],[49,-8,3.3,8],[62,1,-1.3,8],[64,0,1.1,9],[74,-2,-.8,8],[77,8,-.6,8],[82,1,.9,7],[57,3,1.2,9]].forEach(([u,v,a,l],i)=>{d.leaf(X(u),y+v,an(a),l,2.3,i%2?7:6,.75);d.ln([[X(u),y+v],[X(u)+l*.7*K(an(a)),y+v+l*.7*S(an(a))]],.4,i%2?6:7)});
  bog(X(45),y-5,3.7);bog(X(70),y+8.4,3.6);bog(X(59),y-7.6,3.4);bog(X(80),y-7,3.4);bog(X(3.6)-s*3.6*(s>0?0:0),y+4,.0001);
  // saksağan: merkeze bakar
  const P=u=>X(u);d.leaf(P(23),y+1,an(.42),22,2.3,2,.55);d.leaf(P(23),y+1.6,an(.5),18,1.3,1,.55);d.el(P(18),y-.5,8,5,1,s*.42);d.el(P(17),y+2.8,5.4,2.9,3,s*.42);d.el(P(11),y-6.2,4,3.6,1);d.leaf(P(16),y-3.4,an(.42),12,2.5,2,.55);d.el(P(17.6),y-2.6,3,1.3,3,s*.42);d.poly([[P(8),y-7.6],[P(8),y-4.8],[P(2.4),y-5.2]],8);d.el(P(10),y-6.8,.85,.7,3);d.ln([[P(17),y+5],[P(16.4),y+9.6]],.6,8);d.ln([[P(20),y+5],[P(20),y+9]],.6,8)}
 bog(c,y+3.4,3.9);kenar(d,1,[8,0]);});

add('yaban-cicegi','Yaban Çiçeği Şeridi',N,'bracelet','garden',2,'loom',105,15,['#fbf3e0','#fd652d','#de3848','#f37e9b','#6c8f3c','#a9c04e','#3a5bb0','#f5b51c','#8a5cb8'],d=>{const y=d.cy;d.all(0);const f=x=>y+3.4*S(x*2*PI/42);
 d.f((X,Y)=>A(Y-f(X))<.78,4);const V=[[2,7],[6,0],[1,7],[8,7],[3,0],[7,2],[6,7],[2,0]];for(let k=0;k<8;k++){const X=10.5+k*21,s=k%2?-1:1,Y=y-s*2.1;d.ln([[X,f(X)],[X,Y]],.6,4);d.leaf(X-7,f(X-7),k%2?.9:-.9,6.5,1.5,5);d.leaf(X+7,f(X+7),k%2?2.2:-2.2,6.5,1.5,4);const v=V[k];
  if(k%4===1){for(let j=0;j<8;j++)d.leaf(X,Y,j*PI/4,5.6,1.1,v[0],1);d.el(X,Y,1.7,1.6,7)}else if(k%4===2){d.poly([[X-4.6,Y-s*3.6],[X-2,Y-s*1.6],[X,Y-s*4.6],[X+2,Y-s*1.6],[X+4.6,Y-s*3.6],[X+3.4,Y+s*2.4],[X,Y+s*4],[X-3.4,Y+s*2.4]],v[0]);d.el(X,Y+s*.4,1.5,1.4,v[1])}else cicek(d,X,Y,5.6,5,v[0],null,v[1],s*-PI/2,.52)}
 kenar(d,4);});

add('yilan-pulu','Yılan Pulu',N,'bracelet','animal',3,'peyote',129,11,['#1f2a17','#4f6a2c','#a9b84f','#d9b35b','#f3e9c9','#b3261e'],d=>{const y=d.cy,W=d.W;
 const h=x=>x<26?(x<13?8.6*Math.pow(Math.max(0,(x+1)/14),.5):8.6-(1-K((x-13)/13*PI))*.9):x>W-46?6.9*Math.pow(Math.max(0,(W-x)/46),.62)+.8:6.8+1.8*Math.min(1,(x-26)/16)*Math.min(1,Math.max(0,(W-46-x)/16));
 d.f((x,Y)=>A(Y-y)<=h(x),(x,Y)=>{const u=mod(x-26,14)-7,e=A(u)/7+A(Y-y)/8.4;return e<.24?4:e<.44?3:e<.6?0:e<.84?2:e<.97?1:0});
 d.f((x,Y)=>x<23&&A(Y-y)<=h(x),(x,Y)=>A(Y-y)<1.1&&x>5?3:1);d.f((x,Y)=>x<23&&A(Y-y)<=h(x)&&A(Y-y)>h(x)-1.7,0);d.f((x,Y)=>x>=21.5&&x<23.4&&A(Y-y)<=h(x),3);d.el(11,y-4.2,1.7,1.5,3);d.el(11,y+4.2,1.7,1.5,3);d.el(11,y-4.2,.8,.7,0);d.el(11,y+4.2,.8,.7,0);
 [[15.6,2.6],[18.6,3.4]].forEach(([x,v])=>{d.el(x,y-v,1,1,2);d.el(x,y+v,1,1,2)});});

add('yuzu-dali','Yuzu Dalı',N,'bracelet','nature',2,'loom',105,17,['#f7f1df','#f5b51c','#fbdc6a','#e08a1a','#3f6b34','#8fae4a','#ffffff','#6b4a2b'],d=>{const y=d.cy;d.all(0);const f=x=>y+2.6*S(x*2*PI/56);d.f((X,Y)=>A(Y-f(X))<.8,7);
 for(let k=0;k<12;k++){const X=4+k*14.6,u=k%2?-1:1;d.leaf(X,f(X),u*.75,10,2.4,k%2?5:4,.8);d.leaf(X+3,f(X+3),-u*2.3,9,2.1,k%2?4:5,.8)}
 for(let k=0;k<6;k++){const X=14+k*28,Y=y+(k%2?1.4:-1.4);if(k%2===0){d.el(X,Y,7.6,7.4,3);d.el(X,Y,6.6,6.5,1);d.el(X,Y,5.7,5.5,6);d.f((x,z)=>{const e=HY(x-X,z-Y),a=mod(Math.atan2(z-Y,x-X)+PI/8,PI/4)-PI/8;return e<=5&&e>.9&&A(a)*e>-1&&A(A(a)*e-0)<e*.3},2);d.el(X,Y,.8,.7,6)}else{d.el(X,Y,7,6.8,3);d.el(X-.5,Y-.6,6.1,5.8,1);d.el(X-2.2,Y-2.4,2.3,1.8,2);d.el(X+2,Y+1.8,.8,.66,3);d.el(X+3.4,Y-1.6,.8,.66,3);d.el(X-1.6,Y+3,.8,.66,3);d.leaf(X,Y-5.4,-.4,6,1.6,4)}}
 for(let k=0;k<5;k++){const X=28+k*28,Y=f(28+k*28)+(k%2?-1:1);for(let j=0;j<5;j++){const a=j*2*PI/5-PI/2;d.leaf(X,Y,a,5.6,2.2,4,1.1)}cicek(d,X,Y,4.9,5,6,null,1,-PI/2,.42)}
 kenar(d,4);});

add('neon-ekose','Neon Ekose',N,'bracelet','geo',2,'loom',105,17,['#fbfaf4','#8db8ea','#1746a2','#e8432f','#f3e021','#0f1a3a'],d=>{
 d.all((x,y,r,q)=>{const u=A(mod(q-52+8,16)-8),v=A(r-8),a=u<=3,b=v<=3;return u===8&&v===6||u===0&&v===0?5:u===8||v===6?3:u===0||v===0?4:a&&b?2:a||b?1:0});kenar(d,5);});

module.exports={L,kus,kenar};
