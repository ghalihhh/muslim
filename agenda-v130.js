/* Local-only daily planner. No notification permission, push service, or timers in the service worker. */
(()=>{
'use strict';
const KEY='muslim-agenda-v1',LIMIT=12,DAYS=31;
const presets=[['quran','Baca Al-Qur’an'],['dzikir-pagi','Dzikir pagi'],['dzikir-petang','Dzikir petang'],['doa','Doa harian']];
const pad=n=>String(n).padStart(2,'0');
const day=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const clock=d=>pad(d.getHours())+':'+pad(d.getMinutes());
function offset(d,n){const c=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);c.setDate(c.getDate()+n);return c}
function validDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T12:00:00');return !isNaN(+d)&&day(d)===s}
const validTime=s=>typeof s==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s);
const defaults=()=>({tasks:presets.map(([id,title])=>({id,title,time:'',remind:false})),days:{}});
function normalize(input,now){
 if(!input||!Array.isArray(input.tasks))return defaults();
 const tasks=[],seen=new Set();
 for(const t of input.tasks){
  if(tasks.length>=LIMIT)break;
  if(!t||typeof t.id!=='string'||!/^[a-z0-9-]{1,64}$/.test(t.id)||seen.has(t.id)||typeof t.title!=='string'||!t.title.trim())continue;
  seen.add(t.id);tasks.push({id:t.id,title:t.title.trim().slice(0,60),time:validTime(t.time)?t.time:'',remind:validTime(t.time)&&t.remind===true});
 }
 const days={},earliest=day(offset(now,1-DAYS)),latest=day(now);
 for(const [d,r] of Object.entries(input.days||{})){
  if(!validDate(d)||d<earliest||d>latest||!r||typeof r!=='object')continue;
  days[d]={done:Array.isArray(r.done)?[...new Set(r.done.filter(id=>seen.has(id)))]:[],dismissed:Array.isArray(r.dismissed)?[...new Set(r.dismissed.filter(id=>seen.has(id)))]:[]};
 }
 return {tasks,days};
}
function read(storage,now){try{const raw=storage.getItem(KEY);return {state:normalize(raw?JSON.parse(raw):null,now),error:false}}catch{return {state:defaults(),error:true}}}
function record(state,date){return Object.hasOwn(state.days,date)?state.days[date]:{done:[],dismissed:[]}}
function counts(state,date){const r=record(state,date);return {done:state.tasks.filter(t=>r.done.includes(t.id)).length,total:state.tasks.length}}
function due(state,now){const r=record(state,day(now));return state.tasks.filter(t=>t.remind&&t.time<=clock(now)&&!r.done.includes(t.id)&&!r.dismissed.includes(t.id)).sort((a,b)=>a.time.localeCompare(b.time))}
function mutate(storage,now,fn){
 const {state,error}=read(storage,now);if(error)return null;
 fn(state);const clean=normalize(state,now);
 try{storage.setItem(KEY,JSON.stringify(clean));return clean}catch{return null}
}
function toggle(state,date,id){const r=record(state,date);state.days[date]={...r,done:r.done.includes(id)?r.done.filter(x=>x!==id):[...r.done,id]}}
function dismiss(state,date,ids){const r=record(state,date);state.days[date]={...r,dismissed:[...new Set([...r.dismissed,...ids])]}}
function deleteTask(state,id){state.tasks=state.tasks.filter(t=>t.id!==id)}
function upsert(state,task){const i=state.tasks.findIndex(t=>t.id===task.id);if(i>=0)state.tasks[i]=task;else if(state.tasks.length<LIMIT)state.tasks.push(task)}
const api=Object.freeze({KEY,LIMIT,DAYS,day,clock,offset,validDate,validTime,defaults,normalize,read,record,counts,due,mutate,toggle,dismiss,deleteTask,upsert});
if(typeof module!=='undefined'&&module.exports){module.exports=api;return}
const $=id=>document.getElementById(id);
const dlg=$('agenda'),form=$('agendaForm');
const dateLabel=new Intl.DateTimeFormat('id-ID',{dateStyle:'full'});
let chosen=day(new Date()),editing=null,lastDay=chosen,shown='',state=defaults(),broken=false;
function today(){return day(new Date())}
function earliest(){return day(offset(new Date(),1-DAYS))}
function readState(){const r=read(localStorage,new Date());state=r.state;broken=r.error}
function msg(s){$('agendaMsg').textContent=s}
function change(fn){
 const next=mutate(localStorage,new Date(),fn);
 if(!next){msg('Perubahan tidak tersimpan. Periksa penyimpanan browser.');return false}
 state=next;render();dashboard();return true
}
function node(tag,txt,cls){const el=document.createElement(tag);if(txt!==undefined)el.textContent=txt;if(cls)el.className=cls;return el}
function button(label,action){const b=node('button',label);b.type='button';b.onclick=action;return b}
function resetEditor(){editing=null;form.reset();$('agendaSave').textContent='Tambah aktivitas';$('agendaCancel').hidden=true;$('agendaEditor').open=false;$('agendaSave').disabled=broken||state.tasks.length>=LIMIT}
function edit(t){editing=t.id;$('agendaTitle').value=t.title;$('agendaTime').value=t.time;$('agendaRemind').checked=t.remind;$('agendaSave').textContent='Simpan perubahan';$('agendaCancel').hidden=false;$('agendaEditor').open=true;$('agendaSave').disabled=broken;$('agendaTitle').focus()}
function render(){
 if(chosen<earliest()||chosen>today())chosen=today();
 const d=new Date(chosen+'T12:00:00'),r=record(state,chosen),c=counts(state,chosen);
 $('agendaDate').value=chosen;$('agendaDate').min=earliest();$('agendaDate').max=today();
 $('agendaDateLabel').textContent=dateLabel.format(d);
 $('agendaPrev').disabled=chosen===earliest();$('agendaNext').disabled=chosen===today();
 $('agendaProgress').max=Math.max(1,c.total);$('agendaProgress').value=c.done;
 $('agendaCount').textContent=c.total?c.done+' dari '+c.total+' aktivitas ditandai':'Belum ada aktivitas';
 const list=$('agendaList');list.replaceChildren();
 if(!state.tasks.length)list.append(node('p','Tambahkan aktivitas sesuai kebutuhan Anda.','sub'));
 for(const t of state.tasks){
  const row=node('div',undefined,'agendaTask'),label=node('label',undefined,'agendaCheck'),input=node('input');input.type='checkbox';input.checked=r.done.includes(t.id);
  input.dataset.agendaId=t.id;input.onchange=()=>{if(!change(s=>toggle(s,chosen,t.id)))input.checked=!input.checked;else list.querySelector('[data-agenda-id=+t.id+]')?.focus()};
  const text=node('span'),strong=node('strong',t.title);text.append(strong);
  if(t.time)text.append(node('small',t.time+(t.remind?' · pengingat aktif':'')));
  label.append(input,text);const editBtn=button('Ubah',()=>edit(t));editBtn.setAttribute('aria-label','Ubah '+t.title);
  const delBtn=button('Hapus',()=>{if(!confirm('Hapus aktivitas ini dan catatan terkait dari agenda?'))return;if(change(s=>deleteTask(s,t.id))){if(editing===t.id)resetEditor();msg('Aktivitas dihapus.')}});
  delBtn.setAttribute('aria-label','Hapus '+t.title);row.append(label,editBtn,delBtn);list.append(row);
 }
 $('agendaSave').disabled=broken||(!editing&&state.tasks.length>=LIMIT);
}
function dashboard(){
 const c=counts(state,today());$('agendaHomeText').textContent=c.total?c.done+' / '+c.total+' aktivitas ditandai':'Buat agenda pribadi';$('agendaHomeProgress').max=Math.max(1,c.total);$('agendaHomeProgress').value=c.done;
 const pending=due(state,new Date()),ids=JSON.stringify(pending.map(t=>[t.id,t.title,t.time])),banner=$('agendaReminder');
 if(ids!==shown){$('agendaReminderText').textContent=pending.length?'Pengingat hari ini: '+pending.map(t=>t.title+' ('+t.time+')').join(', '):'';shown=ids}
 banner.hidden=!pending.length;
 $('agendaStorage').hidden=!broken;
}
function open(date=today()){readState();chosen=validDate(date)&&date>=earliest()&&date<=today()?date:today();resetEditor();msg(broken?'Penyimpanan tidak dapat dibaca. Perubahan dinonaktifkan.':'');render();if(!dlg.open)dlg.showModal();dashboard()}
$('openAgenda').onclick=()=>open();$('agendaReminderOpen').onclick=()=>open();
$('agendaReminderDismiss').onclick=()=>{const ids=due(state,new Date()).map(t=>t.id);if(!change(s=>dismiss(s,today(),ids)))$('agendaReminderText').textContent='Pengingat tidak dapat disembunyikan: penyimpanan bermasalah.'};
$('agendaClose').onclick=()=>dlg.close();
$('agendaToday').onclick=()=>{chosen=today();render()};
$('agendaDate').onchange=e=>{const v=e.target.value;if(validDate(v)&&v>=earliest()&&v<=today())chosen=v;render()};
function move(n){const d=day(offset(new Date(chosen+'T12:00:00'),n));if(d>=earliest()&&d<=today()){chosen=d;render()}}
$('agendaPrev').onclick=()=>move(-1);$('agendaNext').onclick=()=>move(1);
$('agendaCancel').onclick=resetEditor;
form.onsubmit=e=>{
 e.preventDefault();const title=$('agendaTitle').value.trim(),time=$('agendaTime').value,remind=$('agendaRemind').checked;
 if(!title||title.length>60||time&&!validTime(time)||remind&&!validTime(time)){msg('Isi nama aktivitas dan waktu yang valid jika pengingat diaktifkan.');return}
 if(!editing&&state.tasks.length>=LIMIT){msg('Maksimal 12 aktivitas.');return}
 const id=editing||'p-'+(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10));
 if(change(s=>upsert(s,{id,title,time,remind}))){resetEditor();render();msg('Aktivitas disimpan.')}
};
function refresh(){if(document.visibilityState==='hidden')return;readState();const t=today();if(t!==lastDay){if(chosen===lastDay)chosen=t;lastDay=t;if(dlg.open)render()}dashboard()}
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){readState();if(dlg.open)render();dashboard()}});
document.addEventListener('visibilitychange',refresh);window.addEventListener('focus',refresh);
setInterval(refresh,15000);
window.MuslimAgenda=Object.freeze({open});readState();dashboard();
})();
