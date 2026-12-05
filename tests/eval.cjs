// Mock DOM regression suite. NOT a real browser test.
// Run: node tests/eval.cjs
const fs=require('node:fs');const path=require('node:path');
function runSuite(s, URLCtor){
const script=s.match(/<script>([\s\S]*?)<\/script>/)[1],clone=x=>JSON.parse(JSON.stringify(x));const map=new Map();
class N{constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this._text="";this._value=undefined;this.className="";this.disabled=false}set id(x){this._id=x;map.set(x,this)}get id(){return this._id}set textContent(t){this._text=String(t);this.children=[]}get textContent(){return this._text+this.children.map(n=>n.textContent||"").join("")}set value(v){this._value=String(v)}get value(){return this._value??(this.tagName==="select"?this.children[0]?.value??"":this.tagName==="option"?this.textContent:"")}set selectedIndex(i){this._value=this.children[i]?.value??""}append(...xs){this.children.push(...xs)}replaceChildren(...xs){this.children=xs;this._text="";if(this.tagName==="select")this._value=undefined}setAttribute(k,v){this.attrs[k]=String(v)}addEventListener(){}scrollIntoView(){}}
for(const m of s.matchAll(/<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*\bid="([^"]+)"[^>]*>/g)){let n=new N(m[1]);n.id=m[2]}const doc={getElementById:id=>map.get(id),createElement:tag=>new N(tag),createElementNS:(_,tag)=>new N(tag)},$=id=>map.get(id),tests=[];function check(name,f){try{tests.push([name,!!f()])}catch(e){tests.push([name,false,String(e)])}}
const a=new Function("document","confirm","structuredClone","URL",script+"\nreturn {data:()=>data,REAL,DEMO,validate,filtered,load,editNode,editEdge,refresh,positions:()=>positions,sourceBlock,habitGroups,publicPath};")(doc,()=>true,clone,URLCtor);
check("初始統計",()=>[$("mNodes").textContent,$("mPeople").textContent,$("mEdges").textContent].join(",")==="36,26,32");
check("品牌選單",()=>$("brandA").children.length===26&&$("brandB").children.length===26);
check("真實資料標記",()=>$("datasetMode").textContent.includes("官方來源"));
check("星巴克與甜甜圈",()=>{$("quiz1").onclick();return $("pathResult").textContent.startsWith("4 段關係")&&$("pathEvidence").children.length===4});
check("石二鍋與西堤",()=>{$("quiz2").onclick();return $("pathResult").textContent.startsWith("2 段關係")&&$("pathEvidence").children.length===2});
check("跨集團無路徑",()=>{$("quiz3").onclick();return $("pathResult").textContent.includes("不代表兩者沒有關係")&&$("pathEvidence").children.length===0});
check("自選品牌",()=>{$("brandA").value="duck";$("brandB").value="meat";$("compareBrands").onclick();return $("pathResult").textContent.startsWith("2 段關係")});
check("相同品牌拒絕",()=>{$("brandA").value="duck";$("brandB").value="duck";$("compareBrands").onclick();return $("status").textContent.includes("不同品牌")});
check("搜尋直接關係",()=>{$("search").value="星巴克";$("typeFilter").value="全部";$("statusFilter").value="全部";a.refresh();return a.filtered().ns.map(x=>x.id).sort().join(",")==="star,starco"});
check("品牌篩選",()=>{$("search").value="";$("typeFilter").value="品牌";a.refresh();return a.filtered().ns.length===26});
check("虛構模式隔離",()=>{$("demo").onclick();return a.data().nodes.length===7&&!a.data().nodes.some(x=>x.id==="pc")&&$("datasetMode").textContent.includes("虛構")});
check("待查證篩選",()=>{$("statusFilter").value="待查證";a.refresh();return a.filtered().es.length===1});
check("回復真實資料",()=>{$("real").onclick();return a.data().nodes.length===36});
check("空白模式",()=>{$("blank").onclick();return a.data().nodes.length===0&&$("compareBrands").disabled&&$("datasetMode").textContent.includes("自訂")});
function saveNode(name,type){a.editNode();$("nName").value=name;$("nType").value=type;$("nNote").value="";$("editor").children.find(x=>x.className==="split").children[0].onclick()}
check("新增節點",()=>{saveNode("測試品牌甲","品牌");return a.data().nodes.length===1});
check("新增公司",()=>{saveNode("測試公司乙","公司");return a.data().nodes.length===2});
check("新增關係",()=>{a.editEdge();$("eFrom").value=a.data().nodes[0].id;$("eTo").value=a.data().nodes[1].id;$("eLabel").value="營運";$("eSource").value="https://example.com/";$("eStatus").value="已核對";$("editor").children.find(x=>x.className==="split").children[0].onclick();return a.data().edges.length===1});
check("級聯刪除",()=>{a.editNode(a.data().nodes[0].id);$("editor").children.find(x=>x.className==="split").children[1].onclick();return a.data().nodes.length===1&&a.data().edges.length===0});
for(const [name,mut] of [["自連結",d=>d.edges[0].to=d.edges[0].from],["重複ID",d=>d.nodes[1].id=d.nodes[0].id],["不存在端點",d=>d.edges[0].from="bad"],["缺來源",d=>d.edges[0].source=""],["空標題",d=>d.title=""]])check("拒絕"+name,()=>{let d=clone(a.REAL);mut(d);try{a.validate(d);return false}catch{return true}});
check("不安全來源不生成連結",()=>a.sourceBlock("javascript:alert(1)").children.length===0);
check("HTTPS來源連結",()=>a.sourceBlock("官方 https://example.com/").children.some(x=>x.tagName==="a"&&x.rel==="noopener noreferrer"));
check("圖座標有效",()=>{a.load(clone(a.REAL));return a.REAL.nodes.every(n=>Number.isFinite(a.positions()[n.id].x)&&Number.isFinite(a.positions()[n.id].y))});
check("無連結品牌比較",()=>{a.load({title:"空白測試",nodes:[{id:"a",name:"甲",type:"品牌",note:""},{id:"b",name:"乙",type:"品牌",note:""}],edges:[]});$("brandA").value="a";$("brandB").value="b";$("compareBrands").onclick();return $("pathResult").textContent.includes("目前已核對的資料未找到")});
check("遊戲五題滿分及防重複答題",()=>{$("gameRestart").onclick();for(let i=0;i<5;i++){const button=i===4?"gameNo":"gameYes";$(button).onclick();$(button).onclick();$("gameNext").onclick()}return $("gameScore").textContent==="答對 5 題"&&!$("gameShare").disabled&&$("gameQuestion").textContent.includes("滿分")});
check("測驗重玩歸零",()=>{$("gameRestart").onclick();return $("gameScore").textContent==="答對 0 題"&&$("gameShare").disabled});
check("隨機配對不同品牌",()=>{a.load(clone(a.REAL));$("randomPair").onclick();return $("brandA").value!==$("brandB").value&&$("randomResult").textContent.includes("×")});
check("六個品牌上限及取消",()=>{for(let i=0;i<6;i++)$("habitChoices").children[i].onclick();const ok=$("habitCount").textContent.includes("6 / 6")&&$("habitChoices").children[6].disabled;$("habitChoices").children[0].onclick();return ok&&$("habitCount").textContent.includes("5 / 6")});
check("新增品牌關係鏈",()=>a.publicPath("chatime","pudding").steps.length===2&&a.publicPath("thai","hunan").steps.length===2);
return tests;
}
const results=runSuite(fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),URL);
for(const [name,pass,error] of results)console.log((pass?'PASS':'FAIL')+' '+name+(error?' '+error:''));
console.log(results.filter(t=>t[1]).length+'/'+results.length);if(results.some(t=>!t[1]))process.exitCode=1;
