const{PI,spl,S,K,A,HY,mod,no,liste,kemer,oval,cer,kirp,sacak,altOval,kenar,px,bas,yildiz8}=require('./ortak.js');const{L,add}=liste();
const hucre=(d,fn)=>{for(let r=0;r<d.R;r++)for(let q=0;q<d.C;q++){const v=fn(q,r);if(v!=null)px(d,q,r,v)}};
const BOYNUZ=['..111...111..','.11111.11111.','11...111...11','11.2.111.2.11','11.11.1.11.11','.111..1..111.','......1......','....11111....','...1123211...','....11111....','......1......'];
add('kocboynuzu-bordur','Koçboynuzu Bordür','Bileklik','bracelet','anatolia',1,'loom',105,17,['#8e2323','#efe3c8','#d9a13b','#1f2f56','#2a1c18'],d=>{hucre(d,(q,r)=>{const t=Math.floor(q/15),k=mod(q,15);return k===0||k===14?4:t%2?3:0});
 for(let t=0;t<7;t++){bas(d,BOYNUZ,t*15+1,3,0,t%2);for(const r of[3,5,7,9,11,13]){px(d,t*15,r,2);px(d,t*15+14,r,2)}}kenar(d,4,[2,2,0,0])});

add('bereket-madalyonu','Bereket Madalyonu','Kolye ucu','pendant','anatolia',2,'brick',31,66,['#efe3c8','#8e2323','#1f2f56','#d9a13b','#4e6b3a','#2a1c18'],d=>{const c=d.cx,y=33,m=(X,Y)=>A(X-c)+Math.max(0,A(Y-y)-20)*1.5<=23.8&&A(Y-y)<=32;d.f(m,0);
 for(const s of[1,-1]){d.cur([[c,y+s*8],[c-1,y+s*17],[c-7,y+s*22],[c-13,y+s*18],[c-11.5,y+s*12.5],[c-7.6,y+s*14.6]],2.1,1,1.6);d.poly([[c-3.4,y+s*25],[c,y+s*20.6],[c+3.4,y+s*25],[c,y+s*29]],3)}
 // eli belinde: yanlarda
 d.poly([[c-22,y-7],[c-12,y],[c-22,y+7]],2);d.cur([[c-13,y-1],[c-15,y-9],[c-20,y-10.6]],1.3,2);d.cur([[c-13,y+1],[c-15,y+9],[c-20,y+10.6]],1.3,2);d.poly([[c-21,y-3],[c-16.6,y],[c-21,y+3]],3);
 d.mir();d.f((X,Y)=>A(X-c)/10+A(Y-y)/11<=1,5);d.f((X,Y)=>A(X-c)/8.4+A(Y-y)/9.4<=1,(X,Y)=>(X<c)===(Y<y)?1:3);d.f((X,Y)=>A(X-c)/3.6+A(Y-y)/4<=1,0);d.f((X,Y)=>A(X-c)/1.7+A(Y-y)/1.8<=1,2);
 cer(d,m,3.3,3);cer(d,m,1.7,5);sacak(d,x=>y+20+Math.min(12,(23.8-A(x-c))/1.5)-1,12.9,24,1.1,(t,k,u)=>t<1.4?5:t<5?3:k%3===0?2:k%3===1?1:4)});

