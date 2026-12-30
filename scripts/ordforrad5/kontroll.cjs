/* Kontrollerar ordförrådets bank. Läser bara de färdiga bankfilerna. Kör: node scripts/ordforrad5/kontroll.cjs [lexikonmapp]  (avslutar med 1 vid fel) */
const fs=require('fs'),D=__dirname+'/',BANK=D+'../../src/lib/ordforradV1/v5/',J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const N=['grund','avancerad','expert'],F=['synonym','antonym','ordmening','ordpar'],B=N.flatMap(n=>J(BANK+`bank-${n}.json`)),fel=[],obs=[];const X=(q,t)=>fel.push(q.id+' '+q.ord+': '+t);
const ny=q=>q.id.startsWith('or-'),fo=q=>q.val[q.facit][0];
const publika=new Set(J(D+'../../src/lib/artikelfigurer/ordforrad.json').map(x=>x.typ+' '+x.ord.toLowerCase()));
const id=new Set,sett=new Map,par=new Map,ex=new Map,pr=new Map;
for(const q of B){const bas=q.val.map(v=>v[0]);
 if(id.has(q.id))X(q,'samma id');id.add(q.id);
 if(bas.length!==5||new Set(bas.map(x=>x.toLowerCase())).size!==5)X(q,'inte fem olika svar');
 if(q.val.filter(v=>v[2]==='ratt').length!==1||q.val[q.facit]?.[2]!=='ratt')X(q,'facit stämmer inte');
 if(q.typ!=='ordmening'&&bas.includes(q.ord))X(q,'ordet finns bland svaren');
 if(publika.has(q.typ+' '+q.ord.toLowerCase()))X(q,'står med facit i en publik artikel');
 if(q.typ==='ordmening'&&fo(q)!==q.ord)X(q,'fel ord i luckan');
 if(q.typ!=='ordpar'){if(sett.has(q.ord))X(q,'ordet finns två gånger, '+sett.get(q.ord));sett.set(q.ord,q.id)}
 else{const k=[q.par.slice(0,2).join(':'),q.par[2]+':'+fo(q)];for(const x of k){if(pr.has(x))obs.push(q.id+' paret '+x+' finns i '+pr.get(x));pr.set(x,q.id)}const nyckel=[...k].sort().join(' ');if(sett.has('P'+nyckel))X(q,'samma ordpar');sett.set('P'+nyckel,q.id)}
 if(q.typ==='synonym'||q.typ==='antonym'){const p=[q.ord,fo(q)].sort().join('/');if(par.has(p))X(q,'samma par som '+par.get(p));par.set(p,q.id)}
 for(const[o,b,t]of q.val){if(!b&&t!=='synonym'&&t!=='ratt')X(q,'betydelse saknas '+o);if(/[—–]/.test(o+b))X(q,'tankstreck');
  if(ny(q)&&q.typ!=='ordpar'&&b){const s=/^(som|där|mycket|rakt)\b/.test(b);if(q.ordklass==='adjektiv'&&!s)X(q,'betydelsen är inte adjektiv: '+o+' '+b);if(['verb','substantiv'].includes(q.ordklass)&&/^som\b/.test(b))X(q,'betydelsen har fel form: '+o+' '+b)}}
 if(!q.betyder)X(q,'ordets betydelse saknas');
 if(ny(q)&&q.typ!=='ordpar'&&(' '+q.betyder+' ').toLowerCase().includes(' '+q.ord+' '))X(q,'betydelsen använder ordet självt');
 const m=q.typ==='ordmening'?q.mening:q.exempel;
 if(q.typ==='ordmening'){if((q.mening.match(/___/g)||[]).length!==1)X(q,'fel antal luckor')}
 else if(q.typ!=='ordpar'){const s=q.ord.toLowerCase().slice(0,Math.max(2,Math.min(5,q.ord.length-2)));if(!m||!m.toLowerCase().includes(s))obs.push(q.id+' '+q.ord+' exempel: '+m)}
 if(m){if(!/[.?!”"]$/.test(m))X(q,'meningen slutar utan punkt');if(ex.has(m))X(q,'samma mening som '+ex.get(m));ex.set(m,q.id)}
 if(/[—–]/.test(q.betyder+m+q.minne))X(q,'tankstreck');
 const g=q.val.map(v=>v[1]).filter(Boolean);if(new Set(g).size!==g.length)X(q,'två svar har samma betydelse');
 if(q.typ==='antonym'&&q.val.some(v=>v[2]!=='synonym'&&v[1]===q.betyder))X(q,'ett fel svar har ordets egen betydelse');
}
const L=process.argv[2],tvek=[];let R={};
if(L){// Folkets lexikon: är ett fel svar synonym till ordet eller till rätt svar?
 const xml=fs.readFileSync(L+'/'+fs.readdirSync(L).find(f=>/^sv.*xml$/i.test(f)),'utf8');const syn=new Map;const l=(a,b)=>{a=a.toLowerCase();b=b.toLowerCase();for(const[x,y]of[[a,b],[b,a]]){if(!syn.has(x))syn.set(x,new Set);syn.get(x).add(y)}};
 for(const w of xml.split('<word ').slice(1)){const o=w.match(/value="([^"]+)"/)?.[1].replace(/\|/g,'');if(o)for(const s of w.matchAll(/<synonym[^>]*value="([^"]+)"/g))l(o,s[1].replace(/\|/g,''))}
 for(const q of B.filter(q=>ny(q)&&q.typ!=='ordpar')){const mal=q.typ==='antonym'?[fo(q)]:[...new Set([q.ord,fo(q)])];for(const[o,,t]of q.val)if(t!=='ratt')for(const x of mal)if(syn.get(x)?.has(o))tvek.push(`${q.id} ${q.ord}=${fo(q)}: ${o}`)}
 console.log('ord med synonymer i lexikonet',syn.size)}
const best=(q,f)=>{const s=q.val.map(v=>f(v[0])),m=Math.max(...s);return s[q.facit]===m?1/s.filter(x=>x===m).length:0};
const stam=(a,b)=>{let m=0;for(let i=0;i<a.length;i++)for(let l=2;i+l<=a.length;l++)if(b.includes(a.slice(i,i+l)))m=Math.max(m,l);return m};
for(const f of F){const a=B.filter(q=>q.typ===f),s=g=>Math.round(100*a.reduce((x,q)=>x+g(q),0)/a.length);R[f]={antal:N.map(n=>a.filter(q=>q.niva===n).length).join('/'),längst:s(q=>best(q,o=>o.length)),kortast:s(q=>best(q,o=>-o.length)),liktOrdet:s(q=>best(q,o=>stam(o,q.ord))),plats:[0,1,2,3,4].map(i=>a.filter(q=>q.facit===i).length).join('/')}}
console.table(R);console.log('totalt',B.length,'fel',fel.length);fel.forEach(x=>console.log('FEL',x));tvek.forEach(x=>console.log('TVEK',x));obs.forEach(x=>console.log('LÄS',x));process.exit(fel.length?1:0)
