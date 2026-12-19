const {chromium}=require('playwright'),path=require('path'),fs=require('fs')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage({viewport:{width:384,height:216}})
p.setDefaultTimeout(180000);p.on('pageerror',e=>console.log(e.message.slice(0,130)));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,180))})
await require('./checkpoints.cjs')(p,'combat')
await p.addInitScript(()=>{let q=[],tick=10;window.requestAnimationFrame=f=>q.push(f);window.nextFrames=n=>{for(let i=0;i<n;i++){window.checkpointFrame?.(i,n);let a=q;q=[];tick+=1000/60;for(let f of a)f(tick)}}})
await p.goto(require('url').pathToFileURL(path.resolve('./site/index.html')).href+'?n=island#test')
await p.waitForFunction(()=>window.readTrial,null,{polling:100,timeout:60000})

const k=p.keyboard,assert=require('node:assert/strict'),go=n=>p.evaluate(n=>nextFrames(n),n),read=()=>p.evaluate(()=>readTrial())
await go(12)
const reset=async()=>{await k.press('r');await go(4)},shot=async name=>p.screenshot({path:name+'.jpg'})
await k.down('f');await go(55);await shot('power')
assert((await read()).heldPunch>.8)
await k.up('f');await go(14);let a=await read();console.log('launch',a.autos[0]);assert(a.finishHit&&a.autos[0][0]==='air')
await reset()
for(let j=1;j<=3;j++){
 await k.press('f');await go(31);a=await read()
 console.log('combo',j,a.combo,a.lastFist,a.autos[0])
 assert.equal(a.combo,j);assert.equal(a.lastFist,j%2?-1:1)
}
assert(a.finishHit)
await reset();await k.press('e');await go(25);a=await read();console.log('slam',a.thrownBySlam);assert(a.thrownBySlam>=1)
await reset();await k.down('Shift');await k.down('w');await go(8);await k.up('w');await k.up('Shift');a=await read();console.log('tackle',a.tackle);assert(a.tackle>0)
await reset();await k.press('g');await go(58);await shot('aim')
assert.match(await p.locator('#arc path:visible').first().getAttribute('d'),/^M.+L/)
await p.evaluate(()=>document.getElementById('stat').click());await go(38);assert((await read()).statsOn)
console.log('combat passed')
}finally{await b.close()}})()


