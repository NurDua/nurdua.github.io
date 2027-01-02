const IK={ok:'<path d="M5 12.800l4.600 4.700L19.500 7"/>',gz:'<path d="M12 7.500V12l3 2M12 3.800a8.200 8.200 0 1 0 0 16.400 8.200 8.200 0 0 0 0-16.400Z"/>',mk:'<path d="M4.500 5.500h15a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500H11l-4.500 3.500v-3.500h-2A1.500 1.500 0 0 1 3 16V7a1.500 1.500 0 0 1 1.500-1.500ZM8 9.500h8M8 13.300h5"/>',ms:'<path d="M12 21.5s7.6-6.3 7.6-12A7.6 7.6 0 0 0 4.4 9.500c0 5.700 7.600 12 7.600 12Z"/><path d="M8.600 13V10.700c0-2 2.600-2.400 3.400-4.400.8 2 3.400 2.400 3.400 4.400V13Zm3.400-6.700V5"/>',zn:'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15ZM10 21h4"/>',zs:'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15ZM10 21h4M4 4l16 17"/>',ev:'<path d="M4 11.5 12 5l8 6.5M6.5 10v9.5h11V10M10 19.5v-5h4v5"/>',me:'<path d="M12 3.2v2.3M5.5 12.5c0-3.4 6.5-4 6.5-7 0 3 6.5 3.6 6.5 7M4 12.5h16V20H4Zm5.7 7.5v-2.6a2.3 2.3 0 0 1 4.6 0V20"/>',yo:'<path d="M20 4 4 11l7 2 2 7Z"/>',ax:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',ay:'<path d="M4 7h9m5 0h2M4 17h3m5 0h8"/><circle cx="15.5" cy="7" r="2.3"/><circle cx="9.5" cy="17" r="2.3"/>',ge:'<path d="M15 5 8 12l7 7"/>',ir:'<path d="m9 5 7 7-7 7"/>',ur:'<path d="M12 20S4 15 4 9.3C4 6.5 6 4.8 8.2 4.8c1.7 0 3 .9 3.8 2.3.8-1.4 2.1-2.3 3.8-2.3C18 4.8 20 6.5 20 9.3 20 15 12 20 12 20Z"/>',ye:'<path d="M5 12a7 7 0 1 0 2-5L5 9m0-5v5h5"/>',is:'<path d="M7 4h10v16l-5-4-5 4Z"/>',ba:'<path d="M7 7h10v10H7Z"/>',ki:'<path d="M12 7c-2-2-5-2.5-8-2v13c3-.5 6 0 8 2 2-2 5-2.5 8-2V5c-3-.5-6 0-8 2Zm0 0v13"/>',sa:'<path d="M5 6h14M5 12h14M5 18h9"/>',se:'<path d="M4 10v4h3l4 3.5v-11L7 10Zm11-1a4 4 0 0 1 0 6m2.5-8.5a8 8 0 0 1 0 11"/>',oy:'<path d="M8 5.5v13l11-6.5Z"/>',pa:'<path d="M8.5 6v12m7-12v12"/>',te:'<path d="M5 9V5h4m6 0h4v4m0 6v4h-4m-6 0H5v-4"/>',no:'<path d="M5 19l1-4L16 5l3 3L9 18Z"/>',kl:'<path d="M3.5 7h17v10h-17Zm4 7h9M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01"/>'};
const ik=(k,f,z)=>`<svg viewBox="0 0 24 24"${z?` width="${z}" height="${z}"`:''} aria-hidden="true"${f?' style="fill:currentColor"':''}>${IK[k]}</svg>`;
// ana səhifədə başlıqlı bölmələr (dualar.json-dakı bölmə adları və ayrıca kartlar)
const QRP=[['bn',['nsonra','sab','tehecud','vitr','tesbih','tovbe']],['bs',['iksir','kubra','salavat']],['bd',['gun','sefer','rizq','shifa','ruqye','peygember','dualar']],['bo',['elifba','esma']]];
const $=(s,r=document)=>r.querySelector(s),A=$('#app'),ALT=$('#alt'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// ---- yaddaş (hamısı yalnız bu telefonda qalır)
let st={l:'',t:'avto',z:1,o:1,m:1,f:[],c:{},g:'',h:{},y:{},kb:{},x:{},e:{d:{},b:0,h:''},b:{on:0,tk:0,d:0,x:1,v:{sub:1,zohr:1,asr:1,ax:1,isa:1},s:{sub:'ezan_sub',zohr:'ezan_qatami',asr:'ezan_qatami',ax:'ezan_qatami',isa:'ezan_qatami'},e:{}},q:{p:1,s:1,a:1,i:[],m:0,t:'qs',lz:1,tc:0,sa:1,rc:'Serif',rb:'Alafasy_64kbps',sp:1,tk:1,vm:1,nt:{}},n:{usul:'',asr:0,yuk:'bucaq',d:{},oz:{f:18,i:17,m:0}}};
try{const e=JSON.parse(localStorage.getItem('nurdua2')||'{}');Object.assign(st,e,{q:{...st.q,...e.q},n:{...st.n,...e.n},e:{...st.e,...e.e},b:{...st.b,...e.b,v:{...st.b.v,...e.b?.v},s:{...st.b.s,...e.b?.s},e:{...e.b?.e}}})}catch{}
if(st.t==='gunduz')st.t='nur';
const ur=['az','tr','en','ru'].find(x=>new RegExp('[?&]'+x+'\\b').test(location.search));if(ur)st.l=ur;
let CTZ='';try{CTZ=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}
if(!T[st.l]){const n=(navigator.language||'').slice(0,2);st.l=T[n]&&n!=='en'?n:/Baku/.test(CTZ)?'az':/Istanbul/.test(CTZ)?'tr':'en'}
// yer seçilməyibsə, telefonun saat qurşağına görə başla (istifadəçi dəyişə bilər)
if(st.n.lat==null){const y={'Asia/Baku':[40.41,49.87,{ru:'Баку',en:'Baku',tr:'Bakü'}[st.l]||'Bakı','AZ'],'Europe/Istanbul':[41.01,28.96,'İstanbul','TR']}[CTZ];if(y)Object.assign(st.n,{lat:y[0],lon:y[1],ad:y[2],o:y[3],tz:CTZ})}
const gunac=d=>d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();
if(st.g!==gunac(new Date)){st.g=gunac(new Date);st.c={}} // sayğaclar hər gün sıfırdan
const save=()=>{try{localStorage.setItem('nurdua2',JSON.stringify(st))}catch{}Bil.yoxla()};
let D,S,KX,KP,E,QM,YR,Q={},t,li=()=>({az:0,tr:1,en:2,ru:3}[st.l]);
const al=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()});
// ---- namaz vaxtları
const tz=()=>st.n.tz||CTZ||'UTC';
const usul=()=>st.n.usul||USUL_OLKE[st.n.o]||'mwl';
function hisse(d,z=tz()){const o={};for(const p of new Intl.DateTimeFormat('en-US',{timeZone:z,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(d))o[p.type]=+p.value;return o}
const saat=ms=>{if(!isFinite(ms))return'–';const h=hisse(new Date(ms));return String(h.hour).padStart(2,'0')+':'+String(h.minute).padStart(2,'0')};
function vaxt(ofs=0){const h=hisse(new Date),d=new Date(Date.UTC(h.year,h.month-1,h.day+ofs)),u=usul(),a=st.n.asr||(USUL[u].a||1);return NV(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),{lat:st.n.lat,lon:st.n.lon,usul:u,oz:st.n.oz,asr:a===3?1:a,yuksek:st.n.yuk,d:st.n.d})}
const AY=['yanvar fevral mart aprel may iyun iyul avqust sentyabr oktyabr noyabr dekabr','Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık','January February March April May June July August September October November December','января февраля марта апреля мая июня июля августа сентября октября ноября декабря'].map(x=>x.split(' '));
const GUN=['bazar,bazar ertəsi,çərşənbə axşamı,çərşənbə,cümə axşamı,cümə,şənbə','Pazar,Pazartesi,Salı,Çarşamba,Perşembe,Cuma,Cumartesi','Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday','воскресенье,понедельник,вторник,среда,четверг,пятница,суббота'].map(x=>x.split(','));
const HAY=['Məhərrəm,Səfər,Rəbiüləvvəl,Rəbiülaxır,Cəmadiyələvvəl,Cəmadiyəlaxır,Rəcəb,Şaban,Ramazan,Şəvval,Zilqədə,Zilhiccə','Muharrem,Safer,Rebiülevvel,Rebiülâhir,Cemâziyelevvel,Cemâziyelâhir,Recep,Şaban,Ramazan,Şevval,Zilkade,Zilhicce','Muharram,Safar,Rabi al-Awwal,Rabi al-Thani,Jumada al-Ula,Jumada al-Akhirah,Rajab,Shaban,Ramadan,Shawwal,Dhul-Qadah,Dhul-Hijjah','мухаррам,сафар,раби аль-авваль,раби ас-сани,джумада аль-уля,джумада ас-сания,раджаб,шаабан,рамадан,шавваль,зуль-каада,зуль-хиджа'].map(x=>x.split(','));
function hicri(d){d=new Date(+d+(st.n.d.h||0)*864e5);try{const o={};for(const p of new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura-nu-latn',{timeZone:'UTC',day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d))o[p.type]=parseInt(p.value);return HAY[li()][o.month-1]?`${o.day} ${HAY[li()][o.month-1]} ${o.year}`:''}catch{return''}}
const KQ={az:['Səhər','Günorta','Axşamüstü'],tr:['Sabah','Öğle','Akşamüstü'],en:['Morning','Midday','Evening'],ru:['Утро','Полдень','Вечер']};
const VS=['sub','gun','zohr','asr','ax','isa'];
function novbeti(){const n=Date.now(),b=vaxt();for(const k of VS)if(b[k]>n)return{k,v:b[k],b};const s=vaxt(1);return{k:'sub',v:s.sub,b}}
const qalan=ms=>{const m=Math.max(0,Math.ceil((ms-Date.now())/6e4)),h=Math.floor(m/60),x={az:['saat','dəq'],tr:['sa','dk'],en:['h','min'],ru:['ч','мин']}[st.l];return(h?h+' '+x[0]+' ':'')+(m%60)+' '+x[1]};
const kerah=b=>[[t.ker1,b.gun,b.isr],[t.ker2,b.ist,b.zohr],[t.ker3,b.isf,b.bat]];
const indiKer=b=>{const n=Date.now();return kerah(b).find(x=>n>=x[1]&&n<x[2])};
// ---- tema
const TR={nur:'#f3f5f0',iksir:'#35080f',yarpaq:'#f2eadb',gece:'#16203a'};
function gecedir(){if(st.n.lat!=null){const b=vaxt(),n=Date.now();return n<b.gun||n>b.bat}const h=new Date().getHours();return h<7||h>=19}
function tema(){const g=TR[st.t]?st.t:gecedir()?'gece':'nur';document.documentElement.dataset.t=g;const y=yol();const tf=document.body.classList.contains('tam')&&y[0]==='quran';if(Ses.k&&!(y[0]==='quran'&&+y[1]))Ses.dur();if(Ses.ad&&y[0]!=='esma')Ses.dur();if(y[0]!=='mescid')Mescid.dayan();if(y[0]!=='bildiris')Bil.sus();if(y[0]!=='rey')Rey.cix();if(!(y[0]==='iksir'&&y[1]))Iks.dur();document.body.className=y[0]==='quran'&&y[1]?'quran'+(tf?' tam':''):/^[sfd]$/.test(y[0])||y[0]==='kubra'&&y[2]?'oxuma':y[0]==='iksir'&&y[1]?'oxuma ikoxu':'';$('[name=theme-color]').content=TR[g];if(EV)Tetbiq.reng(window.ACILIR?'#17462f':TR[g]);Sehne.qur(g)}
const bugunSay=()=>Object.keys(st.c).filter(i=>st.c[i]>=(D?.[i]?.c?hd(i):1)).length;
// ---- mətnlər
const qisa=s=>{const w=s.split(' ');return w.length>9?w.slice(0,8).join(' ').replace(/[,.]$/,'')+' …':s};
const ad=i=>{const e=D[i];return e.t?e.t[st.l]:e.w?e.w[st.l]:qisa(e.o[st.l])};
const hd=i=>st.h[i]||D[i].c?.[0];
const dua=(i,h)=>{const e=D[i],n=st.c[i]||0,c=e.c&&hd(i);return`<li><a class="ses dua" href="${h}"><span><b>${esc(ad(i))}</b><small>${esc((e.w&&!e.t?e.r[st.l]+' · ':'')+e.m[st.l])}</small></span>${c?`<span class="say${n>=c?' tam':''}">${n?n+' / ':''}${c}</span>`:n?'<span class="say tam">✓</span>':''}</a></li>`};
// dil: seçilmiş dil solda durur, qalanları toxunanda soldan sağa açılır
const dilD=()=>{let n=0;return`<div class="dl" role="group" aria-label="${t.dil}">${Object.keys(ADLAR).map(k=>`<button data-dl="${k}" lang="${k}" aria-label="${ADLAR[k]}" style="--i:${k===st.l?0:++n}"${k===st.l?' aria-current="true" aria-expanded="false"':' tabindex="-1"'}>${k.toUpperCase()}</button>`).join('')}</div>`};
function dilAc(a){const d=$('.dl');if(!d||d.classList.contains('ac')===a)return;d.classList.toggle('ac',a);d.closest('.ust').classList.toggle('dac',a);d.querySelectorAll('button').forEach(b=>b.hasAttribute('aria-current')?b.setAttribute('aria-expanded',a):a?b.removeAttribute('tabindex'):b.tabIndex=-1)}
// köhnə yazı sönür, yenisi gəlir; fon və günəş yerində qalır
function dilDey(k){if(k===st.l)return dilAc(false);const R=document.documentElement,az=matchMedia('(prefers-reduced-motion:reduce)').matches,d=$('.dl.ac');
 const et=()=>{st.l=k;save();R.classList.add('dilk');ciz()},son=()=>R.classList.remove('dilk');if(az){et();return son()}
 if(d){d.querySelectorAll('button').forEach(b=>{const s=b.dataset.dl===k;b.toggleAttribute('aria-current',s);if(s)b.style.setProperty('--i',0)});d.classList.add('qap');d.classList.remove('ac')}
 R.classList.add('dils');setTimeout(()=>{R.classList.remove('dils');et();setTimeout(son,380)},d?290:170)}
const ust=(sag='',b=1,orta='')=>`<header class="ust"><div class="sol">${b?`<button class="dug geri" data-geri aria-label="${t.geri}">${ik('ge')}</button><button class="dug evb" data-ev aria-label="${t.anas}">${ik('ev')}</button>`:`${dilD()}`}</div>${orta}<div>${sag}</div></header>`;
const BSM='<p class="bsm" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>';
// ---- göy: günəş gün doğumundan batımına, ay batımdan doğuma qədər qövslə gedir
function goy(){let n=Date.now(),a,b,gun;if(st.n.lat!=null){const v=vaxt();if(n<v.gun){a=vaxt(-1).bat;b=v.gun}else if(n<v.bat){a=v.gun;b=v.bat;gun=1}else{a=v.bat;b=vaxt(1).gun}}else{const d=new Date,h=d.getHours()+d.getMinutes()/60;n=h;gun=h>=7&&h<19;[a,b]=gun?[7,19]:h<7?[-5,7]:[19,31]}
 const p=Math.max(.03,Math.min(.97,(n-a)/(b-a))),q=Math.PI*(1-p),x=200+165*Math.cos(q),y=206-150*Math.sin(q);
 return`<svg viewBox="0 0 400 216" aria-hidden="true"><defs><radialGradient id="n"><stop offset="0" stop-color="var(--nur)" stop-opacity=".42"/><stop offset="1" stop-color="var(--nur)" stop-opacity="0"/></radialGradient></defs><path d="M35 206A165 150 0 0 1 365 206" stroke="var(--line)"/><path d="M10 206H390" stroke="var(--line)"/><circle cx="${x}" cy="${y}" r="62" fill="url(#n)" stroke="none"/>${gun?`<circle cx="${x}" cy="${y}" r="13" fill="var(--nur)" stroke="none"/>`:`<path d="M${x+5} ${y-13}a13.5 13.5 0 1 0 8 19 11 11 0 0 1-8-19Z" fill="var(--nur)" stroke="none"/>`}</svg>`}
function indi(){if(st.n.lat!=null){const n=Date.now(),b=vaxt();return n<b.sub?n>b.sub-(b.sub-vaxt(-1).bat)/3?['tehecud','tehecud/0']:['yat','gun/0']:n<b.zohr?['sun','sab/0']:n<b.asr?['gn','nsonra/0']:n<b.isa?['ax2','sab/1']:['yat','gun/0']}
 const h=new Date().getHours();return h>=4&&h<11?['sun','sab/0']:h>=11&&h<16?['gn','nsonra/0']:h>=16&&h<21?['ax2','sab/1']:['yat','gun/0']}
// hər namazdan sonra təsbihatın sayğacları sıfırdan başlasın
function yeniNamaz(){if(st.n.lat==null)return;const n=novbeti(),x=n.k+Math.round(n.v/6e5);if(st.nv!==x){st.nv=x;for(const[,L]of S.nsonra)for(const i of L)delete st.c[i];save()}}
const say=k=>S[k].reduce((a,x)=>a+x[1].length,0);
const nov=()=>{if(st.n.lat==null)return t.yersec;const n=novbeti();return`${esc(st.n.ad)} · ${t.vy[n.k]} <b>${qalan(n.v)}</b>`};
const kart=(k,a,s,h,i)=>`<a class="ses" style="--i:${i}" href="${h}">${nx(k)}<span><b>${a}</b><small>${s}</small></span></a>`;
const surad=s=>E.s[s-1][li()+1];
const cuzu=(s,a)=>{let j=0;QM.j.forEach(([x,y],i)=>{if(x<s||x===s&&y<=a)j=i+1});return j};
const sehi=(s,a)=>{let j=0;QM.p.forEach(([x,y],i)=>{if(x<s||x===s&&y<=a)j=i+1});return j};
const yer1=k=>{const y=st.y[k];return y&&S[k][y[0]]?.[1][y[1]]?y:null};
const ireliSay=k=>{const y=yer1(k);let n=0;for(let i=0;i<y[0];i++)n+=S[k][i][1].length;return n+y[1]+1};
const V={
ana(){const[n,y]=indi(),b=st.n.lat!=null&&vaxt(),nk=b&&novbeti().k,ker=b&&indiKer(b),bs=bugunSay();Sehne.doldur(.1+bs/12);let i=0;
 return ust(`<button class="msp" data-mes aria-label="${Mescid.ad()}"><span>${ik('ms')}</span><b>${t.msq}</b></button><button class="dug" data-get="axtar" aria-label="${t.ax}">${ik('ax')}</button><button class="dug" data-get="ayar" aria-label="${t.ayar}">${ik('ay')}</button>`,0)+
 `<main><a class="goy" href="#/${b?'namaz':'yer'}">${goy()}<div class="ad"><h1>Nur Dua</h1><p class="nov" id="nov">${nov()}</p></div></a>${ynlS()||Bil.teklif()}
 ${b?`<a class="vax" style="margin:0 0 18px" href="#/namaz">${['ims','sub','gun','zohr','asr','bat','ax','isa'].map(k=>`<span class="${k===nk?'bu':''}">${t.v[k]}<b>${saat(b[k])}</b></span>`).join('')}<span class="kr"><i>${t.ker}</i>${kerah(b).map((x,i)=>`<span${ker&&ker[0]===x[0]?' class="on"':''}>${KQ[st.l][i]}<b>${saat(x[1])}–${saat(x[2])}</b></span>`).join('')}</span></a>`:''}
 ${ker?`<a class="ker" style="display:block" href="#/namaz">${t.kerindi} · ${saat(ker[2])}</a>`:''}
 <a class="ses gen dolu" href="#/quran"><span><b>${t.quran}</b><small>${st.q.ac&&E&&QM?`${t.qal}: ${surad(st.q.s)}, ${t.seh2} ${st.q.p}`:`604 ${t.qp.toLowerCase()} · 30 ${t.cuz}`}</small></span>${nx('quran')}</a>
 <a class="ses gen" href="#/s/${y}/0"><span><small style="margin:0 0 2px">${t.indi}</small><b style="font-size:18px">${t[n]}</b></span>${ik('ir',0,22)}</a>
 ${Yuk.zolaq()}${QRP.map(([b,K])=>`<h3 class="qrup kqb">${t[b]}</h3><div class="kq">${K.map(k=>k==='iksir'?kart(k,t.iks,Iks.yer(),'#/iksir',i++):k==='kubra'?kart(k,t.kub,t.kubm,'#/kubra',i++):k==='elifba'?kart(k,t.elifba,t.elifbam,'#/elifba',i++):k==='esma'?kart(k,t.esma,'99','#/esma',i++):kart(k,t[k],yer1(k)?`${ireliSay(k)} / ${say(k)}`:say(k),'#/b/'+k,i++)).join('')}</div>`).join('')}
 ${st.f.length?`<ul class="sira" style="margin-top:12px"><li><a class="ses" href="#/fav"><b>${t.fav}</b><span class="say">${st.f.length}</span></a></li></ul>`:''}
 ${Rey.var()?`<a class="ses gen ryk" href="#/rey">${ik('mk',0,26)}<span><b>${Rey.ad()}</b><small>${Rey.alt()}</small></span>${ik('ir',0,18)}</a>`:''}
 ${bs?`<p class="bg1">${t.oxundu(bs)}</p>`:''}</main>`},
b(k){if(!S[k])return V.ana();const y=yer1(k);Sehne.doldur(y?ireliSay(k)/say(k):.1);
 return ust()+`<main>${BSM}<div class="bas"><h2>${t[k]}</h2>${k==='ruqye'?`<p>${t.rq}</p>`:''}</div>
 <div class="iki">${y?`<button class="nav" data-bas="${k}">${t.basdan}</button><button class="nav ireli" data-get="s/${k}/${y[0]}/${y[1]}"><span>${t.davam}<small>${ireliSay(k)} / ${say(k)}</small></span></button>`:`<button class="nav ireli" data-get="s/${k}/0/0">${t.basla}</button>`}</div>
 ${S[k].map(([b,ids],g)=>`<h3 class="qrup">${b?b[st.l]:''}</h3><ul class="sira">${ids.map((i,n)=>dua(i,`#/s/${k}/${g}/${n}`)).join('')}</ul>`).join('')}</main>`},
fav(){return ust()+`<main><div class="bas"><h2>${t.fav}</h2></div><ul class="sira">${st.f.filter(i=>D[i]).map((i,n)=>dua(i,`#/f/${n}`)).join('')}</ul></main>`},
s(k,g,n){const b=S[k]?.[g];if(!b)return V.ana();if(k==='nsonra')yeniNamaz();st.y[k]=[+g,+n];save();return oxu(b[1],+n,`#/s/${k}/${g}/`,S[k][+g+1]?`#/s/${k}/${+g+1}/0`:'')},
f(n){return oxu(st.f.filter(i=>D[i]),+n,'#/f/')},
d(i){return D[i]?oxu([i],0,'#/d/'):V.ana()},
kubra(k,o){if(!k)return ust()+`<main>${BSM}<div class="bas"><h2>${t.kub}</h2></div><ul class="sira">${['g','k'].map(k=>{const n=st.kb[k]||0;return`<li><a class="ses" style="align-items:flex-start;padding:18px" href="#/kubra/${k}"><span><b style="font-size:20px">${k==='g'?t.kg:t.kc}</b><small style="font-size:14px">${k==='g'?t.kgm:t.kcm}</small></span>${n?`<span class="say tam">${n+1} / ${KX[k].length}</span>`:''}</a></li>`}).join('')}</ul></main>`;
 const L=KX[k];if(!L)return V.ana();const n=Math.min(st.kb[k]||0,L.length-1),b=k==='g'?t.kg:t.kc,x=L[n],l=st.l;Sehne.doldur((n+(o?1:0))/L.length);
 if(!o)return ust()+`<main>${BSM}<div class="bas" style="text-align:center"><h2>${t.kub}</h2><p>${b}${st.x[k]?' · '+t.xetm(st.x[k]):''}</p></div>
  <div class="iki">${n?`<button class="nav" data-kbas="${k}">${t.basdan}</button><button class="nav ireli" data-get="kubra/${k}/1"><span>${t.davam}<small>${n+1} / ${L.length}</small></span></button>`:`<button class="nav ireli" data-get="kubra/${k}/1">${t.basla}</button>`}</div>
  <div class="qeyd"><p>${k==='g'?t.kgq:t.kb}</p></div><h3 class="qrup">${t.hisse}</h3><div class="hisse">${L.map((_,i)=>`<button data-kn="${k}/${i}" class="${i===n?'bu':i<n?'ox':''}">${i+1}</button>`).join('')}</div></main>`;
 const p=k==='k'&&!x.son,uz=x.ar.length>230;
 return ust(`<span class="dug" style="color:var(--soft);padding:0 10px;font-variant-numeric:tabular-nums">${n+1} / ${L.length}</span>`)+`<main class="oxu"><div class="xett"><i style="width:${100*(n+1)/L.length}%"></i></div>${n===0?`<p class="kim" style="margin-top:14px">${t.gir}</p>`:''}
 <p class="ar${uz?' uz':''}" lang="ar" dir="rtl">${p?`<span class="on">${KP.ar}</span>`:''}${x.ar}</p>${st.o?`<p class="lat${uz?' uz':''}">${p?`<span class="on">${KP.o[l]}</span>`:''}${esc(x.o[l])}</p>`:''}${st.m?`<p class="men">${x.m[l]}${p?`<span class="on">${KP.m[l]}</span>`:''}</p>`:''}${x.gir?`<div class="qeyd"><p>${t.girq}</p></div>`:''}</main>
 <div class="dib"><div><button class="nav" data-k="-1" ${n?'':'disabled'} aria-label="${t.geri}">${ik('ge',0,22)}</button><button class="nav ireli" data-k="1">${n===L.length-1?t.bit:t.nov}</button></div></div>`},
axtar(){return ust()+`<main><input class="axt" type="search" id="q" placeholder="${t.axp}" aria-label="${t.ax}" autocomplete="off"><div id="nt"></div></main>`},
ayar(){const s=(b,k,o)=>`<section class="sec"><h3>${b}</h3><div class="c">${o.map(([v,x])=>`<button class="s" data-set="${k}" data-v="${v}" aria-pressed="${String(st[k])===String(v)}">${x}</button>`).join('')}</div></section>`,c=(k,x)=>`<button class="s" data-ac="${k}" aria-pressed="${!!st[k]}">${x}</button>`;
 const O={avto:'linear-gradient(120deg,#f3f5f0 50%,#16203a 50%)',nur:'radial-gradient(circle at 68% 38%,#c8922e 14%,#f3e3c4 15%,#e9eee4 42%)',iksir:'linear-gradient(#35080f 45%,#b0142f 45%)',yarpaq:'linear-gradient(135deg,#f2eadb 50%,#5d7a57 50%)',gece:'radial-gradient(circle at 66% 38%,#16203a 24%,#f3e6c4 26%,#f3e6c4 31%,#16203a 33%)'};
 return ust()+`<main><div class="bas"><h2>${t.ayar}</h2></div>${s(t.dil,'l',Object.entries(ADLAR))}
 <section class="sec"><h3>${t.tema}</h3><div class="tmk">${Object.keys(O).map(k=>`<button data-set="t" data-v="${k}" aria-pressed="${st.t===k}"><i style="--o:${O[k]}"></i>${t.tm[k]}</button>`).join('')}</div><p>${t.tmq}</p></section>
 ${s(t.yazi,'z',[[1,t.n1],[1.2,t.n2],[1.4,t.n3]])}<section class="sec"><h3>${t.goster}</h3><div class="c">${c('o',t.ox)}${c('m',t.me)}</div></section>
 <section class="sec"><h3>${t.namaz}</h3><div class="siy"><button data-get="yer"><span>${t.yer}</span><span style="color:var(--soft)">${esc(st.n.ad||'–')}</span></button><button data-get="hesab"><span>${t.hes}</span><span style="color:var(--soft);text-align:right">${USUL[usul()].n[li()]}</span></button><button data-get="bildiris"><span>${Bil.ad()}</span>${ik('ir',0,18)}</button></div></section>
 ${Rey.var()?`<section class="sec"><h3>${Rey.ad()}</h3><div class="siy"><button data-get="rey"><span>${Rey.alt()}</span>${ik('ir',0,18)}</button></div></section>`:''}</main>`},
bildiris(){return ust()+Bil.ui()},
rey(k,i){return ust()+Rey.ui(k,i&&decodeURIComponent(i))},
// ---- namaz
namaz(o){if(st.n.lat==null)return V.yer();o=+o||0;const b=vaxt(o),n=novbeti(),h=hisse(new Date),d=new Date(Date.UTC(h.year,h.month-1,h.day+o)),ker=!o&&indiKer(b),F=x=>x?hicri(d):`${d.getUTCDate()} ${AY[li()][d.getUTCMonth()]}, ${GUN[li()][d.getUTCDay()]}`;
 const R=['ims','sub','gun','zohr',...(st.n.asr===3?['asr1','asr2']:['asr']),'bat','ax','isa','yari'];
 return ust(`<button class="dug" data-get="bildiris" aria-label="${Bil.ad()}">${ik(Bil.hal()?'zn':'zs')}</button><button class="dug" data-get="hesab" aria-label="${t.hes}">${ik('ay')}</button>`)+`<main${o?' class="sakit"':''}><div class="nb"><p>${t.vy[n.k]}</p><div class="t" id="qal">${qalan(n.v)}</div><button data-get="yer" style="min-height:44px;padding:0 12px;font-weight:500;text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--line)">${esc(st.n.ad)}</button></div>
 ${ker?`<p class="ker">${t.kerindi}: ${saat(ker[1])} – ${saat(ker[2])}</p>`:''}
 <div class="gz"><button class="dug" data-gn="${o-1}" aria-label="${t.geri}">${ik('ge')}</button><span>${o?F():t.bugun+', '+F()}<small>${F(1)}</small></span><button class="dug" data-gn="${o+1}" aria-label="${t.nov}">${ik('ir')}</button></div>
 <div class="siy">${R.map(k=>`<div class="${!o&&(k===n.k||k==='asr1'&&n.k==='asr')&&b[k]>Date.now()?'bu':''}${/ims|gun|bat|yari/.test(k)?' aza':''}"><span>${t.v[k]}</span><span class="v">${saat(b[k])}</span></div>`).join('')}</div>${b.qutb?`<p class="bg1">${t.qutb}</p>`:''}
 <section class="sec kerl"><h3>${t.ker}</h3><div class="siy">${kerah(b).map(x=>`<div><span>${x[0]}</span><span class="v">${saat(x[1])} – ${saat(x[2])}</span></div>`).join('')}</div><p>${t.kerq}</p></section>
 <section class="sec"><div class="siy"><button data-get="hesab"><span>${t.teqvim}</span><span style="color:var(--soft);text-align:right">${USUL[usul()].n[li()]}</span></button><button data-get="ay"><span>${t.ay}</span>${ik('ir',0,18)}</button></div></section></main>`},
ay(){if(st.n.lat==null)return V.yer();const h=hisse(new Date),n=new Date(Date.UTC(h.year,h.month,0)).getUTCDate(),K=['ims','sub','gun','zohr','asr','ax','isa'];
 return ust()+`<main><div class="bas"><h2>${t.ay}</h2><p>${esc(st.n.ad)} · ${USUL[usul()].n[li()]}</p></div><div class="cdv"><table><thead><tr><th></th>${K.map(k=>`<th>${t.v[k]}</th>`).join('')}</tr></thead><tbody>${Array.from({length:n},(_,i)=>{const b=vaxt(i+1-h.day);return`<tr class="${i+1===h.day?'bu':''}"><td>${i+1}</td>${K.map(k=>`<td>${saat(b[k])}</td>`).join('')}</tr>`}).join('')}</tbody></table></div></main>`},
hesab(){const n=st.n,b=(k,v,x,on)=>`<button data-n="${k}" data-v="${v}" aria-pressed="${on}"><span>${x}</span></button>`,pm=(g,k,x,v,ad)=>`<div><span>${x}</span><span class="pm"><button data-pm="${g}.${k}" data-v="${-ad}" aria-label="${x} −">−</button><span>${v}</span><button data-pm="${g}.${k}" data-v="${ad}" aria-label="${x} +">+</button></span></div>`;
 return ust()+`<main class="sakit"><div class="bas"><h2>${t.hes}</h2><p>${t.hesq}</p></div>
 <section class="sec" style="margin-top:0"><h3>${t.asrh}</h3><div class="siy">${t.asrs.map((x,i)=>b('asr',i,x,n.asr===i)).join('')}</div></section>
 <section class="sec"><h3>${t.teqvim}</h3><div class="siy">${Object.entries(USUL).map(([k,x])=>b('usul',k,`${x.n[li()]}${k==='oz'?'':`<small style="display:block;font-weight:400;font-size:12.5px;color:var(--soft)">${x.f}° / ${x.im?'+'+x.im+"'":x.i+'°'}${x.m?' / '+x.m+'°':''}</small>`}`,usul()===k)).join('')}</div></section>
 ${usul()==='oz'?`<section class="sec"><h3>${t.buc}</h3><div class="siy">${pm('oz','f',t.v.sub,n.oz.f+'°',.5)}${pm('oz','m',t.v.ax,n.oz.m+'°',.5)}${pm('oz','i',t.v.isa,n.oz.i+'°',.5)}</div></section>`:''}
 <section class="sec"><h3>${t.duz}</h3><div class="siy">${['ims',...VS].map(k=>pm('d',k,t.v[k],((n.d[k]||0)>0?'+':'')+(n.d[k]||0),1)).join('')}${pm('d','h',{az:'Hicri gün',tr:'Hicrî gün',en:'Hijri day',ru:'День хиджры'}[st.l],((n.d.h||0)>0?'+':'')+(n.d.h||0),1)}</div></section>
 <section class="sec"><h3>${t.yuk}</h3><div class="siy">${Object.entries(t.yuks).map(([k,x])=>b('yuk',k,x,n.yuk===k)).join('')}</div></section></main>`},
yer(){if(!YR){al('data/yer.json').then(j=>{YR=j;ciz()}).catch(sehv);return gozle()}
 return ust()+`<main><div class="bas"><h2>${t.yer}</h2><p id="ym">${esc(st.n.ad||'')}</p></div><button class="nav ireli" data-gps style="width:100%;margin-bottom:12px">${t.yerim}</button><input class="axt" type="search" id="yq" placeholder="${t.axyer}" aria-label="${t.axyer}" autocomplete="off"><div id="yn">${yerler('')}</div></main>`},
esma(){if(!E)return yukle();return ust()+`<main><div class="bas"><h2>${t.esma}</h2></div><div class="esma">${E.e.map((x,i)=>`<button data-ad="${i}"${Ses.ad?.i===i?' class="oxn"':''}><p class="ar" lang="ar" dir="rtl">${x.ar}</p><b>${esc(x.o[st.l])}</b><p>${esc(x.m[st.l])}</p></button>`).join('')}</div><p class="bg1">${t.adses}</p></main><div class="dib"><div id="ad">${adDib()}</div></div>`},
// ---- Quran
elifba:i=>elifba(i),
mescid(){return ust()+Mescid.ui()},
yukle(){return EV?V.ana():ust()+Yuk.ui()},
iksir(o){return Iks.ui(o)},
quran(p,a){if(!E||!QM)return yukle();if(p==='axtar')return qAxtar();return p?sehife(Math.max(1,Math.min(604,+p||1)),+a||0):qurAna()}
};
const secAd=(s,a)=>s===22&&a===77?t.secs:s===38&&a===24?t.sech:'';
const QT={qs:1,qc:1,qi:1};
function qurAna(){const q=st.q,ta=QT[q.t]?q.t:q.t==='qe'?'qi':'qs';Sehne.doldur(q.p/604);
 const L=(h,no,b,s,sag,dy)=>`<li><a href="#/quran/${h}"><i>${no}</i><span><b>${b}</b><small>${s}</small></span>${sag||''}</a>${dy||''}</li>`,sr=s=>`<span class="sr" lang="ar" dir="rtl">${E.s[s-1][0]}</span>`,
 al1=(k,no)=>{const s=Math.floor(k/1000),a=k%1000;return L(`${sehi(s,a)}/${k}`,no,`${surad(s)}, ${a}`,q.nt[k]?esc(q.nt[k]):`${t.seh2} ${sehi(s,a)} · ${cuzu(s,a)}. ${t.cuz}`,sr(s))};let g='';
 if(ta==='qs')g=`<ul class="ql" id="sl">${E.s.map((x,i)=>{const p=sehi(i+1,1);return L(`${p}/${(i+1)*1000+1}`,i+1,surad(i+1),`${x[5]} ${t.aye} · ${t.seh2} ${p}`,sr(i+1),`<button class="qo${TS[q.rc]&&!TS[q.rc][i+1]?' bos':''}" data-so="${i+1}" aria-label="${surad(i+1)}: ${t.oxut}, ${QARI[qari(i+1)]}">${ik('oy',0,18)}</button>`)}).join('')}</ul>${TS[q.rc]?`<p class="bg1 qls"><span class="qo">${ik('oy',0,14)}</span>${QARI[q.rc]}<span class="qo bos">${ik('oy',0,14)}</span>${QARI[q.rb]}</p>`:''}`;
 if(ta==='qc')g=`<ul class="ql">${QM.j.map(([s,a],i)=>L(`${sehi(s,a)}/${s*1000+a}`,i+1,`${i+1}. ${t.cuz}`,`${surad(s)} ${a} · ${t.seh2} ${sehi(s,a)}`,sr(s))).join('')}</ul>`;
 if(ta==='qi'){const K=Object.keys(q.nt).map(Number).filter(k=>!q.i.includes(k)),H=[...q.i,...K];g=`<h3 class="qh">${t.qi}</h3>${H.length?`<ul class="ql">${H.map(k=>al1(k,q.nt[k]?'✎':ik('is',1,15))).join('')}</ul>`:`<p class="bg1" style="text-align:left;margin:4px 0 0">${t.bosi}</p>`}
  <h3 class="qh">${t.qe}</h3><ul class="ql">${QM.s.map(([s,a],i)=>L(`${sehi(s,a)}/${s*1000+a}`,i+1,`<span style="color:var(--qir)">${surad(s)}, ${a}</span>`,secAd(s,a)||`${t.seh2} ${sehi(s,a)}`,sr(s))).join('')}</ul>
  <h3 class="qh">${t.qeydler}</h3><div class="iki"><button class="nav" data-cx ${Object.keys(q.nt).length?'':'disabled'}>${t.cixar}</button><label class="nav">${t.sal}<input type="file" id="nf" accept=".json,application/json" hidden></label></div>`}
 return ust(`<button class="dug" data-get="quran/axtar" aria-label="${t.qx}">${ik('ax')}</button><button class="dug" data-qa aria-label="${t.qa}">${ik('ay')}</button>`)+`<main class="qm ${qurAna.a?'sakit':''}"><h2>${t.quran}</h2>
 <a class="qd1" href="#/quran/${q.p}" style="--d:${(q.p/6.04).toFixed(1)}%"><span><small>${q.ac?t.qal:t.basla}</small><b>${surad(q.s)}${q.a>1?`, ${q.a}`:''}</b></span><span class="no">${q.p} / 604</span>${ik('ir',0,18)}</a>
 <div class="qt" role="group">${Object.keys(QT).map(k=>`<button data-qt="${k}" aria-pressed="${ta===k}">${t[k]}</button>`).join('')}</div>
 ${ta==='qs'?`<input class="qx" type="search" id="sq" placeholder="${t.axq}" aria-label="${t.axq}" autocomplete="off" enterkeyhint="go"><p id="sqn"></p>`:''}${g}</main>`}
const sehAd=p=>{const[s,a]=QM.p[p-1];return`${surad(s)} ${a} · ${cuzu(s,a)}. ${t.cuz}`};
const reqem=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function ayeler(p){const[s0,a0]=QM.p[p-1],n=QM.p[p]||[115,1],o=[];for(let s=s0,a=a0;s<n[0]||s===n[0]&&a<n[1];){o.push([s,a]);if(++a>E.s[s-1][5]){s++;a=1}if(s>114)break}return o}
const AR=(v,s,a)=>Tecvid.yaz(v,s,a,st.q.lz,st.q.tc);
// Bir səhifənin mətni; barmaqla vərəqləyəndə qonşu səhifə də bununla çəkilir
function sehMetn(p,hed){const l=st.l,q=st.q,L=ayeler(p),m=q.m,sc=([s,a])=>QM.s.some(x=>x[0]===s&&x[1]===a),SC=L.filter(sc);let g='',ac=0;const bagla=()=>{if(ac)g+='</p>';ac=0};
 for(const[s,a]of L){if(a===1){bagla();g+=`<div class="suad"><b>${surad(s)}</b><span class="sr" lang="ar" dir="rtl">${E.s[s-1][0]}</span></div>`;if(s!==1&&s!==9)g+=BSM}
  const k=s*1000+a,c=(sc([s,a])?' sc':'')+(k===hed?' sel':'')+(k===Ses.k?' oxn':''),x=AR(Q.ar[s-1][a-1],s,a),nt=q.nt[k]?'<sup>✎</sup>':'';
  if(m){g+=`<div class="aye${c}" data-aye="${k}"><p class="ar" lang="ar" dir="rtl">${x} <span style="color:var(--nur);font-size:.86em">۝${reqem(a)}</span></p><p class="men">${sc([s,a])?`<b style="color:var(--qir)">${t.sec}. </b>`:''}${a}. ${esc(Q[l][s-1][a-1])}${nt}</p></div>`}
  else{if(!ac){g+='<p class="mus" lang="ar" dir="rtl">';ac=1}g+=`<span class="${c.trim()}" data-aye="${k}">${x} <i>۝${reqem(a)}${nt}</i></span> `}}
 bagla();return`${SC.map(([s,a])=>`<p class="scq"><b>${t.sec}: ${surad(s)}, ${a}</b> ${secAd(s,a)||t.secq}</p>`).join('')}${q.tc?leg('kgxidlmM'):''}${g}`}
function sehife(p,hed){const l=st.l;if(!Q.ar||!Q[l]){Promise.all(['ar',l].map(async k=>{Q[k]=Q[k]||await al(`data/q/${k}.json`)})).then(()=>{evvel='';ciz()}).catch(sehv);return gozle()}
 const b=ayeler(p)[0],[s,a]=hed?[Math.floor(hed/1000),hed%1000]:b,q=st.q;Object.assign(q,{p,s,a,ac:1});save();Sehne.doldur(p/604);
 return ust(`<button class="dug" data-qa aria-label="${t.qa}">${ik('ay')}</button>`,1,`<button class="qbas" data-qkec aria-label="${t.qkec}"><b>${surad(s)}</b><small>${t.seh2} ${p} · ${cuzu(...b)}. ${t.cuz}</small></button>`)+`<main class="qob sat${q.sa}" id="qob">${sehMetn(p,hed)}</main>
 <div class="dib"><div id="qd">${qDib(p)}</div></div>`}
const qDib=p=>Ses.k?`<button class="nav" data-dn aria-label="${t.dayan}">${ik('ba',0,18)}</button><button class="nav" data-ky="-1" aria-label="${t.geri}">${ik('ge',0,20)}</button><button class="nav orta" data-pz><span>${surad(Math.floor(Ses.k/1000))} ${Ses.k%1000}<small>${QARI[qari(Math.floor(Ses.k/1000))]}${st.q.sp!==1?` · ${st.q.sp}×`:''}${st.q.tk>1?` · ${st.q.tk>90?'∞':st.q.tk+'×'}`:''}</small></span></button><button class="nav" data-ky="1" aria-label="${t.nov}">${ik('ir',0,20)}</button><button class="nav ireli" data-pz aria-label="${Ses.fasile?t.oxut:t.dayan}">${ik(Ses.fasile?'oy':'pa',1,20)}</button>`
 :`<button class="nav" data-qmm aria-pressed="${!!st.q.m}" aria-label="${st.q.m?t.mus:t.mea}">${ik('ki',0,20)}</button>${vrD(p,0)}<button class="nav orta" data-qkec aria-label="${t.qkec}"><span>${p}<small>/ 604</small></span></button>${vrD(p,1)}<button class="nav ireli" data-oxt aria-label="${t.oxut}">${ik('oy',1,20)}</button>`;
// ekranda sol (0) və sağ (1) ox: mushaf rejimində sol ox irəli aparır
function vrD(p,y){const d=(y?1:-1)*(st.q.vm?-1:1),n=p+d;return`<button class="nav" data-vr="${d}" ${n<1||n>604?'disabled':''} aria-label="${d>0?t.nov:t.geri}">${ik(y?'ir':'ge',0,20)}</button>`}
// səhifəyə keç: sürüşdürgəc, rəqəm, sürətli keçidlər
function qKec(){const p=+yol()[1]||st.q.p;ALT.innerHTML=`<div class="vrg" role="dialog" aria-label="${t.qkec}"><div><div class="vb"><h3>${t.qkec}</h3><button class="dug" data-bag aria-label="${t.bagla}">✕</button></div><div class="gd"><input type="range" id="pr" min="1" max="604" value="${p}" aria-label="${t.qp}"><input class="axt" type="number" inputmode="numeric" id="pn" min="1" max="604" value="${p}" aria-label="${t.qp}"></div><p id="pi" style="margin:0 0 14px;color:var(--soft)">${sehAd(p)}</p><button class="nav ireli" style="width:100%" data-pg>${t.get}</button></div></div>`;kecBag()}
function kecBag(){const pr=$('#pr'),pn=$('#pn');if(!pr)return;pr.oninput=()=>{pn.value=pr.value;$('#pi').textContent=sehAd(+pr.value)};pn.oninput=()=>{const v=+pn.value;if(v>=1&&v<=604){pr.value=v;$('#pi').textContent=sehAd(v)}};pn.onkeydown=e=>{if(e.key==='Enter')$('[data-pg]').click()}}
// ---- qiraət: ayə rənglənir, səhifə özü çevrilir
const qari=s=>TS[st.q.rc]&&!TS[st.q.rc][s]?st.q.rb:st.q.rc;
const novAye=(k,d)=>{let s=Math.floor(k/1000),a=k%1000+d;if(a<1){s--;if(s<1)return 0;a=E.s[s-1][5]}else if(a>E.s[s-1][5]){s++;a=1;if(s>114)return 0}return s*1000+a};
function ayeOxu(k,oz){const s=Math.floor(k/1000),a=k%1000,p=sehi(s,a);if(!oz)ALT.innerHTML='';Ses.oxu(k,qari(s),st.q.sp,st.q.tk);const y=yol();if(y[0]==='quran'&&+y[1]!==p)get(`#/quran/${p}/${k}`,1);else isaret(k)}
function isaret(k){document.querySelectorAll('.oxn').forEach(e=>e.classList.remove('oxn'));const e=k&&$(`[data-aye="${k}"]`);if(e){e.classList.add('oxn');const r=e.getBoundingClientRect();if(r.top<90||r.bottom>innerHeight-180)e.scrollIntoView({block:r.height>innerHeight*.6?'start':'center',behavior:'smooth'})}const b=$('#qd');if(b)b.innerHTML=qDib(+yol()[1]||st.q.p)}
const bildir=x=>{$('.bld')?.remove();const e=document.createElement('p');e.className='bld';e.setAttribute('role','status');e.textContent=x;document.body.append(e);setTimeout(()=>e.remove(),2600)};
Ses.set(()=>bildir(t.sesx),k=>isaret(k),k=>{const n=novAye(k,1);n?ayeOxu(n,1):Ses.dur()},x=>{document.querySelectorAll('.esma .oxn').forEach(e=>e.classList.remove('oxn'));const e=x&&$(`[data-ad="${x.i}"]`);if(e){e.classList.add('oxn');if(x.h)e.scrollIntoView({block:'center',behavior:'smooth'})}const b=$('#ad');if(b)b.innerHTML=adDib()});
const adDib=()=>{const x=Ses.ad;return x?`<button class="nav" data-dn aria-label="${t.dayan}">${ik('ba',0,20)}</button><button class="nav ireli" data-pz><span>${esc(E.e[x.i].o[st.l])}<small>${x.i?x.i+' / 99':''}</small></span></button><button class="nav" data-pz aria-label="${Ses.fasile?t.oxut:t.dayan}">${ik(Ses.fasile?'oy':'pa',1,22)}</button>`:`<button class="nav ireli" data-adh><span>${t.hamisi}</span></button>`};
// ---- ayə pəncərəsi: məna, müqayisə, kopyala, paylaş, qeyd, işarə
function ayeAc(k,ac){const s=Math.floor(k/1000),a=k%1000,v=st.q.i.includes(k),l=st.l;document.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));$(`[data-aye="${k}"]`)?.classList.add('sel');Object.assign(st.q,{s,a});save();
 if(ac==='muq'&&['az','tr','en','ru'].some(x=>!Q[x])){Promise.all(['az','tr','en','ru'].map(async x=>{Q[x]=Q[x]||await al(`data/q/${x}.json`)})).then(()=>ayeAc(k,ac)).catch(()=>bildir(t.seh));return}
 const n=st.q.nt[k]||'',c=(f,x,i)=>`<button class="s${ac===f?' on':''}" data-af="${f}" data-ak="${k}">${ik(i,0,19)}${x}</button>`;
 ALT.innerHTML=`<div class="vrg" role="dialog" aria-label="${surad(s)} ${a}"><div><div class="vb"><h3>${surad(s)}, ${a}</h3><button class="dug" data-bag aria-label="${t.bagla}">✕</button></div>${QM.s.some(x=>x[0]===s&&x[1]===a)?`<div class="sch"><b>${t.sec}.</b> ${secAd(s,a)||t.secq}</div>`:''}
 ${ac==='muq'?['az','tr','en','ru'].map(x=>`<p lang="${x}"><strong>${ADLAR[x]}</strong>${esc(Q[x][s-1][a-1])}</p>`).join(''):`<p>${esc(Q[l][s-1][a-1])}</p>`}
 ${ac==='kop'?`<div class="vf">${t.kops.map((x,i)=>`<button class="s" data-kp="${i}" data-ak="${k}">${x}</button>`).join('')}</div>`:''}${ac==='qeyd'?`<textarea id="qy" rows="3" placeholder="${t.qeydp}" aria-label="${t.qeydl}">${esc(n)}</textarea><button class="nav ireli" style="width:100%;margin:8px 0 12px" data-qs="${k}">${t.saxla}</button>`:n?`<p class="qyd">✎ ${esc(n)}</p>`:''}
 <div class="vf">${c('oxu',t.oxut,'oy')}${c('isr',v?t.isarx:t.isar,'is')}${c('qeyd',t.qeydl,'no')}${c('kop',t.kopya,'sa')}${c('pay',t.pay,'ir')}${c('muq',t.muq,'ki')}</div></div></div>`;if(ac==='qeyd')$('#qy').focus()}
const ayeMetn=(k,n)=>{const s=Math.floor(k/1000),a=k%1000,x=Q.ar[s-1][a-1],y=Q[st.l][s-1][a-1],z=`(${surad(s)}, ${a})`;return n===0?`${x}\n${z}`:n===1?`${y}\n${z}`:`${x}\n\n${y}\n${z}`};
const kopya=x=>{const ok=()=>bildir(t.kopb);(navigator.clipboard?.writeText(x)||Promise.reject()).then(ok).catch(()=>{const e=document.createElement('textarea');e.value=x;document.body.append(e);e.select();try{document.execCommand('copy');ok()}catch{}e.remove()})};
function qAyar(){const q=st.q,b=(k,o)=>`<div class="vf">${o.map(([v,x])=>`<button class="s${String(q[k])===String(v)?' on':''}" data-qk="${k}" data-v="${v}">${x}</button>`).join('')}</div>`;
 ALT.innerHTML=`<div class="vrg" role="dialog" aria-label="${t.qa}"><div><div class="vb"><h3>${t.qa}</h3><button class="dug" data-bag aria-label="${t.bagla}">✕</button></div>${b('m',[[0,t.mus],[1,t.mea]])}<h4>${t.vrq}</h4>${b('vm',[[1,t.vrqs[1]],[0,t.vrqs[0]]])}
 <div class="vf"><button class="s${q.lz?' on':''}" data-qk="lz" data-v="${q.lz?0:1}">${t.lz}</button><button class="s${q.tc?' on':''}" data-qk="tc" data-v="${q.tc?0:1}">${t.tc}</button>${+yol()[1]?`<button class="s" data-tam>${t.tam}</button>`:''}</div>
 <h4>${t.yazi}</h4><div class="vf">${[[1,t.n1],[1.2,t.n2],[1.4,t.n3]].map(([v,x])=>`<button class="s${st.z===v?' on':''}" data-qz="${v}">${x}</button>`).join('')}</div><h4>${t.sat}</h4>${b('sa',t.sats.map((x,i)=>[i,x]))}
 <h4>${t.qari}</h4>${b('rc',Object.entries(QARI))}${TS[q.rc]?`<h4>${t.qalqari}</h4>${b('rb',Object.entries(QARI).filter(x=>!TS[x[0]]))}`:''}<h4>${t.sur}</h4>${b('sp',[.75,1,1.25,1.5].map(x=>[x,x+'×']))}<h4>${t.tkr}</h4>${b('tk',[[1,'1'],[3,'3'],[5,'5'],[10,'10'],[999,'∞']])}</div></div>`}
// ---- Quranda axtarış və ərəb klaviaturası
let QS={v:'',k:0};
function qAxtar(){if(!Q.ar||!Q[st.l]){Promise.all(['ar',st.l].map(async k=>{Q[k]=Q[k]||await al(`data/q/${k}.json`)})).then(ciz).catch(sehv);return gozle()}
 return ust()+`<main><div class="bas" style="padding-bottom:12px"><h2>${t.quran}</h2></div><div class="gd" style="gap:8px"><input class="axt" style="margin:0" type="search" id="qx" value="${esc(QS.v)}" placeholder="${t.qxp}" aria-label="${t.qx}" autocomplete="off" dir="auto"><button class="nav" data-klv aria-pressed="${!!QS.k}" aria-label="${t.klav}">${ik('kl',0,22)}</button></div>
 ${QS.k?`<div class="klv" dir="rtl">${['ض ص ث ق ف غ ع ه خ ح ج د','ش س ي ب ل ا ت ن م ك ط ذ','ئ ء ؤ ر ى ة و ز ظ أ إ آ'].map(x=>`<div>${x.split(' ').map(h=>`<button data-hk="${h}" lang="ar">${h}</button>`).join('')}</div>`).join('')}<div><button data-hk=" " style="flex:4">␣</button><button data-hk="sil">⌫</button></div></div>`:''}<div id="qn">${qNet()}</div></main>`}
const arSad=x=>x.replace(/[\u064b-\u0655\u0670\u06d6-\u06ed]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
let QIX={};
function qNet(){const v=QS.v.trim();if(v.length<2)return'';const ar=/[\u0600-\u06ff]/.test(v),k=ar?'ar':st.l,f=ar?arSad:sad,X=QIX[k]=QIX[k]||Q[k].map(s=>s.map(f)),q=f(v),m=v.match(/^(\d{1,3})[:., ](\d{1,3})$/),R=[];let n=0;
 if(m&&E.s[m[1]-1]&&m[2]>=1&&m[2]<=E.s[m[1]-1][5])R.push([+m[1],+m[2]]),n=1;else X.forEach((s,i)=>s.forEach((x,j)=>{if(x.includes(q)){n++;if(R.length<60)R.push([i+1,j+1])}}));
 return`<p class="bg1" style="margin:4px 0 12px">${t.nt(n)}</p><ul class="sira">${R.map(([s,a])=>`<li><a class="ses" style="display:block" href="#/quran/${sehi(s,a)}/${s*1000+a}"><b style="font-size:16px">${surad(s)}, ${a}</b><span class="axr" lang="ar" dir="rtl">${AR(Q.ar[s-1][a-1],s,a)}</span><small>${esc(Q[st.l][s-1][a-1])}</small></a></li>`).join('')}</ul>`}
const gozle=()=>ust()+`<main style="min-height:60vh;display:grid;place-items:center"><div class="xett" style="width:120px"><i style="width:45%"></i></div></main>`;
const sehv=()=>{A.innerHTML=ust()+`<main class="bas"><p>${t.seh}</p></main>`};
function yukle(){Promise.all([al('data/esma.json'),al('data/qm.json'),al('data/sm.json'),al('data/tm.json')]).then(([a,b,c,d])=>{E=a;QM=b;TS.Serif=c;TS.Tareq=d;ciz()}).catch(sehv);return gozle()}
// ---- dua oxu ekranı
let SR=null;
function oxu(ids,n,h,son){const i=ids[n];if(!i)return V.ana();const e=D[i],l=st.l,uz=e.ar.length>230,f=st.f.includes(i);SR={ids,n,h,i,son};
 const bas=e.t?e.t[l]:e.w?e.w[l]:'',a=esc(e.ar).replace(/﴿([^﴾]*)﴾/g,' ﴿$1﴾ ');dolu();
 return ust(`${ids.length>1?`<span class="dug" style="color:var(--soft);padding:0 8px;font-variant-numeric:tabular-nums">${n+1} / ${ids.length}</span>`:''}<button class="dug" data-fav aria-pressed="${f}" aria-label="${t.fav}"${f?' style="color:var(--nur)"':''}>${ik('ur',f)}</button>`)+
 `<main class="oxu">${bas?`<h2>${esc(bas)}</h2>`:''}${e.t&&e.w?`<p class="kim">${esc(e.w[l])}</p>`:''}
 <p class="ar${uz?' uz':''}" lang="ar" dir="rtl">${a}</p>${st.o?`<p class="lat${uz?' uz':''}">${esc(e.o[l])}</p>`:''}${st.m?`<p class="men">${esc(e.m[l])}</p>`:''}
 ${e.c?.length>1?`<div class="hedef">${e.c.map(c=>`<button data-h="${c}" aria-pressed="${hd(i)===c}">${c} ${t.dene}</button>`).join('')}</div>`:''}
 <div class="qeyd">${e.n?`<p>${esc(e.n[l])}</p>`:''}<p>${t.men}: ${esc(e.r[l])}</p></div>${Rey.var()?`<p class="ryl"><a href="#/rey/d/${encodeURIComponent(i)}">${Rey.sehv()}</a></p>`:''}</main><div class="dib"><div id="dib">${dib()}</div></div>`}
const dolu=()=>{const{i,n,ids}=SR,c=hd(i);Sehne.doldur(c?(st.c[i]||0)/c:(n+1)/ids.length)};
function dib(){const{ids,n,i,son}=SR,c=hd(i),v=st.c[i]||0,b=`<button class="nav" data-d="-1" ${n?'':'disabled'} aria-label="${t.geri}">${ik('ge',0,22)}</button>`;
 if(!c)return b+`<button class="nav ireli" data-ox>${t.oxudum}</button>`;
 const u=2*Math.PI*54;return b+`<button class="sayg" data-say aria-label="${v} / ${c}"><svg viewBox="0 0 116 116"><circle cx="58" cy="58" r="54"/><circle cx="58" cy="58" r="54" stroke-dasharray="${u}" stroke-dashoffset="${u*(1-Math.min(1,v/c))}"/></svg><span><b>${v}</b><small>/ ${c}</small></span></button>`+
 (v&&v<c?`<button class="nav" data-sifir aria-label="${t.sifir}">${ik('ye',0,22)}</button>`:`<button class="nav" data-d="1" aria-label="${t.nov}"${v>=c?' style="background:var(--key);color:var(--on)"':''}>${ik('ir',0,22)}</button>`)}
function novDua(d){const{ids,n,h,son}=SR;if(n+d>=ids.length)return son?get(son,1):geri();if(n+d>=0)get(h+(n+d),1)}
// ---- yol və çəkmə
const yolu=()=>location.hash;
const yol=()=>yolu().replace(/^#\/?/,'').split('/').filter(Boolean);
const YER={};let evvel='',yerG=null;
function ciz(){t=T[st.l];document.documentElement.lang=st.l;document.documentElement.style.setProperty('--z',st.z);ALT.innerHTML='';tema();
 const[p,...a]=yol(),y=yolu();if(evvel!==y)YER[evvel]=ciz.y||0;
 A.innerHTML=(V[p]||V.ana)(...a);const eyni=evvel===y;window.scrollTo(0,eyni?ciz.y||0:ciz.gerime?YER[y]||0:0);
 if(!eyni&&p==='quran'&&a[1])$('.sel')?.scrollIntoView({block:'center'});
 if(yerG&&!yerG.sakit){if(eyni)yerV(yerG.hal||'ax');else if(yerG.hal)yerG=null}if(eyni)$('main')?.classList.add('sakit');evvel=y;ciz.gerime=false;
 const q=$('#q');if(q){q.oninput=axt;q.focus()}const yq=$('#yq');if(yq)yq.oninput=()=>{$('#yn').innerHTML=yerler(yq.value)};
 const sq=$('#sq');if(sq){const oxu=()=>{const v=sq.value.trim(),m=v.match(/^(\d{1,3})[:., ](\d{1,3})$/),o=[];if(m&&E.s[m[1]-1]&&+m[2]>=1&&+m[2]<=E.s[m[1]-1][5])o.push([`${sehi(+m[1],+m[2])}/${+m[1]*1000+ +m[2]}`,`${surad(+m[1])}, ${+m[2]}`]);if(/^\d+$/.test(v)&&+v>=1&&+v<=604)o.push([+v,`${t.qp} ${+v} · ${sehAd(+v)}`]);return o};
  sq.oninput=()=>{const v=sad(sq.value.trim()),o=oxu();$('#sqn').innerHTML=o.map(([h,x])=>`<a href="#/quran/${h}">${x}${ik('ir',0,16)}</a>`).join('');document.querySelectorAll('#sl li').forEach((e,i)=>{const x=E.s[i];e.hidden=v&&!(sad(x.slice(1,5).join(' ')).includes(v)||String(i+1)===v)})};
  sq.onkeydown=e=>{if(e.key==='Enter'){const h=$('#sqn a')||[...document.querySelectorAll('#sl li')].find(x=>!x.hidden)?.firstChild;h?.click()}}}
 const qx=$('#qx');if(qx){qx.oninput=()=>{QS.v=qx.value;clearTimeout(qx.z);qx.z=setTimeout(()=>{$('#qn').innerHTML=qNet()},180)};if(!eyni&&!QS.v)qx.focus()}
 const nf=$('#nf');if(nf)nf.onchange=async()=>{try{const j=JSON.parse(await nf.files[0].text());for(const[k,v]of Object.entries(j.nurdua||j))if(/^\d{4,6}$/.test(k)&&typeof v==='string')st.q.nt[k]=v.slice(0,4000);save();bildir(t.salb);ciz()}catch{bildir(t.seh)}};
}
addEventListener('scroll',()=>{ciz.y=scrollY;dilAc(false)},{passive:true});
setInterval(()=>{const a=$('#nov'),b=$('#qal');if((a||b)&&st.n.lat!=null){const n=novbeti();if(setInterval.k&&setInterval.k!==n.k){setInterval.k=n.k;return ciz()}setInterval.k=n.k;if(a)a.innerHTML=nov();if(b)b.textContent=qalan(n.v)}},15e3);
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;Bil.yoxla();if(st.g!==gunac(new Date)){st.g=gunac(new Date);st.c={};save()}if($('#nov')||$('#qal'))ciz()});
const sad=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'ʿ-]/g,'').replace(/ə/g,'e').replace(/ı/g,'i');
let IND={};
function axt(){const q=sad($('#q').value.trim());if(q.length<2){$('#nt').innerHTML='';return}
 const ix=IND[st.l]=IND[st.l]||(()=>{const g={};for(const[k,v]of Object.entries(S))for(const[b,x]of v)for(const j of x){const i=j.split(/[*~]/)[0];g[i]=(g[i]||'')+' '+t[k]+' '+(b?b[st.l]:'')}return Object.keys(D).filter(i=>!/[*~]/.test(i)).map(i=>{const e=D[i];return[i,sad([e.t?.[st.l],e.w?.[st.l],g[i],e.n?.[st.l],e.r[st.l]].join(' ')),sad(e.o[st.l]+' '+e.m[st.l])]})})();
 const w=q.split(/\s+/),r=ix.map(([i,a,b])=>[i,w.every(x=>a.includes(x))?2:w.every(x=>(a+b).includes(x))?1:0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,60);
 $('#nt').innerHTML=r.length?`<ul class="sira">${r.map(([i])=>dua(i,'#/d/'+i)).join('')}</ul>`:`<p style="color:var(--soft);margin-top:22px">${t.yox}</p>`}
function yerler(v){const q=sad(v.trim()),R=[];YR.c.forEach((c,i)=>{if(q?sad(c[0]).startsWith(q):i<12)R.push(i)});if(q&&R.length<8)YR.c.forEach((c,i)=>{if(R.length<30&&!R.includes(i)&&sad(c[0]).includes(q))R.push(i)});
 let RN;try{RN=new Intl.DisplayNames([st.l],{type:'region'})}catch{}return R.length?`<div class="siy">${R.slice(0,30).map(i=>`<button data-yer="${i}"><span>${esc(YR.c[i][0])}</span><span style="color:var(--soft);font-size:14px">${RN?RN.of(YR.c[i][4]):YR.c[i][4]}</span></button>`).join('')}</div>`:`<p class="bg1">${t.yox}</p>`}
function yerSec(lat,lon,i,gps,qal){const c=YR.c[i],o=c[4];if(st.n.o!==o){st.n.usul='';st.n.d={}}Object.assign(st.n,{lat,lon,ad:c[0],o,tz:gps&&CTZ?CTZ:YR.z[c[3]],gps:gps?1:0,sor:1});save();if(qal)return ciz();ciz.gerime=true;get('#/namaz',1)}
// Yer: tətbiqdə Android-in öz sistemi (Tetbiq.yerAl → yerCavab), brauzerdə navigator.geolocation
const YM={az:{b:'Yerin',a:'Namaz vaxtları və ən yaxın məscid üçün.',s:'Telefonda yer (GPS) sönülüdür. Yandır və bura qayıt, qalanını özüm edəcəyəm.',gy:'GPS-i yandır',ia:'İcazə ayarını aç',e:'Siyahıdan özüm seçim',ok:'Yerin tapıldı',ri:'Yerə icazə verilməyib. Ayarda «Yer» icazəsini aç və bura qayıt.'},tr:{b:'Konumun',a:'Namaz vakitleri ve en yakın cami için.',s:'Telefonda konum (GPS) kapalı. Aç ve buraya dön, gerisi otomatik.',gy:'GPS’i aç',ia:'İzin ayarını aç',e:'Listeden kendim seçeyim',ok:'Konumun bulundu',ri:'Konum izni verilmedi. Ayarlarda “Konum” iznini aç ve buraya dön.'},en:{b:'Your location',a:'For prayer times and the nearest mosque.',s:'Location (GPS) is off on your phone. Turn it on and come back; the rest is automatic.',gy:'Turn on GPS',ia:'Open permission settings',e:'Choose from the list',ok:'Location found',ri:'Location isn’t allowed. Turn on the Location permission in settings and come back.'},ru:{b:'Ваше местоположение',a:'Для времени намаза и ближайшей мечети.',s:'Геолокация (GPS) на телефоне выключена. Включите её и вернитесь, остальное произойдёт само.',gy:'Включить GPS',ia:'Открыть настройки разрешений',e:'Выбрать из списка',ok:'Место найдено',ri:'Доступ к местоположению закрыт. Включите разрешение «Местоположение» в настройках и вернитесь.'}};
const YAL=EV&&typeof Tetbiq.yerAl==='function';// yerG: gözlənilən sorğu: {sakit, qal}
function yerV(hal){const x=YM[st.l],m=MT[st.l];if(yerG?.sakit)return;const dg=hal==='sonuk'&&YAL?`<button class="nav ireli" data-yac="gps">${x.gy}</button>`:hal==='ret'&&YAL?`<button class="nav ireli" data-yac="izn">${x.ia}</button>`:hal!=='ax'?`<button class="nav ireli" data-gps>${m.yen}</button>`:'';
 ALT.innerHTML=`<div class="vrg yrv" role="dialog" aria-label="${x.b}"><div><div class="vb"><h3>${x.b}</h3><button class="dug" data-bag aria-label="${t.bagla}">✕</button></div><p role="status"${hal==='ax'?' class="axt1"':''}>${hal==='ax'?`${m.ax}<br><small>${x.a}</small>`:hal==='sonuk'?x.s:hal==='ret'?(YAL?x.ri:m.ret):m.xet}</p>${dg}<button class="nav" data-yel>${x.e}</button></div></div>`}
function yerCavab(hal,a,b){const g=yerG;if(!g)return;if(hal!=='ok'){yerV(hal);if(g.sakit)yerG=null;else g.hal=hal;return}
 yerG=null;a=+(+a).toFixed(3);b=+(+b).toFixed(3);let k=0,mn=1e9;YR.c.forEach((c,i)=>{const d=(c[1]-a)**2+((c[2]-b)*Math.cos(a*Math.PI/180))**2;if(d<mn){mn=d;k=i}});
 if(g.sakit&&st.n.lat!=null&&Math.hypot(st.n.lat-a,(st.n.lon-b)*Math.cos(a*Math.PI/180))*111<8)return;if(!g.sakit)ALT.innerHTML='';yerSec(a,b,k,1,g.qal);if(!g.sakit)bildir(`${YM[st.l].ok}: ${st.n.ad}`)}
window.yerCavab=yerCavab;
// tətbiqə xəbər: səhifə və mətnlər düzgün açıldı (açılmasa, tətbiq əvvəlki məzmuna qayıdır)
const hz=()=>{if(EV)Tetbiq.hazir?.()};
// tətbiqin yeni versiyası (ikon, icazə kimi dəyişikliklər): özü qurula bilmirsə, ana səhifədə sətir çıxır
const YNL={az:['Yeni versiya hazırdır','Yenilə','Telefon icazə istəsə, «Bu mənbədən icazə ver»i aç. Bir dəfə lazımdır, qeydlərin itmir.','Bağla'],tr:['Yeni sürüm hazır','Güncelle','Telefon izin isterse “Bu kaynaktan izin ver”i aç. Bir kez gerekir, kayıtların silinmez.','Kapat'],en:['A new version is ready','Update','If your phone asks, turn on “Allow from this source”. It’s needed once, and nothing you saved is lost.','Close'],ru:['Готова новая версия','Обновить','Если телефон спросит, включите «Разрешить из этого источника». Это нужно один раз, записи сохранятся.','Закрыть']};
let ynl=null;
window.yenilikVar=(ad,ic)=>{if(ynl&&ynl.ad===ad&&ynl.ic===ic)return;ynl={ad,ic};if(D&&!yol().length&&!ALT.firstChild&&!$('.dl.ac'))ciz()};
const ynlS=()=>{if(!ynl||ynl.bag)return'';const x=YNL[st.l];return`<div class="ynl"><div><b>${x[0]}</b>${ynl.ic?'':`<small>${x[2]}</small>`}</div><button class="nav ireli" data-ynl="1">${x[1]}</button><button class="dug" data-ynl="0" aria-label="${x[3]}">✕</button></div>`};
const yerYuk=()=>al('data/yer.json').then(j=>{YR=j});
// tətbiq ilk dəfə açılanda yeri soruş; sonrakı açılışlarda (yer GPS-dən götürülübsə) səssizcə yenilə
function yerIlk(){if(!YAL)return;if(!st.n.sor){st.n.sor=1;save();gps({qal:1})}else if(st.n.gps)gps({sakit:1,qal:1})}
function gps(o={}){yerG={qal:o.qal,sakit:o.sakit};yerV('ax');const al=()=>{if(YAL)return Tetbiq.yerAl(!!o.sakit);if(!navigator.geolocation)return yerCavab('xet');
  navigator.geolocation.getCurrentPosition(p=>yerCavab('ok',p.coords.latitude,p.coords.longitude),e=>yerCavab(e.code===1?'ret':'xet'),{timeout:15000,maximumAge:6e5})};YR?al():yerYuk().then(al).catch(()=>yerCavab('xet'))}
// ayardan qayıdanda özü yenidən yoxlasın
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&YAL&&yerG&&!yerG.sakit&&/ret|sonuk/.test(yerG.hal||'')){const q=yerG.qal;setTimeout(()=>gps({qal:q}),400)}});
const get=(h,r)=>{r?location.replace(h):location.hash=h};
let icmal=0;
function geri(){ciz.gerime=true;const[p,a,b]=yol();if(icmal>0){icmal--;history.back()}else get(p==='elifba'&&a?'#/elifba':p==='s'?'#/b/'+a:p==='f'?'#/fav':p==='kubra'&&b?'#/kubra/'+a:p==='iksir'&&a?'#/iksir':p==='kubra'&&a?'#/kubra':p==='quran'&&a?'#/quran':/^(hesab|ay|bildiris)$/.test(p)?'#/namaz':'#/',1)}
const isiq=e=>{const s=e.target.closest?.('.ses');if(!s)return;const r=s.getBoundingClientRect();s.style.setProperty('--x',e.clientX-r.left+'px');s.style.setProperty('--y',e.clientY-r.top+'px');if(e.type==='pointerdown'){s.classList.add('bas-v');setTimeout(()=>s.classList.remove('bas-v'),700)}};
A.addEventListener('pointerdown',isiq,{passive:true});A.addEventListener('pointermove',isiq,{passive:true});
function bas(e){const b=e.target.closest('button,a,[data-aye],[data-ms]');if(!b)return;const d=b.dataset;if(d.ynl){if(+d.ynl)return Tetbiq.yenile();ynl.bag=1;return b.parentNode.remove()}if(d.dl)return $('.dl.ac')?dilDey(d.dl):dilAc(true);
 if(b.dataset.ikn!=null)return void Iks.bas(b.dataset,e);if(b.tagName==='A'){if(b.hash&&b.target!=='_blank')icmal++;return}
 if(d.aye)return ayeAc(+d.aye);if('bag'in d){if(yerG?.hal)yerG=null;ALT.innerHTML='';return}
 if(elifbaBas(d)||Bil.bas(d)||Rey.bas(d)||Mescid.bas(d)||Iks.bas(d,e))return;if('tnd'in d){const v=$('#tn video');v.scrollIntoView({block:'center',behavior:'smooth'});return v.play().catch(()=>{})}if('mes'in d){icmal++;get('#/mescid');return Mescid.tap()}
 if(d.ad)return Ses.adOxu(+d.ad,0);if('adh'in d)return Ses.adOxu(0,1);if(d.so){const s=+d.so;icmal++;get(`#/quran/${sehi(s,1)}/${s*1000+1}`);return ayeOxu(s*1000+1)}
 if('qa'in d)return qAyar();if('oxt'in d)return ayeOxu(st.q.p===+yol()[1]?st.q.s*1000+st.q.a:QM.p[yol()[1]-1][0]*1000+QM.p[yol()[1]-1][1]);if('pz'in d)return Ses.pauza();if('dn'in d)return Ses.dur();if(d.ky){const n=novAye(Ses.k,+d.ky);return n&&ayeOxu(n)}
 if(d.qk){const k=d.qk;st.q[k]=k==='rc'||k==='rb'?d.v:+d.v;save();if(Ses.k&&(k==='rc'||k==='rb'))Ses.oxu(Ses.k,qari(Math.floor(Ses.k/1000)),st.q.sp,st.q.tk);if(k==='sp')Ses.suret(+d.v);const y=scrollY;ciz();scrollTo(0,y);return qAyar()}if(d.qz){st.z=+d.qz;save();ciz();return qAyar()}
 if(d.af){const k=+d.ak,f=d.af,q=st.q;if(f==='oxu')return ayeOxu(k);if(f==='isr'){q.i=q.i.includes(k)?q.i.filter(x=>x!==k):[k,...q.i];save();return ayeAc(k)}if(f==='pay'){const x=ayeMetn(k,2);return EV?Tetbiq.paylas(x):navigator.share?navigator.share({text:x}).catch(e=>{if(e.name!=='AbortError')kopya(x)}):kopya(x)}return ayeAc(k,b.classList.contains('on')?'':f)}
 if(d.kp)return kopya(ayeMetn(+d.ak,+d.kp));if(d.qs){const v=$('#qy').value.trim();if(v)st.q.nt[d.qs]=v;else delete st.q.nt[d.qs];save();const y=scrollY;ciz();scrollTo(0,y);return ayeAc(+d.qs)}
 if('cx'in d){if(EV)return Tetbiq.saxla('nurdua-qeydler.json',JSON.stringify({nurdua:st.q.nt},null,1));const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({nurdua:st.q.nt},null,1)],{type:'application/json'}));a.download='nurdua-qeydler.json';a.click();return}
 if('klv'in d){QS.k=!QS.k;return ciz()}if(d.hk){QS.v=d.hk==='sil'?QS.v.slice(0,-1):QS.v+d.hk;$('#qx').value=QS.v;$('#qn').innerHTML=qNet();return}
 if('tam'in d){ALT.innerHTML='';const on=document.body.classList.toggle('tam');try{on?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen()}catch{}return}
 if('geri'in d)return geri();if('ev'in d){icmal=0;return get('#/')}if(d.get){icmal++;return get('#/'+d.get)}
 if(d.bas){delete st.y[d.bas];for(const[,x]of S[d.bas])for(const i of x)delete st.c[i];save();icmal++;return get(`#/s/${d.bas}/0/0`)}
 if(d.kbas){st.kb[d.kbas]=0;save();icmal++;return get(`#/kubra/${d.kbas}/1`)}
 if(d.kn){const[k,n]=d.kn.split('/');st.kb[k]=+n;save();icmal++;return get(`#/kubra/${k}/1`)}
 if(d.k){const k=yol()[1],L=KX[k],n=st.kb[k]||0;if(+d.k>0&&n>=L.length-1){st.kb[k]=0;st.x[k]=(st.x[k]||0)+1;st.c['kubra-'+k]=1;save();return geri()}st.kb[k]=Math.max(0,n+ +d.k);save();ciz();scrollTo(0,0);$('main').classList.remove('sakit');return}
 if('fav'in d){const i=SR.i;st.f=st.f.includes(i)?st.f.filter(x=>x!==i):[i,...st.f];save();if(yol()[0]==='f')return geri();return ciz()}
 if('ox'in d){st.c[SR.i]=1;save();navigator.vibrate?.(14);return novDua(1)}
 if('say'in d){const i=SR.i,c=hd(i);if((st.c[i]||0)>=c)return;st.c[i]=(st.c[i]||0)+1;save();navigator.vibrate?.(st.c[i]>=c?[60,60,120]:12);$('#dib').innerHTML=dib();dolu();$('#dib .sayg').focus({preventScroll:true});return}
 if('sifir'in d){delete st.c[SR.i];save();$('#dib').innerHTML=dib();return dolu()}
 if(d.h){st.h[SR.i]=+d.h;save();return ciz()}if(d.d)return novDua(+d.d);
 if(d.set==='l')return dilDey(d.v);if(d.set){st[d.set]=d.set==='z'?+d.v:d.v;save();return ciz()}
 if(d.ac){st[d.ac]=st[d.ac]?0:1;if(!st.o&&!st.m)st[d.ac==='o'?'m':'o']=1;save();return ciz()}
 if(d.n){st.n[d.n]=d.n==='asr'?+d.v:d.v;save();return ciz()}
 if(d.pm){const[g,k]=d.pm.split('.'),o=st.n[g];o[k]=Math.max(g==='d'?-60:0,Math.min(g==='d'?60:k==='m'?8:24,(o[k]||0)+ +d.v));save();return ciz()}
 if('gps'in d)return gps(yerG||{});if(d.yac)return Tetbiq.yerAyar(d.yac);if('yel'in d){yerG=null;ALT.innerHTML='';if(yol()[0]!=='yer'){icmal++;get('#/yer')}return}if(d.yer){const c=YR.c[+d.yer];return yerSec(c[1],c[2],+d.yer)}
 if(d.gn)return get('#/namaz'+(+d.gn?'/'+d.gn:''),1);
 if(d.qt){st.q.t=d.qt;save();qurAna.a=1;return ciz()}if('pg'in d){const v=Math.max(1,Math.min(604,+$('#pn').value||1)),ic=+yol()[1];ALT.innerHTML='';if(!ic)icmal++;Ses.dur();return get('#/quran/'+v,ic?1:0)}
 if(d.vr)return varaq(+d.vr);if('qkec'in d)return qKec();if('qmm'in d){st.q.m=st.q.m?0:1;save();ciz();return scrollTo(0,0)}}
