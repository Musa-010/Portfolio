import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const page = await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console', message => {
  if (message.type() === 'error' && /hydrat|server rendered/i.test(message.text())) errors.push(message.text());
});
try {
  await page.goto(process.env.PORTFOLIO_URL || 'http://localhost:3000');
  const beams=page.locator('h1 [aria-hidden="true"]');
  await beams.first().waitFor();
  assert.equal(await beams.count(),2);
  const position=await beams.first().evaluate(el=>el.getBoundingClientRect().left);
  await page.waitForTimeout(500);
  assert.notEqual(await beams.first().evaluate(el=>el.getBoundingClientRect().left),position,'Scanner should move');
  await page.screenshot({path:'/tmp/scanner-desktop.png'});
  for(const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:900});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`Overflow at ${width}`);
  }
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:'/tmp/scanner-mobile.png'});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.reload();
  await page.getByRole('heading',{level:1}).waitFor();
  assert.equal(await page.locator('h1 [aria-hidden="true"]:visible').count(),0,'Reduced motion hides scanner beams');
  assert.equal(await page.getByRole('heading',{level:1}).getAttribute('aria-label'),'Musa Khan. Software for the everyday.');
  assert.deepEqual(errors,[]);
  console.log('PASS: animated beams, mobile layout, heading accessibility, reduced motion, no page errors.');
} finally {await browser.close();}
