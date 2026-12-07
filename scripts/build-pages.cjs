// Build one standalone Cloudflare Pages site without changing GitHub Pages.
const fs = require('node:fs');
const path = require('node:path');
const sites = {
  office: { source:'office/index.html', cover:'office-cover-funny.png', proposed:'office-omikuji' },
  soul: { source:'index.html', cover:'soul-age-cover.png', proposed:'soul-age-lab' }
};
const kind = process.argv[2], cfg = sites[kind];
if (!cfg) throw Error('Select office or soul');
const origin = new URL(process.env.PUBLIC_SITE_URL || 'https://' + cfg.proposed + '.pages.dev');
if (origin.protocol !== 'https:' || origin.pathname !== '/' || origin.search || origin.hash || origin.username || origin.password) throw Error('PUBLIC_SITE_URL must be an HTTPS origin');
const root = path.join(__dirname,'..');
let html = fs.readFileSync(path.join(root,cfg.source),'utf8');
const old = 'https://kcyu2409-ui.github.io/case-graph/';
const host = 'kcyu2409-ui.github.io/case-graph/';
if (kind === 'office') {
  html = html.split(old+'office/').join(origin.href).split(old).join(origin.href);
  html = html.split(host+'office/').join(origin.host+'/').split(host).join(origin.host+'/');
  html = html.replaceAll('../assets/','assets/').replace(' · <a href="../">你的靈魂到底幾歲？</a> · <a href="../wallet.html">錢包認親大會</a>','');
} else {
  html = html.split(old).join(origin.href).split(host).join(origin.host+'/');
  html = html.replace(' · <a href="wallet.html">前作：錢包認親大會</a> · <a href="https://github.com/kcyu2409-ui/case-graph" target="_blank" rel="noopener noreferrer">開發紀錄</a>','');
}
if (html.includes('kcyu2409')) throw Error('Old account link remains');
if (!html.includes(origin.href+'assets/'+cfg.cover)) throw Error('Incorrect social cover URL');
if (!html.includes('href="assets/'+cfg.cover+'"')) throw Error('Missing cover download');
const output = path.join(root,'dist');
fs.mkdirSync(path.join(output,'assets'),{recursive:true});
fs.writeFileSync(path.join(output,'index.html'),html);
const cover = fs.readFileSync(path.join(root,'assets',cfg.cover));
if (cover.readUInt32BE(16)!==1200 || cover.readUInt32BE(20)!==630) throw Error('Incorrect cover dimensions');
fs.copyFileSync(path.join(root,'assets',cfg.cover),path.join(output,'assets',cfg.cover));
console.log('Standalone site ready:',kind,origin.href);
