const {chromium}=require('playwright'),path=require('path'),fs=require('fs')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage({viewport:{width:384,height:216}})
p.setDefaultTimeout(180000);p.on('pageerror',e=>console.log(e.message.slice(0,130)));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,180))})
await require('./checkpoints.cjs')(p,'chaos')
await p.addInitScript(()=>{let q=[],tick=10;window.requestAnimationFrame=f=>q.push(f);window.nextFrames=n=>{for(let i=0;i<n;i++){window.checkpointFrame?.(i,n);let a=q;q=[];tick+=1000/60;for(let f of a)f(tick)}}})
await p.goto(require('url').pathToFileURL(path.resolve('./site/index.html')).href+'?n=island#test')
await p.waitForFunction(()=>window.readTrial,null,{polling:100,timeout:60000})
await p.addStyleTag({content:'#stat{visibility:hidden}'})
const k=p.keyboard,assert=require('node:assert/strict'),go=n=>p.evaluate(n=>nextFrames(n),n),read=()=>p.evaluate(()=>readTrial())
await go(10)
for(let mode of ['chain','roof']){
 await p.selectOption('#crash',mode)
 let times=[]
 for(let n=0;n<192;n+=12){
 times.push(...await p.evaluate(()=>Array.from({length:12},()=>{const t=performance.now();nextFrames(1);return performance.now()-t})))
 if([72,108,180].includes(n))await p.screenshot({path:mode+n+'.jpg'})
 }
 let a=await read()
 console.log(mode,a.collisions,a.crushed,a.autos.at(-1),a.breaks,times.sort((a,b)=>a-b)[182],times.at(-1))
 assert(mode==='chain'?a.collisions>=3:a.crushed>=1)
}
}finally{await b.close()}})()



