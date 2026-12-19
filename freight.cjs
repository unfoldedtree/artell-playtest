const {chromium}=require('playwright'),path=require('path'),fs=require('fs')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage({viewport:{width:384,height:216}})
p.setDefaultTimeout(180000);p.on('pageerror',e=>console.log(e.message.slice(0,130)));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,180))})
await require('./checkpoints.cjs')(p,'freight')
await p.addInitScript(()=>{let q=[],tick=10;window.requestAnimationFrame=f=>q.push(f);window.nextFrames=n=>{for(let i=0;i<n;i++){window.checkpointFrame?.(i,n);let a=q;q=[];tick+=1000/60;for(let f of a)f(tick)}}})
await p.goto(require('url').pathToFileURL(path.resolve('./site/index.html')).href+'?n=island#test')
await p.waitForFunction(()=>window.readTrial,null,{polling:100,timeout:60000})
await p.addStyleTag({content:'#stat{visibility:hidden}'})
const k=p.keyboard,assert=require('node:assert/strict'),go=n=>p.evaluate(n=>nextFrames(n),n),read=()=>p.evaluate(()=>readTrial())
await go(12);await p.selectOption('#grid','256');await go(3)
let a=await read()
for(let kind of ['rig','pickup','van','delivery']){
 const states=a.autos.filter((_,i)=>a.kinds[i]===kind).map(c=>c[0])
 console.log(kind,states.length,states.filter(s=>s==='drive').length)
 assert(states.includes('park')&&states.includes('drive'))
}
await p.selectOption('#traffic','parked')
for(const x of [14.4,25.6]){
 await k.press('r');await go(3)
 await p.evaluate(x=>wallTrial(x,0,7.4),x);await go(4)
 await k.press('f');await go(42)
 a=await read()
 const i=a.autos.findIndex((c,i)=>a.kinds[i]==='rig'&&c[2]===20&&c[4]<6&&c[4]>4)
 assert(a.autos[i][1]===1)
 await k.press('g');await go(49);assert.equal((await read()).carried,'rig/1/0')
 console.log('grab',x)
}
await k.press('r');await go(4);await p.evaluate(()=>wallTrial(20,0,2.6));await go(3)
await k.press('f');await go(42);await k.press('g');await go(6)
a=await read();assert(!a.carried&&!a.autos.some(c=>c[1]))
console.log('behind ignored')
await p.selectOption('#traffic','normal')
await p.selectOption('#crash','semi')
for(let i=0;i<270;i+=15){
 await go(15)
 if([0,75,120,150,180,240].includes(i))await p.screenshot({path:'semi'+i+'.jpg'})
 if(i===75)assert.equal((await read()).carried,'freight')
}
a=await read();console.log('strike',a.hitches,a.breaks,a.slabLoss,a.carHits,a.kinds.slice(-2),a.autos.slice(-2));assert(a.hitches>=1&&a.breaks>=2&&a.autos.slice(-2).every(c=>c[4]<-8))
}finally{await b.close()}})()

