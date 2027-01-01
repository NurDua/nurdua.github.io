// Temaların arxa səhnələri (İksiri Azamdakı kimi): iksir dolur, ağac yarpaqlayır, ulduzlar yanır. doldur(0…1)
const Sehne=(()=>{let qurulub='',p=0;const N=70,$$=s=>document.querySelectorAll(s);
 const rn=s=>()=>(s=(s*16807)%2147483647)/2147483647;
 function agac(){const rnd=rn(20261),B=[],P=[],f=x=>x.toFixed(1);
  const boy=(x,y,a,l,w,d)=>{const q=a+(rnd()-.5)*.5,mx=x+Math.cos(q)*l*.55,my=y+Math.sin(q)*l*.55,ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;B.push([`M${f(x)} ${f(y)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`,w]);
   if(d<4)for(const u of d<3?[.3,.55,.8,1]:[.7]){const v=1-u,g=rnd()<.5?-1:1;P.push([v*v*x+2*v*u*mx+u*u*ex,v*v*y+2*v*u*my+u*u*ey,a+(u===1&&!d?0:g*(.6+rnd()*.5))])}if(!d)return;
   const k=d===5?3:2;for(let i=0;i<k;i++){const o=k===3?(i-1)*.62:(i?1:-1)*(.34+rnd()*.24);boy(ex,ey,Math.max(-2.95,Math.min(-.2,a+o+(rnd()-.5)*.14)),l*(.72+rnd()*.12),w*.66,d-1)}};
  boy(200,560,-Math.PI/2,132,11,5);P.sort((a,b)=>b[1]-a[1]+(rnd()-.5)*160);const n=P.length/N,R=['#4b6647','#6f8a68','#8ea183','#5d7a57','#a3ad84'];
  return B.map(([d,w])=>`<path class="bud" d="${d}" stroke-width="${f(w)}"/>`).join('')+Array.from({length:N},(_,i)=>P[Math.floor(i*n)]).map(([x,y,a],i)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a*180/Math.PI+90)}) scale(${f(1.25+rnd()*.5)})"><g class="lf"><path fill="${i%9===8?'#c07f63':R[i%5]}" d="M0 0C9 -7 8 -20 0 -29C-8 -20 -9 -7 0 0Z"/></g></g>`).join('')}
 function goy(){const r=rn(777);return Array.from({length:N},(_,i)=>i%9===8?`<g transform="translate(${8+r()*344} ${8+r()*764})"><path class="u" d="M0-6L1.5-1.5L6 0L1.5 1.5L0 6L-1.5 1.5L-6 0L-1.5-1.5Z"/></g>`:`<circle class="u" cx="${8+r()*344}" cy="${8+r()*764}" r="${.9+r()*.9}"/>`).join('')}
 const yarpaq='M0 0C9 -7 8 -20 0 -29C-8 -20 -9 -7 0 0Z';
 function qur(t){if(qurulub===t)return;qurulub=t;const e=document.getElementById('sehne');
  e.innerHTML=t==='iksir'?'<div id="sea"><svg viewBox="0 0 1600 22" preserveAspectRatio="none"><path d="M0 11Q100-9 200 11T400 11T600 11T800 11T1000 11T1200 11T1400 11T1600 11V22H0Z"/></svg></div>'+[12,30,47,64,82].map((x,i)=>`<i class="qab" style="left:${x}%;animation-duration:${9+i*2.3}s;animation-delay:-${i*3}s"></i>`).join('')
  :t==='yarpaq'?`<svg id="agac" viewBox="0 0 400 560">${agac()}</svg>`+[8,49,88,64].map((x,i)=>`<svg class="dus" viewBox="-10 -31 20 32" style="left:${x}%;animation-duration:${19+i*3.3}s;animation-delay:-${i*6}s"><path fill="${['#8ea183','#6f8a68','#c9a58b'][i%3]}" d="${yarpaq}"/></svg>`).join('')
  :t==='gece'?`<svg id="ulduz" viewBox="0 0 360 780" preserveAspectRatio="xMidYMid slice">${goy()}</svg>`:'';doldur(p)}
 function doldur(x){p=Math.max(0,Math.min(1,x));const s=document.getElementById('sea');if(s)s.style.transform=`translateY(${92-90*p}%)`;const n=Math.round(p*N);for(const q of['#agac .lf','#ulduz .u'])$$(q).forEach((e,i)=>e.classList.toggle('on',i<n))}
 return{qur,doldur}})();
