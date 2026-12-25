const{D,PI}=require('./motor.js');const{cicek,sakayik}=require('./kupe.js');const S=Math.sin,K=Math.cos,A=Math.abs,HY=Math.hypot;
const L=[];const add=(id,name,tur,acc,col,lvl,st,C,R,hex,fn)=>L.push({id,name,tur,acc,col,lvl,stitch:st,C,R,hex,fn});
const mod=(a,n)=>((a%n)+n)%n;const no=(d,r,q)=>A(Math.round(q-(d.C-1)/2+(r%2?.5:0)));
const cer=(d,m,t,v)=>d.f((x,y)=>m(x,y)&&!(m(x-t,y)&&m(x+t,y)&&m(x,y-t*1.1)&&m(x,y+t*1.1)),v);
add('kirkyama-cift','Kırkyama Baklava','Saçaklı küpe','earring','geo',2,'brick',27,70,['#f4e3b5','#fd652d','#de3848','#f37e9b','#a9c04e','#1746a2','#f5c518','#1d2238','#2b8f8a'],d=>{const c=d.cx,y0=27,m=(x,y)=>A(x-c)/21.4+A(y-y0)/27<=1;
 d.f(m,(x,y)=>{const u=((x-c)/21.4+(y-y0)/27+1)*2,v=((y-y0)/27-(x-c)/21.4+1)*2,i=Math.min(3,Math.floor(u)),j=Math.min(3,Math.floor(v)),a=u-i,b=v-j,k=(i*3+j*5+(i*j))%8;
  switch(k){case 0:return a>b?1:0;case 1:return HY(a-.5,b-.5)<.24?6:2;case 2:return Math.floor(a*3)%2?5:0;case 3:return Math.min(a,b,1-a,1-b)<.27?3:0;case 4:return(a<.5)===(b<.5)?8:6;case 5:return A(a-.5)<.17||A(b-.5)<.17?1:5;case 6:return a+b>1?4:3;default:return Math.floor(b*3)%2?2:0}});
 d.f((x,y)=>{if(!m(x,y))return false;const u=((x-c)/21.4+(y-y0)/27+1)*2,v=((y-y0)/27-(x-c)/21.4+1)*2;return A(u-Math.round(u))<.085||A(v-Math.round(v))<.085},(x,y,r)=>7);
 const V=[2,6,5,3,8,1,4];d.f((x,y,r,q)=>A(x-c)<=17.8&&y>y0+27*(1-A(x-c)/21.4)-.6&&y<=88-A(x-c)*.95&&d.c[r*d.C+q]<0,(x,y,r,q)=>{const n=no(d,r,q),t=88-A(x-c)*.95-y;return t<1.4?7:t<7?V[Math.floor(n/2)%7]:t<8.4?7:n%2?0:V[Math.floor(n/2)%7]});});

add('yusufcuk-madalyon','Yusufçuk Madalyon','Kolye ucu','pendant','nature',3,'brick',35,70,['#0b2540','#1f5fa0','#3ab0a2','#a6e0dc','#f2ead6','#c9a24b','#5c8f4f','#101a24'],d=>{const c=d.cx,y0=33,m=(x,y)=>HY((x-c)/27.4,(y-y0)/32.6)<=1;d.f(m,0);
 // su ve iki yanda sazlar (simetrik)
 d.f((x,y)=>m(x,y)&&y>51,(x,y,r)=>r%3===0?2:1);d.cur([[c-13,62],[c-14,54],[c-15,47]],.8,6);d.cur([[c-8,62],[c-8.6,56],[c-9.4,51]],.8,6);d.leaf(c-11,61,-1.95,16,1.3,6,.7);d.el(c-15,44.6,1.6,3.6,5);d.el(c-9.6,49.4,1.5,3.2,5);
 [[c-6,8.6],[c-14,13.4]].forEach(([x,y])=>d.el(x,y,.85,.7,4));
 // kanatlar: üst çift uzun, alt çift kısa; arada zemin görünür
 const kan=(Y,a,l,w)=>{const X=c-1,k=K(a),s=S(a);d.leaf(X,Y,a,l,w,3,1.5);d.f((x,y)=>{const u=(x-X)*k+(y-Y)*s,t=-(x-X)*s+(y-Y)*k;return u>5&&u<l*.95&&A(t)<w-1&&(A(t+.2)<.62||A(mod(u,5.2)-2.6)<.75)},2,3);d.el(X+k*l*.87,Y+s*l*.87,1.7,1.3,5)};
 kan(21.5,PI+.2,24.4,4.3);kan(26.4,PI-.3,21.6,4.3);
 // gövde
 d.el(c,23.4,3.4,5.6,2);d.el(c,23.4,1.7,3.8,5);d.rect(c-1.7,28,c+1.7,47.6,2);for(let k=0;k<5;k++)d.rect(c-1.7,30.8+k*3.9,c+1.7,32.2+k*3.9,5);d.el(c,48.6,2.5,1.7,5);d.el(c,16.4,3,2.4,4);d.el(c-2.9,15.4,1.9,1.9,5);d.mir();d.f((x,y)=>A(x-c)<1&&y>14&&y<18,4);d.f((x,y)=>!m(x,y),-1);
 d.f((x,y)=>{const e=HY((x-c)/27.4,(y-y0)/32.6);return e<=1&&e>.935},5);
 d.f((x,y,r,q)=>A(x-c)<=13.2&&y>y0+32.6*Math.sqrt(1-((x-c)/27.4)**2)-.6&&y<=88-A(x-c)*1.2,(x,y,r,q)=>{const t=88-A(x-c)*1.2-y,n=no(d,r,q);return t<1.4?5:t<5?4:t<10?3:t<15?(n%2?3:2):n%2?2:1});});

