// Skapar provbanken i skissen och kontrollerar den. Kör: node gen.cjs
const fs=require('fs'),T=require('./pub/tarning.js');
const NIV=process.argv[2];let fro={grund:11,avancerad:22,expert:33}[NIV]*20261230;const rnd=()=>{fro=(fro+0x6D2B79F5)|0;let t=Math.imul(fro^(fro>>>15),1|fro);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
const valj=a=>a[Math.floor(rnd()*a.length)],bland=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ALLA=Object.keys(T.BEST),RIK=[...T.RIKTADE],PLAN=ALLA.filter(s=>!T.RIKTADE.has(s));
const kub=(nR)=>{const s=bland([...bland(RIK).slice(0,nR),...bland(PLAN).slice(0,6-nR)]);return T.AXLAR.map((n,i)=>({n,s:s[i],upp:valj(T.AXLAR.filter(a=>Math.abs(T.dot(a,n))<.1))}))};
const nyck=v=>T.SIDOR.map(p=>v[p].join('')).join('|');
const mut=(v)=>{const w={...v},t=valj(['byt','vrid','vrid','ny']);if(t==='byt'){const[a,b]=bland(T.SIDOR);[w[a],w[b]]=[v[b],v[a]]}else if(t==='vrid'){const p=bland(T.SIDOR).find(p=>T.RIKTADE.has(v[p][0]));if(!p)return null;w[p]=[v[p][0],(v[p][1]+valj([1,2,3]))%4]}else{const p=valj(T.SIDOR),s=valj(ALLA.filter(x=>!T.SIDOR.some(q=>v[q][0]===x)));w[p]=[s,T.RIKTADE.has(s)?valj([0,1,2,3]):0]}return w};
const gem=(a,b)=>T.gemensamma(a,b).length, ort=(a,b)=>T.SIDOR.filter(p=>a[p][0]===b[p][0]).length;
const orsak=(a,b)=>{const f=T.forklara(a,b);return f.lika?'lika':f.steg.length===3?'riktning':f.gemensamma.length===3?'ordning':'plats'};
const NR={grund:1,avancerad:2,expert:3},GEM={grund:[2,3],avancerad:[2,3],expert:[1,2]};
const harRikt=(a,b)=>T.gemensamma(a,b).some(s=>T.RIKTADE.has(s));
const parOk=(n,a,b)=>GEM[n].includes(gem(a,b))&&nyck(a)!==nyck(b)&&(n==='grund'||harRikt(a,b));
const A=n=>{const K=kub(NR[n]),a=T.vy(K,valj(T.VRIDNINGAR));let b=T.vy(K,valj(T.VRIDNINGAR));if(rnd()<.6){b=mut(b);if(!b)return}if(!parOk(n,a,b))return;const lika=T.kanVara(a,b);return{v:[a,b],svar:lika?0:1,typ:orsak(a,b),g:gem(a,b),cell:`${lika}${gem(a,b)}`}};
const B=n=>{const K=kub(NR[n]);let v=[0,1,2].map(()=>T.vy(K,valj(T.VRIDNINGAR)));const m=valj([0,1,1,2,2]);for(const i of bland([0,1,2]).slice(0,m)){v[i]=mut(v[i]);if(!v[i])return}
 const P=[[0,1],[1,2],[0,2]];if(!P.every(([i,j])=>parOk(n,v[i],v[j])))return;const k=P.map(([i,j])=>T.kanVara(v[i],v[j])),c=k.filter(Boolean).length;
 let svar;if(c===3){if(!T.allaKan(...v))return;svar=3}else if(c===2)return;else svar=c?k.indexOf(true):4;return{v,svar,typ:P.map(([i,j])=>orsak(v[i],v[j])).join(),cell:String(svar)}};
const C=n=>{const K=kub(NR[n]),a=T.vy(K,T.I),r=T.vy(K,valj(T.VRIDNINGAR));if(!parOk(n,a,r))return;const g=gem(a,r),al=[r],sed=new Set([nyck(a),nyck(r)]),tp=[];for(let f=0;f<60&&al.length<4;f++){const w=mut(T.vy(K,valj(T.VRIDNINGAR)));if(!w||sed.has(nyck(w))||!parOk(n,a,w)||gem(a,w)!==g||T.kanVara(a,w))continue;const o=orsak(a,w);if(tp.filter(x=>x===o).length>1)continue;sed.add(nyck(w));al.push(w);tp.push(o)}if(al.length<4)return;const o=bland(al);return{ref:a,v:o,svar:o.indexOf(r),typ:tp.join(),g,cell:String(o.indexOf(r))}};
// Utvikt tärning: nätet är en av de elva möjliga utvikningarna.
const NAT=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)NAT.push([[0,1],[1,1],[2,1],[3,1],[i,0],[j,2]]);
for(const i of[1,2,3])NAT.push([[0,0],[1,0],[1,1],[2,1],[3,1],[i,2]]);NAT.push([[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]]);
const KORS=NAT.slice(0,16),SNED=NAT.slice(16);
const D=n=>{let c=valj(n==='grund'?KORS:n==='avancerad'?NAT:SNED);if(rnd()<.5)c=c.map(([x,y])=>[-x,y]);for(let k=Math.floor(rnd()*4);k--;)c=c.map(([x,y])=>[-y,x]);const mx=Math.min(...c.map(q=>q[0])),my=Math.min(...c.map(q=>q[1]));
 const nR={grund:1,avancerad:2,expert:4}[n],s=bland([...bland(RIK).slice(0,nR),...bland(PLAN).slice(0,6-nR)]);const nat=c.map(([x,y],i)=>[x-mx,y-my,s[i],T.RIKTADE.has(s[i])?valj([0,1,2,3]):0]);
 const K=T.vikIhop(nat),alla=new Set(T.VRIDNINGAR.map(Q=>nyck(T.vy(K,Q)))),r=T.vy(K,valj(T.VRIDNINGAR));const rik=v=>T.SIDOR.filter(p=>T.RIKTADE.has(v[p][0])).length;if(n!=='grund'&&!rik(r))return;const al=[r],sed=new Set([nyck(r)]),tp=[];
 for(let f=0;f<80&&al.length<4;f++){const w=mut(T.vy(K,valj(T.VRIDNINGAR)));if(!w||sed.has(nyck(w))||alla.has(nyck(w))||T.SIDOR.some(p=>!s.includes(w[p][0]))||(n!=='grund'&&!rik(w)))continue;const g=T.forklaraNat(nat,w),o=g.steg.length===1?'motstående':g.steg.length===2?'ordning':'riktning';if(tp.filter(x=>x===o).length>1)continue;sed.add(nyck(w));al.push(w);tp.push(o)}if(al.length<4)return;const o=bland(al);return{nat,v:o,svar:o.indexOf(r),typ:tp.join(),cell:String(o.indexOf(r))}};
