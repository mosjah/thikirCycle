const PAGEFILE={home:"index.html",cycle:"cycle.html",adhkar:"library.html",planner:"planner.html",learn:"learn.html",tasbih:"tasbih.html"};

"use strict";
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY="thikrcycle_v1";
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parse=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((parse(a)-parse(b))/864e5);
const TODAY=iso(new Date());
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const uid=()=>Math.random().toString(36).slice(2,9);
const fmtD=s=>{const d=parse(s);return DOW[d.getDay()]+", "+MON[d.getMonth()].slice(0,3)+" "+d.getDate()};

/* ---------- doodle icons ---------- */
const O='stroke="#2b2f33" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
const IC={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
 flower:'<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM12 14.4a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM9.6 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20.4 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>',
 heart:'<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M12 18.2s-2.8-1.7-2.8-3.6a1.6 1.6 0 0 1 2.8-.9 1.6 1.6 0 0 1 2.8.9c0 1.9-2.8 3.6-2.8 3.6z"/>',
 book:'<path d="M3 5.5c3-1 6-.8 9 1 3-1.8 6-2 9-1v13c-3-1-6-.8-9 1-3-1.8-6-2-9-1z"/><path d="M12 6.5v13"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M17 14.5c2.4.2 4 1.9 4 4.5"/>',
 hands:'<path d="M12 10s-3-1.7-3-3.8a1.8 1.8 0 0 1 3-1.2 1.8 1.8 0 0 1 3 1.2C15 8.3 12 10 12 10z"/><path d="M3 14h3.5l4 1.5h3a1.5 1.5 0 0 1 0 3H10"/><path d="M13.5 17.5l5-2.2a1.6 1.6 0 0 1 1.7 2.7L14 21H3"/>',
 sunrise:'<path d="M12 4v3M5.6 8.6l1.8 1.8M18.4 8.6l-1.8 1.8M3 16h2.5M18.5 16H21"/><path d="M7 16a5 5 0 0 1 10 0"/><path d="M3 20h18"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3v3M15.5 4.5h3"/>',
 drop:'<path d="M12 3c-4 5-6 7.5-6 10.5a6 6 0 0 0 12 0C18 10.5 16 8 12 3z"/>',
 shower:'<path d="M4 13a8 8 0 0 1 16 0z"/><path d="M8 17v2M12 17v3M16 17v2"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 pen:'<path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/>',
 cloud:'<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z"/>',
 tea:'<path d="M5 9h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H15M8 4c-1 1.5 1 2 0 3.5M12 4c-1 1.5 1 2 0 3.5"/>',
 lantern:'<path d="M12 2.5v2M9 4.5h6"/><path d="M9 4.5c-3 3-3 11 0 14h6c3-3 3-11 0-14"/><path d="M9 18.5h6v2H9zM12 8v7"/>',
 chat:'<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H11l-4 3.5V17H6a2 2 0 0 1-2-2z"/>',
 plant:'<path d="M12 21v-9"/><path d="M12 12c0-4 2.5-6 7-6 0 4-2.5 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
 pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
 send:'<path d="M20.5 3.5L10 14M20.5 3.5L14 20.5l-4-6.5-6.5-4z"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
 bookmark:'<path d="M7 4h10v16l-5-4-5 4z"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 shield:'<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
 userplus:'<circle cx="10" cy="8" r="3.2"/><path d="M4 20c0-3.3 2.7-5.5 6-5.5 1.3 0 2.5.4 3.5 1M18 14v6M15 17h6"/>',
 tasbih:(()=>{let t="";for(let i=0;i<9;i++){const a=i/9*6.2832;t+=`<circle cx="${(12+6.4*Math.sin(a)).toFixed(2)}" cy="${(10-6.4*Math.cos(a)).toFixed(2)}" r="1.5"/>`}return t+'<path d="M12 17.5v2.2"/><circle cx="12" cy="21" r="1.1"/>'})()
};
const ACC={bulb:"#C4A066",tasbih:"#8FA285",moon:"#A79CBC",book:"#A79CBC",cal:"#C4A066",cloud:"#93A9BD",tea:"#C4A066",heart:"#B07A85",plant:"#8FA285",lantern:"#C4A066",drop:"#B07A85",star:"#C4A066",shower:"#93A9BD",pen:"#B07A85",chat:"#B07A85",hands:"#B07A85",users:"#B07A85",sunrise:"#C4A066",sun:"#B07A85",home:"#B07A85",flower:"#B07A85"};
function ico(n){return `<span class="ic" style="--a:${ACC[n]||"#B07A85"}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]||IC.star}</svg></span>`}
function mi(n){return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${IC[n]||""}</svg>`}
function mascot(sz=110,cls="float"){return `<svg class="${cls}" width="${sz*1.7}" height="${sz*.93}" viewBox="0 0 220 120" aria-hidden="true"><g class="rg1"><circle cx="80.0" cy="16.0" r="4.6" fill="#b57a8a"/><circle cx="92.4" cy="17.8" r="4.6" fill="#b57a8a"/><circle cx="103.8" cy="23.0" r="4.6" fill="#b57a8a"/><circle cx="113.3" cy="31.2" r="4.6" fill="#b57a8a"/><circle cx="120.0" cy="41.7" r="4.6" fill="#b57a8a"/><circle cx="123.6" cy="53.7" r="4.6" fill="#b57a8a"/><circle cx="123.6" cy="66.3" r="4.6" fill="#b57a8a"/><circle cx="120.0" cy="78.3" r="4.6" fill="#b57a8a"/><circle cx="113.3" cy="88.8" r="4.6" fill="#b57a8a"/><circle cx="103.8" cy="97.0" r="4.6" fill="#b57a8a"/><circle cx="92.4" cy="102.2" r="4.6" fill="#b57a8a"/><circle cx="80.0" cy="104.0" r="4.6" fill="#b57a8a"/><circle cx="67.6" cy="102.2" r="4.6" fill="#b57a8a"/><circle cx="56.2" cy="97.0" r="4.6" fill="#b57a8a"/><circle cx="46.7" cy="88.8" r="4.6" fill="#b57a8a"/><circle cx="40.0" cy="78.3" r="4.6" fill="#b57a8a"/><circle cx="36.4" cy="66.3" r="4.6" fill="#b57a8a"/><circle cx="36.4" cy="53.7" r="4.6" fill="#b57a8a"/><circle cx="40.0" cy="41.7" r="4.6" fill="#b57a8a"/><circle cx="46.7" cy="31.2" r="4.6" fill="#b57a8a"/><circle cx="56.2" cy="23.0" r="4.6" fill="#b57a8a"/><circle cx="67.6" cy="17.8" r="4.6" fill="#b57a8a"/></g><g class="rg2"><circle cx="140.0" cy="16.0" r="4.6" fill="#9aaa86"/><circle cx="152.4" cy="17.8" r="4.6" fill="#9aaa86"/><circle cx="163.8" cy="23.0" r="4.6" fill="#9aaa86"/><circle cx="173.3" cy="31.2" r="4.6" fill="#9aaa86"/><circle cx="180.0" cy="41.7" r="4.6" fill="#9aaa86"/><circle cx="183.6" cy="53.7" r="4.6" fill="#9aaa86"/><circle cx="183.6" cy="66.3" r="4.6" fill="#9aaa86"/><circle cx="180.0" cy="78.3" r="4.6" fill="#9aaa86"/><circle cx="173.3" cy="88.8" r="4.6" fill="#9aaa86"/><circle cx="163.8" cy="97.0" r="4.6" fill="#9aaa86"/><circle cx="152.4" cy="102.2" r="4.6" fill="#9aaa86"/><circle cx="140.0" cy="104.0" r="4.6" fill="#9aaa86"/><circle cx="127.6" cy="102.2" r="4.6" fill="#9aaa86"/><circle cx="116.2" cy="97.0" r="4.6" fill="#9aaa86"/><circle cx="106.7" cy="88.8" r="4.6" fill="#9aaa86"/><circle cx="100.0" cy="78.3" r="4.6" fill="#9aaa86"/><circle cx="96.4" cy="66.3" r="4.6" fill="#9aaa86"/><circle cx="96.4" cy="53.7" r="4.6" fill="#9aaa86"/><circle cx="100.0" cy="41.7" r="4.6" fill="#9aaa86"/><circle cx="106.7" cy="31.2" r="4.6" fill="#9aaa86"/><circle cx="116.2" cy="23.0" r="4.6" fill="#9aaa86"/><circle cx="127.6" cy="17.8" r="4.6" fill="#9aaa86"/></g><path class="hb" d="M110 78s-17-9.5-17-21.5a9.5 9.5 0 0 1 17-5.5 9.5 9.5 0 0 1 17 5.5C127 68.5 110 78 110 78z" fill="#c9a56a"/></svg>`}
const wave=`<svg class="wave" viewBox="0 0 300 10" preserveAspectRatio="none" width="100%" height="10"><path d="M0 5q9-8 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const NAVI=Object.fromEntries([["home","home"],["cycle","flower"],["adhkar","heart"],["tasbih","tasbih"],["planner","cal"],["learn","book"]].map(([k,i])=>[k,`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[i]}</svg>`]));
const TABS=[["home","Home"],["cycle","Cycle"],["adhkar","Library"],["planner","Planner"],["learn","Learn"]];

/* ---------- data ---------- */
const COL={sage:"#BFCBB3",blue:"#9DB7C9",peach:"#E8CDB8",butter:"#E6DCA8"};
const ADHKAR=[
{id:"sub100",t:"SubhanAllah ×100",ar:"سُبْحَانَ اللَّهِ",tr:"SubhanAllah",n:100,fixed:1,when:"any",col:"sage",ic:"tasbih",reward:"A thousand good deeds are written for the one who says it a hundred times, and a thousand wrongs are wiped away.",src:"Tirmidhi 3463, Muslim 2698"},
{id:"bihamdihi",t:"SubhanAllahi wa bihamdihi ×100",ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",tr:"SubhanAllahi wa bihamdihi",n:100,fixed:1,when:"morning",col:"butter",ic:"cloud",reward:"Said a hundred times in a day, sins are forgiven, even if they are like the foam of the sea.",src:"Bukhari; Muslim 2692"},
{id:"hawqala",t:"Treasure of Paradise",ar:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",tr:"La hawla wa la quwwata illa billah",n:33,when:"any",col:"blue",ic:"heart",reward:"A treasure from the treasures of Paradise.",src:"Abu Musa al-Ash'ari (RA)"},
{id:"juwayriya",t:"Four words of heavy weight",ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",tr:"SubhanAllahi wa bihamdihi, 'adada khalqihi, wa rida nafsihi, wa zinata 'arshihi, wa midada kalimatihi",n:3,fixed:1,when:"morning",col:"peach",ic:"moon",reward:"Said three times, these words outweigh everything recited since the morning.",src:"Juwairiya (RA)"},
{id:"istighfar",t:"Sayyid al-Istighfar",ar:"اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",tr:"Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya, wa abu'u laka bidhanbi faghfir li fa innahu la yaghfiru adh-dhunuba illa anta",n:1,fixed:1,when:"both",col:"sage",ic:"hands",reward:"The best way of asking forgiveness. Said by day with firm faith, or at night, and the person passes away before the next morning or evening, they are from the people of Paradise.",src:"Bukhari 6306"},
{id:"health",t:"Dua for health",tr:"Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa ant",n:3,fixed:1,when:"morning",col:"blue",ic:"plant",reward:"O Allah, grant me health in my body, my hearing and my sight. There is no god but You.",src:"Abu Dawud 5090"},
{id:"suffice",t:"Words that suffice",tr:"SubhanAllah, walhamdulillah, wa la ilaha illAllah, wAllahu akbar, wa la hawla wa la quwwata illa billah",n:10,when:"any",col:"butter",ic:"lantern",reward:"The Prophet ﷺ taught these words to a man who said he could not learn the Qur'an, as something that would suffice him.",src:"Abu Dawud 832; Nasa'i 2/143"},
{id:"night",t:"When you wake at night",tr:"La ilaha illallahu wahdahu la sharika lahu, lahul mulku wa lahul hamdu wa huwa 'ala kulli shay'in qadir. Alhamdulillah, wa subhanAllah, wa la ilaha illAllah, wAllahu akbar, wa la hawla wa la quwwata illa billah. Allahumma ighfir li.",n:1,fixed:1,when:"night",col:"peach",ic:"star",reward:"Whoever wakes at night and says this, then asks Allah, will be responded to.",src:"Bukhari (Ubada ibn as-Samit)"},
{id:"kursi",t:"Ayat al-Kursi",tr:"Qur'an 2:255",n:1,fixed:1,when:"both",col:"sage",ic:"book",quran:1,reward:"Said in the morning, protection from devils until evening; said in the evening, protection until morning.",src:"Al-Hakim 1:562 (Sahih)",note:"This is a Qur'anic verse. Hanafi guidance on reciting it during menstruation differs, so ask your scholar. It is left out of suggestions while your period is logged."},
{id:"qadr",t:"Laylat al-Qadr dua",ar:"اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",tr:"Allahumma innaka 'afuwwun tuhibbul 'afwa fa'fu 'anni",n:33,when:"night",col:"butter",ic:"moon",verify:1,reward:"The dua the Prophet ﷺ taught for the Night of Decree.",src:"Tirmidhi 3513 (added from memory, to verify)"}
];
const WHEN={morning:"After Fajr",both:"Morning & evening",night:"At night",any:"Anytime"};
const HEART=[["connected","Connected",""],["grateful","Grateful",""],["overwhelmed","Overwhelmed",""],["distant","Spiritually distant",""],["comfort","Seeking comfort",""],["rest","Needing rest",""]];
const HREC={connected:["bihamdihi","sub100"],grateful:["bihamdihi","juwayriya"],overwhelmed:["hawqala","istighfar"],distant:["istighfar","suffice"],comfort:["hawqala","health"],rest:["health","sub100"]};
const HWHY={connected:"Keep that warmth going.",grateful:"Say it out loud.",overwhelmed:"A short one for a heavy day.",distant:"Coming back is the point. Start small.",comfort:"Gentle words to hold on to.",rest:"Low effort, high comfort."};
const FLOW=[["none","None"],["spotting","Spotting"],["light","Light"],["medium","Medium"],["heavy","Heavy"],["vheavy","Very heavy"]];
const COLORS=[["red","Red","#d23b3b"],["dred","Dark red","#7a1f2a"],["pink","Pink","#f19ab0"],["brown","Brown","#8b5a3c"],["yellow","Yellow","#e8c93a"],["white","White","#fff"],["clear","Clear","#dff0f7"],["black","Black","#222"],["gray","Gray","#999"],["green","Green","#7da45a"]];
const CONS=["Thick","Thin","Watery","Sticky","Creamy","Stretchy","Clumpy","Dry"];
const MOODS=[["happy","","Happy"],["calm","","Calm"],["sad","","Sad"],["anxious","","Anxious"],["irritable","","Irritable"],["sensitive","","Sensitive"],["overwhelmed","","Overwhelmed"],["motivated","","Motivated"],["swings","","Mood swings"]];
const SYMP=[["cramps","Cramps"],["bloating","Bloating"],["headache","Headache"],["back","Lower back"],["breast","Tender breasts"],["fatigue","Fatigue"],["nausea","Nausea"],["dizzy","Dizziness"],["acne","Acne"],["joint","Joint pain"]];
const ENERGY=[["exhausted","Exhausted"],["low","Low"],["moderate","Moderate"],["high","High"]];
const CITIES={"New York":{lat:40.71,lng:-74.0,tz:"America/New_York"},"Chicago":{lat:41.88,lng:-87.63,tz:"America/Chicago"},"Los Angeles":{lat:34.05,lng:-118.24,tz:"America/Los_Angeles"},"Dearborn":{lat:42.32,lng:-83.18,tz:"America/Detroit"},"Toronto":{lat:43.65,lng:-79.38,tz:"America/Toronto"},"London":{lat:51.51,lng:-0.13,tz:"Europe/London"},"Makkah":{lat:21.42,lng:39.83,tz:"Asia/Riyadh"},"Dubai":{lat:25.2,lng:55.27,tz:"Asia/Dubai"},"Karachi":{lat:24.86,lng:67.0,tz:"Asia/Karachi"}};
const RAMADAN_START="2027-02-08"; /* estimated, depends on moon sighting */
const SALAH=[["fajr","Fajr"],["dhuhr","Dhuhr"],["asr","Asr"],["maghrib","Maghrib"],["isha","Isha"]];

/* ---------- prayer times (Hanafi Asr, 15° Fajr/Isha) ---------- */
function tzOff(tz,d){const p={};new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(d).forEach(x=>p[x.type]=x.value);return(Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second)-Math.floor(d.getTime()/1000)*1000)/36e5}
function salahTimes(dateIso,city){
 const R=Math.PI/180,[y,m,d]=dateIso.split("-").map(Number),c=CITIES[city]||CITIES["New York"];
 const tzh=tzOff(c.tz,new Date(Date.UTC(y,m-1,d,12))),jd=Date.UTC(y,m-1,d,12)/864e5+2440587.5,D=jd-2451545;
 const g=((357.529+.98560028*D)%360+360)%360,q=((280.459+.98564736*D)%360+360)%360,L=q+1.915*Math.sin(g*R)+.02*Math.sin(2*g*R),e=23.439-3.6e-7*D;
 let RA=Math.atan2(Math.cos(e*R)*Math.sin(L*R),Math.cos(L*R))/R/15;RA=(RA%24+24)%24;
 const dec=Math.asin(Math.sin(e*R)*Math.sin(L*R))/R;let eqt=q/15-RA;eqt=((eqt+12)%24+24)%24-12;
 const noon=12+tzh-c.lng/15-eqt,T=a=>Math.acos((-Math.sin(a*R)-Math.sin(dec*R)*Math.sin(c.lat*R))/(Math.cos(dec*R)*Math.cos(c.lat*R)))/R/15;
 const asrA=-Math.atan(1/(2+Math.tan(Math.abs(c.lat-dec)*R)))/R;
 return{fajr:noon-T(15),dhuhr:noon+.03,asr:noon+T(asrA),maghrib:noon+T(.833),isha:noon+T(15)};
}
function fmtH(h){h=(h%24+24)%24;let H=Math.floor(h),M=Math.round((h-H)*60);if(M===60){H++;M=0}H%=24;const ap=H>=12?"PM":"AM";return((H%12)||12)+":"+pad(M)+" "+ap}
function nowH(city){const c=CITIES[city]||CITIES["New York"],p={};new Intl.DateTimeFormat("en-US",{timeZone:c.tz,hourCycle:"h23",hour:"numeric",minute:"numeric"}).formatToParts(new Date()).forEach(x=>p[x.type]=x.value);return+p.hour+ +p.minute/60}

/* ---------- state ---------- */
function demo(){
 const t=TODAY,P=[{id:uid(),s:addD(t,-88),e:addD(t,-82)},{id:uid(),s:addD(t,-59),e:addD(t,-53)},{id:uid(),s:addD(t,-31),e:addD(t,-25)},{id:uid(),s:addD(t,-3),e:null}];
 const logs={};logs[addD(t,-3)]={flow:"medium",color:"red",mood:["sensitive"],energy:"low",symp:["cramps","fatigue"]};logs[addD(t,-2)]={flow:"heavy",color:"dred",mood:["calm"],energy:"low",symp:["cramps"]};logs[addD(t,-1)]={flow:"medium",color:"red",mood:["calm"],energy:"moderate",symp:[]};
 logs[addD(t,-24)]={purity:"white",ghusl:"18:30",flow:"none"};
 return{periods:P,logs,fasts:{missed:6,made:2,label:"Ramadan 1447"}};
}
let S=(()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x&&x.v===1)return x}catch(e){}
 const d=demo();return{v:1,name:"",onboarded:false,city:"New York",sample:true,periods:d.periods,logs:d.logs,fasts:d.fasts,done:{},fav:["sub100","bihamdihi"],plan:[],planMode:"salah",custom:[],routine:false,saved:[],read:[],duaWall:[],amen:{},sisters:{}}})();