add('akrep-muhafiz','Akrep Muhafız','Saçaklı küpe','earring','anatolia',2,'brick',27,70,['#f0e2c2','#1c1a20','#a72a26','#d9a13b','#245a63'],d=>{const c=d.cx,y=33,m=(X,Y)=>A(X-c)<=20.9&&Y>=1&&Y<=62-A(X-c)*.5&&Y>=1+Math.max(0,A(X-c)-9)*.9;d.f(m,0);
 for(const[a,b]of[[-6,-11],[0,-14],[6,-12]]){d.ln([[c-5,y+a*.7],[c+b,y+a],[c+b-1,y+a+5]],1,1)}
 d.cur([[c-3,y-9],[c-10,y-13],[c-11,y-20],[c-7,y-24]],1.7,1,1.3);d.ln([[c-10.8,y-19],[c-5.6,y-19.6]],.9,1);d.mir();
 d.f((X,Y)=>{const u=Math.floor(A(X-c)/1.65)*1.65,v=Math.floor(A(Y-y)/2.7)*2.7;return u/8.6+v/13.6<=1},1);d.f((X,Y)=>{const u=Math.floor(A(X-c)/1.65)*1.65,v=Math.floor(A(Y-y)/2.7)*2.7;return u/6+v/10<=1},2);d.f((X,Y)=>A(X-c)/4.4+A(Y-y)/6<=1,3);d.f((X,Y)=>A(X-c)/2+A(Y-y)/2.8<=1,1);
 d.cur([[c,y+11],[c,y+19],[c+6,y+22],[c+9,y+17],[c+5,y+15]],1.7,1,1);d.poly([[c+6,y+12.6],[c+6,y+17.4],[c+1.6,y+15]],2);
 cer(d,m,3.4,4);cer(d,m,1.7,3);sacak(d,x=>60.6-A(x-c)*.5,16.2,28,.95,(t,k,u)=>t<1.4?3:t<5?2:k%2?4:1)});

add('pitrak-tarlasi','Pıtrak Tarlası','Bileklik','bracelet','anatolia',1,'loom',105,21,['#1f2f56','#efe3c8','#c0392b','#d9a13b','#2f7a6b','#1a1410'],d=>{hucre(d,(q,r)=>{const x=A(mod(q,21)-10),y=A(r-10),e=x+y,t=Math.floor(q/21)%2;
 if(e<=1)return 5;if(e<=3)return 3;if(e<=5)return t?4:2;if(e===6)return 1;if((x===0||y===0)&&e<=9)return 1;if(x===y&&e<=12)return 1;if(e<=10&&A(x-y)===3&&e>6&&(x>y))return 3;if(e<=8&&A(x-y)===2&&e>6)return 3;
 const X=mod(q+10,21)-10,a=A(X);if(a+y===0)return 3;if((a===0||y===0)&&a+y<=2)return 2;return 0});kenar(d,5,[3,3,2])});

add('su-yolu','Su Yolu','Bileklik','bracelet','anatolia',1,'loom',105,17,['#f3efe0','#0f3f73','#2a86b8','#8fd0dc','#d9a13b'],d=>{const Y=[];for(let q=-21;q<126;q++)for(let r=0;r<17;r++){const k=mod(q,21);if((r===4&&k<=10)||(r===12&&k>=10)||(k===10&&r>=4&&r<=12)||(k===0&&r>=4&&r<=12)||(r===8&&(k>=4&&k<=6||k>=14&&k<=16))&&0)Y.push([q,r])}
 hucre(d,(q,r)=>{let m=9;for(const[a,b]of Y)m=Math.min(m,Math.max(A(a-q),A(b-r)));if(m<=2)return m===0?3:m===1?2:1;const k=mod(q,21);const e=A(k-5)+A(r-9),f=A(k-15.5)+A(r-7);if(e<=1||f<=1.5)return 4;return 0});kenar(d,1)});

add('kurt-izi','Kurt İzi','İnce bileklik','bracelet','anatolia',1,'loom',105,15,['#efe3c8','#2a1c18','#b3262b','#c98f2f'],d=>{const T=['111111111111111','.1111111111111.','..11.11111.11..','...1.11311.1...','.....11111.....','......111......'];d.all(0);
 for(let t=0;t<7;t++){bas(d,T,t*15,0);bas(d,T,t*15,9,0,1)}hucre(d,(q,r)=>{const k=mod(q,15);if(r===7)return k===0||k===14||k===7?3:2;if((r===6||r===8)&&(k<=1||k>=13))return 2;if((r===5||r===9)&&(k===0||k===14))return 2})},);