// Genvägar: gissningar utan att vrida. Träffen mäts, urvalet görs så att ingen lönar sig.
const lott=(p)=>{const m=Math.max(...p);const b=p.map((x,i)=>x===m?i:-1).filter(i=>i>=0);return b};
const skarmlik=(a,b)=>T.SIDOR.filter(p=>nyck({t:a[p],r:a[p],l:a[p]})===nyck({t:b[p],r:b[p],l:b[p]})).length;
const rikl=(a,b)=>{const g=T.gemensamma(a,b).filter(s=>T.RIKTADE.has(s));return g.filter(s=>{const p=T.SIDOR.find(q=>a[q][0]===s),q=T.SIDOR.find(q=>b[q][0]===s);return a[p][1]===b[q][1]}).length};
const MATT={'minst gemensamma symboler':(a,b)=>-gem(a,b),'flest gemensamma symboler':gem,'flest symboler på samma plats':ort,'minst symboler på samma plats':(a,b)=>-ort(a,b),'flest likadana sidor':skarmlik,'pilen åt samma håll':rikl};
const P3=[[0,1],[1,2],[0,2]];
const genv=(qs,fmt)=>Object.entries(MATT).map(([namn,m])=>{let s=0;if(fmt==='A'){const v=qs.map(q=>[m(...q.v),q.svar]);let b=0;for(const t of new Set(v.map(x=>x[0])))for(const o of[0,1])b=Math.max(b,v.filter(([x,y])=>((x>=t)?0:1)===(o?y:1-y)).length);s=b/qs.length}
 else for(const q of qs){const b=lott(fmt==='B'?P3.map(([i,j])=>m(q.v[i],q.v[j])):q.v.map(x=>m(q.ref,x)));const svar=fmt==='B'?(b.length===3?[3,4]:b):b;if(svar.includes(q.svar))s+=1/svar.length/qs.length}return[namn,s]});
