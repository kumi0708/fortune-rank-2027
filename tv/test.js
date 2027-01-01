const assert=require('node:assert/strict');const F=require('./fortune.js');
assert.deepEqual(F.matrix.flat().sort((a,b)=>a-b),Array.from({length:144},(_,i)=>i+1));
assert.equal(F.byDate(1999,8,1).rank,1);assert.equal(F.byDate(1997,5,1).rank,144);
assert.equal(F.byDate(1980,1,1).animal,'さる年');assert.equal(F.byDate(2027,1,1).animal,'ひつじ年');
assert.equal(F.days(2000,2),29);assert.equal(F.days(1900,2),28);
assert.throws(()=>F.byDate(1900,2,29));assert.throws(()=>F.byDate(2000,4,31));
const cutoffs=[20,19,21,20,21,22,23,23,23,24,22,22];
for(let m=1;m<=12;m++){assert.equal(F.byDate(2000,m,cutoffs[m-1]).s,(m+9)%12);assert.equal(F.byDate(2000,m,cutoffs[m-1]-1).s,(m+8)%12)}
for(let y=2000;y<2012;y++)for(let m=1;m<=12;m++){const q=F.byDate(y,m,1);assert.ok(q.rank>=1&&q.rank<=144)}
console.log('PASS: 144 ranks, 24 zodiac boundaries, leap years, known #1/#144, 144 birth months');