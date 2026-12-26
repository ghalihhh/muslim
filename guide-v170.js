/* Learning guide: original explanations, classical prayer text; references shown on cards. */
(function(global){
'use strict';
const rec={
 takbir:['اللَّهُ أَكْبَرُ','Allāhu akbar.','Allah Mahabesar.'],
 iftitah:['اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ','Allāhumma bā‘id bainī wa baina khaṭāyāya kamā bā‘adta bainal-masyriqi wal-magrib. Allāhumma naqqinī min khaṭāyāya kamā yunaqqaṡ-ṡaubul-abyaḍu minad-danas. Allāhummagsilnī min khaṭāyāya biṡ-ṡalji wal-mā’i wal-barad.','Ya Allah, jauhkan aku dari kesalahanku sebagaimana Engkau menjauhkan timur dan barat. Bersihkan aku dari kesalahanku seperti pakaian putih dibersihkan dari kotoran. Basuhlah kesalahanku dengan salju, air, dan butiran es.'],
 taawuz:['أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ','A‘ūżu billāhi minasy-syaiṭānir-rajīm.','Aku berlindung kepada Allah dari setan yang terkutuk.'],
 amin:['آمِينَ','Āmīn.','Kabulkanlah.'],
 ruku:['سُبْحَانَ رَبِّيَ الْعَظِيمِ','Subḥāna rabbiyal-‘aẓīm.','Mahasuci Tuhanku Yang Maha Agung.'],
 itidal:['سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ','Sami‘allāhu liman ḥamidah.','Allah mendengar orang yang memuji-Nya.'],
 tahmid:['رَبَّنَا وَلَكَ الْحَمْدُ','Rabbanā wa lakal-ḥamd.','Wahai Tuhan kami, bagi-Mu segala puji.'],
 sujud:['سُبْحَانَ رَبِّيَ الْأَعْلَى','Subḥāna rabbiyal-a‘lā.','Mahasuci Tuhanku Yang Mahatinggi.'],
 duduk:['رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي','Rabbigfir lī, rabbigfir lī.','Tuhanku, ampunilah aku; Tuhanku, ampunilah aku.'],
 tasyahud:['التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ','At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt. As-salāmu ‘alaika ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh. As-salāmu ‘alainā wa ‘alā ‘ibādillāhiṣ-ṣāliḥīn. Asyhadu al lā ilāha illallāh, wa asyhadu anna Muḥammadan ‘abduhū wa rasūluh.','Segala penghormatan, ibadah dan kebaikan bagi Allah. Semoga keselamatan, rahmat dan berkah Allah bagi Nabi. Semoga keselamatan bagi kita dan hamba Allah yang saleh. Aku bersaksi tiada Tuhan yang berhak disembah selain Allah dan Muhammad adalah hamba dan utusan-Nya.'],
 salawat:['اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ','Allāhumma ṣalli ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā ṣallaita ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm, innaka ḥamīdum majīd. Allāhumma bārik ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā bārakta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm, innaka ḥamīdum majīd.','Ya Allah, limpahkan salawat kepada Muhammad dan keluarganya sebagaimana kepada Ibrahim dan keluarganya. Engkau Maha Terpuji, Maha Mulia. Berkahilah Muhammad dan keluarganya sebagaimana Engkau memberkahi Ibrahim dan keluarganya. Engkau Maha Terpuji, Maha Mulia.'],
 salam:['السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ','As-salāmu ‘alaikum wa raḥmatullāh.','Semoga keselamatan dan rahmat Allah atas kalian.']
};
const verses={"1":[["بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ","Bismillāhir-raḥmānir-raḥīm.","Dengan nama Allah Yang Maha Pengasih, Maha Penyayang"],["ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ","Al-ḥamdu lillāhi rabbil-‘ālamīn.","Segala puji bagi Allah, Tuhan seluruh alam"],["ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ","Ar-raḥmānir-raḥīm.","Yang Maha Pengasih, Maha Penyayang"],["مَٰلِكِ يَوۡمِ ٱلدِّينِ","Māliki yaumid-dīn.","Pemilik hari pembalasan"],["إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ","Iyyāka na‘budu wa iyyāka nasta‘īn.","Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan"],["ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ","Ihdinaṣ-ṣirāṭal-mustaqīm.","Tunjukilah kami jalan yang lurus"],["صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ","Ṣirāṭal-lażīna an‘amta ‘alaihim gairil-magḍūbi ‘alaihim walaḍ-ḍāllīn.","(yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat"]],"112":[["قُلۡ هُوَ ٱللَّهُ أَحَدٌ","Qul huwallāhu aḥad.","Katakanlah (Muhammad), \"Dialah Allah, Yang Maha Esa"],["ٱللَّهُ ٱلصَّمَدُ","Allāhuṣ-ṣamad.","Allah tempat meminta segala sesuatu"],["لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ","Lam yalid walam yūlad.","(Allah) tidak beranak dan tidak pula diperanakkan"],["وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ","Walam yakul lahū kufuwan aḥad.","Dan tidak ada sesuatu yang setara dengan Dia"]]};
const prayers=[['Subuh',2],['Zuhur',4],['Asar',4],['Magrib',3],['Isya',4]];
const had=(id)=>'https://sunnah.com/'+id;
const step=(title,desc,reads=[],ref='bukhari:757')=>({title,desc,reads,ref:had(ref)});
function plan(n){
 if(![2,3,4].includes(n))return [];
 const out=[{r:0,...step('Persiapan dan niat','Pastikan waktu salat telah masuk; bersuci, pakaian dan tempat suci, aurat tertutup, menghadap kiblat. Niatkan salat fardu dalam hati karena Allah. Berdiri bila mampu; jika tidak, belajar keringanan salat sesuai kondisi.',[],'bukhari:1')}];
 for(let r=1;r<=n;r++){
  const add=(t,d,a,ref)=>out.push({r,...step(t,d,a,ref)});
  if(r===1){add('Takbiratul ihram','Angkat tangan dan ucapkan takbir pembuka, kemudian berdiri dengan tenang.',[rec.takbir]);add('Doa iftitah (sunah)','Salah satu bacaan pembuka yang diriwayatkan. Ada bacaan iftitah lain yang sahih.',[rec.iftitah],'bukhari:744')}
  else add('Berdiri kembali','Bangkit ke rakaat berikutnya sambil bertakbir.',[rec.takbir]);
  add('Al-Fatihah','Baca Al-Fatihah dengan tartil pada setiap rakaat. Ta‘awuz dan amin adalah bacaan pelengkap; tata cara makmum mengikuti tuntunan mazhab dan imam.',[...(r===1?[rec.taawuz]:[]),...verses[1],rec.amin],'bukhari:756');
  if(r<=2)add('Surah pendek (sunah)','Setelah Al-Fatihah pada dua rakaat pertama, baca surah atau ayat lain. Berikut contoh Al-Ikhlas.',[verses[1][0],...verses[112]],'bukhari:759');
  add('Rukuk','Ucapkan takbir, membungkuk dengan tangan pada lutut; tenang sejenak. Baca tasbih dengan tenang, dapat diulang.',[rec.takbir,rec.ruku],'abudawud:874');
  add('Iktidal','Bangkit dari rukuk sampai berdiri tegak dan tenang. Bacaan imam/makmum dapat berbeda.',[rec.itidal,rec.tahmid],'bukhari:795');
  add('Sujud pertama','Turun sambil bertakbir, sujud dengan dahi dan hidung, kedua telapak tangan, kedua lutut, dan ujung kedua kaki. Tenang sejenak.',[rec.takbir,rec.sujud],'bukhari:812');
  add('Duduk antara dua sujud','Bangkit sambil bertakbir, duduk tenang, lalu berdoa. Berikut bacaan ringkas yang diriwayatkan.',[rec.takbir,rec.duduk],'abudawud:874');
  add('Sujud kedua','Kembali sujud sambil bertakbir dan tenang sejenak.',[rec.takbir,rec.sujud],'abudawud:874');
  if(r===2&&r<n)add('Tasyahud awal','Duduk setelah sujud kedua rakaat kedua, baca tasyahud. Rincian duduk dan tambahan salawat berbeda menurut mazhab. Kemudian berdiri untuk rakaat ketiga.',[rec.takbir,rec.tasyahud],'bukhari:831');
  if(r===n){add('Tasyahud akhir dan salawat','Duduk setelah sujud kedua rakaat terakhir. Bacaan berikut adalah salah satu riwayat tasyahud dan salawat yang digunakan.',[rec.takbir,rec.tasyahud,rec.salawat],'bukhari:3370');add('Salam','Akhiri salat dengan salam; lazimnya menoleh ke kanan lalu ke kiri.',[rec.salam],'muslim:582')}
 }
 return out;
}
const api={rec,verses,prayers,plan};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(!global?.document)return;
const doc=global.document,$=id=>doc.getElementById(id);
let selected=0,idx=0,steps=plan(2),all=false;
function el(tag,text,cls){const x=doc.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x}
function render(){
 const list=$('guideList');list.replaceChildren();
 $('guidePosition').textContent=all?steps.length+' langkah':(idx+1)+' / '+steps.length+' · '+(steps[idx].r?'Rakaat '+steps[idx].r:'Persiapan');
 $('guideProgress').max=steps.length;$('guideProgress').value=all?steps.length:idx+1;
 $('guidePrev').disabled=all||idx===0;$('guideNext').disabled=all||idx===steps.length-1;
 $('guideAll').setAttribute('aria-pressed',all);$('guideAll').textContent=all?'Mode langkah':'Lihat semua';
 $('guideNote').textContent=prayers[selected][0]+' · '+prayers[selected][1]+' rakaat. '+(selected===0?'Qunut Subuh dipraktikkan pada sebagian mazhab; pelajari bersama guru. ':'')+'Panduan ini salah satu rangkaian umum, bukan satu-satunya tata cara yang sah.';
 (all?steps:[steps[idx]]).forEach(s=>{
  const card=el('section',undefined,'guideCard');card.append(el('h3',(s.r?'Rakaat '+s.r+' · ':'')+s.title),el('p',s.desc));
  for(const [arab,latin,meaning] of s.reads){const a=el('p',arab,'guideArabic');a.lang='ar';a.dir='rtl';card.append(a,el('p',latin,'guideLatin'),el('p',meaning,'guideMeaning'))}
  const ref=el('a','Rujukan hadis');ref.href=s.ref;ref.target='_blank';ref.rel='noopener noreferrer';card.append(ref);list.append(card);
 });
 $('guide').scrollTop=0;
}
$('openGuide').onclick=()=>{idx=0;all=false;render();$('guide').showModal()};
$('guideClose').onclick=()=>$('guide').close();
$('guideSelect').onchange=e=>{selected=+e.target.value;steps=plan(prayers[selected][1]);idx=0;render()};
$('guidePrev').onclick=()=>{idx=Math.max(0,idx-1);render()};
$('guideNext').onclick=()=>{idx=Math.min(steps.length-1,idx+1);render()};
$('guideAll').onclick=()=>{all=!all;render()};
$('guideLatin').onclick=()=>{const on=$('guideLatin').getAttribute('aria-pressed')!=='true';$('guideLatin').setAttribute('aria-pressed',on);$('guideLatin').textContent=on?'Latin aktif':'Latin tersembunyi';$('guide').classList.toggle('guideNoLatin',!on)};
$('guideMeaning').onclick=()=>{const on=$('guideMeaning').getAttribute('aria-pressed')!=='true';$('guideMeaning').setAttribute('aria-pressed',on);$('guideMeaning').textContent=on?'Arti aktif':'Arti tersembunyi';$('guide').classList.toggle('guideNoMeaning',!on)};
})(typeof window==='undefined'?null:window);