const mal={A:.5,B:.2,C:.25},antal={A:90,B:90,C:60,D:60},fn={A,B,C,D};const bank=[],rap=[];
for(const n of[NIV])for(const f of'ABCD'){
 const pool=[],sed=new Set();const t0=Date.now();while(pool.length<(f==='C'||f==='D'?900:2600)&&Date.now()-t0<9000){const q=fn[f](n);if(!q)continue;const k=(q.ref?nyck(q.ref):'')+(q.nat?JSON.stringify(q.nat):'')+q.v.map(nyck).sort().join('#');if(sed.has(k))continue;sed.add(k);pool.push(q)}
 const celler=[...new Set(pool.map(q=>q.cell))].sort();const kv={};celler.forEach((c,i)=>kv[c]=Math.floor(antal[f]/celler.length)+(i<antal[f]%celler.length?1:0));
 // samma antal lika och olika inom varje antal gemensamma
 if(f==='A'){const g=GEM[n],h=[23,22];g.forEach((x,i)=>{kv['true'+x]=h[i];kv['false'+x]=h[i]})}
 let val=celler.flatMap(c=>pool.filter(q=>q.cell===c).slice(0,kv[c]));const kost=v=>{const g=f==='D'?0:genv(v,f).reduce((m,[,s])=>m+Math.max(0,s-mal[f])**2,0);const t={};v.forEach(q=>q.typ.split(',').forEach(x=>{if(x!=='lika')t[x]=(t[x]||0)+1}));const a=Object.values(t),s=a.reduce((x,y)=>x+y,0);return g+.12*a.reduce((m,x)=>m+(x/s)**2,0)};
 let k=kost(val);const t1=Date.now();while(Date.now()-t1<6000){const i=Math.floor(rnd()*val.length),q=valj(pool);if(q.cell!==val[i].cell||val.includes(q))continue;const w=[...val];w[i]=q;const c=kost(w);if(c<k){k=c;val=w}}
 bland(val).forEach((q,i)=>bank.push({id:`${n[0]}-${f}-${String(i+1).padStart(2,'0')}`,niva:n,format:f,...(q.ref?{ref:q.ref}:{}),...(q.nat?{nat:q.nat}:{}),v:q.v,svar:q.svar,typ:q.typ}));
 const ty={};val.forEach(q=>q.typ.split(',').forEach(x=>ty[x]=(ty[x]||0)+1));const sv={};val.forEach(q=>sv[q.svar]=(sv[q.svar]||0)+1);rap.push({n,f,pool:pool.length,antal:val.length,sv,ty,genv:f==='D'?[]:genv(val,f).map(([a,s])=>[a,Math.round(s*100)])});
}
// Oberoende kontroll: bygg alla tänkbara tärningar runt den första vyn (tomma sidor får platshållare) och leta efter de andra i deras 24 lägen.
const uppar=(s,n)=>{const u=T.AXLAR.filter(a=>Math.abs(T.dot(a,n))<.1);return T.RIKTADE.has(s)?u:[u[0]]};
const varldar=(v,ovr)=>{const bas=T.iKropp(v,T.I),L=T.AXLAR.filter(a=>!bas.some(b=>T.lik(a,b.n)));const kv=[...new Set(ovr.flatMap(o=>T.SIDOR.map(p=>o[p][0])))].filter(s=>!bas.some(b=>b.s===s)).concat(['x1','x2','x3']);const ut=[];
 for(const x of kv)for(const y of kv)if(y!==x)for(const z of kv)if(z!==x&&z!==y)for(const a of uppar(x,L[0]))for(const b of uppar(y,L[1]))for(const c of uppar(z,L[2])){const K=[...bas,{n:L[0],s:x,upp:a},{n:L[1],s:y,upp:b},{n:L[2],s:z,upp:c}];ut.push(new Set(T.VRIDNINGAR.map(Q=>nyck(T.vy(K,Q)))))}return ut};
