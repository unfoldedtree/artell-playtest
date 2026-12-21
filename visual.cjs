const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const fs=require('node:fs')
const release=JSON.parse(fs.readFileSync('./site/release.json','utf8'))
const start=fs.readFileSync('./site/index.html','utf8').slice(0,12000)
assert.match(start,/rel="manifest" href="\.\/app\.webmanifest"/)
assert(start.includes('content="'+release.version+'"')&&/^[a-f0-9]{16}$/.test(release.version))
assert(start.includes("serviceWorker.register('./sw.js'")&&start.includes('installArtell')&&start.includes('beforeinstallprompt'))
const manifest=JSON.parse(fs.readFileSync('./site/app.webmanifest','utf8'))
for(const item of manifest.icons)assert(fs.existsSync('./site/'+item.src))
assert(fs.existsSync('./site/sw.js'))
;(async () => {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
  try {
    for (const mobile of [false,true]) {
      const viewport = mobile ? {width:844,height:390} : {width:640,height:360}
      const page = await browser.newPage({viewport,isMobile:mobile,hasTouch:mobile})
      page.on('pageerror',err=>{ console.error(err);process.exitCode=1 })
      page.setDefaultTimeout(150000)
      await page.goto(pathToFileURL('./site/index.html').href)
      if(mobile)await page.locator('#pauseBtn').tap({timeout:150000})
      if(mobile)await page.locator('#phoneHome button',{hasText:'Game'}).tap()
      await page.locator('#crash').waitFor({state:'visible',timeout:150000})
      if(mobile)await page.locator('#resume').tap()
      assert.equal(await page.locator('#lift').isVisible(),mobile)
      // Crime Radar adds a hidden map canvas when the phone opens.
      const canv = page.locator('body > canvas[data-engine^="three.js"]')
      assert.equal(await canv.count(),1)
      assert(await canv.isVisible())
      await page.addStyleTag({content:'#hud {visibility:hidden!important}'})
      const img = await page.screenshot({path:mobile?'mobile.png':'desktop.png'})
      const score = await page.evaluate(async src=>{
        const image = new Image()
        image.src=src
        await image.decode()
        const ctx=document.createElement('canvas').getContext('2d')
        ctx.drawImage(image,0,0,96,54)
        const p=ctx.getImageData(0,0,96,54).data
        const colors=new Set()
        for(let j=0;j<p.length;j+=4) colors.add((p[j]>>4)*256+(p[j+1]>>4)*16+(p[j+2]>>4))
        return colors.size
      },'data:image/png;base64,'+img.toString('base64'))
      console.log(mobile?'mobile':'desktop',score,'quantized colors')
      assert(score>24,'Blank or extremely low-detail scene')
      if(mobile){
 const p=page
 assert.equal(await p.inputValue('#grid'),'nyc')
 await p.waitForTimeout(600)
  await p.evaluate(()=>{window.pad={axes:[0,0,0,0],buttons:Array.from({length:17},()=>({value:0,pressed:false})),connected:true,mapping:'standard',id:'Xbox'};navigator.getGamepads=()=>[pad]})
 await p.evaluate(()=>{pad.buttons[8]={value:1,pressed:true}})
 await p.waitForFunction(()=>document.querySelector('#nycAtlas')?.contentDocument?.querySelector('small')?.textContent.includes('LS pan'),null,{polling:150,timeout:120000})
 const f=await (await p.$('#nycAtlas')).contentFrame()
 const key=async(i,v=1)=>{
   await p.evaluate(([i,v])=>{pad.buttons[i]={value:v,pressed:!!v}},[i,v])
   await f.waitForFunction(([i,v])=>prior&&prior[i]===Boolean(v),[i,v],{polling:50,timeout:60000})
 }
 const tap=async i=>{await key(i);await key(i,0)}
 await key(8,0)
 const state=()=>f.evaluate(()=>[x,y,s])
 const start=await state();await tap(7);assert((await state())[2]>start[2])
 await tap(6);await tap(15);assert((await state())[0]>start[0])
 await tap(5);await tap(0);console.log('inspect',await f.innerText('#info'))
 assert((await f.innerText('#info')).includes('floors'))
 await tap(3);console.log(start,await state());assert.equal((await state())[2],start[2])
 await p.evaluate(()=>{pad.buttons[1]={value:1,pressed:true}})
 await p.waitForFunction(()=>!document.querySelector('#nycAtlas'),null,{polling:100,timeout:60000})
 console.log('pad passed')

      }
      await page.close()
    }
  } finally { await browser.close() }
})()
