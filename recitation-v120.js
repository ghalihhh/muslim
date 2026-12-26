/* External recitation streams only. No audio download, rehosting, proxy, or service-worker cache. */
(()=>{
'use strict';
const RECITERS=Object.freeze({
 alafasy:Object.freeze({name:'Mishary Rashid Alafasy',folder:'Alafasy_128kbps'}),
 shatri:Object.freeze({name:'Abu Bakr Ash-Shatri',folder:'Abu_Bakr_Ash-Shaatree_128kbps'})
});
function url(reciter,surah,ayah){
 if(!Object.hasOwn(RECITERS,reciter)||!Number.isInteger(surah)||surah<1||surah>114||!Number.isInteger(ayah)||ayah<1||ayah>286)throw Error('Referensi tidak valid');
 return 'https://everyayah.com/data/'+RECITERS[reciter].folder+'/'+String(surah).padStart(3,'0')+String(ayah).padStart(3,'0')+'.mp3';
}
function create(media,notify){
 let active=null,token=0;
 function report(status){notify({...active,status})}
 function stop(){token++;active=null;media.pause();media.removeAttribute('src');media.load();report('idle')}
 async function begin(){
  const now=++token,ref=active;if(!ref)return;
  media.src=url(ref.reciter,ref.surah,ref.ayah);report('loading');
  try{await media.play();if(now===token&&active)report('playing')}catch{if(now===token&&active)report('error')}
 }
 function start(reciter,surah,ayah,last,mode){
  if(!Number.isInteger(last)||last<1||last>286||ayah>last||!['single','repeat','continuous'].includes(mode))throw Error('Mode atau ayat tidak valid');
  url(reciter,surah,ayah);active={reciter,surah,ayah,last,mode};return begin()
 }
 media.addEventListener('ended',()=>{
  if(!active||!media.ended)return;
  if(active.mode==='repeat')begin();
  else if(active.mode==='continuous'&&active.ayah<active.last){active={...active,ayah:active.ayah+1};begin()}
  else{report('finished');active=null}
 });
 media.addEventListener('error',()=>{if(active)report('error')});
 media.addEventListener('pause',()=>{if(active&&!media.ended&&!media.error)report('paused')});
 media.addEventListener('playing',()=>{if(active)report('playing')});
 return Object.freeze({start,stop});
}
window.MuslimAudio=Object.freeze({RECITERS,url,create});
})();
