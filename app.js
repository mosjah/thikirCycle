const PAGEFILE={home:"index.html",cycle:"cycle.html",adhkar:"library.html",planner:"planner.html",tasbih:"tasbih.html",learn:"learn.html"};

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
const TABS=[["home","Home"],["adhkar","Library"],["tasbih","Tasbih"],["planner","Planner"],["cycle","Cycle"]];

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
const CITYLIST=[["Detroit","USA",42.33,-83.05,"America/Detroit"],["Dearborn","USA",42.32,-83.18,"America/Detroit"],["New York","USA",40.71,-74.0,"America/New_York"],["Chicago","USA",41.88,-87.63,"America/Chicago"],["Los Angeles","USA",34.05,-118.24,"America/Los_Angeles"],["Houston","USA",29.76,-95.37,"America/Chicago"],["Dallas","USA",32.78,-96.8,"America/Chicago"],["Philadelphia","USA",39.95,-75.17,"America/New_York"],["Washington DC","USA",38.91,-77.04,"America/New_York"],["Atlanta","USA",33.75,-84.39,"America/New_York"],["Boston","USA",42.36,-71.06,"America/New_York"],["Minneapolis","USA",44.98,-93.27,"America/Chicago"],["Seattle","USA",47.61,-122.33,"America/Los_Angeles"],["San Francisco","USA",37.77,-122.42,"America/Los_Angeles"],["Miami","USA",25.76,-80.19,"America/New_York"],["Phoenix","USA",33.45,-112.07,"America/Phoenix"],["Columbus","USA",39.96,-83.0,"America/New_York"],["Toronto","Canada",43.65,-79.38,"America/Toronto"],["Montreal","Canada",45.5,-73.57,"America/Toronto"],["Ottawa","Canada",45.42,-75.7,"America/Toronto"],["Vancouver","Canada",49.28,-123.12,"America/Vancouver"],["Calgary","Canada",51.05,-114.07,"America/Edmonton"],["London","UK",51.51,-0.13,"Europe/London"],["Birmingham","UK",52.49,-1.89,"Europe/London"],["Manchester","UK",53.48,-2.24,"Europe/London"],["Paris","France",48.86,2.35,"Europe/Paris"],["Berlin","Germany",52.52,13.4,"Europe/Berlin"],["Amsterdam","Netherlands",52.37,4.9,"Europe/Amsterdam"],["Madrid","Spain",40.42,-3.7,"Europe/Madrid"],["Istanbul","Turkey",41.01,28.98,"Europe/Istanbul"],["Makkah","Saudi Arabia",21.42,39.83,"Asia/Riyadh"],["Madinah","Saudi Arabia",24.47,39.61,"Asia/Riyadh"],["Riyadh","Saudi Arabia",24.71,46.68,"Asia/Riyadh"],["Jeddah","Saudi Arabia",21.49,39.19,"Asia/Riyadh"],["Dubai","UAE",25.2,55.27,"Asia/Dubai"],["Abu Dhabi","UAE",24.45,54.38,"Asia/Dubai"],["Doha","Qatar",25.29,51.53,"Asia/Qatar"],["Kuwait City","Kuwait",29.38,47.99,"Asia/Kuwait"],["Muscat","Oman",23.59,58.41,"Asia/Muscat"],["Amman","Jordan",31.95,35.93,"Asia/Amman"],["Baghdad","Iraq",33.31,44.36,"Asia/Baghdad"],["Cairo","Egypt",30.04,31.24,"Africa/Cairo"],["Casablanca","Morocco",33.57,-7.59,"Africa/Casablanca"],["Lagos","Nigeria",6.52,3.38,"Africa/Lagos"],["Nairobi","Kenya",-1.29,36.82,"Africa/Nairobi"],["Johannesburg","South Africa",-26.2,28.05,"Africa/Johannesburg"],["Karachi","Pakistan",24.86,67.0,"Asia/Karachi"],["Lahore","Pakistan",31.55,74.34,"Asia/Karachi"],["Islamabad","Pakistan",33.68,73.05,"Asia/Karachi"],["Dhaka","Bangladesh",23.81,90.41,"Asia/Dhaka"],["Delhi","India",28.61,77.21,"Asia/Kolkata"],["Mumbai","India",19.08,72.88,"Asia/Kolkata"],["Jakarta","Indonesia",-6.21,106.85,"Asia/Jakarta"],["Kuala Lumpur","Malaysia",3.14,101.69,"Asia/Kuala_Lumpur"],["Singapore","Singapore",1.35,103.82,"Asia/Singapore"],["Sydney","Australia",-33.87,151.21,"Australia/Sydney"],["Melbourne","Australia",-37.81,144.96,"Australia/Melbourne"]];
const CITIES=Object.fromEntries(CITYLIST.map(([n,c,lat,lng,tz])=>[n,{c,lat,lng,tz}]));
function cityRows(q,cur,act){q=(q||"").trim().toLowerCase();const L=Object.entries(CITIES).filter(([n,c])=>!q||(n+" "+c.c).toLowerCase().includes(q)).sort((a,b)=>(b[0]===cur)-(a[0]===cur)).slice(0,q?40:7);return L.length?L.map(([n,c])=>`<button class="crow${n===cur?" on":""}" data-act="${act}" data-v="${n}"><span>${n}</span><span class="tiny">${c.c}</span>${n===cur?`<span class="ck">${mi("check")}</span>`:""}</button>`).join(""):`<p class="tiny" style="padding:10px 4px">No city found. Try another spelling or a country name.</p>`}
function cityPicker(act,mode){return`<input id="cq" data-mode="${mode}" placeholder="Search cities or countries" autocomplete="off"><div id="cres" class="cres">${cityRows("",S.city,act)}</div>`}
function ppHTML(){const t=salahTimes(TODAY,S.city);return`<div class="row sp"><h3 class="row" style="gap:6px">${mi("pin")} ${esc(S.city)}</h3><span class="tiny">Today</span></div><div class="ptimes">${SALAH.map(([k,l])=>`<div><span class="tiny">${l}</span><b>${fmtH(t[k]).replace(" AM","").replace(" PM","")}</b><span class="tiny">${t[k]%24>=12?"PM":"AM"}</span></div>`).join("")}</div>`}
const RAMADAN_START="2027-02-08"; /* estimated, depends on moon sighting */
const SALAH=[["fajr","Fajr"],["dhuhr","Dhuhr"],["asr","Asr"],["maghrib","Maghrib"],["isha","Isha"]];

/* ---------- prayer times (Hanafi Asr, 15° Fajr/Isha) ---------- */
function tzOff(tz,d){const p={};new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(d).forEach(x=>p[x.type]=x.value);return(Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second)-Math.floor(d.getTime()/1000)*1000)/36e5}
function salahTimes(dateIso,city){
 const R=Math.PI/180,[y,m,d]=dateIso.split("-").map(Number),c=CITIES[city]||CITIES["Detroit"];
 const tzh=tzOff(c.tz,new Date(Date.UTC(y,m-1,d,12))),jd=Date.UTC(y,m-1,d,12)/864e5+2440587.5,D=jd-2451545;
 const g=((357.529+.98560028*D)%360+360)%360,q=((280.459+.98564736*D)%360+360)%360,L=q+1.915*Math.sin(g*R)+.02*Math.sin(2*g*R),e=23.439-3.6e-7*D;
 let RA=Math.atan2(Math.cos(e*R)*Math.sin(L*R),Math.cos(L*R))/R/15;RA=(RA%24+24)%24;
 const dec=Math.asin(Math.sin(e*R)*Math.sin(L*R))/R;let eqt=q/15-RA;eqt=((eqt+12)%24+24)%24-12;
 const noon=12+tzh-c.lng/15-eqt,T=a=>Math.acos((-Math.sin(a*R)-Math.sin(dec*R)*Math.sin(c.lat*R))/(Math.cos(dec*R)*Math.cos(c.lat*R)))/R/15;
 const asrA=-Math.atan(1/(2+Math.tan(Math.abs(c.lat-dec)*R)))/R;
 return{fajr:noon-T(15),dhuhr:noon+.03,asr:noon+T(asrA),maghrib:noon+T(.833),isha:noon+T(15)};
}
function fmtH(h){h=(h%24+24)%24;let H=Math.floor(h),M=Math.round((h-H)*60);if(M===60){H++;M=0}H%=24;const ap=H>=12?"PM":"AM";return((H%12)||12)+":"+pad(M)+" "+ap}
function nowH(city){const c=CITIES[city]||CITIES["Detroit"],p={};new Intl.DateTimeFormat("en-US",{timeZone:c.tz,hourCycle:"h23",hour:"numeric",minute:"numeric"}).formatToParts(new Date()).forEach(x=>p[x.type]=x.value);return+p.hour+ +p.minute/60}

/* ---------- state ---------- */
function demo(){
 const t=TODAY,P=[{id:uid(),s:addD(t,-88),e:addD(t,-82)},{id:uid(),s:addD(t,-59),e:addD(t,-53)},{id:uid(),s:addD(t,-31),e:addD(t,-25)},{id:uid(),s:addD(t,-3),e:null}];
 const logs={};logs[addD(t,-3)]={flow:"medium",color:"red",mood:["sensitive"],energy:"low",symp:["cramps","fatigue"]};logs[addD(t,-2)]={flow:"heavy",color:"dred",mood:["calm"],energy:"low",symp:["cramps"]};logs[addD(t,-1)]={flow:"medium",color:"red",mood:["calm"],energy:"moderate",symp:[]};
 logs[addD(t,-24)]={purity:"white",ghusl:"18:30",flow:"none"};
 return{periods:P,logs,fasts:{missed:6,made:2,label:"Ramadan 1447"}};
}
let S=(()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x&&x.v===1)return x}catch(e){}
 const d=demo();return{v:1,name:"",onboarded:false,city:"Detroit",sample:true,periods:d.periods,logs:d.logs,fasts:d.fasts,done:{},fav:["sub100","bihamdihi"],plan:[],planMode:"salah",custom:[],routine:false,saved:[],read:[],duaWall:[],amen:{},sisters:{}}})();
