/* Qamar (Lulu) and the Star Islands — game layer (3D, UI, story, economy, ads). */
{
document.documentElement.lang='ar';document.documentElement.dir='rtl';
const C=window.LuluCore,LD=window.LEVEL_DATA,$=id=>document.getElementById(id);
const VERSION='1.1';

/* ================= DATA ================= */
const WORLDS=[
 {name:'جزر الجليد',sub:'تزحلق واجمع شظايا النجوم',sky:['#1b2a6b','#2f7fc0','#7fdbe6'],tile:[0xe2f8ff,0xc2ebf9],rock:0x8a93cc,cap:0xffffff,base:[0x5b55a3,0x4a4590],deco:'snow',part:[0xffffff,-.7,.1],root:262},
 {name:'صحراء الكثبان',sub:'الرمل الذهبي يوقفك في نص الطريق',sky:['#6a2a5a','#e0704a','#ffd08a'],tile:[0xfff3da,0xf7e3bd],rock:0xd27b4b,cap:0xf0a060,base:[0xa8523a,0x8f4330],deco:'cactus',part:[0xffe2a8,.15,.08],root:233},
 {name:'الغابة المقفلة',sub:'خذ المفتاح عشان تنفتح البوابات',sky:['#0f3d3a','#2c8a6a','#b8edb0'],tile:[0xe2f7d6,0xcbeebc],rock:0x7a6650,cap:0x5fc46e,base:[0x5a4535,0x4a382b],deco:'tree',part:[0xe4ff8a,.12,.12],root:247},
 {name:'كهوف البلّور',sub:'البوابات السحرية تنقلك لأختها',sky:['#0e0a2a','#2e2070','#6a4fc0'],tile:[0xcfe9ff,0xb3d9fb],rock:0x4a4180,cap:0x8f80ff,base:[0x2c2557,0x231d47],deco:'crystal',part:[0xa8ecff,.1,.12],root:220},
 {name:'جبل البركان',sub:'البلاط المشقوق ينكسر بعد ما تطلع منه',sky:['#1e0707','#7a1e12','#ff8a3e'],tile:[0x6a6570,0x5a5560],rock:0x2f2b33,cap:0xff6a1a,base:[0x6a2416,0x521b10],deco:'lava',part:[0xffa040,.8,.1],root:196},
 {name:'قلعة الضباب',sub:'الأسهم تغيّر اتجاهك غصب عنك',sky:['#23243f','#5a5a8a','#c9c3e6'],tile:[0xeeeaf8,0xdad5ec],rock:0x6d6a8c,cap:0x8f8bb0,base:[0x4a4766,0x3c3956],deco:'tower',part:[0xffffff,.05,.14],root:208}
];
const SKINS=[
 {id:'pearl',name:'اللؤلؤي',c:0xfff2f7,price:0},
 {id:'sunny',name:'الشمسي',c:0xffd85a,price:150},
 {id:'mint',name:'النعناعي',c:0x9df2cf,price:150},
 {id:'berry',name:'التوتي',c:0xff6fae,price:250},
 {id:'ocean',name:'البحري',c:0x6cc0ff,price:250},
 {id:'leaf',name:'ورقة الغابة',c:0xc8f5a0,hat:'leaf',price:400},
 {id:'ninja',name:'البطل',c:0xffe9d6,hat:'band',price:500},
 {id:'night',name:'الليلي',c:0x5a5fc8,glow:1,price:600},
 {id:'king',name:'الملك',c:0xfff2f7,hat:'crown',price:800},
 {id:'star',name:'النجمي',c:0xffe9a0,hat:'halo',glow:1,price:1000},
 {id:'fog',name:'ضبابي',c:0x9a8fd0,hat:'crown',glow:1,price:0,iap:1}
];
const CHARS={
 lulu:{n:'قمر',c:'#ff8a3d'},suha:{n:'غرس',c:'#e0a800'},shell:{n:'جدّو صدف',c:'#3f9a5a'},fog:{n:'ملك الضباب',c:'#6a4fc0'}
};
const STORY={
 pro:[['suha','قمر! قمر! اصحى بسرعة!'],['lulu','هاه؟ غرس؟ ليش الدنيا مظلمة كذا؟'],['shell','ملك الضباب كسر منارة النجوم يا صغيري، ونثر شظاياها على الجزر الست.'],['shell','بدون نور المنارة، بيغطي الضباب كل الجزر… للأبد.'],['lulu','طيب وش أقدر أسوي؟ أنا مجرد قمر صغير!'],['suha','انت تتزحلق أسرع من أي أحد! اجمع الشظايا في كل جزيرة، وبعدها ادخل البوابة.'],['shell','وإذا علقت، اضغط زر المصباح وأنا أساعدك. عندي خبرة ثلاثمية سنة في الألغاز!']],
 s1:[['suha','وصلنا الصحراء! شايف البقع الذهبية؟ هذا رمل ناعم.'],['suha','إذا مريت عليه بتوقف مكانك على طول. استغله عشان توقف وين تبي!'],['fog','هههه… ما بتوصل للمنارة أبد يا قمر الصغير!']],
 s2:[['shell','الغابة المقفلة… ملك الضباب قفل بواباتها الخشبية.'],['suha','دوّر على المفتاح الذهبي، أول ما تاخذه تنفتح كل البوابات!']],
 s3:[['lulu','واو! الكهف كله يلمع!'],['shell','الدوائر الملونة بوابات سحرية. ادخل وحدة، تطلع من أختها اللي بنفس اللون.'],['suha','وتكمل تتزحلق بنفس الاتجاه، فانتبه وين بتطلع!']],
 s4:[['lulu','حار! حار! حار!'],['suha','انتبه! البلاط المشقوق ينكسر أول ما تطلع منه، وما تقدر ترجع عليه.'],['fog','البركان بيذوّبك قبل لا توصل لي!']],
 s5:[['shell','هذي قلعة ملك الضباب… آخر محطة.'],['suha','الأسهم على الأرض تلفّك غصب عنك. فكّر قبل لا تتحرك!'],['fog','تعال يا قمر… أنا أنتظرك.']],
 e0:[['shell','أحسنت! أول جزء من المنارة رجع يلمع.'],['lulu','حسّيت بالدفا! يلا للجزيرة الجاية!']],
 e1:[['fog','مستحيل! كيف عديت الرمال؟!'],['lulu','بالتفكير، يا ملك الضباب!']],
 e2:[['suha','المفاتيح ما عادت تخوفنا!'],['shell','باقي ثلاث جزر. أنا فخور فيك يا قمر.']],
 e3:[['lulu','دخت من كثر البوابات… بس جمعناها!'],['fog','استمتع بنصرك الصغير… البركان ينتظرك.']],
 e4:[['shell','نجوت من البركان! ما بقى إلا القلعة.'],['lulu','جاهز! خلنا نخلص القصة.']],
 e5:[['fog','لا… لا! النور قوي!'],['lulu','ليش تكره النور يا ملك الضباب؟'],['fog','…لأني كنت وحيد في الظلام. محد كان يجي يلعب معي.'],['lulu','خلاص! من اليوم انت صاحبنا. تعال العب معنا في الجزر!'],['shell','المنارة رجعت تلمع… وصار عندنا صديق جديد.'],['suha','بس… شايفين الضوء الغريب ورا البحر؟ شكلها مغامرة جديدة!']]
};
const TIPS={'0-0':'اسحب بإصبعك في أي اتجاه، وبتتزحلق لين تصدم صخرة','0-1':'اجمع شظية النجمة، بعدها تنفتح البوابة','0-2':'انتبه! الحواف المفتوحة تطيّحك','1-0':'الرمل الذهبي يوقفك مكانك','2-0':'خذ المفتاح، وتنفتح كل البوابات الخشبية','3-0':'ادخل الدائرة، وتطلع من أختها بنفس اللون','4-0':'البلاط المشقوق ينكسر بعد ما تطلع منه','5-0':'السهم يغيّر اتجاهك وانت تتزحلق'};

/* ================= ACCESS CODE (test link lock) =================
   Testers need a 6-digit code. Two codes are valid at any time:
   a daily code (ends at midnight) and a weekly code (ends Friday night).
   The owner of the claude.ai page is let in automatically and sees the codes in Settings.
   Fixed codes of your choice go in EXTRA, e.g. {code:'246810',until:'2027-01-31'}.
   Change SECRET to make every old code stop working. Not used in the store app.
   Outside claude.ai the owner opens the codes by tapping the version line in Settings 5 times and typing the owner PIN (stored only as pinHash). */
/* app:true -> the Android test app is locked too. Set app:false for the Google Play release build. */
const ACCESS={on:true,app:true,secret:'e9e849b2eff8901a',pinHash:2594798995,extra:[]};
/* ================= SAVE ================= */
const DEF={coins:60,best:{},hints:3,skin:'pearl',owned:['pearl'],sound:true,amb:true,vib:true,pad:null,noAds:false,day:'',streak:0,daily:{},seen:{},ads:{d:'',n:0},wins:0};
let S=JSON.parse(JSON.stringify(DEF));
function loadSave(d){
  let j=d&&d.S;
  if(!j){try{j=JSON.parse(localStorage.getItem('lulu.save')||'null');}catch(e){}}
  if(j)S=Object.assign(JSON.parse(JSON.stringify(DEF)),j);
  if(S.pad===null)S.pad=matchMedia('(pointer:fine)').matches;
}
const save=()=>{try{localStorage.setItem('lulu.save',JSON.stringify(S));}catch(e){}};
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dstr(new Date());
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d);};
const K=(w,l)=>w+'-'+l;
const stars=(w,l)=>S.best[K(w,l)]||0;
const unlocked=(w,l)=>l===0?(w===0||stars(w-1,LD[w-1].length-1)>0):stars(w,l-1)>0;
const wStars=w=>LD[w].reduce((a,_,l)=>a+stars(w,l),0);
const totalLevels=LD.reduce((a,w)=>a+w.length,0);
function nextLevel(){for(let w=0;w<LD.length;w++)for(let l=0;l<LD[w].length;l++)if(!stars(w,l)&&unlocked(w,l))return [w,l];return [LD.length-1,LD[LD.length-1].length-1];}

