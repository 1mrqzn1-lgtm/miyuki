// İkinci paket: 50 desen (mitoloji 14, Türk motifi 17, ayçiçeği 8, anime tarzı 10, renk 1). Koleksiyon burada atanır.
const m=require('./p2-mitoloji.js').L,t=require('./p2-motif.js').L,c=require('./p2-cicek-anime.js').L;
m.forEach(o=>o.col='myth');t.forEach(o=>o.col='anatolia');c.forEach((o,i)=>o.col=i<8?'sun':i<18?'anime':'geo');module.exports={L:[...m,...t,...c]};
