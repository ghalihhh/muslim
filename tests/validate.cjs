const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),h=fs.readFileSync(path.join(root,'index.html'),'utf8');
const article=[...h.matchAll(/<article .*?<\/article>/gs)].map(x=>x[0]);
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
assert.equal(article.length,52);assert.equal((h.match(/class="sirah"/g)||[]).length,52);
assert.equal((h.match(/class="card"/g)||[]).length,52);
for(let i=1;i<=52;i++){assert.ok(article[i-1].includes('id="tema'+i+'"'));assert.ok(h.includes('href="#tema'+i+'"'))}
assert.equal(digest(article.join('')),fs.readFileSync(path.join(__dirname,'khutbah.sha256'),'utf8').trim());
console.log('PASS 52 khutbah, 52 sirah, 52 kartu; hash naskah cocok dengan sumber terakhir');
const scripts=[...h.matchAll(/<script([^>]*)>(.*?)<\/script>/gs)];
const q=JSON.parse(scripts.find(x=>x[1].includes('id="qdata"'))[2]);
assert.equal(q.length,114);assert.equal(q.reduce((n,s)=>n+s.verses.length,0),6236);
for(let i=0;i<q.length;i++){assert.equal(q[i].id,i+1);assert.equal(q[i].verses.length,q[i].total_verses);q[i].verses.forEach((v,j)=>{assert.equal(v.id,j+1);assert.ok(v.text&&v.translation)})}
assert.equal(digest(scripts.find(x=>x[1].includes('id="qdata"'))[2]),fs.readFileSync(path.join(__dirname,'quran.sha256'),'utf8').trim());
console.log('PASS 114 surah / 6236 ayat, urutan dan teks/terjemahan tidak berubah');
for(const x of scripts){if(!x[1].includes('application/json'))new vm.Script(x[2]);}
for(const f of ['app.js','sw.js'])new vm.Script(fs.readFileSync(path.join(root,f),'utf8'));
console.log('PASS sintaks seluruh JavaScript');
const A=vm.runInNewContext(scripts.find(x=>x[2].startsWith('/* Adhan JS'))[2]+';BekalAdhan');
for(const [name,lat,lng,zone,lower,upper] of [['Taipei',25.033,121.5654,'Asia/Taipei',275,305],['Surabaya',-7.2575,112.7521,'Asia/Jakarta',285,310],['Jakarta',-6.1754,106.8272,'Asia/Jakarta',280,310],['Madinah',24.468,39.611,'Asia/Riyadh',165,195]]){
 const co=new A.Coordinates(lat,lng),params=A.CalculationMethod.MuslimWorldLeague();params.madhab=A.Madhab.Shafi;
 const p=new A.PrayerTimes(co,new Date(2026,11,26,12),params),times=['fajr','sunrise','dhuhr','asr','maghrib','isha'].map(k=>+p[k]);
 assert.ok(times.every(Number.isFinite));assert.ok(times.every((v,i)=>i===0||v>times[i-1]));
 const b=A.Qibla(co);assert.ok(b>=lower&&b<=upper,name+': '+b);
 const fmt=new Intl.DateTimeFormat('id-ID',{timeZone:zone,hour:'2-digit',minute:'2-digit'});
 console.log('PASS salat dan kiblat '+name+': '+times.map(t=>fmt.format(t)).join(' / ')+'; '+b.toFixed(1)+'°');
}
const n=()=>({children:[],attrs:{},classList:{add(){}},append(...v){this.children.push(...v)},replaceChildren(){this.children=[]},setAttribute(k,v){this.attrs[k]=v},focus(){},showModal(){this.open=true},close(){this.open=false},querySelector(s){return this.children.find(c=>c.attrs?.['aria-pressed']==='true')},dispatchEvent(e){this.event=e}});
const els=new Map();const $=id=>{if(!els.has(id))els.set(id,n());return els.get(id)};
const fake={document:{getElementById:$,createElement:n},window:{addEventListener(){}},navigator:{},location:{protocol:'file:'},Event,Intl,Date};
$('openTimes').click=()=>{$('ibadah').open=true};
vm.runInNewContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),fake);
$('openCalendar').onclick();assert.ok($('calendar').open);const before=$('calMonth').textContent;
const days=()=>$('calGrid').children.filter(c=>c.attrs?.['aria-pressed']!==undefined);
assert.ok(days().length>=28&&days().length<=31);$('calNext').onclick();assert.notEqual($('calMonth').textContent,before);
days()[12].onclick();assert.match($('calSelection').textContent,/13 /);$('calPrayer').onclick();assert.match($('salatDate').value,/-13$/);assert.equal($('salatDate').event.type,'change');
$('calToday').onclick();assert.ok(days().some(c=>c.attrs['aria-pressed']==='true'));
console.log('PASS kalender: simulasi DOM, pergantian bulan, tanggal, integrasi jadwal');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');
for(const icon of manifest.icons){const p=fs.readFileSync(path.join(root,icon.src));assert.equal(p.readUInt32BE(16)+'x'+p.readUInt32BE(20),icon.sizes)}
console.log('PASS manifest PWA dan dimensi ikon');
(async()=>{
 const events={},store=new Map(),scope='https://ghalihhh.github.io/muslim/',base=new URL(scope);
 const cache={async addAll(reqs){for(const req of reqs){const rel=new URL(req.url).pathname.slice(base.pathname.length);const data=fs.readFileSync(path.join(root,rel));store.set(req.url,new Response(data))}},async match(url){return store.get(typeof url==='string'?url:url.url)}};
 const self={registration:{scope},addEventListener(k,f){events[k]=f},skipWaiting(){},clients:{claim(){}}};
 vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),{self,caches:{open:async()=>cache,keys:async()=>[],delete:async()=>true},location:{origin:base.origin},URL,Request,Response,fetch:async()=>{throw Error('offline')}});
 let pending;const waitUntil=p=>pending=p;events.install({waitUntil});await pending;assert.equal(store.size,7);events.activate({waitUntil});await pending;
 let result;events.fetch({request:{url:scope,method:'GET',mode:'navigate'},respondWith:p=>result=p});assert.equal((await result).status,200);
 events.fetch({request:{url:scope+'app.js',method:'GET'},respondWith:p=>result=p});assert.equal((await result).status,200);
 console.log('PASS simulasi service worker: precache 7 aset, navigasi & app.js saat jaringan gagal');
 console.log('CATATAN: pengujian UI end-to-end Chromium belum dijalankan karena runtime browser tidak tersedia.');
})().catch(e=>{console.error(e);process.exitCode=1});
