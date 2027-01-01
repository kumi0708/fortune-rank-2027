'use strict';
const $=id=>document.getElementById(id);
const F=Fortune,year=$('year'),month=$('month'),day=$('day');
const today=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'numeric',day:'numeric'}).formatToParts().map(p=>[p.type,p.value]));
const current=Number(today.year);
function option(el,num,suffix){let o=document.createElement('option');o.value=num;o.textContent=num+suffix;el.append(o)}
for(let y=current;y>=1900;y--)option(year,y,'年');
for(let m=1;m<=12;m++)option(month,m,'月');
function updateDays(){const old=day.value;day.replaceChildren(new Option('日',''));const limit=month.value?F.days(Number(year.value)||2000,Number(month.value)):31;for(let d=1;d<=limit;d++)option(day,d,'日');if(Number(old)<=limit)day.value=old;}
updateDays();
function reset(){ $('placeholder').hidden=false;$('details').hidden=true;$('status').textContent='02 / STANDBY';$('error').textContent=''; }
year.addEventListener('change',()=>{updateDays();reset()});month.addEventListener('change',()=>{updateDays();reset()});day.addEventListener('change',reset);
$('birth').addEventListener('submit',e=>{e.preventDefault();try{
 const [y,m,d]=[year,month,day].map(x=>Number(x.value));
 if(y*10000+m*100+d>current*10000+Number(today.month)*100+Number(today.day))throw Error('未来の日付は入力できません。');
 const r=F.byDate(y,m,d);
 $('animal').textContent=r.symbol+' '+r.animal;
 $('sign').textContent=r.glyph+' '+r.sign;
 $('rank').textContent=r.rank;
 $('fill').style.width=((145-r.rank)/144*100)+'%';
 $('message').textContent=r.rank===1?'144通りの中で1位！':r.rank===144?'今年も自分のペースで楽しもう。':'144通り中 '+r.rank+' 位。';
 $('status').textContent='02 / RESULT';$('placeholder').hidden=true;$('details').hidden=false;$('error').textContent='';
 const shareText='2027年の運勢ランキング（テレビ番組版）は '+r.rank+'位 / 144位！ '+r.animal+' × '+r.sign+' #2027年運勢ランキング';
 $('share').href='https://twitter.com/intent/tweet?'+new URLSearchParams({text:shareText,url:'https://kumi0708.github.io/fortune-rank-2027/tv/'}).toString();
 }catch(err){reset();$('error').textContent=err.message}
});