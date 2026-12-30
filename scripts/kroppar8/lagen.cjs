// Vrider kroppar där en kloss nästan är dold till ett läge där alla syns bättre. Samma kroppar, samma svar. Körs efter gen.cjs.
const fs=require('fs'),K=require('./motor.js');const src=fs.readFileSync('kontroll.cjs','utf8').split('// ---- alla uppgifter')[0];
const {andel,VR,till0,narhet}=new Function('require',src+';return {andel,VR,till0,narhet}')(require);
const mi=c=>Math.min(...andel(c)),nol=c=>{const m=[0,1,2].map(i=>Math.min(...c.map(p=>p[i])));return c.map(p=>p.map((v,i)=>v-m[i])).sort((a,b)=>a[2]-b[2]||a[1]-b[1]||a[0]-b[0])};
const sk=c=>K.rita(c.map(p=>K.lada(p)),{ruta:[0,0,83,49]}).k;
let andr=0,upp=0;const st={fore:[],efter:[],sf:[],se:[],hf:[],he:[]};
for(const n of['grund','avancerad','expert']){const B=JSON.parse(fs.readFileSync(`arb/fore-lage/ny-${n}.json`));for(const q of B){
 if(q.sort==='udda'){const poser=q.alt.map(c=>{const m=new Map();for(const f of VR){const p=nol(f(c));m.set(till0(p),{c:p,m:mi(p),s:sk(p)})}return [...m.values()]});
  const nu=q.alt.map(c=>({c,m:mi(c),s:sk(c)})),v=l=>Math.min(...l.map(x=>x.m)),s=l=>Math.min(...l.map(x=>x.s));
  st.fore.push(v(nu));st.sf.push(Math.min(15,s(nu)));let val=nu;
  if(v(nu)<.3||s(nu)<11){val=[];const tagna=new Set();const gr=Math.min(.33,...poser.map(P=>Math.max(...P.map(x=>x.m))));for(let i=0;i<4;i++){let P=poser[i].filter(x=>x.m>=gr-.001&&!tagna.has(till0(x.c)));if(!P.length)P=[...poser[i]].filter(x=>!tagna.has(till0(x.c))).sort((a,b)=>b.m-a.m).slice(0,1);P.sort((a,b)=>b.s-a.s);const x=P[0];tagna.add(till0(x.c));val.push(x)}
   if(v(val)>v(nu)+.02||s(val)>s(nu)*1.1&&v(val)>=v(nu)){q.alt=val.map(x=>x.c);upp++}else val=nu}
  st.efter.push(v(val));st.se.push(Math.min(15,s(val)))}
 if(q.sort==='fattas'){const box=h=>{const H=new Set(h.map(p=>p.join())),b=[];for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<3;z++)if(!H.has([x,y,z].join()))b.push([x,y,z]);return b};const m=h=>{const b=box(h);return Math.min(...h.map(p=>andel([...b,p])[b.length]))};const v=m(q.hal);st.hf.push(v);let bast=v;
  if(v<.3){let H=q.hal,b=q.hal;for(let i=0;i<3;i++){H=H.map(([x,y,z])=>[2-y,x,z]);const w=m(H);if(q.in==='z'&&w>bast+.03){bast=w;b=H}}H=q.hal.map(([x,y,z])=>[2-x,y,z]);for(let i=0;i<4;i++){const w=m(H);if(q.in==='z'&&w>bast+.03){bast=w;b=H;b.sp=1}H=H.map(([x,y,z])=>[2-y,x,z])}if(b!==q.hal){q.hal=b.map(p=>[...p]);if(b.sp)q.alt=q.alt.map(c=>{const g=nol(c.map(([x,y,z])=>[-x,y,z]));return [...VR].map(f=>nol(f(g))).sort((a,b)=>mi(b)-mi(a))[0]});andr++;console.log(q.id,v.toFixed(2),bast.toFixed(2))}}st.he.push(bast)}}
 fs.writeFileSync(`ny-${n}.json`,JSON.stringify(B))}
const m=a=>Math.min(...a).toFixed(2),d=a=>(a.reduce((x,y)=>x+y)/a.length).toFixed(2);console.log({andr,upp,udda_syn:[m(st.fore),m(st.efter)],skala:[m(st.sf),d(st.sf),m(st.se),d(st.se)],hal:[m(st.hf),m(st.he)]});
