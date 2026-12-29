// Som ordlista.cjs men med mellanslag vid varje elementgräns (nära renderad text).
const {JSDOM}=require('jsdom');const fs=require('fs');
const ord=(f)=>{const d=new JSDOM(fs.readFileSync(f,'utf8')).window.document;const m=d.querySelector('main')||d.body;const k=m.cloneNode(true);
k.querySelectorAll('script, style, noscript, template, [aria-hidden="true"], [data-site-chrome]').forEach(e=>e.remove());
const INL=new Set(['A','STRONG','EM','B','I','SPAN','CODE','SUB','SUP','ABBR']);
let t='';const w=(n)=>{for(const c of n.childNodes){if(c.nodeType===3)t+=c.nodeValue;else if(c.nodeType===1){const inl=INL.has(c.tagName)&&!(c.className||'').toString().match(/ov-|sess-/);if(!inl)t+=' ';w(c);if(!inl)t+=' '}}};w(k);
return t.replace(/\s+/g,' ').trim().split(' ').filter(x=>/[\p{L}\p{N}]/u.test(x))};
const s=process.argv[2];const a=ord('html-fore/_artiklar_'+s+'.html'),b=ord('html-efter/_artiklar_'+s+'.html');
const c=(l)=>l.reduce((m,x)=>(m[x]=(m[x]||0)+1,m),{});const A=c(a),B=c(b);
const d=[];for(const x of new Set([...a,...b])){const y=(B[x]||0)-(A[x]||0);if(y)d.push([x,y])}
d.sort((p,q)=>p[1]-q[1]);console.log(s,a.length,'->',b.length);console.log(d.map(([x,y])=>x+':'+y).join('  '));