// Ana ekran kartlarının kiçik canlı naxışları
const NX={
tehecud:`<path class="qz" d="M38 12a17 17 0 1 0 13 26 14.500 14.500 0 1 1-13-26Z"/><path class="ucq qz" d="M49 13l1.200 3.300 3.300 1.200-3.300 1.200L49 22l-1.200-3.300-3.300-1.200 3.300-1.200Z"/><path d="M10 54h44"/>`,
sab:`<path d="M6 46h52"/><path class="qz" d="M20 46a12 12 0 0 1 24 0Z"/><path class="iq" d="M32 28v-7M18.500 33l-5-5M45.500 33l5-5M12 46"/><path d="M18 52h28M25 58h14"/>`,
nsonra:`<path d="M32 9c3 0 5.500 2.500 5.500 5.500S35 20 32 20s-5.500-2.500-5.500-5.500S29 9 32 9ZM32 20c-9 2-12 10-13 20h26c-1-10-4-18-13-20ZM12 54c3-9 9-14 20-14s17 5 20 14Z"/><path class="yn" d="M25 33h14"/>`,
vitr:`<path d="M12 55h40M17 55V31c0-9 9-12 15-20 6 8 15 11 15 20v24"/><path class="yn" d="M32 26c4 5 4.500 7 4.500 9a4.500 4.500 0 0 1-9 0c0-2 .5-4 4.500-9Z"/><path d="M32 26v-6"/>`,
sefer:`<path d="M10 54c10 0 8-10 18-10s8-12 18-12"/><path class="ucq" d="M46 32s-9-7.500-9-14.500a9 9 0 0 1 18 0c0 7-9 14.500-9 14.500Z"/><circle class="qz" cx="46" cy="17.500" r="3"/><circle cx="10" cy="54" r="2.600" class="qz"/>`,
salavat:`<g class="don">${Array.from({length:8},(_,i)=>`<ellipse cx="32" cy="18" rx="5.5" ry="12" transform="rotate(${i*45} 32 32)"/>`).join('')}</g><circle cx="32" cy="32" r="3.5" class="qz"/>`,
iksir:`<path d="M26 10h12M28 10v13L16 46a7 7 0 0 0 6 10h20a7 7 0 0 0 6-10L36 23V10"/><clipPath id="sq"><path d="M28 23 16 46a7 7 0 0 0 6 10h20a7 7 0 0 0 6-10L36 23Z"/></clipPath><g clip-path="url(#sq)" stroke="none"><path class="dalga" fill="#c4142f" d="M-20 40q6-4 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0V64H-20Z"/></g><circle cx="29" cy="47" r="1.5" class="kop"/><circle cx="36" cy="50" r="1.2" class="kop b"/>`,
kubra:`<path d="M14 54h36M18 54V40h28v14M18 40c0-10 8-13 14-21 6 8 14 11 14 21"/><path d="M32 19v-4" /><path class="qz" d="M34.5 3.2a5.6 5.6 0 1 0 3.4 8.6 4.7 4.7 0 1 1-3.4-8.6Z"/><path class="yn" d="M29 54v-6a3 3 0 0 1 6 0v6Z"/>`,
tesbih:`<g class="don y">${Array.from({length:14},(_,i)=>{const a=i*Math.PI/7;return`<circle cx="${(32+19*Math.sin(a)).toFixed(1)}" cy="${(30-19*Math.cos(a)).toFixed(1)}" r="3.2"${i?'':' class="qz"'}/>`}).join('')}</g><path d="M32 53v3m-2.5 5 2.5-5 2.5 5"/>`,
tovbe:`<path class="dam" d="M32 10c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15Z"/><ellipse class="hal" cx="32" cy="50" rx="8" ry="2.6"/><ellipse class="hal b" cx="32" cy="50" rx="8" ry="2.6"/>`,
rizq:`<path d="M12 55h40"/><path d="M32 55V28"/><g class="yp"><path d="M32 38c-12 1-16-6-16-14 10 0 16 4 16 14Z"/><path d="M32 30c0-10 6-15 17-15 0 10-6 15-17 15Z"/></g><circle class="qz ucq" cx="32" cy="13" r="2.5"/>`,
shifa:`<path class="ur" d="M32 52S12 40 12 26c0-7 5-11 10.5-11 4.3 0 7.5 2.3 9.5 6 2-3.7 5.2-6 9.5-6C47 15 52 19 52 26c0 14-20 26-20 26Z"/><path class="neb" d="M16 32h9l4-8 6 15 4-7h9"/>`,
ruqye:`<clipPath id="qlx"><path d="M32 9 50 16v15c0 12-8 20-18 25-10-5-18-13-18-25V16Z"/></clipPath><path d="M32 9 50 16v15c0 12-8 20-18 25-10-5-18-13-18-25V16Z"/><g clip-path="url(#qlx)"><path class="isq" d="M-6 64 14 0h12L6 64Z"/></g><path d="M25 32l5 5 10-11"/>`,
peygember:`<g class="yel"><path d="M32 6v7M25 18h14M26 18l-4 7v20l4 6h12l4-6V25l-4-7M32 13l6 5H26Z"/><path class="yn" d="M32 28c4 5 4.5 7 4.5 9a4.5 4.5 0 0 1-9 0c0-2 .5-4 4.5-9Z"/></g>`,
dualar:`<path d="M30 54c-9-1-15-7-16-17l-2-13a2.5 2.5 0 0 1 5-1l3 10M30 54V38L20 24M34 54c9-1 15-7 16-17l2-13a2.5 2.5 0 0 0-5-1l-3 10M34 54V38l10-14"/><circle class="qz ucq" cx="32" cy="26" r="2"/><circle class="qz ucq b" cx="27" cy="20" r="1.5"/><circle class="qz ucq c" cx="37" cy="18" r="1.5"/>`,
gun:`<path d="M8 48h48M12 48a20 20 0 0 1 40 0"/><g class="orb"><circle class="qz" cx="12" cy="48" r="5"/></g>`,
esma:`<g class="don"><rect x="17" y="17" width="30" height="30" rx="2"/><rect x="17" y="17" width="30" height="30" rx="2" transform="rotate(45 32 32)"/></g><circle class="yn" cx="32" cy="32" r="6"/>`,
elifba:`<path d="M9 24c0 14 8 18 23 18s23-4 23-18"/><circle class="qz hop" cx="32" cy="53" r="3.4"/><path d="M45 8v14"/><path class="yn2" d="M27 11l5-3 5 3"/>`,
quran:`<path d="M32 20C25 14 15 13 7 15v34c8-2 18-1 25 5 7-6 17-7 25-5V15c-8-2-18-1-25 5Zm0 0v34"/><path class="vrq" d="M32 20c4-5 11-7 18-7v33c-7 0-14 2-18 8"/><path class="iq" d="M32 10V3M22 11l-3-6M42 11l3-6"/>`};
const nx=k=>`<svg class="nx" viewBox="0 0 64 64" aria-hidden="true">${NX[k]}</svg>`;
