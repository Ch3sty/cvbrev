// Fristående kontroll av bankerna. Delar ingen kod med gen.cjs. Kör: node scripts/verbal5/kontroll.cjs
const fs=require('fs');process.chdir(__dirname);const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const BAK={true:'sant',false:'falskt',cannot_say:'gar-inte'};
const B=['grund','avancerad','expert'].flatMap(n=>J(`../../src/lib/verbalV5/bank-${n}.json`).map(p=>({id:p.id,niva:n,titel:p.title,kallor:p.kallor??[{rubrik:p.title,text:p.text??p.contextText}],uppgifter:(p.statements??p.questions).map((q,i)=>{const val=q.form==='rader',svar=q.correctAnswer??q.correctAnswerId;return{id:q.id??`${p.id}-${i+1}`,sort:val?'val':'pastaende',fraga:q.text??q.questionText,nyckel:q.jamfor.nyckel,typ:q.sort,stod:q.jamfor.stallen,forklaring:q.explanation,svar:val?'abcd'.indexOf(svar):BAK[svar],alternativ:val?q.options.map(o=>({text:o.text,varfor:q.jamfor.varfor[o.id]})):undefined}})}))),U=B.flatMap(x=>x.uppgifter.map((u,i)=>({...u,i,x}))),P=U.filter(u=>u.sort==='pastaende'),V=U.filter(u=>u.sort==='val');
const fel=[],varn=[];const W=t=>t.toLowerCase().match(/[a-zåäöéü0-9]+/g)??[],ord=t=>t.split(/\s+/).filter(Boolean).length;
const andel=(a,b)=>+(100*a/b).toFixed(1);
// 1 citat ordagrant, nyckeln i meningen, meningen hel
for(const u of U){for(const s of u.stod){const t=u.x.kallor[s.kalla].text;const p=t.indexOf(s.mening);if(p<0)fel.push(u.id+' citatet finns inte');if(t.indexOf(s.mening,p+1)>=0)fel.push(u.id+' citatet finns två gånger');if(!/[.!?][”"]?$/.test(s.mening))fel.push(u.id+' halv mening');if(p>0&&!/([.!?:][”"]? |\n\n)$/.test(t.slice(Math.max(0,p-3),p)))fel.push(u.id+' börjar mitt i: '+s.mening.slice(0,40));if(!s.mening.includes(s.nyckel))fel.push(u.id+' nyckel')}
 if(u.nyckel&&!u.fraga.includes(u.nyckel))fel.push(u.id+' nyckel i påståendet');if(!u.forklaring&&u.sort==='pastaende')fel.push(u.id+' saknar förklaring')}