S.tas=S.tas||{n:0};
function applyTheme(){const t=S.theme||"light",d=t==="dark"||(t==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}
applyTheme();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let tab="home",planDate=TODAY,calMonth=TODAY.slice(0,7),filt="all",learnQ="";

/* ---------- cycle maths (records vs estimates) ---------- */
function cyc(){
 const P=[...S.periods].sort((a,b)=>a.s<b.s?-1:1),last=P[P.length-1],open=P.find(p=>!p.e&&p.s<=TODAY);
 const starts=P.map(p=>p.s),gaps=starts.slice(1).map((s,i)=>diff(s,starts[i])).filter(g=>g>10&&g<90);
 const lens=P.filter(p=>p.e).map(p=>diff(p.e,p.s)+1);
 const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10:null;
 const avgC=avg(gaps),avgP=avg(lens),C=Math.round(avgC||28),PL=Math.round(avgP||5);
 const days=new Set();P.forEach(p=>{const end=p.e||(p.s<=TODAY?TODAY:p.s);for(let d=p.s;d<=end;d=addD(d,1))days.add(d)});
 const pred=new Set(),predStarts=[];if(last){let s=addD(last.s,C);for(let k=0;k<8;k++){predStarts.push(s);for(let i=0;i<PL;i++)pred.add(addD(s,i));s=addD(s,C)}}
 const day=last?diff(TODAY,last.s)+1:null;
 const ram={s:RAMADAN_START,e:addD(RAMADAN_START,29)},ov=[...pred].filter(d=>d>=ram.s&&d<=ram.e).sort();
 return{P,last,open,avgC,avgP,C,PL,days,pred,predStarts,day,ov,ram,estC:!avgC,estP:!avgP,next:predStarts.find(s=>s>TODAY)||predStarts[0]};
}

/* ---------- UI plumbing ---------- */
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display="none",2600)}
function openSheet(h){$("#sheet").innerHTML=`<div class="grab"></div>`+h;$("#ov").classList.add("open");$("#sheet").classList.add("open");$("#sheet").scrollTop=0}
function closeSheet(){$("#ov").classList.remove("open");$("#sheet").classList.remove("open");setTimeout(()=>{if(!$("#sheet").classList.contains("open"))$("#sheet").classList.remove("flt")},350);tas.on=false}
function buzz(){try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
function fire(el){el.classList.remove("bounce");void el.offsetWidth;el.classList.add("bounce")}
function renderNav(){const n=$("#nav");if(!n.dataset.b){n.innerHTML=`<div class="ind"></div>`+TABS.map(([k,l])=>`<button data-act="tab" data-t="${k}" aria-label="${l}">${NAVI[k]}</button>`).join("");n.dataset.b=1;n.style.setProperty("--i",0);void n.offsetWidth}
 requestAnimationFrame(()=>n.style.setProperty("--i",Math.max(0,TABS.findIndex(x=>x[0]===(tab==="tasbih"?"adhkar":tab)))));$$("#nav button").forEach((b,i)=>b.classList.toggle("on",TABS[i][0]===(tab==="tasbih"?"adhkar":tab)))}
function go(t){const f=PAGEFILE[t==="tasbih"?"tasbih":t];if(f&&window.PAGE&&f!==PAGEFILE[window.PAGE]){location.href=f;return}tab=t;ringOff=0;closeSheet();$("#sis")?.remove();$("#les")?.remove();$("#adk")?.remove();render();$("#app").scrollTop=0;$("#app").classList.remove("pg");void $("#app").offsetWidth;$("#app").classList.add("pg")}
function render(){
 if(!S.onboarded){$("#nav").style.display="none";$("#app").innerHTML=welcome();return}
 $("#nav").style.display="flex";renderNav();
 const _a=$("#app"),_y=_a.scrollTop;_a.innerHTML=({home:vHome,cycle:vCycle,adhkar:vAdhkar,tasbih:vTasbih,planner:vPlanner,learn:vLearn})[tab]();_a.scrollTop=_y;
}
let obStep=0,obName="";
function welcome(){
 if(obStep===0)return`<div class="ob" style="align-items:center;text-align:center;justify-content:center;gap:16px;min-height:92%"><div class="hand rise" style="font-size:26px">ThikrCycle</div><div class="rise" style="--d:.1s">${mascot(150)}</div><h1 class="rise" style="--d:.2s">Your cycle changes.<br>Your connection with Allah <em>doesn't.</em></h1><p class="mute rise" style="--d:.3s">A gentle place for dhikr, planning and learning in every phase.</p><input id="nm" class="rise" style="--d:.4s;text-align:center" placeholder="What should we call you?" value="${esc(obName)}"><button class="btn full rise" style="--d:.5s" data-act="obnext">Continue</button></div>`;
 const C=[["Period","Dhikr & du'a stay open","peach","drop"],["Purity","Ghusl, then resume","blue","shower"],["Make-up","Fasts come later","butter","moon"],["Always","Allah is near","sage","heart"]];
 return`<div class="ob"><button class="circ" data-act="obback" aria-label="Back" style="margin-top:2px">‹</button><div style="flex:1;display:flex;flex-direction:column;justify-content:center"><h1 class="rise">Your worship moves through <em>different seasons</em></h1><p class="mute rise" style="text-align:center;margin-top:8px;--d:.12s">Flow with them, not against them.</p>
 <div class="ob-grid">${C.map((c,i)=>`<div class="ob-c c-${c[2]}" style="--d:${i}">${ico(c[3],"#fff",c[2]==="butter"?"#E8CDB8":"#E6DCA8")}<div><h3>${c[0]}</h3><p>${c[1]}</p></div></div>`).join("")}
 <div class="ob-a" style="--d:0;left:50%;top:85px">→</div><div class="ob-a" style="--d:1;left:calc(75% + 3px);top:177px">↓</div><div class="ob-a" style="--d:2;left:50%;top:269px">←</div><div class="ob-a" style="--d:3;left:calc(25% - 3px);top:177px">↑</div></div></div>
 <div class="dots"><i></i><i class="on"></i></div><button class="btn full rise" style="--d:.9s" data-act="start">Let's begin</button></div>`}

function topBar(sub,extra,back){
 return`<div class="row sp topbar"><div class="row" style="gap:10px">${back?`<button class="circ" data-act="tab" data-t="${back}" aria-label="Back" style="width:38px;height:38px">‹</button>`:""}<button class="avt" data-act="settings" aria-label="Menu" style="border:0;cursor:pointer">${esc((S.name||"S")[0].toUpperCase())}</button><div><h3>Hey, ${esc(S.name||"sister")}</h3><p class="tiny">${sub}</p></div></div><div class="row" style="gap:8px">${extra||""}<button class="circ" data-act="bell" aria-label="Notifications">${mi("bell")}</button></div></div>`}
/* ---------- HOME ---------- */
function dayStrip(days,sel){const c=cyc();return `<div class="strip">${days.map(s=>{const it=S.plan.filter(p=>p.date===s),f=it.length?Math.round(it.filter(p=>p.done).length/it.length*100):0;return `<div class="day ${s===sel?"today":""}" data-act="planday" data-d="${s}">${DOW[parse(s).getDay()]}<div class="dc" style="--f:${f}%">${parse(s).getDate()}</div><i style="${c.days.has(s)?"background:var(--peach);border:1.3px solid var(--ink)":c.pred.has(s)?"border:1.3px dashed var(--navy)":""}"></i></div>`}).join("")}</div>`}
function tileA(a){const dn=(S.done[TODAY]||[]).includes(a.id);return `<div class="tl c-${a.col}" data-act="adhkar" data-id="${a.id}">${ico(a.ic)}<div class="tt">${esc(a.t)}</div>${dn?'<span class="chk">✓</span>':""}</div>`}

function suggest(){
 const c=cyc(),lg=S.logs[TODAY]||{},bleeding=!!c.open,hr=new Date().getHours();
 let ids=lg.heart?HREC[lg.heart]:null;
 if(!ids){ids=hr<12?["bihamdihi","juwayriya","health"]:hr>=19?["istighfar","night","sub100"]:["sub100","hawqala","suffice"];if(lg.energy==="exhausted"||lg.energy==="low")ids=["health","hawqala"]}
 return ids.map(i=>ADHKAR.find(a=>a.id===i)).filter(a=>a&&!(bleeding&&a.quran)).slice(0,3);
}
function mini(a,extra=""){return`<button class="pc c-${a.col}" data-act="adhkar" data-id="${a.id}" style="text-align:left;cursor:pointer;width:100%;font:inherit;display:flex;gap:12px;align-items:center"><div style="width:52px;flex:none">${ico(a.ic,COL[a.col]==="#E6DCA8"?"#fff":"#fff")}</div><div style="flex:1"><h3>${esc(a.t)}</h3><p class="tiny" style="color:#4a4a42">${extra||WHEN[a.when]}${(S.done[TODAY]||[]).includes(a.id)?" · done today ✓":""}</p></div><span style="font-size:20px">›</span></button>`}
function vHome(){
 const c=cyc(),lg=S.logs[TODAY]||{},t=salahTimes(TODAY,S.city),nh=nowH(S.city),city=S.city;
 let nx=SALAH.find(([k])=>t[k]>nh);const nxt=nx?nx:["fajr","Fajr (tomorrow)"];const dur=nx?t[nx[0]]-nh:24-nh+t.fajr;
 const wk=[];const d0=parse(TODAY);d0.setDate(d0.getDate()-d0.getDay());for(let i=0;i<7;i++){const s=iso(new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()+i));wk.push(s)}
 const rd=diff(RAMADAN_START,TODAY);
 const todayPlan=S.plan.filter(p=>p.date===TODAY);const dn=todayPlan.filter(p=>p.done).length;
 const status=c.open?`Day ${diff(TODAY,c.open.s)+1} of your period`:(c.day?`Cycle day ${c.day}`:"No cycle logged yet");
 return`${topBar(fmtD(TODAY))}
 <div style="margin:14px 0">${dayStrip(wk,TODAY)}</div>
 <div class="pc c-butter row" style="gap:12px"><div style="width:62px;flex:none">${ico("lantern","#fff","#E8CDB8")}</div><div><p class="tiny" style="color:#4a4a42">RAMADAN IS COMING · ESTIMATE</p><h2>${rd>0?rd+" days to go":"Ramadan mubarak"}</h2><p class="tiny" style="color:#4a4a42">Expected around ${fmtD(RAMADAN_START)}, depending on moon sighting.</p></div></div>
 <div class="sec"><h2>Next salah</h2><button class="chip" data-act="city">${mi("pin")} ${esc(city)}</button></div>
 <div class="pc c-blue row sp"><div><h2>${nxt[1]}</h2><p class="mute" style="color:#2d4150">in ${Math.floor(Math.round(dur*60)/60)}h ${Math.round(dur*60)%60}m</p></div><div class="hand" style="color:#2b2f33;font-size:34px">${nx?fmtH(t[nx[0]]):fmtH(t.fajr)}</div></div>
 <div class="sec"><h2>Dhikr for today</h2><button class="chip" data-act="tab" data-t="adhkar">See all</button></div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${suggest().map(tileA).join("")}</div>
 <div class="sec"><h2>Cycle</h2><button class="chip" data-act="tab" data-t="cycle">Open</button></div>
 <div class="card row sp"><div class="row"><div style="width:48px">${ico("drop",c.open?"#E8CDB8":"#BFCBB3")}</div><div><h3>${status}</h3><p class="tiny">${c.open&&c.avgP?`Your recent periods lasted about ${Math.round(c.avgP)} days (estimate)`:c.next?`Next period estimated around ${fmtD(c.next)}`:"Log your first period"}</p></div></div><button class="btn sm" data-act="log" data-d="${TODAY}">Log</button></div>
 ${c.open&&S.sample===false?"":""}
 ${c.open?`<div class="card" style="margin-top:10px;background:var(--sage);color:#2b2f33"><div class="row"><div style="width:44px;flex:none">${ico("plant","#fff","#E8CDB8")}</div><div><h3>Stay connected at salah time</h3><p class="tiny" style="color:#3b3b34">Dhikr, du'a and istighfar stay open to you. ${S.routine?"Your period routine is on.":"Want gentle reminders at each salah?"}</p></div></div>${S.routine?"":`<button class="btn sm" style="margin-top:10px" data-act="routineOffer">Turn on period routine</button>`}</div>`:""}
 <div class="sec"><h2>Today's plan</h2><button class="chip" data-act="tab" data-t="planner">Planner</button></div>
 ${todayPlan.length?`<div class="card row sp"><p>${dn} of ${todayPlan.length} done</p><div class="bar" style="width:55%"><i style="width:${Math.round(dn/todayPlan.length*100)}%"></i></div></div>`:`<div class="card" style="text-align:center"><div style="width:72px;margin:0 auto">${ico("tea")}</div><p class="mute">Nothing planned yet. Drag a dhikr into your day.</p><button class="btn sm" style="margin-top:8px" data-act="tab" data-t="planner">Plan my day</button></div>`}
 <div class="sec"><h2>Sisterhood</h2></div>
 <button class="pc c-peach row" data-act="sisters" style="width:100%;text-align:left;font:inherit;cursor:pointer;gap:12px"><div style="width:52px;flex:none">${ico("hands","#fff","#E6DCA8")}</div><div style="flex:1"><h3>Sisterhood</h3><p class="tiny" style="color:#4a4a42">Community, My Sisters and Du'a Wall. Preview.</p></div>›</button>
 <p class="tiny" style="margin-top:18px;text-align:center">Prototype. Islamic content is draft and awaiting Hanafi scholar review.</p>`;
}

/* ---------- CYCLE ---------- */
let ringOff=0;
const PH={period:["Period","#E8CDB8"],fol:["Follicular","#BFCBB3"],ovu:["Ovulation","#E6DCA8"],lut:["Luteal","#CFC8DC"]};
function dInfo(off){
 const c=cyc(),d=addD(TODAY,off);if(!c.last)return{d,none:true,c};
 const starts=[...new Set([...c.P.map(p=>p.s),...c.predStarts])].sort();
 let s=null;for(const x of starts)if(x<=d)s=x;
 if(!s)return{d,before:true,c};
 const nx=starts.find(x=>x>d)||addD(s,c.C),len=Math.max(diff(nx,s),1),k=diff(d,s)+1;
 const rp=c.P.find(p=>p.s===s),plS=rp?(rp.e?diff(rp.e,rp.s)+1:Math.max(c.PL,k)):c.PL;
 const rec=c.days.has(d),onP=rec||c.pred.has(d),O=Math.max(plS+3,len-14);
 const ph=onP?"period":k<O-1?"fol":k<=O+1?"ovu":"lut";
 const ram=d>=c.ram.s&&d<=c.ram.e;
 return{d,c,k,len,onP,rec,ph,ram,away:diff(nx,d),est:!rec&&(off>0||onP),O,plS};
}
function ringCenter(i){
 if(i.none)return`<p class="tiny">${fmtD(i.d)}</p><h2>Ready when you are</h2><p class="tiny">Log your period start to begin</p>`;
 if(i.before)return`<p class="tiny">${fmtD(i.d)}</p><h2>Before your records</h2><p class="tiny">Nothing logged yet</p>`;
 const [nm,col]=PH[i.ph],off=diff(i.d,TODAY);
 const line=i.onP?`${off<=0&&i.rec?"On your period":"Likely on your period"} · day ${i.k}`:off<0?`Next period came ${i.away} day${i.away===1?"":"s"} later`:`Period in ${i.away} day${i.away===1?"":"s"}`;
 return`<p class="tiny">${off===0?"Today · ":""}${fmtD(i.d)}</p><h2 style="line-height:1.15"><span class="dot" style="background:${col};border:1.3px solid #2b2f33;width:11px;height:11px;margin-right:6px"></span>${nm}</h2><p class="tiny">${line}${i.est?" · estimate":""}</p>`;
}
function ringExtra(i){
 if(i.none||i.before)return"";
 const t=[];if(i.onP)t.push(`<span class="badge">Dhikr &amp; du'a stay open</span>`);if(i.ram)t.push(`<span class="badge">Ramadan (est.)</span>`);
 if(i.ph==="ovu")t.push(`<span class="badge">Estimated</span>`);
 return t.join(" ");
}
function ringPos(i,C){const k=Math.min(i.k||1,C),ang=((k-.5)/C)*2*Math.PI;return[110+84*Math.sin(ang),110-84*Math.cos(ang)]}
function ringSVG(c){
 const R=84,CIR=2*Math.PI*R,C=c.C,i=dInfo(ringOff),PL=i.plS&&!i.none?Math.min(i.plS,C-8):c.PL,O=Math.min(Math.max(PL+3,C-14),C-3);
 const seg=(a,b,col,w=22)=>`<circle cx="110" cy="110" r="${R}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${Math.max(0,(b-a)/C*CIR-8)} ${CIR}" stroke-dashoffset="${-(a/C*CIR+4)}" transform="rotate(-90 110 110)"/>`;
 const [mx,my]=ringPos(i,C);
 return`<svg id="ringsvg" viewBox="0 0 220 220" width="100%" style="max-width:290px;display:block;margin:0 auto;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none" role="slider" aria-label="Drag around the ring to see another day of your cycle" data-c="${C}">
 <circle cx="110" cy="110" r="${R}" fill="none" stroke="#2b2f33" stroke-opacity=".12" stroke-width="26"/>${seg(0,PL,PH.period[1])}${seg(PL,O-1,PH.fol[1])}${seg(O-1,O+1,PH.ovu[1])}${seg(O+1,C,PH.lut[1])}
 ${c.last?`<g id="rm" transform="translate(${mx} ${my})"><circle r="17" fill="#fff" stroke="#2b2f33" stroke-width="2"/><text id="rmt" y="5" text-anchor="middle" font-weight="600" font-size="14" fill="#2b2f33">${i.k||""}</text></g>`:""}</svg>`;
}
function setRing(off){
 const c=cyc();if(!c.last)return;const lo=diff(c.P[0].s,TODAY),hi=c.C*6;ringOff=Math.max(lo,Math.min(hi,off));
 const i=dInfo(ringOff),C=c.C,[x,y]=ringPos(i,C);
 $("#rm")?.setAttribute("transform",`translate(${x} ${y})`);const t=$("#rmt");if(t)t.textContent=i.k||"";
 const rc=$("#rc");if(rc)rc.innerHTML=ringCenter(i);const rx=$("#rx");if(rx)rx.innerHTML=ringExtra(i);
 const tb=$("#rtoday");if(tb)tb.style.visibility=ringOff?"visible":"hidden";
}
let ringDrag=false;
function ringAt(e){const sv=$("#ringsvg");if(!sv)return;const r=sv.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
 let th=Math.atan2(dx,-dy);if(th<0)th+=2*Math.PI;const C=+sv.dataset.c,k1=Math.min(C,Math.max(1,Math.round(th/(2*Math.PI)*C+.5)));
 const i=dInfo(ringOff);if(!i.k)return;const k0=Math.min(i.k,C);let dl=k1-k0;if(dl>C/2)dl-=C;if(dl<-C/2)dl+=C;if(dl)setRing(ringOff+dl);}
