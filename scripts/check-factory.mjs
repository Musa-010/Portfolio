import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser = await chromium.launch({executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']});
const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
try {
  await page.goto(process.env.PORTFOLIO_URL || 'http://localhost:3000');
  assert.equal(await page.locator('.agentic-factory-3d canvas').count(),0,'Scene should be lazy');
  await page.locator('#automation').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.__machineDebug?.getState().drawCalls>0,{},{timeout:60000});
  assert.equal(await page.evaluate(()=>window.__machineDebug.getState().playing),false);
  const factory=page.locator('.agentic-factory-3d');
  await factory.getByRole('button',{name:'Cutaway',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.__machineDebug.getState().mode),'cutaway');
  await factory.getByRole('button',{name:'Stations',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.__machineDebug.getState().mode),'stations');
  await factory.getByRole('button',{name:'Assembled',exact:true}).click();
  await factory.getByRole('button',{name:'Top',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.__machineDebug.getState().camera),'top');
  await page.locator('#automation').getByRole('button',{name:'Script',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.__machineDebug.getState().camera),'station');
  await factory.getByRole('button',{name:'Overview',exact:true}).click();
  await factory.getByRole('button',{name:'One order',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.__machineDebug.getState().playing),true);
  await factory.getByRole('button',{name:'Pause the animation',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.__machineDebug.getState().playing),false);
  await factory.getByRole('button',{name:'Assembled',exact:true}).click();
  await factory.getByRole('button',{name:'Overview',exact:true}).click();
  await page.waitForTimeout(300);
  await page.locator('#automation').screenshot({path:'/tmp/factory-desktop.png'});
  for(const width of [320,390,768]) {
    await page.setViewportSize({width,height:900});
    await page.waitForTimeout(150);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`Overflow at ${width}`);
  }
  await page.setViewportSize({width:390,height:844});
  await page.locator('#automation').screenshot({path:'/tmp/factory-mobile.png'});
  await factory.getByRole('button',{name:'Resume the animation',exact:true}).click();
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const time=await page.evaluate(()=>window.__machineDebug.getState().time);
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(()=>window.__machineDebug.getState().time),time,'Offscreen simulation must stop');
  assert.deepEqual(errors,[]);
  console.log('PASS: lazy rendering, WebGL scene, modes, camera and station controls, playback, reduced motion, mobile widths and offscreen pause.');
} finally { await browser.close(); }
