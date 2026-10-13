import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];
 page.on('pageerror', e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error' && /hydrat/i.test(m.text()))errors.push(m.text());});
 await page.goto('http://localhost:3000');
 await page.waitForFunction(()=>document.querySelector('h1 [aria-hidden]'));
 await page.evaluate(()=>document.documentElement.style.scrollBehavior='auto');
 const cards=page.locator('#projects article');
 assert.equal(await cards.count(),5);
 for (const card of await cards.all()) {
   await card.scrollIntoViewIfNeeded();
   await page.waitForFunction(el=>Number(getComputedStyle(el).opacity)===1,await card.elementHandle());
   assert.equal(await card.evaluate(el=>Number(getComputedStyle(el).opacity)),1);
 }
 const art=cards.first().locator('[data-project-art]');
 await cards.first().scrollIntoViewIfNeeded();
 await page.waitForTimeout(1000);
 const before=await art.evaluate(el=>getComputedStyle(el).transform);
 await page.evaluate(()=>window.scrollBy(0,220));
 await page.waitForTimeout(1000);
 assert.notEqual(await art.evaluate(el=>getComputedStyle(el).transform),before);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForTimeout(250);
 assert.equal(await art.evaluate(el=>getComputedStyle(el).transform),'none');
 for(const card of await cards.all()) assert.equal(await card.evaluate(el=>getComputedStyle(el).opacity),'1');
 await page.setViewportSize({width:390,height:844});
 for(const id of ['about','services','projects','skills','journey','contact']) {
   await page.locator('#'+id).scrollIntoViewIfNeeded();
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,id+' overflow');
 }
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('#projects a').first().focus();
 await page.waitForTimeout(100);
 assert.equal(await cards.first().evaluate(el=>getComputedStyle(el).opacity),'1');
 assert.deepEqual(errors,[]);
 console.log('PASS: per-project entrances, scroll depth, live reduced motion, keyboard focus, mobile sections, hydration.');
} finally {await browser.close();}