Iks.qur(A);A.addEventListener('click',bas);document.addEventListener('click',e=>{if(!e.target.closest('.dl'))dilAc(false)});ALT.addEventListener('click',bas);
// Quran səhifəsini barmaqla çevir: səhifə barmağın altınca gedir. Mushaf kimi: sağa = irəli, sola = geri (ayarda dəyişir)
const V1=(()=>{let b=null,dx=0,yan=null,n=0,mas=0;const yn=()=>st.q.vm?-1:1,az=matchMedia('(prefers-reduced-motion:reduce)');
 const cek=d=>{const q=$('#qob');if(!q)return 0;n=st.q.p+d;if(n<1||n>604){n=0;return 0}yan?.remove();const r=q.getBoundingClientRect();yan=document.createElement('main');yan.className=q.className+' yan';yan.innerHTML=sehMetn(n);yan.setAttribute('aria-hidden','true');yan.style.cssText=`top:${$('.ust').offsetHeight}px;left:${r.left}px;width:${r.width}px`;A.append(yan);mas=innerWidth;yan.d=d;return 1};
 const qoy=(x,s)=>{const q=$('#qob');if(!q)return;q.style.transition=s?`transform ${s}ms cubic-bezier(.2,.7,.2,1)`:'none';q.style.transform=`translateX(${x}px)`;if(yan){yan.style.transition=q.style.transition;yan.style.transform=`translateX(${x+yan.d*yn()*mas}px)`}};
 const bit=(get1,s=230)=>{const y=yan,h=n,d=y?.d;qoy(get1?-d*yn()*mas:0,s);mesgul=1;setTimeout(()=>{mesgul=0;y?.remove();if(yan===y)yan=null;if(get1){Ses.dur();get('#/quran/'+h,1)}else{const q=$('#qob');if(q)q.style.cssText=''}},s)};let mesgul=0;
 A.addEventListener('touchstart',e=>{if(mesgul)return;const p=e.touches[0];b=$('#qob')&&e.touches.length===1&&e.target.closest('#qob')&&p.clientX>18&&p.clientX<innerWidth-18?[p.clientX,p.clientY,e.timeStamp,0]:null;dx=0},{passive:true});
 A.addEventListener('touchmove',e=>{if(!b)return;const p=e.touches[0],x=p.clientX-b[0],y=p.clientY-b[1];if(!b[3]){if(Math.abs(y)>10&&Math.abs(y)>Math.abs(x)){b=null;return}if(Math.abs(x)<10)return;b[3]=1}if(e.cancelable)e.preventDefault();dx=x;const d=-Math.sign(x)*yn();if(d&&yan?.d!==d){yan?.remove();yan=null;cek(d)}qoy(n?x:x*.25)},{passive:false});
 const son=e=>{if(!b||!b[3]){b=null;return}const v=Math.abs(dx)/(e.timeStamp-b[2]);b=null;bit(!!n&&!!yan&&(Math.abs(dx)>innerWidth*.28||v>.45&&Math.abs(dx)>30),Math.abs(dx)<4?1:220)};
 A.addEventListener('touchend',son);A.addEventListener('touchcancel',()=>{if(b&&b[3])bit(false);b=null});
 return d=>{if(mesgul||!cek(d))return;if(az.matches){yan.remove();yan=null;Ses.dur();return get('#/quran/'+n,1)}qoy(0);yan.offsetWidth;bit(true,260)}})();
