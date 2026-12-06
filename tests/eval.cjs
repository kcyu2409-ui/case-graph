const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(script);
const core=script.match(/\/\/ CORE START([\s\S]*?)\/\/ CORE END/)[1];
const {TYPES,QUESTIONS,scoreAnswers,orderedChoices}=new Function(core+';return {TYPES,QUESTIONS,scoreAnswers,orderedChoices}')();
let n=0;function test(label,fn){fn();console.log('PASS '+label);n++}
test('八題、六角色',()=>{assert.equal(QUESTIONS.length,8);assert.equal(TYPES.length,6)});
for(let i=0;i<TYPES.length;i++)test('角色可達 '+TYPES[i].name,()=>{const r=scoreAnswers(Array(8).fill(i));assert.equal(r.index,i);assert.equal(r.counts[i],8)});
test('平手依最後一次選擇',()=>assert.equal(scoreAnswers([0,1,0,1,0,1,0,1]).index,1));
test('平手反向',()=>assert.equal(scoreAnswers([1,0,1,0,1,0,1,0]).index,0));
test('非平手不受末題干擾',()=>assert.equal(scoreAnswers([2,2,2,2,2,3,4,5]).index,2));
test('六種分數總和八分',()=>assert.equal(scoreAnswers([0,1,2,3,4,5,0,1]).counts.reduce((a,b)=>a+b,0),8));
for(let q=0;q<8;q++)test('題目 '+(q+1)+' 六選項完整且排列唯一',()=>{assert.equal(QUESTIONS[q].a.length,6);assert.deepEqual([...orderedChoices(q)].sort((a,b)=>a-b),[0,1,2,3,4,5])});
for(const [label,bad] of [['空白',[]],['未答完',Array(7).fill(0)],['超過八題',Array(9).fill(0)],['null',Array(8).fill(null)],['非法角色',Array(8).fill(6)],['文字',Array(8).fill('0')],['稀疏陣列',new Array(8)],['小數',Array(8).fill(1.5)]])test('拒絕 '+label,()=>assert.throws(()=>scoreAnswers(bad)));
test('相同答案相同結果',()=>{const a=[3,1,3,3,5,5,0,3];assert.deepEqual(scoreAnswers(a),scoreAnswers(a))});
test('不允許外部連線',()=>assert.ok(html.includes("connect-src 'none'")));
test('結果免登入與非診斷提醒',()=>{assert.ok(html.includes('不用登入'));assert.ok(html.includes('非心理診斷'))});
console.log(n+'/'+n+' PASS');
