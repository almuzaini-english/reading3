{
const M=document.getElementById('m'),TOP=document.getElementById('top');
const $=(s,r=M)=>r.querySelector(s),$$=(s,r=M)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const U=n=>D.p[n-1],term=n=>n<7?1:2,TN={1:'الفصل الأول',2:'الفصل الثاني'};

/* saved on this device only */
const KEY='qiraa-sg3-v1',S={q:{},m:{},words:[],speed:1,rep:false,tr:false,b:{}};
const load=d=>{if(d&&typeof d==='object')for(const k in S)if(typeof d[k]===typeof S[k]&&Array.isArray(d[k])===Array.isArray(S[k])&&d[k]!==null)S[k]=d[k]};
let old=null;try{old=JSON.parse(localStorage.getItem(KEY));load(old)}catch(e){}
if(!(S.speed in [0,1,2,3]))S.speed=1;
/* best result of each level, as right answers out of 3; results saved by earlier versions of the page are converted, names are dropped */
if(old&&old.pl){const w=(old.pl[old.who]||{}).b||{};for(const u in w)for(const l of[1,2,3])if(w[u][l])(S.b[u]=S.b[u]||{})[l]=Math.min(3,Math.round(w[u][l]/(l*10)))}
for(const u in S.q)(S.b[u]=S.b[u]||{})[1]=Math.max(S.b[u][1]||0,Math.min(3,S.q[u]>>1));S.q={};S.m={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
if(old&&(old.pl||old.q))save();

const I={spk:'<path d="M3 9v6h4l5 5V4L7 9zm13.500 3a4.500 4.500 0 0 0-2.500-4v8a4.500 4.500 0 0 0 2.500-4zM14 3.200v2.100a7 7 0 0 1 0 13.400v2.100a9 9 0 0 0 0-17.600z"/>',play:'<path d="M7 4v16l13-8z"/>',pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>',next:'<path d="M5 4l10 8-10 8zM16 4h3v16h-3z"/>',prev:'<path d="M19 4L9 12l10 8zM5 4h3v16H5z"/>',x:'<path d="M19 6.400L17.600 5 12 10.600 6.400 5 5 6.400l5.600 5.600L5 17.600 6.400 19l5.600-5.600 5.600 5.600 1.400-1.400-5.600-5.600z"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ---- sound: short clips through Web Audio, whole passages through one <audio> ---- */
let AC=null,cur=null,tick=0,raf=0,urls={};const bufs={},files={},A=new Audio();A.preload='auto';
const RS=[.55,.7,.85,1],SN=['بطيء جدًا','بطيء','متوسط','طبيعي'];
const ac=()=>{if(!AC){const C=window.AudioContext||window.webkitAudioContext;try{AC=new C({sampleRate:24000})}catch(e){AC=new C()}}return AC};
const media=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}};
const bytes=f=>files[f]||(files[f]=fetch('audio/'+f).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{delete files[f];throw e}));
const buf=f=>bufs[f]||(bufs[f]=bytes(f).then(b=>new Promise((ok,no)=>ac().decodeAudioData(b.slice(0),ok,no))).catch(e=>{delete bufs[f];throw e}));
const warm=f=>{bytes(f).catch(()=>{})};
const stop=()=>{if(cur){try{cur.stop()}catch(e){}cur=null}},halt=()=>{if(!A.paused)A.pause()};
const wf=u=>`w${u}${D.v}.mp3`;
async function word(u,k,slow){const t=++tick;stop();halt();const p=U(u).m[(slow?'~':'')+k];if(!p)return;media();
  try{const c=ac();if(c.state!=='running')c.resume();const b=await buf(wf(u));if(t!==tick)return;const s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0,Math.max(0,p[0]-.03),p[1]+.09);cur=s}
  catch(e){toast('تعذّر تشغيل الصوت، تأكد من الاتصال ثم حاول مرة أخرى.')}}
function beep(ok){try{const c=ac(),t=c.currentTime;(ok?[660,880]:[220,175]).forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.type=ok?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.1);g.gain.linearRampToValueAtTime(.1,t+i*.1+.02);g.gain.linearRampToValueAtTime(.0001,t+i*.1+.14);o.connect(g).connect(c.destination);o.start(t+i*.1);o.stop(t+i*.1+.16)})}catch(e){}}
let tt;function toast(m){let e=document.getElementById('toast');if(!e){e=document.createElement('p');e.id='toast';e.setAttribute('role','status');e.style.cssText='position:fixed;inset:auto 16px 96px;margin:auto;max-width:420px;background:var(--ink);color:#fff;padding:12px 18px;border-radius:12px;text-align:center;font-weight:700;z-index:40';document.body.append(e)}e.textContent=m;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2800)}
/* ---- three levels of three questions ---- */
const LV={1:['المستوى 1','المستكشف','الجواب موجود في القطعة، ابحث عنه.'],2:['المستوى 2','المحلل','اربط الأفكار لتصل إلى الجواب.'],3:['المستوى 3','الخبير','فكّر واستنتج مما قرأت.']};
const bu=u=>S.b[u]||{},done=u=>[1,2,3].filter(l=>bu(u)[l]>=2).length;
const has=(w,u)=>S.words.some(x=>x.k===w&&x.u===u),keep=(k,w,ar,u)=>{if(!has(k,u)){S.words.unshift({k,w,ar,u});save()}};

