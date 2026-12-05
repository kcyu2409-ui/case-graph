// Browser regression, separate from mock DOM tests.
// npm install --no-save --package-lock=false playwright@1.56.1
// npx playwright install chromium
// node tests/browser.cjs
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:1440,height:900},acceptDownloads:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
  await p.goto(pathToFileURL(path.join(__dirname,'..','index.html')).href);
  assert.equal(await p.locator('#mNodes').innerText(),'24');
  assert.equal(await p.locator('#mPeople').innerText(),'16');
  assert.equal(await p.locator('#mEdges').innerText(),'22');
  assert.equal(await p.locator('#brandA option').count(),16);
  await p.locator('#quiz1').click();assert.match(await p.locator('#pathResult').innerText(),/4 段關係/);
  assert.equal(await p.locator('#pathEvidence a').count(),4);
  await p.locator('#quiz2').click();assert.match(await p.locator('#pathResult').innerText(),/2 段關係/);
  await p.locator('#quiz3').click();assert.match(await p.locator('#pathResult').innerText(),/不代表兩者沒有關係/);
  await p.locator('#brandA').selectOption('duck');await p.locator('#brandB').selectOption('meat');await p.locator('#compareBrands').click();assert.match(await p.locator('#pathResult').innerText(),/2 段關係/);
  await p.locator('#statusFilter').selectOption('全部');await p.locator('#search').fill('星巴克');assert.equal(await p.locator('#graph .node').count(),2);
  await p.locator('#search').fill('');
  for(const [id,suffix] of [['exportJSON','.json'],['svgOut','.svg'],['pngOut','.png']]){
    const [dl]=await Promise.all([p.waitForEvent('download',{timeout:15000}),p.locator('#'+id).click()]);assert.ok(dl.suggestedFilename().endsWith(suffix));assert.equal(await dl.failure(),null);
  }
  await p.locator('#demo').click();assert.match(await p.locator('#datasetMode').innerText(),/虛構/);assert.equal(await p.locator('#mNodes').innerText(),'7');
  await p.locator('#statusFilter').selectOption('待查證');assert.match(await p.locator('#visibleCount').innerText(),/1 關係/);
  await p.locator('#real').click();assert.equal(await p.locator('#mNodes').innerText(),'24');
  await p.setViewportSize({width:390,height:844});await p.reload();assert.equal(await p.locator('#mPeople').innerText(),'16');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'mobile horizontal overflow');
  await p.locator('#quiz2').click();assert.match(await p.locator('#pathResult').innerText(),/2 段關係/);
  assert.deepEqual(errors,[]);console.log('PASS: Chromium desktop/mobile viewport, presets, custom brand pair, search, evidence links, exports, demo and reset, no page errors.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
