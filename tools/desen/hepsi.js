const k=require('./kupe.js').L,b=require('./bileklik.js').L,d=require('./diger.js').L;const g=i=>d.filter(x=>i.includes(x.id));
module.exports.L=[...k,...g(['kirkyama-cift','yusufcuk-madalyon','nar-kesiti']),...b,...g(['kurbaga-prens','goblen-papagan','kutuphane-penceresi','halk-nakisi'])];
