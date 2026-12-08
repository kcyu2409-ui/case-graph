const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,'../justice/cases.json'),'utf8'));const publicCount=baseline.records.length;
(async()=>{const b=await chromium.launch({headless:true});try{
const p=await b.newPage({viewport:{width:1280,height:900},acceptDownloads:true});let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('http://127.0.0.1:8765/justice/');await p.waitForFunction(n=>document.querySelectorAll('#cards .case').length===n,publicCount);
assert.equal(await p.locator('#categories button').count(),17);
assert.equal(await p.locator('#categories .topic-icon svg').count(),17);
assert.equal(await p.locator('#resourceDirectory .directory-item').count(),17);assert.equal(await p.locator('#resourceDirectory .resource-note').count(),27);
assert.ok(await p.locator('#find').isVisible());assert.equal(await p.locator('#library').isVisible(),false);assert.equal(await p.locator('#topics').isVisible(),false);
assert.ok(await p.locator('.hero-art').isVisible());
await p.setViewportSize({width:390,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.ok(await p.locator('#search').isVisible());await p.setViewportSize({width:1280,height:900});
await p.locator('#search').fill('健身房退費');await p.locator('#searchBtn').click();assert.ok(await p.locator('#library').isVisible());assert.equal(await p.locator('#find').isVisible(),false);assert.match(await p.locator('#searchAid').innerText(),/1950/);
async function query(q){await p.locator('#resultQuery').fill(q);await p.locator('#resultSearchBtn').click();}
await query('車禍');assert.match(await p.locator('#searchAid').innerText(),/交通事故資料申請/);
await query('漏水');assert.ok(await p.locator('#cards .case').count()>=1);
await query('妨害性自主');assert.match(await p.locator('#searchAid').innerText(),/身體自主與性別安全/);assert.match(await p.locator('#searchAid').innerText(),/113/);assert.match(await p.locator('#searchAid').innerText(),/性騷擾與申訴/);assert.equal(await p.locator('#cards .case').count(),0);
await query('男友借我20萬不還錢');assert.ok(await p.locator('#cards .case').count()>0);
await query('無此詞測試');assert.equal(await p.locator('#cards .case').count(),0);
await p.locator('#reset').click();assert.ok(await p.locator('#find').isVisible());assert.equal(await p.locator('#cards .case').count(),publicCount);
await p.locator('.navlinks a[href="#topics"]').click();await p.locator('#topics').waitFor({state:'visible'});assert.equal(await p.locator('#find').isVisible(),false);assert.ok(await p.locator('#categories').isVisible());
await p.locator('#categories button').first().click();assert.ok(await p.locator('#library').isVisible());assert.match(await p.locator('#resultContext').innerText(),/鄰居/);
await p.locator('#reset').click();
await p.locator('[data-query="車位"]').click();assert.equal(await p.locator('#resultQuery').inputValue(),'車位');assert.ok(await p.locator('#cards .case').count()>0);assert.ok(await p.locator('#cards .case').first().locator('a').first().isVisible());await p.locator('#reset').click();
await p.locator('.navlinks a[href="#help"]').click();await p.locator('#help').waitFor({state:'visible'});assert.equal(await p.locator('#library').isVisible(),false);await p.locator('#help a[href="#resources"]').click();await p.locator('#resources').waitFor({state:'visible'});assert.equal(await p.locator('#help').isVisible(),false);
await p.locator('.navlinks a[href="#find"]').click();await p.locator('#find').waitFor({state:'visible'});
assert.equal(await p.locator('#quizPlay').isVisible(),false);await p.locator('.home-links a[href="#challenge"]').click();await p.locator('#quizPlay').waitFor({state:'visible'});
await p.locator('#qopts button').nth(2).click();assert.match(await p.locator('#feedback').innerText(),/答對/);
for(const choice of [1,0,0]){await p.locator('#nextQ').click();await p.locator('#qopts button').nth(choice).click();}
assert.match(await p.locator('#nextQ').innerText(),/完成作答/);
await p.locator('#nextQ').click();assert.ok(await p.locator('#quizResult').isVisible());assert.equal(await p.locator('#resultScore').innerText(),'3 / 4');assert.equal(await p.locator('#quizPlay').isVisible(),false);
await p.locator('#reviewQuiz').click();assert.equal(await p.locator('#quizReview .review-entry').count(),4);assert.match(await p.locator('#quizReview').innerText(),/答錯了/);assert.equal(await p.locator('#quizReview a').count(),4);assert.equal(await p.locator('#resultScore').innerText(),'3 / 4');
await p.setViewportSize({width:390,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await p.setViewportSize({width:1280,height:900});
await p.locator('#reviewQuiz').click();assert.equal(await p.locator('#quizReview').isVisible(),false);await p.locator('#restartQuiz').click();assert.equal(await p.locator('#quizResult').isVisible(),false);assert.match(await p.locator('#qmeta').innerText(),/1 \/ 4 · 答對 0 題/);assert.ok(await p.locator('#nextQ').isDisabled());

await p.goto('http://127.0.0.1:8765/justice/editor.html');await p.waitForFunction(n=>document.getElementById('baseCount').textContent===String(n),publicCount);
assert.equal(await p.locator('#cat option').count(),17);await p.locator('#new').click();await p.locator('#cat').selectOption('body');assert.ok(await p.locator('#sensitiveGate').isVisible());await p.locator('#cat').selectOption('neighbor');assert.equal(await p.locator('#sensitiveGate').isVisible(),false);await p.locator('#title').fill('TEST draft only');await p.locator('#save').click();assert.equal(await p.locator('#draftCount').innerText(),'1');assert.equal(await p.locator('#export').isDisabled(),true);
await p.locator('#approve').click();assert.match(await p.locator('#status').innerText(),/缺少/);
await p.locator('#new').click();
const values={title:'TEST approved only',question:'TEST',court:'TEST',caseNo:'TEST',decisionDate:'2025-01-01',facts:'TEST',claims:'TEST',answer:'TEST',result:'TEST',tip:'TEST',sourceName:'TEST',source:'https://judgment.judicial.gov.tw/FJUD/default.aspx',revision:'TEST'};
for(const [k,v] of Object.entries(values))await p.locator('#'+k).fill(v);
await p.locator('#approve').click();assert.match(await p.locator('#status').innerText(),/四項/);
for(let i=1;i<=4;i++)await p.locator('#check'+i).check();
await p.locator('#approve').click();assert.equal(await p.locator('#approvedCount').innerText(),'1');
const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('#export').click()]);const data=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));assert.equal(data.records.length,publicCount+1);assert.equal(data.baseRevision,baseline.revision);assert.equal(data.revision,baseline.revision+1);assert.equal(data.records.some(r=>r.title==='TEST draft only'),false);assert.equal(data.records.filter(r=>r.title==='TEST approved only').length,1);
const [backup]=await Promise.all([p.waitForEvent('download'),p.locator('#backup').click()]);await p.locator('#file').setInputFiles(await backup.path());await p.waitForFunction(()=>document.getElementById('draftCount').textContent==='2');assert.equal(await p.locator('#export').isDisabled(),true);
await p.setViewportSize({width:390,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);console.log('PASS: data load, search, quiz, draft isolation, required fields, approval, JSON version, backup import resets approval, mobile layout. Test data exists only in isolated browser.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
