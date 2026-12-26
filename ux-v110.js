'use strict';
(()=>{
 const $=x=>document.getElementById(x);
 const keys=['bekal-v1','mimbar12','bekal-ibadah-v1','ib8-size','ib8-arti','ib8-latin','ib8-pin','ib8-daily','ib8-tas','ib8-bookmarks','muslim-agenda-v1','muslim-knowledge-v1','muslim-events-v1'];
 let eraseConfirm=false,locationConfirm=false;
 const read=(key)=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 function refreshResume(){
  const q=read('ib8-pin'),m=read('mimbar12')?.m;
  $('quickQuranText').textContent=Array.isArray(q)&&Number.isInteger(q[0])&&q[0]>=0&&q[0]<114?'Lanjut surah '+(q[0]+1)+', ayat '+q[1]:'Buka mushaf';
  $('quickMimbarText').textContent=m&&Number.isInteger(m.id)&&m.id>=1&&m.id<=52?'Lanjut tema '+m.id:'Buka 52 khutbah';
 }
 function view(which){
  const c=$('catalog');c.classList.toggle('khutbahView',which==='khutbah');
  $('bottomNav').querySelectorAll('button').forEach(b=>{if(b.dataset.view===which)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  refreshResume()
 }
 function navigate(which){
  if(which==='home'||which==='khutbah'){
   const hash=which==='home'?'#beranda':'#tema';backY=0;
   if(location.hash!==hash)location.hash=hash;
   view(which);scrollTo(0,0);return
  }
  if(which==='q')document.querySelector('[data-ib=q]').click();
  if(which==='prayer')$('openTimes').click();
  if(which==='settings')$('preferences').showModal()
 }
 function sync(){
  if(location.hash==='#tema'){view('khutbah')}
  else if(!/^#tema\d+$/.test(location.hash)){view('home')}
  else view('khutbah')
 }
 window.addEventListener('hashchange',sync);
 $('bottomNav').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)navigate(b.dataset.view)});
 $('brandHome').onclick=()=>navigate('home');
 $('topSettings').onclick=()=>navigate('settings');
 $('goKhutbah').onclick=()=>navigate('khutbah');
 $('quickQuran').onclick=()=>{window.MuslimResumeQ=true;navigate('q')};
 $('quickMimbar').onclick=()=>{const m=read('mimbar12')?.m;if(m&&$('continue').getAttribute('href'))$('continue').click();else navigate('khutbah')};
 $('amalan').addEventListener('close',refreshResume);
 $('mimbarFocus').onclick=()=>{const toolbar=document.querySelector('.toolbar'),on=toolbar.classList.toggle('mimbarFocus');$('mimbarFocus').setAttribute('aria-pressed',on);$('mimbarFocus').textContent=on?'Keluar fokus':'Fokus';update()};
 function openFromSettings(target){$('preferences').close();target()}
 $('settingsLocation').onclick=()=>openFromSettings(()=>$('openLoc').click());
 $('privacyDetails').onclick=()=>openFromSettings(()=>$('privacy').showModal());
 $('settingsAbout').onclick=()=>openFromSettings(()=>$('aboutApp').click());
 $('privacy').addEventListener('close',()=>{eraseConfirm=locationConfirm=false;$('eraseLocal').textContent='Hapus seluruh data Muslim';$('forgetLocation').textContent='Lupakan lokasi tersimpan'});
 $('forgetLocation').onclick=()=>{
  if(!locationConfirm){locationConfirm=true;$('forgetLocation').textContent='Konfirmasi hapus lokasi';return}
  try{localStorage.removeItem('bekal-ibadah-v1');location.reload()}catch{$('privacyMsg').textContent='Penyimpanan tidak dapat diubah.'}
 };
 $('eraseLocal').onclick=()=>{
  if(!eraseConfirm){eraseConfirm=true;$('eraseLocal').textContent='Konfirmasi hapus seluruh data';return}
  try{keys.forEach(k=>localStorage.removeItem(k));location.hash='#beranda';location.reload()}catch{$('privacyMsg').textContent='Penyimpanan tidak dapat diubah.'}
 };
 sync()
})();
