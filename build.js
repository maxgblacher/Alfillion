const fs=require('fs');
const hashSrc=`function hash(s){let a=0xdeadbeef^77,b=0x41c6ce57^77;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return (4294967296*(2097151&b)+(a>>>0)).toString(36)}`;
eval(hashSrc);
// your own list goes in names.json (keep it private); otherwise the example is used
const file=fs.existsSync('names.json')?'names.json':'names.example.json';
const {question,tiers,shared}=JSON.parse(fs.readFileSync(file,'utf8'));
const map={}, pts={};
for(const [p,list] of Object.entries(tiers)) for(const names of list){ pts[names[0]]=+p;
  for(const n of names) for(const k of [n,n.replace(/ /g,'')]){
    if(k in map && map[k]!==+p) throw new Error('clash '+k); map[k]=+p;
  }
}
for(const [k,who] of Object.entries(shared)){
  if(k in map) throw new Error('clash '+k);
  const set=new Set(who.map(w=>{if(!(w in pts))throw new Error('missing '+w);return pts[w]}));
  map[k]=set.size===1?[...set][0]:-1;
}
const table={};for(const [k,v] of Object.entries(map)){const h=hash(k);if(h in table)throw new Error('collision');table[h]=v}
const html=fs.readFileSync('template.html','utf8').replace('__TABLE__',JSON.stringify(table)).replace('__HASH__',hashSrc).replace('__QUESTION__',()=>question);
fs.writeFileSync('index.html',html);
// checks against the built page's own matcher
const js=html.split('<script>')[1].split('</script>')[0];
const core=js.slice(js.indexOf('function hash'),js.indexOf('let timer'));
const judge=new Function('T',core+';return judge')(table);
for(const [p,list] of Object.entries(tiers)) for(const [n] of list) if(judge(n)!==+p) throw new Error('bad '+n);
console.log('built from',file,'-',Object.keys(pts).length,'answers');