add('sac-bagi','Saç Bağı','Uzun küpe','earring','anatolia',2,'brick',19,86,['#2a1c18','#b3262b','#d9a13b','#efe3c8','#1f5f6b','#e07b39'],d=>{const c=d.cx,V=[1,3,4];d.f((X,Y)=>A(X-c)<=10&&Y>=8&&Y<=72,0);
 // üçlü örgü: sağdan ve soldan sırayla ortaya binen tutamlar
 for(let i=0;i<9;i++){const s=i%2?1:-1,y=15+i*6.4;d.el(c+s*3.9,y,9.4,5.4,0,-s*.62);d.el(c+s*3.9,y,8.2,4.2,V[i%3],-s*.62);d.ln([[c+s*8,y-3.4],[c-s*.6,y+2.8]],.5,0)}
 d.poly([[c-14.4,-1],[c+14.4,-1],[c+14.4,8],[c+9,12.4],[c-9,12.4],[c-14.4,8]],2);d.f((X,Y)=>A(X-c)<=12&&Y>3&&Y<8,(X,Y)=>{const k=mod(X-c+4,8)-4;return A(k)/3.6+A(Y-5.4)/2.8<=1?1:3});
 d.f((X,Y)=>Y>70,-1);d.poly([[c-14.4,71],[c-9,65],[c+9,65],[c+14.4,71],[c+9,77],[c-9,77]],2);d.f((X,Z)=>A(X-c)/8+A(Z-71)/4.4<=1,1);d.f((X,Z)=>A(X-c)/3.6+A(Z-71)/2.2<=1,3);
 const o=d.c.slice();d.f((X,Y,r,q)=>o[r*d.C+q]<0&&Y>72&&Y<=110-A(A(X-c)-7.4)*2.4,(X,Y,r,q)=>{const e=110-A(A(X-c)-7.4)*2.4-Y,k=no(d,r,q)%4;return e<1.4?0:e<5?2:e<8?3:k<2?1:4})});

add('kilim-kupesi','Püsküllü Kilim','Saçaklı küpe','earring','anatolia',1,'brick',27,74,['#8e2323','#efe3c8','#1f2f56','#d9a13b','#4e6b3a','#2a1c18'],d=>{const c=d.cx,m=(X,Y)=>Y>=1&&Y<=46&&A(X-c)<=3+Math.floor((Y-1)/3.9)*1.65;d.f(m,0);
 d.f((X,Y)=>m(X,Y)&&m(X-3.4,Y)&&m(X+3.4,Y)&&Y>10&&Y<42.6,(X,Y)=>{const a=A(X-c)/12.5+A(Y-31)/11;return a<.2?5:a<.45?1:a<.72?2:a<1?3:a<1.18?5:Y>38||mod(Math.floor((A(X-c)+Y*.7)/3.2),2)?0:4});
 cer(d,m,3.4,1);cer(d,m,1.7,5);d.f((X,Y)=>Y>41&&Y<=44.8&&A(X-c)<19.6,(X,Y,r,q)=>Math.floor(q/2)%2?1:3);
 for(const[o,l]of[[-14.6,30],[0,43],[14.6,30]]){d.f((X,Y)=>A(X-c-o)<=6.1&&Y>46&&Y<=46+l-A(X-c-o)*1.1,(X,Y,r,q)=>{const t=Y-46,e=46+l-A(X-c-o)*1.1-Y;return t<2.6?5:t<5.2?3:e<1.4?5:e<4?3:Math.floor((X-c-o+20)/1.65)%2?(o?2:0):(o?1:4)})}});

add('ceyiz-sandigi','Çeyiz Sandığı','Anahtarlık','keychain','anatolia',1,'brick',31,56,['#7a2f1e','#d9a13b','#efe3c8','#1f5f6b','#c0392b','#2a1610','#4e8a5a'],d=>{const c=d.cx,m=(X,Y)=>A(X-c)<=24&&Y>=16&&Y<=62&&Y>=16+Math.max(0,A(X-c)-18)*1;d.f(m,0);
 d.f((X,Y)=>m(X,Y)&&Y<29,(X,Y,r,q)=>5);d.f((X,Y)=>A(X-c)<=19&&Y>19&&Y<27,(X,Y)=>{const k=mod(X-c+4,8)-4;return A(k)/3.6+A(Y-23)/3.4<=1?(A(k)<1&&A(Y-23)<1?4:1):3});
 d.rect(c-20,32,c+20,59,1);d.rect(c-18.4,33.4,c+18.4,57.6,2);
 // kuş çifti
 d.el(c-9.6,46,5.6,4,3,.15);d.poly([[c-15,44],[c-18,39.4],[c-12,42]],3);d.el(c-4.8,40.6,2.7,2.6,3);d.poly([[c-2.6,39.8],[c-2.6,42],[c-.2,41.4]],1);d.leaf(c-7,45,2.9,7,2,4,.8);d.el(c-5,40.4,.7,.6,2);d.ln([[c-9,50],[c-9,53.6]],.7,5);d.ln([[c-17.6,54.4],[c-1,54.4]],.8,6);d.leaf(c-14,54,-1.2,4,1.1,6,.8);
 d.mir();d.ln([[c,54],[c,45]],.8,6);d.el(c,46,2.6,2.6,4);d.el(c,46,1,.9,1);d.el(c,36.4,1.7,1.5,4);
 cer(d,m,1.7,5);d.f((X,Y)=>m(X,Y)&&A(Y-29.4)<1.1,1);d.f((X,Y)=>A(X-c)<=3.4&&Y>27&&Y<34,1);d.f((X,Y)=>A(X-c)<1&&Y>29.6&&Y<32.4,5);d.f((X,Y)=>A(A(X-c)-19)<=3&&Y>62&&Y<=66.6,5);
 d.ring(c,8.6,8,5.4,1)});

