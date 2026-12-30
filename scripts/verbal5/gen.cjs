// Bygger src/lib/verbalV5/bank-*.json ur kalla/*.txt (skrivna för hand). Facit, avgörande mening och
// förklaring kommer från samma rad. Körs: node scripts/verbal5/gen.cjs. Läs LASMIG.md först.
const fs=require('fs'),path=require('path');process.chdir(__dirname);const N={grund:['grund','vb-g'],avancerad:['avancerad','vb-a'],expert:['expert','vb-e'],val:['val','vb-v']};
const SV={S:'sant',F:'falskt',G:'gar-inte'},TYP={om:'omskrivning',tv:'tva-uppgifter',kv:'mangdord',gr:'fel-grupp',ti:'tid',or:'orsak',eg:'egen-kunskap',ov:'for-stor-slutsats',vi:'villkor'},QT={hu:'huvudtanke',fo:'slutsats',sv:'prova-slutsats',an:'antagande',me:'saknad-uppgift',or:'orsak'};
const meningar=t=>t.match(/[^.!?]+(?:[.](?=\d)[^.!?]*)*[.!?]+[”"]?(?:\s|$)/g).map(s=>s.trim());
const st=t=>t.replace(/\u0001/g,'\n\n');
const fel=[];
const hitta=(k,nyckel,var_)=>{const tr=[];k.forEach((x,i)=>meningar(x.text).forEach(m=>{const p=m.toLowerCase().indexOf(nyckel.toLowerCase());if(p>=0)tr.push({kalla:i,mening:m,nyckel:m.slice(p,p+nyckel.length)})}));if(tr.length!==1){fel.push(`${var_}: "${nyckel}" finns ${tr.length} gånger`)}return tr[0]};
const parse=(niva)=>{const [f,pre]=N[niva];return [f+'.txt',f+'2.txt',f+'3.txt'].map(x=>fs.readFileSync('kalla/'+x,'utf8').replace(/\r/g,'')+'\n').join('\n').replace(/ ¶ /g,'\u0001').replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').split(/^# /m).slice(1).map((b,i)=>{const r=b.trim().split('\n').map(x=>x.trim()).filter(Boolean),[titel,amne]=r[0].split('|').map(x=>x.trim()),id=`${pre}-${String(i+1).padStart(2,'0')}`,kallor=[],u=[];
 for(const l of r.slice(1)){let m;if(m=l.match(/^[AB]>([^>]+)>(.+)$/))kallor.push({rubrik:m[1],text:st(m[2])});
  else if(m=l.match(/^([SFG])\|(..)\|([^|]+)\|([^|]+)\|(.+)$/)){const nk=m[3].match(/\[(.+)\]/);if(!nk||!TYP[m[2]]){fel.push(id+' '+l);continue}u.push({sort:'pastaende',fraga:m[3].replace(/[\[\]]/g,''),nyckel:nk[1],svar:SV[m[1]],typ:TYP[m[2]],stod:m[4].split(';;').map(x=>hitta(kallor,x.trim(),id)),forklaring:m[5]})}
  else if(m=l.match(/^Q\|(..)\|([^|]+)\|(.+)$/)){if(!QT[m[1]])fel.push(l);u.push({sort:'val',fraga:m[2],svar:-1,typ:QT[m[1]],stod:[hitta(kallor,m[3].trim(),id)],alternativ:[]})}
  else if(m=l.match(/^([+-])\|([^|]+)\|(.+)$/)){const q=u[u.length-1];if(m[1]==='+'){if(q.svar>=0)fel.push(id+' två rätt');q.svar=q.alternativ.length}q.alternativ.push({text:m[2],varfor:m[3]})}
  else if(!kallor.length)kallor.push({rubrik:titel,text:st(l)});else fel.push(id+' okänd rad: '+l.slice(0,60))}
 return{id,niva:niva==='val'?'expert':niva,titel,amne,kallor,uppgifter:u}})};