/* ================= AUDIO ================= */
let ac=null,theme=0;
function initAudio(){audioOn=true;if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}updateAmb();}
/* world ambience (nature sounds per world, see ambience.js) — replaces background music */
const amb=window.LuluAmbience?new LuluAmbience():null;let audioOn=false;
if(amb)amb.vol=.55;
function updateAmb(){if(!amb)return;const locked=!$('lock').classList.contains('hide'),inAd=!$('ad').classList.contains('hide');
  if(!audioOn||!S.amb||locked||inAd||document.hidden)amb.stop();else amb.play(theme);}
document.addEventListener('visibilitychange',()=>updateAmb());
function tone(f,d,type,vol,slide){if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.15,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05);}catch(e){}}
const sfx={
  slide:()=>S.sound&&tone(320,.12,'sine',.07,1.6),
  bump:()=>S.sound&&tone(130,.09,'triangle',.12),
  gem:n=>S.sound&&(tone(880+n*110,.16,'sine',.14),setTimeout(()=>tone(1320+n*110,.2,'sine',.08),60)),
  open:()=>S.sound&&[0,4,7,12].forEach((n,i)=>setTimeout(()=>tone(660*Math.pow(2,n/12),.25,'sine',.1),i*70)),
  key:()=>S.sound&&(tone(1200,.1,'square',.06),setTimeout(()=>tone(1600,.18,'square',.05),80)),
  gate:()=>S.sound&&tone(110,.35,'sawtooth',.06,.5),
  tp:()=>S.sound&&tone(500,.3,'sine',.12,3),
  crack:()=>S.sound&&tone(200,.18,'square',.06,.3),
  sand:()=>S.sound&&tone(170,.08,'triangle',.1),
  turn:()=>S.sound&&tone(700,.07,'triangle',.08),
  fall:()=>S.sound&&tone(500,.6,'sine',.14,.15),
  win:()=>S.sound&&[0,4,7,12,16].forEach((n,i)=>setTimeout(()=>tone(523*Math.pow(2,n/12),.35,'triangle',.12),i*90)),
  click:()=>S.sound&&tone(600,.05,'sine',.06),
  coin:()=>S.sound&&[0,7].forEach((n,i)=>setTimeout(()=>tone(1046*Math.pow(2,n/12),.15,'square',.05),i*70))
};
const buzz=ms=>{if(S.vib&&navigator.vibrate)try{navigator.vibrate(ms);}catch(e){}};

/* ================= PORTRAITS (SVG) ================= */
const hex=n=>'#'+n.toString(16).padStart(6,'0');
function luluSVG(skin){
  const s=skin||SKINS[0],c=hex(s.c);let hat='';
  if(s.hat==='crown')hat='<path d="M36 30l6-18 10 12 8-16 8 16 10-12 6 18z" fill="#ffc83d" stroke="#d49a00" stroke-width="2"/><circle cx="60" cy="22" r="3.5" fill="#ff4f8b"/>';
  else if(s.hat==='leaf')hat='<path d="M60 26c-4-14 6-24 22-22-2 14-10 22-22 22z" fill="#5fc46e"/><path d="M60 26c6-6 12-12 20-20" stroke="#3a8a48" stroke-width="2" fill="none"/>';
  else if(s.hat==='band')hat='<path d="M18 46c20-10 64-10 84 0v10c-20-8-64-8-84 0z" fill="#e8384f"/><path d="M100 48l14-6-4 12z" fill="#e8384f"/>';
  else if(s.hat==='halo')hat='<ellipse cx="60" cy="14" rx="24" ry="6" fill="none" stroke="#ffd23f" stroke-width="5"/>';
  else hat='<path d="M60 26c0-8 2-12 6-16" stroke="#4fae6a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M67 2l2.4 5 5.4.7-4 3.7 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.7 5.4-.7z" fill="#ffd23f"/>';
  return `<defs><radialGradient id="pg${s.id}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".75"/></radialGradient></defs>
  <ellipse cx="60" cy="112" rx="32" ry="6" fill="#000" opacity=".15"/>${s.hat==='halo'?'':hat}
  <circle cx="60" cy="68" r="42" fill="url(#pg${s.id})" stroke="rgba(0,0,0,.08)" stroke-width="2"/>${s.hat==='band'?hat:''}
  <ellipse cx="46" cy="64" rx="8.5" ry="11" fill="#23214f"/><ellipse cx="74" cy="64" rx="8.5" ry="11" fill="#23214f"/>
  <circle cx="49" cy="60" r="3.2" fill="#fff"/><circle cx="77" cy="60" r="3.2" fill="#fff"/>
  <ellipse cx="36" cy="80" rx="7" ry="4" fill="#ff8fb8" opacity=".75"/><ellipse cx="84" cy="80" rx="7" ry="4" fill="#ff8fb8" opacity=".75"/>
  <path d="M53 82q7 7 14 0" stroke="#23214f" stroke-width="3" fill="none" stroke-linecap="round"/>${s.hat==='halo'?hat:''}`;
}
const POR={
 lulu:()=>luluSVG(SKINS.find(k=>k.id===S.skin)),
 suha:()=>`<defs><radialGradient id="sg"><stop offset="0" stop-color="#fff7a0"/><stop offset=".5" stop-color="#ffd23f" stop-opacity=".8"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs>
  <circle cx="74" cy="86" r="34" fill="url(#sg)"/><ellipse cx="40" cy="50" rx="22" ry="12" fill="#d6f4ff" opacity=".8" transform="rotate(-30 40 50)"/><ellipse cx="82" cy="46" rx="22" ry="12" fill="#d6f4ff" opacity=".8" transform="rotate(25 82 46)"/>
  <ellipse cx="72" cy="84" rx="16" ry="18" fill="#ffe45c"/><circle cx="56" cy="62" r="24" fill="#6a5fc0"/>
  <path d="M46 40q-8-20-18-22M64 40q6-20 16-22" stroke="#4a3f90" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="28" cy="18" r="4" fill="#ffe45c"/><circle cx="80" cy="18" r="4" fill="#ffe45c"/>
  <circle cx="48" cy="60" r="7" fill="#fff"/><circle cx="66" cy="60" r="7" fill="#fff"/><circle cx="49" cy="61" r="4" fill="#23214f"/><circle cx="67" cy="61" r="4" fill="#23214f"/>
  <path d="M51 72q6 5 12 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="42" cy="70" rx="4" ry="2.5" fill="#ff8fb8"/><ellipse cx="72" cy="70" rx="4" ry="2.5" fill="#ff8fb8"/>`,
 shell:()=>`<path d="M14 92a46 40 0 0 1 92 0z" fill="#4f9a5a"/><path d="M30 92l8-24h20l8 24M58 68l10-20h18l8 20M38 68l8-20" stroke="#2f6a3a" stroke-width="3" fill="none"/>
  <circle cx="60" cy="56" r="28" fill="#9fd89a"/><path d="M40 40q8-8 16-2M64 38q8-6 16 2" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
  <circle cx="49" cy="54" r="9" fill="#fff" stroke="#6b4a2a" stroke-width="3"/><circle cx="71" cy="54" r="9" fill="#fff" stroke="#6b4a2a" stroke-width="3"/><path d="M58 54h4" stroke="#6b4a2a" stroke-width="3"/>
  <circle cx="50" cy="55" r="3.5" fill="#23214f"/><circle cx="72" cy="55" r="3.5" fill="#23214f"/><path d="M50 70q10 8 20 0" stroke="#2f6a3a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M52 76q8 14 16 0" fill="#fff"/><rect x="10" y="92" width="100" height="10" rx="5" fill="#2f6a3a"/>`,
 fog:()=>`<defs><radialGradient id="fg" cx=".5" cy=".4"><stop offset="0" stop-color="#6a5aa0"/><stop offset="1" stop-color="#2a2048"/></radialGradient></defs>
  <path d="M20 100c-14 0-14-20 0-22-6-18 14-28 24-18 4-16 30-16 34 0 12-10 30 0 22 18 14 2 14 22 0 22z" fill="url(#fg)"/>
  <path d="M36 44l6-24 10 14 8-20 8 20 10-14 6 24z" fill="#ffc83d" stroke="#b88a00" stroke-width="2"/><circle cx="60" cy="30" r="4" fill="#7a6cff"/>
  <path d="M38 64l16 6-2 6-14-4zM82 64l-16 6 2 6 14-4z" fill="#ffe45c"/><path d="M42 84q18 12 36 0q-18 6-36 0z" fill="#1a1230"/><path d="M48 86l3 5 3-4 3 5 3-5 3 5 3-4 3 4" stroke="#fff" stroke-width="1.6" fill="none"/>`
};

/* ================= 3D SETUP ================= */
const R=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true,alpha:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(40,1,.1,200);
const hemi=new THREE.HemisphereLight(0xe4f7ff,0x4a3f8a,.8);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d0,.95);sun.position.set(-5,14,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});sun.shadow.bias=-.0015;scene.add(sun);

