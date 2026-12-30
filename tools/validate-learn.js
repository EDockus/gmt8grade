// usage: node tools/validate-learn.js src/learn/<id>.js [...]
const fs=require('fs'),path=require('path');let bad=0;
const ids=new Set();const root=path.join(__dirname,'..','src');
for(const f of fs.readdirSync(root))if(/^(data-(bio|che|fiz1|fiz2)|m[23]-(bio|che|fiz1|fiz2))\.js$/.test(f)){for(const m of fs.readFileSync(path.join(root,f),'utf8').matchAll(/L\(\{id:"([^"]+)"/g))ids.add(m[1])}
const INTER={pick:1,tf:1,fill:1,sort:1,bins:1,num:1,guess:1,parts:1,steps:1},GRADED={pick:1,tf:1,fill:1,sort:1,bins:1,num:1},VISUAL={flow:1,vs:1,bars:1,parts:1},KINDS={hook:1,idea:1,analogy:1,memo:1,flow:1,vs:1,bars:1,parts:1,steps:1,pick:1,fill:1,guess:1,tf:1,sort:1,bins:1,num:1};
const wc=s=>String(s).replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
for(const file of process.argv.slice(2)){const errs=[];let LEARN={};
 try{new Function('LEARN',fs.readFileSync(file,'utf8'))(LEARN)}catch(e){errs.push('JS error: '+e.message)}
 const src=fs.existsSync(file)?fs.readFileSync(file,'utf8'):'';
 if(/[\u0400-\u04FF]/.test(src))errs.push('contains Cyrillic characters');
 const keys=Object.keys(LEARN);if(keys.length!==1)errs.push('file must define exactly one LEARN["id"]');
 let total=0;
 for(const id of keys){const K=LEARN[id];if(!ids.has(id))errs.push('unknown lesson id '+id);if(path.basename(file,'.js')!==id)errs.push('file name must be '+id+'.js');
  const C=K.cards;if(!Array.isArray(C)){errs.push('cards must be an array');continue}
  if(C.length<16||C.length>26)errs.push('need 16-26 cards, got '+C.length);
  const txt=(s,max,w,plain)=>{if(typeof s!=='string'||!s.trim()){errs.push(w+': missing text');return}total+=wc(s);if(wc(s)>max)errs.push(w+': too long ('+wc(s)+' words, max '+max+'): '+s.slice(0,50));
   for(const m of s.matchAll(/<\/?([a-zA-Z0-9]+)([^>]*)>/g)){if(plain)errs.push(w+': no HTML allowed here');else if(!/^(b|i|sub|sup|br)$/.test(m[1].toLowerCase())||m[2].trim())errs.push(w+': only <b>,<i>,<sub>,<sup>,<br> without attributes allowed, got <'+m[1]+m[2]+'>')}
   if(!plain){const st=[];for(const m of s.matchAll(/<(\/?)([a-zA-Z0-9]+)[^>]*>/g)){const t=m[2].toLowerCase();if(t==='br')continue;if(m[1]){if(st.pop()!==t)errs.push(w+': unbalanced </'+t+'>')}else st.push(t)}if(st.length)errs.push(w+': unclosed <'+st.join(',')+'>')}};
  let run=0,cnt={};
  C.forEach((c,i)=>{const w='card '+(i+1)+' ('+c.k+')';if(!KINDS[c.k]){errs.push(w+': unknown kind');return}cnt[c.k]=(cnt[c.k]||0)+1;
   if(INTER[c.k])run=0;else{run++;if(run>2)errs.push(w+': more than 2 non-interactive cards in a row — insert an interactive card')}
   if(i===0&&c.k!=='hook')errs.push('first card must be k:"hook"');
   if(c.k==='hook'||c.k==='idea'||c.k==='analogy'||c.k==='memo'){txt(c.t,12,w+' t');txt(c.x,40,w+' x');if(c.big!==undefined)txt(c.big,8,w+' big');if(c.k!=='memo'&&!c.e)errs.push(w+': needs emoji e')}
   if(c.k==='flow'){txt(c.t,12,w+' t');if(!Array.isArray(c.steps)||c.steps.length<3||c.steps.length>6)errs.push(w+': 3-6 steps');else c.steps.forEach(s=>{txt(s.x,7,w+' step');if(!s.e)errs.push(w+': step needs emoji e')});if(c.x!==undefined)txt(c.x,30,w+' x')}
   if(c.k==='vs'){txt(c.t,12,w+' t');if(!Array.isArray(c.cols)||c.cols.length<2||c.cols.length>3)errs.push(w+': 2-3 cols');else c.cols.forEach(k=>{txt(k.h,5,w+' col h');if(!Array.isArray(k.items)||k.items.length<2||k.items.length>4)errs.push(w+': 2-4 items per col');else k.items.forEach(x=>txt(x,9,w+' col item'))})}
   if(c.k==='bars'){txt(c.t,12,w+' t');if(!Array.isArray(c.rows)||c.rows.length<2||c.rows.length>6)errs.push(w+': 2-6 rows');else c.rows.forEach(r=>{txt(r.l,5,w+' row l',true);if(typeof r.v!=='number'||r.v<0)errs.push(w+': row v must be a non-negative number')});if(c.x!==undefined)txt(c.x,30,w+' x')}
   if(c.k==='parts'){txt(c.t,12,w+' t');if(!Array.isArray(c.items)||c.items.length<3||c.items.length>6)errs.push(w+': 3-6 items');else c.items.forEach(p=>{txt(p.h,5,w+' item h');txt(p.x,18,w+' item x');if(!p.e)errs.push(w+': item needs emoji e')})}
   if(c.k==='steps'){txt(c.t,35,w+' t');if(!Array.isArray(c.steps)||c.steps.length<2||c.steps.length>6)errs.push(w+': 2-6 steps');else c.steps.forEach(s=>txt(s,25,w+' step'));txt(c.a,20,w+' a')}
   if(c.k==='pick'||c.k==='fill'||c.k==='guess'){txt(c.q,30,w+' q');if(!Array.isArray(c.opts)||c.opts.length<2||c.opts.length>4)errs.push(w+': 2-4 opts');else{c.opts.forEach(o=>txt(o,10,w+' opt'));if(new Set(c.opts).size!==c.opts.length)errs.push(w+': duplicate opts')}
    if(c.k==='guess'){if(!Number.isInteger(c.a)||c.a<0||c.a>=(c.opts||[]).length)errs.push(w+': a must be index of the true option');txt(c.x,40,w+' x (reveal)')}else txt(c.why,30,w+' why');
    if(c.k==='fill'&&(String(c.q).split('___').length!==2))errs.push(w+': q must contain ___ exactly once')}
   if(c.k==='tf'){txt(c.q,25,w+' q');if(typeof c.a!=='boolean')errs.push(w+': a must be true/false');txt(c.why,30,w+' why')}
   if(c.k==='sort'){txt(c.q,20,w+' q');if(!Array.isArray(c.items)||c.items.length<3||c.items.length>6)errs.push(w+': 3-6 items');else{c.items.forEach(x=>txt(x,8,w+' item',true));if(new Set(c.items).size!==c.items.length)errs.push(w+': duplicate items')}if(c.why!==undefined)txt(c.why,30,w+' why')}
   if(c.k==='bins'){txt(c.q,20,w+' q');if(!Array.isArray(c.bins)||c.bins.length<2||c.bins.length>3)errs.push(w+': 2-3 bins');else c.bins.forEach(b=>txt(b,4,w+' bin'));if(!Array.isArray(c.items)||c.items.length<4||c.items.length>8)errs.push(w+': 4-8 items');else c.items.forEach(x=>{if(!Array.isArray(x)||x.length!==2||!Number.isInteger(x[1])||x[1]<0||x[1]>=(c.bins||[]).length)errs.push(w+': item must be ["text",binIndex]');else txt(x[0],6,w+' item')});if(c.why!==undefined)txt(c.why,30,w+' why')}
   if(c.k==='num'){txt(c.q,40,w+' q');if(typeof c.num!=='number')errs.push(w+': num must be a number');if(typeof c.tol!=='number'||c.tol<0)errs.push(w+': tol must be a number >=0');txt(c.why,30,w+' why (the calculation)')}
  });
  const n=C.length,inter=C.filter(c=>INTER[c.k]).length,graded=C.filter(c=>GRADED[c.k]).length,vis=C.filter(c=>VISUAL[c.k]).length;
  if(inter/n<0.5)errs.push('at least 50% of cards must be interactive (now '+inter+'/'+n+')');if(graded<6)errs.push('need >=6 graded cards (pick/tf/fill/sort/bins/num), got '+graded);if(vis<3)errs.push('need >=3 visual cards (flow/vs/bars/parts), got '+vis);
  if(!cnt.guess)errs.push('need >=1 guess card (predict before learning)');if((cnt.analogy||0)+(cnt.memo||0)<1)errs.push('need >=1 analogy or memo card');
  if(Object.keys(cnt).filter(k=>GRADED[k]).length<3)errs.push('use at least 3 different graded kinds');
  if(total>750)errs.push('too much text in total: '+total+' words (max 750)');
  if(!Array.isArray(K.videos))errs.push('videos must be an array (may be empty)');(K.videos||[]).forEach(v=>{if(!/^[\w-]{11}$/.test(v.id||''))errs.push('video id invalid: '+v.id);if(!v.t||!/^(lt|en)$/.test(v.lang||'')||!v.why)errs.push('video needs t, lang lt|en, why')});if((K.videos||[]).length>3)errs.push('max 3 videos');
  if(!Array.isArray(K.sources)||K.sources.length<2)errs.push('need >=2 sources');(K.sources||[]).forEach(s=>{if(!s.t||!/^https:\/\//.test(s.u||''))errs.push('source needs t and https u')});
  console.log(file,errs.length?'FAIL':'OK',n+' cards',inter+' interactive',total+' words',(K.videos||[]).length+' videos');}
 if(errs.length){bad++;console.log(file+':\n  - '+errs.join('\n  - '))}}
process.exit(bad?1:0);
