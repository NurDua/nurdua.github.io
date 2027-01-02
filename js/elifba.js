// Əlifba bölməsi: dərslər, hərf kartı, sınaq
let EL=null;const HF='اأإدذرزوى'; // özündən sonrakına bitişməyən hərflər
const sekl=h=>{const z='\u200d';return HF.includes(h)?[h,h,z+h,z+h]:[h,h+z,z+h+z,z+h]};
const sesD=q=>`<button class="dinle" data-soz="${q.join(',')}" aria-label="${t.oxut}">${ik('se',0,20)}</button>`;
const TCY=v=>Tecvid.yaz(v,0,0,1,1);
const misal=(x,r)=>`<div class="msl"><span lang="ar" dir="rtl">${r?TCY(x.ar):Tecvid.yaz(x.ar,0,0,1,0)}</span><small>${esc(x.o[st.l])}</small>${sesD(x.b?[...x.q,...x.b]:x.q)}</div>`;
const qisaH=h=>h==='ا'?'أ':h;
function harfKart(h){const x=EL.h.find(e=>e.h===h),l=st.l;return`<div class="hkart"><div class="hb" lang="ar">${h}</div><h3>${x.n[l]}${x.q?` <i>${t.qalin}</i>`:''}</h3><p>${x.s[l]}</p><div class="hsek">${sekl(h).map((s,i)=>`<span><b lang="ar">${s}</b>${t.sek[i]}</span>`).join('')}</div><div class="hsz"><span>${t.sozde}</span><b lang="ar" dir="rtl">${x.w.ar}</b><small>${esc(x.w.o[l])}</small>${sesD(x.w.q)}</div></div>`}
function dersIc(d){const l=st.l,k=d.k;
 if(k==='harf')return`<div id="hk">${harfKart(st.e.h||'ا')}</div><div class="hgrid" dir="rtl">${EL.h.map(x=>`<button data-harf="${x.h}" class="${x.q?'qln':''}" aria-pressed="${(st.e.h||'ا')===x.h}" lang="ar">${x.h}<small dir="ltr">${x.n[l]}</small></button>`).join('')}</div>`;
 if(k==='sekil')return`<div class="cdv skl"><table dir="rtl"><thead><tr>${t.sek.map(s=>`<th>${s}</th>`).join('')}</tr></thead><tbody>${EL.h.map(x=>`<tr>${sekl(x.h).map(s=>`<td lang="ar">${s}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 if(k==='oxsar')return d.g.map(g=>`<div class="oxs">${g.split(' ').map(h=>{const x=EL.h.find(e=>e.h===h);return`<div class="${x.q?'qln':''}"><b lang="ar">${h}</b><strong>${x.n[l]}</strong><small>${x.s[l]}</small>${sesD(x.w.q)}</div>`}).join('')}</div>`).join('');
 if(k==='hece'){const ten=d.i==='tenvin';return`<div class="hece" dir="rtl">${EL.h.filter(x=>x.h!=='ا'||d.i!=='med').map(x=>d.v.map(v=>`<span lang="ar">${(v[0]==='\u0650'||v[0]==='\u064d')&&x.h==='ا'?'إ':qisaH(x.h)}${ten&&x.h==='ا'&&v.length>1?v[0]:v}</span>`).join('')).join('')}</div><h3 class="qrup">${t.sozde}</h3><div class="mslr">${d.x.map(x=>misal(x)).join('')}</div>`}
 if(k==='misal')return`<div class="mslr">${d.x.map(x=>misal(x)).join('')}</div>`;
 if(k==='tecvid')return`${d.r?leg(d.r):''}<div class="mslr">${d.x.map(x=>misal(x,d.r)).join('')}</div>`;
 if(k==='vaqf')return`<div class="siy">${d.y.map(([s,m])=>`<div><span>${m[l]}</span><span class="vqf" lang="ar">${s==='۩'?s:'ـ'+s}</span></div>`).join('')}</div>`;
 if(k==='muq')return`<div class="mslr">${d.y.map(([a,s,v,o])=>`<div class="msl"><span lang="ar" dir="rtl">${a}</span><small>${o[l]}</small>${sesD([s,v,1,1])}</div>`).join('')}</div>`;
 return`<ul class="sira">${d.y.map(s=>`<li><button class="ses" style="text-align:left" data-tcs="${s}"><span><b>${surad(s)}</b><small>${E.s[s-1][5]} ${t.aye}</small></span><span class="sr" lang="ar" dir="rtl">${E.s[s-1][0]}</span></button></li>`).join('')}</ul>`}
const leg=k=>`<div class="leg">${[...k].map(x=>`<span><i class="n${x}"></i>${t.tcv[x]}</span>`).join('')}</div>`;
// ---- sınaq
let SN=null;const qar=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function sualYarat(){const p=qar(EL.h.slice()).slice(0,10);SN={n:0,d:0,s:p.map((x,i)=>{const k=i%3,yx={ب:'تثن',ت:'بثن',ث:'بتش',ج:'حخع',ح:'جخه',خ:'حجغ',د:'ذرض',ذ:'دزظ',ر:'زدو',ز:'رذس',س:'شصث',ش:'سثص',ص:'ضسط',ض:'صدظ',ط:'ظتص',ظ:'طذض',ع:'غاح',غ:'عخق',ف:'قغو',ق:'فكخ',ك:'لقا',ل:'اكن',م:'نهو',ن:'بتم',ه:'حمو',و:'رفم',ي:'بنت',ا:'لعد'}[x.h];return{x,k,v:qar([x,...[...yx].map(h=>EL.h.find(e=>e.h===h))]),s:k===1?sekl(x.h)[1+Math.floor(Math.random()*3)]:x.h}}),c:-1}}
function sinaq(){if(!SN)sualYarat();const l=st.l;Sehne.doldur(SN.d/10);
 if(SN.n>=SN.s.length){if(SN.d>(st.e.b||0)){st.e.b=SN.d;save()}return ust()+`<main style="text-align:center"><div class="bas" style="padding-top:12vh"><p>${t.oyun}</p><h2 style="font-size:46px">${SN.d} / 10</h2><p>${t.netice(SN.d,10)} · ${t.ens}: ${st.e.b||0}</p></div><button class="nav ireli" style="width:100%" data-sn="yeni">${t.tekrar}</button></main>`}
 const q=SN.s[SN.n],ok=SN.c>=0;return ust(`<span class="dug" style="color:var(--soft);padding:0 10px">${SN.n+1} / 10</span>`)+`<main class="${ok?'sakit':''}" style="text-align:center"><div class="xett"><i style="width:${10*(SN.n+(ok?1:0))}%"></i></div><h2 style="font-size:21px;margin-top:22px">${t.sual[q.k]}</h2>${q.k===2?`<p class="snq">${q.x.s[l]}</p>`:`<div class="hb bir" lang="ar">${q.s}</div>`}
 <div class="cvb">${q.v.map((x,i)=>`<button data-cv="${i}" ${ok?'disabled':''} class="${ok?(x===q.x?'dz':i===SN.c?'sv':''):''}"${q.k===2?' lang="ar"':''}>${q.k===2?x.h:x.n[l]}</button>`).join('')}</div>${ok?`<p class="bg1" role="status">${q.v[SN.c]===q.x?t.dogru:`${t.sehvc}: ${q.x.n[l]} ${q.x.h}`}</p><button class="nav ireli" style="width:100%;margin-top:14px" data-sn="nov">${t.nov}</button>`:''}</main>`}
function elifba(i){if(!EL||!E||!QM){Promise.all([EL||al('data/elifba.json'),E||al('data/esma.json'),QM||al('data/qm.json')]).then(([a,b,c])=>{EL=a;E=b;QM=c;ciz()}).catch(sehv);return gozle()}
 const e=st.e,n=EL.d.length,o=EL.d.filter(d=>e.d[d.i]).length;if(i==='oyun')return sinaq();Sehne.doldur(o/n);
 if(!i){const nv=EL.d.findIndex(d=>!e.d[d.i]),k=nv<0?0:nv;return ust()+`<main><div class="bas"><h2>${t.elifba}</h2><p>${t.elifbam}</p><div class="xett" style="margin-top:14px"><i style="width:${100*o/n}%"></i></div></div>
  <button class="ses gen dolu" style="text-align:left;width:100%" data-get="elifba/${k+1}"><span><small style="margin:0 0 2px">${o?t.davam:t.basla} · ${o} / ${n}</small><b>${EL.d[k].t[st.l]}</b></span>${nx('elifba')}</button><button class="ses gen" style="text-align:left;width:100%" data-sn="ac"><span><b style="font-size:18px">${t.oyun}</b><small>${e.b?`${t.ens}: ${e.b} / 10`:t.oyunm}</small></span>${ik('ir',0,22)}</button>
  <ul class="sira">${EL.d.map((d,j)=>`<li><a class="ses" href="#/elifba/${j+1}"><span class="no">${j+1}</span><span style="flex:1"><b>${d.t[st.l]}</b></span>${e.d[d.i]?'<span class="say tam">✓</span>':''}</a></li>`).join('')}</ul></main>`}
 const j=Math.max(1,Math.min(n,+i||1)),d=EL.d[j-1];return ust(`<span class="dug" style="color:var(--soft);padding:0 10px">${j} / ${n}</span>`)+`<main class="drs"><div class="bas"><h2>${d.t[st.l]}</h2><p>${d.m[st.l]}</p></div>${dersIc(d)}</main><div class="dib"><div><button class="nav" data-ders="${j-1}" ${j>1?'':'disabled'} aria-label="${t.geri}">${ik('ge',0,22)}</button><button class="nav ireli" data-oyr="${j}">${t.oyren}</button></div></div>`}
function elifbaBas(d){if(d.harf){st.e.h=d.harf;save();$('#hk').innerHTML=harfKart(d.harf);document.querySelectorAll('[data-harf]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.harf===d.harf));$('#hk').scrollIntoView({block:'nearest',behavior:'smooth'});return 1}
 if(d.soz){Ses.soz(d.soz.split(',').map(Number));return 1}if(d.ders){get('#/elifba/'+d.ders,1);return 1}
 if(d.oyr){const j=+d.oyr;st.e.d[EL.d[j-1].i]=1;save();navigator.vibrate?.(14);j<EL.d.length?get('#/elifba/'+(j+1),1):geri();return 1}
 if(d.tcs){st.q.tc=1;save();icmal++;get(`#/quran/${sehi(+d.tcs,1)}/${d.tcs*1000+1}`);return 1}
 if(d.sn==='ac'){SN=null;icmal++;get('#/elifba/oyun');return 1}if(d.sn==='yeni'){SN=null;ciz();return 1}if(d.sn==='nov'){SN.n++;SN.c=-1;ciz();return 1}
 if(d.cv){const q=SN.s[SN.n];SN.c=+d.cv;if(q.v[SN.c]===q.x){SN.d++;navigator.vibrate?.(14)}else navigator.vibrate?.([40,50,40]);ciz();return 1}}