const Mt=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:0},o||{}));
const mat={
  t0:Mt(0xffffff,{roughness:.2}),t1:Mt(0xffffff,{roughness:.2}),
  sand:Mt(0xf2b84b,{roughness:1}),rock:Mt(0x888888,{roughness:.85,flatShading:true}),cap:Mt(0xffffff,{roughness:.8,flatShading:true}),
  b0:Mt(0x888888,{roughness:1,flatShading:true}),b1:Mt(0x777777,{roughness:1,flatShading:true}),
  shard:Mt(0xffd23f,{roughness:.25,metalness:.3,emissive:0xff9a00,emissiveIntensity:.55}),
  gold:Mt(0xffc83d,{roughness:.3,metalness:.6,emissive:0x8a5a00,emissiveIntensity:.3}),
  wood:Mt(0x9a6a3a,{roughness:.9}),
  ring:Mt(0x7a6cff,{emissive:0x2c1f9c,emissiveIntensity:.5,roughness:.4}),ringOn:Mt(0xffd23f,{emissive:0xff9d00,emissiveIntensity:.9,roughness:.3}),
  disc:new THREE.MeshBasicMaterial({color:0x2a1f7a}),discOn:new THREE.MeshBasicMaterial({color:0xfff3b0}),
  beam:new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.28,depthWrite:false}),
  tp:[null,Mt(0x3de0ff,{emissive:0x0aa0c0,emissiveIntensity:.8}),Mt(0xff5be0,{emissive:0xb0209a,emissiveIntensity:.8}),Mt(0x9dff5b,{emissive:0x4a9a10,emissiveIntensity:.8})],
  tpd:[null,new THREE.MeshBasicMaterial({color:0x0a5a8a}),new THREE.MeshBasicMaterial({color:0x6a0a6a}),new THREE.MeshBasicMaterial({color:0x2a5a0a})],
  cloud:new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.9}),
  green:Mt(0x4fbf6a,{flatShading:true}),trunk:Mt(0x7a5030),cactus:Mt(0x5fae5a,{flatShading:true}),
  crystal:Mt(0x9fe8ff,{emissive:0x3a7aff,emissiveIntensity:.6,roughness:.1,flatShading:true}),
  lava:Mt(0xff6a1a,{emissive:0xff4a00,emissiveIntensity:1}),
  hint:Mt(0xffd23f,{emissive:0xffa000,emissiveIntensity:.8,transparent:true,opacity:.95})
};
function canvasTex(draw){const c=document.createElement('canvas');c.width=c.height=128;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}
const texArrow=canvasTex(g=>{g.fillStyle='#fff';g.beginPath();g.moveTo(64,14);g.lineTo(112,66);g.lineTo(82,66);g.lineTo(82,112);g.lineTo(46,112);g.lineTo(46,66);g.lineTo(16,66);g.closePath();g.fill();});
const texCrack=canvasTex(g=>{g.strokeStyle='rgba(30,10,10,.85)';g.lineWidth=5;g.lineCap='round';
  [[64,64,10,20],[64,64,118,40],[64,64,90,120],[64,64,20,104],[64,64,60,4]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo((a+c)/2+8,(b+d)/2-6);g.lineTo(c,d);g.stroke();});
  g.fillStyle='rgba(255,120,40,.6)';g.beginPath();g.arc(64,64,7,0,7);g.fill();});
const texSand=canvasTex(g=>{g.fillStyle='#f2b84b';g.fillRect(0,0,128,128);g.strokeStyle='rgba(180,110,20,.45)';g.lineWidth=4;for(let i=0;i<5;i++){g.beginPath();for(let x=0;x<=128;x+=8)g.lineTo(x,14+i*26+Math.sin(x/12+i)*5);g.stroke();}});
mat.sand.map=texSand;
const mArrow=new THREE.MeshBasicMaterial({map:texArrow,transparent:true,color:0xff8a3d,depthWrite:false});
const mCrack=new THREE.MeshBasicMaterial({map:texCrack,transparent:true,depthWrite:false});

const starShape=(o,i)=>{const s=new THREE.Shape();for(let k=0;k<10;k++){const r=k%2?i:o,a=k*Math.PI/5+Math.PI/2;k?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r);}return s;};
const geo={
  tile:new THREE.BoxGeometry(.96,.24,.96),sand:new THREE.BoxGeometry(.96,.28,.96),
  base:new THREE.CylinderGeometry(.68,.22,1,4,1),rock:new THREE.BoxGeometry(.86,.8,.86),cap:new THREE.BoxGeometry(.9,.14,.9),
  plane:new THREE.PlaneGeometry(.8,.8),plane96:new THREE.PlaneGeometry(.94,.94),
  shard:new THREE.ExtrudeGeometry(starShape(.25,.11),{depth:.07,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelSegments:2}),
  ring:new THREE.TorusGeometry(.34,.07,10,32),disc:new THREE.CircleGeometry(.3,32),beam:new THREE.CylinderGeometry(.3,.3,3,24,1,true),
  arc:new THREE.TorusGeometry(.22,.04,8,24,Math.PI*1.3),puff:new THREE.SphereGeometry(1,12,10),
  cone:new THREE.ConeGeometry(.3,.5,7),trunk:new THREE.CylinderGeometry(.06,.08,.25,6),
  cyl:new THREE.CylinderGeometry(.09,.1,.5,7),oct:new THREE.OctahedronGeometry(.14,0),
  bar:new THREE.CylinderGeometry(.035,.035,.62,6),post:new THREE.BoxGeometry(.1,.72,.1),beamG:new THREE.BoxGeometry(.9,.1,.12),
  keyRing:new THREE.TorusGeometry(.1,.035,8,20),keyShaft:new THREE.BoxGeometry(.05,.26,.05),keyTooth:new THREE.BoxGeometry(.09,.045,.05),
  merl:new THREE.BoxGeometry(.2,.18,.2)
};
geo.base.rotateY(Math.PI/4);geo.shard.center();

/* ---------- hero (Lulu) ---------- */
const hero=new THREE.Group();scene.add(hero);
const heroBody=new THREE.Group();hero.add(heroBody);
const pearlMat=Mt(0xffffff,{roughness:.22,metalness:.15});
const body=new THREE.Mesh(new THREE.SphereGeometry(.3,32,24),pearlMat);body.castShadow=true;heroBody.add(body);
const eyeW=new THREE.MeshBasicMaterial({color:0x23214f}),eyeG=new THREE.MeshBasicMaterial({color:0xffffff}),cheekM=new THREE.MeshBasicMaterial({color:0xff9cc4,transparent:true,opacity:.8});
const eyes=[];
for(const sx of [-1,1]){const e=new THREE.Group();const ball=new THREE.Mesh(new THREE.SphereGeometry(.062,14,12),eyeW);ball.scale.set(1,1.3,.6);e.add(ball);
  const gl=new THREE.Mesh(new THREE.SphereGeometry(.02,8,6),eyeG);gl.position.set(.02,.03,.04);e.add(gl);
  e.position.set(sx*.11,.04,.27);heroBody.add(e);eyes.push(e);
  const ch=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),cheekM);ch.scale.set(1.2,.6,.4);ch.position.set(sx*.19,-.06,.22);heroBody.add(ch);}
const hatG=new THREE.Group();heroBody.add(hatG);
function dressHero(){
  const s=SKINS.find(k=>k.id===S.skin)||SKINS[0];
  pearlMat.color.setHex(s.c);pearlMat.emissive.setHex(s.glow?s.c:0x000000);pearlMat.emissiveIntensity=s.glow?.35:0;
  while(hatG.children.length)hatG.remove(hatG.children[0]);
  const add=(g,m,x,y,z,sc)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(sc)o.scale.set(...sc);hatG.add(o);return o;};
  if(s.hat==='crown'){add(new THREE.CylinderGeometry(.15,.15,.08,12,1,true),mat.gold,0,.32,0);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;add(new THREE.ConeGeometry(.04,.1,5),mat.gold,Math.cos(a)*.15,.4,Math.sin(a)*.15);}}
  else if(s.hat==='leaf'){const l=add(new THREE.SphereGeometry(.12,10,8),mat.green,.05,.36,0,[1.4,.3,.8]);l.rotation.z=-.5;}
  else if(s.hat==='band'){const b=add(new THREE.TorusGeometry(.27,.035,8,28),Mt(0xe8384f),0,.12,0);b.rotation.x=Math.PI/2;}
  else if(s.hat==='halo'){const h=add(new THREE.TorusGeometry(.16,.03,8,28),mat.ringOn,0,.46,0);h.rotation.x=Math.PI/2;}
  else{add(new THREE.CylinderGeometry(.015,.02,.14,6),mat.green,0,.35,0);const st=add(geo.shard,mat.shard,0,.45,0,[.28,.28,.28]);st.userData.spin=1;}
}

/* ---------- ambience ---------- */
const clouds=[];
for(let i=0;i<9;i++){const c=new THREE.Group();const n=3+(i%3);
  for(let j=0;j<n;j++){const p=new THREE.Mesh(geo.puff,mat.cloud);const s=.6+Math.random()*.7;p.scale.set(s*1.4,s,s);p.position.set(j*1.1-n*.5,Math.random()*.4,Math.random()*.6);c.add(p);}
  c.position.set(-20+Math.random()*40,-6+Math.random()*4,-14+Math.random()*14);c.userData.v=.25+Math.random()*.35;scene.add(c);clouds.push(c);}