S.tas=S.tas||{n:0};tasEnsure();if(S.room&&S.room.v!==2)S.room=null;if(!S.room){S.tfriend=null;S.tjoin=null;S.tas.sessions=S.tas.sessions.filter(x=>!x.room);tasEnsure()}if(S.cityV!==2){S.city="Detroit";S.cityV=2}
function applyTheme(){const t=S.theme||"dark",d=t==="dark"||(t==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}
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
function renderNav(){const n=$("#nav");if(!n.dataset.b){n.innerHTML=`<div class="ind"></div>`+TABS.map(([k,l])=>`<button data-act="tab" data-t="${k}" aria-label="${l}">${NAVI[k]}<span class="nl">${l}</span></button>`).join("");n.dataset.b=1;n.style.setProperty("--i",0);void n.offsetWidth}
 requestAnimationFrame(()=>n.style.setProperty("--i",Math.max(0,TABS.findIndex(x=>x[0]===tab))));$$("#nav button").forEach((b,i)=>b.classList.toggle("on",TABS[i][0]===tab))}
function go(t){const f=PAGEFILE[t==="tasbih"?"tasbih":t];if(f&&window.PAGE&&f!==PAGEFILE[window.PAGE]){location.href=f;return}tab=t;ringOff=0;closeSheet();$("#les")?.remove();$("#adk")?.remove();render();$("#app").scrollTop=0;$("#app").classList.remove("pg");void $("#app").offsetWidth;$("#app").classList.add("pg")}
function render(){
 if(!S.onboarded){$("#nav").style.display="none";$("#app").innerHTML=welcome();return}
 $("#nav").style.display="flex";renderNav();
 const _a=$("#app"),_y=_a.scrollTop;_a.innerHTML=({home:vHome,cycle:vCycle,adhkar:vAdhkar,tasbih:vTasbih,planner:vPlanner,learn:vLearn})[tab]();_a.scrollTop=_y;
}
let obStep=0,obName="",obAv=0,obSk=1,obRt="morn_eve",obChk=true,obChkSlot="isha",obRem=true,obProg=true;
const RT={morn_eve:{t:"Morning & evening",d:"After Fajr and after Maghrib",ic:"sunrise",map:[["fajr","bihamdihi"],["maghrib","kursi"]]},every:{t:"After every salah",d:"One thikr after each of the five prayers",ic:"heart",map:[["fajr","istighfar"],["dhuhr","sub100"],["asr","hawqala"],["maghrib","kursi"],["isha","suffice"]]},light:{t:"Light start",d:"One thikr a day, after Fajr",ic:"plant",map:[["fajr","istighfar"]]},own:{t:"I'll plan my own",d:"Start with an empty schedule",ic:"pen",map:[]}};
function rtHTML(){return Object.entries(RT).map(([k,r],i)=>`<button class="card ropt row rise${k===obRt?" on":""}" style="--d:${.15+i*.05}s;gap:14px;align-items:center;text-align:left;width:100%;border:0;font:inherit;color:inherit;cursor:pointer" data-act="obrt" data-v="${k}">${ico(r.ic)}<div style="flex:1"><h3>${r.t}</h3><p class="tiny">${r.d}</p></div></button>`).join("")+`<div class="card c-lav" style="margin-top:2px"><div class="row sp"><div><h3>Daily check-in</h3><p class="tiny" style="color:#4a4f52">A gentle nudge to see how your ibaadah went</p></div><button class="chip ${obChk?"on":""}" data-act="obchk">${obChk?"On":"Off"}</button></div>${obChk?`<div class="chips" style="margin-top:10px">${[["dhuhr","After Dhuhr"],["maghrib","After Maghrib"],["isha","After Isha"]].map(([k,l])=>`<button class="chip ${obChkSlot===k?"on":""}" data-act="obchks" data-v="${k}">${l}</button>`).join("")}</div>`:""}</div>`}
function applyRoutine(){const r=RT[obRt];S.rpref={plan:obRt,check:obChk,slot:obChkSlot};for(let i=0;i<7;i++){const d=addD(TODAY,i);r.map.forEach(([k,id])=>{if(findA(id)&&!S.plan.some(p=>p.date===d&&p.slot===k&&p.ref===id))S.plan.push({id:uid(),date:d,slot:k,ref:id,done:false,auto:false,rem:obRem})});if(obChk&&!S.plan.some(p=>p.date===d&&p.ref==="checkin"))S.plan.push({id:uid(),date:d,slot:obChkSlot,ref:"checkin",done:false,auto:false,rem:true})}}
const AVS=[["#A67C80","#94696E","#EAD9DC"],["#8FA285","#7B8E73","#E3EADF"],["#7E9BB5","#6C879F","#E0E8F0"],["#9E92B8","#8A7EA3","#E8E3EF"],["#C4A066","#B08D55","#F2EBD9"],["#4F5A66","#3F4954","#DDE0E4"]];
const SKN=[["#F6DCC8","#DDBCA5"],["#EBCDB8","#C9A190"],["#D9A98B","#B98767"],["#C08A68","#9C6B4C"],["#8C5E45","#6F4631"],["#5E3E2E","#47302A"]];
function hijabiSvg(i,k){const c=AVS[(i||0)%AVS.length],sk=SKN[(k==null?1:k)%SKN.length],ey=(k||0)>=5?"#1E1212":"#4A3434";return`<svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true"><rect width="40" height="40" fill="${c[2]}"/><path d="M3 40C3 31 10 27.5 20 27.5S37 31 37 40Z" fill="${c[0]}"/><path d="M12 29.5C15 33 25 33 28 29.5L30 40H10Z" fill="${c[1]}"/><ellipse cx="20" cy="17.5" rx="12" ry="13" fill="${c[0]}"/><ellipse cx="20" cy="18.5" rx="7.6" ry="9" fill="${sk[1]}"/><ellipse cx="20" cy="18.5" rx="6.7" ry="8.2" fill="${sk[0]}"/><path d="M16.2 17.6q1.3-1 2.6 0M21.2 17.6q1.3-1 2.6 0" stroke="${ey}" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M18.2 22.4q1.8 1.5 3.6 0" stroke="${(k||0)>=5?"#1E1212":"#A8645F"}" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle cx="15.6" cy="20.6" r="1.3" fill="#E5A9A5" opacity="${(k||0)>=4?.25:.5}"/><circle cx="24.4" cy="20.6" r="1.3" fill="#E5A9A5" opacity="${(k||0)>=4?.25:.5}"/><path d="M13.6 12.2q6.4-5.2 12.8 0" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" opacity=".35"/></svg>`}
function avPicker(h,k){const act=S.onboarded?"avatar":"obav";const row=(t,arr,cur,kind,col)=>`<div class="avlbl">${t}</div><div class="swrow">${arr.map((c,i)=>`<button class="sw${i===cur?" on":""}" data-act="${act}" data-k="${kind}" data-v="${i}" aria-label="${t} ${i+1}" style="background:${col(c)}"></button>`).join("")}</div>`;return`<div class="avpick">${row("Hijab color",AVS,h,"h",c=>c[0])}${row("Skin tone",SKN,k,"s",c=>c[0])}</div>`}
function obDots(n){return`<div class="dots">${[0,1,2,3,4,5].map(i=>`<i class="${i===n?"on":""}"></i>`).join("")}</div>`}
function welcome(){
 if(obStep===0)return`<div class="ob" style="align-items:center;text-align:center;justify-content:center;gap:16px;min-height:92%"><div class="hand rise" style="font-size:26px">ThikrCycle</div><div class="rise" style="--d:.1s">${mascot(150)}</div><h1 class="rise" style="--d:.2s">Your cycle changes.<br>Your connection with Allah doesn't.</h1><p class="mute rise" style="--d:.3s">Support your ibaadah in Ramadan, whatever your cycle, with thikr, reminders and a daily plan.</p>${obDots(0)}<button class="btn full rise" style="--d:.5s" data-act="obnext">Get started</button></div>`;
 if(obStep===1)return`<div class="ob"><button class="circ" data-act="obback" aria-label="Back" style="margin-top:2px">‹</button><div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px"><h1 class="rise">Choose your avatar</h1><p class="mute rise" style="--d:.1s">You can change it any time in settings.</p><div id="avbig" class="rise" style="--d:.15s;width:132px;height:132px;border-radius:50%;overflow:hidden">${hijabiSvg(obAv,obSk)}</div>${avPicker(obAv,obSk)}<input id="nm" class="rise" style="--d:.3s;text-align:center;width:100%" placeholder="What should we call you?" value="${esc(obName)}"></div>${obDots(1)}<button class="btn full rise" style="--d:.4s" data-act="obnext">Continue</button></div>`;
 if(obStep===2)return`<div class="ob"><button class="circ" data-act="obback" aria-label="Back" style="margin-top:2px">‹</button><div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px"><h1 class="rise">Prayer times for your city</h1><p class="mute rise" style="text-align:center;--d:.1s">Pick where you are. It sets your prayer times and your schedule. You can change it any time on Home.</p><div class="card c-blue rise" id="pp" style="--d:.15s">${ppHTML()}</div><div class="rise" style="--d:.2s">${cityPicker("obcity","ob")}</div></div>${obDots(2)}<button class="btn full rise" style="--d:.3s" data-act="obnext">Continue</button></div>`;
 if(obStep===3)return`<div class="ob"><button class="circ" data-act="obback" aria-label="Back" style="margin-top:2px">‹</button><div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px"><h1 class="rise">Pick your athkar routine</h1><p class="mute rise" style="text-align:center;--d:.1s">We'll place it in your schedule around your prayer times. You can change it any time in the Planner.</p><div id="rtl">${rtHTML()}</div></div>${obDots(3)}<button class="btn full rise" style="--d:.3s" data-act="obnext">Continue</button></div>`;
 if(obStep===4){const C=[["Period","Thikr & du'a stay open","peach","drop"],["Purity","Ghusl, then resume","blue","shower"],["Make-up","Fasts come later","butter","moon"],["Always","Allah is near","sage","heart"]];
 return`<div class="ob"><button class="circ" data-act="obback" aria-label="Back" style="margin-top:2px">‹</button><div style="flex:1;display:flex;flex-direction:column;justify-content:center"><h1 class="rise">Your worship moves through different seasons</h1><p class="mute rise" style="text-align:center;margin-top:8px;--d:.12s">Flow with them, not against them.</p>
 <div class="ob-grid">${C.map((c,i)=>`<div class="ob-c c-${c[2]}" style="--d:${i}">${ico(c[3],"#fff",c[2]==="butter"?"#E8CDB8":"#E6DCA8")}<div><h3>${c[0]}</h3><p>${c[1]}</p></div></div>`).join("")}
 <div class="ob-a" style="--d:0;left:50%;top:85px">→</div><div class="ob-a" style="--d:1;left:calc(75% + 3px);top:177px">↓</div><div class="ob-a" style="--d:2;left:50%;top:269px">←</div><div class="ob-a" style="--d:3;left:calc(25% - 3px);top:177px">↑</div></div></div>
 ${obDots(4)}<button class="btn full rise" style="--d:.9s" data-act="obnext">Next</button></div>`}
 return`<div class="ob"><button class="circ" data-act="obback" aria-label="Back" style="margin-top:2px">‹</button><div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px"><h1 class="rise">How should we remind you?</h1><p class="mute rise" style="--d:.1s">Change this any time in settings.</p><div id="nfp">${notifHTML(obRem,obProg)}</div><p class="tiny rise" style="--d:.4s;text-align:center">Reminders appear inside the app in this prototype. Content is draft and awaiting scholar review.</p></div>${obDots(5)}<button class="btn full rise" style="--d:.5s" data-act="start">Let's begin</button></div>`}
function notifHTML(r,p){const row=(ic,t,d,on,act)=>`<button class="card row sp rise" data-act="${act}" role="switch" aria-checked="${on}" style="width:100%;text-align:left;font:inherit;color:inherit;border:0;cursor:pointer;gap:12px"><div class="row" style="gap:12px">${ico(ic)}<div><h3>${t}</h3><p class="tiny">${d}</p></div></div><span class="tgl${on?" on":""}" aria-hidden="true"><i></i></span></button>`;return row("bell","Reminders","10 minutes after each prayer time",r,"obrem")+row("heart","Daily progress on Home","Percent of adhkar done and your next three",p,"obprog")}

const HIJABI=`<svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true"><rect width="40" height="40" fill="#EAD9DC"/><path d="M3 40C3 31 10 27.5 20 27.5S37 31 37 40Z" fill="#A67C80"/><path d="M12 29.5C15 33 25 33 28 29.5L30 40H10Z" fill="#94696E"/><ellipse cx="20" cy="17.5" rx="12" ry="13" fill="#A67C80"/><ellipse cx="20" cy="18.5" rx="7.6" ry="9" fill="#C9A190"/><ellipse cx="20" cy="18.5" rx="6.7" ry="8.2" fill="#EBCDB8"/><path d="M16.2 17.6q1.3-1 2.6 0M21.2 17.6q1.3-1 2.6 0" stroke="#6B4A4A" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M18.2 22.4q1.8 1.5 3.6 0" stroke="#B2706F" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle cx="15.6" cy="20.6" r="1.3" fill="#E5A9A5" opacity=".55"/><circle cx="24.4" cy="20.6" r="1.3" fill="#E5A9A5" opacity=".55"/><path d="M13.6 12.2q6.4-5.2 12.8 0" stroke="#B88F93" stroke-width="1" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;
function topBar(sub,extra,back){
 return`<div class="row sp topbar"><div class="row" style="gap:10px">${back?`<button class="circ" data-act="tab" data-t="${back}" aria-label="Back" style="width:38px;height:38px">‹</button>`:""}<button class="avt" data-act="settings" aria-label="Menu" style="border:0;cursor:pointer;padding:0;overflow:hidden">${hijabiSvg(S.avatar||0,S.skin==null?1:S.skin)}</button><div><h3>Hey, ${esc(S.name||"sister")}</h3><p class="tiny">${sub}</p></div></div><div class="row" style="gap:8px">${extra||""}<button class="circ" data-act="bell" aria-label="Notifications" style="position:relative">${mi("bell")}${S.plan.some(p=>p.rem&&!p.done&&p.date===TODAY)?`<span class="bdot"></span>`:""}</button></div></div>`}
/* ---------- HOME ---------- */
function dayStrip(days,sel){const c=cyc();return `<div class="strip">${days.map(s=>{const it=S.plan.filter(p=>p.date===s),f=it.length?Math.round(it.filter(p=>p.done).length/it.length*100):0;return `<div class="day ${s===sel?"today":""}" data-act="planday" data-d="${s}">${DOW[parse(s).getDay()]}<div class="dc" style="--f:${f}%">${parse(s).getDate()}</div><i style="${c.days.has(s)?"background:var(--peach);border:1.3px solid var(--ink)":c.pred.has(s)?"border:1.3px dashed var(--navy)":""}"></i></div>`}).join("")}</div>`}
function tileA(a){const dn=(S.done[TODAY]||[]).includes(a.id);return `<div class="tl c-${a.col}" data-act="adhkar" data-id="${a.id}">${ico(a.ic)}<div class="tt">${esc(a.t)}</div></div>`}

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
 <div class="pc c-blue row sp" style="padding:9px 14px;margin-top:0"><div><h3 style="font-size:15px">${nxt[1]}</h3><p class="tiny" style="color:#2d4150">in ${Math.floor(Math.round(dur*60)/60)}h ${Math.round(dur*60)%60}m</p></div><div class="hand" style="color:#2b2f33;font-size:20px">${nx?fmtH(t[nx[0]]):fmtH(t.fajr)}</div></div>
 ${(()=>{if(S.notif&&S.notif.prog===false)return"";const L=S.plan.filter(p=>p.date===TODAY&&findA(p.ref)),dnL=L.filter(p=>p.done).length,pc=L.length?Math.round(dnL/L.length*100):0,nx=L.filter(p=>!p.done).sort((a,b)=>remHour(a)-remHour(b)).slice(0,3);
  return`<div class="card" id="adprog" data-act="tab" data-t="planner" style="margin-top:14px;padding:16px;cursor:pointer"><div class="row sp"><div><h3>Today's adhkar</h3><p class="tiny">${L.length?dnL+" of "+L.length+" done":"Nothing planned yet"}</p></div><div class="hand" style="font-size:30px" aria-label="${pc} percent done">${pc}%</div></div><div class="bar" style="margin-top:10px"><i style="width:${pc}%"></i></div>${L.length?(nx.length?`<p class="tiny" style="margin:12px 0 0">Up next</p>${nx.map(p=>{const l=itemLabel(p),sl=SALAH.find(q=>q[0]===p.slot);return`<div class="adp"><button class="go" data-act="adhkar" data-id="${p.ref}">${ico(l.ic)}<div style="min-width:0"><b style="font-size:14px">${esc(l.t)}</b><p class="tiny">${sl?"After "+sl[1]:fmtH(remHour(p))}</p></div></button><button class="ck" data-act="pdone" data-id="${p.id}" aria-label="Mark ${esc(l.t)} done"></button></div>`}).join("")}`:`<p style="margin-top:12px;font-weight:600">All adhkar done today. Alhamdulillah.</p>`):`<button class="btn sm" style="margin-top:12px" data-act="afopen">Auto-fill my day</button>`}</div>`})()}
 <button class="sec secl" data-act="tab" data-t="tasbih"><h2>Tasbih</h2><span aria-hidden="true">›</span></button>
 <div class="card row" style="gap:14px;align-items:center"><div style="position:relative;width:132px;flex:none" data-act="htap">${beadSvg("hb",S.tas.n)}<div class="bctr" style="inset:20%"><div class="bn" id="hn" style="font-size:34px">${S.tas.n}</div></div></div><div style="flex:1"><h3>Tap to count</h3><p class="tiny"><b id="hs">${tasSub(tasCur())}</b> · ${esc(TPH[tasCur().ph].n)}</p><div class="row" style="gap:8px;margin-top:10px"><button class="btn sm" data-act="htap">+1</button><button class="chip" data-act="hreset">Reset</button></div></div></div>
 <button class="sec secl" data-act="tab" data-t="adhkar"><h2>Thikr for today</h2><span aria-hidden="true">›</span></button>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${suggest().map(tileA).join("")}</div>
 ${(()=>{const ks=Object.keys(LESSONS),nR=S.read.length,nx=ks.find(k=>!S.read.includes(k)),pc=nR/ks.length*100;return`<div class="card c-sage" id="guide" data-act="tab" data-t="learn" style="margin-top:18px;padding:16px;cursor:pointer"><div class="row sp"><div class="row" style="gap:12px"><span style="width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:rgba(255,255,255,.35)">${ico("book")}</span><div><h3>Resource guide</h3><p class="tiny">Hanafi fiqh for every phase</p></div></div></div><div class="row" style="gap:8px;margin-top:12px">${ks.slice(0,6).map(k=>`<span style="flex:1;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.3);${S.read.includes(k)?"":"opacity:.75"}">${ico(LESSONS[k].ic)}</span>`).join("")}</div><div class="row" style="gap:8px;margin-top:12px">${nx?`<button class="btn sm" data-act="lesson" data-k="${nx}" style="flex:1">${nR?"Continue":"Start"}: ${esc(LESSONS[nx].t)}</button>`:`<span class="tiny" style="flex:1">All lessons read</span>`}<span aria-hidden="true" style="font-size:20px;opacity:.6;padding:0 4px">›</span></div></div>`})()}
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
 const t=[];if(i.onP)t.push(`<span class="badge">Thikr &amp; du'a stay open</span>`);if(i.ram)t.push(`<span class="badge">Ramadan (est.)</span>`);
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
 <div class="pc c-butter"><div class="row" style="gap:12px"><div style="width:56px;flex:none">${ico("lantern","#fff","#E8CDB8")}</div><div><h3>${c.last?(ramDays?`Your period may overlap about ${ramDays} days of Ramadan`:"Your next cycles may not overlap Ramadan"):"Log a period to see an outlook"}</h3><p class="tiny" style="color:#4a4a42">Based on your recorded pattern. Cycles vary, so treat it as a planning aid only.</p></div></div><button class="btn sm" style="margin-top:10px" data-act="tab" data-t="planner">Plan stay-connected thikr</button></div>
 <div class="sec"><h2>Missed fasts</h2><span class="tiny">${esc(f.label)}</span></div>
 <div class="card"><div class="row sp" style="text-align:center"><div><h1>${f.missed}</h1><p class="tiny">missed</p></div><div><h1>${f.made}</h1><p class="tiny">made up</p></div><div><h1>${rem}</h1><p class="tiny">remaining</p></div></div><div class="bar" style="margin:12px 0"><i style="width:${f.missed?Math.round(f.made/f.missed*100):0}%"></i></div>
 <div class="row" style="flex-wrap:wrap"><button class="chip" data-act="fast" data-n="made">＋ Made up one</button><button class="chip" data-act="fast" data-n="missed">＋ Add missed</button><button class="chip" data-act="fast" data-n="undo">Undo</button><button class="chip" data-act="fastplan">${mi("cal")} Schedule</button></div></div>
 <div class="sec"><h2>Your history</h2></div>
 <div class="row" style="gap:10px;margin-bottom:10px"><div class="pc c-sage" style="flex:1;text-align:center"><h1>${c.avgC?Math.round(c.avgC):"–"}</h1><p class="tiny" style="color:#3b3b34">avg cycle days</p></div><div class="pc c-peach" style="flex:1;text-align:center"><h1>${c.avgP?Math.round(c.avgP):"–"}</h1><p class="tiny" style="color:#3b3b34">avg period days</p></div></div>
 ${cyclesList||`<div class="card" style="text-align:center"><div style="width:70px;margin:0 auto">${ico("cal")}</div><p class="mute">Your history will appear here.</p></div>`}
 <p class="tiny">Recorded entries and estimates are always shown separately. Your recorded colours, flow and dates can help when you speak with a qualified scholar or a doctor.</p>
 <div class="card" style="margin-top:14px;background:var(--butter);color:#2b2f33"><h3>When to see a doctor</h3><p class="tiny" style="color:#3b3b34">Soaking through a pad every hour, severe pain, fever, dizziness or fainting, or bleeding that worries you. Seek medical care promptly.</p></div>
 <button class="btn alt full" style="margin-top:14px" data-act="learnlink">Resource guide: what this means for my worship</button>`;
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
const FILTERS=[["all","All"],["morning","Morning"],["evening","Evening"],["hr","High Reward"],["dua","Dua"],["bt","Blessed times"]];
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
 ${filt==="bt"?`<p class="tiny" style="margin-top:2px">Moments when du'a is especially hopeful. Tap one, then schedule a du'a.</p><div class="btlist">${BT.map(btCard).join("")}</div>`:`<div class="sgrid" style="grid-template-columns:1fr 1fr">${lib.map(adCard).join("")}${q||filt!=="all"&&filt!=="dua"?"":`<div class="sc lite" data-act="newdua" style="border:1.3px dashed rgba(60,60,67,.25);align-items:center;justify-content:center;text-align:center;background:none"><div style="width:34px">${ico("pen")}</div><h3>My own du'a</h3></div>`}</div>`}
 ${filt==="bt"||lib.length||!q?"":`<p class="tiny" style="margin-top:8px">Nothing found.</p>`}`}