add('nar-kesiti','Nar Kesiti','Kolye ucu','pendant','nature',3,'brick',31,66,['#8a1430','#b3122e','#e0434f','#f7a7a0','#f7e6cd','#d9b35b','#4a0d22','#5d7a3a'],d=>{const c=d.cx,y0=33;
 d.poly([[c-4.6,14],[c-7.4,3],[c-3,7.4],[c,1.6],[c+3,7.4],[c+7.4,3],[c+4.6,14]],1);d.poly([[c-2.6,13],[c-4.4,7.4],[c-1.8,9.6],[c,6],[c+1.8,9.6],[c+4.4,7.4],[c+2.6,13]],5);
 d.el(c,y0,22.8,22.5,6);d.el(c,y0,21.4,21,1);d.f((x,y)=>HY((x-c+7)/21.4,(y-y0+6)/21)>1&&HY((x-c)/21.4,(y-y0)/21)<=1,0);
 const kes=(x,y)=>HY((x-c)/17.6,(y-y0-.6)/17.2)<=1;d.f(kes,4);
 // altı odacık, içleri nar tanesi
 for(let k=0;k<6;k++){const a=k*PI/3-PI/2;for(const[r,da]of[[14,-.33],[14,0],[14,.33],[10.3,-.27],[10.3,.27],[6.6,0]]){const X=c+r*K(a+da),Y=y0+.6+r*.97*S(a+da);d.el(X,Y,2.05,1.9,(k+Math.round(da*9))%2?2:1)}for(const[r,da]of[[14,-.33],[14,.33],[10.3,.27],[6.6,0]]){d.el(c+r*K(a+da)-.6,y0+.2+r*.97*S(a+da),.85,.7,3)}}
 d.el(c,y0+.6,2,1.9,5);d.leaf(c+4,13.4,-.15,14,2.7,7,.7);d.leaf(c-4,13.4,PI+.15,14,2.7,7,.7);
 d.f((x,y,r,q)=>A(x-c)<=14.2&&y>y0+22.5*Math.sqrt(1-((x-c)/22.8)**2)-1&&y<=85-A(x-c)*1.35,(x,y,r,q)=>{const t=85-A(x-c)*1.35-y,n=no(d,r,q);return t<1.4?5:t<6?(n%2?3:4):t<13?(n%2?2:3):t<20?(n%2?1:2):n%2?0:1});});