const PN=110,pGeo=new THREE.BufferGeometry(),pPos=new Float32Array(PN*3);
for(let i=0;i<PN;i++){pPos[i*3]=(Math.random()-.5)*20;pPos[i*3+1]=Math.random()*10-4;pPos[i*3+2]=(Math.random()-.5)*16;}
pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
const pMat=new THREE.PointsMaterial({size:.09,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending});
scene.add(new THREE.Points(pGeo,pMat));
const hintArrow=new THREE.Group();{const sh=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.32,10),mat.hint);sh.rotation.x=Math.PI/2;sh.position.z=.16;const hd=new THREE.Mesh(new THREE.ConeGeometry(.15,.25,12),mat.hint);hd.rotation.x=Math.PI/2;hd.position.z=.42;hintArrow.add(sh,hd);}
hintArrow.visible=false;scene.add(hintArrow);

function applyTheme(w){
  theme=w;const T=WORLDS[w];
  document.body.style.background=`linear-gradient(180deg,${T.sky[0]},${T.sky[1]} 55%,${T.sky[2]})`;
  mat.t0.color.setHex(T.tile[0]);mat.t1.color.setHex(T.tile[1]);mat.rock.color.setHex(T.rock);mat.cap.color.setHex(T.cap);
  mat.b0.color.setHex(T.base[0]);mat.b1.color.setHex(T.base[1]);
  mat.cap.emissive.setHex(T.deco==='lava'?0xff4a00:0);mat.cap.emissiveIntensity=T.deco==='lava'?.8:0;
  hemi.color.set(T.sky[2]);hemi.groundColor.set(T.sky[0]);
  mat.cloud.color.set(T.sky[2]).lerp(new THREE.Color(0xffffff),.6);mat.cloud.opacity=w===4?.5:.88;
  pMat.color.setHex(T.part[0]);pMat.size=T.part[2];
  const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=T.sky[0];if(audioOn)updateAmb();
}

/* ================= LEVEL ================= */
let board=null,P=null,st=null,lv=null,cur={w:0,l:0,daily:false},W=0,H=0;
let objs={};let hist=[],moves=0,anim=null,queued=null,won=false,busyUI=false;
const wx=x=>x-W/2+.5,wz=y=>y-H/2+.5;
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

function build(level,w){
  lv=level;P=C.parse(level.m);W=P.W;H=P.H;seed=11+level.m.join('').length*7+w*131;
  applyTheme(w);
  if(board)scene.remove(board);
  board=new THREE.Group();scene.add(board);
  objs={shards:{},cracks:{},gates:[],key:null,exit:null,tps:[]};
  const T=WORLDS[w];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=y*W+x,c=P.g[i];if(c===' ')continue;
    const X=wx(x),Z=wz(y),grp=new THREE.Group();grp.position.set(X,0,Z);board.add(grp);
    const t=new THREE.Mesh(c==='o'?geo.sand:geo.tile,c==='o'?mat.sand:((x+y)%2?mat.t1:mat.t0));
    t.position.y=c==='o'?.02:0;t.receiveShadow=true;grp.add(t);
    const h=.7+rnd()*1.3,b=new THREE.Mesh(geo.base,rnd()<.5?mat.b0:mat.b1);b.scale.y=h;b.position.y=-.12-h/2;grp.add(b);
    if(c==='#'){
      const s=.85+rnd()*.3,ry=(rnd()-.5)*.25;
      const r=new THREE.Mesh(geo.rock,mat.rock);r.scale.y=s;r.position.y=.12+.4*s;r.rotation.y=ry;r.castShadow=r.receiveShadow=true;grp.add(r);
      const top=.12+.8*s;
      const cp=new THREE.Mesh(geo.cap,mat.cap);cp.position.y=top+.02;cp.rotation.y=ry;cp.receiveShadow=true;
      if(T.deco==='snow'||T.deco==='lava'||T.deco==='tower'||T.deco==='tree'||rnd()<.5)grp.add(cp);
      decorate(grp,T.deco,top+.08);
    }
    if(c==='G'){const g=new THREE.Mesh(geo.shard,mat.shard);g.position.y=.5;g.castShadow=true;g.userData.ph=rnd()*6;grp.add(g);objs.shards[i]=g;}
    if(c==='K'){const k=new THREE.Group();const a=new THREE.Mesh(geo.keyRing,mat.gold);a.position.y=.16;const sh=new THREE.Mesh(geo.keyShaft,mat.gold);const t1=new THREE.Mesh(geo.keyTooth,mat.gold);t1.position.set(.06,-.1,0);const t2=t1.clone();t2.position.y=-.04;
      k.add(a,sh,t1,t2);k.position.y=.5;k.traverse(o=>o.castShadow=true);grp.add(k);objs.key=k;}
    if(c==='D'){const g=new THREE.Group();const p1=new THREE.Mesh(geo.post,mat.wood);p1.position.set(-.42,.36,0);const p2=p1.clone();p2.position.x=.42;const bm=new THREE.Mesh(geo.beamG,mat.wood);bm.position.y=.7;
      g.add(p1,p2,bm);for(let k=-1;k<=1;k++){const br=new THREE.Mesh(geo.bar,mat.gold);br.position.set(k*.22,.36,0);g.add(br);}
      g.position.y=.12;g.traverse(o=>{o.castShadow=true;});grp.add(g);objs.gates.push(g);}
    if(c==='E'){
      const ring=new THREE.Mesh(geo.ring,mat.ring);ring.rotation.x=-Math.PI/2;ring.position.y=.16;grp.add(ring);
      const disc=new THREE.Mesh(geo.disc,mat.disc);disc.rotation.x=-Math.PI/2;disc.position.y=.125;grp.add(disc);
      const beam=new THREE.Mesh(geo.beam,mat.beam);beam.position.y=1.6;beam.visible=false;grp.add(beam);
      objs.exit={ring,disc,beam};}
    if(c>='1'&&c<='9'){const n=+c;const ring=new THREE.Mesh(geo.ring,mat.tp[n]);ring.rotation.x=-Math.PI/2;ring.position.y=.15;grp.add(ring);
      const disc=new THREE.Mesh(geo.disc,mat.tpd[n]);disc.rotation.x=-Math.PI/2;disc.position.y=.125;grp.add(disc);
      const arc=new THREE.Mesh(geo.arc,mat.tp[n]);arc.rotation.x=-Math.PI/2;arc.position.y=.14;grp.add(arc);objs.tps.push(arc);}
    if(c==='x'){const p=new THREE.Mesh(geo.plane96,mCrack);p.rotation.x=-Math.PI/2;p.position.y=.125;grp.add(p);objs.cracks[i]=grp;}
    if(C.ARROW[c]){const p=new THREE.Mesh(geo.plane,mArrow);p.rotation.x=-Math.PI/2;p.rotation.z={U:0,L:Math.PI/2,D:Math.PI,R:-Math.PI/2}[C.ARROW[c]];p.position.y=.125;grp.add(p);}
  }
  fit();reset();
}
function decorate(g,d,y){
  const r=rnd();
  if(d==='tree'&&r<.75){const t=new THREE.Mesh(geo.trunk,mat.trunk);t.position.y=y+.1;g.add(t);for(let k=0;k<2;k++){const c=new THREE.Mesh(geo.cone,mat.green);c.position.y=y+.35+k*.22;c.scale.setScalar(1-k*.3);c.castShadow=true;g.add(c);}}
  else if(d==='cactus'&&r<.35){const c=new THREE.Mesh(geo.cyl,mat.cactus);c.position.y=y+.22;c.castShadow=true;g.add(c);const a=new THREE.Mesh(geo.cyl,mat.cactus);a.scale.set(.7,.45,.7);a.position.set(.13,y+.28,0);g.add(a);}
  else if(d==='crystal'&&r<.6){for(let k=0;k<3;k++){const c=new THREE.Mesh(geo.oct,mat.crystal);c.scale.set(1,2+rnd()*1.5,1);c.position.set((rnd()-.5)*.4,y+.2,(rnd()-.5)*.4);c.rotation.z=(rnd()-.5)*.6;g.add(c);}}
  else if(d==='tower'){for(const [a,b] of [[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]]){const m=new THREE.Mesh(geo.merl,mat.rock);m.position.set(a,y+.05,b);m.castShadow=true;g.add(m);}}
  else if(d==='snow'&&r<.25){const c=new THREE.Mesh(geo.cone,mat.cap);c.scale.set(.6,.8,.6);c.position.y=y+.15;g.add(c);}
}
function reset(){
  st=C.init(P);moves=0;hist=[];anim=null;queued=null;won=false;
  placeHero(st.p);hero.rotation.y=0;hero.userData.face=0;sync();hideHint();$('stuck').classList.add('hide');hud();
}
function placeHero(p){hero.position.set(wx(p%W),.42,wz((p/W)|0));hero.scale.setScalar(1);heroBody.rotation.set(0,0,0);}
function sync(){
  for(const i in objs.shards){const g=objs.shards[i];const have=st.g>>P.gemBit[i]&1;g.visible=!have;g.userData.pop=null;g.scale.setScalar(1);g.position.y=.5;}
  for(const i in objs.cracks){const g=objs.cracks[i];const br=st.b>>P.crackBit[i]&1;g.visible=!br;g.userData.fall=null;g.position.y=0;g.rotation.set(0,0,0);}
  if(objs.key){objs.key.visible=!st.k;objs.key.scale.setScalar(1);}
  for(const g of objs.gates){g.userData.t=st.k?1:0;g.position.y=st.k?-.9:.12;g.visible=!st.k;}
  setExit(st.g===P.all);
}
function setExit(open){const e=objs.exit;if(!e)return;e.ring.material=open?mat.ringOn:mat.ring;e.disc.material=open?mat.discOn:mat.disc;e.beam.visible=open;}
function hud(){
  const n=P.gems.length,have=popcount(st.g);
  $('hName').textContent=cur.daily?'تحدي اليوم':(`${cur.w+1}-${cur.l+1} · ${WORLDS[cur.w].name}`);
  $('hSub').textContent=`أفضل حل: ${lv.p} ${lv.p>2&&lv.p<11?'حركات':'حركة'}`;
  $('sGems').textContent=n?`${have} / ${n}`:'البوابة مفتوحة';
  $('sMoves').textContent='الحركات: '+moves;
  $('hintN').textContent=S.hints>0?S.hints:'+';
}
const popcount=v=>{let c=0;while(v){c+=v&1;v>>>=1;}return c;};