const BT=[{"k": "last3", "n": "01", "w": "Before Fajr", "t": "The Last Third of the Night", "d": "Our Lord descends to the lowest heaven asking who is calling upon Him, asking of Him, or seeking forgiveness.", "q": "Abu Hurairah (RA) narrated that the Prophet ﷺ said: \"In the last third of every night our Rabb descends to the lowermost heaven and says: Who is calling Me, so that I may answer him? Who is asking Me so that I may grant him? Who is seeking forgiveness from Me so that I may forgive him?\"", "r": "Sahih al-Bukhari (Hadith Qudsi) · At-Tirmidhi", "c": "lav", "i": "moon", "pick": "istighfar"}, {"k": "adhan", "n": "02", "w": "At every prayer window", "t": "Between Adhan & Iqamah", "d": "A quiet, precious 10–15 minute window around every prayer time where supplications are never rejected—open even during menstruation!", "q": "Anas (RA) narrated that the Messenger of Allah ﷺ said: \"A supplication made between the Adhan and the Iqamah is not rejected.\"", "r": "Ahmad, Abu Dawud #521, At-Tirmidhi #212 (Sahih)", "c": "blue", "i": "clock", "ch": "salah", "pick": "istighfar"}, {"k": "fri", "n": "03", "w": "Friday between Asr & Maghrib", "t": "The Blessed Hour on Friday", "d": "Scholars highlight both the time of Jumu'ah khutbah and especially the final hour of Friday between Asr and Maghrib.", "q": "Abu Hurairah (RA) narrated that the Prophet ﷺ spoke of Friday and said: \"There is an hour on Friday and if a Muslim catches it asking something from Allah, He will definitely grant it.\"", "r": "Sahih al-Bukhari", "c": "butter", "i": "sunrise", "pick": "health"}, {"k": "wed", "n": "04", "w": "Wednesday 12:30 PM – 3:00 PM", "t": "Wednesday Between Dhuhr & Asr", "d": "The Prophet ﷺ supplicated three days at Masjid al-Fath and was answered on Wednesday between Dhuhr and Asr.", "q": "Jabir ibn 'Abdillah (RA) said: \"The Messenger of Allah ﷺ supplicated in Masjid al-Fath on Monday, Tuesday, and Wednesday, and his du'a was answered between the two prayers of Wednesday.\" Jabir said: \"Nothing important ever came to me except that I chose that time to make du'a, and I was granted it.\"", "r": "Musnad Ahmad 3/332 (Authenticated by al-Albani)", "c": "sage", "i": "cal", "pick": "health"}, {"k": "start", "n": "05", "w": "Start of every prayer time", "t": "When the Adhan Is Called", "d": "The doors of the skies open at the call to prayer—an ideal moment to pause for dua even on days you are not praying.", "q": "The Messenger of Allah ﷺ said: \"When the prayer is called, the doors of the skies are opened, and the du'a is answered.\"", "r": "Al-Tayalisi #2106, Al-Sahihah #1413", "c": "peach", "i": "cloud", "ch": "salah", "pick": "istighfar"}, {"k": "rain", "n": "06", "w": "Anytime it rains", "t": "While Rain Is Falling", "d": "Rain is a descending mercy from Allah; turn to Him with heartfelt dua whenever you hear raindrops.", "q": "Sahl ibn Sa'd (RA) narrated that the Messenger of Allah ﷺ said: \"Two will not be rejected: supplication when the Adhan is called, and at the time of rain.\"", "r": "Al-Hakim 2:114, Abu Dawud #2540", "c": "blue", "i": "drop", "nosched": 1, "pick": "health"}, {"k": "night", "n": "07", "w": "Middle of the night", "t": "When Waking Up at Night", "d": "Reciting the Sunnah remembrance upon waking in the night opens immediate acceptance for forgiveness and dua.", "q": "Ubada ibn as-Samit (RA) narrated that the Prophet ﷺ said: \"Whoever wakes up at night and says La ilaha illallahu wahdahu la sharika lahu... Alhamdulillah, SubhanAllah, La ilaha illAllah, Allahu Akbar, La hawla wa la quwwata illa billah, and then says Allahumma-ghfir li or makes du'a, he will be responded to.\"", "r": "Sahih al-Bukhari", "c": "lav", "i": "moon", "pick": "night"}, {"k": "qadr", "n": "08", "w": "Odd nights of the last 10 nights of Ramadan", "t": "The Night of Decree (Laylatul Qadr)", "d": "Better than a thousand months—full of dhikr, dua, istighfar, and Qur'an reflection, completely accessible even during menstruation!", "q": "\"The Night of Decree is better than a thousand months.\" (Surah al-Qadr 97:3). Ask abundantly: Allahumma innaka 'Afuwwun tuhibbul-'afwa fa'fu 'anni.", "r": "Surah al-Qadr 97:3 & At-Tirmidhi", "c": "butter", "i": "star", "ch": "nights", "pick": "qadr"}];
let bt={k:null,when:null,pick:null};
function nextDow(d){const n=(d-parse(TODAY).getDay()+7)%7;return addD(TODAY,n)}
function nextSalahKey(){const t=salahTimes(TODAY,S.city),n=new Date(),h=n.getHours()+n.getMinutes()/60;const f=SALAH.find(([k])=>t[k]>h);return f?f[0]:"fajr"}
function btCard(b,i){return`<button class="card btc c-${b.c}" data-act="btopen" data-k="${b.k}"><div class="row sp"><span class="badge">${b.n}</span>${ico(b.i)}</div><p class="tiny" style="margin-top:10px">${esc(b.w)}</p><h3 style="margin-top:2px">${esc(b.t)}</h3><p class="btd">${esc(b.d)}</p></button>`}
function btSection(){return`<h2 class="row" style="gap:8px;margin-top:22px">Blessed times for dua</h2><p class="tiny" style="margin-top:2px">Moments when du'a is especially hopeful. Swipe, then schedule one.</p><div class="btrow">${BT.map(btCard).join("")}</div>`}
function btSheet(){const b=BT.find(x=>x.k===bt.k);if(!b)return;
 const duas=allAdhkar().filter(a=>catOk(a,"dua"));
 const when=b.ch==="salah"?`<p class="tiny" style="margin:14px 0 6px"><b>Which prayer?</b></p><div class="chips">${SALAH.map(([k,l])=>`<button class="chip${bt.when===k?" on":""}" data-act="btwhen" data-v="${k}" aria-pressed="${bt.when===k}">${l}</button>`).join("")}</div>`:b.ch==="nights"?`<p class="tiny" style="margin:14px 0 6px"><b>Which night?</b></p><div class="chips">${[21,23,25,27,29].map(n=>`<button class="chip${bt.when==n?" on":""}" data-act="btwhen" data-v="${n}" aria-pressed="${bt.when==n}">Night ${n}</button>`).join("")}</div>`:"";
 openSheet(`<div class="row sp"><h2 style="font-size:19px">${esc(b.t)}</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div><p class="tiny" style="margin-top:4px">${esc(b.n)} · ${esc(b.w)}</p><p style="margin-top:10px">${esc(b.d)}</p>
 <div class="card c-${b.c}" style="margin-top:12px"><p style="font-size:14px">${esc(b.q)}</p><p class="tiny" style="margin-top:8px">${esc(b.r)}</p></div>
 ${when}<p class="tiny" style="margin:14px 0 6px"><b>${b.nosched?"Pick a du'a to keep ready":"Pick a du'a for this time"}</b></p>
 <div class="chips">${duas.map(a=>`<button class="chip${bt.pick===a.id?" on":""}" data-act="btpick" data-id="${a.id}" aria-pressed="${bt.pick===a.id}">${esc(a.t)}</button>`).join("")}</div>
 <button class="btn full" data-act="btadd" style="margin-top:16px">${b.nosched?"Save to favorites":"Schedule a dua for this time"}</button>
 <p class="tiny" style="margin-top:8px">Text is from your notes and awaiting scholar review.</p>`)}