// 2 id, längder, tecken
if(new Set(U.map(u=>u.id)).size!==U.length)fel.push('dubbla id');
const L=B.map(x=>x.kallor.reduce((a,k)=>a+ord(k.text),0));B.forEach((x,i)=>{if(L[i]<70||L[i]>140)varn.push(`${x.id} ${L[i]} ord`);if(x.uppgifter.length!==4)fel.push(x.id+' inte fyra')});
const allt=JSON.stringify(B);if(/[—–]/.test(allt))fel.push('tankstreck');if(/\u00ad|  |¶|\u0001/.test(allt))varn.push('dubbla blanksteg eller mjukt bindestreck');
// Stycken: två till fyra i varje text på 70 ord eller mer, inget under 12 ord
B.forEach(x=>x.kallor.forEach(k=>{const s=k.text.split('\n\n');if((ord(k.text)>=70&&s.length<2)||s.length>4)fel.push(x.id+' stycken '+s.length);s.forEach(d=>{if(ord(d)<12)varn.push(x.id+' kort stycke')})}));
if(new Set(B.map(x=>x.titel)).size!==B.length)fel.push('dubbel titel: '+B.map(x=>x.titel).filter((t,i,a)=>a.indexOf(t)!==i));
// 3 fördelning
const ant=(l,f)=>l.reduce((o,x)=>(o[f(x)]=(o[f(x)]??0)+1,o),{});
const rap={texter:B.length,pastaenden:P.length,val:V.length,ordPerText:{min:Math.min(...L),median:[...L].sort((a,b)=>a-b)[L.length>>1],max:Math.max(...L)},svar:ant(P,u=>u.svar),svarPerNiva:Object.fromEntries(['grund','avancerad','expert'].map(n=>[n,ant(P.filter(u=>u.x.niva===n),u=>u.svar)])),plats:[0,1,2,3].map(i=>ant(P.filter(u=>u.i===i),u=>u.svar)),valPlats:ant(V,u=>'ABCD'[u.svar]),typ:ant(P,u=>u.typ),typSvar:ant(P,u=>u.typ+' '+u.svar)};
// 4 ledtrådar: längd och ord
const MED=l=>+(l.reduce((a,b)=>a+b,0)/l.length).toFixed(1);rap.ordIPastaende=Object.fromEntries(['sant','falskt','gar-inte'].map(k=>[k,MED(P.filter(u=>u.svar===k).map(u=>ord(u.fraga)))]));
const LED={absoluta:/\b(alla|allt|alltid|aldrig|endast|bara|samtliga|ingen|inga|inget|inte någon|enbart|helt|varje)\b/i,kan:/\b(kan|kunde|får)\b/i,framtid:/\bkommer att\b|\bblir\b/i,inte:/\binte\b/i,flesta:/\b(de flesta|mer än hälften|majoritet)/i,orsak:/\b(eftersom|på grund av|beror|tack vare|för att)\b/i,jamforelse:/\b(än|mer|fler|färre|mindre)\b/i,siffra:/\d/};
rap.ledord={};for(const k in LED){const t=P.filter(u=>LED[k].test(u.fraga));const c=ant(t,u=>u.svar);rap.ledord[k]={antal:t.length,...c,storst:andel(Math.max(...Object.values(c),0),t.length)}}
const rl=V.map(u=>{const l=u.alternativ.map(a=>a.text.length);return{l:l[u.svar]===Math.max(...l),k:l[u.svar]===Math.min(...l)}});rap.valRattLangst=andel(rl.filter(x=>x.l).length,V.length);rap.valRattTydligtLangst=andel(V.filter(u=>{const l=u.alternativ.map(a=>a.text.length),r=l.splice(u.svar,1)[0];return r>1.1*Math.max(...l)}).length,V.length);rap.valRattKortast=andel(rl.filter(x=>x.k).length,V.length);
V.forEach(u=>{if(u.alternativ.length!==4||u.svar<0||u.alternativ.some(a=>!a.varfor))fel.push(u.id+' alternativ')});
// 5 kan ett program gissa svaret utan texten? Bayes på orden, en text i taget hålls utanför
const bayes=(l)=>{const K=['sant','falskt','gar-inte'];const T=[...new Set(l.map(u=>u.t))];let r=0;const F=u=>[...new Set([...W(u.fraga),'pos'+u.i,'len'+Math.min(5,Math.floor(ord(u.fraga)/4))])];for(const t of T){const tr=l.filter(u=>u.t!==t),c={},n={};K.forEach(k=>{c[k]={};n[k]=0});tr.forEach(u=>{n[u.svar]++;F(u).forEach(w=>c[u.svar][w]=(c[u.svar][w]??0)+1)});l.filter(u=>u.t===t).forEach(u=>{let b,bv=-1e9;for(const k of K){const v=Math.log(n[k]/tr.length)+F(u).reduce((a,w)=>a+Math.log(((c[k][w]??0)+1)/(n[k]+2)),0);if(v>bv){bv=v;b=k}}if(b===u.svar)r++})}return andel(r,l.length)};
const V1='../../src/lib/verbalTest';const las=d=>fs.readdirSync(d).filter(f=>f.endsWith('.json')).flatMap(f=>{const j=J(d+'/'+f);return Array.isArray(j)?j:j.passages??[]}).filter(x=>x.statements);
const G={g:las(V1+'V1'),a:las(V1+'V2')},M={true:'sant',false:'falskt',cannot_say:'gar-inte'},gam=[...G.g,...G.a].flatMap(x=>x.statements.map((s,i)=>({fraga:s.text,svar:M[s.correctAnswer],i,t:x.id})));
// Samma enkla knep på gamla och nya: framtid = går inte, absolut ord = falskt, kan = sant, annars platsen i texten
const knep=u=>/kommer att/i.test(u.fraga)?'gar-inte':/\b(alla|alltid|aldrig|endast|bara|samtliga|ingen|inga|enbart|helt|varje)\b/i.test(u.fraga)?'falskt':/\bkan\b/i.test(u.fraga)?'sant':['sant','falskt','sant','gar-inte'][u.i];
const ny=P.map(u=>({fraga:u.fraga,svar:u.svar,i:u.i,t:u.x.id}));
rap.utanText={program:{gamla:bayes(gam),nya:bayes(ny)},knep:{gamla:andel(gam.filter(u=>knep(u)===u.svar).length,gam.length),nya:andel(ny.filter(u=>knep(u)===u.svar).length,ny.length)},basta_enda_svar:{gamla:andel(Math.max(...Object.values(ant(gam,u=>u.svar))),gam.length),nya:andel(Math.max(...Object.values(ant(ny,u=>u.svar))),ny.length)}};
// 6 likhet: påståenden mot varandra och mot de gamla, texter mot de gamla
const STOP=new Set('och att det som en ett i på av för med den de är har inte till än om så men var när kan får ska'.split(' '));const S=t=>new Set(W(t).filter(w=>!STOP.has(w))),jac=(a,b)=>{let n=0;a.forEach(w=>b.has(w)&&n++);return n/(a.size+b.size-n)};
const s=ny.map(u=>S(u.fraga)),g=gam.map(u=>S(u.fraga));let m1=[0],m2=[0];s.forEach((a,i)=>{s.forEach((b,j)=>{if(j>i){const v=jac(a,b);if(v>m1[0])m1=[+v.toFixed(2),ny[i].fraga,ny[j].fraga]}});g.forEach((b,j)=>{const v=jac(a,b);if(v>m2[0])m2=[+v.toFixed(2),ny[i].fraga,gam[j].fraga]})});rap.likastNya=m1;rap.likastMotGamla=m2;
const tx=B.map(x=>S(x.kallor.map(k=>k.text).join(' '))),tg=[...G.g,...G.a].map(x=>S(x.text));let m3=[0];tx.forEach((a,i)=>[...tx.slice(i+1),...tg].forEach(b=>{const v=jac(a,b);if(v>m3[0])m3=[+v.toFixed(2),B[i].id]}));rap.likastText=m3;
rap.fel=fel.length;rap.varningar=varn;console.log(JSON.stringify(rap,null,1));if(fel.length){console.log('FEL\n'+fel.join('\n'));process.exit(1)}
