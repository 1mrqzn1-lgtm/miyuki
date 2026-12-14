// Local, uncompressed ZIP. The PDF and JPEG entries already use compression.
const saleZip=(()=>{
  const table=Uint32Array.from({length:256},(_,i)=>{
    let c=i;
    for(let bit=0;bit<8;bit++)c=(c>>>1)^((c&1)?0xedb88320:0);
    return c;
  });
  function crc32(bytes){
    let c=0xffffffff;
    for(const byte of bytes)c=(c>>>8)^table[(c^byte)&255];
    return (c^0xffffffff)>>>0;
  }
  return async files=>{
    const enc=new TextEncoder(),entries=[],directory=[];
    let offset=0,dirSize=0;
    for(const [path,source] of Object.entries(files)){
      const name=enc.encode(path),data=typeof source==='string'?enc.encode(source):new Uint8Array(await source.arrayBuffer());
      const local=new Uint8Array(30),entry=new Uint8Array(46),l=new DataView(local.buffer),e=new DataView(entry.buffer),crc=crc32(data);
      l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint16(12,0x21,true);
      l.setUint32(14,crc,true);l.setUint32(18,data.length,true);l.setUint32(22,data.length,true);l.setUint16(26,name.length,true);
      e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);entry.set(local.subarray(4),6);e.setUint32(42,offset,true);
      if(offset+local.length+name.length+data.length>0xffffffff)throw new Error('ZIP exceeds 4 GB.');
      entries.push(local,name,data);directory.push(entry,name);
      offset+=local.length+name.length+data.length;dirSize+=entry.length+name.length;
    }
    const end=new Uint8Array(22),view=new DataView(end.buffer),count=directory.length/2;
    view.setUint32(0,0x06054b50,true);view.setUint16(8,count,true);view.setUint16(10,count,true);
    view.setUint32(12,dirSize,true);view.setUint32(16,offset,true);
    return new Blob([...entries,...directory,end],{type:'application/zip'});
  };
})();

function saleArtwork(pattern,photo,info,{width,height,label,instagram=false}){
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d'),ink='#2e2724',paper='#f9f5ed',pad=width*.085;
  ctx.fillStyle=paper;ctx.fillRect(0,0,width,height);
  ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='600 24px system-ui';ctx.fillText('ATELIER YASMIN',width/2,75);
  ctx.strokeStyle='#ac8960';ctx.beginPath();ctx.moveTo(width/2-35,112);ctx.lineTo(width/2+35,112);ctx.stroke();
  const source=photo||pattern,area={x:pad,y:height*.16,w:width-2*pad,h:height*.58};
  const scale=Math.min(area.w/source.width,area.h/source.height),w=source.width*scale,h=source.height*scale;
  const x=area.x+(area.w-w)/2,y=area.y+(area.h-h)/2;
  ctx.drawImage(source,x,y,w,h);
  // Keep the photo intact. The only overlay is the neutral ownership watermark.
  if(!instagram){
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(width/2,y+h/2);ctx.rotate(-Math.PI/8);
    ctx.font='600 24px system-ui';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.30)';ctx.fillStyle='rgba(255,255,255,.58)';
    for(let row=-4;row<=4;row++)for(let col=-4;col<=4;col++){
      const u=col*250+(row%2)*125,v=row*100;
      ctx.strokeText('Atelier Yasmin',u,v);ctx.fillText('Atelier Yasmin',u,v);
    }
    ctx.restore();
  }
  ctx.fillStyle=ink;ctx.font='600 51px Georgia';ctx.fillText(info.name,width/2,height*.82,width-2*pad);
  ctx.font='500 25px system-ui';ctx.fillText(label,width/2,height*.89,width-2*pad);
  ctx.fillStyle='#755c49';ctx.font='500 22px system-ui';ctx.fillText(info.code,width/2,height*.94);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('JPEG export failed.')),'image/jpeg',.91));
}
