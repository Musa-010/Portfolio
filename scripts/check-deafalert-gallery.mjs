import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try {
 const slow = await browser.newPage({viewport:{width:1440,height:1000}});
 let release;
 const gate = new Promise(resolve => { release = resolve; });
 await slow.route('**/_next/image?*', async route => {
  if (decodeURIComponent(route.request().url()).includes('welcome')) await gate;
  await route.continue();
 });
 slow.setDefaultTimeout(15000);
 console.log('Starting slow-image check');
 await slow.goto('http://localhost:3000', {waitUntil:'domcontentloaded'});
 const slowGallery=slow.getByRole('region',{name:'DeafAlert AI screenshots'});
 console.log('Page ready');
 await slowGallery.scrollIntoViewIfNeeded();
 console.log('Gallery visible');
 const pending=slowGallery.locator('img').first();
 assert.equal(await pending.getAttribute('loading'),'eager');
 assert.match(await pending.evaluate(img=>getComputedStyle(img).backgroundImage), /data:image/);
 await slow.waitForTimeout(3600);
 assert.match(await pending.getAttribute('alt'),/Welcome/);
 console.log('Placeholder and timer pass');
 release();
 await slow.close();
 const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:3000');
 const gallery=page.getByRole('region',{name:'DeafAlert AI screenshots'});
 await gallery.scrollIntoViewIfNeeded();
 const main=gallery.locator('img').first();
 await main.evaluate(img=>img.decode());
 assert.equal(await gallery.getByRole('button',{pressed:true}).count(),1);
 await gallery.getByRole('button',{name:'Previous screenshot'}).click();
 await main.evaluate(img=>img.decode());
 assert.match(await main.getAttribute('alt'),/Reset password/);
 await gallery.getByRole('button',{name:'Next screenshot'}).click();
 assert.match(await main.getAttribute('alt'),/Welcome/);
 const thumbs=gallery.locator('button[aria-pressed]');
 assert.equal(await thumbs.count(),12);
 for(let i=0;i<12;i++) {
  await thumbs.nth(i).focus(); await page.keyboard.press("Enter"); await main.evaluate(img=>img.decode());
  assert.equal(await thumbs.nth(i).getAttribute('aria-pressed'),'true');
  assert.ok(await main.evaluate(img=>img.naturalWidth>0));
  await page.waitForFunction(() => { const img = document.querySelector('[aria-label="DeafAlert AI screenshots"] img'); return img && getComputedStyle(img).backgroundImage === 'none'; });
  if(i===2) {
   assert.match(await main.getAttribute('src'), /monitoring-active-preview.webp/);
   await gallery.screenshot({path:'/tmp/monitoring-fixed.png'});
  }
 }
 await thumbs.first().focus(); await page.keyboard.press("Enter");
 for(const width of [1440,390,320]) {
  await page.setViewportSize({width,height:1000});
  await gallery.scrollIntoViewIfNeeded();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 await page.screenshot({path:'/tmp/deafalert-mobile.png'});
 await page.setViewportSize({width:1440,height:1000});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await gallery.getByRole('button',{name:'Play slideshow'}).click();
 await page.mouse.move(0,0); await page.evaluate(()=>document.activeElement.blur());
 const before=await main.getAttribute('alt');
 await page.waitForTimeout(3600);
 assert.notEqual(await main.getAttribute('alt'),before);
 await gallery.getByRole('button',{name:'Pause slideshow'}).click();
 await page.screenshot({path:'/tmp/deafalert-fan-desktop.png'});
 assert.deepEqual(errors,[]);
 console.log('PASS: all 12 screenshots load, thumbnail selection, arrow wraparound, mobile overflow, no runtime errors.');
} finally { await browser.close(); }
