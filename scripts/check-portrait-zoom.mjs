import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:3000');
 const button=page.getByRole('button',{name:'Enlarge portrait',exact:true});
 for(const width of [1440,390,320]) {
  await page.setViewportSize({width,height:1000});await button.scrollIntoViewIfNeeded();await page.waitForTimeout(500);
  const before=await button.boundingBox();
  await button.click();await page.waitForTimeout(450);
  const after=await button.boundingBox();
  assert.ok(Math.abs(after.width/before.width-1.08)<.01);
  assert.ok(Math.abs(after.x+after.width/2-before.x-before.width/2)<1);
  assert.ok(Math.abs(after.y+after.height/2-before.y-before.height/2)<1);
  assert.equal(await page.locator('dialog[open]').count(),0);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await button.click();await page.waitForTimeout(450);
  assert.equal(await button.getAttribute('aria-pressed'),'false');
 }
 await button.focus();await page.keyboard.press('Enter');
 assert.equal(await button.getAttribute('aria-pressed'),'true');
 await page.keyboard.press('Escape');
 assert.equal(await button.getAttribute('aria-pressed'),'false');
 assert.deepEqual(errors,[]);
 console.log('PASS: 8% inline zoom, same center, no popup, mobile overflow, toggle and keyboard controls.');
} finally {await browser.close();}