const varaq=d=>V1(d);
addEventListener('keydown',e=>{if(!$('#qob')||ALT.firstChild||/INPUT|TEXTAREA/.test(e.target.tagName))return;const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d)varaq(st.q.vm?-d:d)});
addEventListener('popstate',()=>{ciz.gerime=true});
addEventListener('hashchange',ciz);
if(/[?&]yukle/.test(location.search)&&!location.hash)history.replaceState(null,'',location.pathname+'#/yukle');
al('data/dualar.json').then(j=>{D=j.d;S=j.s;
 // "id*N" = həmin dua, amma N dəfə; axşam qrupunun sayğacı səhərdən ayrıdır ("~a")
 S.sab[1][1]=S.sab[1][1].map(i=>i+'~a');for(const b of Object.values(S))for(const[,L]of b)for(const i of L)if(!D[i]){const[,a,n]=i.match(/^([^*~]+)(?:\*(\d+))?/);D[i]=n?{...D[a],c:[+n]}:D[a]}
 KX={k:j.k,g:j.g};KP=j.kp;ciz();setTimeout(Rey.novbe,2500);yerIlk();if(E)hz();else Promise.all([al('data/esma.json'),al('data/qm.json'),al('data/sm.json'),al('data/tm.json')]).then(([a,b,c,d])=>{E=a;QM=b;TS.Serif=c;TS.Tareq=d;hz();Bil.yoxla();if(!yol().length&&st.q.ac)ciz()}).catch(()=>{})}).catch(()=>{t=T[st.l];sehv()});
if(!EV&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
