// Canlı ikon: şəkilin qatları 3D məkanda. Tətbiq açılanda kitab açılır, nur qalxır, ay doğur.
const Canli=(()=>{
  const S='ikon/',zr=[[-31,0,2.6,3],[-22,.7,3.1,4],[-13,1.5,2.4,3],[-5,.3,2.9,5],[4,1.1,2.5,3],[11,.5,3.2,4],[19,1.8,2.7,3],[28,.9,3,4]];
  // c: açılış (bağlı kitabdan başlayır)
  const html=c=>`<div class="cn${c?' cna':''}" aria-hidden="true"><div class="cnd"><i class="cnh"></i><img class="cnn" src="${S}n.webp" alt=""><i class="cnk cns"></i><i class="cnk cng"></i><img class="cny" src="${S}a.webp" alt="">${zr.map(([x,d,s,r])=>`<b style="--x:${x}%;--d:${d}s;--s:${s}s;--r:${r}px"></b>`).join('')}</div></div>`;
  return{html}})();
window.ACILIR=!!(window.Tetbiq||matchMedia('(display-mode:standalone)').matches);
if(ACILIR){
  const a=document.createElement('div');a.id='acl';a.innerHTML=Canli.html(1)+'<h1>Nur Dua</h1>';document.body.append(a);
  const bit=()=>{if(!ACILIR)return;ACILIR=false;if(typeof tema==='function')tema();a.classList.add('son');setTimeout(()=>a.remove(),450)};
  a.addEventListener('click',bit);
  setTimeout(bit,matchMedia('(prefers-reduced-motion:reduce)').matches?700:2100);
}