add('yedi-motif','Yedi Motif','Ayraç','bookmark','anatolia',2,'loom',31,127,['#8e2323','#efe3c8','#1f2f56','#d9a13b','#4e6b3a','#2a1c18','#c9652f','#2f7f8a'],d=>{hucre(d,(q,r)=>5);const Z=[0,2,4,6,2,7,0];
 const M=[r=>0,0,0,0,0,0,0];
 for(let p=0;p<7;p++){const r0=2+p*18;hucre(d,(q,r)=>{if(r<r0||r>=r0+16||q<2||q>28)return null;const a=Math.min(q-2,28-q,r-r0,r0+15-r);if(a===0)return (q+r)%2?3:1;const x=q-15,y=r-r0-7.5,X=A(x),Y=A(y),e=X+Y,z=Z[p];
  switch(p){
   case 0:return X<=.5&&Y<=6?3:Y===.5&&X<=11?1:(X===4&&Y<=3.5||X===8&&Y<=2.5)?1:(Y===3.5&&X>=4&&X<=6||Y===2.5&&X>=8&&X<=10)?3:Y===5.5&&X<=2?1:z; // tarak
   case 1:{const k=X-6;return A(k)+Y<=1.5?3:A(k)+Y<=3.5?0:A(k)+Y<=5.5?1:X===0&&Y<=5.5?3:X<=1&&Y<1?1:z} // göz çifti
   case 2:return e<=1.5?3:e<=3.5?0:e<=5.5?1:(X===Math.round(Y+.5)&&e<=12)||(X===0||Y===.5)&&e<=10&&e>5?1:z; // pıtrak
   case 3:{const i=y+7.5;return i>=2&&i<=13&&X<=Math.floor((i-2)/1.4)&&(X>=Math.floor((i-2)/1.4)-1||i>=12)?1:i>=7&&i<=10&&X<=i-7?2:X>=9&&X<=11&&i>=2&&i<=6&&X-9<=6-i&&11-X<=i-2+9?3:z} // muska
   case 4:{const u=Math.max(X,Y),v=(X+Y)*.72;return Math.min(u,v)>6?z:Math.min(u,v)>4.6?1:e<=1.5?3:e<=4?0:7} // yıldız
   case 5:{const w=mod(x+30,10),t=w<5?w:9-w;return A(y+4-t*1.4)<=.9||A(y-1-t*1.4)<=.9?1:A(y+1.5-t*1.4)<=.8?2:z} // su yolu
   case 6:return z}});
  if(p===6)bas(d,BOYNUZ,9,r0+3)}
 hucre(d,(q,r)=>r<2||r>124?(q%3?0:3):q<2||q>28?((r>>1)%2?0:3):null)});

