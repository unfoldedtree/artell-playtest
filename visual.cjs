const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
;(async () => {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
  try {
    for (const mobile of [false,true]) {
      const viewport = mobile ? {width:844,height:390} : {width:640,height:360}
      const page = await browser.newPage({viewport,isMobile:mobile,hasTouch:mobile})
      page.on('pageerror',err=>{ console.error(err);process.exitCode=1 })
      await page.goto(pathToFileURL('./site/index.html').href)
      if(mobile)await page.locator('#pauseBtn').tap({timeout:90000})
      await page.locator('#crash').waitFor({state:'visible',timeout:90000})
      if(mobile)await page.locator('#resume').tap()
      assert.equal(await page.locator('#lift').isVisible(),mobile)
      const canv = page.locator('canvas').first()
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
      await page.close()
    }
  } finally { await browser.close() }
})()
