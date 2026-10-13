import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error' && /hydrat/i.test(m.text()))errors.push(m.text());});
 await page.goto('http://localhost:3000');
 const footer=page.locator('footer.bwf');await footer.scrollIntoViewIfNeeded();
 await page.waitForTimeout(2200);
 assert.equal(await footer.getAttribute('data-in'),'true');
 assert.equal(await footer.locator('.bwf-l').count(),9);
 assert.equal(await footer.locator('a[href="#"]').count(),0);
 assert.equal(await footer.getByRole('link',{name:'GitHub',exact:true}).getAttribute('href'),'https://github.com/Musa-010');
 const beam=()=>footer.evaluate(el=>el.style.getPropertyValue('--bwf-b'));
 const before=await beam();await page.waitForTimeout(500);assert.notEqual(await beam(),before);
 const box=await footer.boundingBox();await page.mouse.move(box.x+box.width*0.85,box.y+120);
 await page.waitForTimeout(600);assert.ok(await footer.evaluate(el=>Number(el.style.getPropertyValue('--bwf-g')))>0);
 await page.screenshot({path:'/tmp/footer-desktop.png'});
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);
 const still=await beam();await page.waitForTimeout(300);assert.equal(await beam(),still);
 for(const width of [320,390,768]) {
  await page.setViewportSize({width,height:844});await footer.scrollIntoViewIfNeeded();await page.waitForTimeout(300);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  assert.ok(await footer.locator('.bwf-word-in').evaluate(el=>el.getBoundingClientRect().width)<=width);
 }
 await page.setViewportSize({width:390,height:844});await footer.scrollIntoViewIfNeeded();await page.waitForTimeout(300);
 await page.screenshot({path:'/tmp/footer-mobile.png'});
 await footer.getByRole('link',{name:'Back to top',exact:true}).click();assert.equal(new URL(page.url()).hash,'#top');
 assert.deepEqual(errors,[]);
 console.log('PASS: real links, beam and pointer animation, reduced motion, wordmark sizing, mobile overflow, back to top, hydration.');
} finally {await browser.close();}
