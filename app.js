'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const dateISO=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const atNoon=(y,m,d)=>new Date(y,m,d,12);
 const hijri=new Intl.DateTimeFormat('id-ID-u-ca-islamic-civil',{day:'numeric',month:'long',year:'numeric'});
 const full=new Intl.DateTimeFormat('id-ID',{dateStyle:'full'});
 const hijriDay=new Intl.DateTimeFormat('id-ID-u-ca-islamic-civil',{day:'numeric'});
 const hijriOK=hijri.resolvedOptions().calendar==='islamic-civil';
 let today=new Date(), picked=atNoon(today.getFullYear(),today.getMonth(),today.getDate()), month=atNoon(picked.getFullYear(),picked.getMonth(),1);
 function render(){
  window.MuslimEvents?.prepare();
  $('calJump').value=dateISO(picked);
  $('calMonth').textContent=month.toLocaleDateString('id-ID',{month:'long',year:'numeric'});
  const grid=$('calGrid');grid.replaceChildren();
  ['Sen','Sel','Rab','Kam','Jum','Sab','Min'].forEach(w=>{const n=document.createElement('span');n.className='week';n.textContent=w;grid.append(n)});
  const y=month.getFullYear(),m=month.getMonth(),offset=(month.getDay()+6)%7;
  for(let i=0;i<offset;i++)grid.append(document.createElement('span'));
  for(let i=1;i<=atNoon(y,m+1,0).getDate();i++){
   const d=atNoon(y,m,i),b=document.createElement('button'),s=document.createElement('span');
   b.type='button';b.append(String(i));s.textContent=hijriOK?hijriDay.format(d)+' H':'—';b.append(s);
   const info=window.MuslimEvents?.labels(d),labels=[];
   if(info?.holidays.length){b.classList.add('hasIslamic');labels.push(info.holidays.map(x=>x.title).join(', ')+' (perkiraan)')}
   if(info?.personal.length){b.classList.add('hasPersonal');labels.push(info.personal.length+' kegiatan pribadi')}
   b.setAttribute('aria-label',full.format(d)+(hijriOK?'; perkiraan '+hijri.format(d):'; Hijriah tidak tersedia')+(labels.length?'; '+labels.join('; '):''));

   b.setAttribute('aria-pressed',String(dateISO(d)===dateISO(picked)));
   if(dateISO(d)===dateISO(new Date()))b.classList.add('today');
   b.onclick=()=>{picked=d;render();grid.querySelector('[aria-pressed=true]')?.focus()};grid.append(b);
  }
  $('calSelection').textContent=full.format(picked)+' · '+(hijriOK?hijri.format(picked)+' (perkiraan)':'Kalender Hijriah tidak didukung perangkat');
  const now=new Date(),min=atNoon(now.getFullYear(),now.getMonth(),now.getDate()-30);$('calAgenda').disabled=dateISO(picked)<dateISO(min)||dateISO(picked)>dateISO(now);
  $('calPrev').disabled=y===1901&&m===0;$('calNext').disabled=y===2099&&m===11;
  window.MuslimEvents?.render(picked,month,select);
 }
 function move(n){const d=atNoon(month.getFullYear(),month.getMonth()+n,1);if(d.getFullYear()<1901||d.getFullYear()>2099)return;month=d;picked=month;render()}
 function select(date){if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<'1901-01-01'||date>'2099-12-31')return false;const d=new Date(date+'T12:00:00');if(!Number.isFinite(+d)||dateISO(d)!==date)return false;picked=d;month=atNoon(d.getFullYear(),d.getMonth(),1);render();return true}
 function open(date){if(!select(date))render();if(!$('calendar').open)$('calendar').showModal()}
 window.MuslimCalendar=Object.freeze({open,select,refresh:render});
 $('calGo').onclick=()=>{if(!select($('calJump').value))$('calSelection').textContent='Tanggal tidak valid. Pilih tanggal antara 1901 dan 2099.'};

 $('openCalendar').onclick=()=>open();
 $('calPrev').onclick=()=>move(-1);$('calNext').onclick=()=>move(1);
 $('calToday').onclick=()=>{today=new Date();picked=atNoon(today.getFullYear(),today.getMonth(),today.getDate());month=atNoon(picked.getFullYear(),picked.getMonth(),1);render()};
 $('calAgenda').onclick=()=>{const d=dateISO(picked);if(!window.MuslimAgenda)return;$('calendar').close();window.MuslimAgenda.open(d)};
 $('calPrayer').onclick=()=>{$('calendar').close();$('openTimes').click();const d=$('salatDate');d.value=dateISO(picked);d.dispatchEvent(new Event('change',{bubbles:true}))};
 $('goKhutbah').onclick=()=>{$('khutbahIntro').scrollIntoView({behavior:'smooth'});$('search').focus({preventScroll:true})};
 $('aboutApp').onclick=()=>$('appAbout').showModal();
 let installPrompt;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('installApp').hidden=false});
 $('installApp').onclick=async()=>{if(!installPrompt)return;await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('installApp').hidden=true};
 window.addEventListener('appinstalled',()=>{$('installApp').hidden=true;installPrompt=null});
 let registration, applying=false;
 const status=(s)=>{$('offlineStatus').textContent=s;$('pwaState').textContent=s};
 function announce(){if(registration?.waiting){$('releaseNotice').hidden=false;status('Pembaruan siap. Terapkan ketika tidak sedang membaca.')} }
 $('applyRelease').onclick=()=>{if(registration?.waiting){applying=true;$('applyRelease').disabled=true;registration.waiting.postMessage({type:'SKIP_WAITING'})}};
 $('checkUpdate').onclick=async()=>{
  if(!registration){status('Pembaruan memerlukan HTTPS atau localhost.');return}
  if(!navigator.onLine){status('Sedang offline. Sambungkan internet untuk memeriksa pembaruan.');return}
  try{await registration.update();announce();if(!registration.waiting&&!registration.installing)status('Tidak ada pembaruan yang menunggu.')}catch{status('Pemeriksaan gagal. Coba kembali ketika terhubung.')}
 };
 if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(applying)location.reload()});
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(async r=>{
   registration=r;announce();
   r.addEventListener('updatefound',()=>{
    const w=r.installing;if(!w)return;
    w.addEventListener('statechange',()=>{if(w.state==='installed'){announce();if(!r.waiting)status('Cache selesai disiapkan.')}else if(w.state==='redundant')status('Pembaruan gagal. Versi lama tetap tersedia.')})
   });
   await navigator.serviceWorker.ready;
   if(!r.waiting){const has=await caches.has('muslim-'+new URL(r.scope).pathname+'-1.7.0');status(has?'Cache siap; teks, Latin, panduan salat dan adzan dapat digunakan offline; murottal memerlukan internet.':'Cache belum lengkap. Sambungkan internet lalu muat ulang.')}
  }).catch(()=>status('Cache offline belum siap. Coba muat ulang melalui HTTPS.'));
 }else status('Instalasi dan cache offline memerlukan HTTPS atau localhost.');
})();