/* ---- shell ---- */
let leave=null;
function view(html,tab){if(leave){leave();leave=null}tick++;stop();halt();M.innerHTML=html;scrollTo(0,0);for(const a of TOP.querySelectorAll('a'))a.getAttribute('href')===tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')}
/* one picture out of a vertical strip */
const pc=(f,i,n=10,c='')=>`<span class="pc${c?' '+c:''}" aria-hidden="true" style="background-image:url(img/${f}.webp);background-size:100% ${n}00%;background-position:0 ${(i*100/(n-1)).toFixed(3)}%"></span>`;
const title=(p,tag='h2')=>{const t=p.u===8?'Is Right, <em>Right?</em>':p.u===9?'Simple Ideas, <em>BIG Results</em>':esc(p.title);return`<${tag} class="tt t-${p.u}" lang="en">${t}</${tag}>`};

/* ---- home ---- */
const card=p=>{const u=p.u,n=done(u);
  return`<a class="card" href="#unit-${u}"><div class="mini p-${u}"${u===3?' style="background:#8cc7ea"':''}><img src="img/b-card${u}.webp" alt="" width="640" height="320" loading="lazy">${title(p,'span')}</div><div><span class="un">الوحدة ${u}</span><p class="ti">${p.ar}</p><small>صفحة ${p.pg} في الكتاب</small>${n?`<small class="d">أنجزت ${n} من 3 مستويات</small>`:''}</div></a>`};
function home(t){
  view(`<section class="hero"><div class="w"><h1>قطع القراءة</h1><p class="lvl">ثالث متوسط</p><p style="max-width:36em">القطع كما في كتابك. استمع بالسرعة التي تناسبك، واضغط أي كلمة لتسمعها وترى معناها، ثم اختبر فهمك بأسئلة من ثلاثة مستويات.</p></div></section>
  <div class="w">${[1,2].map(n=>`<section class="sem s${n}" id="t${n}"><div class="semh"><h2>${TN[n]}</h2><p>${n===1?'الوحدات 1 إلى 6':'الوحدات 7 إلى 12'}</p></div><div class="cards">${D.p.filter(p=>term(p.u)===n).map(card).join('')}</div></section>`).join('')}</div>`,t?'#term-'+t:'');
  if(t)document.getElementById('t'+t).scrollIntoView()}

const head=(p,on)=>`<div class="s${term(p.u)}"><header class="w uh"><a class="bk" href="#term-${term(p.u)}">${TN[term(p.u)]}</a><h1>الوحدة ${p.u}: ${p.ar}</h1><nav class="tabs" aria-label="أقسام الوحدة">${[['','القطعة'],['-quiz','التمارين'],['-words','أهم الكلمات']].map(x=>`<a href="#unit-${p.u}${x[0]}"${x[0]===on?' aria-current="page"':''}>${x[1]}</a>`).join('')}</nav></header>`;
const foot=(p,next)=>`<div class="w nav">${next}${p.u<12?`<a class="btn b2" href="#unit-${p.u+1}">الوحدة ${p.u+1}</a>`:''}</div></div>`;

/* ---- the passage, laid out like its book page ---- */
const tb=s=>`<button class="tb" data-t="${s}" aria-expanded="${S.tr}" aria-label="ترجمة الجملة ${s+1}">ع</button><span class="ar" lang="ar" data-r="${s}"${S.tr?'':' hidden'}>`;
function para(p,q,n){const[k,ix]=q;
  const en=ix.map(s=>`<span class="s" data-k="${s}">${p.S[s].w.map((w,j)=>`<i role="button" tabindex="0" data-j="${j}">${esc(w[0].replace('...','…'))}</i>`).join(' ').replace(/—<\/i> /g,'—</i><wbr>')}</span>\u2060${tb(s)}${esc(p.S[s].ar)}</span>`).join(' ');
  const T=k==='h'?'h3':'p',c=k==='i'?'it':k==='p'?'pa':'';
  return`<${T}${c?` class="${c}"`:''} lang="en">${n?`<b class="n" aria-hidden="true">${n}</b>`:''}${en}</${T}>`}
const FX={students:'أربعة طلاب جامعيين',riyadh:'خادم الحرمين الشريفين الملك سلمان بن عبدالعزيز',parade:'عرض عسكري',mount:'بيوت حجرية تراثية في الجبال',class:'معلم وطالب في درس العربية',village:'مجلس عربي ودلة قهوة',abha:'أبراج طينية في عسير',gorilla:'غوريلا تتسلق ناطحة سحاب في فيلم قديم',space:'مجسم مركبة فضائية',fountain:'نافورة جدة عند الغروب',triplets:'ثلاثة أطفال توائم',keys:'مفاتيح',london:'حافلة حمراء في شارع',bank:'محمد يونس',jobs:'محمد عبداللطيف جميل',phone:'شخص منزعج من مكالمة',hands:'الفنان الألماني ألبرخت دورر',tower:'برج المملكة في الرياض ليلًا',cool:'شابان يتحدثان',tomato:'',avocado:'',cocoa:'',pasta:'',brownies:'',guacamole:'',fish:'شابان سعوديان في حافلة'};
const FS={students:[900,553],riyadh:[900,798],parade:[746,498],tower:[895,594],mount:[779,320],class:[780,440],village:[767,510],abha:[600,815],gorilla:[894,688],space:[900,650],fountain:[900,454],triplets:[900,601],keys:[315,400],london:[874,636],bank:[374,555],jobs:[400,469],phone:[600,378],cool:[900,756],hands:[513,747],fish:[1100,578],tomato:[260,293],avocado:[260,195],cocoa:[260,139],pasta:[260,162],brownies:[260,170],guacamole:[260,190]};
const im=n=>`<img src="img/b-${n}.webp" alt="${FX[n]}" width="${FS[n][0]}" height="${FS[n][1]}">`;
const pie=(t,a)=>{let s=0;const P=a.map(([l,v,c],i)=>{const m=(s+v/2)/100*2*Math.PI,a0=s/100*2*Math.PI,a1=(s+=v)/100*2*Math.PI,x=(r,t)=>(125+r*Math.sin(t)).toFixed(1)+' '+(100-r*Math.cos(t)).toFixed(1);return`<path d="M125 100L${x(82,a0)}A82 82 0 ${v>50?1:0} 1 ${x(82,a1)}z" fill="${c}" stroke="#f7f8fa" stroke-width="2"/>`+l.split('|').map((y,z,q)=>`<text x="${(125+(v>10?50:88)*Math.sin(m)).toFixed(1)}" y="${(100-(v>10?50:88)*Math.cos(m)+4+(z-(q.length-1)/2)*14).toFixed(1)}" text-anchor="${v>10?'middle':'end'}" fill="#1c2230" font-size="12.500">${y}</text>`).join('')}).join('');return`<figure lang="en"><figcaption>${t}</figcaption><svg viewBox="0 0 240 200" role="img" aria-label="${t}">${P}</svg></figure>`};
const CH={pies:()=>`<div class="ch fr">${pie('Average Student Diet',[['Rice /|Noodles',50,'#f2c14e'],['Fried|Food',30,'#ef8f5f'],['Fruit',10,'#e98fa8'],['Vegetables',10,'#8fcf8a']])}${pie('Healthy Diet',[['Vegetables',36,'#8fcf8a'],['Fruit',30,'#e98fa8'],['Grains',18,'#f2c14e'],['Protein',16,'#8dbbe8']])}</div>`,
 graphs:()=>{const X=[60,130,200,270],Y=v=>170-(v-40)*2.4,L=[['Student 1','#1f6fb8',[50,70,87,84]],['Student 2','#b8461f',[60,72,92,89]],['Student 3','#157a50',[65,75,96,91]]];
  const g=[40,60,80,100].map(v=>`<path d="M40 ${Y(v)}H290" stroke="#d3dae4"/><text x="34" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join('');
  const b=[['< 30',30],['30',45],['60',15],['> 60',10]];
  return`<div class="ch"><figure lang="en"><figcaption>Sleep and Test Scores</figcaption><svg viewBox="0 0 300 236" role="img" aria-label="Sleep and test scores: scores are highest with 7 to 8 hours of sleep">${g}${L.map(l=>`<path d="M${l[2].map((v,i)=>X[i]+' '+Y(v)).join('L')}" fill="none" stroke="${l[1]}" stroke-width="2.500"/>${l[2].map((v,i)=>`<circle cx="${X[i]}" cy="${Y(v)}" r="4" fill="${l[1]}"/>`).join('')}`).join('')}${['< 4','5–6','7–8','> 8'].map((t,i)=>`<text x="${X[i]}" y="188" text-anchor="middle">${t}</text>`).join('')}<text x="165" y="206" text-anchor="middle">Hours of sleep</text>${L.map((l,i)=>`<circle cx="${30+i*90}" cy="224" r="5" fill="${l[1]}"/><text x="${39+i*90}" y="228">${l[0]}</text>`).join('')}</svg></figure>
  <figure lang="en"><figcaption>Student Exercise</figcaption><svg viewBox="0 0 300 236" role="img" aria-label="Student exercise: 45 percent of students exercise for 30 minutes a day">${[0,20,40].map(v=>`<path d="M40 ${180-v*3.4}H290" stroke="#d3dae4"/><text x="34" y="${184-v*3.4}" text-anchor="end">${v}%</text>`).join('')}${b.map((x,i)=>`<rect x="${56+i*60}" y="${180-x[1]*3.4}" width="38" height="${x[1]*3.4}" rx="3" fill="#1f6fb8"/><text x="${75+i*60}" y="${173-x[1]*3.4}" text-anchor="middle" font-weight="700">${x[1]}%</text><text x="${75+i*60}" y="198" text-anchor="middle">${x[0]}</text>`).join('')}<text x="165" y="218" text-anchor="middle">Minutes a day</text></svg></figure></div>`}};
function sheet(p){const u=p.u;let n=0;
  const ps=(r,num)=>r[2].map(q=>para(p,q,num&&q[0]==='p'?++n:0)).join('');
  const fg=r=>CH[r[1][0]]?CH[r[1][0]]():`<figure class="${r[1][1]||''}">${im(r[1][0])}${r[1][0]==='hands'?'<figcaption lang="en">German Artist Albrecht Dürer (1471–1528)</figcaption>':''}</figure>`;
  const flow=(R,num)=>R.map(r=>r[0]==='fig'?fg(r):ps(r,num)).join('');
  const R=p.R;let H='',B='';
  if(u===3){const c=[[],[],[]];let k=-1;for(const r of R){if(r[0]==='c')k++;if(!(r[0]==='c'&&!r[2].length))c[k].push(r)}H=`<div class="top3">${im('mount')}${title(p)}</div>`;B=`<div class="c3">${c.map(x=>`<div>${flow(x)}</div>`).join('')}</div>`}
  else if(u===4){H=title(p);const im4=k=>`<span class="bi" aria-hidden="true">${im(k)}</span>`;
    B=`<div class="blobs">${R.filter(r=>r[0]==='blob').map(r=>`<section class="blob ${r[1][0]}">${im4(r[1][0])}${ps(r)}</section>`).join('')}</div><div class="rec">${R.filter(r=>r[0]==='card').map(r=>`<section class="rc ${r[1][0]}">${im4(r[1][0])}${ps(r)}</section>`).join('')}</div>`}
  else if(u===6){H=`<figure>${im('fountain')}</figure><div class="hd">${title(p)}</div>`;B=`<div class="cols num">${flow(R,1)}</div>`}
  else if(u===7){H=`<div class="h7"><img src="img/b-keys.webp" alt="" width="315" height="400">${title(p)}</div>`;B=R.map(r=>r[0]==='fig'?fg(r):r[0]==='lines'?`<div class="ln">${r[2].map(q=>q[1].map(s=>para(p,['p',[s]])).join('')).join('')}</div>`:ps(r)).join('')}
  else if(u===8){H=`<div class="hd">${title(p)}</div>`;const a=R[0],cut=x=>ps([a[0],a[1],x]);B=`<div class="cols">${cut(a[2].slice(0,4))}<figure>${im('london')}</figure>${cut(a[2].slice(4))}</div>`}
  else if(u===10){const g=k=>R.find(r=>r[0]===k);H=`<div class="br" aria-hidden="true"><i></i><i></i><i></i></div>`;B=`<div class="g10"><div class="gh"><div>${title(p)}${ps(g('head'))}</div>${im('cool')}</div><div class="sd"><div class="sdb">${ps(g('side'))}<span class="add" aria-hidden="true">ADD</span></div><figure>${im('phone')}</figure></div><div class="rw">${g('rows')[2].map(q=>`<div class="r">${para(p,q)}</div>`).join('')}</div></div>`}
  else if(u===11){const nt=R.at(-1);H='';B=`<div class="fr11">${title(p)}<div class="orn" aria-hidden="true">❦</div><div class="cols">${flow(R.slice(0,-1))}</div><div class="nt">${ps(nt)}</div></div>`}
  else if(u===12){H=`<div class="h12"><div>${title(p)}</div>${im('fish')}</div>`;B=flow(R.slice(1))}
  else{H=title(p);B=flow(R,u===1||u===5||u===9)}
  return`<article class="sheet${S.tr?' all':''} p-${u}${[2,3,4,7,10,12].includes(u)?' sans':''}${[1,5,9].includes(u)?' num':''}">${H}${B}<div class="folio" lang="en"><b>${p.pg}</b><span>Unit ${u}</span><span>${esc(p.unit)}</span></div></article>`}

function passage(u){
  const p=U(u);warm(wf(u));let v=S.speed,si=0,one=false,loaded='',want=null,tok=0;
  view(`${head(p,'')}<p class="w hint">اضغط <b class="tb" aria-hidden="true">ع</b> بعد أي جملة لترى ترجمتها، واضغط أي كلمة لتسمعها.</p><div class="w pg">${sheet(p)}</div>${foot(p,`<a class="btn" href="#unit-${u}-quiz">تمارين القطعة</a>`)}
  <div class="ply"><div class="w"><div class="ctl"><button id="pv" aria-label="الجملة السابقة">${ic('prev')}</button><button class="main" id="pp" aria-label="تشغيل">${ic('play')}</button><button id="nx" aria-label="الجملة التالية">${ic('next')}</button></div><div class="seg" role="group" aria-label="سرعة القراءة">${SN.map((n,k)=>`<button data-v="${k}" aria-pressed="${k===v}">${n}</button>`).join('')}</div><label class="chk"><input type="checkbox" id="tr"${S.tr?' checked':''}>ترجمة كل الجمل</label><label class="chk"><input type="checkbox" id="rep"${S.rep?' checked':''}>توقف بعد كل جملة لأردد</label></div></div>`,'#term-'+term(u));
  const N=p.S.length,sen=[],ars=[];$$('.s').forEach(e=>sen[e.dataset.k]=e);$$('[data-r]').forEach(e=>ars[e.dataset.r]=e);
  const sp=sen.map(e=>$$('i',e)),pp=$('#pp'),pg=$('.pg'),ply=$('.ply');
  const off=k=>p.o[v][k],endOf=k=>off(k)+p.S[k].t.at(-1)/RS[v],fn=()=>`p${u}${p.a}-${v}.mp3`;
  const src=async()=>{const f=fn();if(loaded===f)return;if(!urls[f])urls[f]=URL.createObjectURL(new Blob([await bytes(f)],{type:'audio/mpeg'}));loaded=f;A.src=urls[f];await new Promise((ok,no)=>{A.onloadedmetadata=ok;A.onerror=no})};
  const ui=()=>{pp.innerHTML=ic(A.paused?'play':'pause');pp.setAttribute('aria-label',A.paused?'تشغيل':'إيقاف')};
  const show=(k,on)=>{ars[k].hidden=!on;ars[k].previousElementSibling.setAttribute('aria-expanded',on)};
  let lit=null,mk=-1;const light=e=>{if(e===lit)return;lit&&lit.classList.remove('c');lit=e;e&&e.classList.add('c')};
  const mark=k=>{for(const a of[sen,ars])a[mk]?.classList.remove('on'),a[k]?.classList.add('on');mk=k};
  const seen=k=>{const r=sen[k].getBoundingClientRect(),b=innerHeight-ply.offsetHeight;if(r.top<66||r.bottom>b-8)scrollBy({top:r.top-66-(b-66)*.22,behavior:calm?'auto':'smooth'})};
  const loop=()=>{cancelAnimationFrame(raf);if(A.paused)return;const t=A.currentTime;
    if((one||S.rep)&&t>endOf(si)+.12){A.pause();light(null);if(one)one=false;else si=si<N-1?si+1:0;return}
    let k=si;while(k<N-1&&t>=off(k+1)-.05)k++;if(k!==si){si=k;mark(k);seen(k)}
    const x=(t-off(k))*RS[v],ts=p.S[k].t;let q=0;while(q<sp[k].length-1&&x>=ts[q+1]-.03)q++;light(x>ts.at(-1)+.1?null:sp[k][q]);raf=requestAnimationFrame(loop)};
  A.onplay=()=>{ui();loop()};A.onpause=()=>{ui();cancelAnimationFrame(raf)};A.onended=()=>{ui();light(null);mark(-1);si=0;want=null};
  const go=async(k,frac)=>{const t=++tok;tick++;stop();si=k;mark(k);seen(k);media();
    try{await src();if(t!==tok||!pg.isConnected)return;A.currentTime=frac!=null?off(k)+frac/RS[v]:Math.max(0,off(k)-.04);await A.play()}catch(e){if(t===tok&&e.name!=='AbortError'){loaded='';toast(e.name==='NotAllowedError'?'الصوت جاهز، اضغط زر التشغيل مرة أخرى.':'تعذّر تشغيل الصوت، تأكد من الاتصال ثم حاول مرة أخرى.')}}};
  warm(fn());
  pp.onclick=()=>{one=false;pop();if(!A.paused){want=[si,Math.max(0,(A.currentTime-off(si))*RS[v])];A.pause()}else if(want&&want[0]===si){const w=want;want=null;go(...w)}else go(si)};
  $('#nx').onclick=()=>{want=null;one=false;pop();go(Math.min(N-1,si+1))};$('#pv').onclick=()=>{want=null;one=false;pop();go(Math.max(0,si-1))};
  $('#rep').onchange=e=>{S.rep=e.target.checked;save()};
  $('#tr').onchange=e=>{const top=sen.find(x=>x.getBoundingClientRect().bottom>70),y=top?.getBoundingClientRect().top;S.tr=e.target.checked;save();pop();$('.sheet').classList.toggle('all',S.tr);ars.forEach((a,k)=>show(k,S.tr));if(top)scrollBy(0,top.getBoundingClientRect().top-y)};
  $$('.seg button').forEach(b=>b.onclick=()=>{const was=!A.paused,at=Math.max(0,(A.currentTime-off(si))*RS[v]);A.pause();v=S.speed=+b.dataset.v;save();$$('.seg button').forEach(c=>c.setAttribute('aria-pressed',c===b));warm(fn());if(was)go(si,at)});
  /* word card */
  const pop=()=>{document.getElementById('pop')?.remove();$$('.s i.o').forEach(e=>e.classList.remove('o'))};
  const open=e=>{const k=+e.closest('.s').dataset.k,W=p.S[k].w,w=W[e.dataset.j],key=w[1],ar=p.g[key];pop();
    const grp=sp[k].filter((_,z)=>W[z][2]===w[2]);grp.forEach(x=>x.classList.add('o'));
    const label=W.filter(z=>z[2]===w[2]).map(z=>z[0]).join(' ').replace(/^["(]+|[.,!?:;)"—]+$/g,'');
    const d=document.createElement('div');d.id='pop';d.setAttribute('role','dialog');d.setAttribute('aria-label','معنى الكلمة');
    d.innerHTML=`<div class="en" lang="en">${esc(label)}</div><div class="m">${/[\u0600-\u06ff]/.test(ar)?esc(ar):`<span class="en">${esc(ar)}</span>`}</div><div class="bs"><button data-a="1">اسمع</button><button data-a="2">ببطء</button><button data-a="4">اقرأ الجملة</button><button data-a="5">ترجم الجملة</button><button data-a="3" class="wide">${has(key,u)?'محفوظة ✓':'احفظها'}</button></div>`;
    pg.append(d);const P=pg.getBoundingClientRect(),r=e.getBoundingClientRect(),h=d.offsetHeight,below=innerHeight-r.bottom-ply.offsetHeight>h+16;
    d.style.top=(below?r.bottom-P.top+10:r.top-P.top-h-10)+'px';d.style.left=Math.min(Math.max(8,r.left-P.left+r.width/2-d.offsetWidth/2),P.width-d.offsetWidth-8)+'px';
    d.onclick=x=>{const a=x.target.dataset.a;if(a==='1')word(u,key);if(a==='2')word(u,key,1);if(a==='3'){keep(key,label,ar,u);x.target.textContent='محفوظة ✓'}if(a==='4'){pop();want=null;one=true;go(k)}if(a==='5'){pop();show(k,true);const r=ars[k].getBoundingClientRect(),b=innerHeight-ply.offsetHeight-10;if(r.bottom>b)scrollBy({top:r.bottom-b,behavior:calm?'auto':'smooth'})}};
    want=null;word(u,key)};
  const sh=$('.sheet');sh.onclick=e=>{const t=e.target.closest('.tb');if(t){pop();show(+t.dataset.t,ars[t.dataset.t].hidden);return}const s=e.target.closest('.s i');if(s)open(s)};
  sh.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.s i')){e.preventDefault();open(e.target)}};
  const away=e=>{if(!e.target.closest('#pop,.s i'))pop()},key=e=>{if(e.key==='Escape')pop()};document.addEventListener('pointerdown',away);document.addEventListener('keydown',key);
  leave=()=>{tok++;halt();A.onplay=A.onpause=A.onended=null;A.removeAttribute('src');for(const f in urls)URL.revokeObjectURL(urls[f]);urls={};delete bufs[wf(u)];cancelAnimationFrame(raf);document.removeEventListener('pointerdown',away);document.removeEventListener('keydown',key)}}

/* ---- exercises: three levels, one question at a time, then matching ---- */
const YES=['أحسنت','إجابة ذكية','رائع','صحيح تمامًا','ممتاز'],NO=['قريب، حاول في السؤال التالي','لا بأس، اقرأ الدليل','ليست هذه، انظر إلى الدليل'];
const any=a=>a[Math.random()*a.length|0];
function quiz(u){
  const p=U(u);warm(wf(u));
  view(`${head(p,'-quiz')}<div class="w ex"><section><h2 style="margin-top:18px">تحدي القطعة</h2><p class="soft">ثلاثة مستويات، وكل مستوى أصعب من الذي قبله. ابدأ بأي مستوى تريده.</p><div id="qz"></div></section>
  <section style="margin-top:38px"><h2>طابق الكلمة بمعناها</h2><p class="soft">اضغط الكلمة، ثم اضغط معناها. في كل مرة 10 كلمات.</p><div class="seg" role="group" aria-label="لغة المعنى" style="margin-top:10px;width:max-content;max-width:100%"><button data-l="1" aria-pressed="true">المعنى بالعربي</button><button data-l="3" aria-pressed="false">المعنى بالإنجليزي</button></div><div id="mt"></div></section></div>${foot(p,`<a class="btn" href="#unit-${u}-words">أهم الكلمات</a>`)}`,'#term-'+term(u));
  const levels=()=>{$('#qz').innerHTML=`<div class="lvs">${[1,2,3].map(l=>{const g=bu(u)[l]||0;return`<button class="lv l${l}" data-v="${l}"><span>${LV[l][0]}</span><b>${LV[l][1]}</b><small>${LV[l][2]}</small>${g?`<em>أفضل نتيجة: ${g} من 3</em>`:''}</button>`}).join('')}</div>`;$$('.lv').forEach(b=>b.onclick=()=>play(+b.dataset.v))};
  const play=l=>{const Q=p.q.slice((l-1)*3,l*3);let k=0,ok=0;const dots=[0,0,0];
    const ask=()=>{const q=Q[k];$('#qz').innerHTML=`<div class="q l${l}"><div class="qt"><b>${LV[l][0]}: ${LV[l][1]}</b><span class="dots" aria-label="السؤال ${k+1} من 3">${dots.map((d,i)=>`<i class="${d===1?'y':d===2?'n':i===k?'c':''}"></i>`).join('')}</span></div><p class="qq" lang="en" tabindex="-1">${esc(q[0])}</p><p class="qa"><button data-t="1">ترجمة السؤال</button></p><div class="ops" lang="en">${shuf([2,3,4]).map(z=>`<button data-z="${z}">${esc(q[z])}</button>`).join('')}</div><div id="fb" role="status"></div></div>`;
      const b=$('.q');if(k||b.getBoundingClientRect().top<66||b.getBoundingClientRect().top>innerHeight*.6)b.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});
      b.onclick=e=>{const c=e.target.closest('button');if(!c||c.disabled)return;if(c.dataset.t){c.parentNode.textContent=q[1];return}if(!c.dataset.z)return;
        const y=c.dataset.z==='2';dots[k]=y?1:2;$$('.ops button',b).forEach(x=>{x.disabled=true;if(x.dataset.z==='2'){x.classList.add('y');x.textContent='✓ '+x.textContent}});if(y)ok++;else{c.classList.add('n');c.textContent='✗ '+c.textContent}beep(y);
        const s=p.S[q[5]];$('#fb').innerHTML=`<div class="ev"><b>${y?any(YES)+'!':any(NO)}</b><span>الدليل من القطعة:</span><span class="en" lang="en">${esc(s.w.map(w=>w[0]).join(' ').replace(/— /g,'—'))}</span><button data-s="1" class="lk">ترجمة الدليل</button></div><button class="btn" id="nq">${k<2?'السؤال التالي':'النتيجة'}</button>`;
        $('[data-s]').onclick=x=>{x.target.outerHTML=`<span>${esc(s.ar)}</span>`};
        $('#nq').onclick=()=>{if(++k<3)ask();else end()};const r=$('#nq').getBoundingClientRect();if(r.bottom>innerHeight-8)scrollBy({top:r.bottom-innerHeight+16,behavior:calm?'auto':'smooth'})}};
    const end=()=>{const b=S.b[u]=S.b[u]||{};b[l]=Math.max(b[l]||0,ok);save();const nx=l<3;
      $('#qz').innerHTML=`<div class="res l${l}"><b>${ok===3?'علامة كاملة!':ok===2?'عمل رائع!':ok?'بداية جيدة':'أعد قراءة القطعة وحاول من جديد'}</b><p>أجبت عن ${ok} من 3.</p><div class="bt">${nx?`<button class="btn" id="nl">${LV[l+1][0]}</button>`:''}<button class="btn b2" id="ag">أعد المستوى</button><button class="btn b2" id="al">كل المستويات</button></div></div>`;
      $('#nl')&&($('#nl').onclick=()=>play(l+1));$('#ag').onclick=()=>play(l);$('#al').onclick=levels;$('#qz').scrollIntoView({block:'nearest'})};
    ask()};
  levels();
  /* matching: two boards of five */
  let L=1,set=[],bd=0;
  const board=()=>{const it=set.slice(bd*5,bd*5+5);let sel=null,left=5;
    $('#mt').innerHTML=`<p style="font-weight:700;margin-top:14px">المجموعة ${bd+1} من 2</p><div class="mt"><div>${it.map((x,i)=>`<button class="l" lang="en" data-i="${i}" aria-pressed="false">${esc(x[0])}</button>`).join('')}</div><div>${shuf(it.map((x,i)=>i)).map(i=>`<button class="r${L===3?' en':''}" data-i="${i}" aria-pressed="false">${esc(it[i][L])}</button>`).join('')}</div></div><div id="mr" role="status"></div>`;
    $('.mt').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('y'))return;$$('.mt .n').forEach(x=>x.classList.remove('n'));
      if(b.classList.contains('l'))word(u,it[b.dataset.i][0].toLowerCase());
      if(!sel||sel.classList.contains('l')===b.classList.contains('l')){sel?.setAttribute('aria-pressed',false);sel=b;b.setAttribute('aria-pressed',true);return}
      sel.setAttribute('aria-pressed',false);const good=sel.dataset.i===b.dataset.i;if(b.classList.contains('r'))beep(good);
      if(good){[sel,b].forEach(x=>{x.classList.add('y');x.disabled=true});if(!--left){if(!bd){$('#mr').innerHTML='<div class="res"><b>ممتاز</b><button class="btn" id="mn">المجموعة الثانية</button></div>';$('#mn').onclick=()=>{bd=1;board()}}
        else{$('#mr').innerHTML=`<div class="res"><b>طابقت كل الكلمات</b><button class="btn b2" id="mn">أعد المطابقة</button></div>`;$('#mn').onclick=fresh}}}
      else[sel,b].forEach(x=>x.classList.add('n'));sel=null}};
  const fresh=()=>{if(L===1){const seen=new Set;set=shuf(p.l).filter(x=>!seen.has(x[1])&&seen.add(x[1])).slice(0,10)}else set=shuf(p.k);bd=0;board()};fresh();
  $$('[data-l]').forEach(b=>b.onclick=()=>{L=+b.dataset.l;$$('[data-l]').forEach(c=>c.setAttribute('aria-pressed',c===b));fresh()});
  leave=()=>{delete bufs[wf(u)]}}

/* ---- the word list of the passage ---- */
function keywords(u){
  const p=U(u);warm(wf(u));
  view(`${head(p,'-words')}<div class="w"><h2 style="margin-top:12px">قائمة كلمات القطعة</h2><p class="soft">${p.l.length} كلمة وعبارة. اضغط الكلمة لتسمعها.</p><label class="chk"><input type="checkbox" id="hm">أخفِ المعنى لأختبر نفسي</label>
  <ul class="ll">${p.l.map((x,i)=>`<li><button class="lw" data-a="${i}">${x.length>2?pc('l'+u,x[2],p.l.filter(y=>y.length>2).length):`<span class="pc no">${ic('spk')}</span>`}<span><span class="en" lang="en">${esc(x[0])}</span><span class="m">${esc(x[1])}</span></span></button><button class="sv" data-b="${i}" aria-label="احفظ ${esc(x[0])} في كلماتي" aria-pressed="${has(x[0].toLowerCase(),u)}">${has(x[0].toLowerCase(),u)?'✓':'+'}</button></li>`).join('')}</ul></div>${foot(p,`<a class="btn" href="#unit-${u}-quiz">التمارين</a>`)}`,'#term-'+term(u));
  const ll=$('.ll');$('#hm').onchange=e=>{ll.classList.toggle('hide',e.target.checked);$$('.see',ll).forEach(x=>x.classList.remove('see'))};
  ll.onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=p.l[b.dataset.a??b.dataset.b],k=x[0].toLowerCase();
    if(b.dataset.a){b.classList.add('see');word(u,k)}else{const i=S.words.findIndex(w=>w.k===k&&w.u===u);if(i<0)keep(k,x[0],x[1],u);else{S.words.splice(i,1);save()}b.textContent=i<0?'✓':'+';b.setAttribute('aria-pressed',i<0)}};
  leave=()=>{delete bufs[wf(u)]}}

function saved(){const W=S.words.filter(x=>U(x.u));
  view(`<section class="w" style="padding-block:28px"><h1>كلماتي</h1><p class="soft" style="margin-top:6px">${W.length?'الكلمات التي حفظتها على هذا الجهاز.':'لا توجد كلمات بعد. افتح قطعة، واضغط كلمة، ثم اختر «احفظها».'}</p>${W.length?'':'<a class="btn" style="margin-top:14px" href="#term-1">افتح قطعة</a>'}<ul class="wl">${W.map((x,i)=>`<li><button data-s="${i}" aria-label="اسمع ${esc(x.w)}">${ic('spk')}</button><div><span class="en" lang="en">${esc(x.w)}</span>${esc(x.ar)}</div><button data-d="${i}" aria-label="احذف ${esc(x.w)}">${ic('x')}</button></li>`).join('')}</ul></section>`,'#saved');
  $('.wl').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s)word(W[b.dataset.s].u,W[b.dataset.s].k);else{S.words.splice(S.words.indexOf(W[b.dataset.d]),1);save();saved()}}}

function route(){const a=location.hash.slice(1).split('-'),n=+a[1];
  if(a[0]==='unit'&&U(n))return a[2]==='quiz'?quiz(n):a[2]==='words'?keywords(n):passage(n);
  if(a[0]==='saved')return saved();home(a[0]==='term'&&(n===1||n===2)?n:0)}
addEventListener('hashchange',route);
/* tapping the term link again while already there */
TOP.onclick=e=>{const a=e.target.closest('a');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();route()}};
route();
}
