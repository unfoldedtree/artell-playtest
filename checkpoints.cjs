// Only the checkpoint CI jobs use this. Keep simulation, event delivery,
// animation, buffer updates and screenshots. Suppress intermediate GPU draws.
module.exports = async function checkpoints(page, suite) {
  page.on('pageerror', err => { console.error(err); process.exitCode = 1 })
  if (process.env.ARTELL_RENDER !== 'checkpoints') return
  await page.addInitScript(({mobile, stress}) => {
    let skip = false
    const proto = WebGL2RenderingContext.prototype
    for (const key of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']) {
      const draw = proto[key]
      proto[key] = function(...args) {
        if (!skip) return draw.apply(this,args)
      }
    }
    if (mobile) {
      const raf = requestAnimationFrame.bind(window)
      let stamp = -1, frame = 0
      window.requestAnimationFrame = fn => raf(t => {
        if (window.readTrial && t !== stamp) {stamp = t; frame++}
        skip = frame > 2 && frame % 12 !== 0
        try {fn(t)} finally {skip = false}
      })
    } else {
      let count = 0
      window.checkpointFrame = (i,n) => {
        skip = stress && n === 1 ? (++count % 12 !== 0) : i !== n-1
      }
    }
  }, {mobile:suite==='drivemobile',stress:suite==='chaos'})
}