add('kurbaga-prens','Kurbağa Prens','Anahtarlık','keychain','animal',2,'brick',29,60,['#24431f','#6f9a3a','#a9cf55','#e6efb0','#f5c84b','#d6455a','#16181a','#ffffff','#2f7f79'],d=>{const c=d.cx;
 d.ring(c,4,4,1.9,4);d.f((x,y)=>A(x-c)<=2.6&&y>6.6&&y<11,4);
 d.poly([[c-9.6,20],[c-11.4,8.6],[c-3.6,15],[c,7.4],[c+3.6,15],[c+11.4,8.6],[c+9.6,20]],4);d.f((x,y)=>A(x-c)<9.6&&y>17&&y<19.6,5);[[c-10.2,10],[c,8.6],[c+10.2,10]].forEach(([x,y])=>d.el(x,y,1.5,1.2,5));
 d.el(c,34,21.6,14.5,0);d.el(c-10.6,22.4,7.2,6.8,0);d.el(c+10.6,22.4,7.2,6.8,0);d.el(c,34,20.2,13.2,2);d.el(c-10.6,22.4,5.9,5.6,2);d.el(c+10.6,22.4,5.9,5.6,2);d.el(c,39,13,7.4,3);
 for(const s of[1,-1]){d.el(c+s*10.6,22.4,4.1,4,7);d.el(c+s*10,22.8,2.5,2.7,6);d.el(c+s*9.2,21.6,.9,.7,7);d.el(c+s*14.4,35,2.7,1.9,5);d.el(c+s*1.9,31,.8,.7,0)}
 d.cur([[c-11.5,36],[c-6,40],[c,41.2],[c+6,40],[c+11.5,36]],.8,0);
 d.el(c,54.4,16,8.4,0);d.el(c,54,14.6,7.4,1);d.el(c,54.6,8.4,6.2,3);for(const s of[1,-1]){d.el(c+s*15,57,6.2,5,0);d.el(c+s*15,56.8,4.9,3.9,2);for(const u of[-3.2,0,3.2])d.el(c+s*5.6+u*.8,60.6,1.4,1.7,2)}
 d.f((x,y)=>HY((x-c)/22.4,(y-64)/5.4)<=1&&y>59.5,(x,y)=>A(S((x-c)*.42))<.25?3:8);
 });

add('goblen-papagan','Goblen Papağan','Ayraç','bookmark','animal',3,'brick',31,132,['#1b2b3f','#de3848','#fd652d','#f5b51c','#1746a2','#3ab0a2','#f4e3b5','#4d7a4c','#a4c06a','#7a4a26','#f0909c','#14110f'],d=>{const c=d.cx,B=142,m=(x,y)=>A(x-c)<=24.2&&y<=B&&(y>=20||HY((x-c)/24.2,(y-20)/20)<=1);d.f(m,0);
 d.cur([[c+13,140],[c+10,112],[c+14,84],[c+9,64],[c-6,60],[c-18,63]],1.9,9,1.2);d.cur([[c+13,86],[c+17,66],[c+12,40],[c+15,20]],1.3,9,.8);
 [[c+12,40,-2.5,11],[c+15.6,55,-.4,8],[c+14,25,-2.3,11],[c+15,20,-1.3,9],[c+13,33,-.5,9],[c-16,63,2.4,10],[c+13,78,-.4,10],[c+12,95,-2.8,12],[c+11,104,-.4,11],[c+10.6,112,-2.7,11],[c+12,86,-2.8,10]].forEach(([x,y,a,l],i)=>{d.leaf(x,y,a,l,2.8,i%2?8:7,.8);d.ln([[x,y],[x+l*.7*K(a),y+l*.7*S(a)]],.4,i%2?7:8)});
 // papağan
 const X=c-5;for(const[a,l,v,w]of[[1.72,44,4,2.6],[1.5,47,1,2.6],[1.6,36,2,2]])d.leaf(X+1,58,a,l,w,v,.6);
 d.cur([[X,27],[X-1,40],[X+1,58]],7.8,1,4.2);d.el(X-1,24,8.2,8,1);d.leaf(X+5,32,1.62,34,6,3,.55);d.leaf(X+5.6,38,1.62,31,5.4,5,.55);d.leaf(X+6,43,1.62,29,4.4,4,.6);for(const k of[50,56,62])d.ln([[X+3.5,k],[X+8.4,k-2.6]],.5,5);
 d.el(X-4.6,24,4.6,4.8,6);for(const k of[21.4,26.6])d.ln([[X-8,k],[X-3,k]],.4,10);d.el(X-4.2,22.8,1.3,1.2,11);d.cur([[X-8,20.6],[X-12,23.6],[X-11.6,29]],2.4,11,.8);d.el(X-8,28,1.8,1.6,11);d.leaf(X+2,17,-1.1,7,1.8,2,.7);
 d.ln([[X-3,60],[X-3,63.4]],1.1,3);d.ln([[X+2,60],[X+2,63]],1.1,3);
 // alt çiçek yığını
 sakayik(d,c-7,124,12.4,[1,10,10,6,3]);cicek(d,c+12.4,132,8.6,5,3,2,1,.2,.5);cicek(d,c+13,117,6.6,6,5,6,3,.2,.5);cicek(d,c-15,108,6.4,5,6,10,3,.4,.5);d.leaf(c-17,137,-2.4,8,2.4,8);d.leaf(c+3,138,-1.1,10,2.4,7);d.leaf(c+3,112,-1.9,10,2.4,8);cicek(d,c+2,107,4.6,5,2,null,3,.3,.5);
 d.f((x,y)=>!m(x,y),-1);cer(d,m,3.2,6);cer(d,m,1.6,3);
 d.f((x,y,r,q)=>A(x-c)<=14.6&&y>B&&y<=B+29-A(x-c)*1.1,(x,y,r,q)=>{const n=no(d,r,q),u=(y-B)/(29-A(x-c)*1.1);return u>.92?3:[1,2,5,4,3][n%5]});});