const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const ut={};let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
for(const n of ['grund','avancerad','expert','val'])ut[n]=parse(n);
// ordningen: varje svar ska vara lika vanligt på varje plats
for(const n of ['grund','avancerad','expert']){const T=[0,1,2,3].map(()=>({sant:0,falskt:0,'gar-inte':0}));for(const x of ut[n]){let b,bv=1e9;for(const p of perm([0,1,2,3])){const v=p.reduce((a,j,i)=>a+T[i][x.uppgifter[j].svar],0)+rnd()*.9;if(v<bv){bv=v;b=p}}x.uppgifter=b.map(j=>x.uppgifter[j]);x.uppgifter.forEach((u,i)=>T[i][u.svar]++)}}
{const T=[0,0,0,0];for(const x of ut.val)for(const u of x.uppgifter){const m=Math.min(...T),k=[0,1,2,3].filter(i=>T[i]===m),z=k.includes(u.svar)?u.svar:k[Math.floor(rnd()*k.length)];[u.alternativ[z],u.alternativ[u.svar]]=[u.alternativ[u.svar],u.alternativ[z]];u.svar=z;T[z]++}}
for(const n in ut)ut[n].forEach(x=>x.uppgifter.forEach((u,i)=>{u.id=`${x.id}-${i+1}`}));
if(fel.length){console.log(fel.join('\n'));process.exit(1)}
// Appens form. Påståendena: sant, falskt, går inte. Expert bär svaren som alternativ.
const FACIT={sant:'true',falskt:'false','gar-inte':'cannot_say'},NIVA={grund:1,avancerad:2,expert:3};
const TRE=[['true','Sant'],['false','Falskt'],['cannot_say','Går inte att avgöra']];
const stallen=u=>u.stod.map(s=>({kalla:s.kalla,mening:s.mening,nyckel:s.nyckel}));
// Går inte att avgöra: meningen visas som det närmaste texten kommer, inte som ett stöd.
const stod=u=>u.svar==='gar-inte'?{stod:[],narmast:u.stod[0].mening}:{stod:[...new Set(u.stod.map(s=>s.mening))]};
// Familjen passen tränar på och statistiken grupperar efter (VN_FAMILJER i pass-typer.ts).
const familj=u=>u.svar==='gar-inte'?'utanfor':u.typ==='mangdord'?'kvantor':['tva-uppgifter','villkor','orsak'].includes(u.typ)?'slutledning':'direkt';
const klassisk=x=>({id:x.id,title:x.titel,difficulty:NIVA[x.niva],topic:x.amne,text:x.kallor[0].text,statements:x.uppgifter.map(u=>({text:u.fraga,correctAnswer:FACIT[u.svar],explanation:u.forklaring,...stod(u),typ:familj(u),sort:u.typ,jamfor:{stallen:stallen(u),nyckel:u.nyckel}}))});
const expert=x=>({id:x.id,title:x.titel,type:'word_problem',topic:x.amne,difficulty:3,contextText:x.kallor.map(k=>x.kallor.length>1?k.rubrik+': '+k.text:k.text).join('\n\n'),...(x.kallor.length>1?{kallor:x.kallor}:{}),
 questions:x.uppgifter.map((u,i)=>{const g={id:u.id,passageId:x.id,questionNumber:i+1,questionText:u.fraga,difficulty:3};
  if(u.sort==='pastaende'){const r=FACIT[u.svar];return{...g,options:TRE.map(([id,text])=>({id,text,isCorrect:id===r})),correctAnswerId:r,explanation:u.forklaring,...stod(u),form:'tre',sort:u.typ,jamfor:{stallen:stallen(u),nyckel:u.nyckel}}}
  return{...g,options:u.alternativ.map((a,j)=>({id:'abcd'[j],text:a.text,isCorrect:j===u.svar})),correctAnswerId:'abcd'[u.svar],explanation:u.alternativ[u.svar].varfor,stod:u.stod.map(s=>s.mening),form:'rader',sort:u.typ,jamfor:{stallen:stallen(u),varfor:Object.fromEntries(u.alternativ.map((a,j)=>['abcd'[j],a.varfor]))}}})});
const skriv=(n,l)=>fs.writeFileSync(path.join('../../src/lib/verbalV5',`bank-${n}.json`),JSON.stringify(l,null,1)+'\n');
skriv('grund',ut.grund.map(klassisk));skriv('avancerad',ut.avancerad.map(klassisk));skriv('expert',[...ut.expert,...ut.val].map(expert));
console.log(Object.entries(ut).map(([n,l])=>`${n}: ${l.length} texter, ${l.reduce((a,x)=>a+x.uppgifter.length,0)} uppgifter`).join('\n'));
