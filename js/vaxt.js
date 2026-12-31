// Namaz vaxtları. Hər şey telefonun içində hesablanır, internet lazım deyil.
// f: sübh bucağı, i: işa bucağı (və ya im: axşamdan sonra dəqiqə), m: axşam bucağı (və ya mm: gün batımından sonra dəqiqə),
// ims: imsak sübhdən neçə dəqiqə əvvəldir (QMİ cədvəlində 5)
// d: rəsmi təqvimin əlavə dəqiqələri, a: əsr üçün kölgə misli (rəsmi təqvimdə necədirsə)
const USUL={
qmi:{n:['QMİ · Azərbaycan','QMİ · Azerbaycan','Caucasus Muslims Board · Azerbaijan','УМК · Азербайджан'],f:16,i:15,m:3.5,a:2,ims:5},
diyanet:{n:['Diyanet · Türkiyə','Diyanet · Türkiye','Diyanet · Türkiye','Диянет · Турция'],f:18,i:17,d:{sr:-7,z:5,a:4,m:7}},
mwl:{n:['Dünya İslam Birliyi (MWL)','Dünya İslâm Birliği (MWL)','Muslim World League','Всемирная исламская лига'],f:18,i:17,d:{z:1}},
tehran:{n:['Tehran Universiteti · İran','Tahran Üniversitesi · İran','Tehran University · Iran','Тегеранский университет · Иран'],f:17.7,i:14,m:4.5},
qum:{n:['Cəfəri · Leva, Qum','Caferî · Leva, Kum','Jafari · Leva, Qum','Джафаритский · Лева, Кум'],f:16,i:14,m:4},
makka:{n:['Ümmül-Qura · Məkkə','Ümmü’l-Kurâ · Mekke','Umm al-Qura · Makkah','Умм аль-Кура · Мекка'],f:18.5,im:90},
misir:{n:['Misir','Mısır','Egypt','Египет'],f:19.5,i:17.5,d:{z:1}},
karaci:{n:['Karaçi · Pakistan, Hindistan','Karaçi · Pakistan, Hindistan','Karachi · Pakistan, India','Карачи · Пакистан, Индия'],f:18,i:18,d:{z:1},a:2},
isna:{n:['ISNA · Şimali Amerika','ISNA · Kuzey Amerika','ISNA · North America','ISNA · Северная Америка'],f:15,i:15,d:{z:1}},
ay:{n:['Moonsighting Committee','Moonsighting Committee','Moonsighting Committee','Moonsighting Committee'],f:18,i:18,d:{z:5,m:3}},
rusiya:{n:['Rusiya Müsəlmanları İdarəsi','Rusya Müslümanları İdaresi','Muslims of Russia Board','ДУМ · Россия'],f:16,i:15,a:2},
dubay:{n:['Dubay · BƏƏ','Dubai · BAE','Dubai · UAE','Дубай · ОАЭ'],f:18.2,i:18.2,d:{sr:-3,z:3,a:3,m:3}},
korfez:{n:['Körfəz ölkələri','Körfez ülkeleri','Gulf region','Страны Залива'],f:19.5,im:90},
kuveyt:{n:['Küveyt','Kuveyt','Kuwait','Кувейт'],f:18,i:17.5},
qatar:{n:['Qətər','Katar','Qatar','Катар'],f:18,im:90},
iordaniya:{n:['İordaniya','Ürdün','Jordan','Иордания'],f:18,i:18,mm:5},
merakes:{n:['Mərakeş','Fas','Morocco','Марокко'],f:19,i:17,d:{z:5,m:5}},
elcezair:{n:['Əlcəzair','Cezayir','Algeria','Алжир'],f:18,i:17},
tunis:{n:['Tunis','Tunus','Tunisia','Тунис'],f:18,i:18},
fransa:{n:['Fransa (12°)','Fransa (12°)','France (12°)','Франция (12°)'],f:12,i:12},
sinqapur:{n:['Sinqapur','Singapur','Singapore','Сингапур'],f:20,i:18,d:{z:1}},
malayziya:{n:['Malayziya (JAKIM)','Malezya (JAKIM)','Malaysia (JAKIM)','Малайзия (JAKIM)'],f:20,i:18},
indoneziya:{n:['İndoneziya (Kemenag)','Endonezya (Kemenag)','Indonesia (Kemenag)','Индонезия (Kemenag)'],f:20,i:18},
oz:{n:['Öz bucaqlarım','Kendi açılarım','My own angles','Свои углы']}};
const USUL_OLKE={AZ:'qmi',TR:'diyanet',IR:'tehran',SA:'makka',EG:'misir',PK:'karaci',IN:'karaci',BD:'karaci',AF:'karaci',US:'isna',CA:'isna',RU:'rusiya',AE:'dubay',KW:'kuveyt',QA:'qatar',JO:'iordaniya',MA:'merakes',DZ:'elcezair',TN:'tunis',FR:'fransa',SG:'sinqapur',MY:'malayziya',ID:'indoneziya',BH:'korfez',OM:'korfez',YE:'korfez'};
const NV=(()=>{
const R=Math.PI/180,sin=x=>Math.sin(x*R),cos=x=>Math.cos(x*R),tan=x=>Math.tan(x*R),mod=(a,b)=>(a%b+b)%b;
function gunes(jd){const n=jd-2451545,g=mod(357.529+.98560028*n,360),q=mod(280.459+.98564736*n,360),L=mod(q+1.915*sin(g)+.02*sin(2*g),360),e=23.439-3.6e-7*n;
 return{d:Math.asin(sin(e)*sin(L))/R,e:mod(q/15-mod(Math.atan2(cos(e)*sin(L),cos(L))/R/15,24)+12,24)-12}}
// p: {lat,lon,usul,oz:{f,i,m},asr,yuksek:'orta'|'yeddi'|'bucaq',d:{…istifadəçinin öz ± dəqiqələri}} → UTC millisaniyə
return function(y,mo,da,p){
 const M=p.usul==='oz'?{f:p.oz.f,i:p.oz.i,m:p.oz.m||undefined}:USUL[p.usul],lat=Math.max(-64,Math.min(64,p.lat)),T0=Date.UTC(y,mo-1,da),jd0=T0/864e5+2440587.5,D=M.d||{},U=p.d||{};
 const noon=t=>12-p.lon/15-gunes(jd0+t/24).e;
 const at=(a,yon,t)=>{for(let k=0;k<3;k++){const s=gunes(jd0+t/24),c=(sin(a)-sin(lat)*sin(s.d))/(cos(lat)*cos(s.d));if(c>1||c<-1)return NaN;t=noon(t)+yon*Math.acos(c)/R/15}return t};
 const z=noon(12-p.lon/15),asr=k=>{let t=z+4;for(let i=0;i<3;i++){const s=gunes(jd0+t/24);t=at(Math.atan(1/(k+tan(Math.abs(lat-s.d))))/R,1,t)}return t};
 const sr=at(-.833,-1,z-6),ss=at(-.833,1,z+6),gece=24-(ss-sr),pay=a=>gece*(p.yuksek==='orta'?.5:p.yuksek==='yeddi'?1/7:a/60);
 let f=at(-M.f,-1,z-7),i=M.im?NaN:at(-M.i,1,z+7);if(!(sr-f<=pay(M.f)))f=sr-pay(M.f);
 const ax=M.m?at(-M.m,1,z+6):ss+(M.mm||0)/60;if(M.im)i=ax+M.im/60;else if(!(i-ss<=pay(M.i)))i=ss+pay(M.i);
 const q=(t,k=0,u='')=>Math.round((T0+t*36e5)/6e4+k+(U[u]||0))*6e4,o={
 sub:q(f,0,'sub'),gun:q(sr,D.sr,'gun'),isr:q(at(5,-1,z-5)),ist:q(z,-10),zohr:q(z,D.z,'zohr'),asr1:q(asr(1),D.a,'asr'),asr2:q(asr(2),D.a,'asr'),isf:q(at(5,1,z+5)),bat:q(ss),ax:q(ax,D.m,'ax'),isa:q(i,0,'isa')};
 o.ims=o.sub-((M.ims||0)-(U.ims||0))*6e4;
 o.asr=p.asr===2?o.asr2:o.asr1;
 const s2=at(-M.f,-1,z-7);o.yari=q((ss+(sr+24-pay(M.f)*0-(sr-f)))/2); // gecə yarısı: gün batımı ilə sübhün ortası
 o.qutb=Math.abs(p.lat)>64;return o}})();
if(typeof module!=='undefined')module.exports={NV,USUL};
