/* Bygger src/lib/ordforradV1/v5/bank-*.json av ord/*.txt och behallna.json. Kör: node scripts/ordforrad5/gen.cjs. Radformatet står i SKRIVBRIEF.md. */
const fs=require('fs'),D=__dirname+'/',UT=D+'../../src/lib/ordforradV1/v5/';
const TYP={S:'synonym',M:'antonym',L:'ordmening',P:'ordpar'},NIV={g:'grund',a:'avancerad',e:'expert'},KL={a:'adjektiv',v:'verb',s:'substantiv',b:'adverb'};
const GTYP={synonym:'synonym',motsats:'antonym',lucka:'ordmening',ordpar:'ordpar'};
const rng=(s)=>()=>{s|=0;s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const blanda=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fel=[],alla=[],nr={};
// Ordningen ger id. Nya filer läggs sist.
const FILER=['s-grund','s-avancerad','s-expert','mot','lucka','par',...['g','a','e'].flatMap(n=>['s','mot','lucka','par'].map(f=>`${f}-ny-${n}`))];
for(const f of FILER){if(!fs.existsSync(D+`ord/${f}.txt`)){console.log('saknas',f);continue}
 for(const rad of fs.readFileSync(D+`ord/${f}.txt`,'utf8').replace(/^\uFEFF/,'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)){
 const p=rad.split('|').map(x=>x.trim());if(p.length!==9){fel.push(f+' fält '+p.length+': '+rad);continue}
 const [F,n,k,ord,fac,ds,bet,ex,minne]=p,[fo,fb]=fac.split('=');const typ=TYP[F],niva=NIV[n];if(!typ||!niva||!KL[k]){fel.push(f+' kod: '+rad);continue}
 const key=n+'-'+F.toLowerCase();nr[key]=(nr[key]||0)+1;const facit=typ==='ordmening'?ord:fo;
 const al=[[facit,typ==='antonym'?fb:bet,'ratt']];
 for(const d of ds.split(';')){const m=d.trim().match(/^([!~]?)([^=]+)=(.+)$/);if(!m){fel.push(f+' fel svar: '+d);continue}
  al.push([m[2].trim(),m[3].trim(),m[1]==='!'?(typ==='antonym'?'synonym':'motsats'):m[1]==='~'?'liknar':''])}
 const q={id:`or-${key}-${String(nr[key]).padStart(3,'0')}`,niva,typ,ordklass:KL[k],ord:typ==='ordpar'?ord.split(':')[2]:ord,al,betyder:bet,exempel:typ==='ordmening'?'':ex,minne};
 if(typ==='ordmening')q.mening=ex;if(typ==='ordpar')q.par=ord.split(':');alla.push(q)}}
// Rätt svars plats i filen: jämnt fördelad. Testet blandar dessutom svaren per session.
for(const n of Object.values(NIV))for(const t of Object.values(TYP)){const g=alla.filter(q=>q.niva===n&&q.typ===t),r=rng(n.length*97+t.length*13+5);let pl=[];while(pl.length<g.length)pl.push(...blanda([0,1,2,3,4],r));
 g.forEach((q,i)=>{const[ratt,...f]=q.al,x=blanda(f,r);x.splice(pl[i],0,ratt);q.val=x;q.facit=pl[i];delete q.al})}
if(fel.length){console.log(fel);process.exit(1)}
// De behållna frågorna ur den gamla banken: samma id, svar och ordning.
for(const q of JSON.parse(fs.readFileSync(D+'behallna.json','utf8')).fragor)alla.push({id:q.id,niva:q.niva,typ:GTYP[q.form],ordklass:q.ordklass,ord:q.ord,betyder:q.betyder,exempel:q.exempel,minne:q.minne||'',val:q.val.map(v=>[v.ord,v.betyder||'',v.typ==='ratt'?'ratt':['motsats','synonym','liknar'].includes(v.typ)?v.typ:'']),facit:q.facit});
fs.mkdirSync(UT,{recursive:true});
for(const n of Object.values(NIV)){const b=alla.filter(q=>q.niva===n);fs.writeFileSync(UT+`bank-${n}.json`,'[\n'+b.map(q=>JSON.stringify(q)).join(',\n')+'\n]\n');console.log(n,b.length,Object.values(TYP).map(t=>t+' '+b.filter(q=>q.typ===t).length).join(', '))}
