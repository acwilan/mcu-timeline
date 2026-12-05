import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import catalog from './src/catalog.json' with { type: 'json' }
const url = process.env.URL || 'http://localhost:4321/mcu-timeline/'
const browser = await chromium.launch()
try {
  for (const width of [1440,390,320]) {
    const page = await browser.newPage({viewport:{width,height:940}})
    assert((await page.goto(url)).ok())
    const toggle = page.getByRole('switch', {name:'Include TV & specials'})
    await toggle.waitFor()
    await page.evaluate(()=>document.fonts.ready)
    await page.locator(".hero").evaluate(img=>img.decode())
    if (process.env.SCREENSHOTS) await page.screenshot({path:'/tmp/mcu'+width+'.png'})
    await page.keyboard.press('Tab')
    assert(!await toggle.isChecked())
    for (const all of [false,true,false]) {
      if (await toggle.isChecked() !== all) await page.keyboard.press('Space')
      const expected = catalog.toSorted((a,b)=>(a.storyYear??Infinity)-(b.storyYear??Infinity)).filter(e=>all || e.format==='Film')
      const rows = page.locator('li:visible')
      assert.deepEqual(await rows.evaluateAll(list=>list.map(e=>e.id)),expected.map(e=>e.id))
      assert.equal(await page.locator('#total').textContent(),expected.length+(all?' titles':' films'))
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    }
    await page.emulateMedia({reducedMotion:'reduce'})
    const year = page.getByRole('region',{name:'2010',exact:true})
    await year.getByRole('button',{name:/Next/}).click()
    await year.getByText('2 / 3').waitFor()
    await year.locator('ol').press('ArrowRight')
    await year.getByText('3 / 3').waitFor()
    await toggle.click()
    await year.getByText('4 / 4').waitFor()
    assert(await year.getByRole('button',{name:/Next/}).isDisabled())
    if(process.env.SCREENSHOTS) await page.screenshot({path:'/tmp/year'+width+'.png'})
    if(width===1440) await page.evaluate(async()=>{
      await Promise.all(Array.from(document.images,img=>{img.loading='eager';return img.decode()}))
    })
    await page.close()
  }
  const page = await browser.newPage({javaScriptEnabled:false})
  await page.goto(url)
  assert.equal(await page.locator('li:visible').count(),catalog.length)
  assert(await page.locator('input').isHidden())
  console.log('Timeline checks passed:',url)
} finally { await browser.close() }
