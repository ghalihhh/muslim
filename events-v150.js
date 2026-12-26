/* Civil Hijri estimates and local one-time events. No external calendar API or background notification. */
(()=>{
'use strict';
const KEY='muslim-events-v1',LIMIT=100,MIN='1901-01-01',MAX='2099-12-31';
const categories=Object.freeze(['Kajian','Kegiatan masjid','Keluarga','Sosial','Lainnya']);
const months=['','Muharam','Safar','Rabiulawal','Rabiulakhir','Jumadilawal','Jumadilakhir','Rajab','Syakban','Ramadan','Syawal','Zulkaidah','Zulhijah'];
const markers=Object.freeze([
 [1,1,1,'Tahun baru Hijriah','Awal tahun dalam penanggalan Hijriah.'],
 [1,10,10,'Asyura','Tanggal 10 Muharam.'],
 [3,12,12,'Maulid Nabi','Tanggal peringatan yang lazim digunakan; tanggal historis kelahiran diperselisihkan.'],
 [7,27,27,'Isra Mikraj','Tanggal peringatan yang lazim digunakan; tanggal peristiwa tidak dipastikan.'],
 [8,15,15,'Nisfu Syakban','Pertengahan bulan Syakban.'],
 [9,1,1,'Awal Ramadan','Perkiraan awal bulan Ramadan; ikuti penetapan otoritas setempat.'],
 [9,17,17,'Nuzulul Quran','Tanggal peringatan yang lazim di Indonesia; bukan kepastian tanggal turunnya wahyu pertama.'],
 [10,1,1,'Idulfitri','Perkiraan hari raya; ikuti penetapan otoritas setempat.'],
 [12,9,9,'Hari Arafah','Tanggal Hijriah sipil; untuk wukuf dan ibadah ikuti otoritas yang berwenang.'],
 [12,10,10,'Iduladha','Perkiraan hari raya; ikuti penetapan otoritas setempat.'],
 [12,11,13,'Hari Tasyrik','Tanggal 11–13 Zulhijah; perhatikan penetapan awal bulan.']
].map(([month,start,end,title,note])=>Object.freeze({month,start,end,title,note})));
const pad=n=>String(n).padStart(2,'0');
const day=d=>String(d.getFullYear()).padStart(4,'0')+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const noon=(y,m,d)=>new Date(y,m,d,12);
const parse=s=>new Date(s+'T12:00:00');
function validDate(s){return typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&s>=MIN&&s<=MAX&&!isNaN(+parse(s))&&day(parse(s))===s}
const validTime=s=>typeof s==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s);
function offset(d,n){return noon(d.getFullYear(),d.getMonth(),d.getDate()+n)}
let formatter=null;try{const f=new Intl.DateTimeFormat('en-US-u-ca-islamic-civil-nu-latn',{year:'numeric',month:'numeric',day:'numeric'});if(f.resolvedOptions().calendar==='islamic-civil')formatter=f}catch{}
function hijri(d){
 if(!formatter||!Number.isFinite(+d))return null;
 const parts=Object.fromEntries(formatter.formatToParts(d).map(x=>[x.type,x.value])),m=Number(parts.month),n=Number(parts.day),y=Number(parts.year);
 return Number.isInteger(y)&&m>=1&&m<=12&&n>=1&&n<=30?{year:y,month:m,day:n}:null
}
function holidays(d){
 const p=hijri(d);if(!p)return [];
 return markers.filter(x=>p.month===x.month&&p.day>=x.start&&p.day<=x.end).map(x=>({...x,date:day(d),hijri:p.day+' '+months[p.month]+' '+p.year+' H'}))
}
function nextHoliday(d){for(let i=0;i<=370;i++){const dt=offset(d,i);if(!validDate(day(dt)))break;const h=holidays(dt);if(h.length)return h[0]}return null}
function normalize(raw){
 if(!Array.isArray(raw))return [];
 const seen=new Set(),out=[];
 for(const e of raw){
  if(out.length===LIMIT)break;
  if(!e||typeof e.id!=='string'||!/^e-[a-z0-9-]{1,60}$/.test(e.id)||seen.has(e.id)||!validDate(e.date)||typeof e.title!=='string'||!e.title.trim())continue;
  seen.add(e.id);out.push({id:e.id,date:e.date,title:e.title.trim().slice(0,70),time:validTime(e.time)?e.time:'',category:categories.includes(e.category)?e.category:'Lainnya',note:typeof e.note==='string'?e.note.trim().slice(0,200):''})
 }
 return out.sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time)||a.id.localeCompare(b.id))
}
function load(storage){try{const raw=storage.getItem(KEY);if(raw===null||raw===undefined)return {items:[],error:false};const p=JSON.parse(raw);return Array.isArray(p)?{items:normalize(p),error:false}:{items:[],error:true}}catch{return {items:[],error:true}}}
function change(storage,fn){const r=load(storage);if(r.error)return null;const next=fn(r.items);if(!next)return null;const clean=normalize(next);try{storage.setItem(KEY,JSON.stringify(clean));return clean}catch{return null}}
function save(storage,e){if(!e||!normalize([e]).length||typeof e.time!=='string'||(e.time&&!validTime(e.time)))return null;return change(storage,items=>{const old=items.findIndex(x=>x.id===e.id);if(old>=0){items[old]=e;return items}return items.length<LIMIT?[...items,e]:null})}
function remove(storage,id){return change(storage,items=>items.filter(x=>x.id!==id))}
function onDate(items,date){return items.filter(e=>e.date===date)}
function inMonth(items,date){return items.filter(e=>e.date.slice(0,7)===date.slice(0,7))}
function monthHolidays(d){const n=noon(d.getFullYear(),d.getMonth()+1,0).getDate();return Array.from({length:n},(_,i)=>holidays(noon(d.getFullYear(),d.getMonth(),i+1))).flat()}
const escapeICS=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,' ').replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
// Fold at 75 UTF-8 octets per RFC 5545 without splitting a code point.
function fold(s){let out='',line='',count=0;for(const char of s){const n=new TextEncoder().encode(char).length;if(count+n>75){out+=line+'\r\n';line=' ';count=1}line+=char;count+=n}return out+line}
function ics(items,now=new Date()){
 const stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Muslim//Personal Events//ID','CALSCALE:GREGORIAN'];
 for(const e of normalize(items)){
  const date=e.date.replace(/-/g,'');lines.push('BEGIN:VEVENT','UID:'+e.id+'@muslim.local','DTSTAMP:'+stamp,e.time?'DTSTART:'+date+'T'+e.time.replace(':','')+'00':'DTSTART;VALUE=DATE:'+date,'SUMMARY:'+escapeICS(e.title),'CATEGORIES:'+escapeICS(e.category));
  if(e.note)lines.push('DESCRIPTION:'+escapeICS(e.note));lines.push('END:VEVENT');
 }
 return lines.concat('END:VCALENDAR').map(fold).join('\r\n')+'\r\n'
}
const api=Object.freeze({KEY,LIMIT,MIN,MAX,categories,markers,supported:!!formatter,day,parse,validDate,validTime,hijri,holidays,nextHoliday,monthHolidays,normalize,load,save,remove,onDate,inMonth,ics});
if(typeof module!=='undefined'&&module.exports){module.exports=api;return}
const $=id=>document.getElementById(id),format=new Intl.DateTimeFormat('id-ID',{dateStyle:'full'}),short=new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric'});
let items=[],error=false,selected=day(new Date()),month=selected,editing=null,showAll=false,nearKey='',near=null;
function read(){const r=load(localStorage);items=r.items;error=r.error}
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n}
function btn(txt,fn){const b=el('button',txt);b.type='button';b.onclick=fn;return b}
function message(s){$('eventMsg').textContent=s}
function open(date){window.MuslimCalendar?.open(date)}
function resetEditor(){editing=null;$('eventForm').reset();$('eventDate').value=selected;$('eventSave').textContent='Tambah kegiatan';$('eventCancel').hidden=true;$('eventEditor').open=false;$('eventSave').disabled=error||items.length>=LIMIT}
function edit(e){editing=e.id;$('eventDate').value=e.date;$('eventName').value=e.title;$('eventTime').value=e.time;$('eventCategory').value=e.category;$('eventNote').value=e.note;$('eventSave').textContent='Simpan perubahan';$('eventSave').disabled=error;$('eventCancel').hidden=false;$('eventEditor').open=true;$('eventName').focus()}
function dashboard(){
 const t=day(new Date());if(t!==nearKey){nearKey=t;near=nextHoliday(parse(t))}
 $('eventNextIslamic').textContent=near?near.title+' · '+short.format(parse(near.date))+' (perkiraan)':formatter?'Tidak ada penanda mendatang':'Kalender Hijriah tidak didukung perangkat';
 const next=items.find(e=>e.date>=t);$('eventNextPersonal').textContent=error?'Penyimpanan kegiatan tidak dapat dibaca.':next?'Kegiatan pribadi: '+next.title+' · '+short.format(parse(next.date))+(next.time?' · '+next.time:''):'Belum ada kegiatan pribadi mendatang';
}
function render(picked,currentMonth,selectDate){
 const d=day(picked),m=day(currentMonth);if(d!==selected){selected=d;resetEditor();message('')}if(m.slice(0,7)!==month.slice(0,7))showAll=false;month=m;
 const special=holidays(picked),personal=onDate(items,d),dayList=$('eventDayList');dayList.replaceChildren();
 for(const h of special){const n=el('div',undefined,'eventSpecial');n.append(el('strong',h.title),el('p',h.hijri+' · perkiraan'),el('p',h.note,'sub'));dayList.append(n)}
 for(const e of personal){const row=el('div',undefined,'eventItem'),content=el('div');content.append(el('strong',e.title),el('p',(e.time?e.time+' · ':'Sepanjang hari · ')+e.category,'sub'));if(e.note)content.append(el('p',e.note,'eventNoteText'));
  const editBtn=btn('Ubah',()=>edit(e));editBtn.setAttribute('aria-label','Ubah '+e.title);
  const del=btn('Hapus',()=>{if(!confirm('Hapus kegiatan ini?'))return;const result=remove(localStorage,e.id);if(!result){message('Kegiatan tidak dapat dihapus.');return}items=result;resetEditor();window.MuslimCalendar?.refresh();message('Kegiatan dihapus.');dashboard()});del.setAttribute('aria-label','Hapus '+e.title);
  row.append(content,editBtn,del);dayList.append(row)
 }
 if(!special.length&&!personal.length)dayList.append(el('p','Belum ada penanda atau kegiatan pada tanggal ini.','sub'));
 $('eventSave').disabled=error||(!editing&&items.length>=LIMIT);$('eventExport').disabled=error||!items.length;
 $('eventStorage').hidden=!error;
 const events=[...monthHolidays(currentMonth).map(h=>({date:h.date,title:h.title,kind:'Perkiraan Hijriah'})),...inMonth(items,m).map(e=>({date:e.date,title:e.title,kind:e.time?'Pribadi · '+e.time:'Pribadi'}))].sort((a,b)=>a.date.localeCompare(b.date));
 $('eventMonthCount').textContent=events.length+' penanda/kegiatan';
 const monthList=$('eventMonthList');monthList.replaceChildren();
 if(!events.length)monthList.append(el('p','Tidak ada kegiatan pada bulan ini.','sub'));
 for(const v of events.slice(0,showAll?undefined:20)){const b=btn('',()=>selectDate(v.date));b.className='eventJump';b.append(el('span',short.format(parse(v.date))),el('strong',v.title),el('small',v.kind));monthList.append(b)}
 $('eventMonthMore').hidden=events.length<=20;$('eventMonthMore').textContent=showAll?'Tampilkan lebih sedikit':'Tampilkan semua';
 $('eventMonthMore').onclick=()=>{showAll=!showAll;render(picked,currentMonth,selectDate)};
 dashboard()
}
$('eventOpen').onclick=()=>open(day(new Date()));
$('eventCancel').onclick=resetEditor;
$('eventForm').onsubmit=e=>{
 e.preventDefault();const title=$('eventName').value.trim(),date=$('eventDate').value,time=$('eventTime').value;
 if(!title||title.length>70||!validDate(date)||time&&!validTime(time)){message('Isi nama, tanggal dan waktu dengan benar.');return}
 const id=editing||'e-'+(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10));
 const result=save(localStorage,{id,date,title,time,category:$('eventCategory').value,note:$('eventNote').value});
 if(!result){message('Kegiatan tidak tersimpan. Periksa penyimpanan atau batas 100 kegiatan.');return}
 items=result;resetEditor();window.MuslimCalendar?.select(date);message('Kegiatan disimpan.');dashboard()
};
$('eventExport').onclick=()=>{read();if(error||!items.length)return;const blob=new Blob([ics(items)],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='muslim-kegiatan-pribadi.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);message('File kalender dibuat. Impor secara manual ke aplikasi kalender pilihan Anda.')};
function refresh(){read();if($('calendar').open)window.MuslimCalendar?.refresh();dashboard()}
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)refresh()});
window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='hidden')refresh()});
setInterval(()=>{if(document.visibilityState!=='hidden')dashboard()},60000);
window.MuslimEvents=Object.freeze({prepare:read,labels:d=>({holidays:holidays(d),personal:onDate(items,day(d))}),render});
read();resetEditor();dashboard()
})();
