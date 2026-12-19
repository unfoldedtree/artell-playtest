const {chromium}=require('playwright'),path=require('path'),fs=require('fs')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage({viewport:{width:384,height:216}})
p.setDefaultTimeout(180000);p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(-180))})
await require('./checkpoints.cjs')(p,'trafficCheck')
await p.addInitScript(()=>{let q=[],tick=10;window.requestAnimationFrame=f=>q.push(f);window.nextFrames=n=>{for(let i=0;i<n;i++){window.checkpointFrame?.(i,n);let a=q;q=[];tick+=1000/60;for(let f of a)f(tick)}}})
await p.goto(require('url').pathToFileURL(path.resolve('./site/index.html')).href+'?n=island#test')
await p.waitForFunction(()=>window.readTrial,null,{polling:100,timeout:60000})
await p.addStyleTag({content:'#stat{visibility:hidden}'})
const k=p.keyboard,assert=require('node:assert/strict'),go=n=>p.evaluate(n=>nextFrames(n),n),read=()=>p.evaluate(()=>readTrial())
await go(4)
for(let mode of ['parked','light','normal','busy']){
 await p.selectOption('#grid','256');await p.selectOption('#traffic',mode);await go(5)
 const a=await read(),moving=a.autos.filter(c=>c[0]==='drive').length
 console.log(mode,a.autos.length,moving,a.traffic)
 assert.equal(moving===0,mode==='parked')
}
await k.down('ArrowRight');await go(38);await k.up('ArrowRight');await go(80)
await p.evaluate(()=>actorShot(-17,5.6,11,8,1,10))
await p.screenshot({path:'trafficTown.jpg'})
for(const kind of ['park','avenue','side']){
 await k.press('r');await go(32)
 let a=await read(),i=a.autos.findIndex(([s,,x,,z,v])=>x>32&&x<90&&z>28&&z<99&&(kind==='park'?s==='park':v>0&&(kind==='side'?x%20===10:z%30===9.25)))
 assert(i>0)
 console.log(kind,i,a.autos[i])
 await p.evaluate(i=>trafficTrial(i),i);await go(2)
 await k.press('f');await go(40)
 a=await read();console.log('dent',a.autos[i]);assert(a.autos[i][1]>0)
 await k.press('g');await go(53);a=await read();console.log('lift',a.carried);assert.equal(a.autos[i][0],'carry')
 await k.press('g');await go(24);assert.equal((await read()).autos[i][0],'air')
}
console.log('traffic passed')
}finally{await b.close()}})()

