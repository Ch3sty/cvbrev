// Kör grupperna samtidigt och slår ihop dem till ny-<nivå>.json i fast ordning.
const {spawn}=require('child_process'),fs=require('fs');const A=JSON.parse(fs.readFileSync('antal.json')),G=['vrid,udda','vy','vyer','antal','snitt','fattas','ihop','platt'];
// Stapelsorterna delar kroppar och körs därför efter varandra. Resten går samtidigt.
const kor=(g,upptaget='')=>new Promise((ok,nej)=>spawn(process.execPath,['gen.cjs',g,upptaget],{stdio:'inherit'}).on('exit',k=>k?nej(Error(g)):ok()));
const staplar=['vy','vyer','antal','snitt'];
Promise.all([...G.filter(g=>!staplar.includes(g)).map(g=>kor(g)),(async()=>{for(const [i,s] of staplar.entries())await kor(s,staplar.slice(0,i).join())})()]).then(()=>{const D=G.map(g=>JSON.parse(fs.readFileSync(`del-${g}.json`)));for(const n of ['grund','avancerad','expert']){const u=Object.keys(A).flatMap(s=>D.flatMap(d=>d[n]).filter(q=>q.sort===s));fs.mkdirSync('arb/fore-lage',{recursive:true});fs.writeFileSync(`arb/fore-lage/ny-${n}.json`,JSON.stringify(u));console.log(n,u.length)}G.forEach(g=>fs.unlinkSync(`del-${g}.json`))}).catch(e=>{console.error(e);process.exit(1)});
