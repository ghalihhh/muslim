/* Offline knowledge library; all entries are local, no telemetry or third-party API. */
(()=>{
'use strict';
const data=typeof module!=='undefined'&&module.exports?require('./knowledge-data-v140.js'):window.MuslimKnowledgeData;
const KEY='muslim-knowledge-v1',all=[...data.names,...data.hadiths],ids=new Set(all.map(x=>x.id));
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').toLowerCase().replace(/[’'ʻ`-]/g,'').replace(/[:.]+/g,' ').replace(/\s+/g,' ').trim();
function favorites(raw){if(!Array.isArray(raw))return [];return [...new Set(raw.filter(x=>ids.has(x)))]}
function load(storage){try{return {items:favorites(JSON.parse(storage.getItem(KEY)||'[]')),error:false}}catch{return {items:[],error:true}}}
function toggle(storage,id){if(!ids.has(id))return null;const curr=load(storage);if(curr.error)return null;const next=curr.items.includes(id)?curr.items.filter(x=>x!==id):[...curr.items,id];try{storage.setItem(KEY,JSON.stringify(next));return next}catch{return null}}
function search(mode,query,topic,savedOnly,items){
 const input=mode==='asma'?data.names:mode==='hadith'?data.hadiths:all,n=norm(query),tokens=n.split(' ').filter(Boolean),saved=new Set(items);
 return input.filter(x=>{
  if(savedOnly&&!saved.has(x.id))return false;if(topic&&x.topic!==topic)return false;
  const hay=norm([x.title,x.arabic,x.latin,x.meaning,x.reference,x.topic,x.number].join(' '));
  if(mode==='asma'&&/^\d+$/.test(n))return Number(n)===x.number;
  return tokens.every(t=>hay.includes(t))
 })
}
const api=Object.freeze({data,KEY,norm,favorites,load,toggle,search});
if(typeof module!=='undefined'&&module.exports){module.exports=api;return}
const $=id=>document.getElementById(id);
const dlg=$('knowledge'),pageSize=24;
let mode='asma',limit=pageSize,savedOnly=false,items=[];
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n}
function link(txt,url){const a=el('a',txt);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function setMode(next){mode=next;limit=pageSize;$('knowledgeQuery').value='';$('knowledgeTopic').value='';render()}
function render(){
 $('knowledgeAsma').setAttribute('aria-pressed',mode==='asma');$('knowledgeHadith').setAttribute('aria-pressed',mode==='hadith');
 $('knowledgeSaved').setAttribute('aria-pressed',savedOnly);$('knowledgeSaved').textContent='Tersimpan ('+items.filter(id=>mode==='asma'?id.startsWith('a'):id.startsWith('h-')).length+')';
 $('knowledgeTopicLabel').hidden=mode!=='hadith';$('knowledgeAsmaNote').hidden=mode!=='asma';$('knowledgeHadithNote').hidden=mode!=='hadith';
 const result=search(mode,$('knowledgeQuery').value,mode==='hadith'?$('knowledgeTopic').value:'',savedOnly,items);
 $('knowledgeCount').textContent=result.length+' '+(mode==='asma'?'nama':'hadis')+' · '+Math.min(limit,result.length)+' ditampilkan';
 const list=$('knowledgeList');list.replaceChildren();list.className=mode==='asma'?'namesGrid':'hadithGrid';
 if(!result.length){list.append(el('p',savedOnly?'Tidak ada bacaan tersimpan yang cocok.':'Tidak ada hasil. Coba kata kunci lain.','sub'))}
 for(const x of result.slice(0,limit)){
  const card=el('section',undefined,'knowledgeCard'),head=el('div',undefined,'knowledgeCardHead'),title=el('h3',mode==='asma'?x.number+'. '+x.title:x.title);
  const save=el('button',items.includes(x.id)?'Tersimpan':'Simpan');save.type='button';save.dataset.knowledgeId=x.id;save.setAttribute('aria-pressed',items.includes(x.id));save.setAttribute('aria-label',(items.includes(x.id)?'Hapus simpanan ':'Simpan ')+x.title);
  save.onclick=()=>{const next=toggle(localStorage,x.id);if(!next){$('knowledgeStatus').textContent='Gagal menyimpan. Periksa penyimpanan browser.';return}items=next;$('knowledgeStatus').textContent=items.includes(x.id)?'Bacaan disimpan.':'Bacaan dihapus dari simpanan.';render();(list.querySelector('[data-knowledge-id="'+x.id+'"]')||$('knowledgeSaved')).focus()};
  head.append(title,save);card.append(head);
  if(mode==='hadith')card.append(el('p',x.topic+' · '+x.reference,'knowledgeMeta'));
  const ar=el('p',x.arabic,'knowledgeArabic');ar.dir='rtl';ar.lang='ar';card.append(ar,el('p',mode==='asma'?x.title:x.latin,'knowledgeLatin'),el('p',x.meaning,'knowledgeMeaning'));
  if(mode==='hadith')card.append(link('Baca matan lengkap dan rujukan',x.url));
  list.append(card)
 }
 $('knowledgeMore').hidden=limit>=result.length;
}
function refresh(){const r=load(localStorage);items=r.items;$('knowledgeStatus').textContent=r.error?'Penyimpanan bacaan tidak dapat dibaca.':''}
function open(next){refresh();savedOnly=false;setMode(next);if(!dlg.open)dlg.showModal()}
$('openAsma').onclick=()=>open('asma');$('openHadith').onclick=()=>open('hadith');
$('knowledgeClose').onclick=()=>dlg.close();
$('knowledgeAsma').onclick=()=>setMode('asma');$('knowledgeHadith').onclick=()=>setMode('hadith');
$('knowledgeSaved').onclick=()=>{savedOnly=!savedOnly;limit=pageSize;render()};
$('knowledgeQuery').oninput=$('knowledgeTopic').onchange=()=>{limit=pageSize;render()};
$('knowledgeClear').onclick=()=>{$('knowledgeQuery').value='';$('knowledgeTopic').value='';limit=pageSize;render();$('knowledgeQuery').focus()};
$('knowledgeMore').onclick=()=>{const previous=limit;limit+=pageSize;render();const next=$('knowledgeList').children[previous];if(next){next.tabIndex=-1;next.focus()}};
window.addEventListener('storage',e=>{if((e.key===KEY||e.key===null)&&dlg.open){refresh();render()}});
})();
