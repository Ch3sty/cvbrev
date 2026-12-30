// Hur många nivåtest räcker banken till utan upprepning, med föreslagen blandning? node blandning.cjs
// Två frågor ur samma nästan-lika-grupp får aldrig hamna i samma test. Skriver grupper.json: fråge-id till gruppnummer (bara frågor som har en grupp).
const fs=require('fs'),LIKA=require('./lika.cjs');const G={nast:[6,7],saknas:[1,2],ihop:[1,2],bryter:[2,3],klass:[0,1],bygg:[1,1]},N=['grund','avancerad','expert'],B=N.flatMap(n=>JSON.parse(fs.readFileSync(__dirname+`/bank-${n}.json`)));
// grupper: frågor som delar nyckel hör ihop, även i flera led
const far={},rot=(x)=>{while(far[x]!==x)x=far[x];return x},nyckel=new Map();for(const q of B)far[q.id]=q.id;for(const q of B)for(const k of LIKA.nyckel(q)){if(nyckel.has(k))far[rot(q.id)]=rot(nyckel.get(k));else nyckel.set(k,q.id)}
const led={};for(const q of B)(led[rot(q.id)]??=[]).push(q.id);const grupp={};let nr=0;for(const l of Object.values(led))if(l.length>1){nr++;for(const i of l)grupp[i]=nr}fs.writeFileSync(__dirname+'/grupper.json',JSON.stringify(grupp,null,1)+'\n');
const antal={},alla=[];for(const n of N){const b=B.filter(q=>q.niva===n),kvar={},tot={};for(const f in G)kvar[f]=b.filter(q=>q.format===f).map(q=>q.id),tot[f]=kvar[f].length;const mix=[];
 for(;;){const m=Object.fromEntries(Object.entries(G).map(([k,g])=>[k,Math.min(g[0],kvar[k].length)]));let s=Object.values(m).reduce((a,b)=>a+b);while(s<15){const k=Object.keys(G).filter(k=>m[k]<G[k][1]&&m[k]<kvar[k].length).sort((a,b)=>(kvar[b].length-m[b])/tot[b]-(kvar[a].length-m[a])/tot[a])[0];if(!k)break;m[k]++;s++}if(s<15)break;
  // välj frågor: först ur de grupper som har flest kvar, så att de sprids över testen
  const test=[],tagna=new Set(),kvarG={};for(const k in kvar)for(const i of kvar[k])if(grupp[i])kvarG[grupp[i]]=(kvarG[grupp[i]]||0)+1;let ok=true;
  for(const k of Object.keys(G).sort((a,b)=>kvar[a].length-kvar[b].length))for(let x=0;x<m[k];x++){const i=kvar[k].filter(i=>!grupp[i]||!tagna.has(grupp[i])).sort((a,b)=>(kvarG[grupp[b]]||0)-(kvarG[grupp[a]]||0))[0];if(!i){ok=false;break}test.push(i);if(grupp[i])tagna.add(grupp[i]);kvar[k]=kvar[k].filter(y=>y!==i)}
  if(!ok)break;alla.push(test);mix.push(Object.values(m).join('/'))}
 antal[n]=mix.length;console.log(n,'test utan upprepning:',mix.length,mix.join('  '),'kvar',JSON.stringify(Object.fromEntries(Object.entries(kvar).map(([k,l])=>[k,l.length]))))}
const ids=alla.flat(),krock=alla.filter(t=>{const g=t.map(i=>grupp[i]).filter(Boolean);return new Set(g).size<g.length}).length;console.log({grupper:nr,fragorIGrupp:Object.keys(grupp).length,storsta:Math.max(...Object.values(led).map(l=>l.length)),upprepade:ids.length-new Set(ids).size,testMedTvaUrSammaGrupp:krock,femtonIVarje:alla.every(t=>t.length===15)});
module.exports={grupp,antal};