add('hatayi-kesiti','Hatayi','Kolye ucu','pendant','anatolia',2,'brick',35,72,['#f7f4ea','#1f3f95','#1fa3a8','#c8371f','#2e7d4f','#f0b8a8','#e0b040'],d=>{const c=d.cx,m=(X,Y)=>{const t=(Y-1)/66;return t>=0&&t<=1&&A(X-c)<=27*Math.pow(S(PI*Math.pow(t,.62)),.72)};d.f(m,0);
 const y=43;for(const[a,l,w]of[[.42,21,4.4],[.02,23,4.6],[-.38,24,4.8],[-.8,26,5]])for(const s of[1,-1]){const g=s>0?a:PI-a;d.leaf(c+s*1.5,y,g,l+1.4,w+1.2,1,1);d.leaf(c+s*1.5,y,g,l,w,2,1);d.leaf(c+s*1.5,y,g,l-5,w-2,0,1)}
 for(const s of[1,-1]){d.leaf(c+s*2,y+1,-PI/2+s*.36,30,6.4,1,1.1);d.leaf(c+s*2,y+1,-PI/2+s*.36,28.4,5.2,5,1.1);d.leaf(c+s*2,y+1,-PI/2+s*.36,23,2.6,3,1.1)}
 d.leaf(c,y+3,-PI/2,30,8,1,1);d.leaf(c,y+2,-PI/2,27.6,6.6,3,1);d.leaf(c,y+1,-PI/2,21,4.6,6,1);d.f((X,Y)=>HY((X-c)/4,(Y-34)/7)<1,(X,Y,r)=>r%2?1:6);
 for(const s of[1,-1]){d.leaf(c+s*2,y+2,s>0?1.0:PI-1.0,16,3.6,1,.8);d.leaf(c+s*2,y+2,s>0?1.0:PI-1.0,14.6,2.4,4,.8)}d.el(c,y+3,4.6,3.6,1);d.el(c,y+3,3.2,2.3,6);d.ln([[c,y+6],[c,y+20]],1.1,4);
 for(const[X,Y]of[[c,8.6],[c-13,13],[c+13,13]]){for(let k=0;k<5;k++){const a=k*1.2566-PI/2;d.el(X+3*K(a),Y+3*S(a),1.8,1.7,X===c?3:2)}d.el(X,Y,1.3,1.2,6)}
 cer(d,m,3.2,2);cer(d,m,1.7,1);sacak(d,x=>1+66*(1-Math.pow(A(x-c)/27,1.6)*.32)-2,11,26,1.2,(t,k,u)=>t<1.4?6:t<5?3:k%2?1:2)});

add('saz-yapragi-lale','Saz Yaprağı ve Lale','Ayraç','bookmark','anatolia',3,'brick',31,126,['#f7f4ea','#1f3f95','#1fa3a8','#c8371f','#2e7d4f','#1b1b22'],d=>{const c=d.cx,B=148,m=kemer(d,24.1,22,B);d.f(m,0);
 const yol=[[c+2,142],[c+15,112],[c+4,84],[c-12,62],[c-2,34],[c+10,20]],P=spl(yol,30),n=P.length;
 P.forEach(([X,Y],i)=>{const t=i/n,w=8.6*Math.pow(S(PI*Math.pow(t,.8)),.8)*(1-.28*(mod(i,16)/16));d.el(X,Y,w+1.5,Math.min(w+1,5),1)});
 P.forEach(([X,Y],i)=>{const t=i/n,w=8.6*Math.pow(S(PI*Math.pow(t,.8)),.8)*(1-.28*(mod(i,16)/16));if(w>1)d.el(X,Y,w,Math.min(w,4),i%16<3&&w>3?4:2)});d.cur(yol,1.3,0,.6);
 P.forEach(([X,Y],i)=>{if(i%16===8&&i>16&&i<n-20){d.el(X,Y,1.7,1.6,3)}});
 const lale=(X,Y,s)=>{for(const[a,z,v]of[[-.42,1.3,1],[.42,1.3,1],[0,1.3,1],[-.42,0,3],[.42,0,3],[0,0,3]])d.leaf(X,Y,-PI/2+a,(18+(a?0:1))*s+z,3.4*s+z,v,.8);d.ln([[X,Y-3],[X,Y-11*s]],.7,0);d.el(X,Y,3.6*s,2.4,4)};
 d.cur([[c+3,140],[c-10,124],[c-13,112]],1.1,4);lale(c-13,110,1);d.leaf(c-9,128,-2.6,11,2,4,.8);d.cur([[c+4,86],[c+13,74],[c+13,64]],1.1,4);lale(c+13,62,1);d.cur([[c-9,56],[c-15,48],[c-15,42]],1,4);d.el(c-15,39,4.4,4.2,1);for(let k=0;k<5;k++)d.el(c-15+2.6*K(k*1.257-1.57),39+2.6*S(k*1.257-1.57),1.5,1.4,2);d.el(c-15,39,1.2,1.1,3);
 kirp(d,m);cer(d,m,4.6,0);cer(d,m,3.2,2);cer(d,m,1.7,1);sacak(d,B,11,17,.8,(t,k)=>t<1.4?3:k%2?1:2)});

