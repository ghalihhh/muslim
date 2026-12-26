const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(!url.pathname.startsWith('/muslim/')){res.writeHead(404);res.end();return}
 const f=path.resolve(root,url.pathname.slice('/muslim/'.length)||'index.html');
 if(!f.startsWith(root+path.sep)||!fs.existsSync(f)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(res)
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/muslim/';
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 try{
 const context=await browser.newContext({viewport:{width:360,height:780},timezoneId:'Asia/Jakarta',locale:'id-ID'});
 const p=await context.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url);
 await p.locator('#locBrief').waitFor();
 assert.equal(await p.locator('article').count(),52);assert.equal(await p.locator('.sirah').count(),52);assert.equal(await p.locator('.card').count(),52);
 console.log('PASS 52 khutbah dan 52 sirah');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),360);
 await p.screenshot({path:'/tmp/muslim-mobile.png',fullPage:false});
 for(let i=1;i<=52;i++){
   await p.evaluate(i=>location.hash='tema'+i,i);
   await p.locator('#tema'+i).waitFor({state:'visible'});
   assert.equal(await p.locator('article:visible').count(),1);
   await p.evaluate(()=>location.hash='tema');
   await p.locator('#catalog').waitFor();
 }
 console.log('PASS navigasi seluruh 52 tema');
 await p.fill('#search','52');assert.equal(await p.locator('.card:visible').count(),1);
 await p.click('.card:visible');await p.click('.tabs button:nth-child(2)');await p.click('#star');await p.click('#mark');
 await p.locator('nav .row button').last().click();await p.click('#delivered');await p.click('#settings > .row:first-child button');
 await p.evaluate(()=>location.hash='tema');await p.locator('#catalog').waitFor();
 assert.equal(await p.locator('#meter').getAttribute('value'),'1');assert.equal(await p.locator('#resume').isVisible(),true);
 await p.fill('#search','');
 console.log('PASS cari, favorit, penanda, status penyampaian');
 const counts=await p.evaluate(()=>{const q=JSON.parse(document.getElementById('qdata').textContent);return [q.length,q.reduce((n,s)=>n+s.verses.length,0)]});assert.deepEqual(counts,[114,6236]);
 await p.click('[data-ib=q]');await p.selectOption('#qSelect','113');assert.equal(await p.locator('#arBody .unit').count(),6);
 await p.click('.markQ[data-n="1"]');assert.match(await p.locator('#qResume').textContent(),/114:1/);
 await p.click('#aclose');
 console.log('PASS Al-Quran 114 surah/6236 ayat, pindah surah, tandai');
 await p.click('[data-ib=z]');await p.click('#zAm');await p.click('#inc0');assert.match(await p.locator('#inc0').textContent(),/1 \/ 1/);await p.click('#zPm');assert.match(await p.locator('#inc0').textContent(),/0 \/ 1/);await p.click('#aclose');
 await p.click('[data-ib=d]');assert.equal(await p.locator('#dPick option').count(),12);await p.selectOption('#dPick','11');assert.match(await p.locator('#arBody').textContent(),/Rumah yang diberkahi/);await p.click('#aclose');
 await p.click('[data-ib=t]');await p.click('#tap');await p.click('#tap');assert.equal(await p.locator('#qty').textContent(),'2');await p.click('#aclose');
 console.log('PASS dzikir pagi/petang, 12 doa, tasbih');
 await p.click('#openLoc');await p.selectOption('#places',{label:'Surabaya'});await p.check('#rememberLoc');await p.click('#locForm .primary');assert.equal(await p.locator('#locBrief').textContent(),'Surabaya');
 await p.click('#openTimes');assert.equal(await p.locator('#times strong').count(),6);assert.match(await p.locator('#times strong').first().textContent(),/\d\d:\d\d/);await p.click('#tKiblat');assert.match(await p.locator('#bearing').textContent(),/29[0-9],/);await p.locator('#ibadah .bar button').click();
 console.log('PASS waktu salat, pilihan lokasi, kiblat Surabaya');
 await p.click('#openCalendar');assert.ok(await p.locator('#calGrid button').count()>=28);const before=await p.locator('#calMonth').textContent();await p.click('#calNext');assert.notEqual(await p.locator('#calMonth').textContent(),before);await p.locator('#calGrid button').nth(12).click();const selection=await p.locator('#calSelection').textContent();assert.match(selection,/Hijriah|Rajab|Syaban|Ramadan|Syawal|Zulkaidah|Zulhijah|Muharam|Safar|Rabiul|Jumadil/i);await p.click('#calPrayer');assert.equal(await p.locator('#ibadah').isVisible(),true);assert.match(await p.locator('#salatDate').inputValue(),/-13$/);await p.locator('#ibadah .bar button').click();
 console.log('PASS kalender Hijriah, navigasi bulan dan jadwal tanggal pilihan');
 await p.evaluate(async()=>{await navigator.serviceWorker.ready});await p.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 await p.reload();await p.click('[data-ib=t]');assert.equal(await p.locator('#qty').textContent(),'2');await p.click('#aclose');assert.equal(await p.locator('#locBrief').textContent(),'Surabaya');assert.equal(await p.locator('#meter').getAttribute('value'),'1');
 console.log('PASS penyimpanan setelah reload');
 await context.setOffline(true);await p.reload();await p.click('[data-ib=q]');assert.equal(await p.locator('#qSelect option').count(),114);await p.click('#aclose');await p.click('#openTimes');assert.equal(await p.locator('#times strong').count(),6);await p.locator('#ibadah .bar button').click();await p.click('#openCalendar');assert.ok(await p.locator('#calGrid button').count()>=28);await p.locator('#calendar .bar button').click();
 console.log('PASS service worker, reload offline, Al-Quran, salat, kalender');
 await context.setOffline(false);
 await p.setViewportSize({width:1280,height:900});await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:'/tmp/muslim-desktop.png'});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),1280);
 await p.click('#catalog .darkbtn');assert.equal(await p.locator('body.dark').count(),1);await p.click('#catalog .darkbtn');
 console.log('PASS layout 360px / 1280px, mode gelap');
 assert.deepEqual(errors,[]);console.log('PASS tanpa error JavaScript');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