add('kutuphane-penceresi','Kütüphane Penceresi','Ayraç','bookmark','night',3,'brick',31,140,['#14110f','#0b2a6b','#1f5fb8','#f2c94c','#fbf1cf','#0f7d5b','#7fc27a','#7a1f7a','#d32568','#6fc3dd','#f08a24'],d=>{const c=d.cx,B=156,m=(x,y)=>A(x-c)<=24.2&&y<=B&&(y>=36||(HY(x-c-13,y-36)<=37.3&&HY(x-c+13,y-36)<=37.3));d.f(m,0);const ic=(x,y,t)=>m(x-t,y)&&m(x+t,y)&&m(x,y-t*1.3);
 // gökyüzü camları
 d.f((x,y)=>ic(x,y,2.4)&&y<104,(x,y)=>{const a=Math.atan2(y-40,x-c+1),e=HY(x-c+1,y-40);const g=e<17?2:1;return e>17&&e<66&&A(mod(a+.2,PI/6)-PI/12)>PI/12-.62/e*1.15?0:A(e-17)<.9||A(e-38)<.85||A(e-58)<.85?0:e>58?1:e>38?1:g});
 d.el(c-1,40,12.4,12.4,3);d.el(c+4,37.6,10.6,10.6,2);d.el(c+5.4,38.4,1.7,1.7,4);
 [[c-12,22,1.9],[c+11,21,1.9],[c-1,13,1.9],[c+15,60,1.9],[c-14.6,64,1.9],[c+2,69,2.2],[c+9,88,1.7]].forEach(([x,y,r])=>{d.f((X,Y)=>A(X-x)/r+A(Y-y)/(r*1.5)<=1,4)});
 // sarmaşık
 for(const s of[1,-1]){const p=[];for(let k=0;k<=8;k++)p.push([c+s*(17.8+2*S(k*1.6+(s>0?0:1.4))),103-k*(s>0?7.4:6)]);d.cur(p,.8,5);p.forEach(([x,y],k)=>{if(k)[[-s*.0+(k%2?-.6:-2.5)]].forEach(([a])=>{d.leaf(x,y,a,6.6,2.3,0,.7);d.leaf(x,y,a,6,1.8,k%3?6:5,.7)})})}
 // raf: kitap sırtları
 d.f((x,y)=>ic(x,y,1.6)&&y>=102&&y<=B-1.6,0);let x=c-22;const bk=[[4.8,24,8,3],[3.2,20,5,4],[4.8,26,2,3],[3.2,22,10,4],[6.4,25,7,3],[3.2,19,9,1],[4.8,23,8,4],[4.8,26,5,3],[3.2,21,3,8],[4.8,24,2,4]];
 for(const[w,h,v,z]of bk){d.f((X,Y)=>X>=x+.3&&X<x+w-.6&&Y>130-h&&Y<129,v);d.f((X,Y)=>X>=x+.3&&X<x+w-.6&&(A(Y-(133-h))<.7||A(Y-(136-h))<.7||A(Y-125)<.7),z);x+=w}
 d.f((x,y)=>A(x-c)<=22.6&&y>=129.4&&y<=131.8,3);
 // alt geometrik cam
 d.f((x,y)=>A(x-c)<=21.8&&y>133.4&&y<154,(x,y)=>{const u=mod(x-c+7.27,14.54)-7.27,t=A(u)/7.27+A(y-143.7)/10.2;const s=Math.round((x-c)/14.54);return A(t-1)<.12?0:t<1?(t<.42?4:t<.55?0:[8,3,8][s+1]??8):(y<143.7?9:7)});
 d.f((x,y)=>!m(x,y),-1);cer(d,m,1.5,3);d.f((x,y,r,q)=>A(x-c)<=11&&y>B&&y<=B+20-A(x-c)*.9,(x,y,r,q)=>{const n=no(d,r,q),u=(y-B)/(20-A(x-c)*.9);return u>.88?3:[2,7,8,5][n%4]});});