// Nätet kontrolleras på ett annat sätt än det viks: en tärning rullas under det och varje sida får det mönster den möter.
const rulla=nat=>{const AX={T:[0,0,1],B:[0,0,-1],E:[1,0,0],W:[-1,0,0],N:[0,1,0],S:[0,-1,0]},ut={};const ga=(c,o)=>{const k=c[0]+','+c[1];if(ut[k])return;ut[k]={n:AX[o.T],s:c[2],upp:AX[[o.N,o.E,o.S,o.W][c[3]]]};const f=(x,y)=>nat.find(q=>q[0]===x&&q[1]===y);let g;
 if(g=f(c[0]+1,c[1]))ga(g,{...o,T:o.E,E:o.B,B:o.W,W:o.T});if(g=f(c[0]-1,c[1]))ga(g,{...o,T:o.W,W:o.B,B:o.E,E:o.T});if(g=f(c[0],c[1]-1))ga(g,{...o,T:o.N,N:o.B,B:o.S,S:o.T});if(g=f(c[0],c[1]+1))ga(g,{...o,T:o.S,S:o.B,B:o.N,N:o.T})};ga(nat[0],{T:'T',B:'B',E:'E',W:'W',N:'N',S:'S'});return Object.values(ut)};
let fel=0,text=0,par=0;for(const q of bank){let s;if(q.format==='D'){const K=rulla(q.nat),w=new Set(T.VRIDNINGAR.map(Q=>nyck(T.vy(K,Q)))),m=q.v.map(x=>w.has(nyck(x)));s=new Set(K.map(x=>x.n.join())).size===6&&m.filter(Boolean).length===1?m.indexOf(true):-1;q.v.forEach((x,i)=>{par++;const f=T.forklaraNat(q.nat,x,'alternativ B');if(f.lika!==(i===q.svar)||JSON.stringify(f).includes('undefined'))text++})}
 else{const V=q.ref?[q.ref,...q.v]:q.v;const W=q.format==='C'?null:varldar(V[0],V.slice(1)),har=(...i)=>(W||varldar(V[0],[V[i[0]]])).some(w=>i.every(k=>w.has(nyck(V[k]))));
 if(q.format==='A')s=har(1)?0:1;else if(q.format==='C'){const m=q.v.map((_,i)=>har(i+1));s=m.filter(Boolean).length===1?m.indexOf(true):-1}else{const k=[har(1),varldar(V[1],[V[2]]).some(w=>w.has(nyck(V[2]))),har(2)];s=k.every(Boolean)?(har(1,2)?3:-1):k.filter(Boolean).length===1?k.indexOf(true):k.some(Boolean)?-1:4}
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){par++;const f=T.forklara(V[i],V[j]);if(f.lika!==T.kanVara(V[i],V[j])||JSON.stringify(f).includes('undefined'))text++;const m=T.rorelse(V[i],V[j]);if(m.kropp.length!==6||m.kropp.some(x=>!x.s)||new Set(m.kropp.map(x=>x.s)).size!==6||(Object.keys(T.krockar(m.kropp,m.Q,V[j])).length===0)!==f.lika)text++}}
 if(s!==q.svar){fel++;console.log('FEL',q.id,s,q.svar)}}
fs.writeFileSync('bank-'+NIV+'.json',JSON.stringify(bank));fs.writeFileSync('rapport-'+NIV+'.json',JSON.stringify(rap));
for(const x of rap)console.log(x.n,x.f,x.antal,'pool',x.pool,JSON.stringify(x.sv),JSON.stringify(x.ty),x.genv.map(g=>g[1]).join(' '));
console.log(NIV,'uppgifter',bank.length,'fel facit',fel,'par',par,'fel förklaring',text,'dubbletter',bank.length-new Set(bank.map(q=>JSON.stringify([q.ref,q.nat,q.v]))).size);
