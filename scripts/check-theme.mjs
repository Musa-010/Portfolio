import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:900},colorScheme:'dark',reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error' && /hydrat/i.test(m.text()))errors.push(m.text());});
 await page.goto('http://localhost:3000');
 const select=page.getByRole('group',{name:'Color theme'});
 const expectTheme=async theme=>page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
 await expectTheme('dark');assert.equal(await select.getByRole('button',{name:'System',exact:true}).getAttribute('aria-pressed'),'true');
 await page.waitForTimeout(500);
 await select.getByRole('button',{name:'Light',exact:true}).click();await expectTheme('light');
 await page.reload();await expectTheme('light');await page.waitForTimeout(500);assert.equal(await select.getByRole('button',{name:'Light',exact:true}).getAttribute('aria-pressed'),'true');
 await select.getByRole('button',{name:'Dark',exact:true}).click();await expectTheme('dark');
 await page.screenshot({path:'/tmp/theme-dark.png'});
 await page.emulateMedia({colorScheme:'light'});await expectTheme('dark');
 await select.getByRole('button',{name:'System',exact:true}).click();await expectTheme('light');
 await page.emulateMedia({colorScheme:'dark'});await expectTheme('dark');
 for(const width of [320,390,1024,1440]) {
  await page.setViewportSize({width,height:900});
  assert.equal(await select.isVisible(),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 await page.setViewportSize({width:390,height:844});
 await page.getByRole('button',{name:'Open menu'}).click();
 await select.getByRole('button',{name:'Dark',exact:true}).focus();await page.keyboard.press('Tab');
 assert.equal(await page.getByRole('button',{name:'Close menu'}).evaluate(el=>el===document.activeElement),true);
 await page.keyboard.press('Escape');
 await page.setViewportSize({width:1440,height:900});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await select.getByRole('button',{name:'System',exact:true}).click();
 await page.waitForTimeout(450);
 await select.getByRole('button',{name:'Dark',exact:true}).click();
 const indicator=page.locator('[data-theme-indicator]');
 await page.waitForTimeout(100);
 const moving=await indicator.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).m41);
 assert.ok(moving>0 && moving<80,'Highlight should slide between positions');
 await page.waitForTimeout(450);
 assert.equal(await indicator.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).m41),80);
 await page.emulateMedia({reducedMotion:'reduce'});
 await select.getByRole('button',{name:'Light',exact:true}).click();
 assert.equal(await indicator.evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
 assert.equal(await indicator.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).m41),40);
 assert.deepEqual(errors,[]);
 console.log('PASS: system default, live OS changes, overrides, persistence, mobile sizes, keyboard trap and hydration.');
} finally {await browser.close();}
