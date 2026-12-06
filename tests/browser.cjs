const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{const b=await chromium.launch({headless:true});try{
const p=await b.newPage({viewport:{width:1440,height:900},acceptDownloads:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(pathToFileURL(path.join(__dirname,'..','index.html')).href);assert.equal(await p.locator('#intro').isVisible(),true);
await p.locator('#start').click();assert.equal(await p.locator('#next').isDisabled(),true);assert.equal(await p.locator('#back').isDisabled(),true);
const choose=async(q,type)=>{const shift=(q*5+2)%6;const i=(type-shift+6)%6;await p.locator('#options button').nth(i).click()};
await choose(0,0);await p.locator('#next').click();await choose(1,1);await p.locator('#back').click();assert.equal(await p.locator('#options button[aria-pressed=true]').count(),1);await choose(0,3);await p.locator('#next').click();assert.equal(await p.locator('#next').isDisabled(),false);
for(let q=1;q<8;q++){await choose(q,3);await p.locator('#next').click()}
assert.match(await p.locator('#age').innerText(),/32歲/);assert.equal(await p.locator('#typeName').innerText(),'森林守夜人');assert.match(await p.locator('#colorName').innerText(),/森霧綠/);
const [dl]=await Promise.all([p.waitForEvent('download',{timeout:15000}),p.locator('#download').click()]);assert.equal(dl.suggestedFilename(),'soul-age-32.png');assert.equal(await dl.failure(),null);
const bytes=require('node:fs').readFileSync(await dl.path());assert.equal(bytes.readUInt32BE(16),1080);assert.equal(bytes.readUInt32BE(20),1350);
await p.locator('#copy').click();await p.waitForFunction(()=>document.getElementById('status').textContent.includes('複製'));assert.ok((await p.locator('#status').innerText()).includes('複製'));
await p.locator('#restart').click();assert.equal(await p.locator('#next').isDisabled(),true);assert.equal(await p.locator('#options button[aria-pressed=true]').count(),0);
await p.setViewportSize({width:390,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
for(let q=0;q<8;q++){await choose(q,5);await p.locator('#next').click()}
assert.match(await p.locator('#age').innerText(),/68歲/);assert.equal(await p.locator('#typeName').innerText(),'星夜觀測者');assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
assert.deepEqual(errors,[]);console.log('PASS: start, eight questions, backward/edit, deterministic result, PNG dimensions, share text, restart, desktop and mobile viewport');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
