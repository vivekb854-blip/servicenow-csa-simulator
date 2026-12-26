const fs=require('fs'),vm=require('vm'),assert=require('assert')
const js=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
let saved={},dom={},ctx={assert,document:{body:{classList:{toggle(){}}},getElementById:()=>dom,querySelector:()=>dom},window:{scrollTo(){}},localStorage:{setItem:(k,v)=>saved[k]=v,getItem:k=>saved[k]},confirm:()=>true,setInterval(){}}
vm.runInNewContext(js+`
assert.equal(new Set(all.map(f=>f.term)).size,192)
for(let f of all)for(let t of [0,1,2]){
let q=make(f,t);assert.equal(new Set(q.options.map(x=>x.text)).size,4)
q.picks=q.options.flatMap((o,i)=>o.ok?[i]:[]);assert(correct(q));q.picks.pop();assert(!correct(q))}
for(let i=0;i<50;i++){
start(-1);let qs=state.run.qs;assert.equal(new Set(qs.map(q=>q.term)).size,60);assert.deepEqual(counts,pools.map((_,d)=>qs.filter(q=>q.d===d).length))
state.run=null}
start(-1);state.run.end=Date.now()-1;tick();assert.equal(misses().length,60)
start(-2);for(let q of state.run.qs){q.picks=q.options.flatMap((o,i)=>o.ok?[i]:[]);advance();advance()}
assert.equal(misses().length,0);assert.equal(state.log.at(-1).score,100)
for(let i=0;i<6;i++){start(i);assert.equal(state.run.qs.length,10);discard()}
`,ctx)
console.log('Passed')
