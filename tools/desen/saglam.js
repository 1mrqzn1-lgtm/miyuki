// node saglam.js desenler.json [idParca] : 1 ya da 2 boncuk kopunca ayrılan en büyük parçayı bulur (tasarım zayıflığı ölçüsü, fiziksel dayanım testi değildir)
const fs=require('fs'),{D}=require('./motor.js');const ds=JSON.parse(fs.readFileSync(process.argv[2])).filter(d=>!process.argv[3]||process.argv[3].split(',').includes(d.id));
function olc(d){const t=new D(d.stitch,d.cols,d.rows);t.c=Int16Array.from(d.cells);const nb=t.nb(),N=d.cells.length,ok=i=>d.cells[i]>=0,G=Array.from({length:N},(_,i)=>ok(i)?[...nb(i)].filter(ok):[]),V=[...G.keys()].filter(ok);
 const kesim=(yok)=>{const ti=new Int32Array(N).fill(-1),lo=new Int32Array(N),sz=new Int32Array(N);let T=0,best=[0,-1];const top=V.length-(yok>=0?1:0),kok=V.find(i=>i!==yok);
  const st=[[kok,-1,0,0]];ti[kok]=lo[kok]=T++;sz[kok]=1;const ay=new Int32Array(N);
  while(st.length){const f=st[st.length-1],[u,p]=f;if(f[2]<G[u].length){const v=G[u][f[2]++];if(v===yok||v===p)continue;if(ti[v]<0){ti[v]=lo[v]=T++;sz[v]=1;st.push([v,u,0,0])}else lo[u]=Math.min(lo[u],ti[v])}
   else{st.pop();if(p>=0){sz[p]+=sz[u];lo[p]=Math.min(lo[p],lo[u]);if(lo[u]>=ti[p]&&p!==kok){const k=Math.min(sz[u],top-1-sz[u]);if(k>best[0])best=[k,p]}}}}
  if(T<top){const k=Math.min(T,top-T);if(k>best[0])best=[k,-2]}return best};
 const b1=kesim(-1);let b2=[0,-1,-1];for(const i of V){if(!G[i].length)continue;const k=kesim(i);if(k[0]>b2[0]){const j=k[1];if(j<0||Math.abs((j/d.cols|0)-(i/d.cols|0))<=1&&Math.abs(j%d.cols-i%d.cols)<=2)b2=[k[0],i,j]}}
 const yer=i=>i<0?'-':'sıra '+((i/d.cols|0)+1)+' sütun '+(i%d.cols+1);return{tek:b1[0],tekYer:yer(b1[1]),cift:b2[0],ciftYer:yer(b2[1])}}
module.exports={olc};if(require.main===module)for(const d of ds){const o=olc(d);if(process.argv[3]||o.tek>=8||o.cift>=25)console.log(d.no,d.id,'| tek boncuk:',o.tek,o.tek?o.tekYer:'','| iki boncuk:',o.cift,o.cift?o.ciftYer:'')}
