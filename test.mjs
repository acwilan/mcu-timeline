import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import catalog from './src/catalog.json' with { type: 'json' }
import { eventCount } from './src/chronology.mjs'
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
    const navigation = page.getByRole('navigation', {name:'Timeline views'})
    const guide = navigation.getByRole('link', {name:'Watch Guide'})
    const chronology = navigation.getByRole('link', {name:'Event Chronology'})
    await page.keyboard.press('Tab')
    assert(await guide.evaluate(el=>el === document.activeElement))
    await page.keyboard.press('Tab')
    assert(await chronology.evaluate(el=>el === document.activeElement))
    await page.keyboard.press('Tab')
    assert(await toggle.evaluate(el=>el === document.activeElement))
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

    await chronology.click()
    assert.equal(page.url(), new URL('chronology/', url).href)
    assert.equal(await chronology.getAttribute('aria-current'), 'page')
    const filter = page.getByRole('combobox', {name:'Filter by title'})
    await filter.waitFor()
    const eventRows = page.locator('[data-event-titles]:visible')
    assert.equal(await eventRows.count(), eventCount)
    assert.equal(await filter.getByRole('option').count(), catalog.length + 1)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))

    if(process.env.SCREENSHOTS) await page.screenshot({path:'/tmp/mcu-chronology'+width+'.png'})
    if(width===1440) {
      const status = page.getByRole('status')
      const main = page.locator('#main-timeline')
      const alternate = page.locator('#alternate-universes')
      const outside = page.locator('#outside-time')

      const years = await main.locator('[data-event-year]').evaluateAll(rows=>rows.map(row=>row.dataset.eventYear))
      assert.equal(years.at(-1), 'unknown')
      assert(years.slice(0, -1).every((year,i)=>i===0 || Number(year)>Number(years[i-1])))
      assert(await alternate.getByRole('heading',{name:'Earth-828',exact:true}).isVisible())
      assert.equal(await page.locator('#thanos-snaps').count(), 1)
      assert.match(await page.locator('#thanos-snaps .event-meta').textContent(), /Avengers: Endgame/)
      assert.equal(await status.textContent(),eventCount+' events')

      await filter.selectOption('tt0458339')
      assert(await main.locator('#project-rebirth').isVisible())
      assert.equal(await main.locator('#howling-commandos-campaign .event-date').textContent(),'1943–1945')
      assert.equal(await main.locator('#steve-awakens .event-date').textContent(),'Approx. 2011')
      assert(await alternate.isHidden() && await outside.isHidden())

      await filter.selectOption('tt9032400')
      assert.deepEqual(await main.locator('[data-event-year]:visible').evaluateAll(rows=>rows.map(row=>row.dataset.eventYear)),
        ['-5000','-575','400','1521','1945','2024'])
      assert(await page.locator('#sersi-marries-ikaris-in-gupta-empire').getByRole('link',{name:'Scene dates'}).isVisible())

      await filter.selectOption('tt9140554-s1')
      assert(await main.locator('#loki-tests-the-apocalypse-rule').isVisible())
      assert(await alternate.locator('#time-heist-loki-escapes').isVisible())
      assert(await outside.locator('#tva-recruits-loki').isVisible())
      assert(await eventRows.evaluateAll(rows=>rows.every(row=>row.dataset.eventTitles.split(' ').includes('tt9140554-s1'))))

      await filter.selectOption('tt15318872')
      assert(await main.getByRole('heading',{name:'Year unknown',exact:true}).isVisible())
      assert.equal(await status.textContent(),'2 events')
      await filter.selectOption('')
      assert.equal(await eventRows.count(),eventCount)
    }

    await guide.click()
    assert.equal(page.url(),url)
    await toggle.waitFor()
    assert(!await toggle.isChecked())
    await page.close()
  }
  const page = await browser.newPage({javaScriptEnabled:false})
  await page.goto(url)
  assert.equal(await page.locator('li:visible').count(),catalog.length)
  assert(await page.locator('input').isHidden())
  await page.getByRole('link',{name:'Event Chronology'}).click()
  assert(await page.getByRole('combobox',{includeHidden:true}).isHidden())
  assert.equal(await page.locator('[data-event-titles]:visible').count(),eventCount)
  const titleIds = await page.locator('[data-event-titles]').evaluateAll(rows=>[...new Set(rows.flatMap(row=>row.dataset.eventTitles.split(' ')))].sort())
  assert.deepEqual(titleIds,catalog.map(entry=>entry.id).sort())
  console.log('Timeline checks passed:',url)
} finally { await browser.close() }
