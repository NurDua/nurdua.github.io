// Quran qiraəti (Şərif Mustafa, Tareq Mohammad: archive.org, tam surə; o biri qarilər: everyayah.com, ayə-ayə) və söz-söz oxunuş (quran.com). Səslər saytda saxlanmır.
const QARI={Serif:'Şərif Mustafa',Tareq:'Tareq Mohammad',Alafasy_64kbps:'Mishary Alafasy',Husary_64kbps:'Mahmud Husary',Husary_Muallim_128kbps:'Husary (muallim)',Minshawy_Murattal_128kbps:'Minshawy',Abdul_Basit_Murattal_192kbps:'Abdul Basit','Abdurrahmaan_As-Sudais_192kbps':'As-Sudais',Maher_AlMuaiqly_64kbps:'Maher al-Muaiqly',Ghamadi_40kbps:'Saad al-Ghamidi'};
const TS={Serif:{},Tareq:{}}; // tam surə yazıları: surə → [ünvan, [ayələrin başladığı saniyə]]
const Ses=(()=>{const a=new Audio(),u3=n=>String(n).padStart(3,'0');let ayə=null,qalan=0,sozler=[],tam=null,atla=null,ad=null,xeta=()=>{},deyis=()=>{},bitdi=()=>{},adla=()=>{};
 const nov=new Audio();nov.preload='auto';
 a.preload='auto';const cal=()=>{const p=a.play();if(p)p.catch(e=>{if(e.name!=='AbortError'){dur();xeta()}})},gozle=v=>document.body.toggleAttribute('data-syk',v);
 let par=0;function dur(){a.pause();par=0;a.volume=1;ayə=null;sozler=[];tam=atla=null;gozle(false);if(ad){ad=null;adla(null)}deyis(null)}
 const get=x=>{atla=x;if(a.readyState){a.currentTime=x;atla=null}};
 a.addEventListener('loadedmetadata',()=>{if(atla!=null){a.currentTime=atla;atla=null}});
 a.addEventListener('waiting',()=>gozle(true));a.addEventListener('playing',()=>gozle(false));
 // tam surə yazısı: növbəti ayəyə çatanda ya təkrarla, ya da irəli keç
 a.addEventListener('timeupdate',()=>{if(!tam||!ayə||atla!=null||a.seeking)return;const v=ayə%1000;if(v<tam.length&&a.currentTime>=tam[v]-.12){if(--qalan>0)get(tam[v-1]);else bitdi(ayə)}});
 a.addEventListener('ended',()=>{if(ad)return adNov();if(sozler.length){a.src=sozler.shift();return cal()}if(!ayə)return;if(--qalan>0){get(tam?tam[ayə%1000-1]:0);return cal()}bitdi(ayə)});
 a.addEventListener('error',()=>{if(ayə||ad||a.dataset?.s){dur();xeta()}});
 // Allahın adları: 0 = "Allah" (quran.com, İxlas 2), 1–99 = archive.org
 const adU=i=>i?`https://archive.org/download/audio99allahnames/${String(i).padStart(2,'0')}.mp3`:'https://audio.qurancdn.com/wbw/112_002_001.mp3';
 function adNov(){if(!ad.h||ad.i>=99)return dur();setTimeout(()=>ad&&adOxu(ad.i+1,1),350)}
 function adOxu(i,h){if(ayə)dur();tam=null;sozler=[];ad={i,h};a.src=adU(i);a.defaultPlaybackRate=a.playbackRate=1;cal();adla(ad);if(h&&i<99)nov.src=adU(i+1)}
 return{set(x,d,b,n){xeta=x;deyis=d;bitdi=b;adla=n},dur,get k(){return ayə},get ad(){return ad},get fasile(){return!!(ayə||ad)&&a.paused},adOxu,
 oxu(k,q,suret,tekrar){if(ad)dur();const s=Math.floor(k/1000),v=k%1000;qalan=tekrar;sozler=[];
  if(TS[q]){const[u,z]=TS[q][s],bas=v===1?0:z[v-1],davam=tam===z&&ayə&&!a.paused&&!a.ended&&Math.abs(a.currentTime-z[v-1])<.6;ayə=k;tam=z;if(!davam){if(a.src!==u)a.src=u;get(bas)}a.defaultPlaybackRate=a.playbackRate=suret;if(!davam)cal();return deyis(k)}
  const u=x=>`https://everyayah.com/data/${q}/${x}.mp3`,m=u(u3(s)+u3(v)),b=v===1&&s!==1&&s!==9;ayə=k;tam=atla=null;sozler=b?[m]:[];a.src=b?u('001001'):m; /* surə başında bismillah */a.defaultPlaybackRate=a.playbackRate=suret;cal();deyis(k)},
 suret(x){a.defaultPlaybackRate=a.playbackRate=x},pauza(){if(a.paused)cal();else a.pause();ad?adla(ad):deyis(ayə)},
 // sözlər birləşik oxunanda (huvallahu, nârullâhi, min şərri…) ayə qiraətindən həmin parça çalınır: b..e saniyə
 // vaxtlar: github.com/cpfair/quran-align (CC BY 4.0)
 parca(s,v,b,e){dur();a.src=`https://everyayah.com/data/Husary_Muallim_128kbps/${u3(s)}${u3(v)}.mp3`;a.defaultPlaybackRate=a.playbackRate=1;atla=b;const z=par=Symbol();
  const bax=()=>{if(par!==z)return;const q=e-a.currentTime;if(atla==null&&!a.seeking&&q<.07)a.volume=Math.max(0,Math.min(1,q/.07));if(atla==null&&q<=0){a.pause();a.volume=1;par=0;return}setTimeout(bax,12)};cal();bax()},
 soz([s,v,i,n,b,e]){if(e)return this.parca(s,v,b,e);if(ayə||ad||par)dur();tam=null;sozler=Array.from({length:n},(_,j)=>`https://audio.qurancdn.com/wbw/${u3(s)}_${u3(v)}_${u3(i+j)}.mp3`);a.dataset.s=1;a.src=sozler.shift();a.playbackRate=1;cal()}}})();