add('halk-nakisi','Halk Nakışı Hayat Ağacı','Ayraç','bookmark','anatolia',3,'brick',31,120,['#fbf4e4','#d7372b','#1746a2','#f5c518','#2f7d4f','#14223f','#f08aa0'],d=>{const c=d.cx,B=140,m=(x,y)=>A(x-c)<=24.2&&y>=.4&&y<=B;d.f(m,0);
 const lal=(x,y,z,v,w)=>{d.leaf(x,y,-PI/2-.5,11*z,2.7*z,v,.75);d.leaf(x,y,-PI/2+.5,11*z,2.7*z,v,.75);d.leaf(x,y,-PI/2,10.4*z,2.5*z,w,.8);d.el(x,y-1,2.8*z,1.8*z,v)};
 const kal=(x,y,z,v)=>{d.el(x-2.5*z,y,3*z,2.9*z,v);d.el(x+2.5*z,y,3*z,2.9*z,v);d.poly([[x-5.3*z,y+1*z],[x+5.3*z,y+1*z],[x,y+7.4*z]],v)};
 // vazo ve ağaç
 d.poly([[c-7.6,112],[c+7.6,112],[c+10.6,122],[c+5,131],[c-5,131],[c-10.6,122]],2);d.rect(c-9,109.4,c+9,112.4,5);d.rect(c-7,130.4,c+7,132.6,5);kal(c,117.6,1.05,3);d.el(c-7.4,121,1.2,1.2,0);d.el(c+7.4,121,1.2,1.2,0);
 d.ln([[c,110],[c,24]],1.0,4);for(const[y,w,h]of[[100,16,13],[78,15.4,12],[56,14.6,11]]){d.cur([[c,y],[c-w*.7,y-1.5],[c-w,y-h]],.85,4);d.leaf(c-w*.45,y-1,2.4,7,1.8,4,.8);d.leaf(c-3,y-6,-2.6,8,1.9,4,.8)}
 lal(c-16,87.6,.95,1,3);lal(c-15.4,43.6,.92,1,3);
 cicek(d,c-14.6,63,7,8,2,null,3,0,.4);
 // kuşlar
 const X=c-11,Y=26;d.leaf(X-3,Y+1,2.5,12,2.4,2,.6);d.leaf(X-3,Y+2,2.05,11,2,1,.6);d.el(X,Y,6.4,4.6,1,-.35);d.el(X+5,Y-5,3.3,3.1,1);d.poly([[X+7.4,Y-6.6],[X+7.4,Y-3.6],[X+11,Y-4.8]],3);d.el(X+5.4,Y-5.6,.9,.8,0);d.leaf(X+2.6,Y-1,2.75,9.5,2.3,3,.6);d.leaf(X+2,Y-.6,2.75,6,1,2,.6);[[-1.9,5],[-1.5,5],[-1.1,5]].forEach(([a,l])=>d.leaf(X+5,Y-7.4,a,l,.9,2,.8));d.ln([[X+1,Y+4],[X+1,Y+9]],.6,5);d.cur([[X-5,Y+9.6],[X+3,Y+8.8],[c,Y+12]],.8,4);
 d.mir();lal(c,25,1.25,2,3);cicek(d,c,69,6.6,8,1,6,3,0,.42);cicek(d,c,91,5.6,8,2,null,3,0,.42);cicek(d,c,48,5.4,8,6,1,3,0,.42);
 // dişli kenar
 d.f((x,y)=>m(x,y)&&(A(x-c)>19.6||y<5.6||y>B-5.6),(x,y,r,q)=>{const e=Math.min(24.4-A(x-c),y,B-y);const z=A(x-c)>19.6&&y>5.6&&y<B-5.6?mod(y,5.2)/5.2:mod(A(x-c),6.4)/6.4;return e<1.7?5:A(z-.5)*7<e-1.3?0:1});
 d.f((x,y,r,q)=>A(x-c)<=16&&y>B&&y<=B+16+(no(d,r,q)%2?0:-3),(x,y,r,q)=>{const n=no(d,r,q),e=B+16+(n%2?0:-3)-y;return e<1.4?3:n%2?1:2});});
module.exports={L};