/* ================= MOVEMENT ================= */
const SPEED=11;
function tryMove(d){
  if(won||anim&&anim.phase){return;}
  if(anim){queued=d;return;}
  const r=C.move(P,st,d);
  if(r===null){toast('هذا الطريق يدور للأبد! جرب غيره');sfx.bump();return;}
  if(!r.moved){bump(d);return;}
  hideHint();$('tip').classList.add('hide');$('stuck').classList.add('hide');
  hist.push({s:{...st},moves});moves++;$('sMoves').textContent='الحركات: '+moves;
  anim={r,i:0,t:0,from:[st.p%W,(st.p/W)|0],phase:null,ft:0,vy:0,tpT:0,g:st.g};
  startSeg();sfx.slide();
}
let bumpT=0,bumpD=[0,0];
function bump(d){bumpT=1;bumpD=C.DIRS[d];face(...C.DIRS[d]);sfx.bump();buzz(15);}
function face(dx,dy){hero.userData.face=Math.atan2(dx,dy);}
function startSeg(){
  const a=anim,s=a.r.path[a.i];
  if(s.brk!==undefined)breakCrack(s.brk);
  if(s.tp){a.tpT=0;sfx.tp();return;}
  face(Math.sign(s.x-a.from[0]),Math.sign(s.y-a.from[1]));
}
function breakCrack(i){const g=objs.cracks[i];if(g){g.userData.fall=0;sfx.crack();buzz(10);}}
function arrive(){
  const a=anim,s=a.r.path[a.i];
  if(s.gem!==undefined){const g=objs.shards[s.gem];if(g)g.userData.pop=0;a.g|=1<<P.gemBit[s.gem];const n=popcount(a.g);
    sfx.gem(n);buzz(12);$('sGems').textContent=`${n} / ${P.gems.length}`;if(n===P.gems.length){setExit(true);setTimeout(sfx.open,120);}}
  if(s.key){objs.key.userData.pop=0;sfx.key();setTimeout(sfx.gate,150);for(const g of objs.gates)g.userData.open=0;}
  if(s.turn)sfx.turn();
  if(s.fall){a.phase='fall';sfx.fall();buzz([30,40,30]);return true;}
  if(s.win){a.phase='win';won=true;sfx.win();return true;}
  a.from=[s.x,s.y];a.i++;
  if(a.i>=a.r.path.length){
    st=a.r.s;anim=null;placeHero(st.p);heroBody.userData.squash=1;
    if(P.g[st.p]==='o')sfx.sand();
    checkStuck();
    if(queued){const d=queued;queued=null;tryMove(d);}
    return true;
  }
  startSeg();return false;
}
function step(dt){
  const a=anim;
  if(a.phase==='fall'){a.ft+=dt;a.vy-=22*dt;hero.position.y+=a.vy*dt;heroBody.rotation.x+=dt*6;
    if(a.ft>.9){anim=null;queued=null;const h=hist.pop();st=h.s;moves=h.moves;placeHero(st.p);sync();hud();toast('أوبس! طحت، جرّب طريق ثاني');}return;}
  if(a.phase==='win'){a.ft+=dt;const k=Math.min(a.ft/.8,1);hero.position.y=.42+Math.sin(k*Math.PI)*.6;hero.rotation.y+=dt*16;hero.scale.setScalar(Math.max(.001,1-k*k));
    if(k>=1){anim=null;st=a.r.s;onWin();}return;}
  const s=a.r.path[a.i];
  if(s.tp){a.tpT+=dt;const k=a.tpT/.3;
    if(k<.5){hero.scale.setScalar(Math.max(.001,1-k*2));}
    else{hero.position.set(wx(s.x),.42,wz(s.y));hero.scale.setScalar(Math.min(1,(k-.5)*2));}
    if(k>=1){hero.scale.setScalar(1);arrive();}return;}
  a.t+=dt*SPEED;
  while(anim&&!anim.phase&&a.t>=1){a.t-=1;const ss=a.r.path[a.i];hero.position.set(wx(ss.x),.42,wz(ss.y));if(arrive())return;if(a.r.path[a.i].tp)return;}
  if(!anim||anim.phase)return;
  const n=a.r.path[a.i];if(n.tp)return;
  hero.position.set(wx(a.from[0]+(n.x-a.from[0])*a.t),.42,wz(a.from[1]+(n.y-a.from[1])*a.t));
}
function undo(){if(anim||won||!hist.length)return;const h=hist.pop();st=h.s;moves=h.moves;placeHero(st.p);sync();hud();hideHint();$('stuck').classList.add('hide');sfx.click();}
let stuckTimer=0;
function checkStuck(){clearTimeout(stuckTimer);const snap=st;stuckTimer=setTimeout(()=>{if(snap!==st||won)return;const r=C.solve(P,st,25000);if(!r.capped&&!r.sol)$('stuck').classList.remove('hide');},60);}

/* ================= HINTS ================= */
function hideHint(){hintArrow.visible=false;}
function useHint(){
  if(anim||won)return;
  const r=C.solve(P,st,150000);
  if(r.capped){toast('جدّو صدف يفكر… جرّب بعد حركة');return false;}
  if(!r.sol){$('stuck').classList.remove('hide');toast('ما فيه حل من هنا، تراجع خطوة');return false;}
  const d=r.sol[0],[dx,dy]=C.DIRS[d];
  hintArrow.position.set(hero.position.x,.95,hero.position.z);hintArrow.rotation.y=Math.atan2(dx,dy);hintArrow.visible=true;
  tip('shell',`جرّب ${({U:'فوق',D:'تحت',L:'يسار',R:'يمين'})[d]}، وبعدها باقي ${r.sol.length-1} ${r.sol.length-1===1?'حركة':'حركات'}`);
  return true;
}
function askHint(){
  sfx.click();
  if(S.hints>0){if(useHint()){S.hints--;save();hud();}return;}
  modal('تلميح من جدّو صدف','<p>خلصت تلميحاتك. تبي تاخذ تلميح جديد؟</p>',[
    {t:'شاهد إعلان واخذ تلميح',c:'pink',f:async()=>{if(await Ads.rewarded()){S.hints++;save();hud();useHint()&&(S.hints--,save(),hud());}}},
    {t:'30 عملة',c:'gold',f:()=>{if(S.coins<30){toast('عملاتك ما تكفي');return;}S.coins-=30;S.hints++;save();coins();hud();useHint()&&(S.hints--,save(),hud());}},
    {t:'إلغاء',c:'alt'}]);
}
function tip(who,text){$('tipPor').innerHTML=POR[who]();$('tipText').textContent=text;$('tip').classList.remove('hide');}

/* ================= SCREENS ================= */
const SCR=['home','worlds','levels','hud','shop','settings'];
let screen='home',prevScreen='home';
function go(id){prevScreen=screen;screen=id;for(const s of SCR)$(s).classList.toggle('hide',s!==id);
  if(id==='home')homeView();if(id==='worlds')worldsView();if(id==='shop')shopView();if(id==='settings')setView();if(id==='hud'){$('pad').classList.toggle('hide',!S.pad);hud();}
  coins();}