add('rumi-sarmali','Rumi Sarmalı','Geniş bileklik','bracelet','anatolia',3,'loom',105,27,['#142a55','#e2b34a','#f5ead0','#1fa3a8','#b32d2d'],d=>{const y=d.cy,p=[];d.all(0);
 for(let X=-6;X<=174;X+=3)p.push([X,y+8.6*S(X*2*PI/42)]);d.cur(p,1.5,1);
 for(let k=0;k<8;k++){const X=10.5+k*21,s=k%2?-1:1; // dal s yönünde çukur yapar, yaprak karşı boşluğa kıvrılır
  const t=(a,b)=>[X+a,y-s*b],T=(P,w,v,z)=>d.cur(P,w,v,z);
  T([t(-8.6,-1),t(-7.6,5.4),t(-1,9.4),t(5.6,7),t(5.4,1.6),t(1.2,1.2)],3,2,1);T([t(-7.6,2.6),t(-5.4,6.6),t(0,8.4),t(4.4,6.2)],1.1,3,.6);
  T([t(-6,5),t(-7.4,10),t(-11,11)],1.7,2,.6);d.el(...t(1.2,2.4),1.7,1.6,4);d.el(...t(-8.4,-.6),1.7,1.6,1);
  T([t(3,-8),t(7.4,-10.6),t(11.4,-10)],1.3,3,.6)}
 kenar(d,1,[0,0,3],1)});

add('sekiz-kose-cini','Sekiz Köşe Çini','Geniş bileklik','bracelet','anatolia',2,'loom',105,27,['#f7f4ea','#173a8c','#1fa3a8','#c8371f','#0e1f4a','#e0b040'],d=>{const y=d.cy;d.all(1);
 for(let k=0;k<=5;k++){const X=k*33.6;d.f((a,b)=>A(a-X)/6.4+A(b-y)/11<=1,0);d.f((a,b)=>A(a-X)/4.4+A(b-y)/8<=1,3);d.f((a,b)=>A(a-X)/2+A(b-y)/3.6<=1,5);for(const s of[1,-1])for(const h of[1,-1])d.leaf(X,y+s*14,h>0?-s*.5:PI+s*.5,8,1.6,2,.9)}
 for(let k=0;k<5;k++){const X=16.8+k*33.6;[[14.6,0],[13,2],[10,0],[8.6,4],[6,2],[3.6,0]].forEach(([r,v])=>yildiz8(d,X,y,r,v));for(let j=0;j<8;j++)d.el(X+7.2*K(j*PI/4),y+7.2*S(j*PI/4),.8,.7,5);d.el(X,y,1.7,1.6,3)}
 kenar(d,4,[5,5,0],4)});