function vAdhkar(){
 if(!FILTERS.some(f=>f[0]===filt))filt="all";
 return`${topBar("Discover &amp; save athkar")}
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
const TPH={
 sub:{n:"SubhanAllah",ar:"سُبْحَانَ اللّٰهِ"},
 hamd:{n:"Alhamdulillah",ar:"الْحَمْدُ لِلّٰهِ"},
 akbar:{n:"Allahu Akbar",ar:"اللّٰهُ أَكْبَرُ"},
 tahlil:{n:"La ilaha illa Allah",ar:"لَا إِلٰهَ إِلَّا اللّٰهُ"},
 istg:{n:"Astaghfirullah",ar:"أَسْتَغْفِرُ اللّٰهَ"},
 salw:{n:"Salawat",ar:"اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ"},
 hawq:{n:"La hawla wa la quwwata illa billah",ar:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ"},
 free:{n:"Free count",ar:""}
};
function tasEnsure(){const t=S.tas;t.n=t.n||0;if(!t.sessions||!t.sessions.length){t.sessions=[{id:1,ph:"sub",target:33,n:t.n}];t.act=1}if(!t.sessions.find(x=>x.id===t.act))t.act=t.sessions[0].id;t.n=t.sessions.find(x=>x.id===t.act).n}
function tasCur(){tasEnsure();return S.tas.sessions.find(x=>x.id===S.tas.act)}
function tasTotal(){tasEnsure();return S.tas.sessions.reduce((a,x)=>a+x.n,0)}
function tasSub(x){if(x.room)return x.n+" / "+x.target;const r=Math.floor(x.n/x.target);return(x.n%x.target)+" / "+x.target+(r?" · "+r+" round"+(r>1?"s":"")+" done":"")}
function tasInc(){const x=tasCur();x.n++;S.tas.n=x.n;save();if(x.room){buzz();const r=S.room;if(r&&!r.done&&x.n>=r.goal){r.done=1;save();setTimeout(()=>{buzz();setTimeout(buzz,130);toast("You reached your goal. Alhamdulillah!")},150)}}else if(x.n%x.target===0){buzz();setTimeout(buzz,130);setTimeout(buzz,260);toast(TPH[x.ph].n+": "+x.target+" complete")}else buzz();tasUpd()}
function tasUpd(){const x=tasCur();["tn","hn"].forEach(i=>{const e=$("#"+i);if(e){e.textContent=x.n;fire(e)}});["ts","hs"].forEach(i=>{const e=$("#"+i);if(e)e.textContent=tasSub(x)});["tb","hb"].forEach(i=>spinBeads(i,x.n));const l=$("#sl");if(l)l.innerHTML=slHTML();const b=$("#rc");if(b&&S.room)b.innerHTML=roomHTML()}
setInterval(()=>{const b=$("#rc");if(b&&S.room)b.innerHTML=roomHTML()},4000);
function slHTML(){const t=S.tas;return t.sessions.map(x=>{const on=x.id===t.act,pc=Math.min(100,(x.n%x.target||(x.n?x.target:0))/x.target*100);return`<div class="row" style="gap:10px;padding:10px 0;border-top:1px solid rgba(60,60,67,.08)"><button data-act="tsw" data-i="${x.id}" style="all:unset;cursor:pointer;flex:1;min-width:0" aria-label="Switch to ${esc(TPH[x.ph].n)}"><div class="row sp"><b style="font-size:14px">${x.room?"Room · ":""}${esc(TPH[x.ph].n)}${on?` <span class="tiny">· counting</span>`:""}</b><span class="tiny">${x.room?x.n+" / "+x.target:(x.n%x.target||(x.n?x.target:0))+" / "+x.target}</span></div><div class="bar" style="margin-top:6px"><i style="width:${pc}%${on?"":";opacity:.55"}"></i></div></button>${t.sessions.length>1&&!on&&!x.room?`<button class="circ" data-act="tdel" data-i="${x.id}" aria-label="Remove session" style="width:30px;height:30px">✕</button>`:""}</div>`}).join("")}
const SIMN=["Layla","Aisha","Zainab"];
function hsh(str){let h=0;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))>>>0;return h}
function roomRows(){const r=S.room;if(!r)return[];const mins=(Date.now()-r.t0)/60000,mine=S.tas.sessions.find(x=>x.room);const me={nm:S.name||"You",c:mine?mine.n:0,you:1};const sim=SIMN.slice(0,r.sims).map(nm=>{const h=hsh(nm+r.code);return{nm,c:Math.min(r.goal,Math.floor(h%Math.max(3,Math.round(r.goal*.25))+mins*(r.goal/60)*(.5+(h%4)*.35))),you:0}});return[me,...sim].sort((a,b)=>b.c-a.c)}
function roomHTML(){const r=S.room,rows=roomRows(),me=rows.find(x=>x.you),act=tasCur().room,done=rows.filter(x=>x.c>=r.goal).length;
 if(!act)return`<div class="row sp" style="gap:10px"><div style="flex:1;min-width:0"><h3>Room ${esc(r.code)} · ${esc(TPH[r.ph].n)}</h3><p class="tiny">Your progress: ${me.c} / ${r.goal}</p><div class="bar" style="margin-top:6px"><i style="width:${Math.min(100,me.c/r.goal*100)}%"></i></div></div><button class="btn sm" data-act="tsw" data-i="room">Join session</button></div>`;
 return`<div class="row sp"><div><h3>Room ${esc(r.code)}</h3><p class="tiny">${esc(TPH[r.ph].n)} · goal of ${r.goal} each</p></div><span class="badge">${done} of ${rows.length} done</span></div>
 <p class="tiny" style="margin:6px 0 2px">Everyone counts their own ${r.goal}. Watch each other's progress.</p>
 ${rows.map(x=>{const ok=x.c>=r.goal;return`<div class="row" style="gap:12px;padding:10px;border-radius:12px;margin-top:4px;${x.you?"background:rgba(201,184,236,.22)":""}"><div class="avt" style="${x.you?"":"background:#DDD5EA;color:#3a3340"}">${esc(x.nm[0])}</div><div style="flex:1;min-width:0"><div class="row sp"><b style="font-size:14px">${esc(x.nm)}${x.you?" (You)":""}</b>${ok?`<span class="dtick" aria-label="Goal reached">${mi("check")}</span>`:`<span><b>${x.c}</b> <span class="tiny">/ ${r.goal}</span></span>`}</div><div class="bar" style="margin-top:5px"><i style="width:${Math.min(100,x.c/r.goal*100)}%"></i></div></div></div>`}).join("")}
 <p class="tiny" style="margin-top:8px">Preview: the other members are simulated. Live rooms need the full app.</p>`}
function vTasbih(){
 const x=tasCur(),n=x.n,run=tim.end>0,B=tim.board,rm=S.room,code=ensureCode(),ph=TPH[x.ph];
 const hdr=`${topBar("Ready to reflect?","")}
 <h1 style="margin-top:16px">Tasbih Challenge</h1>`;
 if(B){
  const row=(nm,c,you)=>`<div class="row" style="gap:12px;padding:10px 0;border-top:1px solid rgba(60,60,67,.08)"><div class="avt" style="${you?"":"background:#DDD5EA;color:#3a3340"}">${esc(nm[0])}</div><div style="flex:1"><b>${esc(nm)}${you?" (You)":""}</b><p class="tiny">${c} thikr · Completed!</p></div>${mi("check")}</div>`;
  return hdr+`<div class="card c-butter" style="margin-top:16px;text-align:center"><h2>${B.natural?"Timer completed!":"Session ended"}</h2><p class="mute" style="margin-top:4px">Each person's thikr is tallied on their own.</p></div>
  <div class="card" style="margin-top:12px"><h3 style="margin-bottom:4px">Session scoreboard</h3><p class="tiny" style="margin-bottom:6px">${B.min} min session</p>${row(S.name||"You",B.me,1)}${B.name?row(B.name,B.friend,0):""}${B.name?`<div class="row sp" style="padding-top:10px;border-top:1px solid rgba(60,60,67,.08)"><b>Together</b><b>${B.me+B.friend} thikr recited!</b></div>`:""}${B.name?`<p class="tiny" style="margin-top:8px">Preview: ${esc(B.name)}'s count is simulated.</p>`:""}</div>
  <div class="row" style="gap:10px;margin-top:16px"><button class="btn full" data-act="tnew">Start new challenge</button><button class="btn alt full" data-act="tdone">Done</button></div>`}
 const total=tim.min*60;
 return hdr+(run?`<div class="card c-lav" style="margin-top:14px"><div class="row sp"><div><p class="tiny">${rm?"ROOM TIMER · "+esc(rm.code):"FOCUS TIMER"}</p><h2 id="tmt">${fmtT((Date.now()-tim.t0)/1000)} / ${tim.min}:00 min</h2></div><button class="btn sm alt" data-act="tend">End</button></div><div class="bar" style="margin-top:10px"><i id="tbarp" style="width:${Math.min(100,(Date.now()-tim.t0)/total/10)}%"></i></div></div>`:"")
 +`<div class="card" style="margin-top:14px;text-align:center;padding:14px">${ph.ar?`<div lang="ar" dir="rtl" style="font-size:30px;line-height:1.5;font-weight:600">${ph.ar}</div>`:""}<p style="font-weight:600;margin-top:2px">${esc(ph.n)}</p></div>
 ${x.room?`<p class="tiny" style="text-align:center;margin-top:10px">Counting toward your room goal.</p>`:""}<div class="row" style="justify-content:center;gap:8px;margin-top:12px;${x.room?"display:none":""}" role="group" aria-label="Count target"><span class="tiny">Count to</span>${[33,100].map(t=>`<button class="chip${x.target===t?" on":""}" data-act="ttarget" data-t="${t}" aria-pressed="${x.target===t}">${t}</button>`).join("")}</div>
 <div style="position:relative;max-width:320px;margin:${run?"14":"8"}px auto 0">${beadSvg("tb",n)}<div class="bctr" data-act="ttap" style="inset:18%"><div class="bn" id="tn" style="font-size:76px">${n}</div><p class="tiny" id="ts">${tasSub(x)}</p></div></div>
 <div class="row" style="justify-content:center;gap:12px;margin-top:10px"><button class="btn tapb" data-act="ttap">+1 Tap to count</button>${x.room?"":`<button class="chip" data-act="treset">Reset</button>`}</div>
 ${rm?`<div class="card" id="rc" style="margin-top:16px">${roomHTML()}</div>`:""}
 <div class="card" style="margin-top:16px"><div class="row sp"><h3>Sessions</h3><button class="btn sm" data-act="tadd">+ Add session</button></div><div id="sl" style="margin-top:6px">${slHTML()}</div></div>
 ${run?"":`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px"><button class="sc c-blue" data-act="tmr" style="min-height:96px;text-align:left;font:inherit;border:0">${ico("clock")}<div><h3>Set timer</h3><p class="tiny">${tim.min} min · optional</p></div></button><button class="sc c-peach" data-act="tinv" style="min-height:96px;text-align:left;font:inherit;border:0">${ico("hands")}<div><h3>${rm?"Your room":"Join a room"}</h3><p class="tiny">${rm?"Share code or leave":"Create or enter a code"}</p><span class="sub">Code: ${esc(rm?rm.code:code)}</span></div></button></div>`}
 <div class="card c-lav row" style="gap:10px;margin-top:10px;align-items:flex-start">${ico("heart")}<p style="font-size:14px">Everyone recites on their own, at their own pace. In a room, everyone works toward the same goal on their own.</p></div>`;
}
function startTimer(m){tim.min=m;tim.board=null;tim.n0=S.tas.n;tim.t0=Date.now();tim.end=tim.t0+m*60000;closeSheet();$("#device").classList.add("focus");clearInterval(tim.iv);tim.iv=setInterval(()=>{const now=Date.now();if(now>=tim.end)finishTimer(true);else{const e=$("#tmt");if(e)e.textContent=fmtT((now-tim.t0)/1000)+" / "+tim.min+":00 min";const b=$("#tbarp");if(b)b.style.width=Math.min(100,(now-tim.t0)/(tim.end-tim.t0)*100)+"%"}},500);render()}
function finishTimer(natural){clearInterval(tim.iv);const el=Math.min(tim.min*60,(Date.now()-tim.t0)/1000),me=S.tas.n-tim.n0,fr=S.tfriend;
 tim.board={min:tim.min,me,name:fr||null,friend:fr?Math.round(el/3*(.75+Math.random()*.5)):0,natural};tim.end=0;$("#device").classList.remove("focus");if(natural){buzz();setTimeout(buzz,150);setTimeout(buzz,300)}render();$("#app").scrollTop=0}
let addSel={ph:"sub",t:33};
function addHTML(){return`<div class="row sp"><h2>Add session</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div><p class="mute" style="margin:6px 0 10px">Pick the thikr and how many to count.</p>
 <div class="chips">${Object.keys(TPH).map(k=>`<button class="chip${addSel.ph===k?" on":""}" data-act="tpick" data-p="${k}" aria-pressed="${addSel.ph===k}">${esc(TPH[k].n)}</button>`).join("")}</div>
 ${TPH[addSel.ph].ar?`<div class="card" style="margin-top:12px;text-align:center"><div lang="ar" dir="rtl" style="font-size:26px;line-height:1.5;font-weight:600">${TPH[addSel.ph].ar}</div></div>`:""}
 <div class="row" style="gap:8px;margin-top:12px"><span class="tiny">Count to</span>${[33,100].map(t=>`<button class="chip${addSel.t===t?" on":""}" data-act="tpt" data-t="${t}" aria-pressed="${addSel.t===t}">${t}</button>`).join("")}</div>
 <button class="btn full" data-act="tcreate" style="margin-top:14px">Add session</button>
 <button class="tlink" data-act="tpreset" style="margin-top:12px">Add after-salah set: SubhanAllah 33 · Alhamdulillah 33 · Allahu Akbar 34</button>
 <p class="tiny" style="margin-top:6px">Phrases are awaiting scholar review.</p>`}
let rsel={ph:"sub",g:33};
const RPH=["sub","hamd","akbar","tahlil","istg","salw"];
function roomSheet(){const r=S.room,code=ensureCode();
 if(r)return openSheet(`<div class="row sp"><h2>Your room</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div><p class="mute" style="margin:6px 0 0">${esc(TPH[r.ph].n)} · goal of ${r.goal} each. Share the code so others can join.</p>
 <div class="card c-lav" style="text-align:center;margin:14px 0"><div class="hand" style="font-size:34px">Code: ${esc(r.code)}</div></div>
 <div class="row" style="gap:8px"><a class="btn" style="flex:1;text-align:center;text-decoration:none" href="sms:?&body=${encodeURIComponent("Join my tasbih room on ThikrCycle. Code: "+r.code)}">Text the code</a><button class="btn alt" data-act="tcopy">Copy</button></div>
 <button class="tlink" data-act="tleave" style="margin-top:14px">Leave room</button><p class="tiny" style="margin-top:4px">Prototype: rooms are on this device only.</p>`);
 openSheet(`<div class="row sp"><h2>Count together</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div><p class="mute" style="margin:6px 0 12px">Everyone in the room has the same goal and counts their own. You can all see each other's progress.</p>
 <p class="tiny" style="margin-bottom:6px"><b>1. Pick the thikr</b></p><div class="chips">${RPH.map(k=>`<button class="chip${rsel.ph===k?" on":""}" data-act="rmph" data-p="${k}" aria-pressed="${rsel.ph===k}">${esc(TPH[k].n)}</button>`).join("")}</div>
 <p class="tiny" style="margin:14px 0 6px"><b>2. Set each person's goal</b></p><div class="chips">${[33,100,500].map(g=>`<button class="chip${rsel.g===g?" on":""}" data-act="rmgoal" data-g="${g}" aria-pressed="${rsel.g===g}">${g} each</button>`).join("")}</div>
 <button class="btn full" data-act="tmake" style="margin-top:16px">3. Create room · ${esc(code)}</button>
 <p class="tiny" style="margin:18px 0 6px">Or join with a friend's code</p><div class="row" style="gap:8px"><input id="tj" placeholder="TS-123" style="flex:1" autocapitalize="characters"><button class="btn sm" data-act="tjoin">Join</button></div>
 <p class="tiny" style="margin-top:10px">Prototype: the code is made on this device and other members are simulated.</p>`)}
function startRoom(o){S.tas.sessions=S.tas.sessions.filter(x=>!x.room);S.room={...o,t0:Date.now(),v:2};S.tfriend="Layla";S.tas.sessions.push({id:"room",room:1,ph:o.ph,target:o.goal,n:0});S.tas.act="room";tasEnsure();save();closeSheet();toast("You're in room "+o.code+" (preview)");render()}
function timerSheet(){openSheet(`<div class="row sp"><h2>Focus timer</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div><p class="mute" style="margin:6px 0 12px">Pick how long you want to stay with your tasbih.</p><div class="chips">${[1,3,5,10,15,20].map(m=>`<button class="chip" data-act="tstart" data-m="${m}">${m} min</button>`).join("")}</div><div class="row" style="gap:8px;margin-top:14px"><input id="tmin" type="number" min="1" max="120" placeholder="Custom minutes" style="flex:1"><button class="btn sm" data-act="tstart" data-m="0">Start</button></div>`)}
function markDone(id){const d=S.done[TODAY]=S.done[TODAY]||[];if(!d.includes(id))d.push(id);S.plan.forEach(p=>{if(p.date===TODAY&&p.ref===id)p.done=true});save()}

/* ---------- PLANNER ---------- */
function slotsFor(date){
 if(S.planMode==="salah"){const t=salahTimes(date,S.city);return SALAH.map(([k,l])=>({key:k,label:l,time:fmtH(t[k]),h:t[k]}))}
 return Array.from({length:18},(_,i)=>{const h=5+i;return{key:"h"+pad(h),label:fmtH(h),time:"",h}})
}
function itemLabel(p){if(p.ref==="fast")return{t:"Make-up fast",col:"butter",ic:"moon"};if(p.ref==="checkin")return{t:"Daily check-in",col:"lav",ic:"heart"};if(p.ref==="connect")return{t:"Stay connected: thikr & du'a",col:"sage",ic:"hands"};const a=findA(p.ref);return a?{t:a.t,col:a.col,ic:a.ic}:{t:"Item",col:"blue",ic:"star"}}
function slotKeyFor(p){
 const t=salahTimes(planDate,S.city);
 if(S.planMode==="salah"){if(SALAH.some(([k])=>k===p.slot))return p.slot;const h=parseInt(p.slot.slice(1),10);let k="fajr";SALAH.forEach(([kk])=>{if(t[kk]<=h+.99)k=kk});return k}
 if(p.slot[0]!=="h"){const h=Math.min(22,Math.max(5,Math.floor(t[p.slot])));return"h"+pad(h)}return p.slot}
const DAYN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function schedCard(p){
 const l=itemLabel(p),a=findA(p.ref);
 const go=a?`data-act="adhkar" data-id="${p.ref}"`:(p.ref==="fast"||p.ref==="checkin")?`data-act="pdone" data-id="${p.id}"`:`data-act="tab" data-t="adhkar"`;
 return`<div class="sc c-${l.col} lite ${p.done?"isdone":""}" ${go}><div class="row sp" style="align-items:flex-start"><button class="bk x" data-act="pdel" data-id="${p.id}" aria-label="Remove">✕</button>${ico(l.ic)}</div>
 <div class="row sp" style="align-items:flex-end;gap:6px"><h3>${esc(l.t)}</h3><span class="row" style="gap:6px;flex:none"><button class="bk x rb ${p.rem?"on":""}" data-act="prem" data-id="${p.id}" aria-label="${p.rem?"Reminder on":"Remind me"}">${mi("bell")}</button>${p.done?`<span class="dtick" aria-label="Done">${mi("check")}</span>`:""}</span></div></div>`}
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
<div class="card c-sage row sp" style="margin-top:12px;gap:10px"><div class="row" style="gap:10px">${ico("sunrise")}<div><h3>Auto-fill my day</h3><p class="tiny" style="color:#4a4f52">Spread thikr around your prayers</p></div></div><button class="chip" data-act="afopen">Fill</button></div>
 ${blocks.length?`<div class="sched">${blocks.map(({s,its})=>`<div style="grid-column:span ${its.length>1?2:1}"><div class="row sp" style="margin:16px 0 8px"><h3>${s.label}</h3>${s.time?`<span class="tiny">${s.time}</span>`:""}</div>${its.length?`<div class="sgrid" style="grid-template-columns:repeat(${its.length>1?2:1},1fr)">${its.map(schedCard).join("")}</div>`:`<button class="emp" data-act="addslot" data-s="${s.key}" aria-label="Add to ${s.label}">+</button>`}</div>`).join("")}</div>`
 :`<div class="card" style="text-align:center;margin-top:12px"><div style="width:72px;margin:0 auto">${ico("tea")}</div><p class="mute">Nothing planned yet. Add a thikr or du'a below.</p></div>`}
 <button class="addm" data-act="mod" style="margin-top:18px"><span>Add Athkar or du'a</span></button>
 ${tip?`<div class="card c-lav" style="margin-top:14px"><div class="row" style="gap:8px">${ico("bulb")}<p><b>Tip:</b> Sayyid al-Istighfar is best in the morning!</p></div><div class="row" style="gap:8px;margin-top:10px"><button class="chip" data-act="tipadd">Add to Fajr</button><button class="chip" data-act="tipoff">Dismiss</button></div></div>`:""}
 ${S.routine?`<button class="btn alt full" style="margin-top:14px" data-act="routineOff">Restore my regular routine</button>`:""}`;
}

/* ---------- REMINDERS + AUTO-FILL ---------- */
const REMIN=10/60;
function remHour(p){if(SALAH.some(([k])=>k===p.slot))return salahTimes(p.date,S.city)[p.slot]+REMIN;return parseInt(p.slot.slice(1),10)}
function remWhere(p){const k=SALAH.find(([k])=>k===p.slot);return k?"After "+k[1]:"Scheduled"}
function remList(){const now=new Date(),nh=now.getHours()+now.getMinutes()/60;return S.plan.filter(p=>p.rem&&!p.done&&p.date>=TODAY).map(p=>({p,h:remHour(p),due:p.date===TODAY&&remHour(p)<=nh})).sort((a,b)=>a.p.date<b.p.date?-1:a.p.date>b.p.date?1:a.h-b.h)}
function remRow(r){const l=itemLabel(r.p);return`<div class="card c-${l.col} row sp" style="gap:12px;margin-top:8px;padding:12px"><div class="row" style="gap:12px;min-width:0">${ico(l.ic)}<div style="min-width:0"><h3>${esc(l.t)}</h3><p class="tiny" style="color:#4a4f52">${r.due?"Due now · ":""}${r.p.date===TODAY?"Today":fmtD(r.p.date).split(",")[0]} · ${remWhere(r.p)} · ${fmtH(r.h)}</p></div></div><button class="bk x rb on" data-act="remoff" data-id="${r.p.id}" aria-label="Turn off reminder">${mi("bell")}</button></div>`}
function openReminders(){const L=remList();
 openSheet(`<div class="row sp"><h2>Reminders</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div>
 ${L.length?L.map(remRow).join(""):`<div class="card" style="text-align:center;margin-top:12px"><div style="width:72px;margin:0 auto">${ico("bell")}</div><p class="mute">No reminders yet. Tap the bell on any planned item, or let me fill your day.</p></div>`}
 <button class="btn full" style="margin-top:14px" data-act="afopen">Auto-fill my day</button>
 <p class="tiny" style="margin-top:10px;text-align:center">In this prototype reminders show here. A real app would send phone notifications about 10 minutes after each prayer time.</p>`)}
let afRem=true,afDate=null;
const AFPLAN=[["fajr","istighfar"],["dhuhr","sub100"],["asr","hawqala"],["maghrib","kursi"],["isha","suffice"]];
function afItems(date){const t=salahTimes(date,S.city);return AFPLAN.filter(([k,id])=>findA(id)&&!S.plan.some(p=>p.date===date&&p.slot===k)&&!S.plan.some(p=>p.date===date&&p.ref===id)).map(([k,id])=>({k,id,a:findA(id),time:t[k]+REMIN,label:SALAH.find(x=>x[0]===k)[1]}))}
function openAutofill(){afDate=planDate||TODAY;const L=afItems(afDate);
 openSheet(`<div class="row sp"><h2>Auto-fill my day</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div>
 <p class="tiny" style="margin:6px 0 10px">A gentle plan around your prayer times in ${esc(S.city)}. You can change anything afterwards.</p>
 ${L.length?L.map(i=>`<div class="card c-${i.a.col} row sp" style="gap:12px;margin-top:8px;padding:12px"><div class="row" style="gap:12px">${ico(i.a.ic)}<div><h3>${esc(i.a.t)}</h3><p class="tiny" style="color:#4a4f52">After ${i.label} · ${fmtH(i.time)}</p></div></div></div>`).join(""):`<p class="mute" style="margin:12px 0">Your prayer slots already have items. Nothing to add.</p>`}
 ${L.length?`<div class="row sp" style="margin:14px 0 4px"><span>Remind me</span><button class="chip ${afRem?"on":""}" data-act="aftog">${afRem?"On":"Off"}</button></div><button class="btn full" style="margin-top:8px" data-act="afgo">Add to my day</button>`:""}`)}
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
function routineOffer(){openSheet(`<div style="text-align:center">${mascot(90)}<h2>Stay connected while you're on your period?</h2><p class="mute" style="margin:8px 0 14px">Thikr, du'a and istighfar stay open to you. We can add a gentle moment at each salah time for the next 7 days. You can switch back any time.</p></div><button class="btn full" data-act="routineOn">Yes, add gentle moments</button><button class="btn alt full" style="margin-top:8px" data-act="closeSheet">Not now</button>`)}
function routineOn(){S.routine=true;for(let i=0;i<7;i++){const d=addD(TODAY,i);SALAH.forEach(([k])=>{if(!S.plan.some(p=>p.date===d&&p.slot===k&&p.ref==="connect"))S.plan.push({id:uid(),date:d,slot:k,ref:"connect",done:false,auto:true})})}save();closeSheet();toast("Period routine is on");render()}
function routineOff(){S.routine=false;S.plan=S.plan.filter(p=>!p.auto);save();closeSheet();toast("Welcome back. Regular routine restored");render()}

/* ---------- LEARN ---------- */
const GLOSS=[["Ḥayḍ","Menstruation."],["Ṭuhr","A state of purity between periods."],["ʿĀdah","Your established pattern of bleeding and purity."],["Istiḥāḍah","Bleeding outside of menstruation and postpartum bleeding."],["Nifās","Postpartum bleeding."],["Ghusl","The ritual bath."],["Wuḍū","Ritual ablution."],["Kursuf","Cotton or tissue used to check for dryness."],["Qaḍāʾ","Making up a missed obligation."],["Maʿdhūr","A person excused under specific conditions. Ask a scholar."]];
const MYTH=[
{q:"My period means I'm cut off from Allah.",a:"Not at all. Thikr, du'a, istighfar and salawat stay open to you, and Allah is always near.",r:"Hanafi guidance, pending review",c:"sage"},
{q:"I must make up the prayers I missed.",a:"No. The missed prayers of menstruation are not made up, but missed fasts are.",r:"Sahih Muslim (Aisha RA), reference to verify",c:"butter"},
{q:"I can't make du'a on my period.",a:"You can. Du'a is open at any time and in any state.",r:"Hanafi guidance, pending review",c:"blue"},
{q:"I can't benefit from Laylat al-Qadr.",a:"You can still seek it through thikr, du'a and istighfar, and spend the night in remembrance.",r:"Pending scholar review",c:"peach"},
{q:"Every woman's cycle looks the same.",a:"Habits differ from woman to woman. That's why tracking your own pattern matters.",r:"Pending scholar review",c:"sage"}];
const LESSONS={
numbers:{t:"Menstruation (Ḥayḍ)",ic:"drop",col:"peach",min:2,intro:"Key numbers and principles"},
purity:{t:"Purification & Ghusl",ic:"shower",col:"sage",min:2,intro:"Signs of purity and how ghusl is done"},
open:{t:"Permissible Acts of Worship",ic:"hands",col:"lav",min:2,intro:"What stays open to you"},
adah:{t:"Your Menstrual Habit (ʿĀdah)",ic:"flower",col:"peach",min:2,intro:"Understanding your regular pattern"},
ramadan:{t:"Ramadan & Fasting",ic:"moon",col:"blue",min:2,intro:"Make-up fasts and the last ten nights"},
guidance:{t:"When to Seek Scholarly Guidance",ic:"chat",col:"butter",min:1,intro:"Common situations and next steps"}};
const BANNERS=[["open","Permissible Acts of Worship","Thikr, du'a and more stay open to you","sage"],["purity","Purification & Ghusl","Signs of purity and the steps of ghusl","peach"],["ramadan","Preparing for Ramadan","Make-up fasts, du'a and the last ten nights","butter"]];
function bigIc(n){return `<svg class="bigic" viewBox="0 0 24 24" aria-hidden="true" style="--a:${ACC[n]||"#B07A85"}">${IC[n]||IC.star}</svg>`}
function secC(i,t,h,c){return `<div class="card c-${c||"peach"}" style="margin-top:12px"><div class="row" style="gap:10px;margin-bottom:10px">${ico(i)}<h3 style="font-size:17px">${t}</h3></div>${h}</div>`}
function tk(t){return `<div class="card c-butter" style="margin-top:12px"><div class="row" style="gap:10px;align-items:flex-start">${ico("bulb")}<div><h3 style="font-size:17px">Key takeaway</h3><p style="margin-top:4px;color:#3b3b34">${t}</p></div></div></div>`}
const DRAFT=`<p class="tiny" style="margin-top:14px">Draft Hanafi content, awaiting review by a qualified scholar. Individual circumstances need personal guidance.</p>`;
function lessonBody(k){
 if(k==="open"){const ok=[["Thikr","tasbih"],["Du'a","hands"],["Istighfar","heart"],["Salawat","star"],["Listening to Qur'an","book"],["Learning","pen"],["Charity","plant"],["Salah-time moments","lantern"]];
  return secC("heart","What stays open",`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${ok.map(([l,i])=>`<div class="tile" style="padding:10px 2px;font-size:11px">${ico(i)}${l}</div>`).join("")}</div>`,"sage")
  +secC("moon","Paused for now",`<div class="row" style="gap:8px;align-items:stretch"><div class="tile" style="flex:1">Salah</div><div class="tile" style="flex:1">Fasting<br><span class="tiny">made up later</span></div><div class="tile" style="flex:1">Qur'an recitation &amp; touching the mushaf<br><span class="tiny">ask your scholar</span></div></div>`,"blue")
  +`<div class="row" style="margin-top:12px;gap:8px"><button class="btn sm" data-act="tab" data-t="adhkar">Try a thikr</button><button class="btn sm alt" data-act="routineOffer">Add to my planner</button></div>`+tk("Your connection with Allah isn't paused. Only some acts of worship are.")+DRAFT}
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
  +secC("star","The last ten nights",`<p>Thikr, du'a and istighfar stay open. Many women keep a short du'a for Laylat al-Qadr.</p><button class="btn sm" style="margin-top:10px" data-act="adhkar" data-id="qadr">Open Laylat al-Qadr du'a</button>`,"sage")
  +tk("Missed fasts are made up later. Thikr and du'a stay open.")+DRAFT}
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
 return`${topBar("Learn at your pace")}<button class="chip" data-act="tab" data-t="home" style="margin-top:12px">‹ Home</button><div class="card c-sage row" style="margin-top:12px;gap:16px;align-items:center;padding:18px"><div><h1 style="font-size:24px">Resource guide</h1><p class="mute" style="margin-top:2px">Guidance for every phase of your cycle</p><span class="badge" style="margin-top:8px;display:inline-block">Hanafi fiqh</span></div></div>
 <div class="car2" id="bcar" style="margin-top:16px">${BANNERS.map(([k,t,sub,c])=>`<div class="bnr c-${c}"><div><h2>${t}</h2><p class="mute" style="color:#4a4f52">${sub}</p><button class="btn sm" data-act="lesson" data-k="${k}">Read Now →</button></div>${bigIc(LESSONS[k].ic)}</div>`).join("")}</div>
 <div class="dots2" id="bdots">${BANNERS.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div>
 <div class="sec2"><h3>Lessons</h3></div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">${Object.entries(LESSONS).map(([k,l])=>`<div class="tl c-${l.col}" data-act="lesson" data-k="${k}" style="position:relative;min-height:112px">${ico(l.ic)}<div class="tt">${l.t}</div></div>`).join("")}</div>
 <div class="sec2"><h3>Words to know</h3></div><div class="chips">${GLOSS.map((g,i)=>`<button class="chip" data-act="gloss" data-i="${i}">${g[0]}</button>`).join("")}</div><div id="gdef" class="card" style="margin-top:10px;display:none"></div>
 <div class="sec2"><h3>More topics</h3></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${[["Irregular bleeding","cloud"],["Postpartum","heart"],["Your cycle, medically","plant"]].map(([l,i])=>`<div class="tile lock">${ico(i)}${l}<br><span class="tiny">soon</span></div>`).join("")}</div>
  <p class="tiny" style="margin-top:18px">This educational content follows the Hanafi school of Islamic jurisprudence. Individual circumstances may require personalized guidance from a qualified Hanafi scholar.</p>`;
}
function openLesson(k){const l=LESSONS[k];if(!S.read.includes(k)){S.read.push(k);save()}
 let d=$("#les");if(!d){d=document.createElement("div");d.id="les";d.className="full-ov";d.style.zIndex=35;$("#device").appendChild(d)}
 d.innerHTML=`<div class="row sp"><button class="circ" data-act="closeLes" aria-label="Back">‹</button><div class="row"><button class="circ" data-act="savel" data-k="${k}" aria-label="Save">${S.saved.includes(k)?"★":"☆"}</button><button class="circ" data-act="sharel" data-k="${k}" aria-label="Copy">${mi("send")}</button></div></div><h1 style="margin:16px 0 12px">${l.t}</h1><div class="bnr c-${l.col}" style="min-height:112px;flex:none"><div><p class="mute" style="color:#4a4f52">${l.intro}</p><span class="badge" style="margin-top:8px;display:inline-block">Hanafi fiqh · ${l.min} min</span></div>${bigIc(l.ic)}</div>${lessonBody(k)}<div style="height:30px"></div>`;d.scrollTop=0}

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
 btopen(d){const b=BT.find(x=>x.k===d.k);bt={k:d.k,when:b.ch==="salah"?nextSalahKey():b.ch==="nights"?27:null,pick:b.pick};btSheet()},btwhen(d){bt.when=d.v;btSheet()},btpick(d){bt.pick=d.id;btSheet()},btadd(){const b=BT.find(x=>x.k===bt.k);if(!b||!bt.pick)return toast("Pick a du'a first");if(b.nosched){if(!S.fav.includes(bt.pick))S.fav.push(bt.pick);save();closeSheet();render();return toast("Saved to your favorites")}
 let date=TODAY,slot="fajr";const k=b.k;if(k==="last3"){slot="fajr"}else if(k==="adhan"||k==="start"){slot=bt.when||"fajr"}else if(k==="fri"){date=nextDow(5);slot="asr"}else if(k==="wed"){date=nextDow(3);slot="dhuhr"}else if(k==="night"){slot="isha"}else if(k==="qadr"){date=addD(RAMADAN_START,(+bt.when)-2);slot="isha"}
 if(!S.plan.some(p=>p.date===date&&p.slot===slot&&p.ref===bt.pick))S.plan.push({id:uid(),date,slot,ref:bt.pick,done:false,auto:false,rem:S.notif?.rem!==false});save();closeSheet();render();toast("Added to your plan · "+(date===TODAY?"today":fmtD(date)))},