function coins(){document.querySelectorAll('.cv').forEach(e=>e.textContent=S.coins);}
function homeView(){
  const [w,l]=nextLevel();$('playSub').textContent=`${WORLDS[w].name} · المرحلة ${l+1}`;
  $('dailyDot').classList.toggle('hide',S.daily.date===today()&&S.daily.done);
  if(!lv||cur.daily||cur.w!==w){cur={w,l,daily:false};build(LD[w][l],w);}
}
function worldsView(){
  let h='';
  WORLDS.forEach((T,w)=>{const open=unlocked(w,0),s=wStars(w),max=LD[w].length*3;
    h+=`<button class="wcard ${open?'':'lock'}" data-w="${w}" style="background:linear-gradient(135deg,${T.sky[0]},${T.sky[1]} 60%,${T.sky[2]})"><span class="num">${w+1}</span><b>${T.name}</b><span>${open?T.sub:'أكمل العالم اللي قبله عشان يفتح'}</span>
    <div class="prog"><em><i style="width:${s/max*100}%"></i></em>★ ${s} / ${max}</div></button>`;});
  h+=`<div class="wcard soon"><b>عوالم جديدة قريبًا</b><span>جزر وألغاز وشخصيات جديدة في التحديثات الجاية</span></div>`;
  $('wList').innerHTML=h;
}
function levelsView(w){
  const T=WORLDS[w];$('lvHead').style.background=`linear-gradient(135deg,${T.sky[0]},${T.sky[1]} 60%,${T.sky[2]})`;
  $('lvName').textContent=`${w+1}. ${T.name}`;$('lvSub').textContent=`★ ${wStars(w)} / ${LD[w].length*3} · ${T.sub}`;
  const [nw,nl]=nextLevel();
  $('lvGrid').innerHTML=LD[w].map((_,l)=>{const s=stars(w,l),o=unlocked(w,l);
    return `<button data-l="${l}" ${o?'':'disabled'} class="${nw===w&&nl===l&&!s?'next':''}" aria-label="المرحلة ${l+1}">${o?l+1:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>'}<small>${o?'★'.repeat(s)+'☆'.repeat(3-s):''}</small></button>`;}).join('');
  $('lvGrid').dataset.w=w;go('levels');
}
function shopView(){
  const left=5-(S.ads.d===today()?S.ads.n:0);$('adLeft').textContent=left>0?`باقي لك ${left} اليوم`:'رجع بكرة لإعلانات جديدة';
  $('skins').innerHTML=SKINS.map(s=>{const own=S.owned.includes(s.id);
    return `<button data-s="${s.id}" class="${S.skin===s.id?'on':''}"><svg viewBox="0 0 120 120">${luluSVG(s)}</svg>${s.name}<span class="pr">${S.skin===s.id?'مختار':own?'اختر':s.iap?'حصري بالباقة':'<i></i>'+s.price}</span></button>`;}).join('');
}
function setView(){document.querySelectorAll('.set[data-set]').forEach(b=>b.setAttribute('aria-pressed',!!S[b.dataset.set]));$('ver').textContent=`الإصدار ${VERSION} · ${totalLevels} مرحلة في ${WORLDS.length} عوالم`;}

function startLevel(w,l){
  cur={w,l,daily:false};build(LD[w][l],w);go('hud');
  const run=()=>{const t=TIPS[K(w,l)];if(t)tip('suha',t);};
  if(w===0&&l===0&&!S.seen.pro){S.seen.pro=1;save();talk(STORY.pro,run);}
  else if(l===0&&w>0&&!S.seen['s'+w]){S.seen['s'+w]=1;save();talk(STORY['s'+w],run);}
  else run();
}

/* ================= WIN ================= */
function onWin(){
  const par=lv.p,s=moves<=par?3:moves<=par+2?2:1;let earned=0,first=false;
  if(cur.daily){if(S.daily.date===today()&&!S.daily.done){S.daily.done=1;earned=60;}}
  else{const k=K(cur.w,cur.l),old=S.best[k]||0;if(s>old){earned=(s-old)*5+(old===0?5:0);S.best[k]=s;}first=old===0;}
  S.coins+=earned;S.wins++;save();
  const last=!cur.daily&&cur.l===LD[cur.w].length-1;
  const msg=s===3?'حل مثالي! ما فيه أقصر منه':`حليتها في ${moves} حركة. أفضل حل ${par}، تقدر توصل له؟`;
  const btns=[];
  if(earned>0)btns.push({t:'ضاعف العملات بإعلان',c:'pink',keep:1,f:async b=>{if(await Ads.rewarded()){S.coins+=earned;save();coins();sfx.coin();b.disabled=true;b.textContent='تمت المضاعفة';$('mEarn').textContent='+'+earned*2;}}});
  if(cur.daily)btns.push({t:'رجوع للرئيسية',f:()=>go('home')});
  else if(last)btns.push({t:cur.w<WORLDS.length-1?'العالم التالي':'النهاية',f:()=>afterWin(()=>worldDone())});
  else btns.push({t:'المرحلة التالية',f:()=>afterWin(()=>startLevel(cur.w,cur.l+1))});
  btns.push({t:'أعد المحاولة',c:'alt',f:()=>{reset();}});
  modal(s===3?'ممتاز!':s===2?'أحسنت!':'خلصتها!',`<div class="stars"><b>${'★'.repeat(s)}</b>${'★'.repeat(3-s)}</div><p>${msg}</p>${earned?`<div class="earn"><i></i><span id="mEarn">+${earned}</span></div>`:''}`,btns,true);
  confetti();
}
async function afterWin(next){
  const idx=LD.slice(0,cur.w).reduce((a,w)=>a+w.length,0)+cur.l;
  if(!S.noAds&&idx>=5&&S.wins%3===0)await Ads.interstitial();
  next();
}
function worldDone(){
  const w=cur.w;const k='e'+w;
  const then=()=>{if(w<WORLDS.length-1)startLevel(w+1,0);else{toast('عوالم جديدة قريبًا!');go('home');}};
  if(!S.seen[k]){S.seen[k]=1;save();talk(STORY[k],then);}else then();
}
const confettiBits=[];
function confetti(){const cols=[0xffd23f,0xff4f8b,0x3de0ff,0x9dff5b,0xff8a3d];
  for(let i=0;i<40;i++){const m=new THREE.Mesh(geo.keyTooth,new THREE.MeshBasicMaterial({color:cols[i%5]}));m.position.copy(objs.exit?hero.position:new THREE.Vector3());m.position.y=1;
    m.userData.v=new THREE.Vector3((Math.random()-.5)*5,4+Math.random()*4,(Math.random()-.5)*5);m.userData.t=0;scene.add(m);confettiBits.push(m);}}

/* ================= DIALOG ================= */
let dlg=null;
function talk(lines,cb){dlg={lines,i:0,cb,typing:null};$('dialog').classList.remove('hide');showLine();}
function showLine(){
  const [who,text]=dlg.lines[dlg.i],ch=CHARS[who];
  $('dlgPor').innerHTML=POR[who]();$('dlgPor').classList.toggle('left',who==='fog'||who==='shell');
  $('dlgName').textContent=ch.n;$('dlgName').style.background=ch.c;
  const el=$('dlgText');el.textContent='';let n=0;clearInterval(dlg.typing);
  dlg.typing=setInterval(()=>{n+=2;el.textContent=text.slice(0,n);if(n>=text.length){clearInterval(dlg.typing);dlg.typing=null;}},24);
  if(S.sound)tone(who==='fog'?160:who==='shell'?300:600,.06,'triangle',.05);
}
function nextLine(){if(!dlg)return;
  if(dlg.typing){clearInterval(dlg.typing);dlg.typing=null;$('dlgText').textContent=dlg.lines[dlg.i][1];return;}
  dlg.i++;if(dlg.i>=dlg.lines.length)endTalk();else showLine();}
function endTalk(){if(!dlg)return;clearInterval(dlg.typing);const cb=dlg.cb;dlg=null;$('dialog').classList.add('hide');cb&&cb();}
$('dialog').addEventListener('click',e=>{if(e.target.id==='dlgSkip')endTalk();else nextLine();});

/* ================= MODAL / TOAST ================= */
function modal(title,body,btns,sticky){
  $('mTitle').textContent=title;$('mBody').innerHTML=body;const box=$('mBtns');box.innerHTML='';
  (btns||[{t:'حسنًا'}]).forEach(b=>{const e=document.createElement('button');e.className='btn '+(b.c||'');e.textContent=b.t;
    e.onclick=()=>{sfx.click();if(!b.keep)$('modal').classList.add('hide');b.f&&b.f(e);};box.appendChild(e);});
  $('modal').classList.remove('hide');
}
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800);}

/* ================= ADS (AdMob-ready) =================
   In the native app (Capacitor + @capacitor-community/admob) real ads are shown.
   In the browser a demo placeholder stands in. Replace the test unit ids in ADS_IDS before release. */
/* ADS_LIVE=false -> Google test ads (safe for testing; never click your own real ads). Set true ONLY for the Google Play release build. */
const ADS_LIVE=false;
const ADS_REAL={interstitial:'ca-app-pub-4396499123292679/7504077033',rewarded:'ca-app-pub-4396499123292679/6602058904'};
const ADS_TEST={interstitial:'ca-app-pub-3940256099942544/1033173712',rewarded:'ca-app-pub-3940256099942544/5224354917'};
const ADS_IDS=ADS_LIVE?ADS_REAL:ADS_TEST;
const native=()=>!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const Ads={
  ready:false,
  async init(){if(!native())return;try{await Capacitor.Plugins.AdMob.initialize({initializeForTesting:false,tagForChildDirectedTreatment:true,tagForUnderAgeOfConsent:true,maxAdContentRating:'General'});this.ready=true;}catch(e){}},
  async interstitial(){
    if(S.noAds)return;
    if(native()){amb&&amb.stop();try{const A=Capacitor.Plugins.AdMob;await A.prepareInterstitial({adId:ADS_IDS.interstitial,npa:true});await A.showInterstitial();}catch(e){}updateAmb();return;}
    await mockAd(3,false);
  },
  async rewarded(){
    if(native()){amb&&amb.stop();try{const A=Capacitor.Plugins.AdMob;await A.prepareRewardVideoAd({adId:ADS_IDS.rewarded,npa:true});const r=await A.showRewardVideoAd();updateAmb();return !!r;}catch(e){updateAmb();toast('الإعلان مو متوفر الحين');return false;}}
    return mockAd(5,true);
  }
};
function mockAd(sec,reward){return new Promise(res=>{
  const ov=$('ad'),cl=$('adClose'),cnt=$('adCount');ov.classList.remove('hide');updateAmb();cl.classList.add('hide');let n=sec;
  const tick=()=>{cnt.textContent=reward?`المكافأة بعد ${n} ثواني`:`تقدر تقفل بعد ${n}`;if(n--<=0){clearInterval(iv);cnt.textContent=reward?'حصلت المكافأة!':'';cl.classList.remove('hide');}};
  const iv=setInterval(tick,1000);tick();
  cl.onclick=()=>{ov.classList.add('hide');updateAmb();if(reward){sfx.coin();}res(true);};
});}

