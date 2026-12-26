'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const dateISO=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const atNoon=(y,m,d)=>new Date(y,m,d,12);
 const hijri=new Intl.DateTimeFormat('id-ID-u-ca-islamic-civil',{day:'numeric',month:'long',year:'numeric'});
 const full=new Intl.DateTimeFormat('id-ID',{dateStyle:'full'});
 const hijriDay=new Intl.DateTimeFormat('id-ID-u-ca-islamic-civil',{day:'numeric'});
 let today=new Date(), picked=atNoon(today.getFullYear(),today.getMonth(),today.getDate()), month=atNoon(picked.getFullYear(),picked.getMonth(),1);
 function render(){
  $('calMonth').textContent=month.toLocaleDateString('id-ID',{month:'long',year:'numeric'});
  const grid=$('calGrid');grid.replaceChildren();
  ['Sen','Sel','Rab','Kam','Jum','Sab','Min'].forEach(w=>{const n=document.createElement('span');n.className='week';n.textContent=w;grid.append(n)});
  const y=month.getFullYear(),m=month.getMonth(),offset=(month.getDay()+6)%7;
  for(let i=0;i<offset;i++)grid.append(document.createElement('span'));
  for(let i=1;i<=atNoon(y,m+1,0).getDate();i++){
   const d=atNoon(y,m,i),b=document.createElement('button'),s=document.createElement('span');
   b.type='button';b.append(String(i));s.textContent=hijriDay.format(d)+' H';b.append(s);
   b.setAttribute('aria-label',full.format(d)+'; perkiraan '+hijri.format(d));
   b.setAttribute('aria-pressed',String(dateISO(d)===dateISO(picked)));
   if(dateISO(d)===dateISO(new Date()))b.classList.add('today');
   b.onclick=()=>{picked=d;render();grid.querySelector('[aria-pressed=true]')?.focus()};grid.append(b);
  }
  $('calSelection').textContent=full.format(picked)+' · '+hijri.format(picked);
  $('calPrev').disabled=y===1901&&m===0;$('calNext').disabled=y===2099&&m===11;
 }
 function move(n){month=atNoon(month.getFullYear(),month.getMonth()+n,1);picked=month;render()}
 $('openCalendar').onclick=()=>{render();$('calendar').showModal()};
 $('calPrev').onclick=()=>move(-1);$('calNext').onclick=()=>move(1);
 $('calToday').onclick=()=>{today=new Date();picked=atNoon(today.getFullYear(),today.getMonth(),today.getDate());month=atNoon(picked.getFullYear(),picked.getMonth(),1);render()};
 $('calPrayer').onclick=()=>{$('calendar').close();$('openTimes').click();const d=$('salatDate');d.value=dateISO(picked);d.dispatchEvent(new Event('change',{bubbles:true}))};
 $('goKhutbah').onclick=()=>{$('khutbahIntro').scrollIntoView({behavior:'smooth'});$('search').focus({preventScroll:true})};
 $('aboutApp').onclick=()=>$('appAbout').showModal();
 let installPrompt;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('installApp').hidden=false});
 $('installApp').onclick=async()=>{if(!installPrompt)return;await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('installApp').hidden=true};
 window.addEventListener('appinstalled',()=>{$('installApp').hidden=true;installPrompt=null});
 if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(()=>{
   $('offlineStatus').textContent='Cache aplikasi siap; halaman dan konten utama tersedia offline.';
  }).catch(()=>{$('offlineStatus').textContent='Cache offline belum siap. Coba muat ulang melalui HTTPS.'});
 }else $('offlineStatus').textContent='Instalasi dan cache offline memerlukan HTTPS atau localhost.';
})();