obrem(){obRem=!obRem;$("#nfp").innerHTML=notifHTML(obRem,obProg)},obprog(){obProg=!obProg;$("#nfp").innerHTML=notifHTML(obRem,obProg)},nrem(){S.notif=S.notif||{};S.notif.rem=!(S.notif.rem!==false);S.plan.forEach(p=>{if(p.date>=TODAY&&!p.done&&findA(p.ref))p.rem=S.notif.rem});save();A.settings();render()},nprog(){S.notif=S.notif||{};S.notif.prog=!(S.notif.prog!==false);save();A.settings();render()},obnext(){if(obStep===1)obName=($("#nm").value||"").trim();obStep=Math.min(5,obStep+1);render()},obcity(d){S.city=d.v;save();$("#pp").innerHTML=ppHTML();$("#cres").innerHTML=cityRows($("#cq").value,S.city,"obcity")},obrt(d){obRt=d.v;$("#rtl").innerHTML=rtHTML()},obchk(){obChk=!obChk;$("#rtl").innerHTML=rtHTML()},obchks(d){obChkSlot=d.v;$("#rtl").innerHTML=rtHTML()},obback(){obStep=Math.max(0,obStep-1);if(obStep===1)obName=obName;render()},obav(d){if(d.k==="s")obSk=+d.v;else obAv=+d.v;$$(".sw").forEach(b=>b.classList.toggle("on",+b.dataset.v===(b.dataset.k==="s"?obSk:obAv)));$("#avbig").innerHTML=hijabiSvg(obAv,obSk)},avatar(d){if(d.k==="s")S.skin=+d.v;else S.avatar=+d.v;save();render();A.settings()},
 start(){S.name=obName||"Sister";S.avatar=obAv;S.skin=obSk;S.onboarded=true;S.notif={rem:obRem,prog:obProg};applyRoutine();save();go("home")},
 city(){openSheet(`<div class="row sp"><h2>Where are you?</h2><button class="circ" data-act="closeSheet" aria-label="Close">✕</button></div><p class="mute" style="margin:4px 0 12px">Used for salah times (Hanafi Asr). Your location is not tracked.</p>${cityPicker("setcity","sheet")}`)},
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
 htap(){tasInc()},hreset(){tasCur().n=0;S.tas.n=0;save();tasUpd()},
 ttap(){tasInc()},
 treset(){tasCur().n=0;S.tas.n=0;save();tasUpd()},ttarget(d){tasCur().target=+d.t;save();tasUpd()},tsw(d){S.tas.act=d.i==="room"?"room":+d.i;tasEnsure();save();render()},tdel(d){S.tas.sessions=S.tas.sessions.filter(x=>x.id!==+d.i);save();tasEnsure();tasUpd()},tadd(){addSel={ph:"sub",t:33};openSheet(addHTML())},tpick(d){addSel.ph=d.p;openSheet(addHTML())},tpt(d){addSel.t=+d.t;openSheet(addHTML())},tcreate(){const id=Date.now();S.tas.sessions.push({id,ph:addSel.ph,target:addSel.t,n:0});S.tas.act=id;tasEnsure();save();closeSheet();toast("Session added");render()},tpreset(){const b=Date.now();[["sub",33],["hamd",33],["akbar",34]].forEach((q,i)=>S.tas.sessions.push({id:b+i,ph:q[0],target:q[1],n:0}));S.tas.act=b;tasEnsure();save();closeSheet();toast("3 sessions added");render()},rmph(d){rsel.ph=d.p;roomSheet()},rmgoal(d){rsel.g=+d.g;roomSheet()},tmake(){startRoom({code:ensureCode(),ph:rsel.ph,goal:rsel.g,sims:2})},
 tmr(){timerSheet()},tstart(d){let m=+d.m;if(!m)m=Math.round(+($("#tmin")?.value||0));if(!(m>=1&&m<=120))return toast("Pick 1 to 120 minutes");startTimer(m)},
 tend(){finishTimer(false)},tinv(){roomSheet()},
 tcopy(){try{navigator.clipboard.writeText(S.room?S.room.code:S.tcode).then(()=>toast("Code copied"),()=>toast("Couldn't copy"))}catch(e){toast("Couldn't copy")}},
 tjoin(){const v=($("#tj")?.value||"").trim().toUpperCase();if(!/^TS-\d{3}$/.test(v))return toast("Enter a code like TS-123");const h=hsh(v);startRoom({code:v,ph:RPH[h%6],goal:[33,100,500][(h>>3)%3],sims:3})},
 tleave(){S.room=null;S.tjoin=null;S.tfriend=null;S.tas.sessions=S.tas.sessions.filter(x=>!x.room);tasEnsure();save();closeSheet();render()},bell(){openReminders()},tdone(){tim.board=null;render()},tnew(){tim.board=null;render();timerSheet()},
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
 theme(d){S.theme=d.v;save();applyTheme();A.settings()},settings(){openSheet(`<h2>Avatar</h2><div style="margin:10px 0 18px;text-align:center"><div id="avbig" style="width:96px;height:96px;border-radius:50%;overflow:hidden;margin:0 auto 12px">${hijabiSvg(S.avatar||0,S.skin==null?1:S.skin)}</div>${avPicker(S.avatar||0,S.skin==null?1:S.skin)}</div><h2>Appearance</h2><div class="seg" style="margin:10px 0 18px">${[["light","Light"],["dark","Dark"],["auto","Auto"]].map(([v,l])=>`<button class="${(S.theme||"dark")===v?"on":""}" data-act="theme" data-v="${v}">${l}</button>`).join("")}</div><h2>Notifications</h2><div style="margin:10px 0 18px;display:grid;gap:8px">${notifHTML(S.notif?.rem!==false,S.notif?.prog!==false).replace(/obrem/,"nrem").replace(/obprog/,"nprog")}</div><h2>Your data</h2><p class="mute" style="margin:6px 0 12px">Everything is stored only on this device in this prototype.</p><button class="btn alt full" data-act="clearsample">Clear sample data</button><button class="btn alt full" style="margin-top:8px" data-act="wipe">Delete everything and start over</button>`)},
 clearsample(){S.periods=[];S.logs={};S.fasts={missed:0,made:0,label:"Ramadan 1447"};S.sample=false;save();closeSheet();render()},
 wipe(){try{localStorage.removeItem(KEY)}catch(e){}location.reload()},
 planday(d){planDate=d.d;go("planner")},
 prem(d){const p=S.plan.find(x=>x.id===d.id);if(!p)return;p.rem=!p.rem;save();render();toast(p.rem?"Reminder on · "+fmtH(remHour(p)):"Reminder off")},remoff(d){const p=S.plan.find(x=>x.id===d.id);if(p){p.rem=false;save();openReminders();render()}},afopen(){closeSheet();setTimeout(openAutofill,380)},aftog(){afRem=!afRem;openAutofill()},afgo(){const L=afItems(afDate);L.forEach(i=>S.plan.push({id:uid(),date:afDate,slot:i.k,ref:i.id,done:false,auto:false,rem:afRem}));save();closeSheet();toast(L.length+" items added"+(afRem?" with reminders":""));if(tab!=="planner")go("planner");else render()},pmode(d){S.planMode=d.v;save();render()},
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
 closeLes(){$("#les")?.remove();render()},sharel(d){const l=LESSONS[d.k];try{navigator.clipboard.writeText("ThikrCycle · "+l.t+": "+l.intro).then(()=>toast("Copied"),()=>toast("Couldn't copy"))}catch(e){toast("Couldn't copy")}},closeSis(){$("#sis")?.remove()},sistab(d){sisTab=d.v;openSis()},
 sample(){toast("Sample activity")},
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
document.addEventListener("input",e=>{if(e.target&&e.target.id==="cq"){const r=$("#cres");if(r)r.innerHTML=cityRows(e.target.value,S.city,e.target.dataset.mode==="ob"?"obcity":"setcity")}if(e.target&&e.target.id==="msq"){modQ=e.target.value;const t=$("#mtiles");if(t)t.innerHTML=modTiles()}});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="asq"){adhQ=e.target.value;const l=$("#adlist");if(l)l.innerHTML=adLists()}});
document.addEventListener("change",e=>{const t=e.target;if(t.tagName==="INPUT"&&t.dataset.act==="share")A.share(t.dataset,t)});
document.addEventListener("scroll",e=>{const c=e.target;if(c&&c.id==="bcar"){const i=Math.round(c.scrollLeft/c.clientWidth);$$("#bdots i").forEach((x,j)=>x.classList.toggle("on",j===i))}},true);
document.addEventListener("change",e=>{if(e.target&&e.target.id==="mtime")modSlot=e.target.value});
document.addEventListener("input",e=>{if(e.target.id==="lq"){learnQ=e.target.value;const p=e.target.selectionStart;render();const i=$("#lq");i.focus();i.setSelectionRange(p,p)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeSheet();$("#les")?.remove();$("#adk")?.remove()}});
try{const h=location.hash.slice(1);if(["home","cycle","adhkar","tasbih","planner"].includes(h))tab=h}catch(e){}
function fit(){const mob=matchMedia("(pointer:coarse)").matches&&innerWidth<=500;document.documentElement.classList.toggle("mob",mob);$("#device").style.transform=mob?"":`scale(${Math.min((innerWidth-24)/422,(innerHeight-24)/894,1.25)})`}
addEventListener("resize",fit);fit();
render();