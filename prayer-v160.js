'use strict';
(function(global){
 const norm=n=>((n%360)+360)%360;
 const delta=(target,head)=>norm(target-head+180)-180;
 const number=n=>typeof n==='number'&&Number.isFinite(n);
 function heading(e,screenAngle=0){
  if(norm(screenAngle)!==0)return {error:'portrait'};
  if((number(e.beta)&&Math.abs(e.beta)>35)||(number(e.gamma)&&Math.abs(e.gamma)>35))return {error:'flat'};
  if(number(e.webkitCompassHeading)&&e.webkitCompassHeading>=0){
   if(number(e.webkitCompassAccuracy)&&(e.webkitCompassAccuracy<0||e.webkitCompassAccuracy>25))return {error:'accuracy'};
   return {value:norm(e.webkitCompassHeading),kind:'ios'};
  }
  if((e.absolute===true||e.type==='deviceorientationabsolute')&&number(e.alpha))return {value:norm(360-e.alpha),kind:'absolute'};
  return {error:'unavailable'};
 }
 function due(entries,now,since,seen){
  return entries.find(x=>[0,2,3,4,5].includes(x.i)&&x.t>since&&x.t<=now&&now-x.t<=45000&&!seen.has(x.t));
 }
 const api={norm,delta,heading,due};
 if(typeof module!=='undefined')module.exports=api;
 if(!global?.document)return;
 const $=id=>global.document.getElementById(id),doc=global.document,prayer=global.MuslimPrayer;
 if(!prayer)return;
 let active=false,run=0,timeout=0,watchdog=0,last=0;
 const status=s=>{$('compassStatus').textContent=s};
 const setDial=(angle,head=0)=>{
  $('needle').setAttribute('transform','rotate('+norm(angle-head)+')');
  $('compassRose').setAttribute('transform','rotate('+(-head)+')');
 };
 function stop(message='Mode diagram tetap. Sejajarkan U dengan utara sejati.'){
  run++;active=false;clearTimeout(timeout);clearInterval(watchdog);
  global.removeEventListener('deviceorientation',listen);global.removeEventListener('deviceorientationabsolute',listen);
  $('startCompass').disabled=false;$('stopCompass').hidden=true;$('compassTurn').textContent='';
  $('dial').setAttribute('aria-label','Diagram kiblat dengan utara sejati di atas');
  setDial(prayer.qibla().angle);status(message);
 }
 function listen(e){
  if(!active)return;
  const {angle,valid}=prayer.qibla();if(!valid)return stop('Arah tidak tersedia untuk lokasi ini.');
  const h=heading(e,global.screen?.orientation?.angle??global.orientation??0);
  if(h.error==='unavailable')return;
  if(h.error){
   setDial(angle);$('dial').setAttribute('aria-label','Diagram tetap kiblat');$('compassTurn').textContent='';
   status({portrait:'Gunakan posisi potret (tegak).',flat:'Letakkan perangkat mendatar.',accuracy:'Akurasi rendah. Jauhkan dari magnet/logam, lalu kalibrasi kompas perangkat.'}[h.error]);return;
  }
  last=Date.now();clearTimeout(timeout);
  const d=delta(angle,h.value);setDial(angle,h.value);
  $('dial').setAttribute('aria-label','Kompas bergerak, panah emas menuju perkiraan kiblat');
  status('Kompas aktif · arah perangkat '+Math.round(h.value)%360+'° (perkiraan sensor).');
  $('compassTurn').textContent=Math.abs(d)<=5?'Hampir searah kiblat · periksa kembali': 'Putar '+Math.round(Math.abs(d))+'° ke '+(d>0?'kanan':'kiri');
 }
 $('startCompass').onclick=async()=>{
  stop();const id=run;
  if(!prayer.qibla().valid||prayer.qibla().example)return status('Pilih lokasi Anda terlebih dahulu melalui Ubah lokasi.');
  if(!global.isSecureContext||!global.DeviceOrientationEvent)return status('Kompas perangkat tidak tersedia. Gunakan diagram tetap.');
  $('startCompass').disabled=true;$('stopCompass').hidden=false;
  status('Meminta izin sensor…');
  try{
   if(typeof global.DeviceOrientationEvent.requestPermission==='function'){
    const result=await global.DeviceOrientationEvent.requestPermission(true);
    if(id!==run)return;
    if(result!=='granted')return stop('Izin sensor tidak diberikan. Gunakan diagram tetap atau periksa pengaturan Safari.');
   }
   if(id!==run)return;
   active=true;last=Date.now();
   global.addEventListener('deviceorientationabsolute',listen);global.addEventListener('deviceorientation',listen);
   status('Menunggu pembacaan kompas…');
   timeout=setTimeout(()=>stop('Sensor tidak memberi arah absolut yang dapat digunakan. Gunakan diagram tetap.'),12000);
   watchdog=setInterval(()=>{if(Date.now()-last>15000)stop('Pembacaan sensor berhenti. Aktifkan kembali atau gunakan diagram tetap.')},1000);
  }catch{if(id===run)stop('Sensor tidak dapat diakses. Gunakan diagram tetap.')}
 };
 $('stopCompass').onclick=()=>stop();
 $('ibadah').addEventListener('close',()=>stop());
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop()});
 global.MuslimCompass={stop};
 const player=$('adhanPlayer'),msg=s=>{$('adhanStatus').textContent=s},arm=$('armAdhan');
 let armed=false,since=0,key='',seen=new Set(),serial=0;
 const file=i=>i===0?'audio/adzan-subuh.mp3':'audio/adzan.mp3';
 const qBusy=()=>{const q=$('qPlayer');return q&&!q.paused};
 function disable(message='Pengingat nonaktif.'){
  armed=false;arm.setAttribute('aria-pressed','false');arm.textContent='Aktifkan pengingat (uji audio)';msg(message);
 }
 async function play(i,label){
  if(qBusy()){msg('Hentikan murottal terlebih dahulu.');return false}
  const id=++serial;player.hidden=false;
  player.pause();player.src=new URL(file(i),doc.baseURI).href;
  try{await player.play();if(id!==serial)return false;msg(label);return true}
  catch{if(id===serial)msg('Adzan tidak dapat diputar. Periksa volume, izin audio dan cache aplikasi, lalu tekan putar lagi.');return false}
 }
 $('playAdhan').onclick=()=>play(2,'Memutar adzan reguler.');
 $('playFajr').onclick=()=>play(0,'Memutar adzan Subuh.');
 $('stopAdhan').onclick=()=>{serial++;player.pause();try{player.currentTime=0}catch{}msg(armed?'Audio dihentikan; pengingat tetap aktif.':'Audio dihentikan.')};
 arm.onclick=async()=>{
  if(armed){disable();return}
  const s=prayer.snapshot();
  if(s.example||!s.entries.length){msg('Pilih lokasi Anda dan periksa jadwal salat terlebih dahulu.');return}
  arm.disabled=true;
  const ok=await play(2,'Uji audio berhasil.');
  arm.disabled=false;
  if(!ok)return;
  if(prayer.snapshot().key!==s.key){disable('Lokasi berubah. Aktifkan kembali.');return}
  armed=true;since=Date.now();key=s.key;seen=new Set();arm.setAttribute('aria-pressed','true');arm.textContent='Nonaktifkan pengingat';
  msg('Pengingat aktif selama sesi ini. Audio otomatis bergantung pada izin browser.');
 };
 function update(){
  if(!armed)return;
  const s=prayer.snapshot();
  if(s.key!==key||s.example)return disable('Lokasi atau metode berubah. Aktifkan kembali.');
  if(doc.hidden)return;
  const hit=due(s.entries,Date.now(),since,seen);if(!hit)return;
  seen.add(hit.t);
  if(qBusy()||!player.paused){msg('Waktu salat tiba; audio lain sedang diputar.');return}
  const name={0:'Subuh',2:'Zuhur',3:'Asar',4:'Magrib',5:'Isya'}[hit.i];
  play(hit.i,'Waktu '+name+' tiba · adzan.').then(ok=>{if(!ok&&armed)disable('Audio otomatis gagal. Tekan putar atau aktifkan pengingat kembali.')});
 }
 doc.addEventListener('play',e=>{if(e.target.id==='qPlayer'&&!player.paused){serial++;player.pause();msg('Adzan dijeda karena murottal diputar.')}},true);
 global.setInterval(update,1000);
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden){since=Date.now()}else{since=Date.now();update()}});
 $('openAdhan').onclick=()=>{$('openTimes').click();$('adhanPanel').scrollIntoView({block:'start'})};
})(typeof window==='undefined'?null:window);