document.addEventListener("pointerdown",e=>{if(e.target.closest&&e.target.closest("#ringsvg")){ringDrag=true;try{e.target.setPointerCapture&&e.target.setPointerCapture(e.pointerId)}catch(_){}ringAt(e);e.preventDefault()}});
document.addEventListener("pointermove",e=>{if(ringDrag){ringAt(e);e.preventDefault()}});
["pointerup","pointercancel"].forEach(n=>document.addEventListener(n,()=>{if(ringDrag){ringDrag=false;buzz()}}));
function vCycle(){
 const c=cyc(),f=S.fasts,rem=Math.max(0,f.missed-f.made),ramDays=c.ov.length;
 const status=c.open?`Day ${diff(TODAY,c.open.s)+1} of your period`:c.last?`Cycle day ${c.day}`:"Ready when you are";
 const sub=c.open?(c.avgP?`Recent periods lasted about ${Math.round(c.avgP)} days`:"Log the end when it stops"):c.next?`Next period estimated ${fmtD(c.next)}`:"Log your period start to begin";
 const m=calMonth,[yy,mm]=m.split("-").map(Number),first=new Date(yy,mm-1,1),dim=new Date(yy,mm,0).getDate();
 let cells=DOW.map(d=>`<div class="h">${d[0]}</div>`).join("")+"<span></span>".repeat(first.getDay());
 for(let d=1;d<=dim;d++){const s=m+"-"+pad(d),lg=S.logs[s]||{};const k=[c.days.has(s)?"p":c.pred.has(s)?"pr":"",s===TODAY?"t":"",lg.flow==="spotting"||(lg.flow&&lg.flow!=="none"&&!c.days.has(s))?"s":"",lg.ghusl?"g":""].join(" ");cells+=`<button class="${k}" data-act="log" data-d="${s}" aria-label="${s}">${d}</button>`}
 const cyclesList=[...c.P].reverse().slice(0,3).map((p,i,arr)=>{const len=p.e?diff(p.e,p.s)+1:diff(TODAY,p.s)+1;const nxtS=(c.P[c.P.indexOf(p)+1]||{}).s;const cl=nxtS?diff(nxtS,p.s):null;const N=Math.max(cl||28,len);return`<div class="card" style="margin-bottom:8px"><p style="font-weight:800">${fmtD(p.s)}${p.e?"":" · ongoing"}</p><p class="tiny">${len}-day period${cl?` · ${cl}-day cycle`:""}</p><div style="margin-top:6px">${Array.from({length:Math.min(N,35)},(_,k)=>`<span class="dot" style="background:${k<len?"#E8CDB8":"transparent"};border:1.3px solid var(--ink);opacity:${k<len?1:.35}"></span>`).join("")}</div></div>`}).join("");
 return`${topBar("Gentle tracking, no pressure")}<div class="row sp" style="margin-top:16px"><h1>Cycle</h1><button class="chip" data-act="copysum">Copy summary</button></div>
 <div class="card" style="margin-top:12px;text-align:center"><div style="position:relative">${ringSVG(c)}<div style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none"><div id="rc" style="max-width:130px">${ringCenter(dInfo(ringOff))}</div></div></div>
 ${c.last?`<div class="row" style="justify-content:center;gap:8px;margin-top:8px"><button class="circ" style="width:34px;height:34px" data-act="ringstep" data-n="-1" aria-label="Previous day">‹</button><button class="chip" id="rtoday" data-act="ringtoday" style="visibility:${ringOff?"visible":"hidden"}">Back to today</button><button class="circ" style="width:34px;height:34px" data-act="ringstep" data-n="1" aria-label="Next day">›</button></div><div id="rx" class="row" style="justify-content:center;flex-wrap:wrap;gap:6px;margin-top:8px;min-height:24px">${ringExtra(dInfo(ringOff))}</div><p class="tiny" style="margin-top:6px">Drag the ring to travel through your cycle.</p>`:""}
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn full" data-act="${c.open?"endperiod":"startperiod"}">${c.open?"Period ended":"Period started"}</button><button class="btn alt full" data-act="log" data-d="${TODAY}">Log today</button></div>
 <p class="tiny" style="margin-top:8px">The ring shows what you recorded plus an estimate for the rest. It never decides your religious status.</p></div>
 <div class="sec"><h2>Calendar</h2><div class="row"><button class="circ" style="width:34px;height:34px" data-act="mon" data-n="-1">‹</button><span style="font-weight:800;min-width:110px;text-align:center">${MON[mm-1]} ${yy}</span><button class="circ" style="width:34px;height:34px" data-act="mon" data-n="1">›</button></div></div>
 <div class="card"><div class="cal">${cells}</div><div class="row" style="flex-wrap:wrap;gap:12px;margin-top:10px"><span class="tiny"><span class="dot" style="background:var(--peach);border:1.3px solid var(--ink)"></span>Logged</span><span class="tiny"><span class="dot" style="border:1.3px dashed var(--navy)"></span>Estimated</span><span class="tiny"><span class="dot" style="background:var(--navy)"></span>Spotting/other</span><span class="tiny"><span class="dot" style="background:var(--blue);border:1.3px solid var(--ink)"></span>Ghusl</span></div><p class="tiny" style="margin-top:6px">Tap any date to view or add an entry.</p></div>
 <div class="sec"><h2>Ramadan outlook</h2><span class="badge">estimate</span></div>
 <div class="pc c-butter"><div class="row" style="gap:12px"><div style="width:56px;flex:none">${ico("lantern","#fff","#E8CDB8")}</div><div><h3>${c.last?(ramDays?`Your period may overlap about ${ramDays} days of Ramadan`:"Your next cycles may not overlap Ramadan"):"Log a period to see an outlook"}</h3><p class="tiny" style="color:#4a4a42">Based on your recorded pattern. Cycles vary, so treat it as a planning aid only.</p></div></div><button class="btn sm" style="margin-top:10px" data-act="tab" data-t="planner">Plan stay-connected dhikr</button></div>
 <div class="sec"><h2>Missed fasts</h2><span class="tiny">${esc(f.label)}</span></div>
 <div class="card"><div class="row sp" style="text-align:center"><div><h1>${f.missed}</h1><p class="tiny">missed</p></div><div><h1>${f.made}</h1><p class="tiny">made up</p></div><div><h1>${rem}</h1><p class="tiny">remaining</p></div></div><div class="bar" style="margin:12px 0"><i style="width:${f.missed?Math.round(f.made/f.missed*100):0}%"></i></div>
 <div class="row" style="flex-wrap:wrap"><button class="chip" data-act="fast" data-n="made">＋ Made up one</button><button class="chip" data-act="fast" data-n="missed">＋ Add missed</button><button class="chip" data-act="fast" data-n="undo">Undo</button><button class="chip" data-act="fastplan">${mi("cal")} Schedule</button></div></div>
 <div class="sec"><h2>Your history</h2></div>
 <div class="row" style="gap:10px;margin-bottom:10px"><div class="pc c-sage" style="flex:1;text-align:center"><h1>${c.avgC?Math.round(c.avgC):"–"}</h1><p class="tiny" style="color:#3b3b34">avg cycle days</p></div><div class="pc c-peach" style="flex:1;text-align:center"><h1>${c.avgP?Math.round(c.avgP):"–"}</h1><p class="tiny" style="color:#3b3b34">avg period days</p></div></div>
 ${cyclesList||`<div class="card" style="text-align:center"><div style="width:70px;margin:0 auto">${ico("cal")}</div><p class="mute">Your history will appear here.</p></div>`}
 <p class="tiny">Recorded entries and estimates are always shown separately. Your recorded colours, flow and dates can help when you speak with a qualified scholar or a doctor.</p>
 <div class="card" style="margin-top:14px;background:var(--butter);color:#2b2f33"><h3>When to see a doctor</h3><p class="tiny" style="color:#3b3b34">Soaking through a pad every hour, severe pain, fever, dizziness or fainting, or bleeding that worries you. Seek medical care promptly.</p></div>
 <button class="btn alt full" style="margin-top:14px" data-act="learnlink">Learn: what this means for my worship</button>`;
}

/* ---------- LOG SHEET ---------- */
let draft=null,draftDate=null;
function chipg(k,list,multi){return`<div class="chips" data-g="${k}" data-m="${multi?1:0}">${list.map(([v,l,x])=>{const on=multi?(draft[k]||[]).includes(v):draft[k]===v;return`<button class="chip ${on?"on":""}" data-act="chip" data-k="${k}" data-v="${v}">${k==="color"?`<span class="dot" style="background:${x};border:1.2px solid #2b2f33;width:13px;height:13px"></span>`:""}${l}</button>`}).join("")}</div>`}
function openLog(d){
 draftDate=d;const L=S.logs[d]||{};draft=JSON.parse(JSON.stringify(L));const c=cyc();const inP=c.days.has(d);const isOpenStart=c.P.some(p=>p.s===d),isEnd=c.P.some(p=>p.e===d);
 openSheet(`<div class="row sp"><div><h2>${d===TODAY?"Today":fmtD(d)}</h2><p class="tiny">${d===TODAY?fmtD(d):""}${inP?" · period day":c.pred.has(d)?" · estimated period day":""}</p></div><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div>
 <div class="row" style="margin:12px 0;flex-wrap:wrap">${(isOpenStart||inP)?"":`<button class="btn sm" data-act="pstart" data-d="${d}">Period started here</button>`}${(c.P.some(p=>!p.e&&p.s<=d)&&!isEnd)?`<button class="btn sm alt" data-act="pend" data-d="${d}">Period ended here</button>`:""}</div>
 <details class="acc" open><summary>Bleeding &amp; flow</summary><p class="tiny" style="margin-bottom:6px">Flow</p>${chipg("flow",FLOW)}<p class="tiny" style="margin:12px 0 6px">Colour</p>${chipg("color",COLORS.slice(0,6).map(x=>[x[0],x[1],x[2]]))}
 <details style="margin-top:8px"><summary class="tiny" style="cursor:pointer">More colours</summary><div style="margin-top:6px">${chipg("color",COLORS.slice(6))}</div></details>
 <p class="tiny" style="margin:12px 0 6px">Consistency</p>${chipg("cons",CONS.map(x=>[x.toLowerCase(),x]),true)}<p class="tiny" style="margin:12px 0 6px">Blood clots</p>${chipg("clots",[["none","None"],["small","Small"],["medium","Medium"],["large","Large"]])}
 <label class="row" style="margin-top:12px"><input type="checkbox" id="irr" ${draft.irregular?"checked":""} style="width:20px"> <span>Unexpected or irregular bleeding</span></label></details>
 <details class="acc"><summary>Purity &amp; ghusl</summary><p class="tiny" style="margin-bottom:6px">What did you observe?</p>${chipg("purity",[["dry","Dryness"],["white","White discharge"],["unsure","Not sure"]])}
 <p class="tiny" style="margin:12px 0 6px">Time bleeding stopped (optional)</p><input type="time" id="stop" value="${draft.stop||""}">
 <label class="row" style="margin-top:12px"><input type="checkbox" id="gh" ${draft.ghusl?"checked":""} style="width:20px"> <span>I completed ghusl</span></label><input type="time" id="ght" value="${draft.ghusl||""}" style="margin-top:8px">
 <label class="row" style="margin-top:12px"><input type="checkbox" id="ret" ${draft.returned?"checked":""} style="width:20px"> <span>Bleeding returned after apparent purity</span></label>
 <p class="tiny" style="margin-top:8px">Just record what happened. If you are unsure what it means for your worship, ask a qualified Hanafi scholar.</p></details>
 <details class="acc"><summary>Mood, energy &amp; body</summary><p class="tiny" style="margin-bottom:6px">Mood</p>${chipg("mood",MOODS.map(x=>[x[0],x[2],x[1]]),true)}<p class="tiny" style="margin:12px 0 6px">Energy</p>${chipg("energy",ENERGY)}<p class="tiny" style="margin:12px 0 6px">Symptoms</p>${chipg("symp",SYMP,true)}</details>
 <details class="acc"><summary>How is your heart?</summary>${chipg("heart",HEART.map(x=>[x[0],x[1],x[2]]))}</details>
 <details class="acc" open><summary>Private note</summary><textarea id="note" rows="3" placeholder="Anything you want to remember or ask a scholar">${esc(draft.note||"")}</textarea><label class="row" style="margin-top:8px"><input type="checkbox" id="unc" ${draft.uncertain?"checked":""} style="width:20px"> <span>I'm not certain about this entry</span></label></details>
 <button class="btn full" style="margin-top:14px" data-act="savelog">Save</button>
 ${L&&Object.keys(L).length?`<button class="btn alt full" style="margin-top:8px" data-act="dellog">Delete this entry</button>`:""}`);
}

/* ---------- ADHKAR ---------- */
function allAdhkar(){return[...ADHKAR,...S.custom.map(c=>({...c,col:"blue",ic:"pen",when:"any",custom:1}))]}
function findA(id){return allAdhkar().find(a=>a.id===id)}
const FILTERS=[["all","All"],["morning","Morning"],["evening","Evening"],["hr","High Reward"],["dua","Dua"]];
const HR=["sub100","bihamdihi","hawqala","juwayriya","istighfar","suffice","kursi"],DUA=["istighfar","health","qadr","night"];
let adhQ="";
const shortT=t=>t.replace(/\s*×\s*\d+/g,"");
function catOk(a,f){return f==="all"||(f==="morning"&&(a.when==="morning"||a.when==="both"))||(f==="evening"&&(a.when==="both"||a.when==="night"))||(f==="hr"&&HR.includes(a.id))||(f==="dua"&&(DUA.includes(a.id)||a.custom))}
function adCard(a){
 const fav=S.fav.includes(a.id),dn=(S.done[TODAY]||[]).includes(a.id);
 return`<div class="sc c-${a.col} lite adc" data-act="adhkar" data-id="${a.id}"><div class="row sp" style="align-items:flex-start">${dn?`<span class="dchk" aria-label="Done today">${mi("check")}</span>`:"<span></span>"}${ico(a.ic)}</div>
 <h3>${esc(shortT(a.t))}</h3>
 <div class="row" style="justify-content:flex-end"><button class="hrt ${fav?"on":""}" data-act="fav" data-id="${a.id}" aria-label="${fav?"Remove from favourites":"Add to favourites"}">${fav?mi("heart").replace('fill="none"','fill="currentColor"'):mi("heart")}</button></div></div>`}
let favAll=false;
function adLists(){
 const q=adhQ.trim().toLowerCase(),all=allAdhkar().filter(a=>!q||(a.t+" "+(a.tr||"")).toLowerCase().includes(q));
 const favs=all.filter(a=>S.fav.includes(a.id)).reverse(),shown=favAll||q?favs:favs.slice(0,2),lib=all.filter(a=>catOk(a,filt));
 return`<div class="row sp" style="margin-top:20px"><h2 class="row" style="gap:8px">Your favorites <span style="color:#C46A7C">${mi("heart").replace('fill="none"','fill="currentColor"').replace('width="15" height="15"','width="20" height="20"')}</span></h2>${favs.length>2&&!q?`<button class="chip" data-act="favall">${favAll?"Show less":"See all "+favs.length}</button>`:""}</div>
 ${shown.length?`<div class="sgrid" style="grid-template-columns:1fr 1fr;margin-top:10px">${shown.map(adCard).join("")}</div><p class="tiny" style="margin-top:10px">Tap any card to learn the reward and use the digital tasbih.</p>`:`<div class="card" style="margin-top:10px;text-align:center;border:1.3px dashed rgba(60,60,67,.2);background:none"><p class="mute">${q?"No favorites match.":"Tap the heart on any card to pin it here."}</p></div>`}
 <h2 class="row" style="gap:8px;margin-top:24px">Athkar library <span style="color:#8FA285">${mi("book").replace('width="15" height="15"','width="20" height="20"')}</span></h2>
 <div class="tabs3" id="adf">${FILTERS.map(([k,l])=>`<button class="chip ${filt===k?"on":""}" data-act="filt" data-v="${k}">${l}</button>`).join("")}</div>
 <div class="sgrid" style="grid-template-columns:1fr 1fr">${lib.map(adCard).join("")}${q||filt!=="all"&&filt!=="dua"?"":`<div class="sc lite" data-act="newdua" style="border:1.3px dashed rgba(60,60,67,.25);align-items:center;justify-content:center;text-align:center;background:none"><div style="width:34px">${ico("pen")}</div><h3>My own du'a</h3></div>`}</div>
 ${lib.length||!q?"":`<p class="tiny" style="margin-top:8px">Nothing found.</p>`}`}
function vAdhkar(){
 if(!FILTERS.some(f=>f[0]===filt))filt="all";
 return`${topBar("Discover &amp; save athkar",`<button class="circ tbtn" data-act="tab" data-t="tasbih" aria-label="Open Tasbih">${mi("tasbih")}</button>`)}
 <div class="srch">${mi("search")}<input id="asq" placeholder="Search athkar or dua..." value="${esc(adhQ)}" autocomplete="off"></div>
 <div id="adlist">${adLists()}</div>
 <p class="tiny" style="margin-top:16px;text-align:center">References come from your notes. Items marked "verify" were added from memory. All awaiting scholar review.</p>`;
}
const tas={on:false,id:null,count:0,goal:1};
const BEADC=["#E7B9C1","#CFC6E0","#BFD4C3","#BCD0E3","#EBCDB9"],BN=33;
function beadSvg(id,count){
 const rad=122;let b=`<circle cx="150" cy="150" r="${rad}" fill="none" stroke="#CDB9BD" stroke-width="2.2"/>`;
 for(let i=0;i<BN;i++){const t=i/BN*2*Math.PI,x=150+rad*Math.sin(t),y=150-rad*Math.cos(t);
  b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="${BEADC[i%5]}" stroke="#8A7479" stroke-opacity=".5" stroke-width="1.5"/><circle cx="${(x-4.2).toFixed(1)}" cy="${(y-4.2).toFixed(1)}" r="3.4" fill="#fff" opacity=".75"/>`}
 const m=12*360/BN*Math.PI/180,mx=150+rad*Math.sin(m),my=150-rad*Math.cos(m);
 return`<svg id="${id}" viewBox="0 0 300 300" width="100%" style="display:block" aria-hidden="true"><g class="bg" style="transform-origin:150px 150px;transform:rotate(${-count*360/BN}deg);transition:transform .22s cubic-bezier(.3,1.4,.5,1)">${b}</g><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="20" fill="none" stroke="#fff" stroke-width="4"/><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="21" fill="none" stroke="#E7B9C1" stroke-opacity=".55" stroke-width="2"/></svg>`}
function spinBeads(id,count){const g=$("#"+id+" .bg");if(g)g.style.transform=`rotate(${-count*360/BN}deg)`}
/* ---- adhkar: 2-step page ---- */
const adk={id:null,step:1};
function openAdhkar(id,step){const a=findA(id);if(!a)return;adk.id=id;adk.step=step||1;tas.on=true;tas.id=id;tas.count=0;tas.goal=a.n||1;adkRender()}
function adkRender(){
 const a=findA(adk.id);if(!a)return;const c=cyc(),blockQ=a.quran&&c.open,st=adk.step,fav=S.fav.includes(a.id);
 let d=$("#adk");if(!d){d=document.createElement("div");d.id="adk";d.className="full-ov";d.style.zIndex=36;$("#device").appendChild(d)}
 const head=`<div class="row sp"><button class="circ" data-act="${st===2?"adkback":"adkclose"}" aria-label="Back">‹</button><h3 style="flex:1;text-align:center;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(a.t)}</h3><button class="circ" data-act="fav" data-id="${a.id}" aria-label="Favourite">${fav?"★":"☆"}</button></div>`;
 const pill=blockQ?"":`<div class="spill"><span>Step ${st} of 2</span><i class="sd ${st===1?"on":""}">${st===1?"1":"✓"}</i><b></b><i class="sd ${st===2?"on":""}">2</i></div>`;
 const title=`<div class="row sp" style="margin-top:14px;align-items:center"><div><div style="min-height:30px">${pill}</div><h1 style="margin-top:10px;max-width:230px">${esc(a.t)}</h1></div><div class="blob">${bigIc(a.ic)}</div></div>`;
 const arab=`<div class="card c-blue" style="margin-top:14px;text-align:center">${a.ar?`<div class="ar">${a.ar}</div>`:""}<p class="mute" style="margin-top:4px;${a.ar?"":"color:#2b2f33"}">${esc(a.tr||"")}</p></div>`;
 let body;
 if(st===1||blockQ){
  body=arab+(a.reward?`<div class="card c-peach" style="margin-top:12px"><div class="row" style="gap:10px;margin-bottom:8px">${ico(a.ic)}<h3>Listed reward &amp; hadith</h3></div><p>${esc(a.reward)}</p><p class="tiny" style="margin-top:8px">${esc(a.src||"")}${a.verify?" · <b>verify</b>":""}</p></div>`:"")
  +(blockQ?`<div class="card c-butter" style="margin-top:12px"><p class="tiny" style="color:#3b3b34">${esc(a.note||"")}</p></div>`:a.note?`<p class="tiny" style="margin-top:8px">${esc(a.note)}</p>`:"")
  +(blockQ?`<button class="btn full" style="margin-top:16px" data-act="adkdone" data-id="${a.id}">Mark as done ✓</button>`
   :`<div class="card row" style="margin-top:12px;gap:10px;background:#fff;border:1px solid rgba(60,60,67,.1)">${ico("bulb")}<p>Step 2 up next: Digital Tasbih (${tas.goal}×)</p></div><button class="btn full" style="margin-top:16px" data-act="adknext">Next →</button><button class="tlink" data-act="adkskip">Skip to Tasbih</button><button class="tlink" data-act="sched" data-id="${a.id}">Add to my planner</button>`);
 }else{
  body=arab+`<div class="card" style="margin-top:12px;text-align:center"><div class="row" style="gap:8px;justify-content:center"><b>Digital Tasbih</b></div>
  <div style="position:relative;max-width:250px;margin:6px auto 0">${beadSvg("ab",0)}<div class="bctr" data-act="tap"><div class="bn" id="tc">0</div><p class="tiny" id="tgl">/ ${tas.goal}</p></div></div><p class="tiny">beads completed</p>
  <div class="row" style="justify-content:center;gap:10px;margin-top:10px"><button class="btn tapb" data-act="tap">+1 Tap to count</button><button class="chip" data-act="reset">Reset</button></div>
  ${a.fixed?"":`<p class="tiny" style="margin-top:10px">Your goal <button class="chip" data-act="goal" data-n="-1" style="padding:2px 9px">−</button> <button class="chip" data-act="goal" data-n="1" style="padding:2px 9px">＋</button></p>`}</div>
  <button class="btn full" style="margin-top:16px" data-act="adkdone" data-id="${a.id}">I'm done</button>`;
 }
 d.innerHTML=head+title+body;d.scrollTop=0;
}
function tap(){
 tas.count++;buzz();const tc=$("#tc");if(!tc)return;tc.textContent=tas.count;spinBeads("ab",tas.count);fire(tc);
 if(tas.count===tas.goal){toast("Mashallah, goal reached");buzz();setTimeout(buzz,120)}
}
/* ---- tasbih tab ---- */
const tim={end:0,t0:0,min:5,iv:null,n0:0,board:null};
const fmtT=sec=>{const t=Math.max(0,Math.floor(sec));return Math.floor(t/60)+":"+pad(t%60)};
function ensureCode(){if(!S.tcode){S.tcode="TS-"+(100+Math.floor(Math.random()*900));save()}return S.tcode}
function vTasbih(){
 const n=S.tas.n,run=tim.end>0,B=tim.board,fr=S.tfriend,code=ensureCode(),me=esc(S.name||"sister");
 const hdr=`${topBar("Ready to reflect?","","adhkar")}
 <h1 style="margin-top:16px">Tasbih Challenge</h1>`;
 if(B){
  const row=(nm,c,you)=>`<div class="row" style="gap:12px;padding:10px 0;border-top:1px solid rgba(60,60,67,.08)"><div class="avt" style="${you?"":"background:#DDD5EA"}">${esc(nm[0])}</div><div style="flex:1"><b>${esc(nm)}${you?" (You)":""}</b><p class="tiny">${c} dhikr · Completed!</p></div>${mi("check")}</div>`;
  return hdr+`<div class="card c-butter" style="margin-top:16px;text-align:center"><h2>${B.natural?"Timer completed!":"Session ended"}</h2><p class="mute" style="margin-top:4px">Each person's dhikr is tallied on their own. No one is ranked.</p></div>
  <div class="card" style="margin-top:12px"><h3 style="margin-bottom:4px">Session scoreboard</h3><p class="tiny" style="margin-bottom:6px">${B.min} min session</p>${row(S.name||"You",B.me,1)}${B.name?row(B.name,B.friend,0):""}${B.name?`<div class="row sp" style="padding-top:10px;border-top:1px solid rgba(60,60,67,.08)"><b>Together</b><b>${B.me+B.friend} dhikr recited!</b></div>`:""}${B.name?`<p class="tiny" style="margin-top:8px">Preview: ${esc(B.name)}'s count is simulated.</p>`:""}</div>
  <div class="row" style="gap:10px;margin-top:16px"><button class="btn full" data-act="tnew">Start new challenge</button><button class="btn alt full" data-act="tdone">Done</button></div>`}
 const total=tim.min*60;
 return hdr+(run?`<div class="card c-lav" style="margin-top:14px"><div class="row sp"><div><p class="tiny">${fr?"SYNCED TIMER":"FOCUS TIMER"}${fr?" · "+esc(fr):""}</p><h2 id="tmt">${fmtT((Date.now()-tim.t0)/1000)} / ${tim.min}:00 min</h2></div><button class="btn sm alt" data-act="tend">End</button></div><div class="bar" style="margin-top:10px"><i id="tbarp" style="width:${Math.min(100,(Date.now()-tim.t0)/total/10)}%"></i></div></div>`:"")
 +(fr&&!run?`<div class="cpill"><span>Connected with ${esc(fr)} · Code: ${esc(S.tjoin||code)}</span><button data-act="tleave" aria-label="Leave">✕</button></div>`:"")
 +`<div style="position:relative;max-width:320px;margin:${run?"18":"12"}px auto 0">${beadSvg("tb",n)}<div class="bctr" data-act="ttap" style="inset:18%"><div class="bn" id="tn" style="font-size:76px">${n}</div><p class="tiny">beads completed</p></div></div>
 <div class="row" style="justify-content:center;gap:12px;margin-top:10px"><button class="btn tapb" data-act="ttap">+1 Tap to count</button><button class="chip" data-act="treset">Reset</button></div>
 <div class="card c-lav row" style="gap:10px;margin-top:16px;align-items:flex-start">${ico("heart")}<p style="font-size:14px">Everyone recites on their own, at their own pace. No need to say it together.</p></div>
 ${run?"":`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px"><button class="sc c-blue" data-act="tmr" style="min-height:96px;text-align:left;font:inherit;border:0">${ico("clock")}<div><h3>Set timer</h3><p class="tiny">${tim.min} min · optional</p></div></button><button class="sc c-peach" data-act="tinv" style="min-height:96px;text-align:left;font:inherit;border:0">${ico("hands")}<div><h3>Group tasbih</h3><p class="tiny">${fr?"Connected":"Invite friend"}</p><span class="sub">Code: ${esc(code)}</span></div></button></div>`}`;
}
function startTimer(m){tim.min=m;tim.board=null;tim.n0=S.tas.n;tim.t0=Date.now();tim.end=tim.t0+m*60000;closeSheet();$("#device").classList.add("focus");clearInterval(tim.iv);tim.iv=setInterval(()=>{const now=Date.now();if(now>=tim.end)finishTimer(true);else{const e=$("#tmt");if(e)e.textContent=fmtT((now-tim.t0)/1000)+" / "+tim.min+":00 min";const b=$("#tbarp");if(b)b.style.width=Math.min(100,(now-tim.t0)/(tim.end-tim.t0)*100)+"%"}},500);render()}
function finishTimer(natural){clearInterval(tim.iv);const el=Math.min(tim.min*60,(Date.now()-tim.t0)/1000),me=S.tas.n-tim.n0,fr=S.tfriend;
 tim.board={min:tim.min,me,name:fr||null,friend:fr?Math.round(el/3*(.75+Math.random()*.5)):0,natural};tim.end=0;$("#device").classList.remove("focus");if(natural){buzz();setTimeout(buzz,150);setTimeout(buzz,300)}render();$("#app").scrollTop=0}
function inviteSheet(){
 ensureCode();
 const msg=`Join me for tasbih on ThikrCycle. Use my code ${S.tcode}`;
 openSheet(`<div class="row sp"><h2>Tasbih with a friend</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div><p class="mute" style="margin:6px 0 0">Text her this code. She enters it on her Tasbih page to join you.</p>
 <div class="card c-lav" style="text-align:center;margin:14px 0"><div class="hand" style="font-size:34px">Code: ${S.tcode}</div><p class="tiny">Your code</p></div>
 <div class="row" style="gap:8px"><a class="btn" style="flex:1;text-align:center;text-decoration:none" href="sms:?&body=${encodeURIComponent(msg)}">Text the code</a><button class="btn alt" data-act="tcopy">Copy</button></div>
 <p class="tiny" style="margin:18px 0 6px">Got a code from a friend?</p><div class="row" style="gap:8px"><input id="tj" placeholder="TS-123" style="flex:1" autocapitalize="characters"><button class="btn sm" data-act="tjoin">Join</button></div>
 <button class="tlink" data-act="tpreview">Preview: a friend joins</button><p class="tiny" style="margin-top:4px">Prototype: the code is made on this device. Live shared counting needs the full app.</p>`)}
function timerSheet(){openSheet(`<div class="row sp"><h2>Focus timer</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div><p class="mute" style="margin:6px 0 12px">Pick how long you want to stay with your tasbih.</p><div class="chips">${[1,3,5,10,15,20].map(m=>`<button class="chip" data-act="tstart" data-m="${m}">${m} min</button>`).join("")}</div><div class="row" style="gap:8px;margin-top:14px"><input id="tmin" type="number" min="1" max="120" placeholder="Custom minutes" style="flex:1"><button class="btn sm" data-act="tstart" data-m="0">Start</button></div>`)}
function markDone(id){const d=S.done[TODAY]=S.done[TODAY]||[];if(!d.includes(id))d.push(id);S.plan.forEach(p=>{if(p.date===TODAY&&p.ref===id)p.done=true});save()}

/* ---------- PLANNER ---------- */
function slotsFor(date){
 if(S.planMode==="salah"){const t=salahTimes(date,S.city);return SALAH.map(([k,l])=>({key:k,label:l,time:fmtH(t[k]),h:t[k]}))}
 return Array.from({length:18},(_,i)=>{const h=5+i;return{key:"h"+pad(h),label:fmtH(h),time:"",h}})
}
function itemLabel(p){if(p.ref==="fast")return{t:"Make-up fast",col:"butter",ic:"moon"};if(p.ref==="connect")return{t:"Stay connected: dhikr & du'a",col:"sage",ic:"hands"};const a=findA(p.ref);return a?{t:a.t,col:a.col,ic:a.ic}:{t:"Item",col:"blue",ic:"star"}}
function slotKeyFor(p){
 const t=salahTimes(planDate,S.city);
 if(S.planMode==="salah"){if(SALAH.some(([k])=>k===p.slot))return p.slot;const h=parseInt(p.slot.slice(1),10);let k="fajr";SALAH.forEach(([kk])=>{if(t[kk]<=h+.99)k=kk});return k}
 if(p.slot[0]!=="h"){const h=Math.min(22,Math.max(5,Math.floor(t[p.slot])));return"h"+pad(h)}return p.slot}
const DAYN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function schedCard(p){
 const l=itemLabel(p),a=findA(p.ref);
 const go=a?`data-act="adhkar" data-id="${p.ref}"`:p.ref==="fast"?`data-act="pdone" data-id="${p.id}"`:`data-act="tab" data-t="adhkar"`;
 return`<div class="sc c-${l.col} lite ${p.done?"isdone":""}" ${go}><div class="row sp" style="align-items:flex-start"><button class="bk x" data-act="pdel" data-id="${p.id}" aria-label="Remove">✕</button>${ico(l.ic)}</div>
 <div class="row sp" style="align-items:flex-end;gap:6px"><h3>${esc(l.t)}</h3>${p.done?`<span class="dtick" aria-label="Done">${mi("check")}</span>`:""}</div></div>`}
function vPlanner(){
 const c=cyc(),slots=slotsFor(planDate),items=S.plan.filter(p=>p.date===planDate).map(p=>({...p,k:slotKeyFor(p)})),dn=items.filter(p=>p.done).length;
 const d0=parse(TODAY),days=Array.from({length:7},(_,i)=>iso(new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()+i)));
 const all=slots.map(s=>({s,its:items.filter(p=>p.k===s.key)})),blocks=S.planMode==="salah"?all:all.filter(b=>b.its.length);
 const tip=!S.tipOff&&!items.some(p=>p.ref==="istighfar");
 const wd=DAYN[parse(planDate).getDay()];
 return`${topBar("Build your routine",`<button class="circ" data-act="msearch" aria-label="Search">${mi("search")}</button>`)}
 <div style="margin:14px 0 4px">${dayStrip(days,planDate)}</div>
 <h1 style="margin-top:14px">${planDate===TODAY?"Today":fmtD(planDate).split(",")[1].trim()}: ${wd}</h1>
 ${items.length?`<p class="tiny" style="margin-top:2px">${dn} of ${items.length} done</p>`:""}
 <div class="seg" style="margin-top:12px"><button class="${S.planMode==="salah"?"on":""}" data-act="pmode" data-v="salah">Salah</button><button class="${S.planMode==="hours"?"on":""}" data-act="pmode" data-v="hours">24 Hour</button></div>
 ${c.open?`<div class="card c-peach row sp" style="margin-top:12px;gap:10px"><div class="row" style="gap:10px">${ico("moon")}<div><h3>Cycle mode</h3><p class="tiny">Reflection &amp; du'a active</p></div></div><button class="chip" data-act="lesson" data-k="open">Guide ${mi("arrow")}</button></div>`:""}
 ${blocks.length?`<div class="sched">${blocks.map(({s,its})=>`<div style="grid-column:span ${its.length>1?2:1}"><div class="row sp" style="margin:16px 0 8px"><h3>${s.label}</h3>${s.time?`<span class="tiny">${s.time}</span>`:""}</div>${its.length?`<div class="sgrid" style="grid-template-columns:repeat(${its.length>1?2:1},1fr)">${its.map(schedCard).join("")}</div>`:`<button class="emp" data-act="addslot" data-s="${s.key}" aria-label="Add to ${s.label}">+</button>`}</div>`).join("")}</div>`
 :`<div class="card" style="text-align:center;margin-top:12px"><div style="width:72px;margin:0 auto">${ico("tea")}</div><p class="mute">Nothing planned yet. Add a dhikr or du'a below.</p></div>`}
 <button class="addm" data-act="mod" style="margin-top:18px"><span>Add Athkar or du'a</span></button>
 ${tip?`<div class="card c-lav" style="margin-top:14px"><div class="row" style="gap:8px">${ico("bulb")}<p><b>Tip:</b> Sayyid al-Istighfar is best in the morning!</p></div><div class="row" style="gap:8px;margin-top:10px"><button class="chip" data-act="tipadd">Add to Fajr</button><button class="chip" data-act="tipoff">Dismiss</button></div></div>`:""}
 ${S.routine?`<button class="btn alt full" style="margin-top:14px" data-act="routineOff">Restore my regular routine</button>`:""}`;
}
let modTab="lib",modSlot=null,modQ="";
function modSlots(){return slotsFor(planDate).map(s=>[s.key,s.label+(s.time?" · "+s.time:"")])}
function modTiles(){
 const q=modQ.toLowerCase(),L=[...allAdhkar()].filter(a=>!q||(a.t+" "+(a.tr||"")).toLowerCase().includes(q)).sort((a,b)=>(S.fav.includes(b.id)?1:0)-(S.fav.includes(a.id)?1:0)).slice(0,q?20:8);
 return L.length?L.map(a=>`<div class="sc c-${a.col} lite" data-act="madd" data-id="${a.id}" style="min-height:104px"><div class="row sp" style="align-items:flex-start"><span></span>${ico(a.ic)}</div><h3>${esc(a.t)}</h3></div>`).join(""):`<p class="tiny">Nothing found.</p>`}
function openModule(focus){
 const ms=modSlots();if(!modSlot||!ms.some(x=>x[0]===modSlot))modSlot=ms[0][0];
 openSheet(`<div class="row sp"><h2>Add module</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div>
 <div class="seg" style="margin:12px 0"><button class="${modTab==="lib"?"on":""}" data-act="mtab" data-v="lib">Athkar library</button><button class="${modTab==="dua"?"on":""}" data-act="mtab" data-v="dua">Blank du'a</button></div>
 <label class="row sp" style="margin-bottom:12px"><span>Set time</span><select id="mtime">${ms.map(([k,l])=>`<option value="${k}" ${k===modSlot?"selected":""}>${l}</option>`).join("")}</select></label>
 ${modTab==="lib"?`<input id="msq" placeholder="Search athkar" value="${esc(modQ)}" style="margin-bottom:10px"><p class="tiny" style="margin-bottom:8px">Tap to add to your schedule</p><div class="sgrid" id="mtiles" style="grid-template-columns:1fr 1fr">${modTiles()}</div>`
 :`<h3 style="margin-bottom:6px">Create custom du'a</h3><p class="tiny" style="margin-bottom:4px">Du'a title</p><input id="mdt" placeholder="e.g. Guidance and peace"><p class="tiny" style="margin:10px 0 4px">Your du'a</p><textarea id="mdx" rows="4" placeholder="Write your personal du'a or reflection here"></textarea><button class="btn full pinkbtn" style="margin-top:14px" data-act="mdua">Add to schedule</button>`}`);
 $("#sheet").classList.add("flt");if(focus&&modTab==="lib")setTimeout(()=>$("#msq")?.focus(),60);
}
function addPlan(ref,slot,date,auto){
 const a=findA(ref);let warn=null;
 if(a&&!auto){const h=(slotsFor(date).find(s=>s.key===slot)||{}).h;if(S.planMode==="salah"){if((a.when==="morning"&&slot!=="fajr")||(a.when==="night"&&!["isha","fajr"].includes(slot)))warn=a.when}else if(h!=null){if(a.when==="morning"&&h>=12)warn="morning";if(a.when==="night"&&h<19&&h>5)warn="night"}}
 const item={id:uid(),date,slot,ref,done:false,auto:!!auto};S.plan.push(item);save();
 if(warn){openSheet(`<h2>A gentle suggestion</h2><p style="margin:8px 0 14px">${esc(a.t)} is recommended ${warn==="morning"?"in the morning, after Fajr":"at night"}. Want to move it there?</p><button class="btn full" data-act="movefit" data-id="${item.id}" data-w="${warn}">Yes, move it</button><button class="btn alt full" style="margin-top:8px" data-act="closeSheet">Keep it here</button>`)}
 else toast("Added to your plan")
 if(tab==="planner")render()
}
function chooseSheet(slot){
 openSheet(`<h2>Add to ${slotsFor(planDate).find(s=>s.key===slot)?.label||"plan"}</h2><div class="col" style="margin-top:12px">${[{id:"fast",t:"Make-up fast",col:"butter",ic:"moon"},...allAdhkar()].map(a=>`<button class="pc c-${a.col}" data-act="pick" data-id="${a.id}" data-s="${slot}" style="text-align:left;font:inherit;cursor:pointer;display:flex;gap:10px;align-items:center"><div style="width:36px;flex:none">${ico(a.ic,"#fff")}</div><b>${esc(a.t)}</b></button>`).join("")}</div>`);
}
/* drag & drop (touch + mouse) */
let drag=null;
document.addEventListener("pointerdown",e=>{const t=e.target.closest(".tc");if(!t)return;drag={ref:t.dataset.ref,x:e.clientX,y:e.clientY,on:false,pt:e.pointerType,el:t,txt:t.textContent,cls:t.className}});
document.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.on){if((drag.pt==="mouse"&&Math.hypot(dx,dy)>6)||(drag.pt!=="mouse"&&Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)))drag.on=true;else return;const g=$("#ghost");g.className=drag.cls;g.textContent=drag.txt;g.style.display="block";g.style.border="1.5px solid #2b2f33";g.style.borderRadius="14px";g.style.padding="9px 12px"}
 e.preventDefault();const g=$("#ghost");const dr0=$("#device").getBoundingClientRect(),sc=dr0.width/402>0&&!document.documentElement.classList.contains("mob")?dr0.width/402:1;g.style.left=(e.clientX-dr0.left)/sc+"px";g.style.top=(e.clientY-dr0.top)/sc+"px";
 $$(".slot").forEach(s=>s.classList.remove("over"));const el=document.elementFromPoint(e.clientX,e.clientY),s=el&&el.closest(".slot");if(s)s.classList.add("over");
 const dr=$("#device").getBoundingClientRect();if(e.clientY>dr.bottom-130)$("#app").scrollBy(0,10);else if(e.clientY<dr.top+110)$("#app").scrollBy(0,-10)},{passive:false});
function endDrag(e,cancel){if(!drag)return;const d=drag;drag=null;if(!d.on)return;$("#ghost").style.display="none";const el=document.elementFromPoint(e.clientX,e.clientY),s=el&&el.closest(".slot");$$(".slot").forEach(x=>x.classList.remove("over"));if(s&&!cancel)addPlan(d.ref,s.dataset.slot,planDate)}
document.addEventListener("pointerup",e=>endDrag(e));document.addEventListener("pointercancel",e=>endDrag(e,true));

/* period routine (offer, never automatic) */
function routineOffer(){openSheet(`<div style="text-align:center">${mascot(90)}<h2>Stay connected while you're on your period?</h2><p class="mute" style="margin:8px 0 14px">Dhikr, du'a and istighfar stay open to you. We can add a gentle moment at each salah time for the next 7 days. You can switch back any time.</p></div><button class="btn full" data-act="routineOn">Yes, add gentle moments</button><button class="btn alt full" style="margin-top:8px" data-act="closeSheet">Not now</button>`)}
function routineOn(){S.routine=true;for(let i=0;i<7;i++){const d=addD(TODAY,i);SALAH.forEach(([k])=>{if(!S.plan.some(p=>p.date===d&&p.slot===k&&p.ref==="connect"))S.plan.push({id:uid(),date:d,slot:k,ref:"connect",done:false,auto:true})})}save();closeSheet();toast("Period routine is on");render()}
function routineOff(){S.routine=false;S.plan=S.plan.filter(p=>!p.auto);save();closeSheet();toast("Welcome back. Regular routine restored");render()}

/* ---------- LEARN ---------- */
const GLOSS=[["Ḥayḍ","Menstruation."],["Ṭuhr","A state of purity between periods."],["ʿĀdah","Your established pattern of bleeding and purity."],["Istiḥāḍah","Bleeding outside of menstruation and postpartum bleeding."],["Nifās","Postpartum bleeding."],["Ghusl","The ritual bath."],["Wuḍū","Ritual ablution."],["Kursuf","Cotton or tissue used to check for dryness."],["Qaḍāʾ","Making up a missed obligation."],["Maʿdhūr","A person excused under specific conditions. Ask a scholar."]];
const MYTH=[
{q:"My period means I'm cut off from Allah.",a:"Not at all. Dhikr, du'a, istighfar and salawat stay open to you, and Allah is always near.",r:"Hanafi guidance, pending review",c:"sage"},
{q:"I must make up the prayers I missed.",a:"No. The missed prayers of menstruation are not made up, but missed fasts are.",r:"Sahih Muslim (Aisha RA), reference to verify",c:"butter"},
{q:"I can't make du'a on my period.",a:"You can. Du'a is open at any time and in any state.",r:"Hanafi guidance, pending review",c:"blue"},
{q:"I can't benefit from Laylat al-Qadr.",a:"You can still seek it through dhikr, du'a and istighfar, and spend the night in remembrance.",r:"Pending scholar review",c:"peach"},
{q:"Every woman's cycle looks the same.",a:"Habits differ from woman to woman. That's why tracking your own pattern matters.",r:"Pending scholar review",c:"sage"}];
const LESSONS={
numbers:{t:"Menstruation (Ḥayḍ)",ic:"drop",col:"peach",min:2,intro:"Key numbers and principles"},
purity:{t:"Purification & Ghusl",ic:"shower",col:"sage",min:2,intro:"Signs of purity and how ghusl is done"},
open:{t:"Permissible Acts of Worship",ic:"hands",col:"lav",min:2,intro:"What stays open to you"},
adah:{t:"Your Menstrual Habit (ʿĀdah)",ic:"flower",col:"peach",min:2,intro:"Understanding your regular pattern"},
ramadan:{t:"Ramadan & Fasting",ic:"moon",col:"blue",min:2,intro:"Make-up fasts and the last ten nights"},
guidance:{t:"When to Seek Scholarly Guidance",ic:"chat",col:"butter",min:1,intro:"Common situations and next steps"}};
const BANNERS=[["open","Permissible Acts of Worship","Dhikr, du'a and more stay open to you","sage"],["purity","Purification & Ghusl","Signs of purity and the steps of ghusl","peach"],["ramadan","Preparing for Ramadan","Make-up fasts, du'a and the last ten nights","butter"]];
function bigIc(n){return `<svg class="bigic" viewBox="0 0 24 24" aria-hidden="true" style="--a:${ACC[n]||"#B07A85"}">${IC[n]||IC.star}</svg>`}
function secC(i,t,h,c){return `<div class="card c-${c||"peach"}" style="margin-top:12px"><div class="row" style="gap:10px;margin-bottom:10px">${ico(i)}<h3 style="font-size:17px">${t}</h3></div>${h}</div>`}
function tk(t){return `<div class="card c-butter" style="margin-top:12px"><div class="row" style="gap:10px;align-items:flex-start">${ico("bulb")}<div><h3 style="font-size:17px">Key takeaway</h3><p style="margin-top:4px;color:#3b3b34">${t}</p></div></div></div>`}
const DRAFT=`<p class="tiny" style="margin-top:14px">Draft Hanafi content, awaiting review by a qualified scholar. Individual circumstances need personal guidance.</p>`;
function lessonBody(k){
 if(k==="open"){const ok=[["Dhikr","tasbih"],["Du'a","hands"],["Istighfar","heart"],["Salawat","star"],["Listening to Qur'an","book"],["Learning","pen"],["Charity","plant"],["Salah-time moments","lantern"]];
  return secC("heart","What stays open",`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${ok.map(([l,i])=>`<div class="tile" style="padding:10px 2px;font-size:11px">${ico(i)}${l}</div>`).join("")}</div>`,"sage")
  +secC("moon","Paused for now",`<div class="row" style="gap:8px;align-items:stretch"><div class="tile" style="flex:1">Salah</div><div class="tile" style="flex:1">Fasting<br><span class="tiny">made up later</span></div><div class="tile" style="flex:1">Qur'an recitation &amp; touching the mushaf<br><span class="tiny">ask your scholar</span></div></div>`,"blue")
  +`<div class="row" style="margin-top:12px;gap:8px"><button class="btn sm" data-act="tab" data-t="adhkar">Try a dhikr</button><button class="btn sm alt" data-act="routineOffer">Add to my planner</button></div>`+tk("Your connection with Allah isn't paused. Only some acts of worship are.")+DRAFT}
 if(k==="purity"){
  const tag=(f)=>`<span class="badge" style="background:${f?"#E9D9DB":"#E4EBDD"};color:#4a3f40;font-size:10px;flex:none">${f?"Fard":"Sunnah"}</span>`;
  const fard=[["Rinse the mouth","Swish water through the whole mouth. Gargle if you're not fasting.","drop"],["Rinse the nose","Sniff water gently into the nostrils and clean them.","cloud"],["Wash the whole body","Water over every part and every hair root. No dry spot.","shower"]];
  const sun=["Intention and Bismillah","Wash hands, impurities and private parts","Do wudu first","Head, then right shoulder, then left (3 times each)"];
  const steps=[["Intention and Bismillah",0],["Wash hands to the wrists 3 times, clean impurities, wash private parts",0],["Do wudu. Rinse mouth and nose well (these two are fard). If water pools, wash feet last",0],["Pour water over your head 3 times. Work fingers through hair so water reaches the roots",1],["Pour over right shoulder 3 times, then left 3 times. Rub so no spot stays dry",1],["Wash your feet now if you delayed them",0]];
  return secC("shower","Fard (required)",`<p class="tiny" style="margin-bottom:8px">Miss even one and your ghusl is not valid.</p>`+fard.map(([t,d,i],n)=>`<div class="row" style="gap:10px;padding:8px 0;align-items:flex-start;${n?"border-top:1px solid rgba(60,60,67,.1)":""}"><span class="badge" style="flex:none">${n+1}</span><div><b>${t}</b><p class="tiny" style="margin-top:2px">${d}</p></div></div>`).join(""),"peach")
  +secC("star","Sunnah (recommended)",`<p class="tiny" style="margin-bottom:8px">Not required for validity. They complete the prophetic method and bring extra reward.</p>`+sun.map(x=>`<div class="row" style="padding:5px 0;gap:10px;align-items:flex-start">${mi("check")}<span>${x}</span></div>`).join(""),"sage")
  +secC("list","Step by step",steps.map(([t,f],i)=>`<label class="row" style="padding:8px 0;gap:10px;align-items:flex-start;${i?"border-top:1px solid rgba(60,60,67,.1)":""}"><input type="checkbox" style="width:22px;height:22px;flex:none"><span class="badge" style="flex:none">${i+1}</span><span style="flex:1">${t}</span></label>`).join("")+`<p class="tiny" style="margin-top:8px">Steps 4 and 5 are where the fard "wash the whole body" is completed. Mouth and nose are fard even though they happen during wudu.</p>`,"blue")
  +secC("drop","Signs people look for",`<div class="row" style="gap:8px"><div class="tile" style="flex:1">${ico("drop")}Dryness</div><div class="tile" style="flex:1">${ico("cloud")}White discharge</div></div><p class="tiny" style="margin-top:8px">Record what you observe in your cycle log. If you're unsure, ask a scholar.</p>`,"butter")
  +`<div class="row" style="margin-top:12px"><button class="btn sm" data-act="logghusl">Record ghusl</button></div>`+tk("Three things make ghusl valid: mouth, nose, whole body. The rest is sunnah.")
  +`<p class="tiny" style="margin-top:14px">Sources: <a href="https://seekersguidance.org/answers/hanafi-fiqh/what-is-the-proper-method-of-performing-the-ritual-bath-ghusl/" target="_blank" rel="noopener">SeekersGuidance</a> · <a href="https://jamiahafs.com/ghusl-step-by-step-hanafi-fard-sunnah-mistakes/" target="_blank" rel="noopener">Jamia Hafs</a></p>`+DRAFT}
 if(k==="ramadan"){const f=S.fasts,rem=Math.max(0,f.missed-f.made);
  return secC("moon","Your make-up fasts",`<h2>${rem} left</h2><p class="tiny">${f.made} of ${f.missed} made up</p><div class="bar" style="margin:10px 0"><i style="width:${f.missed?Math.round(f.made/f.missed*100):0}%"></i></div><div class="row" style="gap:8px"><button class="btn sm" data-act="tab" data-t="cycle">Fast tracker</button><button class="btn sm alt" data-act="fastplan">Schedule one</button></div>`,"butter")
  +secC("star","The last ten nights",`<p>Dhikr, du'a and istighfar stay open. Many women keep a short du'a for Laylat al-Qadr.</p><button class="btn sm" style="margin-top:10px" data-act="adhkar" data-id="qadr">Open Laylat al-Qadr du'a</button>`,"sage")
  +tk("Missed fasts are made up later. Dhikr and du'a stay open.")+DRAFT}
 if(k==="numbers"){return secC("cal","Key numbers",[["3 days","72 hours","Shortest ḥayḍ"],["10 days","240 hours","Longest ḥayḍ"],["15 days","360 hours","Shortest purity between two periods"]].map(([a,b,c])=>`<div class="row sp" style="padding:8px 0;border-top:1px solid rgba(60,60,67,.1)"><div><h2>${a}</h2><p class="tiny">${b}</p></div><b style="max-width:150px;text-align:right">${c}</b></div>`).join(""),"peach")
  +`<p style="margin-top:12px">How these apply to your own pattern also depends on your ʿādah and on bleeding that stops and starts. That's a question for a qualified Hanafi scholar.</p>`+tk("These numbers are a starting point. Your own pattern may need a scholar.")+DRAFT}
 if(k==="adah"){return secC("flower","What is ʿādah?",`<p>Your established pattern of bleeding and purity. It can differ from woman to woman.</p>`,"peach")
  +secC("pen","What to record",["Start and end dates and times","Flow and colour","Any stops and restarts","Signs of purity and when ghusl was done"].map(x=>`<div class="row" style="padding:5px 0;gap:10px">${mi("check")}<span>${x}</span></div>`).join("")+`<button class="btn sm" style="margin-top:8px" data-act="tab" data-t="cycle">Open my cycle log</button>`,"sage")
  +tk("Your records help you and your scholar see your pattern. The app never decides it for you.")+DRAFT}
 if(k==="guidance"){return secC("chat","You may want to ask when",["Bleeding stops and starts again","Bleeding looks different from your usual pattern","You're not sure whether you are pure","Anything about ghusl or resuming worship feels unclear"].map(x=>`<div class="row" style="padding:5px 0;gap:10px;align-items:flex-start">${mi("check")}<span>${x}</span></div>`).join(""),"butter")
  +secC("book","Bring your records",`<p>Your cycle summary can help a scholar understand your situation.</p><button class="btn sm" style="margin-top:10px" data-act="copysum">Copy my summary</button>`,"sage")
  +secC("heart","Heavy bleeding or pain?",`<p>Please see a doctor promptly if you soak a pad every hour, have severe pain, fever, dizziness or fainting.</p>`,"blue")
  +tk("A qualified scholar can guide your situation. This app can't.")}
 return""}
function vLearn(){
 const nT=Object.keys(LESSONS).length;
 return`${topBar("Learn at your pace")}<div style="margin-top:16px"><h1>Learn</h1><p class="mute" style="margin-top:4px">Islamic guidance for every phase of your cycle</p><span class="badge" style="margin-top:8px;display:inline-block">Hanafi fiqh</span></div>
 <div class="car2" id="bcar" style="margin-top:16px">${BANNERS.map(([k,t,sub,c])=>`<div class="bnr c-${c}"><div><h2>${t}</h2><p class="mute" style="color:#4a4f52">${sub}</p><button class="btn sm" data-act="lesson" data-k="${k}">Read Now →</button></div>${bigIc(LESSONS[k].ic)}</div>`).join("")}</div>
 <div class="dots2" id="bdots">${BANNERS.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:6px">${Object.entries(LESSONS).map(([k,l])=>`<div class="tl c-${l.col}" data-act="lesson" data-k="${k}">${ico(l.ic)}<div class="tt">${l.t}</div></div>`).join("")}</div>
 <div class="sec2"><h3>Words to know</h3></div><div class="chips">${GLOSS.map((g,i)=>`<button class="chip" data-act="gloss" data-i="${i}">${g[0]}</button>`).join("")}</div><div id="gdef" class="card" style="margin-top:10px;display:none"></div>
 <div class="sec2"><h3>More topics</h3></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${[["Irregular bleeding","cloud"],["Postpartum","heart"],["Your cycle, medically","plant"]].map(([l,i])=>`<div class="tile lock">${ico(i)}${l}<br><span class="tiny">soon</span></div>`).join("")}</div>
 <div class="sec2"><h3>Saved &amp; progress</h3></div><div class="card"><p>${S.read.length} of ${nT} lessons read · ${S.saved.length} saved</p><div class="bar" style="margin-top:8px"><i style="width:${S.read.length/nT*100}%"></i></div></div>
 <button class="card c-peach row" data-act="sisters" style="width:100%;text-align:left;font:inherit;cursor:pointer;gap:12px;margin-top:14px">${ico("chat")}<div style="flex:1"><h3>Join the sisterhood</h3><p class="tiny">Community, My Sisters and Du'a Wall (preview)</p></div>›</button>
 <p class="tiny" style="margin-top:18px">This educational content follows the Hanafi school of Islamic jurisprudence. Individual circumstances may require personalized guidance from a qualified Hanafi scholar.</p>`;
}
function openLesson(k){const l=LESSONS[k];if(!S.read.includes(k)){S.read.push(k);save()}
 let d=$("#les");if(!d){d=document.createElement("div");d.id="les";d.className="full-ov";d.style.zIndex=35;$("#device").appendChild(d)}
 d.innerHTML=`<div class="row sp"><button class="circ" data-act="closeLes" aria-label="Back">‹</button><div class="row"><button class="circ" data-act="savel" data-k="${k}" aria-label="Save">${S.saved.includes(k)?"★":"☆"}</button><button class="circ" data-act="sharel" data-k="${k}" aria-label="Copy">${mi("send")}</button></div></div><h1 style="margin:16px 0 12px">${l.t}</h1><div class="bnr c-${l.col}" style="min-height:112px;flex:none"><div><p class="mute" style="color:#4a4f52">${l.intro}</p><span class="badge" style="margin-top:8px;display:inline-block">Hanafi fiqh · ${l.min} min</span></div>${bigIc(l.ic)}</div>${lessonBody(k)}<div style="height:30px"></div>`;d.scrollTop=0}
/* ---------- SISTERS (preview overlay) ---------- */
const CIRCLES=[["menst","Menstruation & Fiqh","drop","sage"],["spirit","Spiritual Wellness","heart","sage"],["ram","Ramadan","moon","butter"],["health","Women's Health","flower","peach"],["scholar","Ask a Scholar","book","blue"],["all","All posts","users","lav"]];
const CSEED=[{c:"menst",n:"gentle_dune_5",t:"What helped you stay connected to dhikr in the first days of your period?",k:18},{c:"spirit",n:"quiet_lantern_12",t:"Feeling far from Allah lately. Du'a for my heart please.",k:41},{c:"ram",n:"morning_olive_88",t:"First Ramadan on my period this year and I'm nervous. Any dhikr you love?",k:29},{c:"health",n:"soft_willow_31",t:"Day two is always the tiredest for me. Warm tea and rest help. What helps you?",k:12},{c:"scholar",n:"bright_star_7",t:"Where can I find a Hanafi scholar to ask about my own situation?",k:9}];
const SIS=[["Amina","#B07A85","#F5EEEF"],["Sarah","#8FA285","#F0F3EE"],["Maryam","#C4A066","#F6F1E6"]];
const SDOTS={0:[2,4,7,11,12,15,19,23,27],1:[3,7,11,14,17,21,23,28],2:[5,11,13,19,25,29]};
let sisTab="comm",circ="all";
function postCard(p,i){const key=p.n+p.t,on=S.amen[key];return`<div class="card" style="background:var(--t${i%4});margin-bottom:10px"><p class="tiny">${esc(p.n)}</p><p style="margin:4px 0 10px">${esc(p.t)}</p><button class="chip ${on?"on":""}" data-act="amen" data-k="${esc(key)}">${mi("heart")} Support · ${(p.k||0)+(on?1:0)}</button></div>`}
function vSis(){
 const seg=[["comm","Community"],["sis","My Sisters"],["wall","Du'a Wall"]].map(([k,l])=>`<button class="${sisTab===k?"on":""}" data-act="sistab" data-v="${k}">${l}</button>`).join("");
 let body="";
 if(sisTab==="comm"){
  const posts=[...(S.posts||[]),...CSEED].filter(p=>circ==="all"||p.c===circ);
  body=`<div class="card c-peach"><div class="row" style="align-items:flex-start;gap:12px">${ico("flower")}<div><h3>You are not alone, sister.</h3><p class="mute" style="margin-top:4px;color:#4a4f52">Every woman has a different journey. Let's support one another through ours.</p></div></div><p class="tiny" style="margin-top:10px;display:flex;gap:6px;align-items:center">${mi("shield")} Pseudonymous profiles · Respectful discussions</p></div>
  <div class="sec2"><h3>Explore circles</h3><span class="tiny">Choose a topic</span></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${CIRCLES.map(([k,l,i,c])=>`<div class="tl c-${c} ${circ===k?"sel":""}" data-act="circle" data-k="${k}" style="min-height:104px">${ico(i)}<div class="tt">${l}</div></div>`).join("")}</div>
  <div class="sec2"><h3>${esc((CIRCLES.find(c=>c[0]===circ)||[])[1]||"Posts")}</h3><span class="tiny">sample posts</span></div>
  ${posts.map(postCard).join("")||`<p class="mute">Nothing here yet. Be the first to share.</p>`}
  <button class="btn" data-act="newpost" style="position:sticky;bottom:12px;float:right;margin-top:6px">${mi("pen")} Write a post</button>`;
 }else if(sisTab==="sis"){
  const d=parse(TODAY),y=d.getFullYear(),m=d.getMonth(),first=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate();
  let cal="SMTWTFS".split("").map(x=>`<div class="h">${x}</div>`).join("")+"<span></span>".repeat(first);
  for(let k=1;k<=dim;k++){const dots=SIS.map((s,i)=>SDOTS[i].includes(k)?`<i style="background:${s[1]}"></i>`:"").join("");cal+=`<div class="cd ${k===d.getDate()?"td":""}"><b>${k}</b><span>${dots}</span></div>`}
  const act=[["sunrise","Morning adhkar","Fajr · You & Amina"],["sun","5 minutes of istighfar","Asr · You & Sarah"],["moon","Du'a and reflection","Isha · All sisters"]];
  body=`<div class="card c-peach"><h3>Your private sisterhood</h3><p class="mute" style="margin:4px 0 12px;color:#4a4f52">Make time for remembrance with the sisters closest to you.</p><div class="row sp" style="align-items:flex-start;text-align:center">${SIS.map(s=>`<div style="flex:1"><div class="av" style="background:${s[2]};color:${s[1]}">${mi("flower").replace('width="15" height="15"','width="26" height="26"')}</div><p style="font-size:13px;margin-top:6px">${s[0]}</p></div>`).join("")}<div style="flex:1" data-act="invite" class="inv"><div class="av" style="border:1px solid #B07A85;color:#B07A85;background:none">${mi("userplus").replace('width="15" height="15"','width="24" height="24"')}</div><p style="font-size:13px;margin-top:6px">Invite</p></div></div></div>
  <div class="sec2"><h3>Our shared calendar</h3><span class="tiny">${MON[m]} ${y} · sample</span></div><div class="cal2">${cal}</div>
  <div class="row" style="justify-content:center;gap:14px;margin:10px 0">${SIS.map(s=>`<span class="tiny"><span class="dot" style="background:${s[1]}"></span> ${s[0]}</span>`).join("")}</div>
  <div class="sec2"><h3>Today's shared activities</h3></div>
  ${act.map(([i,t,sub])=>`<div class="row sp" data-act="sample" style="padding:10px 0;cursor:pointer"><div class="row" style="gap:12px"><div class="rt">${ico(i)}</div><div><h3 style="font-size:16px">${t}</h3><p class="tiny">${sub}</p></div></div><span class="mute">›</span></div>`).join("")}
  <details class="acc" style="margin-top:8px"><summary>Sharing controls</summary><p class="mute" style="margin:0 0 8px">Private by default. Choose what each sister can see and pause any time.</p>${SIS.map(([n])=>{const sh=S.sisters[n]||{};return`<div class="card" style="margin-bottom:8px"><div class="row sp"><h3>${n}</h3><button class="chip" data-act="sendua" data-n="${n}">${mi("send")} Send du'a</button></div><label class="row sp" style="margin-top:8px"><span class="tiny">Share my planner</span><input type="checkbox" style="width:20px" data-act="share" data-n="${n}" data-k="plan" ${sh.plan?"checked":""}></label><label class="row sp"><span class="tiny">Share my period dates</span><input type="checkbox" style="width:20px" data-act="share" data-n="${n}" data-k="cyc" ${sh.cyc?"checked":""}></label></div>`}).join("")}</details>
  <button class="btn full" style="margin-top:12px" data-act="invite">Invite a sister</button><p class="tiny" style="margin-top:8px;text-align:center">No rankings, no public counts, no comparisons.</p>`;
 }else{
  const posts=[...S.duaWall,...CSEED.slice(0,2).map(x=>({n:x.n,t:x.t,k:x.k}))];
  body=`<button class="btn full" data-act="newwall">Share a du'a request anonymously</button><div style="margin-top:12px">${posts.map((p,i)=>postCard({...p,k:p.k??p.c},i)).join("")}</div>`;
 }
 return`<div class="row sp"><h1>Sisterhood</h1><button class="circ" data-act="closeSis" aria-label="Close">✕</button></div><span class="badge" style="margin:6px 0 12px;display:inline-block">Preview · sample content, no real accounts</span><div class="seg">${seg}</div><div style="margin-top:14px">${body}</div>`;
}
function openSis(){let d=$("#sis");if(!d){d=document.createElement("div");d.id="sis";d.className="full-ov";$("#device").appendChild(d)}d.innerHTML=vSis()}

/* ---------- actions ---------- */
function toggleChip(t){const g=t.closest("[data-g]"),k=t.dataset.k,v=t.dataset.v,multi=g.dataset.m==="1";
 if(multi){const a=draft[k]=draft[k]||[];const i=a.indexOf(v);i>-1?a.splice(i,1):a.push(v);t.classList.toggle("on")}
 else{if(draft[k]===v){delete draft[k];t.classList.remove("on")}else{draft[k]=v;$$(`[data-k="${k}"]`).forEach(x=>x.classList.remove("on"));t.classList.add("on")}}}
function collect(){draft.irregular=$("#irr")?.checked||undefined;draft.stop=$("#stop")?.value||undefined;draft.ghusl=$("#gh")?.checked?($("#ght").value||"00:00"):undefined;draft.returned=$("#ret")?.checked||undefined;draft.note=$("#note")?.value.trim()||undefined;draft.uncertain=$("#unc")?.checked||undefined;Object.keys(draft).forEach(k=>{if(draft[k]===undefined||(Array.isArray(draft[k])&&!draft[k].length))delete draft[k]})}
const A={ringstep(d){setRing(ringOff+ +d.n)},ringtoday(){setRing(0)},
 noop(){},
 backdrop(e,t){if(e.target.id==="ov")closeSheet()},
 closeSheet,
 tab(d){go(d.t)},
 obnext(){obName=($("#nm").value||"").trim();obStep=1;render()},obback(){obStep=0;render()},
 start(){S.name=obName;S.onboarded=true;save();go("home")},
 city(){openSheet(`<h2>Where are you?</h2><p class="mute" style="margin:4px 0 12px">Used for salah times (Hanafi Asr). Location access isn't used here.</p><div class="chips">${Object.keys(CITIES).map(c=>`<button class="chip ${S.city===c?"on":""}" data-act="setcity" data-v="${c}">${c}</button>`).join("")}</div>`)},
 setcity(d){S.city=d.v;save();closeSheet();render()},
 heart(d){S.logs[TODAY]=S.logs[TODAY]||{};S.logs[TODAY].heart=S.logs[TODAY].heart===d.v?undefined:d.v;if(!S.logs[TODAY].heart)delete S.logs[TODAY].heart;save();render()},
 adhkar(d){openAdhkar(d.id)},
 fav(d,t){const i=S.fav.indexOf(d.id);i>-1?S.fav.splice(i,1):S.fav.push(d.id);save();if(t.classList.contains("hrt")){const l=$("#adlist");if(l)l.innerHTML=adLists();buzz();return}t.textContent=S.fav.includes(d.id)?"★":"☆";if(!$("#sheet.open"))render();else if(tab==="adhkar"){const a=$("#app"),y=a.scrollTop;render();a.scrollTop=y}},
 favall(){favAll=!favAll;const l=$("#adlist");if(l)l.innerHTML=adLists()},filt(d){filt=d.v;const l=$("#adlist");if(l)l.innerHTML=adLists();else render()},
 tap,
 reset(){tas.count=0;const e=$("#tc");if(e)e.textContent=0;spinBeads("ab",0)},
 goal(d){tas.goal=Math.max(1,tas.goal+(+d.n)*(tas.goal>=33?11:1));const g=$("#tgl");if(g)g.textContent="/ "+tas.goal;const a=findA(tas.id);if(a)a.n=tas.goal},
 done(d){markDone(d.id);closeSheet();toast("Done, may Allah accept it");render()},
 adknext(){adk.step=2;adkRender()},adkback(){adk.step=1;adkRender()},adkclose(){$("#adk")?.remove();tas.on=false;render()},
 adkskip(){$("#adk")?.remove();go("tasbih")},
 adkdone(d){markDone(d.id);$("#adk")?.remove();toast("Done, may Allah accept it");render()},
 ttap(){S.tas.n++;save();const e=$("#tn");if(e){e.textContent=S.tas.n;fire(e)}spinBeads("tb",S.tas.n);buzz();if(S.tas.n%33===0)setTimeout(buzz,120)},
 treset(){S.tas.n=0;save();const e=$("#tn");if(e)e.textContent=0;spinBeads("tb",0)},
 tmr(){timerSheet()},tstart(d){let m=+d.m;if(!m)m=Math.round(+($("#tmin")?.value||0));if(!(m>=1&&m<=120))return toast("Pick 1 to 120 minutes");startTimer(m)},
 tend(){finishTimer(false)},tinv(){inviteSheet()},
 tcopy(){try{navigator.clipboard.writeText(S.tcode).then(()=>toast("Code copied"),()=>toast("Couldn't copy"))}catch(e){toast("Couldn't copy")}},
 tjoin(){const v=($("#tj")?.value||"").trim().toUpperCase();if(!/^TS-\d{3}$/.test(v))return toast("Enter a code like TS-123");S.tjoin=v;S.tfriend="Layla";save();closeSheet();toast("Joined (preview)");render()},
 tleave(){S.tjoin=null;S.tfriend=null;save();render()},tpreview(){S.tfriend="Layla";S.tjoin=S.tcode;save();closeSheet();toast("Layla joined (preview)");render()},bell(){toast("No new notifications")},tdone(){tim.board=null;render()},tnew(){tim.board=null;render();timerSheet()},
 mod(){modQ="";openModule()},msearch(){modTab="lib";modQ="";openModule(true)},mtab(d){modSlot=$("#mtime")?.value||modSlot;modTab=d.v;openModule()},
 madd(d){modSlot=$("#mtime")?.value||modSlot;closeSheet();addPlan(d.id,modSlot,planDate)},
 mdua(){const t=$("#mdt").value.trim(),x=$("#mdx").value.trim();if(!t||!x)return toast("Add a title and your du'a");modSlot=$("#mtime")?.value||modSlot;const id="c"+uid();S.custom.push({id,t,tr:x,n:1,fixed:0,reward:"",src:""});save();closeSheet();addPlan(id,modSlot,planDate)},
 tipadd(){addPlan("istighfar","fajr",planDate)},tipoff(){S.tipOff=true;save();render()},
 sched(d){chooseDay(d.id)},
 newdua(){openSheet(`<h2>My own du'a</h2><p class="mute" style="margin:4px 0 10px">Write it in your own words.</p><input id="dt" placeholder="Title"><textarea id="dx" rows="4" placeholder="Your du'a" style="margin-top:8px"></textarea><input id="dn" type="number" min="1" value="1" style="margin-top:8px" aria-label="Count"><button class="btn full" style="margin-top:12px" data-act="savedua">Save</button>`)},
 savedua(){const t=$("#dt").value.trim(),x=$("#dx").value.trim();if(!t||!x)return toast("Add a title and your du'a");S.custom.push({id:"c"+uid(),t,tr:x,n:Math.max(1,+$("#dn").value||1),fixed:0,reward:"",src:""});save();closeSheet();filt="mine";render()},
 startperiod(){openLog(TODAY);A.pstart({d:TODAY})},
 endperiod(){A.pend({d:TODAY})},
 pstart(d){if(S.periods.some(p=>p.s===d.d)){toast("Already marked");return}const o=S.periods.find(p=>!p.e&&p.s<=d.d);if(o){toast("A period is still open. Mark its end first.");return}
  S.periods.push({id:uid(),s:d.d,e:null});if(S.sample&&S.periods.length===4)S.sample=true;save();closeSheet();render();routineOffer()},
 pend(d){const p=S.periods.find(p=>!p.e&&p.s<=d.d);if(!p)return;p.e=d.d;save();closeSheet();render();if(S.routine){openSheet(`<div style="text-align:center">${mascot(90)}<h2>Welcome back</h2><p class="mute" style="margin:8px 0 14px">Ready to restore your regular routine? Your ghusl and purity notes are in the log whenever you want to add them.</p></div><button class="btn full" data-act="routineOff">Restore my routine</button><button class="btn alt full" style="margin-top:8px" data-act="logghusl">Record purity &amp; ghusl</button>`)}else toast("Period end logged")},
 log(d){openLog(d.d)},
 logghusl(){openLog(TODAY);setTimeout(()=>{$$("#sheet details.acc")[1]?.setAttribute("open","")},50)},
 chip(d,t){toggleChip(t)},
 savelog(){collect();if(Object.keys(draft).length)S.logs[draftDate]=draft;else delete S.logs[draftDate];save();closeSheet();toast("Saved");render()},
 dellog(){delete S.logs[draftDate];save();closeSheet();render()},
 mon(d){const[y,m]=calMonth.split("-").map(Number),x=new Date(y,m-1+ +d.n,1);calMonth=x.getFullYear()+"-"+pad(x.getMonth()+1);render()},
 fast(d){const f=S.fasts;if(d.n==="made"&&f.made<f.missed){f.made++;fire($(".bar i"))}else if(d.n==="missed")f.missed++;else if(d.n==="undo"&&f.made>0)f.made--;save();render()},
 fastplan(){closeSheet();chooseDay("fast")},
 copysum(){const c=cyc();const t=`ThikrCycle summary (my records)\nAverage cycle: ${c.avgC?Math.round(c.avgC)+" days":"not enough data"}\nAverage period: ${c.avgP?Math.round(c.avgP)+" days":"not enough data"}\n`+c.P.map(p=>`Period ${p.s} to ${p.e||"ongoing"}`).join("\n")+"\nEstimates are not religious rulings.";try{navigator.clipboard.writeText(t).then(()=>toast("Summary copied"),()=>toast("Couldn't copy"))}catch(e){toast("Couldn't copy")}},
 learnlink(){go("learn")},
 theme(d){S.theme=d.v;save();applyTheme();A.settings()},settings(){openSheet(`<h2>Appearance</h2><div class="seg" style="margin:10px 0 18px">${[["light","Light"],["dark","Dark"],["auto","Auto"]].map(([v,l])=>`<button class="${(S.theme||"light")===v?"on":""}" data-act="theme" data-v="${v}">${l}</button>`).join("")}</div><h2>Your data</h2><p class="mute" style="margin:6px 0 12px">Everything is stored only on this device in this prototype.</p><button class="btn alt full" data-act="clearsample">Clear sample data</button><button class="btn alt full" style="margin-top:8px" data-act="wipe">Delete everything and start over</button>`)},
 clearsample(){S.periods=[];S.logs={};S.fasts={missed:0,made:0,label:"Ramadan 1447"};S.sample=false;save();closeSheet();render()},
 wipe(){try{localStorage.removeItem(KEY)}catch(e){}location.reload()},
 planday(d){planDate=d.d;go("planner")},
 pmode(d){S.planMode=d.v;save();render()},
 addslot(d){chooseSheet(d.s)},
 pick(d){closeSheet();addPlan(d.id,d.s,planDate)},
 pdone(d,t){const p=S.plan.find(x=>x.id===d.id);if(!p)return;p.done=!p.done;if(p.ref==="fast"){S.fasts.made=Math.max(0,Math.min(S.fasts.missed,S.fasts.made+(p.done?1:-1)))}save();render();const b=$(`[data-id="${d.id}"].ck`);b&&fire(b);buzz()},
 pdel(d){S.plan=S.plan.filter(x=>x.id!==d.id);save();render()},
 movefit(d){const p=S.plan.find(x=>x.id===d.id);if(p){if(S.planMode==="salah")p.slot=d.w==="morning"?"fajr":"isha";else p.slot=d.w==="morning"?"h06":"h21"}save();closeSheet();render()},
 routineOffer,routineOn,routineOff,
 lesson(d){openLesson(d.k)},
 savel(d,t){const i=S.saved.indexOf(d.k);i>-1?S.saved.splice(i,1):S.saved.push(d.k);save();t.textContent=S.saved.includes(d.k)?"★":"☆"},
 flip(d,t){t.classList.toggle("f")},
 gloss(d){const g=GLOSS[+d.i],b=$("#gdef");b.style.display="block";b.innerHTML=`<h3>${g[0]}</h3><p>${g[1]}</p>`},
 sisters(){sisTab="comm";openSis()},closeLes(){$("#les")?.remove();render()},sharel(d){const l=LESSONS[d.k];try{navigator.clipboard.writeText("ThikrCycle · "+l.t+": "+l.intro).then(()=>toast("Copied"),()=>toast("Couldn't copy"))}catch(e){toast("Couldn't copy")}},closeSis(){$("#sis")?.remove()},sistab(d){sisTab=d.v;openSis()},
 amen(d){S.amen[d.k]=!S.amen[d.k];save();const o=$("#sis"),y=o?o.scrollTop:0;openSis();$("#sis").scrollTop=y},circle(d){circ=d.k;openSis()},sample(){toast("Sample activity")},
 newpost(){openSheet(`<h2>Write a post</h2><p class="mute" style="margin:4px 0 10px">Posting as a random name.</p><textarea id="wt" rows="4" placeholder="Share or ask something kind…"></textarea><button class="btn full" style="margin-top:12px" data-act="postcomm">Post</button>`);$("#sheet").style.zIndex=90;$("#ov").style.zIndex=89},
 postcomm(){const t=$("#wt").value.trim();if(!t)return;const w=["quiet","gentle","morning","soft","bright"],x=["lantern","olive","dune","willow","star"];(S.posts=S.posts||[]).unshift({c:circ==="all"?"spirit":circ,n:w[Math.random()*5|0]+"_"+x[Math.random()*5|0]+"_"+(Math.random()*90+10|0),t,k:0});save();closeSheet();openSis();toast("Posted")},
 newwall(){openSheet(`<h2>Share a du'a request</h2><p class="mute" style="margin:4px 0 10px">You'll appear with a random name.</p><textarea id="wt" rows="4" placeholder="Please make du'a for…"></textarea><button class="btn full" style="margin-top:12px" data-act="postwall">Post</button>`);$("#sheet").style.zIndex=90;$("#ov").style.zIndex=89},
 postwall(){const t=$("#wt").value.trim();if(!t)return;const w=["quiet","gentle","morning","soft","bright"],x=["lantern","olive","dune","willow","star"];S.duaWall.unshift({n:w[Math.random()*5|0]+"_"+x[Math.random()*5|0]+"_"+(Math.random()*90+10|0),t,c:0});save();closeSheet();openSis();toast("Posted. Ameen")},
 sendua(d){toast("Du'a sent to "+d.n+" (sample)")},share(d,t){S.sisters[d.n]=S.sisters[d.n]||{};S.sisters[d.n][d.k]=t.checked;save()},
 invite(){openSheet(`<h2>Invite a sister</h2><p class="mute" style="margin:6px 0 12px">In the full app, you'd share a private link, QR code or invitation code, and she'd need to accept before anything is connected.</p><div class="card" style="text-align:center"><div class="hand">THIKR-7K2Q</div><p class="tiny">Sample invitation code</p></div>`);$("#sheet").style.zIndex=90;$("#ov").style.zIndex=89}
};
function chooseDay(ref){
 const a=ref==="fast"?{t:"Make-up fast"}:findA(ref);
 openSheet(`<h2>Add ${esc(a.t)}</h2><p class="mute" style="margin:4px 0 10px">Which day and time?</p><div class="chips" style="margin-bottom:12px">${Array.from({length:7},(_,i)=>{const s=addD(TODAY,i);return`<button class="chip ${s===planDate?"on":""}" data-act="cday" data-d="${s}">${i===0?"Today":DOW[parse(s).getDay()]+" "+parse(s).getDate()}</button>`}).join("")}</div>
 <p class="tiny" style="margin-bottom:6px">Time</p><div class="chips">${SALAH.map(([k,l])=>`<button class="chip" data-act="cslot" data-s="${k}" data-r="${ref}">${l}</button>`).join("")}</div>`);
}
A.cday=(d,t)=>{planDate=d.d;$$("[data-act=cday]").forEach(x=>x.classList.remove("on"));t.classList.add("on")};
A.cslot=(d)=>{const old=S.planMode;S.planMode="salah";closeSheet();addPlan(d.r,d.s,planDate);if(tab!=="planner"){S.planMode=old;}};
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t||t.tagName==="INPUT")return;const f=A[t.dataset.act];if(f){if(t.dataset.act==="backdrop"){A.backdrop(e,t);return}f(t.dataset,t)}});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="msq"){modQ=e.target.value;const t=$("#mtiles");if(t)t.innerHTML=modTiles()}});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="asq"){adhQ=e.target.value;const l=$("#adlist");if(l)l.innerHTML=adLists()}});
document.addEventListener("change",e=>{const t=e.target;if(t.tagName==="INPUT"&&t.dataset.act==="share")A.share(t.dataset,t)});
document.addEventListener("scroll",e=>{const c=e.target;if(c&&c.id==="bcar"){const i=Math.round(c.scrollLeft/c.clientWidth);$$("#bdots i").forEach((x,j)=>x.classList.toggle("on",j===i))}},true);
document.addEventListener("change",e=>{if(e.target&&e.target.id==="mtime")modSlot=e.target.value});
document.addEventListener("input",e=>{if(e.target.id==="lq"){learnQ=e.target.value;const p=e.target.selectionStart;render();const i=$("#lq");i.focus();i.setSelectionRange(p,p)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeSheet();$("#sis")?.remove();$("#les")?.remove();$("#adk")?.remove()}});
if(window.PAGE)tab=window.PAGE;
function fit(){const mob=matchMedia("(pointer:coarse)").matches&&innerWidth<=500;document.documentElement.classList.toggle("mob",mob);$("#device").style.transform=mob?"":`scale(${Math.min((innerWidth-24)/422,(innerHeight-24)/894,1.25)})`}
addEventListener("resize",fit);fit();
render();
