import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error' && /hydrat/i.test(m.text()))errors.push(m.text());});
 await page.goto('http://localhost:3000');
 const cards=page.locator('[data-glow-card]');assert.equal(await cards.count(),18);
 const card=page.locator('#services [data-glow-card]').first();
 await card.scrollIntoViewIfNeeded();
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.waitForTimeout(1000);await card.hover();await page.waitForTimeout(350);
 assert.equal(await card.evaluate(el=>getComputedStyle(el,'::after').opacity),'1');
 assert.match(await card.getAttribute('style'),/--spot-x: [\d.]+px/);
 const before=await card.getAttribute('style');const box=await card.boundingBox();
 await page.mouse.move(box.x+25,box.y+25);assert.notEqual(await card.getAttribute('style'),before);
 await page.screenshot({path:'/tmp/spotlight-light.png'});
 await page.getByRole('group',{name:'Color theme'}).getByRole('button',{name:'Dark',exact:true}).click();
 await card.hover();await page.screenshot({path:'/tmp/spotlight-dark.png'});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForTimeout(300);
 assert.equal(await card.evaluate(el=>getComputedStyle(el,'::after').opacity),'0');
 await page.setViewportSize({width:390,height:844});
 for (const id of ['about','services','projects','skills']) {
  await page.locator('#'+id).scrollIntoViewIfNeeded();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 await page.screenshot({path:'/tmp/spotlight-mobile.png'});
 assert.equal(await card.evaluate(el=>getComputedStyle(el).touchAction),'auto');
 assert.equal(await page.locator('#projects article').count(),5);
 assert.deepEqual(errors,[]);
 console.log('PASS: 18 cards, pointer tracking, hover, light/dark, mobile overflow, reduced motion, scrolling and hydration.');
} finally {await browser.close();}