/* In-app purchases: wire to cordova-plugin-purchase (CdvPurchase) in the native build — see README. */
const Store={
  buy(id){
    if(native()&&window.CdvPurchase){try{const p=CdvPurchase.store.get(id);p&&p.getOffer()&&p.getOffer().order();}catch(e){toast('تعذر الشراء');}return;}
    modal('الشراء','<p>الشراء الحقيقي يشتغل في نسخة التطبيق بعد ربطها بمتجر Google Play. هنا نسخة تجريبية.</p>');
  },
  grant(id){
    if(id==='remove_ads')S.noAds=true;
    if(id==='coins_600'){S.coins+=600;S.hints+=5;}
    if(id==='coins_2000'){S.coins+=2000;S.hints+=20;if(!S.owned.includes('fog'))S.owned.push('fog');}
    save();coins();toast('تم الشراء، شكرًا لدعمك!');
  }
};
window.LuluStore=Store;

/* ================= DAILY ================= */
function dailyReward(){
  if(S.day===today())return;
  S.streak=S.day===yday()?S.streak%7+1:1;S.day=today();save();
  const vals=[20,30,40,50,60,80,120],v=vals[S.streak-1];
  const days=vals.map((x,i)=>`<div class="${i===S.streak-1?'now':i<S.streak-1?'got':''}">يوم ${i+1}<b>${x}</b></div>`).join('');
  modal('هدية اليوم',`<p>ارجع كل يوم وتكبر هديتك!</p><div class="days">${days}</div><div class="earn"><i></i>+${v}</div>`,[
    {t:'استلم',f:()=>{S.coins+=v;save();coins();sfx.coin();}},
    {t:'ضاعفها بإعلان',c:'pink',f:async()=>{const ok=await Ads.rewarded();S.coins+=ok?v*2:v;save();coins();sfx.coin();}}]);
}
function hashStr(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function playDaily(){
  const d=today();
  const startD=lvl=>{const w=hashStr(d)%WORLDS.length;cur={w,l:0,daily:true};build(lvl,w);go('hud');
    tip('suha',S.daily.done?'حليت تحدي اليوم! تقدر تلعبه مرة ثانية':'حل تحدي اليوم واكسب 60 عملة');};
  if(S.daily.date===d&&S.daily.m){startD({p:S.daily.p,m:S.daily.m});return;}
  $('loading').textContent='نجهز لك تحدي اليوم…';$('loading').classList.remove('hide');
  const r=C.rng(hashStr('lulu'+d));let best=null,i=0;
  const work=()=>{const t0=performance.now();
    while(performance.now()-t0<40&&i<260){i++;
      const c={w:7+(r()*3|0),h:7+(r()*3|0),rock:.12,edge:.55,sand:[0,2],cracks:[0,2],arrows:[0,2],tps:r()<.3?1:0,key:r()<.3?1:0,gates:[2,3],gems:[2,3],mirror:r()<.5};
      const m=C.gen(r,c);if(!m||m.length<4)continue;const e=C.evaluate(m,[]);
      if(e&&e.par>=9&&e.par<=15&&(!best||e.score>best.e.score))best={m,e};}
    if(i<260&&!(best&&i>120)){setTimeout(work,0);return;}
    $('loading').classList.add('hide');
    const lvl=best?{p:best.e.par,m:best.m}:LD[2][10];
    S.daily={date:d,done:S.daily.date===d?S.daily.done:0,m:lvl.m,p:lvl.p};save();startD(lvl);};
  work();
}

/* ================= INPUT ================= */
const playing=()=>screen==='hud'&&$('modal').classList.contains('hide')&&$('dialog').classList.contains('hide')&&$('ad').classList.contains('hide');
let sx=null,sy=null,fired=false;
const cv=$('cv');
cv.addEventListener('pointerdown',e=>{initAudio();sx=e.clientX;sy=e.clientY;fired=false;});
cv.addEventListener('pointermove',e=>{if(sx===null||fired||!playing())return;const dx=e.clientX-sx,dy=e.clientY-sy;
  if(Math.hypot(dx,dy)>26){fired=true;tryMove(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'));}});
const endP=()=>{sx=null;};cv.addEventListener('pointerup',endP);cv.addEventListener('pointercancel',endP);
addEventListener('keydown',e=>{
  if(!$('dialog').classList.contains('hide')&&(e.key===' '||e.key==='Enter')){nextLine();return;}
  if(!playing())return;const k={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R',w:'U',s:'D',a:'L',d:'R'}[e.key];
  if(k){e.preventDefault();tryMove(k);}else if(e.key==='z'||e.key==='Backspace')undo();else if(e.key==='r')reset();else if(e.key==='h')askHint();});
document.addEventListener('pointerdown',initAudio,{once:true});

$('bPlay').onclick=()=>{sfx.click();const [w,l]=nextLevel();startLevel(w,l);};
$('bWorlds').onclick=()=>{sfx.click();go('worlds');};
$('bDaily').onclick=()=>{sfx.click();playDaily();};
$('bShop').onclick=()=>{sfx.click();go('shop');};
$('hSet').onclick=()=>{sfx.click();go('settings');};
document.querySelectorAll('.cBtn').forEach(b=>b.onclick=()=>{sfx.click();go('shop');});
document.querySelectorAll('.back').forEach(b=>b.onclick=()=>{sfx.click();go(screen==='levels'?'worlds':screen==='shop'&&prevScreen==='hud'?'hud':'home');});
$('wList').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;sfx.click();const w=+b.dataset.w;if(!unlocked(w,0)){toast('أكمل العالم اللي قبله أول');return;}levelsView(w);};
$('lvGrid').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;sfx.click();startLevel(+$('lvGrid').dataset.w,+b.dataset.l);};
$('bMenu').onclick=()=>{sfx.click();if(cur.daily)go('home');else levelsView(cur.w);};
$('bUndo').onclick=undo;
$('bReset').onclick=()=>{if(anim)return;sfx.click();reset();};
$('stuck').onclick=undo;
$('bHint').onclick=askHint;
$('pad').onclick=e=>{const b=e.target.closest('button');if(b)tryMove(b.dataset.d);};
$('skins').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=SKINS.find(k=>k.id===b.dataset.s);sfx.click();
  if(S.owned.includes(s.id)){S.skin=s.id;save();dressHero();shopView();return;}
  if(s.iap){toast('هذا الشكل يجي مع صندوق الكنز');return;}
  if(S.coins<s.price){toast(`تحتاج ${s.price-S.coins} عملة زيادة`);return;}
  modal('شراء شكل',`<svg viewBox="0 0 120 120" style="width:110px;height:110px;margin:0 auto">${luluSVG(s)}</svg><p>تشتري شكل "${s.name}" بـ ${s.price} عملة؟</p>`,[
    {t:'اشتر',c:'gold',f:()=>{S.coins-=s.price;S.owned.push(s.id);S.skin=s.id;save();coins();dressHero();shopView();sfx.coin();toast('شكل جديد!');}},{t:'إلغاء',c:'alt'}]);};
$('bAdCoins').onclick=async()=>{sfx.click();if(S.ads.d!==today())S.ads={d:today(),n:0};if(S.ads.n>=5){toast('رجع بكرة لإعلانات جديدة');return;}
  if(await Ads.rewarded()){S.ads.n++;S.coins+=40;save();coins();shopView();}};
$('bBuyHints').onclick=()=>{sfx.click();if(S.coins<75){toast('عملاتك ما تكفي');return;}S.coins-=75;S.hints+=3;save();coins();sfx.coin();toast('+3 تلميحات');};
document.querySelectorAll('[data-iap]').forEach(b=>b.onclick=()=>{sfx.click();Store.buy(b.dataset.iap);});
document.querySelectorAll('.set[data-set]').forEach(b=>b.onclick=()=>{const k=b.dataset.set;S[k]=!S[k];save();setView();sfx.click();if(k==='amb')updateAmb();});
$('bStory').onclick=()=>{sfx.click();talk(STORY.pro);};
$('bWipe').onclick=()=>{modal('مسح التقدم؟','<p>بتنمسح كل النجوم والعملات والأشكال. ما تقدر ترجعها.</p>',[{t:'امسح',c:'pink',f:()=>{const keep={sound:S.sound,amb:S.amb,vib:S.vib,pad:S.pad};S=Object.assign(JSON.parse(JSON.stringify(DEF)),keep);save();dressHero();lv=null;go('home');toast('بدأت من جديد');}},{t:'إلغاء',c:'alt'}]);};


/* ================= ACCESS LOCK ================= */
const dayNum=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
function accessCode(kind,n){let h=2166136261;for(const c of ACCESS.secret+'|'+kind+'|'+n){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}
  h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;return String((h>>>0)%1000000).padStart(6,'0');}
function periods(off){const d=new Date();const dn=dayNum(d);const wk=Math.floor((dn+5)/7)+(off||0);
  const mid=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);const left=(7-((dn+5)%7))%7||7;const wend=new Date(d.getFullYear(),d.getMonth(),d.getDate()+left+(off||0)*7);
  return {day:{n:dn+(off||0),exp:new Date(mid.getTime()+(off||0)*864e5)},week:{n:wk,exp:wend}};}
function checkCode(c){
  const p=periods(0);
  if(c===accessCode('d',p.day.n))return p.day.exp.getTime();
  if(c===accessCode('w',p.week.n))return p.week.exp.getTime();
  for(const e of ACCESS.extra){const until=new Date(e.until+'T23:59:59');if(c===String(e.code)&&until>new Date())return until.getTime();}
  return 0;}
let isOwner=false;
function accessOk(){if(!ACCESS.on||(native()&&!ACCESS.app)||isOwner)return true;try{const a=JSON.parse(localStorage.getItem('lulu.access')||'null');return !!(a&&a.exp>Date.now());}catch(e){return false;}}
function lockCheck(){const ok=accessOk();$('lock').classList.toggle('hide',ok);if(!ok){$('lockPor').innerHTML=POR.lulu();}updateAmb();}
$('lockForm').addEventListener('submit',e=>{e.preventDefault();const c=$('lockIn').value.replace(/\D/g,'');const exp=checkCode(c);
  if(!exp){$('lockErr').textContent='الرمز غير صحيح أو انتهت صلاحيته';$('lockIn').select();buzz(60);return;}
  try{localStorage.setItem('lulu.access',JSON.stringify({exp}));}catch(e){}
  $('lockErr').textContent='';$('lockIn').value='';lockCheck();initAudio();sfx.win();setTimeout(dailyReward,500);
  if(!accessOk()){$('lock').classList.add('hide');}});
setInterval(lockCheck,60000);
$('lockOwner').onclick=()=>{verTaps=4;verT=Date.now();$('ver').click();};
const fmtD=d=>d.toLocaleDateString('ar',{weekday:'long',day:'numeric',month:'long'});
function showCodes(){const p=periods(0),n=periods(1);
  const lastDay=d=>new Date(d.getTime()-1);
  modal('رموز الدخول',`<div class="codeL">رمز اليوم</div><div class="code">${accessCode('d',p.day.n)}</div><p>ينتهي الليلة الساعة 12</p>
   <div class="codeL">رمز الأسبوع</div><div class="code">${accessCode('w',p.week.n)}</div><p>يشتغل لين نهاية ${fmtD(lastDay(p.week.exp))}</p>
   <div class="codeL">رمز الأسبوع الجاي</div><div class="code" style="font-size:30px">${accessCode('w',n.week.n)}</div><p>يبدأ ${fmtD(p.week.exp)}</p>
   ${ACCESS.extra.length?'<div class="codeL">رموز خاصة</div><p>'+ACCESS.extra.map(e=>String(e.code).replace(/[^0-9]/g,'')+' · لين '+String(e.until).replace(/[^0-9-]/g,'')).join('<br>')+'</p>':''}
   <p style="font-size:14px">انت المالك، عشان كذا تدخل بدون رمز</p>`);}
$('bCodes').onclick=()=>{sfx.click();showCodes();};
let verTaps=0,verT=0;
$('ver').addEventListener('click',()=>{const now=Date.now();verTaps=now-verT<800?verTaps+1:1;verT=now;if(verTaps<5)return;verTaps=0;
  if(isOwner){showCodes();return;}
  modal('صفحة المالك','<p>اكتب الرقم السري للمالك</p><input id="pinIn" inputmode="numeric" maxlength="8" style="display:block;width:100%;font:800 26px/1 inherit;letter-spacing:8px;text-align:center;direction:ltr;padding:10px;border-radius:14px;border:3px solid #c3c8ee;background:#eef0ff;color:#23214f;margin-top:8px" aria-label="الرقم السري">',[
    {t:'دخول',f:()=>{const v=(document.getElementById('pinIn')||{}).value||'';
      let h=2166136261;for(const c of ACCESS.secret+'|pin|'+v.replace(/\D/g,'')){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;
      if((h>>>0)===ACCESS.pinHash){isOwner=true;$('bCodes').classList.remove('hide');lockCheck();showCodes();}else toast('الرقم السري غلط');}},
    {t:'إلغاء',c:'alt'}]);});

(async()=>{try{const u=await window.claude?.use?.('user');isOwner=!!(u&&await u.isOwner());}catch(e){}
  if(isOwner){$('bCodes').classList.remove('hide');lockCheck();}})();
/* ================= CAMERA & LOOP ================= */
function fit(){
  const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;
  const tan=Math.tan(THREE.MathUtils.degToRad(cam.fov/2)),el=1.12;
  const dH=(H*Math.sin(el)+2.6)/(2*tan)*1.1,dW=(W+1.1)/(2*tan*cam.aspect);
  cam.userData.d=Math.max(dH,dW,6);cam.userData.el=el;placeCam(0);
}
function placeCam(a,off){const d=cam.userData.d*(off?1.15:1),el=cam.userData.el,o=off?-H*.32-.6:0;cam.position.set(Math.sin(a)*d*Math.cos(el),d*Math.sin(el),Math.cos(a)*d*Math.cos(el)+.3+o);cam.lookAt(0,-.15,.3+o);cam.updateProjectionMatrix();}
addEventListener('resize',fit);
const clock=new THREE.Clock();let T=0,blink=2;
function tick(){
  const dt=Math.min(clock.getDelta(),.05);T+=dt;
  if(anim)step(dt);
  // hero idle / facing / squash
  const f=hero.userData.face||0;let dr=f-hero.rotation.y;dr=Math.atan2(Math.sin(dr),Math.cos(dr));if(!won)hero.rotation.y+=dr*Math.min(1,dt*14);
  const moving=anim&&!anim.phase;
  let sq=heroBody.userData.squash||0;if(sq>0){sq=Math.max(0,sq-dt*5);heroBody.userData.squash=sq;}
  const sy=moving?1.08:1-Math.sin(sq*Math.PI)*.18+Math.sin(T*3)*.02;heroBody.scale.set(2-sy,sy,moving?.92:2-sy);
  heroBody.position.y=moving?0:Math.abs(Math.sin(T*3))*.025;
  if(!(anim&&anim.phase==='fall'))heroBody.rotation.x=moving?.18:heroBody.rotation.x*.8;
  blink-=dt;const bl=blink<.12?.15:1;if(blink<0)blink=2+Math.random()*3;
  const scared=anim&&anim.phase==='fall'?1.4:1;eyes.forEach(e=>e.scale.set(scared,bl*scared,1));
  hatG.children.forEach(o=>{if(o.userData.spin)o.rotation.y+=dt*2;});
  if(bumpT>0){bumpT=Math.max(0,bumpT-dt*6);const o=Math.sin(bumpT*Math.PI)*.08;hero.position.x=wx(st.p%W)+bumpD[0]*o;hero.position.z=wz((st.p/W)|0)+bumpD[1]*o;}
  // board pieces
  for(const i in objs.shards){const g=objs.shards[i];if(!g.visible)continue;g.rotation.y+=dt*2;
    if(g.userData.pop!=null){g.userData.pop+=dt*3;const p=g.userData.pop;g.scale.setScalar(1+p);g.position.y=.5+p*.9;if(p>1)g.visible=false;}
    else g.position.y=.5+Math.sin(T*2.5+g.userData.ph)*.06;}
  if(objs.key&&objs.key.visible){const k=objs.key;k.rotation.y+=dt*2;if(k.userData.pop!=null){k.userData.pop+=dt*3;k.scale.setScalar(1+k.userData.pop);k.position.y=.5+k.userData.pop;if(k.userData.pop>1){k.visible=false;k.userData.pop=null;}}else k.position.y=.5+Math.sin(T*3)*.05;}
  for(const g of objs.gates||[]){if(g.userData.open!=null){g.userData.open+=dt*2.5;g.position.y=.12-g.userData.open;if(g.userData.open>1){g.visible=false;g.userData.open=null;}}}
  for(const i in objs.cracks||{}){const g=objs.cracks[i];if(g.userData.fall!=null){g.userData.fall+=dt;g.position.y-=g.userData.fall*dt*14;g.rotation.x+=dt*1.5;if(g.userData.fall>1){g.visible=false;g.userData.fall=null;}}}
  if(objs.exit){objs.exit.ring.rotation.z+=dt*(objs.exit.beam.visible?2.5:.6);mat.beam.opacity=.22+Math.sin(T*4)*.08;}
  for(const a of objs.tps||[])a.rotation.z-=dt*4;
  if(hintArrow.visible){hintArrow.position.y=.95+Math.sin(T*6)*.06;}
  for(let i=confettiBits.length-1;i>=0;i--){const m=confettiBits[i];m.userData.t+=dt;m.userData.v.y-=12*dt;m.position.addScaledVector(m.userData.v,dt);m.rotation.x+=dt*8;m.rotation.y+=dt*5;if(m.userData.t>2){scene.remove(m);m.material.dispose();confettiBits.splice(i,1);}}
  // ambience
  for(const c of clouds){c.position.x+=c.userData.v*dt;if(c.position.x>22)c.position.x=-22;}
  const pv=WORLDS[theme].part[1],pa=pGeo.attributes.position;
  for(let i=0;i<PN;i++){let y=pa.array[i*3+1]+pv*dt*(.6+(i%5)*.15);pa.array[i*3]+=Math.sin(T+i)*dt*.1;if(y<-4)y=6;if(y>6)y=-4;pa.array[i*3+1]=y;}
  pa.needsUpdate=true;
  if(screen==='hud')placeCam(0);else placeCam(Math.sin(T*.2)*.35,screen==='home');
  R.render(scene,cam);requestAnimationFrame(tick);
}

/* ================= BOOT ================= */
function start(d){
  loadSave(d);dressHero();
  $('loading').classList.add('hide');go('home');tick();lockCheck();
  Ads.init();
  setTimeout(()=>{if(accessOk())dailyReward();},600);
}
window.claude?.hot?.snapshot?.(()=>({S}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