add('tezhip-semsesi','Tezhip Şemsesi','Kolye ucu','pendant','anatolia',2,'brick',33,80,['#142a55','#e2b34a','#f8eed6','#b32d2d','#1fa3a8','#7fb7a0'],d=>{const c=d.cx,y=51,ro=(X,Y)=>{const u=(X-c)/25,v=(Y-y)/33;return HY(u,v)/(1+.055*A(K(Math.atan2(v,u)*9)))},m=(X,Y)=>ro(X,Y)<=.985;
 for(const s of[1,-1]){d.f((X,Y)=>A(X-c)<=5&&(Y-y)*s>29&&(Y-y)*s<39,1);d.f((X,Y)=>HY((X-c)/7.6,(Y-y-s*42)/8)<=1,1);d.f((X,Y)=>HY((X-c)/5.8,(Y-y-s*42)/6.2)<=1,0);d.f((X,Y)=>A(X-c)/3.4+A(Y-y-s*42)/4.4<=1,3);d.f((X,Y)=>A(X-c)/1.5+A(Y-y-s*42)/1.8<=1,2)}
 d.f(m,1);d.f((X,Y)=>ro(X,Y)<=.91,0);d.f((X,Y)=>ro(X,Y)<=.82&&ro(X,Y)>.77,4);
 for(const s of[1,-1]){d.cur([[c,y+s*4],[c-9,y+s*8],[c-14,y+s*3],[c-10,y-s*1]],1.1,1);d.cur([[c,y+s*24],[c-8,y+s*20],[c-9.6,y+s*13],[c-4.6,y+s*11]],1.7,1,.8);d.leaf(c-9,y+s*17,s*.0+PI-s*-.7,6.4,1.7,2,.8);d.el(c-14,y+s*4,1.7,1.6,3)}
 d.mir();for(const s of[1,-1]){d.leaf(c,y+s*11,s*PI/2,12,3.4,2,.9);d.leaf(c,y+s*11.6,s*PI/2,8,1.7,3,.9)}
 for(let k=0;k<8;k++)d.leaf(c,y,k*PI/4,10,2.8,k%2?4:3,1);for(let k=0;k<8;k++)d.leaf(c,y,k*PI/4,6,1.2,2,1);d.el(c,y,2.8,2.6,1);d.el(c,y,1.2,1.1,0)});

add('tarakli-ebru','Taraklı Ebru','Ayraç','bookmark','anatolia',2,'brick',31,122,['#16324f','#2a9d8f','#f1e3c4','#d6512f','#e9a93a','#7a2742','#8cc5c0'],d=>{const c=d.cx,B=156,m=(X,Y)=>A(X-c)<=24.1&&Y>=.4&&Y<=B&&Y>=.4+Math.max(0,A(X-c)-19)*1.2&&Y<=B-Math.max(0,A(X-c)-19)*1.2;
 const D=[[0,6.6],[2,3],[1,6],[6,3.6],[4,5],[3,6.6],[2,3],[5,5.6]],top=D.reduce((a,b)=>a+b[1],0);
 d.f(m,(X,Y)=>{const g=12.2,k=(X-c)/g,f=A(k-Math.round(k))*2,s=0;let t=mod(Y+s-13*Math.pow(1-f,1.7)+2*S(Y/17+X*.1),top);for(const[v,w]of D){if(t<w)return v;t-=w}return 0});cer(d,m,3.3,2);cer(d,m,1.7,0)});

add('biber-oyasi','Biber Oyası','Saçaklı küpe','earring','anatolia',1,'brick',27,66,['#d32f27','#2f8a4a','#8fcf6a','#f4e9d2','#f08a5a'],d=>{const c=d.cx;d.f((X,Y)=>A(X-c)<=20.8&&Y>=0&&Y<=5,(X,Y,r,q)=>r%2?3:1);
 for(let k=-3;k<=3;k++){const X=c+k*6.4;d.f((x,y)=>A(x-X)<=3.7&&y>5&&y<=14-A(x-X)*.9,(x,y)=>A(x-X)<=2.6-(y-5)*.32?3:1)}
 const Z=[22,32,20,40,20,32,22];
 for(let k=-3;k<=3;k++){const X=c+k*6.4,y=Z[k+3];d.f((x,z)=>x-X>-2.6&&x-X<2.2&&z>9&&z<y+2,(x,z,r)=>mod(r,6)===0?3:1);for(const t of[15,25,33])if(t<y-3){d.f((x,z)=>A(x-X)/2.4+A(z-t)/3.4<=1,2)}
  d.f((x,z)=>HY((x-X)/3.1,(z-y-2)/2.6)<=1,1);const l=k?21:26;d.f((x,z)=>{const t=(z-y-2)/l;return t>=0&&t<=1&&A(x-X-Math.pow(t,2)*1.6*(k<0?-1:k?1:0))<=2.9*Math.pow(1-t,.55)*Math.min(1,.8+t*2)},(x,z)=>x<X-.6&&z>y+4&&z<y+l*.55?4:0)}});
module.exports={L};
