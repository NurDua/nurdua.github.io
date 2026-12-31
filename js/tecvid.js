// Quran mətnini rəngləmə: Allah və Rəbb sözləri qırmızı, istəyə görə təcvid qaydaları.
// Qaydalar hərəkəli mətndən tapılır: k qalqalə, g ğunnə, x ixfa, i iqlab, d idğam (ğunnəli), l idğam (ğunnəsiz), m uzatma (4-5), M uzatma (6)
const Tecvid=(()=>{
 const H='[\\u064b-\\u0650\\u0652\\u0651\\u0670]*',NUN='(?:ن\\u0652?|[\\u0621-\\u064a]\\u0651?[\\u064b-\\u064d][اى]?)(?![\\u064b-\\u0651\\u0670])',D='(?: [\\u06d6-\\u06db۞])* ';
 // [ad, regex, hansı qrup rənglənir]
 const Q=[['M',/(?<!(?:^| )[وفبأ]|(?:^| )ك(?=\u064eال))\u064eا(?=[\u0621-\u064a]\u0651)|\u064fو(?=[\u0621-\u064a]\u0651)|\u0650ي(?=[\u0621-\u064a]\u0651)/g],
 ['m',/(?<=[\u064e-\u0650])(?<!ل[\u0651\u064e]{2})ه[\u064f\u0650](?=(?: [\u06d6-\u06dc])* [أإآ])/g],
 ['m',/(?:\u064e[اى]\u0670?|\u0670|\u064fو|\u0650ي)(?=[ءأؤئ])/g],
 ['m',/(?:\u064e[اى]\u0670?|\u0670|\u064fو?ا?|\u0650ي)(?=(?: [\u06d6-\u06dc])* [أإآ])/g,1],
 ['g',/[نم]\u0651[\u064b-\u0650\u0670]*/g],
 ['i',new RegExp(NUN+'(?='+D+'?ب)','g')],
 ['x',new RegExp(NUN+'(?='+D+'?[تثجدذزسشصضطظفقك])','g')],
 ['d',new RegExp(NUN+'(?='+D+'[ينمو])','g')],['l',new RegExp(NUN+'(?='+D+'[لر])','g')],
 ['x',/م\u0652?(?= ب)/g],['d',/م\u0652?(?= م)/g],
 ['k',/(?:ق\u0652(?!ك)|ط\u0652(?!ت)|ب\u0652(?! ب)|ج\u0652(?! ج)|د\u0652(?!(?: [\u06d6-\u06db])* ?[تد]))/g],['k',/[قطبجد]\u0651?[\u064b-\u0650]*(?=(?: ۩)?$)/g]];
 const RBX={'12:41':1,'12:42':1,'12:50':1,'12:23':1,'79:24':1}; // burada «rəbb» başqasına deyilir və ya mübahisəlidir
 const sade=w=>w.replace(/[\u064b-\u0655\u0670\u06d6-\u06ed]/g,'');
 const allah=b=>/^(?:[أوفبت]|آ|أب|وت)?(?:الله|لله)$|^اللهم$/.test(b),rebb=b=>/^[وفأ]?[لبك]?رب(?:ي|ك|كم|كما|نا|ه|ها|هم|هما)?$/.test(b);
 const esc=s=>s;
 function qayda(v){const n=v.length,r=Array(n).fill('');for(const[k,x,u]of Q){x.lastIndex=0;let m;while(m=x.exec(v)){if(!m[0]){x.lastIndex++;continue}if(u&&!/[اىوي\u0670]/.test(m[0]))continue;
   let a=m.index,b=a+m[0].length;if((k==='m'||k==='M')&&/[\u064e-\u0650]/.test(v[a]))a=a;for(let i=a;i<b;i++)if(!r[i])r[i]=k}}
  // hərəkə öz hərfindən ayrı rənglənməsin
  for(let i=1;i<n;i++)if(/[\u064b-\u0652\u0670]/.test(v[i])&&v[i-1]!==' ')if(r[i-1]&&!r[i])r[i]=r[i-1];return r}
 return{qayda,
 // v: ayə, s,a: surə və ayə, lz: Allah sözü qırmızı, tc: təcvid rəngi
 yaz(v,s,a,lz,tc){const r=tc?qayda(v):0;let i=0;return v.split(' ').map(w=>{const b=sade(w),o=i;i+=w.length+1;let h='';
   if(r){let j=0;while(j<w.length){const k=r[o+j];let e=j;while(e<w.length&&r[o+e]===k)e++;h+=k?`<b class="t${k}">${w.slice(j,e)}</b>`:w.slice(j,e);j=e}}else h=w;
   return lz&&(allah(b)&&!/يضلل/.test(b)||rebb(b)&&!RBX[s+':'+a])?`<em>${h}</em>`:h}).join(' ')},allah,rebb,sade}})();
if(typeof module!=='undefined')module.exports=Tecvid;
