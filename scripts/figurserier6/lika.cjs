/* Spärren mot nästan-lika. Två frågor räknas som lika om de har samma figursort och samma regeluppsättning, även om de börjar på ett annat ställe,
   går åt andra hållet, har en annan rutnätsstorlek eller frågar på ett annat sätt. node lika.cjs skriver ut utfallet. */
const F=require('./motor.cjs');
const flytt={0:'0',1:'1'};
function regel(q,d,m,sc,sl){const[t,a,b]=d.r,k=(x)=>m.typ==='cyk'?F.kort(m,sc*x):sl*x;
 if(t==='fast')return null;if(t==='period')return 'p'+(a.length===3&&new Set(a).size===2?'aab':a.length)+(m.typ==='lin'?'tal':'');
 if(t==='studs')return 'studs';if(t==='fibo')return 'fibo';if(t==='folj')return 'följer '+d.r[1];
 if(t==='byte'){const N=m.perm[0].length,s=(sp)=>{const l=a.map(([x,y])=>sp?[N-1-y,N-1-x].join(''):x+''+y);return l.map((_,i)=>[...l.slice(i),...l.slice(0,i)].join()).sort()[0]};return 'byt'+N+s(sc<0)}
 if(t==='tre'){const l=a.map(k);return 'tre'+l.map((_,i)=>[...l.slice(i),...l.slice(0,i)].join()).sort()[0]}
 if(t==='vaxla')return 'vx'+[k(a),k(b)].sort((x,y)=>x-y);if(t==='tva')return 'tv'+[k(a),k(b)].sort((x,y)=>x-y);
 if(t==='vaxa')return 'vä'+(m.typ==='cyk'?sc*a+','+sc*b:sl*a+','+sl*b);return t+k(a)}
const utbytbara={reglage:/^r\d$/,staplar:/^h\d$/,brade:/^p\d$/,domino:/^[ab]$/,kvist:/^[vh]$/,pilar:/^[ab]$/,sicksack:/^[ab]$/,tarta:/^[ab]$/};
/** En nyckel per fråga. Serier: figursort och regler. Lägg ihop: sättet och vart och ett av paren, oberoende av vridning. Hör inte ihop: figursort och samband. */
function nyckel(q){if(q.format==='klass')return ['klass '+q.rel+' '+JSON.stringify(q.c)+(q.varld==='brade'||q.varld==='tarta'?q.val.N:'')+(q.varld==='vrid'?q.val.form:'')];
 if(q.op)return [q.varld+q.op+' '+kanon(q.varld,q.mang.slice(0,2)),q.varld+q.op+' '+kanon(q.varld,q.mang.slice(3,5))];
 let b=null;for(const sc of[1,-1])for(const sl of[1,-1]){const s=q.varld+'#'+q.delar.map(d=>{const m=F.meta(q,d),r=regel(q,d,m,sc,sl);return r&&((utbytbara[q.varld]?.test(d.k)?'*':d.k)+':'+r)}).filter(Boolean).sort().join('|');if(b===null||s<b)b=s}return [b]}
const STR=F.STR,rot={streck:[(m)=>vrid(m,0),(m)=>vrid(m,1)],rutor:[(m)=>ru(m,(r,c)=>[c,2-r]),(m)=>ru(m,(r,c)=>[r,2-c])]};
function vrid(m,sp){const p=(x,y)=>sp?[100-x,y]:[100-y,x];let u=0;STR.forEach((l,i)=>{if((m>>i)&1){const a=p(l[0],l[1]),b=p(l[2],l[3]);u|=1<<STR.findIndex(k=>(k[0]===a[0]&&k[1]===a[1]&&k[2]===b[0]&&k[3]===b[1])||(k[0]===b[0]&&k[1]===b[1]&&k[2]===a[0]&&k[3]===a[1]))}});return u}
function ru(m,f){let u=0;for(let i=0;i<9;i++)if((m>>i)&1){const[r,c]=f(Math.floor(i/3),i%3);u|=1<<(r*3+c)}return u}
function kanon(v,ms){let b=null,x=ms;for(let s=0;s<2;s++){for(let r=0;r<4;r++){for(const y of[x,[...x].reverse()]){const k=y.join();if(b===null||k<b)b=k}x=x.map(rot[v][0])}x=x.map(rot[v][1])}return b}
module.exports={nyckel,kanon};
if(require.main===module){const fs=require('fs'),B=['grund','avancerad','expert'].flatMap(n=>JSON.parse(fs.readFileSync(__dirname+`/bank-${n}.json`))),gamla=new Set(JSON.parse(fs.readFileSync(__dirname+'/gamla-id.json')));const m=new Map();for(const q of B)for(const k of nyckel(q)){if(!m.has(k))m.set(k,[]);if(!m.get(k).includes(q.id))m.get(k).push(q.id)}
 const g=[...m].filter(x=>x[1].length>1),nya=g.filter(x=>x[1].some(i=>!gamla.has(i)));console.log('grupper av nästan-lika bland de gamla:',g.length-nya.length,'med',new Set(g.filter(x=>!nya.includes(x)).flatMap(x=>x[1])).size,'frågor');g.filter(x=>!nya.includes(x)).sort((a,b)=>b[1].length-a[1].length).slice(0,8).forEach(x=>console.log('  ',x[0],x[1].join(' ')));
 console.log('grupper där en ny fråga ingår:',nya.length);nya.slice(0,10).forEach(x=>console.log('  ',x[0],x[1].join(' ')));fs.writeFileSync(__dirname+'/arb/lika.json',JSON.stringify(g,null,1))}
