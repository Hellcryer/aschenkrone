
(()=>{
'use strict';
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const R1=()=>Math.random();
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const fmt=n=>n>=1e6?(n/1e6).toFixed(1)+' Mio.':n>=1e4?Math.round(n/1e3)+'k':Math.round(n).toLocaleString('de-DE');

/* ================= ICONS ================= */
const IC={
slash:'M5 19L19 5M15 5h4v4M7 15l2 2',whirl:'M12 4a8 8 0 1 1-8 8M12 8a4 4 0 1 1-4 4',cleave:'M4 12h12l4-4M16 12l4 4M4 12l3-3M4 12l3 3',
dash:'M3 12h9M8 7l5 5-5 5M14 6l6 6-6 6',shout:'M4 9v6h4l6 5V4L8 9H4M18 8a5 5 0 0 1 0 8',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
meteor:'M15 14m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 3l8 6M8 3l5 5M3 8l6 3',orb:'M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 2v4M12 18v4M2 12h4M18 12h4',
lance:'M3 21L21 3M21 3h-6M21 3v6M8 16l-3-3M11 13l-3-3',nova:'M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M5 19l4-4',
arrow:'M4 20L19 5M19 5h-6M19 5v6M4 20l1-4 3 3z',fan:'M12 21L5 5M12 21V3M12 21l7-16',trap:'M3 17h18M6 17l2-8h8l2 8M9 13h6',
skull:'M6 10a6 6 0 1 1 12 0v4h-2v3H8v-3H6zM9.5 11h.1M14.5 11h.1',ring:'M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
rain:'M7 3l-2 6M12 3l-2 6M17 3l-2 6M9 13l-2 6M14 13l-2 6M19 13l-2 6',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
blink:'M4 18c4-8 12-8 16 0M8 7h.1M12 5h.1M16 7h.1',crown:'M4 18h16M4 18L3 7l5 4 4-6 4 6 5-4-1 11',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',
bone:'M8 8l8 8M5 9a2 2 0 1 1 2-3 2 2 0 1 1 3 2M19 15a2 2 0 1 1-2 3 2 2 0 1 1-3-2',spiral:'M12 12m-1 0a1 1 0 1 0 2 0a3 3 0 1 0-6 0a5 5 0 1 0 10 0a7 7 0 1 0-14 0',
potion:'M9 3h6M10 3v5L5 17a3 3 0 0 0 3 4h8a3 3 0 0 0 3-4l-5-9V3M7 14h10',roll:'M4 16a8 8 0 0 1 15-6M19 4v6h-6M20 20H8',
helm:'M5 14a7 7 0 0 1 14 0v5H5zM9 14v5M15 14v5',chest:'M7 4l5 2 5-2 3 4-3 2v10H7V10L4 8z',gloves:'M8 21v-8L6 9V5h2v5h1V3h2v7h1V4h2v6h1V6h2v8l-2 7z',
pants:'M7 3h10l1 18h-4l-2-10-2 10H6z',boots:'M8 3h5v11l6 3v4H6v-4z',amulet:'M6 3c0 6 6 9 6 9s6-3 6-9M12 16m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[k]||IC.orb}"/></svg>`;

/* ================= DATA ================= */
const CLS={
knight:{n:'Blutritter',prim:'Stärke',res:'Zorn',rc:'#d33a2c',fill:'radial-gradient(circle at 40% 30%,#ff7a5a,#a3260e 55%,#3a0805)',regen:0,
 d:'Gepanzerter Nahkämpfer. Baut mit Schlägen Zorn auf und entlädt ihn in wuchtigen Hieben.',
 skills:[
 {id:'k1',n:'Klingenhieb',k:'basic',t:'melee',m:1,rng:2.9,arc:2.2,gen:13,ct:.42,col:0xffc890,ic:'slash',tag:'single',d:'Schneller Hieb nach vorn. Erzeugt Zorn.'},
 {id:'k2',n:'Wirbelklinge',k:'core',t:'pulse',m:.5,r:3.4,dur:1.8,tick:.25,cost:35,ct:.25,col:0xff6a3a,ic:'whirl',tag:'aoe',d:'Wirbelt und trifft alles im Umkreis mehrfach.'},
 {id:'k3',n:'Blutspalter',k:'core',t:'melee',m:2.8,rng:3.4,arc:1.3,cost:28,ct:.6,col:0xff2a2a,ic:'cleave',tag:'single',d:'Wuchtiger Spaltschlag gegen das Ziel vor dir.'},
 {id:'k4',n:'Sturmangriff',k:'skill',t:'dash',m:1.5,rng:11,r:2.3,cd:8,ct:.1,col:0xffb060,ic:'dash',tag:'aoe',d:'Stürmt vor und trifft alles auf dem Weg.'},
 {id:'k5',n:'Kriegsschrei',k:'skill',t:'buff',buff:'dmg',val:.3,dur:7,cd:16,gen:40,ct:.3,col:0xff8a30,ic:'shout',tag:'any',d:'Mehr Schaden für kurze Zeit. Gibt sofort 40 Zorn.'},
 {id:'k6',n:'Eisenhaut',k:'def',t:'buff',buff:'barrier',val:.35,dur:6,cd:18,ct:.2,col:0xc0d0e8,ic:'shield',tag:'any',d:'Barriere, die Schaden abfängt.'},
 {id:'k7',n:'Höllensturz',k:'ult',t:'leap',m:6,r:5.5,rng:13,cd:40,ct:.15,col:0xff3d00,ic:'meteor',tag:'aoe',d:'Springt zum Ziel und erschüttert den Boden.'},
 {id:'k8',n:'Hinrichtung',k:'spec',spec:'henker',t:'melee',m:7,rng:3.2,arc:1.1,cd:8,ct:.55,col:0xff1744,ic:'crown',tag:'single',exec:1,d:'Vernichtender Schlag. Doppelter Schaden gegen Ziele unter 40 % Leben.'},
 {id:'k9',n:'Blutwirbel',k:'spec',spec:'schlaechter',t:'nova',m:2.4,r:6.5,cd:8,ct:.35,dot:.5,col:0xd50000,ic:'nova',tag:'aoe',d:'Blutwelle um dich. Gegner im Feld bluten weiter.'}],
 specs:[{id:'henker',n:'Henker',tag:'single',d:'Spezialist für Zweikämpfe und Bosse.',p:{single:.3,crit:.1,elite:.25},pd:'+30 % Einzelzielschaden, +10 % Krit-Chance, +25 % Schaden gegen Elite und Bosse. Schaltet Hinrichtung frei.'},
  {id:'schlaechter',n:'Schlächter',tag:'aoe',d:'Mäht ganze Horden auf einmal nieder.',p:{aoe:.3,radius:.25,killres:6},pd:'+30 % Flächenschaden, +25 % Radius, jeder Kill gibt 6 Zorn. Schaltet Blutwirbel frei.'}],
 leg:{n:'Blutdurst',p:{ls:.03,dmg:.15},d:'3 % Lebensraub und +15 % Schaden.'}},
mage:{n:'Aschenmagierin',prim:'Intelligenz',res:'Mana',rc:'#3f7fe0',fill:'radial-gradient(circle at 40% 30%,#7ab0ff,#1d4aa8 55%,#06123a)',regen:10,
 d:'Beherrscht Feuer und Eis aus der Distanz. Hohe Wucht, wenig Rüstung.',
 skills:[
 {id:'m1',n:'Funkenschlag',k:'basic',t:'proj',m:.95,spd:24,rng:16,gen:5,ct:.38,col:0xffa040,ic:'bolt',tag:'single',d:'Ein schneller Funke. Erzeugt Mana.'},
 {id:'m2',n:'Feuerball',k:'core',t:'proj',m:1.7,spd:16,rng:16,r:3,cost:22,ct:.5,col:0xff5a1a,ic:'orb',tag:'aoe',d:'Explodiert beim Aufprall und trifft alles im Umkreis.'},
 {id:'m3',n:'Glutlanze',k:'core',t:'proj',m:2.6,spd:32,rng:18,cost:20,ct:.45,col:0xffd060,ic:'lance',tag:'single',d:'Durchdringende Lanze mit hohem Einzelschaden.'},
 {id:'m4',n:'Frostnova',k:'skill',t:'nova',m:.9,r:5.5,cd:10,ct:.25,slow:1,col:0x80d8ff,ic:'nova',tag:'aoe',d:'Eiswelle, die Gegner trifft und verlangsamt.'},
 {id:'m5',n:'Meteor',k:'skill',t:'ground',m:3.2,r:4,delay:.8,cost:40,ct:.35,col:0xff4000,ic:'meteor',tag:'aoe',d:'Ruft einen Meteor an die Zielstelle.'},
 {id:'m6',n:'Teleport',k:'def',t:'blink',m:.6,r:3,rng:10,cd:7,ct:.1,col:0xb388ff,ic:'blink',tag:'any',d:'Springt zur Zielstelle und stößt Gegner dort an.'},
 {id:'m7',n:'Inferno',k:'ult',t:'ground',m:.9,r:6,dur:6,tick:.4,cd:45,ct:.4,col:0xff3d00,ic:'spiral',tag:'aoe',d:'Ein Feuersturm verbrennt das Zielgebiet.'},
 {id:'m8',n:'Sonnenstrahl',k:'spec',spec:'funken',t:'proj',m:6,spd:46,rng:20,pierce:1,cd:6,ct:.4,col:0xfff3a0,ic:'lance',tag:'single',d:'Gleißender Strahl, der alles in Linie durchschlägt.'},
 {id:'m9',n:'Feuerring',k:'spec',spec:'flammen',t:'nova',m:2.3,r:7,cd:8,ct:.35,dot:.45,col:0xff6d00,ic:'ring',tag:'aoe',d:'Flammenring um dich. Der Boden brennt nach.'}],
 specs:[{id:'funken',n:'Funkenfokus',tag:'single',d:'Präzise Glut gegen starke Ziele.',p:{single:.3,critd:.4,elite:.2},pd:'+30 % Einzelzielschaden, +40 % Krit-Schaden, +20 % gegen Elite und Bosse. Schaltet Sonnenstrahl frei.'},
  {id:'flammen',n:'Flammenmeer',tag:'aoe',d:'Verwandelt jeden Raum in ein Flammenmeer.',p:{aoe:.3,radius:.25,dot:.3},pd:'+30 % Flächenschaden, +25 % Radius, +30 % Brandschaden. Schaltet Feuerring frei.'}],
 leg:{n:'Glutherz',p:{dmg:.15,cdr:.1},d:'+15 % Schaden und 10 % kürzere Abklingzeiten.'}},
hunter:{n:'Schattenjäger',prim:'Geschick',res:'Energie',rc:'#4caf50',fill:'radial-gradient(circle at 40% 30%,#9cf07a,#2e7d22 55%,#082a05)',regen:13,
 d:'Schneller Fernkämpfer mit Bogen, Fallen und Schatten. Lebt von Tempo.',
 skills:[
 {id:'h1',n:'Schnellschuss',k:'basic',t:'proj',m:.85,spd:30,rng:18,gen:7,ct:.3,col:0xd8f0a0,ic:'arrow',tag:'single',d:'Schneller Pfeil. Erzeugt Energie.'},
 {id:'h2',n:'Durchbohrer',k:'core',t:'proj',m:2,spd:36,rng:20,pierce:1,cost:24,ct:.45,col:0xa0ff80,ic:'lance',tag:'single',d:'Pfeil, der durch alle Gegner fliegt.'},
 {id:'h3',n:'Pfeilfächer',k:'core',t:'proj',m:.95,spd:28,rng:14,cnt:5,spread:.9,cost:28,ct:.45,col:0xc0ff90,ic:'fan',tag:'aoe',d:'Fünf Pfeile in breitem Fächer.'},
 {id:'h4',n:'Schattenschritt',k:'skill',t:'dash',m:.9,rng:9,r:2,cd:6,ct:.1,col:0x6a5acd,ic:'dash',tag:'aoe',d:'Gleitet durch die Schatten und schneidet Gegner auf dem Weg.'},
 {id:'h5',n:'Giftfalle',k:'skill',t:'ground',m:.5,r:3.6,dur:5,tick:.5,cd:9,ct:.3,col:0x76ff03,ic:'trap',tag:'aoe',d:'Giftwolke an der Zielstelle.'},
 {id:'h6',n:'Nebelschleier',k:'def',t:'buff',buff:'dr',val:.4,dur:4,cd:15,ct:.1,col:0x9fa8da,ic:'eye',tag:'any',d:'40 % weniger Schaden und schnelleres Laufen.'},
 {id:'h7',n:'Klingensturm',k:'ult',t:'pulse',m:.6,r:4.6,dur:4,tick:.22,cd:40,ct:.2,col:0xb0bec5,ic:'whirl',tag:'aoe',d:'Ein Ring aus Klingen kreist um dich.'},
 {id:'h8',n:'Todesmarke',k:'spec',spec:'scharf',t:'proj',m:6,spd:44,rng:22,cd:7,ct:.5,fcrit:1,col:0xff5252,ic:'crown',tag:'single',d:'Ein sicherer kritischer Treffer.'},
 {id:'h9',n:'Pfeilregen',k:'spec',spec:'regen',t:'ground',m:.85,r:6,dur:3,tick:.3,cd:9,ct:.35,col:0xe0ff90,ic:'rain',tag:'aoe',d:'Pfeile hageln auf ein großes Gebiet.'}],
 specs:[{id:'scharf',n:'Scharfschütze',tag:'single',d:'Ein Schuss, ein toter Gegner.',p:{single:.3,crit:.12,critd:.3},pd:'+30 % Einzelzielschaden, +12 % Krit-Chance, +30 % Krit-Schaden. Schaltet Todesmarke frei.'},
  {id:'regen',n:'Klingenregen',tag:'aoe',d:'Deckt das Schlachtfeld mit Stahl ein.',p:{aoe:.3,radius:.2,aspd:.1},pd:'+30 % Flächenschaden, +20 % Radius, +10 % Angriffstempo. Schaltet Pfeilregen frei.'}],
 leg:{n:'Jagdinstinkt',p:{crit:.08,critd:.25},d:'+8 % Krit-Chance und +25 % Krit-Schaden.'}},
caller:{n:'Seelenrufer',prim:'Willenskraft',res:'Essenz',rc:'#2ee6a0',fill:'radial-gradient(circle at 40% 30%,#7affd0,#0f8a5f 55%,#032a1b)',regen:4,
 d:'Ruft Tote zu Dienern und webt Flüche. Kämpft selten allein.',
 skills:[
 {id:'c1',n:'Seelenriss',k:'basic',t:'proj',m:.9,spd:22,rng:16,gen:11,ct:.4,col:0x5effc0,ic:'spiral',tag:'single',d:'Reißt an der Seele des Ziels. Erzeugt Essenz.'},
 {id:'c2',n:'Knochenspeer',k:'core',t:'proj',m:2.1,spd:30,rng:18,pierce:1,cost:25,ct:.45,col:0xf0ead6,ic:'bone',tag:'single',d:'Speer aus Knochen, der durchschlägt.'},
 {id:'c3',n:'Leichenexplosion',k:'core',t:'ground',m:2.2,r:4,delay:.15,cost:30,ct:.4,col:0xb2ff59,ic:'nova',tag:'aoe',d:'Lässt die Zielstelle detonieren.'},
 {id:'c4',n:'Skelette erwecken',k:'skill',t:'summon',cnt:2,max:4,mm:.55,cd:5,ct:.3,col:0x5effc0,ic:'skull',tag:'any',d:'Erweckt zwei Skelettkrieger. Bis zu vier gleichzeitig.'},
 {id:'c5',n:'Seuchenfluch',k:'skill',t:'ground',m:.38,r:5,dur:6,tick:.5,cd:10,ct:.3,col:0x76ff03,ic:'eye',tag:'aoe',d:'Fluchfeld, das Gegner langsam zersetzt.'},
 {id:'c6',n:'Knochenpanzer',k:'def',t:'buff',buff:'barrier',val:.4,dur:6,cd:18,ct:.2,col:0xf0ead6,ic:'shield',tag:'any',d:'Barriere aus Knochen.'},
 {id:'c7',n:'Armee der Toten',k:'ult',t:'summon',cnt:6,temp:14,mm:.6,cd:55,ct:.4,col:0x5effc0,ic:'crown',tag:'any',d:'Sechs Krieger für 14 Sekunden.'},
 {id:'c8',n:'Knochengolem',k:'spec',spec:'binder',t:'summon',golem:1,cnt:1,max:1,mm:1.7,cd:20,ct:.5,col:0xf0ead6,ic:'bone',tag:'single',d:'Ein Golem, der starke Einzelziele zermalmt.'},
 {id:'c9',n:'Seelensturm',k:'spec',spec:'weber',t:'nova',m:2.3,r:7,cd:8,ct:.35,dot:.4,col:0x00e5ff,ic:'nova',tag:'aoe',d:'Entfesselt gefangene Seelen um dich.'}],
 specs:[{id:'binder',n:'Seelenbinder',tag:'single',d:'Starke Diener halten das Ziel fest.',p:{minion:.5,single:.2,elite:.15},pd:'+50 % Dienerschaden, +20 % Einzelzielschaden, +15 % gegen Elite. Schaltet Knochengolem frei.'},
  {id:'weber',n:'Fluchweber',tag:'aoe',d:'Flüche fressen ganze Rudel auf.',p:{aoe:.3,dot:.3,radius:.15},pd:'+30 % Flächenschaden, +30 % Schaden über Zeit, +15 % Radius. Schaltet Seelensturm frei.'}],
 leg:{n:'Totenbund',p:{minion:.3,dot:.25,dmg:.1},d:'+30 % Dienerschaden, +25 % Schaden über Zeit, +10 % Schaden.'}}
};
const KIND={basic:'Basis',core:'Kern',skill:'Taktik',def:'Verteidigung',ult:'Ultimativ',spec:'Spezialisierung'};
const KREQ={basic:1,core:1,skill:3,def:5,ult:15,spec:10};
const BARKEYS=['LM','1','2','3','4','5'];

const MON=[
 {n:'Skelett',hp:1,dm:1,sp:3.3,rg:1.7,cd:1.5,sz:1,xp:1},
 {n:'Ghul',hp:.7,dm:.8,sp:5.2,rg:1.5,cd:1.0,sz:.95,xp:1},
 {n:'Kultist',hp:.8,dm:1.1,sp:3,rg:10,cd:2.4,sz:1,xp:1.2,ranged:1},
 {n:'Knochenbrecher',hp:3.2,dm:2,sp:2.4,rg:2.4,cd:2.4,sz:1.2,xp:2.5},
 {n:'Varkoth, der Aschenfürst',hp:32,dm:2.2,sp:3.3,rg:3.4,cd:1.8,sz:1.9,xp:25,boss:1}];
const TIERS=[{n:'Abenteurer',off:0,hp:1,dm:1,xp:1,lt:0,req:0},{n:'Veteran',off:2,hp:1.35,dm:1.25,xp:1.6,lt:1,req:10},
 {n:'Albtraum',fix:45,hp:1.6,dm:1.4,xp:2.5,lt:2,req:40},{n:'Qual',fix:55,hp:2.2,dm:1.7,xp:4,lt:3,req:40,preq:20}];
const mhp=L=>34*Math.pow(1.14,L-1), mdm=L=>5*Math.pow(1.105,L-1), mxp=L=>14*Math.pow(1.12,L-1);
const xpNeed=l=>Math.round(110*Math.pow(1.17,l-1)), pxpNeed=p=>50000+p*1500;
const MAXL=40;
const RATE={xp:15,drop:2.5,gold:2};

/* items */
const SLOTN={weapon:'Waffe',helm:'Helm',chest:'Brustpanzer',gloves:'Handschuhe',pants:'Beinschutz',boots:'Stiefel',amulet:'Amulett',ring:'Ring'};
const SLOTIC={weapon:'slash',helm:'helm',chest:'chest',gloves:'gloves',pants:'pants',boots:'boots',amulet:'amulet',ring:'ring'};
const EQS=['weapon','helm','chest','gloves','pants','boots','amulet','ring1','ring2'];
const BASEN={weapon:{knight:['Langschwert','Kriegsklinge','Henkersschwert'],mage:['Glutstab','Aschenzepter','Runenstab'],hunter:['Langbogen','Schattenbogen','Kompositbogen'],caller:['Knochensense','Seelensichel','Grabsense']},
 helm:['Kapuze','Helm','Krone','Maske'],chest:['Harnisch','Robe','Kettenhemd','Brustplatte'],gloves:['Handschuhe','Stulpen','Griffe'],pants:['Beinlinge','Beinschienen','Hose'],
 boots:['Stiefel','Treter','Schuhe'],amulet:['Amulett','Talisman','Anhänger'],ring:['Ring','Siegel','Reif']};
const PRE=['Verkohlte','Blutige','Rußige','Verfluchte','Gehärtete','Düstere','Glühende','Uralte','Hohle','Grimmige'];
const RAR=[{n:'Gewöhnlich',c:'#cfc8bd',af:0,mul:1},{n:'Magisch',c:'#8ea6ff',af:2,mul:1.06},{n:'Selten',c:'#f2d64b',af:3,mul:1.13},{n:'Legendär',c:'#ff9a3a',af:4,mul:1.22},{n:'Set',c:'#3cff70',af:4,mul:1.3}];
const AFX={prim:{n:'{P}',v:il=>2+il*.7},vit:{n:'Vitalität',v:il=>2+il*.6},life:{n:'Leben',v:il=>8+il*5},armor:{n:'Rüstung',v:il=>4+il*3},
 crit:{n:'% Krit-Chance',v:il=>2+il*.05,p:1},critd:{n:'% Krit-Schaden',v:il=>8+il*.45,p:1},aspd:{n:'% Angriffstempo',v:il=>2.5+il*.08,p:1},dmg:{n:'% Schaden',v:il=>4+il*.25,p:1},
 single:{n:'% Einzelzielschaden',v:il=>6+il*.35,p:1},aoe:{n:'% Flächenschaden',v:il=>6+il*.35,p:1},elite:{n:'% Schaden gegen Elite',v:il=>6+il*.35,p:1},
 lifehit:{n:'Leben pro Treffer',v:il=>1+il*.6},cdr:{n:'% Abklingzeit-Reduktion',v:il=>2.5+il*.08,p:1},resgen:{n:'% Ressourcen-Erzeugung',v:il=>4+il*.2,p:1},
 move:{n:'% Lauftempo',v:il=>3+il*.06,p:1},minion:{n:'% Dienerschaden',v:il=>7+il*.4,p:1},dot:{n:'% Schaden über Zeit',v:il=>7+il*.4,p:1}};
const AFXK=Object.keys(AFX);
const ASP=[{id:'nova',n:'der Glutexplosion',d:'Treffer haben 12 % Chance auf eine Feuerexplosion (80 % Waffenschaden, Fläche).'},
 {id:'chain',n:'des Kettenblitzes',d:'Treffer haben 15 % Chance auf einen Kettenblitz, der 3 weitere Gegner trifft.'},
 {id:'barrier',n:'des letzten Walls',d:'Fällt dein Leben unter 35 %, erhältst du eine Barriere von 30 %. Alle 20 Sekunden.'},
 {id:'cdr',n:'der Eile',d:'Abklingzeiten sind 20 % kürzer.'},{id:'ls',n:'des Blutpakts',d:'4 % Lebensraub.'},
 {id:'exec',n:'des Henkers',d:'+40 % Schaden gegen Gegner unter 35 % Leben.'},{id:'wide',n:'der Weite',d:'Flächenfertigkeiten haben 20 % mehr Radius.'},
 {id:'swift',n:'des Windes',d:'Nach dem Ausweichen +30 % Angriffstempo für 4 Sekunden.'}];
const ASPM=Object.fromEntries(ASP.map(a=>[a.id,a]));

/* ================= STATE ================= */
let H=null, STATS={}, ZONE={type:'town',key:'',mlvl:1,tier:0,depth:0,seed:0,bossDead:0}, MAP=null;
let mons=[], minions=[], projs=[], grounds=[], loot=[], rings=[], timers=[], teles=[];
const P={x:0,z:0,r:0,hp:100,res:0,cds:{},buffs:[],cast:0,castMax:1,atk:0,dodgeT:0,dodgeCd:0,dvx:0,dvz:0,dead:false,pot:4,barrier:0,barrierT:0,dash:null,model:null,moving:0,aspBar:0,swiftT:0,regenAcc:0};
const keys={}, mouse={x:innerWidth/2,y:innerHeight/2,l:false,r:false,wx:0,wz:0};
let playing=false, monId=1, tAcc=0;
const T=2;

/* ================= THREE ================= */
const view=$('view');
const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.setSize(innerWidth,innerHeight);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.2;
view.appendChild(R.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x050407);scene.fog=new THREE.FogExp2(0x070509,.026);
const cam=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,.5,220);
const CAMOFF=new THREE.Vector3(0,22,15.5);
const hemi=new THREE.HemisphereLight(0x6a78a8,0x2a1410,.5);scene.add(hemi);
const moon=new THREE.DirectionalLight(0x9aa8d8,.55);moon.castShadow=true;moon.shadow.mapSize.set(4096,4096);
{const c=moon.shadow.camera;c.left=-22;c.right=22;c.top=22;c.bottom=-22;c.near=1;c.far=90;moon.shadow.bias=-.0006}
scene.add(moon,moon.target);
const heroLight=new THREE.PointLight(0xffb070,2,20,2);scene.add(heroLight);
const tLights=[];for(let i=0;i<8;i++){const l=new THREE.PointLight(0xff8a40,0,13,2);scene.add(l);tLights.push(l)}
const GRADE={uniforms:{tDiffuse:{value:null},exposure:{value:1.3},vig:{value:1.1},tm:{value:0},pu:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D tDiffuse;uniform float exposure,vig,tm,pu;varying vec2 vUv;vec3 aces(vec3 x){x*=exposure*.6*(1.+pu*.35);return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}void main(){vec2 dc=(vUv-.5);float ca=dot(dc,dc)*(.006+pu*.05);vec3 src=vec3(texture2D(tDiffuse,vUv+dc*ca*4.).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-dc*ca*4.).b);vec3 c=aces(src);c+=(hs(vUv*913.)-.5)*.025;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.12);c=pow(c,vec3(1./2.2));c*=vec3(1.04,.99,.93);c=mix(c,c*c*(3.-2.*c),.25);vec2 d=vUv-.5;c*=1.-dot(d,d)*vig;gl_FragColor=vec4(c,1.);}'};
let composer=null,bloomPass=null,gradePass=null;
function initPost(){if(!THREE.EffectComposer||!THREE.UnrealBloomPass||!THREE.RenderPass||!THREE.ShaderPass)return;try{const w=innerWidth,h=innerHeight,pr=R.getPixelRatio();const o={type:THREE.HalfFloatType,format:THREE.RGBAFormat};
 const rt=R.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget?new THREE.WebGLMultisampleRenderTarget(w*pr,h*pr,o):new THREE.WebGLRenderTarget(w*pr,h*pr,o);
 composer=new THREE.EffectComposer(R,rt);composer.setPixelRatio(pr);composer.setSize(w,h);composer.addPass(new THREE.RenderPass(scene,cam));
 bloomPass=new THREE.UnrealBloomPass(new THREE.Vector2(w,h),.42,.45,.9);composer.addPass(bloomPass);gradePass=new THREE.ShaderPass(GRADE);composer.addPass(gradePass);R.toneMapping=THREE.NoToneMapping}catch(e){composer=null;R.toneMapping=THREE.ACESFilmicToneMapping}}
initPost();
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();if(composer)composer.setSize(innerWidth,innerHeight)});

function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const decalTex=ctex(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(.7,'rgba(255,255,255,.3)');gr.addColorStop(.9,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)});
const glowTex=ctex(64,64,g=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)});

const MC={};
function mat(c,o={}){const k=c+'|'+(o.e||0)+'|'+(o.m||0)+'|'+(o.ro||0);if(MC[k])return MC[k];
 return MC[k]=new THREE.MeshStandardMaterial({color:c,roughness:o.ro??.78,metalness:o.m||0,emissive:o.e||0,emissiveIntensity:o.ei??1})}
const GEO={box:new THREE.BoxGeometry(1,1,1),sph:new THREE.SphereGeometry(.5,14,10),cyl:new THREE.CylinderGeometry(.5,.5,1,12),cone:new THREE.ConeGeometry(.5,1,12)};
/* ================= DETAIL TEXTURES ================= */
function cv(S){const c=document.createElement('canvas');c.width=c.height=S;return c}
function toTex(c,srgb,rep){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.encoding=THREE.sRGBEncoding;if(rep)t.repeat.set(rep,rep);return t}
function rrect(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()}
function grain(g,S,n,a,sz=2){for(let i=0;i<n;i++){g.fillStyle=R1()<.5?`rgba(0,0,0,${R1()*a})`:`rgba(255,255,255,${R1()*a*.5})`;g.fillRect(R1()*S,R1()*S,sz,sz)}}
function blotch(g,S,n,col,rmin,rmax){for(let i=0;i<n;i++){const x=R1()*S,y=R1()*S,r=rmin+R1()*(rmax-rmin);for(const ox of [0,-S,S])for(const oy of [0,-S,S]){const gr=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x+ox-r,y+oy-r,r*2,r*2)}}}
function crack(g,S,n,col,w){g.strokeStyle=col;g.lineWidth=w;for(let i=0;i<n;i++){g.beginPath();let x=R1()*S,y=R1()*S;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(R1()-.5)*50;y+=(R1()-.5)*50;g.lineTo(x,y)}g.stroke()}}
const DT={};
DT.metal=(()=>{const c=cv(256),g=c.getContext('2d');g.fillStyle='#c4c4c4';g.fillRect(0,0,256,256);for(let i=0;i<260;i++){g.fillStyle=`rgba(${R1()<.5?0:255},${R1()<.5?0:255},${R1()<.5?0:255},0)`;g.strokeStyle=`rgba(${R1()<.5?40:255},${R1()<.5?40:255},${R1()<.5?40:255},${R1()*.08})`;g.lineWidth=1;const y=R1()*256;g.beginPath();g.moveTo(0,y);g.lineTo(256,y+(R1()-.5)*6);g.stroke()}
 crack(g,256,40,'rgba(30,30,30,.35)',1);blotch(g,256,14,'rgba(60,40,20,.25)',10,40);grain(g,256,3000,.2,1);return toTex(c,true)})();
DT.leather=(()=>{const c=cv(256),g=c.getContext('2d');g.fillStyle='#b8ac9e';g.fillRect(0,0,256,256);blotch(g,256,30,'rgba(40,25,10,.14)',8,40);grain(g,256,5000,.16,1);
 g.setLineDash([5,4]);g.strokeStyle='rgba(30,20,10,.5)';g.lineWidth=1.5;for(const y of [20,236]){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke()}g.setLineDash([]);return toTex(c,true)})();
DT.cloth=(()=>{const c=cv(256),g=c.getContext('2d');g.fillStyle='#c8c8c8';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=3){g.fillStyle=`rgba(0,0,0,${.02+R1()*.04})`;g.fillRect(0,y,256,1)}for(let x=0;x<256;x+=3){g.fillStyle=`rgba(255,255,255,${.03+R1()*.05})`;g.fillRect(x,0,1,256)}
 blotch(g,256,10,'rgba(0,0,0,.12)',10,50);grain(g,256,2500,.12,1);return toTex(c,true)})();
DT.skin=(()=>{const c=cv(128),g=c.getContext('2d');g.fillStyle='#ece6e2';g.fillRect(0,0,128,128);blotch(g,128,20,'rgba(160,60,50,.12)',6,24);grain(g,128,1500,.08,1);return toTex(c,true)})();
DT.bone=(()=>{const c=cv(256),g=c.getContext('2d');g.fillStyle='#ece6d6';g.fillRect(0,0,256,256);blotch(g,256,30,'rgba(90,70,30,.3)',6,30);crack(g,256,30,'rgba(60,45,20,.5)',1);grain(g,256,4000,.25,2);return toTex(c,true)})();
DT.lava=(()=>{const c=cv(256),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);g.shadowColor='#ff5a00';g.shadowBlur=6;crack(g,256,22,'rgba(255,120,20,.95)',2.5);g.shadowBlur=0;return toTex(c,true)})();
DT.wood=(()=>{const c=cv(256),g=c.getContext('2d');g.fillStyle='#b49a7c';g.fillRect(0,0,256,256);for(let x=0;x<256;x+=2){g.fillStyle=`rgba(40,20,5,${R1()*.18})`;g.fillRect(x,0,1+R1()*2,256)}blotch(g,256,8,'rgba(40,20,5,.3)',4,14);return toTex(c,true)})();
const DTK={metal:{t:DT.metal,ro:.36,m:.85,bs:.012},gold:{t:DT.metal,ro:.28,m:1,bs:.008},leather:{t:DT.leather,ro:.72,m:.05,bs:.02},cloth:{t:DT.cloth,ro:.95,m:0,bs:.015},
 skin:{t:DT.skin,ro:.58,m:0,bs:.004},bone:{t:DT.bone,ro:.62,m:0,bs:.02},wood:{t:DT.wood,ro:.8,m:0,bs:.02},plain:{ro:.6,m:0}};
function M(c,k='plain',o={}){const key=[c,k,o.e||0,o.ei??1,o.side?1:0,o.em||''].join('|');if(MC[key])return MC[key];const d=DTK[k]||DTK.plain;
 const m=new THREE.MeshStandardMaterial({color:c,roughness:o.ro??d.ro,metalness:o.m??d.m,emissive:o.e||0,emissiveIntensity:o.ei??1});
 if(d.t){m.map=d.t;m.bumpMap=d.t;m.bumpScale=d.bs}if(o.side)m.side=THREE.DoubleSide;if(o.em){m.emissiveMap=DT[o.em];m.emissive=new THREE.Color(o.e||0xffffff)}return MC[key]=m}
const GC={};const geo=(k,f)=>GC[k]||(GC[k]=f());const V2=(x,y)=>new THREE.Vector2(x,y);
function limbG(rt,rb,len,bul=1.08){return geo(`l${rt}_${rb}_${len}_${bul}`,()=>{const p=[],n=5;
 for(let i=0;i<=n;i++){const a=-Math.PI/2+i/n*Math.PI/2;p.push(V2(Math.cos(a)*rb+1e-4,-len+rb+Math.sin(a)*rb))}
 p.push(V2(Math.max(rt,rb)*bul,-len*.42));for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;p.push(V2(Math.cos(a)*rt+1e-4,-rt+Math.sin(a)*rt))}return new THREE.LatheGeometry(p,14)})}
function torsoG(b,f){return geo('t'+b+f,()=>{const pr=f?[[0,0],[.15,0],[.155,.06],[.115,.2],[.15,.33],[.175,.42],[.165,.5],[.13,.58],[.06,.63],[0,.64]]:[[0,0],[.165,0],[.17,.07],[.15,.2],[.185,.33],[.21,.44],[.205,.52],[.15,.6],[.07,.645],[0,.65]];
 return new THREE.LatheGeometry(pr.map(([r,y])=>V2(r*b+1e-4,y)),18)})}
function chestG(b){return geo('c'+b,()=>new THREE.LatheGeometry([[0,.2],[.17,.2],[.2,.3],[.225,.44],[.22,.53],[.16,.61],[.08,.645],[0,.655]].map(([r,y])=>V2(r*b+1e-4,y)),18))}
function robeG(b,len=.95){return geo('r'+b+len,()=>new THREE.LatheGeometry([[0,-len],[.42*b,-len],[.4*b,-len+.05],[.3*b,-len*.55],[.2*b,-.1],[.17*b,.05],[0,.06]].map(([r,y])=>V2(r+1e-4,y)),20))}
const capG=(r,th)=>geo('cap'+r+th,()=>new THREE.SphereGeometry(r,18,12,0,Math.PI*2,0,th));
const cylG=(a,b,h,s=12)=>geo(`cy${a}_${b}_${h}_${s}`,()=>new THREE.CylinderGeometry(a,b,h,s));
const coneG=(r,h,s=10)=>geo(`co${r}_${h}_${s}`,()=>new THREE.ConeGeometry(r,h,s));
const torG=(r,t,arc=Math.PI*2)=>geo(`to${r}_${t}_${arc}`,()=>new THREE.TorusGeometry(r,t,8,24,arc));
function mk(par,g,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){const me=new THREE.Mesh(g,m);me.position.set(x,y,z);me.scale.set(sx,sy,sz);me.rotation.set(rx,ry,rz);par.add(me);return me}
function addGlow(parent,col,size,x,y,z){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:col,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false,transparent:true}));s.scale.set(size,size,size);s.position.set(x,y,z);parent.add(s);return s}
function part(g,c,sx,sy,sz,x,y,z,o={}){return mk({add(){}},GEO[g],M(c,o.k||'plain',o),x,y,z,sx,sy,sz)}
function hornPair(hd,c,len,spread,y,k='bone',up=1){for(const s of [-1,1]){const g=new THREE.Group();g.position.set(s*spread,y,0);g.rotation.set(-.3,0,s*-.9);hd.add(g);
 mk(g,coneG(.035,len*.55),M(c,k),0,len*.27,0);const g2=new THREE.Group();g2.position.y=len*.5;g2.rotation.z=s*.9*up;g.add(g2);mk(g2,coneG(.022,len*.5),M(c,k),0,len*.24,0)}}

/* ---------- head ---------- */
function buildHead(hd,o,skinM){if(o.skel){const bm=M(o.skin,'bone');mk(hd,GEO.sph,bm,0,0,0,.2,.22,.23);mk(hd,GEO.box,bm,0,-.11,.035,.12,.045,.12);
  for(const s of [-1,1]){mk(hd,GEO.sph,M(0x050505),s*.045,.005,.095,.055,.05,.035);mk(hd,GEO.sph,M(0,'plain',{e:o.eye||0xff2a10,ei:4}),s*.045,.005,.112,.02,.02,.01)}
  mk(hd,GEO.box,M(0x0c0805),0,-.04,.108,.03,.035,.01);for(let k=-2;k<=2;k++)mk(hd,GEO.box,bm,k*.016,-.088,.09,.012,.02,.01);if(o.helm)o.helm(hd);return}
 mk(hd,GEO.sph,skinM,0,0,0,.2,.24,.225);mk(hd,GEO.sph,skinM,0,-.07,.025,.15,.12,.165);
 mk(hd,coneG(.5,1,6),skinM,0,-.002,.122,.026,.06,.032,1.25,0,0);
 for(const s of [-1,1]){if(o.eye)mk(hd,GEO.sph,M(0,'plain',{e:o.eye,ei:4}),s*.042,.022,.1,.03,.016,.012);
  else{mk(hd,GEO.sph,M(0xece6dc),s*.041,.022,.097,.028,.019,.014);mk(hd,GEO.sph,M(o.iris||0x3a2818),s*.041,.022,.105,.013,.014,.008)}
  mk(hd,GEO.box,M(o.brow??o.hair??0x2a1a10,'cloth'),s*.043,.05,.106,.052,.013,.016,0,0,s*-.18);
  mk(hd,o.pointy?coneG(.5,1,6):GEO.sph,skinM,s*.105,o.pointy?.04:0,-.005,.03,o.pointy?.12:.048,.035,0,0,o.pointy?s*-.5:0)}
 mk(hd,GEO.box,M(o.lip||0x8a4a40,'skin'),0,-.063,.106,.046,.011,.012);
 if(o.hair){mk(hd,capG(.5,Math.PI*.58),M(o.hair,'cloth'),0,.015,-.012,.218,.255,.24,-.28,0,0);
  if(o.longHair){mk(hd,GEO.box,M(o.hair,'cloth'),0,-.2,-.075,.21,.42,.07,.1,0,0);for(const s of [-1,1])mk(hd,GEO.box,M(o.hair,'cloth'),s*.1,-.13,.02,.035,.3,.06)}}
 if(o.beard){mk(hd,coneG(.5,1,8),M(o.beard,'cloth'),0,-.13,.055,.15,.17,.11,Math.PI,0,0);mk(hd,GEO.box,M(o.beard,'cloth'),0,-.045,.11,.08,.018,.02)}
 if(o.mask)mk(hd,GEO.sph,M(o.mask,o.maskK||'cloth'),0,-.055,.045,.19,.13,.18);
 if(o.hood){mk(hd,capG(.5,Math.PI*.62),M(o.hood,'cloth',{side:1}),0,.02,-.03,.28,.31,.29,-1.0,0,0);mk(hd,coneG(.5,1,8),M(o.hood,'cloth'),0,-.05,-.17,.2,.32,.14,-2.1,0,0)}
 if(o.circlet){mk(hd,torG(.5,.04),M(0xc9a040,'gold'),0,.06,.005,.215,.2,.235,Math.PI/2+.15,0,0);mk(hd,new THREE.OctahedronGeometry(.5),M(0xff4020,'plain',{e:0xff4020,ei:2.5}),0,.075,.116,.025,.035,.02)}
 if(o.horns)hornPair(hd,o.horns,o.hornLen||.4,.09,.09,o.hornK||'bone');
 if(o.tusks)for(const s of [-1,1])mk(hd,coneG(.5,1,6),M(0xe8dcc0,'bone'),s*.05,-.07,.11,.02,.07,.02,-.3,0,0);
 if(o.helm)o.helm(hd)}

/* ---------- humanoid ---------- */
function humanoid(o){const b=o.bulk||1,f=!!o.fem,bone=!!o.skel,root=new THREE.Group(),body=new THREE.Group();root.add(body);
 const r={root,body,cape:[],hunch:o.hunch||0,wings:[]};const skinM=M(o.skin||0xc89878,bone?'bone':'skin',o.skinE?{e:o.skinE,em:'lava',ei:1.6}:{});
 const hips=new THREE.Group();hips.position.y=.95;body.add(hips);r.hips=hips;
 const lm=bone?M(o.skin,'bone'):M(o.legC??0x3a2a20,o.legK||'leather');
 if(bone){mk(hips,GEO.sph,lm,0,0,0,.25,.1,.14);for(const s of [-1,1])mk(hips,GEO.sph,lm,s*.08,-.02,-.01,.12,.12,.08)}else mk(hips,GEO.sph,o.skinLegs?skinM:lm,0,0,0,.35*b,.22,.23*b);
 const leg=s=>{const th=new THREE.Group();th.position.set(s*.1*b,-.03,0);hips.add(th);
  mk(th,limbG(bone?.028:.088*b,bone?.024:.062*b,.46),o.skinLegs?skinM:lm,0,0,0);const kn=new THREE.Group();kn.position.y=-.44;th.add(kn);
  if(bone)mk(kn,GEO.sph,lm,0,0,.01,.06,.06,.06);
  mk(kn,limbG(bone?.024:.064*b,bone?.02:.046*b,.44),o.greave?M(o.greave,'metal'):o.skinLegs?skinM:lm,0,0,0);
  if(o.greave)mk(kn,GEO.sph,M(o.greave,'metal'),0,-.01,.045,.12*b,.11,.1);
  const bm=bone?lm:M(o.boot??0x2a1d14,o.bootK||'leather');
  if(bone){mk(kn,GEO.box,bm,0,-.46,.05,.06,.04,.17)}else{mk(kn,GEO.box,bm,0,-.43,.05,.11*b,.1,.26);mk(kn,limbG(.06*b,.065*b,.18),bm,0,-.25,0);if(o.bootK==='metal')mk(kn,GEO.box,bm,0,-.41,.17,.1*b,.06,.06)}
  return {th,kn}};
 const L=leg(-1),Rg=leg(1);r.ll=L.th;r.lk=L.kn;r.rl=Rg.th;r.rk=Rg.kn;
 if(o.robe){mk(hips,robeG(b,o.robeLen||.95),M(o.robe,'cloth',{side:1}),0,.04,0,1,1,.82);if(!o.showLegs)L.th.visible=Rg.th.visible=false;
  if(o.robeTrim)mk(hips,torG(.5,.03),M(o.robeTrim,'gold'),0,-(o.robeLen||.95)+.04,0,.84*b,.84*b,.69*b,Math.PI/2,0,0)}
 if(o.skirt){mk(hips,robeG(b*.78,o.skirt[2]||.4),M(o.skirt[0],o.skirt[1]||'cloth',{side:1}),0,.06,0,1,1,.8)}
 if(o.loin){mk(hips,GEO.box,M(o.loin,'cloth'),0,-.2,.13*b,.2*b,.38,.015,-.08,0,0);mk(hips,GEO.box,M(o.loin,'cloth'),0,-.2,-.13*b,.2*b,.38,.015,.08,0,0)}
 const sp=new THREE.Group();sp.position.y=.04;hips.add(sp);r.spine=sp;
 if(bone){for(let k=0;k<7;k++)mk(sp,GEO.sph,lm,0,.04+k*.08,-.06,.045,.05,.045);
  for(let k=0;k<5;k++){const rr=.12-k*.006;mk(sp,torG(rr,.011,Math.PI*1.55),lm,0,.26+k*.065,-.02,1.05,1,.78,Math.PI/2,0,-Math.PI*.275+Math.PI/2+Math.PI)}
  mk(sp,GEO.box,lm,0,.4,.1,.035,.24,.02);mk(sp,GEO.box,lm,0,.6,0,.36,.03,.04);mk(sp,GEO.sph,lm,0,.05,0,.1,.06,.08)}
 else{mk(sp,torsoG(b,f),o.skinTorso?skinM:M(o.torso??0x4a3b2a,o.torsoK||'cloth'),0,0,0,1,1,.68);
  if(o.skinTorso&&o.abs){for(let k=0;k<3;k++)for(const s of [-1,1])mk(sp,GEO.sph,skinM,s*.055*b,.16+k*.075,.105*b,.05*b,.035,.025)}
  if(o.chest)mk(sp,chestG(b),M(o.chest,o.chestK||'metal'),0,0,0,1.05,1,.74);
  if(o.chestTrim)mk(sp,torG(.5,.035),M(o.chestTrim,'gold'),0,.22,0,.38*b,.38*b,.28*b,Math.PI/2,0,0);
  if(o.ribs)for(let k=0;k<4;k++)mk(sp,torG(.2*b-k*.01,.016,Math.PI),M(o.ribs,'bone'),0,.28+k*.075,.01,1,1,.85,Math.PI/2,0,Math.PI)}
 if(o.belt){mk(sp,torG(.5,.07),M(o.belt,'leather'),0,.05,0,.33*b,.33*b,.24*b,Math.PI/2,0,0);mk(sp,GEO.box,M(0xc9a040,'gold'),0,.05,.125*b,.06,.05,.02)}
 if(o.tabard){mk(sp,GEO.box,M(o.tabard,'cloth'),0,-.2,.135*b,.24*b,.46,.015,-.06,0,0);mk(sp,GEO.box,M(o.tabard,'cloth'),0,-.2,-.135*b,.24*b,.46,.015,.06,0,0)}
 if(o.back)o.back(sp,b);
 const nk=new THREE.Group();nk.position.y=.6;sp.add(nk);r.neck=nk;
 if(!bone)mk(nk,cylG(.5,.55,1),skinM,0,.04,0,.095*b,.12,.095*b);else mk(nk,GEO.box,lm,0,.04,-.02,.04,.1,.04);
 if(o.collar)mk(nk,torG(.5,.18),M(o.collar,o.collarK||'metal'),0,.0,0,.24*b,.24*b,.2*b,Math.PI/2,0,0);
 const hd=new THREE.Group();hd.position.y=.17;nk.add(hd);r.head=hd;buildHead(hd,o,skinM);
 const al=o.armL||1;
 const arm=s=>{const sh=new THREE.Group();sh.position.set(s*.215*b,.53,0);sp.add(sh);
  const am=bone?lm:o.skinArms?skinM:M(o.arm??o.torso??0x4a3b2a,o.armK||o.torsoK||'cloth');
  mk(sh,GEO.sph,am,0,0,0,(bone?.05:.115)*b,bone?.05:.11,(bone?.05:.115)*b);mk(sh,limbG(bone?.024:.06*b,bone?.02:.05*b,.31*al),am,0,-.02,0);
  if(o.sleeve)mk(sh,limbG(.072*b,.066*b,.26*al,1.02),M(o.sleeve,o.sleeveK||'cloth'),0,-.02,0);
  const el=new THREE.Group();el.position.y=-.3*al;sh.add(el);if(bone)mk(el,GEO.sph,lm,0,0,0,.045,.045,.045);
  mk(el,limbG(bone?.02:.052*b,bone?.017:.042*b,.27*al),o.bracer?M(o.bracer,o.bracerK||'leather'):am,0,0,0);
  if(o.bracer&&o.bracerK==='metal')mk(el,limbG(.062*b,.055*b,.18),M(o.bracer,'metal'),0,-.06,0);
  const hn=new THREE.Group();hn.position.y=-.28*al;el.add(hn);const hm=bone?lm:M(o.glove??o.skin??0xc89878,o.glove?(o.gloveK||'leather'):'skin');
  mk(hn,GEO.box,hm,0,-.045,0,(bone?.04:.065)*b,.09,(bone?.02:.038)*b);mk(hn,GEO.box,hm,0,-.11,.012,(bone?.04:.06)*b,.055,(bone?.018:.034)*b,.25,0,0);mk(hn,GEO.box,hm,-s*.038,-.05,.022,.022,.05,.022,0,0,s*.45);
  if(o.claws)for(let k=-1;k<=1;k++)mk(hn,coneG(.5,1,5),M(0x1a1410,'bone'),k*.02,-.17,.02,.014,.09,.014,Math.PI,0,0);
  if(o.paul){const pg=new THREE.Group();pg.position.y=.04;sh.add(pg);const pm=M(o.paul,o.paulK||'metal');
   mk(pg,capG(.5,Math.PI/2),pm,s*.015,0,0,.28*b,.2,.27*b,0,0,s*-.3);mk(pg,capG(.5,Math.PI/2),pm,s*.04,-.07,0,.26*b,.16,.25*b,0,0,s*-.55);
   if(o.paulTrim)mk(pg,torG(.5,.06),M(o.paulTrim,'gold'),s*.035,-.005,0,.27*b,.26*b,.2*b,Math.PI/2,0,s*-.3);
   if(o.paulSpike)for(let k=-1;k<=1;k++)mk(pg,coneG(.5,1,6),M(o.paulSpike,o.paulSpikeK||'bone'),s*.06,.08,k*.06,.035,.16,.035,0,0,s*-.45)}
  return {sh,el,hn}};
 const LA=arm(-1),RA=arm(1);r.la=LA.sh;r.le=LA.el;r.lh=LA.hn;r.ra=RA.sh;r.re=RA.el;r.rh=RA.hn;
 if(o.cape){let par=sp;for(let k=0;k<3;k++){const c=new THREE.Group();c.position.set(0,k?-.3:.58,k?0:-.15*b);par.add(c);mk(c,GEO.box,M(o.cape,'cloth',{side:1}),0,-.15,0,(.46+k*.04)*b,.31,.018);r.cape.push(c);par=c}}
 if(o.wings){for(const s of [-1,1]){const w=new THREE.Group();w.position.set(s*.12*b,.5,-.14*b);sp.add(w);const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(1.5,.9);sh.lineTo(2.1,.3);sh.quadraticCurveTo(1.7,.1,1.6,-.4);sh.quadraticCurveTo(1.2,-.3,1.0,-.8);sh.quadraticCurveTo(.6,-.5,.3,-.6);sh.lineTo(0,0);
  const me=mk(w,geo('wing',()=>new THREE.ShapeGeometry(sh)),M(o.wings,'leather',{side:1}),0,0,0,s,1,1,0,s*.5,0);for(let k=0;k<3;k++)mk(w,cylG(.5,.5,1,5),M(o.wings,'bone'),s*.5,.3-k*.2,0,.03,1.1-k*.2,.03,0,0,s*(-1.0+k*.5));r.wings.push(w)}}
 blob(root,b);root.traverse(x=>{if(x.isMesh){x.geometry.boundingSphere||x.geometry.computeBoundingSphere();x.castShadow=x.geometry.boundingSphere.radius*Math.max(x.scale.x,x.scale.y,x.scale.z)>.045}});
 root.scale.setScalar(o.scale||.95);return r}

/* ---------- weapons ---------- */
function sword(h,c=0xd2d8e2,len=.9,rust){const g=new THREE.Group();g.position.set(0,-.1,.02);g.rotation.x=.55;h.add(g);const bm=M(c,'metal',{ro:rust?.7:.22,m:rust?.5:.95});
 mk(g,GEO.box,bm,0,0,.14+len/2,.075,.016,len);mk(g,GEO.box,M(0x777b82,'metal'),0,0,.14+len/2,.02,.02,len*.85);mk(g,coneG(.5,1,4),bm,0,0,.14+len+.06,.075,.13,.016,Math.PI/2,0,Math.PI/4);
 mk(g,GEO.box,M(0xb08a3a,'gold'),0,0,.11,.3,.035,.045);mk(g,cylG(.5,.5,1,8),M(0x3a2414,'leather'),0,0,0,.035,.2,.035,Math.PI/2,0,0);mk(g,GEO.sph,M(0xb08a3a,'gold'),0,0,-.11,.06,.06,.06);return g}
let emblemTex=null;
function shield(el,c=0x5a0c0c){if(!emblemTex){const cc=cv(256),g=cc.getContext('2d');g.fillStyle='#6a0e0e';g.fillRect(0,0,256,256);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<8;i++)g.fillRect(0,i*32,256,2);
  g.fillStyle='#c9a040';g.beginPath();g.moveTo(68,170);g.lineTo(60,90);g.lineTo(98,125);g.lineTo(128,70);g.lineTo(158,125);g.lineTo(196,90);g.lineTo(188,170);g.closePath();g.fill();g.fillRect(70,178,116,16);grain(g,256,3000,.25,2);emblemTex=toTex(cc,true)}
 const fm=new THREE.MeshStandardMaterial({map:emblemTex,roughness:.6,metalness:.2,bumpMap:DT.metal,bumpScale:.01});
 const g=new THREE.Group();g.position.set(-.07,-.14,.02);g.rotation.set(0,-Math.PI/2+.25,0);el.add(g);
 mk(g,cylG(.5,.5,1,28),[M(0x6a6e75,'metal'),fm,M(0x3a2a1a,'wood')],0,0,0,.62,.05,.62,Math.PI/2,0,0);mk(g,torG(.5,.06),M(0x8a8e96,'metal'),0,0,0,.62,.62,.4);mk(g,capG(.5,Math.PI/2),M(0xb08a3a,'gold'),0,0,.02,.12,.12,.12,Math.PI/2,0,0);return g}
function staff(h){const g=new THREE.Group();g.position.set(0,0,.02);h.add(g);mk(g,cylG(.5,.6,1,8),M(0x3a2618,'wood'),0,.25,0,.045,1.9,.045);
 const k=mk(g,geo('knot',()=>new THREE.TorusKnotGeometry(.09,.016,48,6,2,3)),M(0x3a2618,'wood'),0,1.25,0);mk(g,torG(.5,.1),M(0xb08a3a,'gold'),0,1.1,0,.09,.09,.09,Math.PI/2,0,0);
 mk(g,new THREE.OctahedronGeometry(.5),M(0xff6a20,'plain',{e:0xff4a10,ei:3}),0,1.27,0,.09,.14,.09);addGlow(g,0xff6a20,1,0,1.27,0);return g}
function fireOrb(h,col=0xff6a20){mk(h,GEO.sph,M(col,'plain',{e:col,ei:3}),0,-.17,.06,.11,.11,.11);addGlow(h,col,.9,0,-.17,.06)}
function bow(h){const g=new THREE.Group();g.position.set(0,-.08,.04);h.add(g);const crv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,-.62,-.05),new THREE.Vector3(0,0,.38),new THREE.Vector3(0,.62,-.05));
 mk(g,geo('bowT',()=>new THREE.TubeGeometry(crv,20,.02,6)),M(0x4a2c18,'wood'),0,0,0);mk(g,cylG(.5,.5,1,4),M(0xddd6c8),0,0,-.05,.006,1.24,.006);mk(g,cylG(.5,.5,1,8),M(0x2a1a10,'leather'),0,0,.18,.035,.14,.035);return g}
function quiver(sp,b){const g=new THREE.Group();g.position.set(.1*b,.36,-.17*b);g.rotation.set(-.2,0,.35);sp.add(g);mk(g,cylG(.5,.45,1,10),M(0x5a3a22,'leather'),0,0,0,.13,.5,.13);
 for(let k=0;k<5;k++){const x=(k%3-1)*.03,z=(k>2?.02:-.02);mk(g,cylG(.5,.5,1,4),M(0x6a4a2a,'wood'),x,.3,z,.008,.2,.008);mk(g,GEO.box,M(k%2?0xe8e0d0:0x8a1a10,'cloth'),x,.38,z,.005,.07,.03)}}
function scythe(h){const g=new THREE.Group();g.position.set(0,0,.02);h.add(g);mk(g,cylG(.5,.5,1,8),M(0x241a14,'wood'),0,.3,0,.04,2,.04);
 const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.45,.22,.85,-.22);s.quadraticCurveTo(.45,.02,0,-.1);s.lineTo(0,0);
 mk(g,geo('scy',()=>new THREE.ExtrudeGeometry(s,{depth:.012,bevelEnabled:false})),M(0xbfe8d8,'metal',{e:0x10a070,ei:.6}),0,1.25,0,1,1,1,0,-Math.PI/2,0);mk(g,GEO.sph,M(0xe8e0c8,'bone'),0,1.32,0,.1,.12,.11);
 addGlow(g,0x39ff9a,.5,0,1.15,.5);return g}
function club(h,big){const g=new THREE.Group();g.position.set(0,-.1,.02);g.rotation.x=.6;h.add(g);const s=big?1.5:1;
 mk(g,cylG(.5*s,.25*s,1,10),M(0x4a3020,'wood'),0,0,.45*s,.16,.9*s,.16,Math.PI/2,0,0);for(let k=0;k<8;k++){const a=k/8*6.28;mk(g,coneG(.5,1,5),M(0x6a6a6a,'metal'),Math.cos(a)*.07*s,Math.sin(a)*.07*s,.65*s+(k%2)*.12*s,.03,.1,.03,Math.PI/2+Math.sin(a)*.6,0,-Math.cos(a)*.6)}return g}
function cleaver(h){const g=new THREE.Group();g.position.set(0,-.1,.02);g.rotation.x=.5;h.add(g);mk(g,cylG(.5,.5,1,8),M(0x1a1010,'leather'),0,0,0,.06,.4,.06,Math.PI/2,0,0);
 mk(g,GEO.box,M(0x2a2222,'metal',{e:0xff3000,em:'lava',ei:2}),0,.12,.95,.05,.42,1.4);mk(g,GEO.box,M(0xff5a10,'plain',{e:0xff4000,ei:3}),0,.34,.95,.055,.03,1.4);addGlow(g,0xff4000,1.4,0,.3,1.4);return g}

/* ---------- heroes / monsters ---------- */
function knightHelm(hd){const m=M(0x7a7f88,'metal');mk(hd,capG(.5,Math.PI*.52),m,0,.02,-.005,.245,.29,.26);mk(hd,torG(.5,.05),m,0,.03,0,.25,.26,.245,Math.PI/2,0,0);
 mk(hd,GEO.box,m,0,-.01,.125,.025,.13,.02);for(const s of [-1,1]){mk(hd,GEO.box,m,s*.095,-.06,.065,.03,.12,.09,0,s*.4,0);}hornPair(hd,0xd8ccb0,.32,.11,.08)}
function makeHeroP(cls){let r;cls={rogue:'hunter',barb:'knight'}[cls]||cls;
 if(cls==='knight'){r=humanoid({bulk:1.12,skin:0xc8916c,legC:0x4a4c52,legK:'metal',greave:0x7a7f88,boot:0x6a6e76,bootK:'metal',torso:0x3a2418,torsoK:'leather',chest:0x828892,arm:0x45474c,armK:'metal',bracer:0x7a7f88,bracerK:'metal',glove:0x5a5d64,gloveK:'metal',
  paul:0x7a7f88,belt:0x3a2414,tabard:0x7a1010,cape:0x6a0c0c,skirt:[0x5a5d64,'metal',.42],sleeve:0x55585e,sleeveK:'metal',beard:0x4a2c18,brow:0x3a2414,iris:0x4a6a8a,helm:knightHelm,collar:0x6a6e76});sword(r.rh);shield(r.le)}
 else if(cls==='mage'){r=humanoid({fem:1,bulk:.92,skin:0xe6bfa0,torso:0x2a1418,torsoK:'leather',robe:0x4a0c18,robeTrim:0xc9a040,arm:0x4a0c18,armK:'cloth',sleeve:0x2a0a10,belt:0x1a0c0c,hair:0x1a0e0c,longHair:1,lip:0xa04048,iris:0x6a3a1a,circlet:1,paul:0x2a1418,paulK:'leather',glove:0x2a1418});staff(r.rh);fireOrb(r.lh)}
 else if(cls==='hunter'){r=humanoid({bulk:.97,skin:0xc49070,legC:0x2a2620,legK:'cloth',boot:0x1a120c,torso:0x3a3a34,torsoK:'cloth',chest:0x2a1d14,chestK:'leather',arm:0x3a3a34,armK:'cloth',sleeve:0x2e2e28,bracer:0x3a2616,glove:0x1a120c,belt:0x1a120c,skirt:[0x2a1d14,'leather',.34],
  hood:0x1a261a,mask:0x141412,hair:0x3a2414,iris:0x4a7a3a,cape:0x1a261a,paul:0x3a2616,paulK:'leather',back:quiver});bow(r.lh);mk(r.hips,GEO.box,M(0xc0c4cc,'metal'),.2,-.05,.05,.03,.3,.05,0,0,.2)}
 else{r=humanoid({bulk:.95,skin:0xd6cfc4,torso:0x16141c,torsoK:'cloth',robe:0x16141c,robeTrim:0x6a6a70,arm:0x1c1a22,armK:'cloth',ribs:0xe8e0cc,paul:0xe8e0cc,paulK:'bone',paulSpike:0xe8e0cc,belt:0x2a2420,hair:0xe8e8e8,longHair:1,eye:0x39ff9a,lip:0x6a5a5a,glove:0xd6cfc4,gloveK:'bone',sleeve:0x100e14});scythe(r.rh)}
 return r}
function makeMonP(type,elite){let r;
 if(type===0){r=humanoid({skel:1,skin:0xd9d0b8,eye:0xff2a10});sword(r.rh,0x8a6a50,.7,1);if(R1()<.5){shield(r.le,0x3a2a20)}}
 else if(type===1){r=humanoid({bulk:.86,hunch:.55,skin:0x66755a,skinTorso:1,skinArms:1,skinLegs:1,abs:1,loin:0x2a2018,eye:0xd4ff20,claws:1,armL:1.25,pointy:1,lip:0x2a1a14,brow:0x2a3022})}
 else if(type===2){r=humanoid({skin:0x8a6a5a,torso:0x4a0808,robe:0x5a0c0c,robeTrim:0x1a0a0a,arm:0x4a0808,hood:0x2a0606,mask:0xd8ccb0,maskK:'bone',eye:0xff7a10,belt:0x1a1010,horns:0x1a1010,hornLen:.28,glove:0x2a0606});fireOrb(r.rh,0xff5a10);fireOrb(r.lh,0xff5a10)}
 else if(type===3){r=humanoid({bulk:1.5,hunch:.2,skin:0x7a3a2a,skinTorso:1,skinArms:1,abs:1,legC:0x2a1a12,loin:0x3a2418,boot:0x1a1010,eye:0xff3010,horns:0x2a2020,hornLen:.5,tusks:1,paul:0x4a4440,paulSpike:0x8a8a8a,paulSpikeK:'metal',belt:0x2a1a12,bracer:0x4a4440,bracerK:'metal',lip:0x2a0a0a});club(r.rh)}
 else{r=humanoid({bulk:1.55,skin:0x2a0808,skinE:0xff4000,skinTorso:1,skinArms:1,abs:1,legC:0x1a0606,legK:'leather',greave:0x2a2222,boot:0x1a1010,bootK:'metal',eye:0xffb000,horns:0x1a1010,hornLen:.75,hornK:'metal',tusks:1,paul:0x2a2222,paulSpike:0x3a3030,paulSpikeK:'metal',belt:0x1a0a0a,wings:0x1a0606,loin:0x2a0a0a,bracer:0x2a2222,bracerK:'metal',lip:0x100000});cleaver(r.rh);addGlow(r.spine,0xff4000,2.4,0,.35,.25)}
 if(elite){const ring=new THREE.Mesh(new THREE.RingGeometry(.7,.85,32),new THREE.MeshBasicMaterial({color:0xffc040,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;r.root.add(ring);r.eliteRing=ring;addGlow(r.head,0xffc040,.6,0,.25,0)}
 return r}
/* ================= REAL 3D CHARACTERS (MakeHuman via ara3d, CC0) ================= */
const GLB={knight:'0f9087587fc057dec3b519e9616d755c',mage:'ed30521c00f0ac812441e34491dbf45d',hunter:'33763a936074ec17b1e0d5bf80ab0062',caller:'c6c53acb64c8427bf4350b865ca1181c',cultist:'98c5f69a4aeca4cef1540d6ae8aadf66',ghoul:'1eac435440e14c3d291b55551597ec48',brute:'46bbf1f97f6c04cf525d5999a4d01567'};
const GLF={};for(const k in GLB)GLF[k]=location.protocol==='file:'?'models/'+k+'.glb':'https://cdn.jsdelivr.net/gh/Hellcryer/aschenkrone@main/models/'+k+'.glb';
const GL={c:{},p:{}};const glOk=()=>!!(THREE.GLTFLoader&&THREE.SkeletonUtils);
function loadGL(k){if(!glOk()||!GLF[k])return Promise.resolve(null);if(GL.c[k])return Promise.resolve(GL.c[k]);
 return GL.p[k]||(GL.p[k]=new Promise(res=>{try{(()=>{const l=new THREE.GLTFLoader();if(window.MeshoptDecoder)l.setMeshoptDecoder(MeshoptDecoder);return l})().load(GLF[k],g=>{const b=new THREE.Box3().setFromObject(g.scene);g.h=(b.max.y-b.min.y)||1.8;GL.c[k]=g;res(g)},undefined,()=>res(null))}catch(e){res(null)}}))}
const _gq=new THREE.Quaternion(),_ge=new THREE.Euler(),_gs=new THREE.Vector3(1,1,1);
function boneOf(m,n){let b=null;m.traverse(x=>{if(!b&&x.isBone&&x.name===n)b=x});return b}
function restGroup(m,name,off=[0,0,0],rot=[0,0,0]){const b=boneOf(m,name);if(!b)return null;const bw=b.matrixWorld;const pp=new THREE.Vector3().setFromMatrixPosition(bw).add(new THREE.Vector3(off[0],off[1],off[2]));
 const want=new THREE.Matrix4().compose(pp,_gq.setFromEuler(_ge.set(rot[0],rot[1],rot[2])),_gs);const g=new THREE.Group();bw.clone().invert().multiply(want).decompose(g.position,g.quaternion,g.scale);b.add(g);return g}
function handOrb(h,col){if(!h)return;mk(h,GEO.sph,M(col,'plain',{e:col,ei:3}),0,-.04,.07,.08,.08,.08);addGlow(h,col,.3,0,-.04,.07)}
function addWings(par,c){for(const s of [-1,1]){const w=new THREE.Group();w.position.set(s*.1,0,-.14);par.add(w);const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(1.5,.9);sh.lineTo(2.1,.3);sh.quadraticCurveTo(1.7,.1,1.6,-.4);sh.quadraticCurveTo(1.2,-.3,1.0,-.8);sh.quadraticCurveTo(.6,-.5,.3,-.6);sh.lineTo(0,0);
 mk(w,geo('wing2',()=>new THREE.ShapeGeometry(sh)),M(c,'leather',{side:1}),0,0,0,s*.75,.75,.75,0,s*.5,0);for(let k=0;k<3;k++)mk(w,cylG(.5,.5,1,5),M(c,'bone'),s*.38,.22-k*.15,0,.025,.8-k*.15,.025,0,0,s*(-1+k*.5))}}
const GLCFG={
 knight:{atk:/slash|thrust|combo/i,cape:0x5a0808,capeTrim:0xb08a3a,paul:0x8a8f98,build:r=>{if(r.lfa)shield(r.lfa)}},
 mage:{atk:/throw|Punch/i,build:r=>{handOrb(r.lh,0xff6a20)}},
 hunter:{atk:/throw|Punch/i,cape:0x1e2a1a,build:r=>{const q=restGroup(r.m,'Spine2',[0,-.42,0]);if(q)quiver(q,1)}},
 caller:{atk:/throw|Punch/i,cape:0x121016,build:r=>{handOrb(r.lh,0x39ff9a)}},
 cultist:{atk:/throw/i,walkOnly:1,build:r=>{mk(r.head,capG(.5,Math.PI*.62),M(0x2a0606,'cloth',{side:1}),0,.02,-.02,.27,.3,.28,-1.0,0,0);mk(r.head,coneG(.5,1,8),M(0x2a0606,'cloth'),0,-.05,-.15,.19,.3,.13,-2.1,0,0);handOrb(r.rh,0xff5a10);handOrb(r.lh,0xff5a10)}},
 ghoul:{atk:/Punch/i,build:r=>{for(const s of [-1,1])addGlow(r.head,0xd4ff20,.16,s*.033,-.02,.1)}},
 brute:{atk:/Punch/i,walkOnly:1,h:1.1,tint:0x9a8a80,build:r=>{if(r.rh)club(r.rh);hornPair(r.head,0x2a2020,.36,.06,.02);for(const s of [-1,1])addGlow(r.head,0xff3010,.15,s*.033,-.02,.1)}},
 boss:{file:'brute',lava:1,atk:/Punch/i,walkOnly:1,tint:0x7a3026,emis:0x3a0800,build:r=>{if(r.rh)cleaver(r.rh);hornPair(r.head,0x1a1010,.55,.07,.03,'metal');addWings(r.spine,0x1a0606);addGlow(r.spine,0xff4000,2,0,0,.25);for(const s of [-1,1])addGlow(r.head,0xffaa00,.22,s*.033,-.02,.1)}}};
function glChar(k){const o=GLCFG[k]||GLX[k]||{},g=GL.c[o.file||k];if(!g)return null;const root=new THREE.Group(),inner=new THREE.Group();root.add(inner);const m=THREE.SkeletonUtils.clone(g.scene);inner.add(m);
 const mats=[];m.traverse(x=>{if(x.isMesh){x.material=x.material.clone();const mt=x.material;if(o.tint&&/^Skin/.test(mt.name))mt.color.multiply(new THREE.Color(o.tint));if(o.emis&&mt.name==='Skin')mt.emissive=new THREE.Color(o.emis);if(o.lava&&mt.name==='Skin'){mt.emissiveMap=DT.lava;mt.emissive=new THREE.Color(0xff5010);mt.emissiveIntensity=1.8}if(/Hair|Beard|Eyebrow|Eyelash/i.test(mt.name)){mt.alphaTest=.28;mt.transparent=false;mt.depthWrite=true}if(/Skin/.test(mt.name))mt.roughness=Math.max(.5,mt.roughness*.9);mt.userData.e0=mt.emissive?mt.emissive.getHex():0;mats.push(mt);x.castShadow=true;x.receiveShadow=true;x.frustumCulled=false}});
 const r={root,gl:1,m,mats,cape:[],wings:[],mixer:new THREE.AnimationMixer(m),acts:{},cur:null,curA:null,lt:null,la:0,ai:0,dead:0,walkOnly:o.walkOnly};
 const ia=g.animations.find(a=>/^Idle/.test(a.name));let ia0=null;if(ia){ia0=r.mixer.clipAction(ia);ia0.play();r.mixer.update(.6)}root.updateMatrixWorld(true);
 r.head=restGroup(m,'Head',[0,.09,.02])||root;r.spine=restGroup(m,'Spine2')||restGroup(m,'Spine1')||root;
 r.rh=restGroup(m,'RightHand',[0,-.04,.02]);r.lh=restGroup(m,'LeftHand',[0,-.04,.02]);r.lfa=restGroup(m,'LeftForeArm',[-.03,-.12,.02],[0,.95,0]);if(ia0)ia0.stop();
 const A=g.animations,f=re=>A.find(a=>re.test(a.name));r.clips={idle:f(/^Idle/),walk:f(/walk/i),run:f(/^Run/),death:f(/^Death/),hit:f(/^Hit/),atk:A.filter(a=>(o.atk||/slash|Punch|throw/i).test(a.name))};
 if(o.cape){const cg=restGroup(m,'Spine2',[0,.18,-.17]);if(cg){let par=cg;for(let k=0;k<3;k++){const c=new THREE.Group();c.position.set(0,k?-.3:0,0);par.add(c);mk(c,GEO.box,M(o.cape,'cloth',{side:1}),0,-.15,0,(.5+k*.06),.31,.02);if(k===2&&o.capeTrim)mk(c,GEO.box,M(o.capeTrim,'gold'),0,-.31,0,.62,.03,.03);r.cape.push(c);par=c}}}
 if(o.paul){for(const [b,s] of [['LeftArm',-1],['RightArm',1]]){const g2=restGroup(m,b,[s*.02,.06,0]);if(!g2)continue;const pm=M(o.paul,'metal');mk(g2,capG(.5,Math.PI/2),pm,0,0,0,.3,.22,.3,0,0,s*-.3);mk(g2,capG(.5,Math.PI/2),pm,s*.03,-.07,0,.28,.18,.28,0,0,s*-.6);mk(g2,torG(.5,.06),M(0xb08a3a,'gold'),0,0,0,.3,.29,.22,Math.PI/2,0,s*-.3)}}
 if(o.build)o.build(r);monsterExtras(k,r);blob(root,o.h||1);root.traverse(x=>{if(x.isMesh&&!x.isSkinnedMesh&&x.castShadow===false&&x.geometry){x.castShadow=true}});
 inner.scale.setScalar(1.92/g.h*(o.h||1));playGL(r,'idle',0);return r}
function playGL(r,key,fade=.18){const cl=key==='atk'?((r.pref&&r.clips.atk.find(c=>r.pref.test(c.name)))||r.clips.atk[r.ai++%Math.max(1,r.clips.atk.length)]):r.clips[key];if(!cl)return;let a=r.acts[cl.name];if(!a)a=r.acts[cl.name]=r.mixer.clipAction(cl);
 const prev=r.curA;a.reset();a.enabled=true;a.setEffectiveWeight(1);a.setEffectiveTimeScale(key==='atk'?(r.atkDur?clamp(cl.duration/r.atkDur,1,3.2):1.7):1);
 if(key==='atk'||key==='death'){a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true}else a.setLoop(THREE.LoopRepeat,Infinity);
 a.play();if(prev&&prev!==a)prev.crossFadeTo(a,fade,false);r.curA=a;r.cur=key}
function animGL(r,t,mv,atk){const dt=r.lt==null?0:Math.min(.1,Math.max(0,t-r.lt));r.lt=t;
 if(r.dead){if(r.cur!=='death')playGL(r,'death',.15)}
 else if(atk>0&&(r.cur!=='atk'||atk>r.la+.05))playGL(r,'atk',.08);
 else if(!(atk>0)){const busy=r.cur==='atk'&&r.curA&&r.curA.isRunning()&&mv<.5;if(!busy){const w=mv>.5?(r.walkOnly?'walk':'run'):'idle';if(r.cur!==w)playGL(r,w,.2)}}
 r.la=atk||0;for(let i=0;i<r.cape.length;i++)r.cape[i].rotation.x=(i?.08:.18)+(r.cur==='run'?(i?.25:.5):0)+Math.sin(t*4+i*1.3)*.05;if(r.curA&&(r.cur==='run'||r.cur==='walk'))r.curA.setEffectiveTimeScale(r.cur==='run'?1.05:1.4);if(r.root.visible!==false)r.mixer.update(dt)}
function glFlash(r,f){for(const mt of r.mats)if(mt.emissive)mt.emissive.setHex(f?0x664444:mt.userData.e0)}
function makeHero(cls){const r=GL.c[glf(cls)]&&glChar(cls);if(r)return r;loadGL(glf(cls));return makeHeroP(cls)}
const MONGL=['skel','ghoul','cultist','brute','boss'];
function makeMon(type,elite){const k=MONGL[type];const cf=GLCFG[k]||GLX[k]||{};const r=k&&GL.c[cf.file||k]&&glChar(k);if(!r)return makeMonP(type,elite);
 if(elite){const ring=new THREE.Mesh(new THREE.RingGeometry(.7,.85,32),new THREE.MeshBasicMaterial({color:0xffc040,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;r.root.add(ring);r.eliteRing=ring;addGlow(r.head,0xffc040,.6,0,.25,0)}
 return r}
function setDying(m){m.dying=m.md&&m.md.gl?1.9:.9;if(m.md&&m.md.gl)m.md.dead=1}
/* ================= MONSTERS v2: rigged skeletons, armour, contact shadows, environment ================= */
const SHTEX=ctex(64,64,g=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(0,0,0,.75)');gr.addColorStop(.6,'rgba(0,0,0,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)});
const SHMAT=new THREE.MeshBasicMaterial({map:SHTEX,transparent:true,depthWrite:false,toneMapped:false});
function blob(root,s=1){const m=new THREE.Mesh(DECAL_GEO,SHMAT);m.rotation.x=-Math.PI/2;m.position.y=.025;m.scale.setScalar(.75*s);m.renderOrder=1;root.add(m);return m}
function segGroup(m,a,b){const A=boneOf(m,a),B=boneOf(m,b);if(!A||!B)return null;const pa=new THREE.Vector3().setFromMatrixPosition(A.matrixWorld),pb=new THREE.Vector3().setFromMatrixPosition(B.matrixWorld);
 const d=pb.clone().sub(pa),L=d.length();if(L<1e-4)return null;const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());const g=new THREE.Group();
 A.matrixWorld.clone().invert().multiply(new THREE.Matrix4().compose(pa,q,new THREE.Vector3(1,1,1))).decompose(g.position,g.quaternion,g.scale);A.add(g);g.userData.L=L;return g}
const boneLG=(L,r)=>geo('bn'+L.toFixed(2)+'_'+r,()=>lat([[0,0],[r*1.6,.012],[r*1.9,Math.min(.05,L*.1)],[r*1.05,L*.17],[r*.82,L*.5],[r*1.05,L*.83],[r*1.9,L-Math.min(.05,L*.1)],[r*1.55,L-.012],[0,L]],10));
function buildSkel(r,o){const m=r.m,bm=M(o.bone||0xd9d0b8,'bone'),dk=M(0x0a0806),eye=o.eye||0xff2a10;
 m.traverse(x=>{if(x.isSkinnedMesh)x.visible=false});
 for(const [a,b,rad] of [['LeftUpLeg','LeftLeg',.034],['LeftLeg','LeftFoot',.028],['RightUpLeg','RightLeg',.034],['RightLeg','RightFoot',.028],['LeftArm','LeftForeArm',.027],['LeftForeArm','LeftHand',.021],['RightArm','RightForeArm',.027],['RightForeArm','RightHand',.021],
  ['LeftShoulder','LeftArm',.018],['RightShoulder','RightArm',.018],['LeftFoot','LeftToeBase',.024],['RightFoot','RightToeBase',.024]]){const g=segGroup(m,a,b);if(g){mk(g,boneLG(g.userData.L,rad),bm,0,0,0);if(/Leg$/.test(a)&&/Up/.test(a)===false)mk(g,GEO.sph,bm,0,0,0,.075,.06,.075)}}
 for(const [a,b] of [['Hips','Spine'],['Spine','Spine1'],['Spine1','Spine2'],['Spine2','Neck'],['Neck','Head']]){const g=segGroup(m,a,b);if(!g)continue;const L=g.userData.L,n=Math.max(1,Math.round(L/.06));for(let k=0;k<n;k++){const y=(k+.5)*L/n;mk(g,cylG(.03,.032,.035,8),bm,0,y,0);mk(g,coneG(.5,1,4),bm,0,y,-.035,.022,.05,.02,-1.9,0,0)}}
 const rib=restGroup(m,'Spine1',[0,.02,.02]);if(rib){for(let k=0;k<6;k++){const rr=.15-k*.007-(k>3?(k-3)*.012:0);mk(rib,geo('rib'+k,()=>new THREE.TorusGeometry(rr,.011,5,22,Math.PI*1.62)),bm,0,.24-k*.06,-.01,1,1,1,Math.PI/2+.25,0,Math.PI*1.69)}mk(rib,GEO.box,bm,0,.12,.13,.035,.26,.018,-.15,0,0);for(const s of [-1,1])mk(rib,GEO.box,bm,s*.1,.3,.02,.15,.02,.02,0,s*.3,s*.2)}
 const pel=restGroup(m,'Hips',[0,-.02,0]);if(pel){for(const s of [-1,1])mk(pel,capG(.5,Math.PI/2),bm,s*.09,.02,0,.16,.14,.1,0,s*.6,s*.9);mk(pel,GEO.box,bm,0,-.02,-.05,.08,.12,.05)}
 const hd=r.head;mk(hd,GEO.sph,bm,0,.01,-.005,.2,.21,.24);mk(hd,GEO.box,bm,0,.05,.09,.17,.035,.05);for(const s of [-1,1]){mk(hd,GEO.sph,dk,s*.043,.0,.096,.055,.05,.035);mk(hd,GEO.sph,M(0,'plain',{e:eye,ei:5}),s*.043,.0,.11,.018,.018,.01);mk(hd,GEO.sph,bm,s*.075,-.04,.07,.05,.04,.06)}
 mk(hd,coneG(.5,1,3),dk,0,-.035,.115,.035,.04,.01,Math.PI,0,0);for(let k=-3;k<=3;k++)mk(hd,GEO.box,M(0xe8e0c8,'bone'),k*.013,-.075,.1,.011,.02,.01);addGlow(hd,eye,.32,0,0,.12);
 const jaw=restGroup(m,'Jaw',[0,-.03,.04]);if(jaw){mk(jaw,geo('jawS',()=>new THREE.TorusGeometry(.065,.015,5,14,Math.PI)),bm,0,0,0,1,1,1.2,Math.PI/2,0,Math.PI);for(let k=-3;k<=3;k++)mk(jaw,GEO.box,M(0xe8e0c8,'bone'),k*.012,.012,.065,.01,.018,.01)}
 if(o.armor){if(r.rh)sword(r.rh,0x8a7a6a,.75,1);if(R1()<.55&&r.lfa)shield(r.lfa,0x3a2a20);if(R1()<.5)mk(hd,capG(.5,Math.PI*.52),M(0x5a5048,'metal',{ro:.7}),0,.04,-.01,.23,.26,.27)}}
const GLX={
 skel:{file:'ghoul',walkOnly:1,atk:/Punch/i,build:r=>buildSkel(r,{armor:1})},
 skelM:{file:'ghoul',walkOnly:0,atk:/Punch/i,build:r=>{buildSkel(r,{bone:0xc8d8c0,eye:0x39ff9a,armor:0});if(r.rh)sword(r.rh,0x9ad0b0,.7)}},
 golem:{file:'brute',h:1.15,tint:0xb8c0a8,emis:0x103020,atk:/Punch/i,walkOnly:1,build:r=>{const rib=restGroup(r.m,'Spine2',[0,-.1,.05]);if(rib)for(let k=0;k<4;k++)mk(rib,torG(.5,.06,Math.PI),M(0xe8e0cc,'bone'),0,-k*.08,0,.5,.5,.4,Math.PI/2,0,Math.PI);hornPair(r.head,0xe8e0cc,.4,.07,.03);for(const s of [-1,1])addGlow(r.head,0x39ff9a,.2,s*.033,-.02,.1)}}};
function monsterExtras(k,r){const m=r.m;
 if(k==='ghoul'){for(const hn of [r.rh,r.lh])if(hn)for(let q=-1;q<=1;q++){const c=new THREE.Group();c.position.set(q*.025,-.1,.03);c.rotation.x=.6;hn.add(c);mk(c,coneG(.5,1,5),M(0x1a1410,'bone',{ro:.4}),0,-.06,0,.018,.14,.018,Math.PI,0,0)}
  for(const [b,n] of [['Spine1',3],['Spine2',3]]){const g=restGroup(m,b,[0,0,-.12]);if(g)for(let q=0;q<n;q++)mk(g,coneG(.5,1,5),M(0x3a3424,'bone'),0,q*.06,0,.035,.12,.035,-1.1,0,0)}}
 if(k==='cultist'){const sp=restGroup(m,'Spine2',[0,-.05,.13]);if(sp){mk(sp,DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT.rune,color:0xff5010,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}),0,0,0,.11,.11,.11);addGlow(sp,0xff5010,.45,0,0,.02)}
  mk(r.head,GEO.sph,M(0xd8ccb0,'bone'),0,-.02,.085,.17,.17,.09);for(const s of [-1,1]){mk(r.head,GEO.sph,M(0x080404),s*.035,0,.125,.035,.025,.02);addGlow(r.head,0xff7010,.14,s*.035,0,.135)}}
 if(k==='brute'||k==='boss'){const hm=M(k==='boss'?0x2a2222:0x5a544c,'metal',{ro:.55});mk(r.head,capG(.5,Math.PI*.5),hm,0,.04,-.01,.25,.25,.28);mk(r.head,torG(.5,.06),hm,0,.04,0,.25,.25,.28,Math.PI/2,0,0);
  const ls=restGroup(m,'LeftArm',[-.02,.07,0]);if(ls){for(let q=0;q<3;q++)mk(ls,capG(.5,Math.PI/2),hm,-q*.03,-q*.07,0,.34-q*.03,.24,.32-q*.03,0,0,.4);for(let q=0;q<3;q++)mk(ls,coneG(.5,1,6),M(0x8a8a8a,'metal'),-.06,.08,-.08+q*.08,.04,.16,.04,0,0,.5)}
  const ch=restGroup(m,'Spine2',[0,-.05,.02]);if(ch){for(let q=0;q<12;q++){const t=q/11,x=-.2+t*.4,y=.15-t*.35;mk(ch,torG(.5,.22),M(0x6a6a68,'metal'),x,y,.16+Math.sin(t*3.14)*.04,.05,.07,.05,0,q%2?Math.PI/2:0,.9)}}}}
function makeSceneEnv(){try{const pm=new THREE.PMREMGenerator(R);const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.BoxGeometry(20,10,20),new THREE.MeshBasicMaterial({color:0x080604,side:THREE.BackSide})));
 const lamp=(c,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);es.add(m)};
 lamp(new THREE.Color(2.6,1.3,.5),-9.6,2,0,.2,2.5,5);lamp(new THREE.Color(2.2,1.1,.4),6,2,-9.6,4,2,.2);lamp(new THREE.Color(.35,.45,.8),0,4.9,0,10,.1,10);lamp(new THREE.Color(1.6,.6,.25),9.6,1,4,.2,1.5,4);
 scene.environment=pm.fromScene(es,.04).texture}catch(e){}}


/* equipped gear shown on the hero */
function dressHero(r){if(!r||!r.gl||!H)return;for(const g of r.gear||[])g.parent&&g.parent.remove(g);r.gear=[];const w=H.eq.weapon,hm=H.eq.helm;
 r.m.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)){if(/Blade steel|Brass|Grip leather/.test(o.material.name))o.visible=!w;if(/^Hair$/.test(o.material.name))o.visible=!hm||(H.look&&H.look.helm===1)}});
 if(w){const k=wkOf(w),it=itemModel(w),g=new THREE.Group();g.add(it);it.scale.setScalar(k==='sword'?(H.cls==='rogue'?.52:H.cls==='barb'?.68:.78):k==='bow'?.82:.85);if(H.cls==='rogue'&&k==='sword'&&r.lh){const g2=new THREE.Group();const i2=itemModel(w);i2.scale.setScalar(.52);g2.add(i2);g2.rotation.x=Math.PI/2+.2;g2.position.set(0,-.06,.02);r.lh.add(g2);r.gear.push(g2)}
  if(k==='sword'&&r.rh){g.rotation.x=Math.PI/2+.2;g.position.set(0,-.06,.02);r.rh.add(g)}
  else if(k==='bow'&&r.lh){g.position.set(0,-.08,.04);r.lh.add(g)}
  else if(r.rh){g.position.set(0,-.05,.02);if(k==='staff')g.position.y=-.35;r.rh.add(g)}r.gear.push(g)}
 if(hm&&r.head&&!(H.look&&H.look.helm===1)){const g=itemModel(hm,true);g.scale.setScalar(.47);g.position.set(0,.035,-.01);r.head.add(g);r.gear.push(g)}
 for(const g of r.gear)g.traverse(o=>{if(o.isMesh)o.castShadow=true});applyLook(r,H.look)}
/* live 3D hero in the inventory */
const DOLL={r:null,sc:null,cam:null,ch:null,cv:null,rot:.35,drag:null,key:'',w:0,h:0};
function dollInit(){if(DOLL.r)return true;try{DOLL.cv=document.createElement('canvas');DOLL.r=new THREE.WebGLRenderer({canvas:DOLL.cv,alpha:true,antialias:true})}catch(e){DOLL.r=null;return false}
 const r=DOLL.r;r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 const sc=DOLL.sc=new THREE.Scene();if(THREE.RoomEnvironment){try{sc.environment=new THREE.PMREMGenerator(r).fromScene(new THREE.RoomEnvironment(),.04).texture}catch(e){}}
 sc.add(new THREE.HemisphereLight(0xffe8d0,0x1a1010,.35));const k=new THREE.DirectionalLight(0xffe0c0,2.2);k.position.set(2,4,3);k.castShadow=true;k.shadow.mapSize.set(1024,1024);const kc=k.shadow.camera;kc.left=kc.bottom=-2;kc.right=kc.top=2;
 const rim=new THREE.DirectionalLight(0xff8a40,3);rim.position.set(-2.5,2.5,-3);const fill=new THREE.DirectionalLight(0x6a88ff,.8);fill.position.set(-3,1,2);sc.add(k,rim,fill);
 const fl=new THREE.Mesh(new THREE.CircleGeometry(1.2,40),new THREE.MeshStandardMaterial({color:0x1a120c,roughness:.9}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
 const ring=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT.rune,color:0xff7a30,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.01;ring.scale.setScalar(1.1);sc.add(ring);DOLL.ring=ring;
 DOLL.cam=new THREE.PerspectiveCamera(26,.5,.1,50);
 DOLL.cv.style.cursor='grab';DOLL.cv.style.touchAction='none';DOLL.cv.title='Ziehen zum Drehen';
 DOLL.cv.addEventListener('pointerdown',e=>{DOLL.drag=e.clientX;DOLL.cv.setPointerCapture(e.pointerId)});DOLL.cv.addEventListener('pointermove',e=>{if(DOLL.drag!=null){DOLL.rot+=(e.clientX-DOLL.drag)*.012;DOLL.drag=e.clientX}});
 const up=()=>{DOLL.drag=null};DOLL.cv.addEventListener('pointerup',up);DOLL.cv.addEventListener('pointercancel',up);return true}
function dollFrame(t){if(!H||$('pChar').classList.contains('hidden')||charTab!=='eq'&&charTab!=='lk')return;const fig=document.querySelector('#charBody .fig');if(!fig||!GL.c[glf(H.cls)]||!dollInit())return;
 if(DOLL.cv.parentNode!==fig){fig.textContent='';fig.appendChild(DOLL.cv);DOLL.w=0}
 const key=H.cls+'|'+(H.eq.weapon?H.eq.weapon.id:'')+'|'+(H.eq.helm?H.eq.helm.id:'')+JSON.stringify(H.look||{});if(DOLL.key!==key||!DOLL.ch){DOLL.key=key;if(DOLL.ch)DOLL.sc.remove(DOLL.ch.root);DOLL.ch=glChar(H.cls);dressHero(DOLL.ch);DOLL.ch.root.traverse(o=>{if(o.isMesh)o.castShadow=true});DOLL.sc.add(DOLL.ch.root)}
 const w=fig.clientWidth,h=fig.clientHeight;if(w<10||h<10)return;if(DOLL.w!==w||DOLL.h!==h){DOLL.w=w;DOLL.h=h;DOLL.r.setSize(w,h,false);DOLL.cv.style.width=w+'px';DOLL.cv.style.height=h+'px';DOLL.cam.aspect=w/h;DOLL.cam.updateProjectionMatrix()}
 DOLL.ch.root.rotation.y=DOLL.rot+(DOLL.drag==null?Math.sin(t*.35)*.12:0);DOLL.ring.rotation.z=t*.2;animGL(DOLL.ch,t,0,0);DOLL.cam.position.set(0,1.25,6.6);DOLL.cam.lookAt(0,.98,0);DOLL.r.render(DOLL.sc,DOLL.cam)}
function makeMinion(golem){const gk=golem?'golem':'skelM';const gr=GL.c[GLX[gk].file]&&glChar(gk);if(gr)return gr;return makeMinionP(golem)}
function makeMinionP(golem){const r=humanoid(golem?{skel:0,bulk:1.5,skin:0xd8d2c0,skinTorso:1,skinArms:1,skinLegs:1,ribs:0xe8e0cc,eye:0x39ff9a,paul:0xe8e0cc,paulK:'bone',paulSpike:0xe8e0cc,horns:0xe8e0cc,hornLen:.3}:{skel:1,skin:0xc8d8c0,eye:0x39ff9a});
 if(!golem)sword(r.rh,0x9ad0b0,.7);r.root.scale.setScalar(golem?1.25:.9);return r}
function animRig(r,t,mv,atk){if(r.gl)return animGL(r,t,mv,atk);const w=t*9,s=Math.sin(w)*mv;
 r.ll.rotation.x=-s*.62;r.rl.rotation.x=s*.62;r.lk.rotation.x=mv*(.12+.85*Math.max(0,Math.sin(w+1.4)));r.rk.rotation.x=mv*(.12+.85*Math.max(0,Math.sin(w+1.4+Math.PI)));
 r.la.rotation.set(s*.5,0,-.1);r.le.rotation.x=-.25-mv*.25;r.body.position.y=-Math.abs(Math.cos(w))*.045*mv;
 const br=Math.sin(t*2.2)*.02;r.spine.rotation.x=r.hunch+br+mv*.07;r.head.rotation.x=-r.hunch*.7-br;
 if(atk>0){const a=Math.sin(Math.min(1,atk)*Math.PI);r.ra.rotation.set(-2.3*a,0,.1+a*.3);r.re.rotation.x=-.3-.7*a;r.spine.rotation.y=.45*a-.15;r.la.rotation.x=-.6*a}
 else{r.ra.rotation.set(-s*.5,0,.1);r.re.rotation.x=-.3-mv*.25;r.spine.rotation.y=s*.06}
 r.head.rotation.y=-r.spine.rotation.y*.6;
 for(let i=0;i<r.cape.length;i++)r.cape[i].rotation.x=(i?.06:.12)+mv*(i?.18:.32)+Math.sin(t*4+i*1.3)*.04;
 for(let i=0;i<r.wings.length;i++)r.wings[i].rotation.y=(i?-1:1)*(.35+Math.sin(t*2.5)*.25)}

/* ================= VFX v2: particles, trails, decals, debris, lights ================= */
const FXT={};
FXT.spark=ctex(64,16,g=>{const gr=g.createLinearGradient(0,0,64,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.75,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,1)');g.fillStyle=gr;g.beginPath();g.ellipse(32,8,31,5,0,0,7);g.fill()});
FXT.smoke=ctex(128,128,g=>{for(let i=0;i<28;i++){const x=64+(R1()-.5)*52,y=64+(R1()-.5)*52,r=14+R1()*26;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.22)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}});
FXT.flame=ctex(64,64,g=>{const gr=g.createRadialGradient(32,42,0,32,38,30);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(32,1);g.quadraticCurveTo(60,42,32,63);g.quadraticCurveTo(4,42,32,1);g.fill()});
FXT.ring=ctex(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.7,'rgba(255,255,255,0)');gr.addColorStop(.88,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)});
FXT.rune=ctex(256,256,g=>{g.translate(128,128);g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=4;for(const r of [120,98,40]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}g.lineWidth=2.5;
 for(let k=0;k<5;k++){g.beginPath();for(let q=0;q<=5;q++){const a=(k+q*2)/5*Math.PI*2-Math.PI/2;q?g.lineTo(Math.cos(a)*98,Math.sin(a)*98):g.moveTo(Math.cos(a)*98,Math.sin(a)*98)}g.stroke()}
 for(let k=0;k<20;k++){g.save();g.rotate(k/20*Math.PI*2);g.translate(0,-109);g.beginPath();const t=k%4;g.moveTo(-5,-6);g.lineTo(t?5:-5,6);if(t>1){g.moveTo(5,-6);g.lineTo(-5,6)}if(t===3){g.moveTo(0,-7);g.lineTo(0,7)}g.stroke();g.restore()}});
FXT.crack=ctex(256,256,g=>{g.translate(128,128);g.strokeStyle='rgba(0,0,0,.85)';g.lineCap='round';const br=(x,y,a,l,w,d)=>{if(d>4||l<6)return;const nx=x+Math.cos(a)*l,ny=y+Math.sin(a)*l;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();br(nx,ny,a+(R1()-.5)*.8,l*.7,w*.7,d+1);if(R1()<.5)br(nx,ny,a+(R1()-.5)*1.6,l*.5,w*.6,d+1)};for(let k=0;k<9;k++)br(0,0,k/9*6.28+R1()*.3,30+R1()*20,6,0);
 const gr=g.createRadialGradient(0,0,0,0,0,40);gr.addColorStop(0,'rgba(0,0,0,.7)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-60,-60,120,120)});
FXT.scorch=ctex(128,128,g=>{for(let i=0;i<14;i++){const x=64+(R1()-.5)*40,y=64+(R1()-.5)*40,r=20+R1()*30;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(10,5,2,.55)');gr.addColorStop(1,'rgba(10,5,2,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}});
FXT.frost=ctex(128,128,g=>{g.translate(64,64);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;for(let k=0;k<12;k++){g.save();g.rotate(k/12*6.28+R1()*.2);const l=40+R1()*20;g.beginPath();g.moveTo(0,0);g.lineTo(0,-l);for(let q=1;q<4;q++){g.moveTo(0,-l*q/4);g.lineTo(8,-l*q/4-8);g.moveTo(0,-l*q/4);g.lineTo(-8,-l*q/4-8)}g.stroke();g.restore()}
 const gr=g.createRadialGradient(0,0,0,0,0,60);gr.addColorStop(0,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(-64,-64,128,128)});
FXT.splat=ctex(128,128,g=>{for(let i=0;i<16;i++){const a=R1()*6.28,d=R1()*R1()*44,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,r=5+R1()*16*(1-d/50);g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x,y,Math.max(2,r),0,7);g.fill()}});
const DECAL_GEO=new THREE.CircleGeometry(1,40);const disc=DECAL_GEO;

const PA=[],PN=[];
function mkPool(arr,n,blend){for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,blending:blend,depthWrite:false,transparent:true,toneMapped:false}));s.visible=false;s.frustumCulled=false;scene.add(s);arr.push({s,l:0})}}
mkPool(PA,760,THREE.AdditiveBlending);mkPool(PN,280,THREE.NormalBlending);
let pai=0,pni=0;const C1=new THREE.Color(),C2=new THREE.Color(),_pv=new THREE.Vector3(),_pv2=new THREE.Vector3();
function emit(o){const add=o.add!==false,arr=add?PA:PN;const n=o.n||1;for(let k=0;k<n;k++){const p=add?arr[pai=(pai+1)%arr.length]:arr[pni=(pni+1)%arr.length];
 const sp=o.spd??1;let vx,vy,vz;if(o.dir){const d=o.dir,j=o.jit??.35,m=sp*(.55+R1()*.45);vx=(d[0]+(R1()-.5)*j)*m;vy=(d[1]+(R1()-.5)*j)*m;vz=(d[2]+(R1()-.5)*j)*m}
 else{const a=R1()*6.283,e=o.flat?0:(R1()*.85+.15)*(o.up??1),h=Math.sqrt(Math.max(0,1-e*e)),m=sp*(.3+R1()*.7);vx=Math.cos(a)*h*m;vz=Math.sin(a)*h*m;vy=e*m}
 const r=o.r||0,a2=R1()*6.283,rr=o.ring?r:r*Math.sqrt(R1());p.x=o.x+Math.cos(a2)*rr+(R1()-.5)*(o.jx??.15);p.y=o.y+(R1()-.5)*(o.jy??.1);p.z=o.z+Math.sin(a2)*rr+(R1()-.5)*(o.jx??.15);
 if(o.swirl){const t=o.swirl;vx+=-Math.sin(a2)*t;vz+=Math.cos(a2)*t}if(o.inward){vx=-(p.x-o.x)*o.inward;vz=-(p.z-o.z)*o.inward}
 p.vx=vx;p.vy=vy;p.vz=vz;p.l=p.m=(o.life||.6)*(.65+R1()*.6);p.sz=(o.size||.5)*(.7+R1()*.6);p.gr=o.grow||0;p.g=o.grav||0;p.dr=o.drag??.93;p.st=!!o.streak;p.c1=o.col??0xffffff;p.c2=o.col2??p.c1;p.al=o.alpha??1;p.spin=o.spin?(R1()-.5)*o.spin:0;p.sw=o.sw||.2;p.asp=o.asp||1;p.spl=o.splat?(o.splc??p.c2):-1;
 const mt=p.s.material;mt.map=FXT[o.tex]||glowTex;mt.rotation=o.tex==='smoke'||o.tex==='flame'?R1()*(o.tex==='flame'?.4:6.28):0;if(o.tex==='flame')mt.rotation-=.2;if(o.rot!=null)mt.rotation=o.rot;p.s.visible=true}}
function puff(x,y,z,col,n,spd,size,life,up=1){emit({x,y,z,col,n,spd,size,life,up})}
function updParts(arr,dt){for(const p of arr){if(p.l<=0)continue;p.l-=dt;if(p.l<=0){p.s.visible=false;continue}const dr=Math.pow(p.dr,dt*60);p.vx*=dr;p.vz*=dr;p.vy=p.vy*dr-p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
 if(p.g>0&&p.y<.03){if(p.spl>=0){if(DEC.length<160)decal(p.x,p.z,.1+R1()*.25*p.sz+.05,'splat',p.spl,8,{op:.85,fin:.02});p.spl=-1;p.l=Math.min(p.l,.04)}p.y=.03;p.vy*=-.25;p.vx*=.5;p.vz*=.5}const f=p.l/p.m,age=1-f;p.s.position.set(p.x,p.y,p.z);C1.setHex(p.c1);if(p.c2!==p.c1){C2.setHex(p.c2);C1.lerp(C2,age)}p.s.material.color.copy(C1);
 const sz=p.sz*(1+p.gr*age);p.s.material.opacity=p.al*Math.min(1,f*2.2)*Math.min(1,age*14+.25);
 if(p.st){_pv.set(p.x,p.y,p.z).project(cam);_pv2.set(p.x+p.vx*.02,p.y+p.vy*.02,p.z+p.vz*.02).project(cam);p.s.material.rotation=Math.atan2(_pv2.y-_pv.y,(_pv2.x-_pv.x)*cam.aspect);const v=Math.hypot(p.vx,p.vy,p.vz);p.s.scale.set(sz*(1+v*.14),sz*p.sw,1)}
 else{if(p.spin)p.s.material.rotation+=p.spin*dt;p.s.scale.set(sz,sz*p.asp,1)}}}
function updParticles(dt){if(typeof updPillar==='function')updPillar(dt);updParts(PA,dt);updParts(PN,dt);updFlash(dt);updDecals(dt);updDebris(dt);updTrails(dt);updSlashes(dt);updSpikes(dt);updBeams(dt)}

/* light flashes */
const FL=[];for(let i=0;i<4;i++){const l=new THREE.PointLight(0xffffff,0,10,2);scene.add(l);FL.push({l,t:0,m:1,i:0})}let fli=0;
function flash(x,y,z,col,int=3,dist=10,dur=.35){const f=FL[fli=(fli+1)%FL.length];f.l.color.setHex(col);f.l.position.set(x,y,z);f.l.distance=dist;f.t=f.m=dur;f.i=int}
function updFlash(dt){for(const f of FL){if(f.t>0){f.t-=dt;f.l.intensity=f.i*Math.max(0,f.t/f.m)}else if(f.l.intensity)f.l.intensity=0}}

/* decals */
const DEC=[];
function decal(x,z,size,tex,col,life=4,o={}){const m=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT[tex]||decalTex,color:col,transparent:true,depthWrite:false,blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending,toneMapped:false,opacity:0}));
 m.rotation.x=-Math.PI/2;m.rotation.z=o.rot??R1()*6.28;m.position.set(x,(o.y??.035)+(DEC.length%10)*.002,z);m.scale.setScalar(size);m.renderOrder=2;scene.add(m);const d={m,t:0,life,op:o.op??1,spin:o.spin||0,grow:o.grow||0,s0:size,fin:o.fin??.08,follow:o.follow};DEC.push(d);return d}
function updDecals(dt){for(let i=DEC.length-1;i>=0;i--){const d=DEC[i];d.t+=dt;const f=d.t/d.life;if(f>=1){scene.remove(d.m);d.m.material.dispose();DEC.splice(i,1);continue}
 d.m.material.opacity=d.op*(f<d.fin?f/d.fin:f>.7?(1-f)/.3:1);if(d.spin)d.m.rotation.z+=d.spin*dt;if(d.grow)d.m.scale.setScalar(d.s0*(1+d.grow*Math.min(1,f*3.5)));if(d.follow){d.m.position.x=P.x;d.m.position.z=P.z}}}
function shock(x,z,r,col,dur=.45,y){if(r>=3)decal(x,z,.4,'burst',col,dur*.85,{add:1,grow:r*1.15/.4-1,y,fin:.01,op:.85,rot:R1()*6.28});return decal(x,z,.3,'ring',col,dur,{add:1,grow:r/.3-1,y,fin:.01})}
function ringFx(x,z,r,col,dur=.45,y){shock(x,z,r,col,dur,y)}

/* debris */
const DB=[],DBG={rock:new THREE.DodecahedronGeometry(1,0),shard:new THREE.OctahedronGeometry(1,0),chip:new THREE.BoxGeometry(1,1,1),spike:new THREE.ConeGeometry(.5,1,5)};
function debris(x,y,z,n,kind,col,spd=5,size=.12,life=1.4,o={}){for(let k=0;k<n;k++){let d=DB.find(q=>q.l<=0);if(!d){if(DB.length>=90)d=DB[(R1()*90)|0];else{d={m:new THREE.Mesh(DBG.rock,M(0xffffff)),l:0};d.m.castShadow=true;scene.add(d.m);DB.push(d)}}
 d.m.geometry=DBG[kind]||DBG.rock;d.m.material=kind==='shard'?ICEM:o.e?M(col,'plain',{e:o.e,ei:2}):M(col,kind==='chip'&&col===0xe8e0cc?'bone':'bone',{ro:.9});
 const a=R1()*6.28,v=spd*(.35+R1()*.65);d.vx=Math.cos(a)*v;d.vz=Math.sin(a)*v;d.vy=(o.vy??3)+R1()*spd*.8;d.x=x;d.y=y;d.z=z;d.l=d.mx=life*(.7+R1()*.5);d.sz=size*(.6+R1()*.8);d.rx=(R1()-.5)*14;d.ry=(R1()-.5)*14;d.m.visible=true;d.m.scale.setScalar(d.sz)}}
const ICEM=new THREE.MeshStandardMaterial({color:0xbfe8ff,emissive:0x2a7ab0,emissiveIntensity:.7,roughness:.08,metalness:.1,transparent:true,opacity:.88});
function updDebris(dt){for(const d of DB){if(d.l<=0)continue;d.l-=dt;if(d.l<=0){d.m.visible=false;continue}d.vy-=20*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;if(d.y<d.sz*.5){d.y=d.sz*.5;d.vy*=-.32;d.vx*=.55;d.vz*=.55;d.rx*=.5;d.ry*=.5}
 d.m.position.set(d.x,d.y,d.z);d.m.rotation.x+=d.rx*dt;d.m.rotation.y+=d.ry*dt;d.m.scale.setScalar(d.sz*Math.min(1,d.l/d.mx*3))}}

/* ribbon trails */
const TRL=[];
class Trail{constructor(col,w,n,y){this.n=n;this.pts=[];this.w=w;this.c=new THREE.Color(col);this.dead=0;const g=new THREE.BufferGeometry();this.pos=new Float32Array(n*6);this.cl=new Float32Array(n*6);
 g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));g.setAttribute('color',new THREE.BufferAttribute(this.cl,3));const idx=[];for(let i=0;i<n-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(idx);
 this.mesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));this.mesh.frustumCulled=false;scene.add(this.mesh);TRL.push(this)}
 push(x,y,z){this.pts.unshift([x,y,z]);if(this.pts.length>this.n)this.pts.pop();this.build()}
 build(){const P=this.pts,n=this.n,L=P.length;if(!L)return;for(let i=0;i<n;i++){const p=P[Math.min(i,L-1)],q=P[Math.min(i+1,L-1)],o=P[Math.max(0,Math.min(i,L-1)-1)];let dx=o[0]-q[0],dz=o[2]-q[2];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
  const f=i<L?1-i/(n-1):0,w=this.w*(.25+.75*f);this.pos.set([p[0]-dz*w,p[1],p[2]+dx*w,p[0]+dz*w,p[1],p[2]-dx*w],i*6);const c=f*f*(this.dead?Math.max(0,1-this.dead*3):1);
  this.cl.set([this.c.r*c,this.c.g*c,this.c.b*c,this.c.r*c,this.c.g*c,this.c.b*c],i*6)}this.mesh.geometry.attributes.position.needsUpdate=true;this.mesh.geometry.attributes.color.needsUpdate=true}
 kill(){this.dead=1e-4}}
function updTrails(dt){for(let i=TRL.length-1;i>=0;i--){const t=TRL[i];if(!t.dead)continue;t.dead+=dt;if(t.pts.length>1)t.pts.pop();t.build();if(t.dead>.35||t.pts.length<=1){scene.remove(t.mesh);t.mesh.geometry.dispose();t.mesh.material.dispose();TRL.splice(i,1)}}}

/* slash arcs */
const SLA=[];
function slashArc(x,z,ang,arc,r,col,o={}){const w=o.w||.9,seg=30;const ts=o.vert?-.25:Math.PI/2-ang-arc/2;const g=new THREE.RingGeometry(Math.max(.05,r-w),r,seg,1,ts,arc);const pos=g.attributes.position,n=pos.count,cl=new Float32Array(n*3),c=new THREE.Color(col);
 for(let i=0;i<n;i++){const px=pos.getX(i),py=pos.getY(i);let th=Math.atan2(py,px)-ts;while(th<0)th+=6.283;while(th>6.283)th-=6.283;let fa=Math.min(1,th/arc);if(o.vert)fa=1-fa;const fr=Math.max(0,(Math.hypot(px,py)-(r-w))/w);const k=Math.pow(fa,2.2)*Math.pow(fr,2.4)*1.8;cl.set([c.r*k,c.g*k,c.b*k],i*3)}
 g.setAttribute('color',new THREE.BufferAttribute(cl,3));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));
 const grp=new THREE.Group();grp.add(m);if(o.vert){grp.position.set(x+Math.sin(ang)*.3,1.35,z+Math.cos(ang)*.3);grp.rotation.y=ang-Math.PI/2}else{m.rotation.x=Math.PI/2;grp.position.set(x,o.y??1.05,z);grp.rotation.z=(R1()-.5)*.35;grp.rotation.x=(R1()-.5)*.2}
 scene.add(grp);g.setDrawRange(0,0);SLA.push({grp,g,m,t:0,dur:o.dur||.3,sweep:o.sweep||.09,seg,col,x,z,ang,arc,r,ts,vert:o.vert,sp:o.sparks??1})}
function updSlashes(dt){for(let i=SLA.length-1;i>=0;i--){const s=SLA[i];s.t+=dt;const p=Math.min(1,s.t/s.sweep);s.g.setDrawRange(0,Math.ceil(p*s.seg)*6);
 if(p<1&&s.sp){const th=s.ts+s.arc*(s.vert?1-p:p);let px,py,pz;if(s.vert){const lx=Math.cos(th)*s.r,ly=Math.sin(th)*s.r;px=s.x+Math.sin(s.ang)*(.3+lx);pz=s.z+Math.cos(s.ang)*(.3+lx);py=1.35+ly}else{px=s.x+Math.cos(th)*s.r;pz=s.z+Math.sin(th)*s.r;py=1.05}
  emit({x:px,y:Math.max(.1,py),z:pz,col:0xfff2d0,col2:s.col,n:2,spd:4,size:.35,life:.25,streak:1,grav:6})}
 const f=s.t/s.dur;s.m.material.opacity=f<.35?1:Math.max(0,1-(f-.35)/.65);if(f>=1){scene.remove(s.grp);s.g.dispose();s.m.material.dispose();SLA.splice(i,1)}}}

/* ice / blood spikes erupting from the ground */
const SPK=[];
function spikeRing(x,z,r,n,kind){const mat=kind==='blood'?M(0x6a0606,'plain',{e:0x400000,ei:1,ro:.25}):ICEM;for(let k=0;k<n;k++){const a=k/n*6.283+R1()*.2,rr=r*(.35+R1()*.65);const m=new THREE.Mesh(DBG.spike,mat);const h=.6+R1()*.9;
 m.position.set(x+Math.cos(a)*rr,0,z+Math.sin(a)*rr);m.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);m.castShadow=true;m.scale.set(.25+R1()*.15,.01,.25+R1()*.15);scene.add(m);SPK.push({m,h,t:-rr/r*.18,life:.9+R1()*.3,kind})}}
function updSpikes(dt){for(let i=SPK.length-1;i>=0;i--){const s=SPK[i];s.t+=dt;if(s.t<0)continue;const up=Math.min(1,s.t/.09);s.m.scale.y=s.h*up;s.m.position.y=s.h*up*.45;
 if(s.t>s.life){if(s.kind!=='blood')debris(s.m.position.x,.4,s.m.position.z,2,'shard',0xbfe8ff,3,.08,.8);else emit({x:s.m.position.x,y:.4,z:s.m.position.z,col:0x7a0a0a,n:3,add:false,spd:2,size:.3,life:.6,grav:6,tex:'smoke'});scene.remove(s.m);SPK.splice(i,1)}}}

/* ================= VFX v3: sharp Diablo-style hit effects ================= */
FXT.star=ctex(128,128,g=>{g.translate(64,64);g.globalCompositeOperation='lighter';
 const spike=(a,l,w)=>{g.save();g.rotate(a);const gr=g.createLinearGradient(0,0,l,0);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(0,-w);g.lineTo(l,0);g.lineTo(0,w);g.closePath();g.fill();g.restore()};
 for(let k=0;k<4;k++)spike(k*Math.PI/2+.1,62,4.5);for(let k=0;k<4;k++)spike(k*Math.PI/2+Math.PI/4+.1,38,3);for(let k=0;k<10;k++)spike(R1()*6.28,14+R1()*20,1.6);
 const gr=g.createRadialGradient(0,0,0,0,0,20);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(-20,-20,40,40)});
FXT.slash2=ctex(256,64,g=>{g.shadowColor='#fff';g.shadowBlur=10;const gr=g.createLinearGradient(0,0,256,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.25,'rgba(255,255,255,.75)');gr.addColorStop(.6,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.beginPath();g.moveTo(6,36);g.quadraticCurveTo(128,4,250,30);g.quadraticCurveTo(128,22,6,36);g.fill();g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.moveTo(60,27);g.quadraticCurveTo(140,12,230,29);g.quadraticCurveTo(140,18,60,27);g.fill()});
FXT.drop=ctex(64,16,g=>{const gr=g.createLinearGradient(0,0,64,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.6,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,1)');g.fillStyle=gr;g.beginPath();g.moveTo(2,8);g.quadraticCurveTo(40,2,52,2.5);g.arc(54,8,5.5,-Math.PI/2,Math.PI/2);g.quadraticCurveTo(40,14,2,8);g.fill()});
FXT.ember=ctex(32,32,g=>{const gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.28,'rgba(255,255,255,.95)');gr.addColorStop(.45,'rgba(255,255,255,.25)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,32,32)});
FXT.flame2=ctex(128,128,g=>{g.globalCompositeOperation='lighter';for(let k=0;k<6;k++){g.save();g.translate(64+(R1()-.5)*36,96);g.rotate((R1()-.5)*.7);const h=50+R1()*40,w=12+R1()*12;
 const gr=g.createLinearGradient(0,0,0,-h);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(.5,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(-w,0);g.bezierCurveTo(-w,-h*.5,w*.4,-h*.6,(R1()-.5)*12,-h);g.bezierCurveTo(-w*.2,-h*.5,w*1.3,-h*.4,w,0);g.quadraticCurveTo(0,w*.8,-w,0);g.fill();g.restore()}
 const gr=g.createRadialGradient(64,92,0,64,92,34);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,40,128,88)});
FXT.burst=ctex(256,256,g=>{g.translate(128,128);g.globalCompositeOperation='lighter';for(let k=0;k<46;k++){const a=R1()*6.28,r0=26+R1()*30,r1=80+R1()*46,w=1+R1()*3;g.save();g.rotate(a);const gr=g.createLinearGradient(r0,0,r1,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.4,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(r0,-w);g.lineTo(r1,0);g.lineTo(r0,w);g.fill();g.restore()}});
FXT.crackW=ctex(256,256,g=>{g.translate(128,128);g.strokeStyle='#fff';g.lineCap='round';g.shadowColor='#fff';g.shadowBlur=6;const br=(x,y,a,l,w,d)=>{if(d>4||l<6)return;const nx=x+Math.cos(a)*l,ny=y+Math.sin(a)*l;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();br(nx,ny,a+(R1()-.5)*.8,l*.7,w*.7,d+1);if(R1()<.5)br(nx,ny,a+(R1()-.5)*1.6,l*.5,w*.6,d+1)};for(let k=0;k<8;k++)br(0,0,k/8*6.28+R1()*.3,26+R1()*22,4.5,0)});
FXT.wisp=ctex(64,16,g=>{const gr=g.createLinearGradient(0,0,64,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.85,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,1)');g.strokeStyle=gr;g.lineWidth=3;g.lineCap='round';g.beginPath();for(let x=2;x<=60;x+=2){const y=8+Math.sin(x*.25)*4*(1-x/64);x>2?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(58,8,4,0,7);g.fill()});
FXT.beamT=ctex(16,128,g=>{const gr=g.createLinearGradient(0,128,0,0);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,16,128)});
/* comet sprites for projectiles: head at the bottom, tail upwards */
function cometTex(kind){return ctex(64,256,g=>{g.globalCompositeOperation='lighter';
 if(kind==='F'){for(let i=0;i<46;i++){const f=i/46,y=214-f*200,r=24*(1-f)+3,x=32+(R1()-.5)*f*26;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,255,255,${.5*(1-f)+.05})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}}
 else if(kind==='S'){for(let s=0;s<3;s++){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=5-s;g.beginPath();for(let y=214;y>10;y-=4){const f=(214-y)/204,x=32+Math.sin(y*.06+s*2.1)*f*16;y===214?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}
  const gr=g.createLinearGradient(0,214,0,20);gr.addColorStop(0,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(14,214);g.lineTo(32,20);g.lineTo(50,214);g.fill()}
 else{const gr=g.createLinearGradient(0,214,0,30);gr.addColorStop(0,'rgba(255,255,255,.65)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(18,214);g.lineTo(32,30);g.lineTo(46,214);g.fill();
  g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;for(let s=0;s<3;s++){g.beginPath();let x=32;g.moveTo(x,212);for(let y=200;y>40+s*30;y-=12){x=32+(R1()-.5)*(214-y)*.16;g.lineTo(x,y)}g.stroke()}}
 const hd=g.createRadialGradient(32,214,0,32,214,28);hd.addColorStop(0,'rgba(255,255,255,1)');hd.addColorStop(.35,'rgba(255,255,255,.85)');hd.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hd;g.fillRect(0,180,64,76)})}
FXT.cometF=cometTex('F');FXT.cometS=cometTex('S');FXT.cometE=cometTex('E');
const CMM={},CMG=new THREE.PlaneGeometry(1,1).translate(0,.34,0);
function comet(g,tex,col,len,w){const k=tex+col;const mt=CMM[k]||(CMM[k]=new THREE.MeshBasicMaterial({map:FXT[tex],color:col,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));
 const h=new THREE.Mesh(CMG,mt);h.rotation.x=-Math.PI/2;h.scale.set(w,len,1);const vg=new THREE.Group();vg.rotation.z=Math.PI/2;const v=new THREE.Mesh(CMG,mt);v.rotation.x=-Math.PI/2;v.scale.set(w,len,1);vg.add(v);g.add(h,vg);
 (g.userData.cm||(g.userData.cm=[])).push([h,v,w,len]);return h}

/* light beams (holy, level-ups, big hits) */
const BMS=[],BMG=new THREE.CylinderGeometry(1,1,1,16,1,true).translate(0,.5,0);
function beam(x,z,col,h,w,dur){const m=new THREE.Mesh(BMG,new THREE.MeshBasicMaterial({map:FXT.beamT,color:col,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));m.position.set(x,0,z);m.scale.set(w*.2,h,w*.2);scene.add(m);BMS.push({m,t:0,dur,w,h})}
function updBeams(dt){for(let i=BMS.length-1;i>=0;i--){const b=BMS[i];b.t+=dt;const f=b.t/b.dur;if(f>=1){scene.remove(b.m);b.m.material.dispose();BMS.splice(i,1);continue}const ww=b.w*(f<.15?f/.15:1-(f-.15)/.85*.8);b.m.scale.set(ww,b.h*(1+f*.2),ww);b.m.material.opacity=f<.15?1:1-(f-.15)/.85}}

/* hit-stop: a few frames of slow motion on heavy hits */
let HS=0,hsCd=0;function hitStop(t){if(hsCd>0)return;HS=Math.max(HS,t);hsCd=.22}

const ELC={phys:0xffc070,fire:0xff6a18,ice:0x8ad0ff,poison:0x9aff3a,soul:0x40ffb8,bone:0xf0eadc,holy:0xffd860,shadow:0x9a60ff,corpse:0x9aff40,blood:0xff1818};
function gore(t){if(!t||t.type===0)return null;return t.type===1?[0x241404,0x5a4210]:t.type===4?[0x5a0a02,0xff4a10]:[0x4a0303,0x9a0a0a]}
function hitCore(x,y,z,col,k,cut){emit({x,y,z,col:0xffffff,col2:col,n:1,spd:0,size:1.3*k+.6,life:.14,tex:'star',rot:R1()*6.28,jx:0,jy:0,grow:.4});
 if(cut)emit({x,y,z,col:0xffffff,col2:col,n:1,spd:0,size:2.1*k+.8,asp:.28,life:.17,tex:'slash2',rot:R1()*6.28,jx:0,jy:0,grow:.35})}
function spray(x,y,z,dx,dz,n,g,sp,k){emit({x,y,z,col:g[1],col2:g[0],n,add:false,dir:[dx,.6,dz],jit:1.2,spd:sp,size:.34,life:.9,grav:17,streak:1,sw:.42,tex:'drop',splat:1,splc:g[0],drag:.975});
 emit({x,y,z,col:g[1],col2:g[0],n:2,add:false,tex:'smoke',dir:[dx,.3,dz],spd:1.6,size:.6*k+.35,life:.45,grow:1.2,alpha:.6})}
function impact(x,y,z,el,k=1,tgt){let dx=x-P.x,dz=z-P.z;const dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;if(!tgt){dx=0;dz=0}
 const col=ELC[el]||ELC.phys,g=gore(tgt),skel=tgt&&tgt.type===0;
 hitCore(x,y,z,col,k,el==='phys'||el==='blood'||el==='bone'||el==='shadow');
 switch(el){
 case 'fire':emit({x,y:y-.2,z,col:0xffe8b0,col2:0xff2a00,n:(5*k|0)+2,spd:2.4*k,size:1.2*k+.4,life:.45,tex:'flame2',grow:.5,up:1.6,rot:0});
  emit({x,y,z,col:0xfff0c0,col2:0xff3a00,n:(14*k|0)+4,spd:7*k+2,size:.2,life:.8,streak:1,grav:-1.2,tex:'ember',sw:.45,drag:.95,up:1.3});
  emit({x,y:y+.4,z,col:0x2a2018,col2:0x0a0806,n:2,add:false,spd:.8,size:1.2*k+.5,life:1.2,tex:'smoke',grow:1.2,up:2,alpha:.55});
  if(k>=.9){decal(x,z,.9*k,'crackW',0xff5a10,1.1,{add:1,op:.95});decal(x,z,1*k,'scorch',0xffffff,5,{op:.7})}flash(x,y+.5,z,0xff6a18,2.4*k,7*k+2,.25);break;
 case 'ice':debris(x,y,z,(5*k|0)+2,'shard',0,5*k+1,.09*k+.04,.9);emit({x,y,z,col:0xffffff,col2:0x70c0ff,n:(10*k|0)+4,dir:[dx,.35,dz],jit:2.2,spd:9,size:.3,life:.3,streak:1,tex:'spark'});
  emit({x,y:y-.3,z,col:0xe0f4ff,n:3,add:false,tex:'smoke',spd:1.4,size:1.1*k+.5,life:.9,grow:1.2,alpha:.4});if(k>=.9)decal(x,z,1.1*k,'frost',0xd8f0ff,3,{op:.6});flash(x,y,z,0x80c8ff,1.8*k,6,.2);break;
 case 'poison':emit({x,y,z,col:0xd0ff60,col2:0x3a8a10,n:(8*k|0)+3,dir:[dx,.7,dz],jit:1.4,spd:6,size:.3,life:.8,grav:15,streak:1,sw:.42,tex:'drop',splat:1,splc:0x2a5a08});
  emit({x,y,z,col:0x7aff3a,col2:0x1a4a08,n:(4*k|0)+2,spd:1.2,size:1.1*k+.4,life:1,tex:'smoke',add:false,grow:1,alpha:.5});break;
 case 'soul':emit({x,y,z,col:0xd0fff0,col2:0x10a070,n:(8*k|0)+4,spd:4*k+1,size:.55,life:.6,tex:'wisp',streak:1,sw:.3,swirl:3,grav:-3,up:1.4});flash(x,y,z,0x40ffb0,1.6*k,6,.2);break;
 case 'bone':debris(x,y,z,(5*k|0)+2,'chip',0xe8e0cc,5,.07,.9);emit({x,y,z,col:0xffffff,col2:0xd8ccb0,n:(8*k|0)+3,dir:[dx,.3,dz],jit:1.6,spd:9,size:.3,life:.28,streak:1,tex:'spark'});
  emit({x,y:y-.3,z,col:0x7a7266,n:2,add:false,tex:'smoke',spd:1,size:.8,life:.7,grow:1,alpha:.35});break;
 case 'holy':beam(x,z,0xffe8a0,6+3*k,.45*k+.2,.4);emit({x,y,z,col:0xffffff,col2:0xffc840,n:(12*k|0)+4,spd:10*k+2,size:.4,life:.32,streak:1,tex:'spark',flat:1});flash(x,y,z,0xfff0c0,3*k,9,.25);break;
 case 'shadow':emit({x,y,z,col:0x2a1a3a,col2:0x05030a,n:3,spd:1.4,size:1.3*k+.5,life:.9,tex:'smoke',add:false,grow:1,alpha:.75});emit({x,y,z,col:0xd0b0ff,col2:0x5020a0,n:(8*k|0)+3,spd:5,size:.5,life:.5,tex:'wisp',streak:1,sw:.3,swirl:4,grav:-2});break;
 case 'corpse':emit({x,y,z,col:0xc0ff60,col2:0x204a10,n:(10*k|0)+3,spd:4*k,size:1.1*k,life:.6,tex:'flame2',grow:.8});debris(x,y,z,(6*k|0)+2,'chip',0xe8e0cc,6*k,.1,1.1);
  spray(x,y,z,0,0,(10*k|0)+4,[0x1a3a06,0x6ac020],8,k);emit({x,y,z,col:0x2a3a1a,n:4,add:false,spd:1.2,size:1.6*k,life:1.2,tex:'smoke',grow:1,alpha:.6});flash(x,y,z,0x9aff40,2.6*k,10,.3);break;
 case 'blood':emit({x,y,z,col:0xffffff,col2:0xff2020,n:(8*k|0)+3,dir:[dx,.3,dz],jit:1.6,spd:10,size:.3,life:.25,streak:1,tex:'spark'});spray(x,y,z,dx,dz,(12*k|0)+5,g||[0x4a0303,0xb00c0c],8,k);
  if(k>=1)decal(x,z,.8*k,'splat',0x3a0000,7,{op:.9});break;
 default:emit({x,y,z,col:0xffffff,col2:0xff9a30,n:(9*k|0)+3,dir:[dx,.45,dz],jit:1.7,spd:11*k+3,size:.3,life:.3,streak:1,grav:12,tex:'spark'});
  if(skel){debris(x,y,z,(3*k|0)+1,'chip',0xe8e0cc,4,.06,.8);emit({x,y:y-.2,z,col:0x6a6258,n:1,add:false,tex:'smoke',spd:1,size:.6,life:.5,grow:1,alpha:.3})}
  else if(g)spray(x,y,z,dx,dz,(7*k|0)+3,g,7,k)}
 if(tgt&&k>=.85)hitStop(.055)}
function deathFx(m){const x=m.x,z=m.z,s=m.size||1;let dx=x-P.x,dz=z-P.z;const dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;
 if(m.type===0){debris(x,1,z,14,'chip',0xe8e0cc,5,.1,1.5);emit({x,y:.5,z,col:0x6a6258,col2:0x3a342e,n:4,add:false,tex:'smoke',spd:1.6,size:1.1,life:1,grow:1.2,alpha:.35});
  emit({x,y:1.6,z,col:0xc0e8ff,col2:0x204060,n:3,spd:1,size:.7,life:1.2,tex:'wisp',streak:1,sw:.35,grav:-4,swirl:2})}
 else{const g=gore(m)||[0x4a0303,0x9a0a0a];spray(x,1.1*s,z,dx,dz,22,g,8,1.4);emit({x,y:1*s,z,col:g[1],col2:g[0],n:12,add:false,spd:6,size:.36,life:1,grav:15,streak:1,sw:.42,tex:'drop',splat:1,splc:g[0],up:1.4});
  debris(x,1,z,3,'rock',0x1a0202,4,.08,1.2);decal(x,z,.45*s,'splat',g[0],12,{op:.92,grow:1.4})}
 if(m.type===4)for(let k=0;k<3;k++)later(k*.18,()=>impact(x+(R1()-.5)*2,1.2,z+(R1()-.5)*2,'fire',2));
 if(m.elite||m.boss){beam(x,z,0xffd060,10,m.boss?2.4:1.2,.9);impact(x,1,z,'holy',m.boss?3:1.2);shock(x,z,m.boss?8:4,0xffc040,.6);flash(x,2,z,0xffd060,4,14,.6);if(m.boss)shake(.6)}}

let SHK=0;function shake(a){SHK=Math.max(SHK,a)}
function hurtFlash(a){const h=$('hurt');if(h){h.style.transition='none';h.style.opacity=Math.min(.8,a);requestAnimationFrame(()=>{h.style.transition='opacity .5s';h.style.opacity=0})}}
function boltFx(pts,col){const g=new THREE.BufferGeometry();const arr=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];for(let k=0;k<=8;k++){const f=k/8,j=k%8?(R1()-.5)*.7:0;arr.push(a[0]+(b[0]-a[0])*f+j,1.2+(k%8?(R1()-.5)*.6:0),a[1]+(b[1]-a[1])*f+(k%8?(R1()-.5)*.7:0))}}
 g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:col,transparent:true,blending:THREE.AdditiveBlending,toneMapped:false}));scene.add(l);
 for(let i=0;i<arr.length;i+=9)emit({x:arr[i],y:arr[i+1],z:arr[i+2],col:0xd0f0ff,col2:col,n:1,spd:.5,size:.9,life:.2});for(const p of pts)flash(p[0],1.2,p[1],col,1.5,6,.15);later(.16,()=>{scene.remove(l);g.dispose()})}
function later(t,f){timers.push({t,f})}

function updRings(){}


/* DOM pools */
const numsEl=$('nums');const NP=[];for(let i=0;i<50;i++){const d=document.createElement('div');d.className='num';d.style.display='none';numsEl.appendChild(d);NP.push({d,l:0})}
let npi=0;const V3=new THREE.Vector3();
function num(x,z,txt,col,crit,y=2.4){const n=NP[npi=(npi+1)%NP.length];n.d.textContent=txt;n.d.className='num';void n.d.offsetWidth;n.d.className='num'+(crit?' crit':'');n.d.style.color=crit?'':col;n.d.style.display='block';n.x=x+(R1()-.5)*.8;n.z=z;n.y=y;n.l=n.m=.9}
function scr(x,y,z){V3.set(x,y,z).project(cam);return [(V3.x+1)/2*innerWidth,(1-V3.y)/2*innerHeight,V3.z<1]}
function updNums(dt){for(const n of NP){if(n.l<=0)continue;n.l-=dt;if(n.l<=0){n.d.style.display='none';continue}n.y+=dt*1.6;const [sx,sy]=scr(n.x,n.y,n.z);n.d.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-50%)`;n.d.style.opacity=Math.min(1,n.l/n.m*2)}}
const HB=[];for(let i=0;i<34;i++){const d=document.createElement('div');d.className='hb';d.innerHTML='<i></i>';d.style.display='none';numsEl.appendChild(d);HB.push(d)}
const TAGS=new Map();
function tagFor(id){let d=TAGS.get(id);if(!d){d=document.createElement('div');d.className='tag';d.innerHTML='<span></span><i><b></b></i>';numsEl.appendChild(d);TAGS.set(id,d)}return d}

/* ================= MAPS ================= */
function genTown(){const W=34,Hh=34,g=new Uint8Array(W*Hh).fill(1);for(let j=3;j<Hh-3;j++)for(let i=3;i<W-3;i++)g[j*W+i]=0;
 const r=rng(77);for(let k=0;k<0;k++){const x=4+(r()*24|0),y=4+(r()*24|0);if(Math.abs(x-17)<6&&Math.abs(y-17)<9)continue;const w=1+(r()*3|0),h=1+(r()*2|0);for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)g[j*W+i]=1}
 for(let j=5;j<10;j++)for(let i=22;i<27;i++)g[j*W+i]=0;return {type:'town',W,H:Hh,g,start:{cx:17,cy:23},fire:{cx:17,cy:17},portals:[{cx:17,cy:6,kind:'dun'},{cx:24,cy:7,kind:'raid'}],seed:1,depth:0}}
const THEMES=[
 {n:'Krypta der Asche',sub:'Gebeine und kalter Stein',floor:0xd8ccc0,wall:0xc0b0a0,cap:0x4a4038,fog:0x0a0810,hemi:0x4a5a8a,torch:0xff8a30,fx:0xff7a30,dens:.03},
 {n:'Glutschlund',sub:'Basalthöhlen über einem Lavameer',floor:0x8a6a5e,wall:0x6a4a3e,cap:0x1e120e,fog:0x1e0804,hemi:0x9a3a22,torch:0xff5a1a,fx:0xff5010,dens:.032,lava:1},
 {n:'Verfallene Kathedrale',sub:'Zerbrochene Fenster und rote Teppiche',floor:0xf0e6dc,wall:0xdccab8,cap:0x5a4a40,fog:0x120a18,hemi:0x6a4a9a,torch:0xffb060,fx:0xc8b0ff,dens:.026,cath:1},
 {n:'Frostgruft',sub:'Eis über alten Gräbern',floor:0xb0c8e0,wall:0xa0b8d0,cap:0x2a3644,fog:0x081220,hemi:0x6a90c8,torch:0x70b8ff,fx:0xe0f0ff,dens:.03,ice:1}];
function genDungeon(seed,depth){const r=rng(seed);const W=60,Hh=60,g=new Uint8Array(W*Hh).fill(1);const rooms=[];
 for(let t=0;t<300&&rooms.length<11;t++){const w=6+(r()*7|0),h=6+(r()*7|0),x=2+(r()*(W-w-4)|0),y=2+(r()*(Hh-h-4)|0);
  if(rooms.some(o=>x<o.x+o.w+2&&x+w+2>o.x&&y<o.y+o.h+2&&y+h+2>o.y))continue;rooms.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)})}
 for(const o of rooms)for(let j=o.y;j<o.y+o.h;j++)for(let i=o.x;i<o.x+o.w;i++)g[j*W+i]=0;
 const order=[rooms[0]],rest=rooms.slice(1);while(rest.length){const l=order[order.length-1];let bi=0,bd=1e9;rest.forEach((o,i)=>{const d=(o.cx-l.cx)**2+(o.cy-l.cy)**2;if(d<bd){bd=d;bi=i}});order.push(rest.splice(bi,1)[0])}
 const carve=(i,j)=>{if(i>0&&j>0&&i<W-1&&j<Hh-1)g[j*W+i]=0};
 const link=(a,b,hf)=>{let x=a.cx,y=a.cy;const sx=()=>{while(x!==b.cx){carve(x,y);carve(x,y+1);x+=Math.sign(b.cx-x)}},sy=()=>{while(y!==b.cy){carve(x,y);carve(x+1,y);y+=Math.sign(b.cy-y)}};if(hf){sx();sy()}else{sy();sx()}carve(x,y);carve(x+1,y);carve(x,y+1);carve(x+1,y+1)};
 for(let k=1;k<order.length;k++)link(order[k-1],order[k],r()<.5);
 if(order.length>4)link(order[1],order[order.length-2],r()<.5);
 for(const o of order){if(o.w>=9&&o.h>=9){for(const [i,j] of [[o.x+2,o.y+2],[o.x+o.w-3,o.y+2],[o.x+2,o.y+o.h-3],[o.x+o.w-3,o.y+o.h-3]])g[j*W+i]=2}}
 return {type:'dun',W,H:Hh,g,rooms:order,start:order[0],boss:order[order.length-1],portals:[{cx:order[0].cx,cy:order[0].cy-1,kind:'town'}],seed,depth,theme:THEMES[(depth-1)%THEMES.length]}}
const tileFloor=(i,j)=>MAP&&i>=0&&j>=0&&i<MAP.W&&j<MAP.H&&MAP.g[j*MAP.W+i]===0;
const walk=(x,z)=>tileFloor(Math.floor(x/T),Math.floor(z/T));
const canAt=(x,z,r)=>walk(x-r,z-r)&&walk(x+r,z-r)&&walk(x-r,z+r)&&walk(x+r,z+r);
function gateOnPath(x0,z0,x1,z1){if(!MAP)return 0;const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/.4));for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;if(MAP.g[Math.floor(z/T)*MAP.W+Math.floor(x/T)]===4)return i/n}return 0}
function phaseTarget(x0,z0,dx,dz,L){const ext=L+5,g=gateOnPath(x0,z0,x0+dx*ext,z0+dz*ext);const Lmax=g?Math.max(0,ext*g-1.2):ext;const l=Math.min(L,Lmax);
 for(let e=l;e<=Lmax;e+=.35){const x=x0+dx*e,z=z0+dz*e;if(canAt(x,z,.4))return [x,z,e]}
 for(let e=l;e>0;e-=.35){const x=x0+dx*e,z=z0+dz*e;if(canAt(x,z,.4))return [x,z,e]}return [x0,z0,0]}
function moveEnt(e,dx,dz,r){if(canAt(e.x+dx,e.z,r))e.x+=dx;if(canAt(e.x,e.z+dz,r))e.z+=dz}
const tc=c=>(c+.5)*T;

/* ================= WORLD TEXTURES ================= */
function slabTex(seed,town){const S=1024,r=rng(seed);const c=cv(S),b=cv(S),g=c.getContext('2d'),h=b.getContext('2d');
 if(!town){g.fillStyle='#120f0d';g.fillRect(0,0,S,S);h.fillStyle='#000';h.fillRect(0,0,S,S);let y=0;
  while(y<S){const rh=Math.min(S-y,(100+r()*90)|0);let x=-((r()*200)|0);while(x<S){const w=(120+r()*220)|0;const v=r(),v2=r();
   for(const ox of [0,-S,S]){const X=x+ox+5,Y=y+5,Wd=w-10,Hd=rh-10;if(X+Wd<0||X>S)continue;const l=40+v*30;
    g.fillStyle=`rgb(${l+8|0},${l+2|0},${l-6|0})`;rrect(g,X,Y,Wd,Hd,14);g.fill();const gr=g.createLinearGradient(X,Y,X+Wd,Y+Hd);gr.addColorStop(0,'rgba(255,240,220,.07)');gr.addColorStop(1,'rgba(0,0,0,.3)');g.fillStyle=gr;g.fill();
    if(v2>.82){g.fillStyle='rgba(50,60,30,.35)';rrect(g,X+Wd*.2,Y+Hd*.3,Wd*.5,Hd*.4,30);g.fill()}
    const hv=150+v2*80|0;h.fillStyle=`rgb(${hv},${hv},${hv})`;rrect(h,X,Y,Wd,Hd,16);h.fill();h.strokeStyle='rgba(0,0,0,.5)';h.lineWidth=6;h.stroke()}x+=w}y+=rh}
  blotch(g,S,30,'rgba(0,0,0,.35)',30,120);crack(g,S,40,'rgba(0,0,0,.6)',1.6);crack(h,S,40,'rgba(0,0,0,.9)',2);grain(g,S,40000,.25,2);grain(h,S,30000,.5,2)}
 else{g.fillStyle='#3a3026';g.fillRect(0,0,S,S);h.fillStyle='#202020';h.fillRect(0,0,S,S);blotch(g,S,60,'rgba(20,14,8,.5)',30,110);
  for(let i=0;i<1700;i++){const x=r()*S,y=r()*S,rx=14+r()*20,ry=11+r()*14,v=r();if(r()<.25)continue;
   for(const ox of [0,-S,S])for(const oy of [0,-S,S]){const X=x+ox,Y=y+oy;if(X<-40||X>S+40||Y<-40||Y>S+40)continue;const l=52+v*40;
    g.fillStyle=`rgb(${l+6|0},${l|0},${l-8|0})`;g.beginPath();g.ellipse(X,Y,rx,ry,v*3,0,7);g.fill();g.fillStyle='rgba(255,255,255,.06)';g.beginPath();g.ellipse(X-3,Y-3,rx*.6,ry*.5,v*3,0,7);g.fill();
    h.fillStyle=`rgb(${190+v*60|0},${190+v*60|0},${190+v*60|0})`;h.beginPath();h.ellipse(X,Y,rx,ry,v*3,0,7);h.fill()}}
  blotch(g,S,40,'rgba(30,22,12,.4)',20,80);grain(g,S,40000,.22,2);grain(h,S,20000,.4,2)}
 return {map:toTex(c,true),bump:toTex(b,false)}}
function wallTexs(seed,wood){const S=512,r=rng(seed);const c=cv(S),b=cv(S),g=c.getContext('2d'),h=b.getContext('2d');
 if(wood){g.fillStyle='#2a1c12';g.fillRect(0,0,S,S);h.fillStyle='#000';h.fillRect(0,0,S,S);for(let x=0;x<S;x+=64){const v=r();g.fillStyle=`rgb(${70+v*30|0},${48+v*20|0},${30+v*12|0})`;g.fillRect(x+3,0,58,S);h.fillStyle='#ccc';h.fillRect(x+3,0,58,S);
   for(let k=0;k<40;k++){g.fillStyle=`rgba(20,10,0,${r()*.3})`;g.fillRect(x+3+r()*58,0,1+r()*2,S)}}grain(g,S,12000,.2,2)}
 else{g.fillStyle='#100d0b';g.fillRect(0,0,S,S);h.fillStyle='#000';h.fillRect(0,0,S,S);for(let y=0;y<S;y+=64){let x=-(r()*80|0);while(x<S){const w=90+r()*90|0,v=r();for(const ox of [0,-S,S]){const X=x+ox+3,Y=y+3;
   const l=38+v*26;g.fillStyle=`rgb(${l+6|0},${l|0},${l-5|0})`;rrect(g,X,Y,w-6,58,6);g.fill();const gr=g.createLinearGradient(0,Y,0,Y+58);gr.addColorStop(0,'rgba(255,230,200,.08)');gr.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=gr;g.fill();
   h.fillStyle=`rgb(${160+v*80|0},${160+v*80|0},${160+v*80|0})`;rrect(h,X,Y,w-6,58,8);h.fill()}x+=w}}
  for(let i=0;i<14;i++){const x=r()*S;const gr=g.createLinearGradient(0,0,0,S);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(10,20,10,.4)');g.fillStyle=gr;g.fillRect(x,0,6+r()*20,S)}
  crack(g,S,24,'rgba(0,0,0,.6)',1.4);grain(g,S,20000,.25,2);grain(h,S,15000,.5,2)}
 return {map:toTex(c,true),bump:toTex(b,false)}}
function simpleTex(S,draw,srgb=true){const c=cv(S);draw(c.getContext('2d'),S);return toTex(c,srgb)}
const WT={};
function worldTex(){if(WT.ok)return;WT.ok=1;WT.dun=slabTex(3);WT.town=slabTex(5,1);WT.wall=wallTexs(7);WT.wood=wallTexs(9,1);
 WT.plaster=simpleTex(256,(g,S)=>{g.fillStyle='#a8977a';g.fillRect(0,0,S,S);blotch(g,S,20,'rgba(60,40,20,.3)',10,50);grain(g,S,6000,.2,2);g.fillStyle='#3a2414';
  g.fillRect(0,0,S,16);g.fillRect(0,S-16,S,16);g.fillRect(0,0,16,S);g.fillRect(S-16,0,16,S);g.fillRect(S/2-8,0,16,S);g.save();g.translate(S/4,S/2);g.rotate(.9);g.fillRect(-90,-7,180,14);g.restore();g.save();g.translate(S*.75,S/2);g.rotate(-.9);g.fillRect(-90,-7,180,14);g.restore()});
 WT.roof=simpleTex(256,(g,S)=>{g.fillStyle='#1a1414';g.fillRect(0,0,S,S);for(let y=0;y<S;y+=24)for(let x=(y/24)%2?-16:0;x<S;x+=32){const v=R1();g.fillStyle=`rgb(${40+v*25|0},${34+v*20|0},${34+v*18|0})`;rrect(g,x+1,y+1,30,22,4);g.fill()}grain(g,S,4000,.3,2)});
 WT.blood=simpleTex(128,(g,S)=>{for(let i=0;i<14;i++){const x=S/2+(R1()-.5)*S*.5,y=S/2+(R1()-.5)*S*.5,rr=6+R1()*24;const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba(70,4,4,.9)');gr.addColorStop(.8,'rgba(50,2,2,.6)');gr.addColorStop(1,'rgba(40,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,S,S)}});
 WT.cloud=simpleTex(128,(g,S)=>{for(let i=0;i<18;i++){const x=S/2+(R1()-.5)*S*.45,y=S/2+(R1()-.5)*S*.45,rr=14+R1()*28;const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,S,S)}});
 WT.banner=simpleTex(128,(g,S)=>{g.fillStyle='#5a0a0a';g.fillRect(0,0,S,S);g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<S;y+=4)g.fillRect(0,y,S,1);g.fillStyle='#b08a3a';g.beginPath();g.moveTo(34,80);g.lineTo(30,40);g.lineTo(48,58);g.lineTo(64,30);g.lineTo(80,58);g.lineTo(98,40);g.lineTo(94,80);g.closePath();g.fill();g.fillRect(30,10,68,4);g.fillRect(30,114,68,4)});
 WT.portal=simpleTex(256,(g,S)=>{g.translate(S/2,S/2);for(let i=0;i<220;i++){const a=i*.29,rr=i*.55;g.fillStyle=`rgba(255,255,255,${.5-i/500})`;g.beginPath();g.arc(Math.cos(a)*rr,Math.sin(a)*rr,7-i/40,0,7);g.fill()}});
 WT.stall=simpleTex(128,(g,S)=>{for(let x=0;x<S;x+=16){g.fillStyle=(x/16)%2?'#6a1414':'#c8b48a';g.fillRect(x,0,16,S)}grain(g,S,2000,.25,2)})}
function wmat(k,o={}){const key='w'+k+(o.c||'');if(MC[key])return MC[key];const t=k==='dun'||k==='town'?WT[k]:k==='wall'?WT.wall:k==='wood'?WT.wood:null;
 const m=new THREE.MeshStandardMaterial({color:o.c??0xffffff,roughness:o.ro??.9,metalness:0});if(t){m.map=t.map;m.bumpMap=t.bump;m.bumpScale=o.bs??.06}else if(WT[k]){m.map=WT[k]}return MC[key]=m}

/* ================= ZONE BUILD ================= */
let zoneGroup=null, torches=[], portalsW=[], fireLight=null, explored=null;
function clearZone(){if(zoneGroup){scene.remove(zoneGroup)}
 for(const m of mons)scene.remove(m.md.root);for(const m of minions)scene.remove(m.md.root);for(const p of projs)scene.remove(p.mesh);for(const g of grounds)if(g.mesh)scene.remove(g.mesh);for(const l of loot)scene.remove(l.mesh);for(const t of teles)scene.remove(t.mesh);
 clearMerchants();chests=[];mons=[];minions=[];projs=[];grounds=[];loot=[];teles=[];torches=[];portalsW=[];if(fireLight){scene.remove(fireLight);fireLight=null}}
const IM4=new THREE.Matrix4(),IQ=new THREE.Quaternion(),IS=new THREE.Vector3(),IP=new THREE.Vector3(),IE=new THREE.Euler();
function inst(g,m,list,shadow=true){if(!list.length)return;const im=new THREE.InstancedMesh(g,m,list.length);list.forEach((a,k)=>{IP.set(a[0],a[1],a[2]);IE.set(a[3]||0,a[4]||0,a[5]||0);IQ.setFromEuler(IE);IS.set(a[6]??1,a[7]??1,a[8]??1);IM4.compose(IP,IQ,IS);im.setMatrixAt(k,IM4)});
 im.castShadow=shadow;im.receiveShadow=true;zoneGroup.add(im);return im}
function flame(par,x,y,z,s=1){const f=addGlow(par,MAP&&MAP.theme?MAP.theme.torch:0xff8a30,1.3*s,x,y,z);const f2=addGlow(par,0xffd080,.55*s,x,y-.08*s,z);torches.push({x,z,y,f,f2,s,ph:R1()*6});return f}
function buildZone(map){worldTex();clearZone();MAP=map;zoneGroup=new THREE.Group();scene.add(zoneGroup);explored=explFor(map);
 const W=map.W,Hh=map.H,town=map.type==='town',rr=rng(map.seed+5),dr=rng(map.seed+9);
 const TH0=map.theme||{};const ft=town?WT.town:TH0.out?groundTex(TH0.out):WT.dun;const rp=town?4.5:TH0.out?7:9;ft.map.repeat.set(W*T/rp,Hh*T/rp);ft.bump.repeat.copy(ft.map.repeat);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(W*T,Hh*T),new THREE.MeshStandardMaterial({map:ft.map,bumpMap:ft.bump,bumpScale:.09,roughness:.88,color:town?0xb8a898:TH0.out?(TH0.fm||0xffffff):map.theme.floor}));
 fl.rotation.x=-Math.PI/2;fl.position.set(W*T/2,0,Hh*T/2);fl.receiveShadow=true;zoneGroup.add(fl);
 const isF=(i,j)=>i>=0&&j>=0&&i<W&&j<Hh&&map.g[j*W+i]===0;const walls=[];
 for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){if(map.g[j*W+i]!==1)continue;let adj=false;for(let dj=-1;dj<=1&&!adj;dj++)for(let di=-1;di<=1;di++)if(isF(i+di,j+dj)){adj=true;break}if(adj)walls.push([i,j])}
 const tall=[],low=[],caps=[],logs=[],tips=[];
 if(TH0.out)vegWalls(map,isF,rr);else for(const [i,j] of walls){const front=isF(i,j-1)||(isF(i-1,j-1)&&!isF(i-1,j)&&!isF(i+1,j)&&!isF(i,j+1)&&isF(i+1,j-1));const border=town&&(i<3||j<3||i>=W-3||j>=Hh-3);
  if(border){const h=front?1.4:4.4;tall.push([tc(i),h/2,tc(j),0,0,0,1,h,1]);caps.push([tc(i),h+.08,tc(j),0,0,0,1.1,.16,1.1]);if(!front){caps.push([tc(i)-.5,h+.5,tc(j),0,0,0,.4,.7,1.1]);caps.push([tc(i)+.5,h+.5,tc(j),0,0,0,.4,.7,1.1])}continue}
  if(front){const h=.7+rr()*.35;low.push([tc(i),h/2,tc(j),0,0,0,1,h,1]);caps.push([tc(i),h+.06,tc(j),0,0,0,1.06,.12,1.06])}
  else{const h=town?1.4+rr()*1.6:3+rr()*.8;tall.push([tc(i),h/2,tc(j),0,0,0,1,h,1]);caps.push([tc(i),h+.08,tc(j),0,0,0,1.08,.16,1.08])}}
 const wb=geo('wbox',()=>new THREE.BoxGeometry(T,1,T));const TH=map.theme||{};const wm=wmat('wall',{c:town?0x9a8a7a:TH.wall,bs:.05});
 inst(wb,wm,tall);inst(wb,wm,low);inst(geo('cap',()=>new THREE.BoxGeometry(T,1,T)),wmat('wall',{c:town?0x4a4038:TH.cap,bs:.04}),caps);
 if(logs.length){inst(cylG(.5,.55,1,7),wmat('wood',{c:0x8a6a4a,bs:.03}),logs);inst(coneG(.5,1,7),M(0x3a2818,'wood'),tips)}
 // torches + wall decor on tall walls
 if(!TH0.out)for(const [i,j] of walls){if(town&&(i<3||j<3||i>=W-3||j>=Hh-3))continue;if(isF(i,j-1))continue;
  for(const [di,dj] of [[1,0],[-1,0],[0,1]]){if(!isF(i+di,j+dj))continue;const x=tc(i)+di*(T/2+.08),z=tc(j)+dj*(T/2+.08);const roll=rr();const ry=Math.atan2(di,dj);
   if(roll<(town?.05:.08)){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;zoneGroup.add(g);mk(g,cylG(.5,.5,1,6),M(0x2a2018,'metal'),0,1.75,.12,.05,.35,.05,.5,0,0);mk(g,cylG(.5,.35,1,8),M(0x3a3028,'metal'),0,1.95,.22,.14,.14,.14);flame(zoneGroup,x+di*.25,2.15,z+dj*.25)}
   else if(!town&&roll<.11){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;zoneGroup.add(g);mk(g,GEO.box,new THREE.MeshStandardMaterial({map:WT.banner,roughness:.9,side:THREE.DoubleSide}),0,1.9,.03,.9,1.4,.02);mk(g,cylG(.5,.5,1,6),M(0x3a2a1a,'wood'),0,2.62,.05,.05,1.1,.05,0,0,Math.PI/2)}
   else if(!town&&roll<.13){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;zoneGroup.add(g);for(let k=0;k<9;k++)mk(g,torG(.5,.18),M(0x3a3634,'metal'),(k%2)*0,2.6-k*.13,.05,.08,.12,.08,0,(k%2)*Math.PI/2,0)}
   break}}
 // pillars
 for(let j=0;j<Hh;j++)for(let i=0;i<W;i++)if(map.g[j*W+i]===2){const g=new THREE.Group();g.position.set(tc(i),0,tc(j));zoneGroup.add(g);const pm=wmat('wall',{c:0xc0b0a0,bs:.05});
  mk(g,GEO.box,pm,0,.2,0,1.5,.4,1.5);mk(g,cylG(.5,.55,1,14),pm,0,1.6,0,1.05,2.5,1.05);mk(g,GEO.box,pm,0,2.95,0,1.4,.3,1.4);g.traverse(x=>{if(x.isMesh)x.castShadow=x.receiveShadow=true});if(dr()<.5)flame(zoneGroup,tc(i)+.55,2.3,tc(j)+.55,.8)}
 // props
 const bones=[],skulls=[],rocks=[],barrels=[],crates=[];const floorTiles=[];for(let j=0;j<Hh;j++)for(let i=0;i<W;i++)if(isF(i,j))floorTiles.push([i,j]);
 const nearWall=(i,j)=>!isF(i-1,j)||!isF(i+1,j)||!isF(i,j-1)||!isF(i,j+1);
 for(const [i,j] of floorTiles){const roll=dr();const x=tc(i)+(dr()-.5)*1.4,z=tc(j)+(dr()-.5)*1.4;
  if(TH0.out){}else if(!town){if(roll<.06){for(let q=0;q<3;q++)bones.push([x+(dr()-.5)*.6,.04,z+(dr()-.5)*.6,0,dr()*3,0,.05,.05,.38+dr()*.25]);if(dr()<.5)skulls.push([x,.1,z,-.3,dr()*6,0,.22,.25,.24])}
   else if(roll<.11)rocks.push([x,.05,z,dr()*3,dr()*3,dr()*3,.12+dr()*.2,.08+dr()*.12,.12+dr()*.2]);
   else if(roll<.14&&nearWall(i,j)){if(dr()<.6)barrels.push([x,.45,z,0,dr()*3,0,.42,.9,.42]);else crates.push([x,.35,z,0,dr()*3,0,.7,.7,.7])}
   else if(roll<.16){const g=new THREE.Group();g.position.set(x,0,z);zoneGroup.add(g);for(let q=0;q<4;q++){const h=.15+dr()*.25,cx=(dr()-.5)*.4,cz=(dr()-.5)*.4;mk(g,cylG(.5,.5,1,8),M(0xe8dcc0,'skin',{e:0x2a1500}),cx,h/2,cz,.07,h,.07);addGlow(g,0xffb050,.45,cx,h+.06,cz)}}
   else if(roll<.175){const d=new THREE.Mesh(disc,new THREE.MeshBasicMaterial({map:WT.blood,transparent:true,depthWrite:false,opacity:.9}));d.rotation.x=-Math.PI/2;d.rotation.z=dr()*6;d.position.set(x,.02,z);d.scale.setScalar(.8+dr()*1.2);zoneGroup.add(d)}}
  else{if(roll<.03)rocks.push([x,.05,z,dr()*3,dr()*3,dr()*3,.15+dr()*.25,.1+dr()*.12,.15+dr()*.25]);else if(roll<.045&&nearWall(i,j))barrels.push([x,.45,z,0,dr()*3,0,.42,.9,.42])}}
 inst(cylG(.5,.5,1,5),M(0xd8cfb8,'bone'),bones,false);inst(GEO.sph,M(0xe0d8c4,'bone'),skulls);inst(geo('dode',()=>new THREE.DodecahedronGeometry(1,0)),M(0x4a443e,'bone',{ro:.95}),rocks);
 inst(geo('barrel',()=>new THREE.CylinderGeometry(.5,.5,1,12)),wmat('wood',{c:0x9a7a5a,bs:.03}),barrels);inst(GEO.box,wmat('wood',{c:0x8a6a4a,bs:.03}),crates);
 if(!town&&!TH0.out){// braziers, sarcophagi
  map.rooms.forEach((o,k)=>{if(k===0)return;const r=rng(map.seed+k*13);if(o.w*o.h>40&&r()<.75){const x=tc(o.x+1+(r()*(o.w-2)|0)),z=tc(o.y+1+(r()*(o.h-2)|0));if(!walk(x,z))return;const g=new THREE.Group();g.position.set(x,0,z);zoneGroup.add(g);
    for(let q=0;q<3;q++){const a=q/3*6.28;mk(g,cylG(.5,.5,1,5),M(0x2a2420,'metal'),Math.cos(a)*.22,.4,Math.sin(a)*.22,.05,.85,.05,Math.sin(a)*.25,0,-Math.cos(a)*.25)}
    mk(g,capG(.5,Math.PI/2),M(0x3a3028,'metal'),0,.95,0,.8,.45,.8,Math.PI,0,0);mk(g,GEO.sph,M(0xff6a20,'plain',{e:0xff3000,ei:2}),0,.9,0,.6,.15,.6);flame(zoneGroup,x,1.25,z,1.6);g.traverse(m=>{if(m.isMesh)m.castShadow=true})}
   if(r()<.3&&o.w>7){const x=tc(o.cx),z=tc(o.cy)+1;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r()*.3;zoneGroup.add(g);const sm=wmat('wall',{c:0x8a8078,bs:.04});mk(g,GEO.box,sm,0,.35,0,1,.7,2.2);mk(g,GEO.box,sm,0,.76,0,1.1,.14,2.3);mk(g,GEO.sph,sm,0,.85,-.7,.45,.2,.45);g.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true})}})}
 if(town)buildTown(map,dr);else if(TH.out)raidProps(map,TH);else{themeProps(map,TH);dunExtras(map,TH)}
 for(const p of map.portals)addPortal(p);if(!town)buildChests(map);
 const fog=town?0x14101a:TH.fog;scene.fog.color.setHex(fog);scene.background.setHex(fog);scene.fog.density=town?.02:TH.dens;for(const l of tLights)l.color.setHex(town?0xff8a40:TH.torch);zoneCard(town?'Glutfeste':map.type==='raid'?TH.n:TH.n+' · Tiefe '+map.depth,town?'Letzte Bastion der Lebenden':TH.sub);
 hemi.color.setHex(town?0x7a88b8:TH.hemi);hemi.groundColor.setHex(0x2a1410);hemi.intensity=town?.75:TH.hemiI||.55;moon.intensity=town?.8:TH.sunI||.35;moon.color.setHex(town?0xa8b8e8:TH.sun||0x7a8ab8)}
function buildTown(map,dr){const W=map.W,fx=tc(map.fire.cx),fz=tc(map.fire.cy);
 for(let k=0;k<12;k++){const a=k/12*6.283;mk(zoneGroup,geo('dode',()=>new THREE.DodecahedronGeometry(1,0)),M(0x4a4440,'bone',{ro:.95}),fx+Math.cos(a)*1.3,.12,fz+Math.sin(a)*1.3,.28,.2,.28,a,a,0).castShadow=true}
 for(let k=0;k<5;k++){const l=mk(zoneGroup,cylG(.5,.5,1,7),M(0x3a2414,'wood'),fx,.22,fz,.2,1.7,.2,Math.PI/2,k*.63,0);l.castShadow=true;l.rotation.order='YXZ';l.rotation.set(Math.PI/2-.25,k*1.26,0)}
 mk(zoneGroup,GEO.sph,M(0xff6a20,'plain',{e:0xff4000,ei:2.5}),fx,.25,fz,.9,.2,.9);
 fireLight=new THREE.PointLight(0xff7a30,3,28,2);fireLight.position.set(fx,2,fz);fireLight.castShadow=true;fireLight.shadow.mapSize.set(512,512);fireLight.shadow.bias=-.002;scene.add(fireLight);
 for(let k=0;k<4;k++){const f=addGlow(zoneGroup,0xff7020,1.4-k*.2,fx+(R1()-.5)*.5,.7+k*.35,fz+(R1()-.5)*.5);torches.push({x:fx,z:fz,f,s:1.3-k*.2,ph:k*1.7,fire:1,y:.7+k*.35})}
 const houses=[[-8,-3,0],[8,-3,0],[-8,6,0],[8,6,0]];
 for(const [ox,oz] of houses){const hx=fx+ox,hz=fz+oz;const g=new THREE.Group();g.position.set(hx,0,hz);g.rotation.y=ox<0?Math.PI/2:-Math.PI/2;zoneGroup.add(g);
  const pm=new THREE.MeshStandardMaterial({map:WT.plaster,roughness:.92,bumpMap:WT.plaster,bumpScale:.03});const rm=new THREE.MeshStandardMaterial({map:WT.roof,roughness:.9,bumpMap:WT.roof,bumpScale:.05});
  mk(g,GEO.box,wmat('wall',{c:0x8a8078,bs:.05}),0,.3,0,3.8,.6,3.4);mk(g,GEO.box,pm,0,1.75,0,3.6,2.3,3.2);
  const roof=mk(g,geo('roof',()=>{const s=new THREE.Shape();s.moveTo(-2.2,0);s.lineTo(0,1.7);s.lineTo(2.2,0);s.lineTo(-2.2,0);return new THREE.ExtrudeGeometry(s,{depth:3.9,bevelEnabled:false})}),rm,0,2.9,-1.95);
  mk(g,GEO.box,wmat('wall',{c:0x6a6058,bs:.05}),1.1,4.1,-.6,.5,1.4,.5);if(R1()<2)g.userData.smoke=1;
  mk(g,GEO.box,M(0x2a1a10,'wood'),0,1.2,1.61,.9,1.7,.05);mk(g,GEO.box,M(0xb08a3a,'gold'),.3,1.2,1.65,.06,.06,.04);
  for(const s of [-1,1]){mk(g,GEO.box,M(0xffb060,'plain',{e:0xff9a40,ei:1.6}),s*1.15,1.9,1.61,.55,.5,.03);mk(g,GEO.box,M(0x2a1a10,'wood'),s*1.15,1.9,1.63,.06,.55,.03);addGlow(g,0xffa050,1.2,s*1.15,1.9,1.8)}
  g.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});
  const wp=new THREE.Vector3(0,1.9,2.1).applyEuler(g.rotation).add(g.position);torches.push({x:wp.x,z:wp.z,y:1.9,f:addGlow(zoneGroup,0xffa050,.01,wp.x,1.9,wp.z),s:.01,ph:0,house:1});
  const sp=new THREE.Vector3(1.1,4.9,-.6).applyEuler(g.rotation).add(g.position);(map.smoke||(map.smoke=[])).push([sp.x,sp.y,sp.z]);
  const ci=Math.floor(hx/T),cj=Math.floor(hz/T);for(let a=-1;a<=1;a++)for(let b=-1;b<=0;b++)if(map.g[(cj+a)*W+ci+b]!==undefined){map.g[(cj+a)*W+ci+b]=3;map.g[(cj+a)*W+ci+b+1]=3}}
 // lanterns along the road
 for(const [ox,oz] of [[-2.6,-7],[2.6,-7],[-2.6,7],[2.6,7],[-3,-14],[3,-14]]){const x=fx+ox,z=fz+oz;mk(zoneGroup,cylG(.5,.5,1,6),M(0x2a1a10,'wood'),x,1.3,z,.1,2.6,.1).castShadow=true;mk(zoneGroup,GEO.box,M(0x2a2420,'metal'),x,2.6,z,.25,.32,.25);mk(zoneGroup,GEO.box,M(0xffc070,'plain',{e:0xffa040,ei:2}),x,2.6,z,.18,.24,.18);flame(zoneGroup,x,2.6,z,.7)}
 // gaukler stall
 {const g=new THREE.Group();g.position.set(fx+6,0,fz+12);zoneGroup.add(g);const cm=new THREE.MeshStandardMaterial({map:WT.stall,roughness:.9,side:THREE.DoubleSide});
  for(const [a,b] of [[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]])mk(g,cylG(.5,.5,1,6),M(0x3a2414,'wood'),a,1.1,b,.08,2.2,.08);mk(g,GEO.box,cm,0,2.25,0,2.8,.05,2);mk(g,GEO.box,M(0x5a3a22,'wood'),0,.8,.5,2.4,.1,.7);
  for(let k=0;k<5;k++)mk(g,GEO.sph,M([0xc9a040,0x8a1a10,0x3a6aa8,0xe0d0b0,0x6a2a8a][k],'metal'),-.9+k*.45,.95,.5,.18,.18,.18);g.traverse(m=>{if(m.isMesh)m.castShadow=true});
  const ci=Math.floor((fx+6)/T),cj=Math.floor((fz+12)/T);map.g[cj*W+ci]=3}
 // well
 {const x=fx-6,z=fz+12;mk(zoneGroup,torG(.5,.35),wmat('wall',{c:0x8a8078,bs:.04}),x,.35,z,1.5,1.5,1.6,Math.PI/2,0,0).castShadow=true;mk(zoneGroup,GEO.sph,M(0x080a10,'plain',{ro:.1}),x,.4,z,1.2,.05,1.2);
  for(const s of [-1,1])mk(zoneGroup,cylG(.5,.5,1,6),M(0x3a2414,'wood'),x+s*.7,1.2,z,.1,1.8,.1).castShadow=true;mk(zoneGroup,coneG(.5,1,4),new THREE.MeshStandardMaterial({map:WT.roof,roughness:.9}),x,2.4,z,2,.8,1.4,0,Math.PI/4,0).castShadow=true;
  map.g[Math.floor(z/T)*W+Math.floor(x/T)]=3}
 // dead trees & graves
 const r=rng(42);for(let k=0;k<0;k++){const i=4+(r()*(W-8)|0),j=4+(r()*(W-8)|0);const x=tc(i),z=tc(j);if(Math.abs(x-fx)<11&&Math.abs(z-fz)<16)continue;if(map.g[j*W+i]!==0)continue;if(map.portals.some(p=>Math.hypot(tc(p.cx)-x,tc(p.cy)-z)<4.5))continue;
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r()*6;zoneGroup.add(g);const bm=M(0x2a2018,'wood');mk(g,cylG(.12,.3,1,7),bm,0,1.6,0,1,3.2,1);
  for(let q=0;q<4;q++){const b=new THREE.Group();b.position.y=1.8+q*.4;b.rotation.set(0,q*1.7,.8+r()*.4);g.add(b);mk(b,cylG(.03,.08,1,5),bm,0,.6,0,1,1.2,1);const b2=new THREE.Group();b2.position.y=1.1;b2.rotation.z=-.7;b.add(b2);mk(b2,cylG(.01,.03,1,4),bm,0,.3,0,1,.6,1)}
  g.traverse(m=>{if(m.isMesh)m.castShadow=true});map.g[j*W+i]=3}
 buildMerchants(map);buildStash(map);townExtras(map);buildMirela(map);mergeStatic(zoneGroup);
 for(let k=0;k<8;k++){const x=fx-12+(k%4)*1.6,z=fz-12+(k>3?2:0);if(!walk(x,z))continue;const g=mk(zoneGroup,GEO.box,wmat('wall',{c:0x7a7470,bs:.04}),x,.45,z,.6,.9,.16,0,(r()-.5)*.3,(r()-.5)*.2);g.castShadow=true;mk(zoneGroup,GEO.box,M(0x2a2018,'bone',{ro:.95}),x,.02,z+.5,.6,.04,1)}}
function zoneCard(t,sub){const z=$('zcard');if(!z||!playing)return;$('zcT').textContent=t;$('zcS').textContent=sub;z.classList.remove('on');void z.offsetWidth;z.classList.add('on')}
function themeProps(map,TH){const r=rng(map.seed+77);const W=map.W;
 const rooms=map.rooms.slice(1);
 if(TH.lava){worldTex();const lm=new THREE.MeshStandardMaterial({color:0x1a0804,emissive:0xff4a10,emissiveMap:DT.lava,emissiveIntensity:2.2,roughness:.4});
  const pool=new THREE.MeshBasicMaterial({color:0xff5a10,toneMapped:false});
  for(const o of rooms){if(r()<.6){const x=tc(o.x+1+r()*(o.w-2)),z=tc(o.y+1+r()*(o.h-2));if(Math.hypot(x-tc(o.cx),z-tc(o.cy))<2&&o===map.boss)continue;const sc=1.2+r()*1.4;
    const m=mk(zoneGroup,geo('lp',()=>{const sh=new THREE.Shape();for(let k=0;k<=12;k++){const a=k/12*6.283,rr=.8+Math.sin(k*2.3)*.2;k?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}return new THREE.ShapeGeometry(sh)}),pool,x,.03,z,sc,sc,sc,-Math.PI/2,0,r()*6);
    mk(zoneGroup,torG(.5,.12),M(0x1a1210,'bone',{ro:.95}),x,.05,z,sc*1.75,sc*1.75,sc*1.2,Math.PI/2,0,0);addGlow(zoneGroup,0xff5010,sc*2.4,x,.4,z);torches.push({x,z,y:.6,f:addGlow(zoneGroup,0xff7020,.01,x,.5,z),s:.01,ph:r()*6,house:1})}
   for(let k=0;k<5;k++){const x=tc(o.x+r()*o.w),z=tc(o.y+r()*o.h);if(!walk(x,z))continue;const h=.6+r()*1.6;mk(zoneGroup,coneG(.5,1,7),M(0x2a1a14,'bone',{ro:.95}),x,h/2,z,.4+r()*.3,h,.4+r()*.3).castShadow=true;
    if(r()<.35)mk(zoneGroup,new THREE.OctahedronGeometry(.5),M(0xff6a20,'plain',{e:0xff4000,ei:2}),x+.3,.3,z,.18,.5,.18,0,0,.4)}}
  for(const m of zoneGroup.children)if(m.isInstancedMesh&&m.material&&m.material.map===WT.wall.map){}}
 if(TH.cath){const carpet=M(0x6a0c10,'cloth');const pew=wmat('wood',{c:0x6a4a30,bs:.03});
  for(const o of map.rooms){const horiz=o.w>=o.h;const len=(horiz?o.w:o.h)*T-2;mk(zoneGroup,GEO.box,carpet,tc(o.cx)-(horiz?0:0),.015,tc(o.cy),horiz?len:1.6,.02,horiz?1.6:len).receiveShadow=true;
   mk(zoneGroup,GEO.box,M(0xb08a3a,'gold'),tc(o.cx),.02,tc(o.cy),horiz?len:1.75,.01,horiz?1.75:len);
   if(o.w*o.h>50&&o!==map.boss){for(let k=0;k<4;k++)for(const s of [-1,1]){const along=-len/2+2+k*(len-4)/3;const x=tc(o.cx)+(horiz?along:s*2.2),z=tc(o.cy)+(horiz?s*2.2:along);if(!walk(x,z))continue;
     const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=horiz?Math.PI/2:0;zoneGroup.add(g);mk(g,GEO.box,pew,0,.45,0,1.8,.08,.45);mk(g,GEO.box,pew,0,.8,-.22,1.8,.6,.07);for(const e of [-.85,.85])mk(g,GEO.box,pew,e,.4,0,.08,.8,.5);g.traverse(q=>{if(q.isMesh)q.castShadow=true})}}
   const cols=[0xff3040,0x4060ff,0xb040ff,0xffb030];if(r()<.8){const x=tc(o.cx)+(r()-.5)*3,z=tc(o.cy)+(r()-.5)*3;const c=cols[r()*4|0];
    const shaft=new THREE.Mesh(geo('shaft',()=>new THREE.CylinderGeometry(.9,2.2,9,20,1,true)),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false,side:THREE.DoubleSide}));
    shaft.position.set(x-1.5,4.3,z-1);shaft.rotation.z=.25;zoneGroup.add(shaft);const d=new THREE.Mesh(disc,new THREE.MeshBasicMaterial({map:decalTex,color:c,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.set(x,.03,z);d.scale.setScalar(2.1);zoneGroup.add(d)}
   if(r()<.7){const x=tc(o.x+1),z=tc(o.y+1);const g=new THREE.Group();g.position.set(x+.3,0,z+.3);zoneGroup.add(g);mk(g,cylG(.04,.08,1,6),M(0xb08a3a,'gold'),0,.8,0,1,1.6,1);for(let k=-1;k<=1;k++){mk(g,cylG(.03,.03,1,6),M(0xe8dcc0,'skin',{e:0x2a1500}),k*.2,1.75,0,1,.25,1);addGlow(g,0xffc070,.4,k*.2,1.92,0)}mk(g,GEO.box,M(0xb08a3a,'gold'),0,1.6,0,.5,.03,.05);flame(zoneGroup,x+.3,1.9,z+.3,.4)}}}
 if(TH.ice){const ice=new THREE.MeshStandardMaterial({color:0x9ad8ff,emissive:0x1a5a8a,emissiveIntensity:.6,roughness:.15,metalness:.1,transparent:true,opacity:.85});const snow=M(0xe8f0ff,'cloth',{ro:.95});
  for(const o of rooms)for(let k=0;k<6;k++){const x=tc(o.x+r()*o.w),z=tc(o.y+r()*o.h);if(!walk(x,z))continue;
   if(k<3){const g=new THREE.Group();g.position.set(x,0,z);zoneGroup.add(g);for(let q=0;q<4;q++){const h=.5+r()*1.3;const m=mk(g,new THREE.OctahedronGeometry(.5,0),ice,(r()-.5)*.6,h/2,(r()-.5)*.6,.25+r()*.2,h,.25+r()*.2,(r()-.5)*.6,r()*3,(r()-.5)*.6);m.castShadow=true}addGlow(g,0x80d0ff,1.4,0,.6,0)}
   else mk(zoneGroup,GEO.sph,snow,x,0,z,1+r()*1.6,.25+r()*.2,1+r()*1.2).receiveShadow=true}
  for(const t of torches.slice()){if(r()<.5)for(let q=0;q<3;q++)mk(zoneGroup,coneG(.5,1,6),ice,t.x+(r()-.5)*1.2,2.9-r()*.2,t.z,.08,.5+r()*.4,.08,Math.PI,0,0)}}
 if(!TH.lava&&!TH.cath&&!TH.ice){const web=new THREE.MeshBasicMaterial({map:simpleTex(128,(g,S)=>{g.strokeStyle='rgba(230,230,230,.55)';g.lineWidth=1.2;for(let k=0;k<9;k++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(k/16*Math.PI)*S,Math.sin(k/16*Math.PI)*S);g.stroke()}for(let rr=14;rr<S;rr+=14){g.beginPath();for(let k=0;k<=8;k++){const a=k/16*Math.PI;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.stroke()}},false),transparent:true,depthWrite:false,side:THREE.DoubleSide});
  for(const o of map.rooms){for(const [cx,cz,ry] of [[o.x,o.y,0],[o.x+o.w,o.y,Math.PI/2]])if(r()<.6){mk(zoneGroup,GEO.box,web,cx*T,2.4,cz*T+.02,1.6,1.6,.001,0,ry,0)}
   if(r()<.5){const x=tc(o.x+1+r()*(o.w-2)),z=tc(o.y+1+r()*(o.h-2));if(walk(x,z)){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r()*3;zoneGroup.add(g);for(let q=0;q<9;q++)mk(g,GEO.sph,M(0xe0d8c4,'bone'),(r()-.5)*.8,.1+(q>5?.18:0),(r()-.5)*.8,.2,.22,.23,-.3,r()*6,0);g.traverse(m=>{if(m.isMesh)m.castShadow=true})}}}}}
function addPortal(p){const x=tc(p.cx),z=tc(p.cy);const col=p.kind==='dun'?0xff3a1a:p.kind==='next'?0xb040ff:p.kind==='raid'?0x40ff90:0x40a0ff;
 const g=new THREE.Group();g.position.set(x,0,z);const sm=wmat('wall',{c:0x7a7068,bs:.05});
 for(const s of [-1,1]){mk(g,GEO.box,sm,s*1.55,1.6,0,.55,3.2,.55);mk(g,GEO.box,sm,s*1.55,.15,0,.8,.3,.8)}mk(g,GEO.box,sm,0,3.35,0,3.9,.45,.65);mk(g,coneG(.5,1,4),sm,0,3.75,0,.6,.5,.4,0,Math.PI/4,0);
 for(const s of [-1,1])mk(g,GEO.box,M(col,'plain',{e:col,ei:2}),s*1.28,1.6,0,.05,2.9,.05);
 const disc=new THREE.Mesh(new THREE.CircleGeometry(1.3,40),new THREE.MeshBasicMaterial({map:WT.portal,color:col,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,toneMapped:false,side:THREE.DoubleSide,depthWrite:false}));disc.position.y=1.6;disc.scale.set(1,1.15,1);g.add(disc);
 const back=new THREE.Mesh(new THREE.CircleGeometry(1.3,40),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(.25),side:THREE.DoubleSide}));back.position.set(0,1.6,-.02);back.scale.set(1,1.15,1);g.add(back);
 addGlow(g,col,2.6,0,1.6,.1);const base=mk(g,cylG(1.9,2.1,.2,24),sm,0,.1,0);g.traverse(m=>{if(m.isMesh&&m!==disc&&m!==back)m.castShadow=m.receiveShadow=true});
 const pl=new THREE.PointLight(col,1.4,9,2);pl.position.set(0,1.6,1);g.add(pl);
 zoneGroup.add(g);g.userData.dyn=1;portalsW.push({x,z,kind:p.kind,g,disc,col})}

/* ambient mist */
const MIST=[];
function initMist(){if(MIST.length)return;worldTex();for(let i=0;i<22;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:WT.cloud,color:0x8a8090,transparent:true,opacity:.07,depthWrite:false,fog:true}));s.scale.set(9,4,1);scene.add(s);MIST.push({s,x:(R1()-.5)*40,z:(R1()-.5)*40,v:.2+R1()*.4})}}
function updMist(dt,px,pz,town){for(const m of MIST){m.x+=m.v*dt;if(m.x>22)m.x-=44;if(m.z>22)m.z-=44;if(m.z<-22)m.z+=44;m.s.position.set(px+m.x,.7,pz+m.z);m.s.material.opacity=town?.05:.09}}

/* ================= HERO / STATS ================= */
function newHero(cls,name){const C=CLS[cls];const h={v:1,dmg2:1,id:'h'+Date.now().toString(36)+(R1()*1e6|0).toString(36),name,cls,lvl:1,xp:0,pl:0,pxp:0,gold:0,
 sk:{},bar:[C.skills[0].id,null,null,null,null,null],spec:null,par:[],pb:[],look:{},gems:{},eq:{},inv:[],tier:0,t:Date.now()};
 h.sk[C.skills[0].id]={r:1,e:0,c:0};h.sk[C.skills[1].id]={r:1,e:0,c:0};
 h.eq.weapon=makeItem('weapon',1,0,cls);return h}
const skillDef=id=>{for(const c in CLS)for(const s of CLS[c].skills)if(s.id===id)return s;return null};
const spentSk=()=>Object.values(H.sk).reduce((a,s)=>a+s.r+s.e+(s.c?1:0),0);
const spAvail=()=>H.lvl+1-spentSk()+(H.spx||0);
function eff(id){const b=skillDef(id),st=H.sk[id]||{r:1,e:0,c:0};const s=Object.assign({},b);const rm=1+.15*(st.r-1)+(st.e?.2:0);
 if(s.m)s.m*=rm;if(s.mm)s.mm*=rm;if(s.dot)s.dot*=rm;if(s.t==='buff'&&s.buff!=='barrier')s.val*=1+.08*(st.r-1);if(s.t==='buff'&&s.buff==='barrier')s.val*=1+.1*(st.r-1);
 if(st.e){if(s.cd)s.cd*=.85;if(s.cost)s.cost*=.85}
 if(st.c===1){s.eb=.35;s.cb=.1;if(s.t==='buff'){s.val*=1.5}if(s.t==='summon')s.mm*=1.4;if(s.t==='dash'||s.t==='leap'||s.t==='blink')s.m=(s.m||0)*1.6}
 if(st.c===2){if(s.r)s.r*=1.35;if(s.t==='proj'){if(s.pierce||s.cnt)s.cnt=(s.cnt||1)+2,s.spread=(s.spread||.35)+.25;else s.pierce=1}
  if(s.t==='melee'){s.arc*=1.5;s.rng*=1.2}if(s.t==='summon')s.cnt+=1,s.max=(s.max||0)+1;if(s.t==='dash'||s.t==='blink'||s.t==='buff')s.cd*=.7}
 const rad=1+STATS.radius;if(s.r)s.r*=rad;return s}
function modText(b,c){const t=b.t;if(c===1)return t==='buff'?'Kraft: +50 % Wirkung':t==='summon'?'Kraft: +40 % Dienerschaden':(t==='dash'||t==='leap'||t==='blink')?'Kraft: +60 % Schaden':'Kraft: +35 % gegen Elite, +10 % Krit';
 return t==='proj'?(b.pierce||b.cnt?'Weite: +2 Geschosse':'Weite: durchschlägt Gegner'):t==='melee'?'Weite: +50 % Schlagbogen':t==='summon'?'Weite: +1 Diener':(t==='dash'||t==='blink'||t==='buff')?'Weite: −30 % Abklingzeit':'Weite: +35 % Radius'}
/* ================= ITEM MODELS v2 (Diablo-like ornate gear) ================= */
function wkOf(it){if(it.wk)return it.wk;const n=it.n||'';return /bogen/i.test(n)?'bow':/stab|zepter/i.test(n)?'staff':/sense|sichel/i.test(n)?'scythe':'sword'}
const IMAT={};
function imat(k){if(IMAT[k])return IMAT[k];const P=(c,ro,m,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:ro,metalness:m},o));let x;
 switch(k){case 'iron':x=P(0x6a6660,.5,1,{map:DT.metal,bumpMap:DT.metal,bumpScale:.01});break;case 'steel':x=P(0xc4c8d0,.26,1,{map:DT.metal,bumpMap:DT.metal,bumpScale:.006});break;
 case 'dark':x=P(0x2a2626,.34,1,{map:DT.metal,bumpMap:DT.metal,bumpScale:.008});break;case 'gold':x=P(0xd8a848,.24,1);break;case 'bronze':x=P(0xa8743a,.32,1);break;case 'silver':x=P(0xd8dce4,.18,1);break;
 case 'leather':x=P(0x3e2616,.68,0,{map:DT.leather,bumpMap:DT.leather,bumpScale:.02});break;case 'cloth':x=P(0x5a0c10,.9,0,{map:DT.cloth});break;case 'wood':x=P(0x4a2e1c,.7,0,{map:DT.wood,bumpMap:DT.wood,bumpScale:.02});break;
 case 'bone':x=P(0xe0d6bc,.55,0,{map:DT.bone,bumpMap:DT.bone,bumpScale:.02});break;case 'rune':x=P(0x1a0800,.4,.2,{emissive:0xff5a10,emissiveIntensity:3});break;
 case 'gem0':x=P(0xd0d4dc,.05,.1,{flatShading:true});break;case 'gem1':x=P(0x3060ff,.05,.2,{emissive:0x1030c0,emissiveIntensity:1.6,flatShading:true});break;
 case 'gem2':x=P(0xffc030,.05,.3,{emissive:0xc07000,emissiveIntensity:1.4,flatShading:true});break;case 'gem3':x=P(0xff4010,.05,.2,{emissive:0xff3000,emissiveIntensity:2.6,flatShading:true});break;
 case 'chain':x=P(0x8a8a88,.4,1);break;case 'gem4':x=P(0x30ff70,.05,.2,{emissive:0x10c040,emissiveIntensity:2.4,flatShading:true});break;case 'rune4':x=P(0x001a08,.4,.2,{emissive:0x30ff70,emissiveIntensity:3});break;case 'gem5':x=P(0xd070ff,.05,.2,{emissive:0x9020ff,emissiveIntensity:2.8,flatShading:true});break;case 'rune5':x=P(0x14001e,.4,.2,{emissive:0xc060ff,emissiveIntensity:3.4});break;case 'myth':x=P(0x2a1838,.3,.85);break;case 'mytht':x=P(0xe8d0ff,.2,1,{emissive:0x401060,emissiveIntensity:.6});break}return IMAT[k]=x}
function rmat(r){if(r===5)return {base:imat('myth'),trim:imat('mytht'),gem:imat('gem5'),rune:imat('rune5')};if(r===4)return {base:imat('dark'),trim:imat('gold'),gem:imat('gem4'),rune:imat('rune4')};return {base:imat(['iron','steel','steel','dark'][r]),trim:imat(['bronze','silver','gold','gold'][r]),gem:imat('gem'+r),rune:r===3?imat('rune'):null}}
const ext=(sh,d,b=.012,bs=.012)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:bs,bevelSegments:2,curveSegments:10});g.translate(0,0,-d/2);g.computeVertexNormals();return g};
const shp=(pts,close=1)=>{const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));return s};
const lat=(pts,seg=24)=>new THREE.LatheGeometry(pts.map(p=>V2(Math.max(1e-4,p[0]),p[1])),seg);
function rivets(g,m,pts,s=.018){for(const p of pts)mk(g,GEO.sph,m,p[0],p[1],p[2],s,s,s)}
function gemAt(g,m,x,y,z,s,flat){const ge=mk(g,geo('gemI',()=>new THREE.IcosahedronGeometry(.5,0)),m,x,y,z,s,s*1.25,flat?s*.6:s);return ge}
function itemModel(it,noGlow){const g=new THREE.Group(),r=it.r|0,v=(it.v|0)%3,R=rmat(r);
 switch(it.s){
 case 'weapon':{const k=wkOf(it);
  if(k==='sword'){const L=1.05+v*.12,W=.075+v*.012;
   mk(g,geo('blade'+v,()=>ext(shp([[-W,0],[-W*.92,L*.7],[-W*.55,L*.93],[0,L+.08],[W*.55,L*.93],[W*.92,L*.7],[W,0]]),.012,.01,.014)),R.base,0,.16,0);
   mk(g,GEO.box,imat('dark'),0,.16+L*.38,0,.018,L*.62,.03);if(R.rune)for(let q=0;q<5;q++)mk(g,GEO.box,R.rune,0,.3+q*.15,.019,.012,.07,.004);
   const gw=.2+v*.05;mk(g,geo('guard'+v,()=>ext(shp(v===1?[[-gw,.03],[-gw*.6,-.02],[0,-.03],[gw*.6,-.02],[gw,.03],[gw*1.15,.12],[gw*.7,.05],[0,.06],[-gw*.7,.05],[-gw*1.15,.12]]:[[-gw,-.025],[gw,-.025],[gw*1.1,.02],[gw*.95,.06],[0,.035],[-gw*.95,.06],[-gw*1.1,.02]]),.05,.012,.01)),R.trim,0,.12,0);
   if(v===2){mk(g,GEO.sph,imat('bone'),0,.15,.03,.09,.1,.08);for(const s of [-1,1])mk(g,GEO.sph,imat('gem3'),s*.025,.16,.07,.015,.015,.01)}else gemAt(g,R.gem,0,.13,.035,.05,1);
   mk(g,cylG(.04,.036,.26,10),imat('leather'),0,-.02,0);for(let q=0;q<5;q++)mk(g,torG(.5,.18),imat('leather'),0,-.12+q*.05,0,.088,.088,.05,Math.PI/2,0,0);
   mk(g,geo('pom',()=>new THREE.OctahedronGeometry(.5,1)),R.trim,0,-.2,0,.11,.12,.11);gemAt(g,R.gem,0,-.2,.045,.035,1);
   if(r>=2)rivets(g,R.trim,[[-gw*.8,.12,.03],[gw*.8,.12,.03]],.02)}
  else if(k==='staff'){const crv=new THREE.CatmullRomCurve3([[0,-.8,0],[.03,-.3,.02],[-.03,.3,-.02],[.02,.9,0],[0,1.15,0]].map(p=>new THREE.Vector3(...p)));
   mk(g,geo('stS',()=>new THREE.TubeGeometry(crv,40,.045,8)),imat('wood'),0,0,0);for(let q=0;q<4;q++)mk(g,torG(.5,.2),R.trim,0,-.6+q*.5,0,.1,.1,.08,Math.PI/2,0,0);
   for(let q=0;q<4;q++){const a=q/4*6.283;const hc=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,1.1,0),new THREE.Vector3(Math.cos(a)*.22,1.3,Math.sin(a)*.22),new THREE.Vector3(Math.cos(a)*.05,1.55,Math.sin(a)*.05));mk(g,new THREE.TubeGeometry(hc,12,.018,6),r===3?imat('dark'):R.trim,0,0,0)}
   gemAt(g,R.gem,0,1.36,0,.16);if(R.rune)mk(g,torG(.5,.03),R.rune,0,1.36,0,.42,.42,.42,1.2,0,0);if(r>=1){for(const s of [-1,1]){const ch=new THREE.Group();ch.position.set(s*.09,1.12,0);g.add(ch);for(let q=0;q<4;q++)mk(ch,torG(.5,.25),imat('chain'),0,-q*.04,0,.03,.04,.03,0,q%2?Math.PI/2:0,0);gemAt(ch,R.gem,0,-.18,0,.04)}}}
  else if(k==='bow'){const crv=new THREE.CatmullRomCurve3([[0,-.82,-.12],[0,-.7,.02],[0,-.38,.2],[0,0,.26+v*.04],[0,.38,.2],[0,.7,.02],[0,.82,-.12]].map(p=>new THREE.Vector3(...p)));
   mk(g,geo('bowT2'+v,()=>new THREE.TubeGeometry(crv,48,.03,7)),r===3?imat('dark'):imat('wood'),0,0,0);for(const s of [-1,1]){mk(g,geo('lp',()=>ext(shp([[-.03,0],[.03,0],[.015,.3],[-.015,.3]]),.04,.006,.006)),R.trim,0,s*.25,.2,1,1,1,s<0?Math.PI:0,Math.PI/2,0);mk(g,coneG(.5,1,6),r>=2?R.trim:imat('bone'),0,s*.84,-.13,.035,.14,.035,s<0?Math.PI+.5:-.5,0,0)}
   mk(g,cylG(.5,.5,1,4),imat('silver'),0,0,-.1,.005,1.62,.005);mk(g,cylG(.045,.045,.24,10),imat('leather'),0,0,.27+v*.04);for(let q=0;q<4;q++)mk(g,torG(.5,.18),imat('leather'),0,-.09+q*.06,.27+v*.04,.1,.1,.06,Math.PI/2,0,0);if(R.rune)for(const s of [-1,1])mk(g,GEO.box,R.rune,0,s*.5,.18,.01,.2,.015,s*.6,0,0);gemAt(g,R.gem,0,.17,.3+v*.04,.04,1)}
  else{const crv=new THREE.CatmullRomCurve3([[0,-.85,0],[.02,0,0],[-.03,.8,0],[0,1.3,0]].map(p=>new THREE.Vector3(...p)));mk(g,geo('scyS',()=>new THREE.TubeGeometry(crv,30,.042,8)),imat('wood'),0,0,0);
   const sh=shp([[0,0],[.15,.1],[.45,.16],[.8+v*.1,.02],[1.02+v*.12,-.32],[.72,-.06],[.4,-.03],[.1,-.1]]);mk(g,geo('scyB'+v,()=>ext(sh,.015,.01,.012)),R.rune?imat('dark'):R.base,0,1.24,0,1,1,1,0,-Math.PI/2,0);
   if(R.rune)mk(g,geo('scyR'+v,()=>ext(shp([[.2,.06],[.5,.1],[.8+v*.1,-.02],[.5,.05]]),.004,.002,.002)),R.rune,0,1.24,0,1,1,1,0,-Math.PI/2,0);
   mk(g,GEO.sph,imat('bone'),0,1.3,0,.15,.17,.16);for(const s of [-1,1])mk(g,GEO.sph,imat('gem'+Math.max(1,r)),s*.04,1.31,.12,.03,.03,.02);mk(g,torG(.5,.22),R.trim,0,1.12,0,.12,.12,.1,Math.PI/2,0,0)}
  break}
 case 'helm':{mk(g,geo('helmL',()=>lat([[0,.42],[.14,.41],[.22,.36],[.25,.25],[.26,.08],[.25,-.12],[.2,-.18]],28)),R.base,0,0,0,1,1,1.05);
  mk(g,geo('helmF',()=>ext(shp([[-.2,-.18],[.2,-.18],[.22,.1],[.12,.18],[-.12,.18],[-.22,.1]]),.03,.01,.01)),R.base,0,.02,.24,1,1,1,-.08,0,0);
  for(const s of [-1,1])mk(g,GEO.box,imat('dark'),s*.07,.07,.27,.1,.02,.02);mk(g,GEO.box,imat('dark'),0,-.05,.27,.02,.14,.02);
  mk(g,geo('crest',()=>ext(shp([[0,0],[.02,.5],[0,.55],[-.02,.5]]),.06,.01,.01)),R.trim,0,.15,0,1,1,1,0,Math.PI/2,-Math.PI/2+.3);mk(g,torG(.5,.06),R.trim,0,-.12,0,.52,.52,.55,Math.PI/2,0,0);
  rivets(g,R.trim,Array.from({length:10},(_,i)=>{const a=i/10*6.283;return [Math.sin(a)*.26,-.1,Math.cos(a)*.27]}),.016);
  if(v===1)hornPair(g,r===3?0x1a1414:0xd8ccb0,.62,.2,.22,r===3?'metal':'bone');else if(v===2)for(const s of [-1,1]){const w=mk(g,geo('wingH',()=>ext(shp([[0,0],[.08,.05],[.28,.35],[.12,.22],[.2,.42],[.04,.2],[0,.12]]),.02,.006,.006)),R.trim,s*.24,.08,0,s,1,1,0,s*.2,0)}
  gemAt(g,R.gem,0,.2,.27,.05,1);if(R.rune)for(const s of [-1,1])mk(g,GEO.box,R.rune,s*.11,.14,.265,.06,.012,.006,0,0,s*.3);break}
 case 'chest':{mk(g,geo('cuir',()=>lat([[0,-.42],[.27,-.42],[.3,-.3],[.33,-.05],[.38,.18],[.36,.3],[.26,.38],[.12,.42],[0,.42]],28)),R.base,0,0,0,1,1,.7);
  for(let q=0;q<3;q++)mk(g,torG(.5,.05,Math.PI*1.05),R.trim,0,-.36+q*.09,.02,.62-q*.0,.62,.48,Math.PI/2+.05,0,Math.PI*1.475);
  mk(g,torG(.5,.12),R.trim,0,.38,0,.3,.3,.22,Math.PI/2,0,0);mk(g,geo('emb',()=>ext(shp([[0,-.14],[.11,-.04],[.1,.08],[0,.12],[-.1,.08],[-.11,-.04]]),.02,.008,.008)),r>=2?R.trim:imat('dark'),0,.12,.25);gemAt(g,R.gem,0,.13,.28,.05,1);
  for(const s of [-1,1]){const p=new THREE.Group();p.position.set(s*.38,.32,0);p.rotation.z=s*-.45;g.add(p);for(let q=0;q<3;q++)mk(p,capG(.5,Math.PI/2),q===0?R.base:R.base,s*q*.04,-q*.07,0,.36-q*.03,.26-q*.03,.34-q*.03);mk(p,torG(.5,.05),R.trim,0,0,0,.36,.36,.34,Math.PI/2,0,0);if(v===2)mk(p,coneG(.5,1,6),R.trim,0,.14,0,.06,.24,.06)}
  for(let q=0;q<4;q++){const a=(q-1.5)*.35;mk(g,geo('tasset',()=>ext(shp([[-.08,0],[.08,0],[.07,-.18],[-.07,-.18]]),.015,.006,.006)),R.base,Math.sin(a)*.32,-.44,Math.cos(a)*.24,1,1,1,0,a,0)}
  if(R.rune)mk(g,GEO.box,R.rune,0,-.12,.235,.22,.015,.006);rivets(g,R.trim,[[-.2,.25,.2],[.2,.25,.2],[-.24,-.2,.18],[.24,-.2,.18]],.02);break}
 case 'gloves':{for(const s of [-1,1]){const h=new THREE.Group();h.position.x=s*.24;h.rotation.set(0,s*-.2,s*.1);g.add(h);
  mk(h,geo('cuff',()=>lat([[.1,0],[.12,.08],[.16,.3],[.17,.34],[0,.34]],20)),R.base,0,.04,0);mk(h,torG(.5,.1),R.trim,0,.36,0,.34,.34,.3,Math.PI/2,0,0);
  mk(h,geo('back',()=>ext(shp([[-.09,0],[.09,0],[.08,-.18],[-.08,-.18]]),.05,.012,.01)),R.base,0,.02,.02);mk(h,GEO.box,imat('leather'),0,-.08,-.03,.17,.2,.05);
  for(let f=0;f<4;f++){let par=h,y=-.18;for(let q=0;q<3;q++){const seg=new THREE.Group();seg.position.set(q?0:-.06+f*.04,y,q?0:.02);seg.rotation.x=.25;par.add(seg);mk(seg,GEO.box,R.base,0,-.035,0,.034,.07,.045);par=seg;y=-.07}}
  mk(h,GEO.box,R.base,s*-.11,-.1,.03,.04,.12,.05,0,0,s*.5);if(r>=2)for(let q=0;q<3;q++)mk(h,coneG(.5,1,5),R.trim,-.04+q*.04,-.2,.06,.02,.06,.02,-1.2,0,0);if(R.rune)mk(h,GEO.box,R.rune,0,-.08,.05,.1,.012,.01)}break}
 case 'pants':{mk(g,torG(.5,.08),imat('leather'),0,.36,0,.64,.64,.4,Math.PI/2,0,0);mk(g,GEO.box,R.trim,0,.36,.16,.08,.07,.02);
  for(const s of [-1,1]){mk(g,geo('cuis',()=>lat([[0,-.3],[.12,-.3],[.15,-.05],[.16,.2],[.0,.24]],18)),R.base,s*.16,.1,0);mk(g,geo('grv',()=>lat([[0,-.3],[.09,-.3],[.11,-.1],[.11,.2],[0,.22]],18)),R.base,s*.16,-.42,0);
   mk(g,capG(.5,Math.PI/2),R.trim,s*.16,-.22,.06,.18,.12,.16,Math.PI/2,0,0);if(v>=1)mk(g,coneG(.5,1,6),R.trim,s*.16,-.22,.15,.04,.12,.04,Math.PI/2,0,0);
   for(let q=0;q<2;q++)mk(g,geo('tasset',()=>ext(shp([[-.08,0],[.08,0],[.07,-.18],[-.07,-.18]]),.015,.006,.006)),R.base,s*(.1+q*.12),.32,.17,1,1,1,0,s*q*.3,0)}
  if(R.rune)mk(g,GEO.box,R.rune,0,.1,.17,.08,.012,.006);break}
 case 'boots':{for(const s of [-1,1]){const b=new THREE.Group();b.position.x=s*.19;b.rotation.y=s*-.12;g.add(b);
  mk(b,geo('bootL',()=>lat([[0,-.1],[.1,-.1],[.11,.1],[.12,.36],[.14,.42],[0,.42]],18)),R.base,0,.0,0);mk(b,capG(.5,Math.PI/2),R.trim,0,.4,.05,.2,.12,.18,Math.PI/2.6,0,0);
  for(let q=0;q<4;q++)mk(b,capG(.5,Math.PI/2),R.base,0,-.08,.1+q*.06,.2-q*.015,.14,.12,Math.PI/2,0,0);mk(b,GEO.box,imat('leather'),0,-.16,.08,.19,.04,.42);
  if(v===2)mk(b,coneG(.5,1,6),R.trim,0,-.08,-.15,.04,.1,.04,-Math.PI/2,0,0);if(R.rune)mk(b,GEO.box,R.rune,0,.15,.115,.012,.14,.006)}break}
 case 'amulet':{const pts=[];for(let q=0;q<=14;q++){const a=Math.PI*(.15+q/14*.7);pts.push(new THREE.Vector3(Math.cos(a)*.42,.15+Math.sin(a)*.42,0))}pts.forEach((p,q)=>mk(g,torG(.5,.25),imat('chain'),p.x,p.y,0,.05,.07,.05,0,q%2?Math.PI/2:0,0));
  const fr=shp([[0,-.32],[.18,-.08],[.12,.14],[0,.2],[-.12,.14],[-.18,-.08]]);const hole=new THREE.Path();hole.absarc(0,-.04,.08,0,Math.PI*2,true);fr.holes.push(hole);mk(g,geo('amF',()=>ext(fr,.035,.012,.012)),R.trim,0,-.05,0);
  gemAt(g,R.gem,0,-.09,0,.17);for(const a of [0,2.1,4.2])mk(g,coneG(.5,1,5),R.trim,Math.sin(a)*.22,-.09+Math.cos(a)*.22,0,.03,.1,.03,0,0,-a);if(R.rune)mk(g,torG(.5,.06),R.rune,0,-.09,.02,.26,.26,.2)}break;
 case 'ring':{mk(g,torG(.5,.16),R.trim,0,0,0,.5,.5,.62);for(const s of [-1,1])mk(g,torG(.5,.08),R.trim,0,0,s*.05,.52,.52,.5);for(let q=0;q<4;q++){const a=q/4*6.283+.78;mk(g,coneG(.5,1,4),R.trim,Math.cos(a)*.08,.27,Math.sin(a)*.08,.025,.12,.025,Math.sin(a)*.4,0,-Math.cos(a)*.4)}
  mk(g,cylG(.12,.08,.06,10),R.trim,0,.24,0);gemAt(g,R.gem,0,.32,0,.2);if(R.rune)mk(g,torG(.5,.04),R.rune,0,0,0,.56,.56,.66)}break}
 g.traverse(o=>{if(o.isMesh){o.castShadow=true}});if(r===3&&!noGlow)addGlow(g,0xff6a20,.9,0,.3,0);return g}
let ITEMENV=null;
const ICON={r:null,sc:null,cam:null,c:{}};
function iconInit(){if(ICON.r)return true;try{const c=document.createElement('canvas');c.width=c.height=256;ICON.r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){ICON.r=null;return false}
 ICON.r.outputEncoding=THREE.sRGBEncoding;ICON.r.toneMapping=THREE.ACESFilmicToneMapping;ICON.r.toneMappingExposure=1.15;ICON.r.setClearColor(0,0);ICON.sc=new THREE.Scene();
 if(THREE.RoomEnvironment){try{const pm=new THREE.PMREMGenerator(ICON.r);ITEMENV=pm.fromScene(new THREE.RoomEnvironment(),.03).texture;ICON.sc.environment=ITEMENV}catch(e){}}
 ICON.sc.add(new THREE.HemisphereLight(0xfff4e8,0x2a2020,.5));const k=new THREE.DirectionalLight(0xfff0e0,2.2);k.position.set(2.5,3,4);const rim=new THREE.DirectionalLight(0xff9a50,2.2);rim.position.set(-3,1.5,-3);const fill=new THREE.DirectionalLight(0x7a98ff,.7);fill.position.set(-3,-1,2);ICON.sc.add(k,rim,fill);ICON.cam=new THREE.PerspectiveCamera(26,1,.05,50);return true}
function snap(obj,dist=1.9,yo=.1){ICON.sc.add(obj);obj.updateMatrixWorld(true);const b=new THREE.Box3();obj.traverse(o=>{if(o.isMesh){o.geometry.boundingBox||o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}});
 const sz=b.getSize(new THREE.Vector3()),ct=b.getCenter(new THREE.Vector3()),d=Math.max(sz.x,sz.y,sz.z)*dist;ICON.cam.position.set(ct.x+d*.08,ct.y+d*yo,ct.z+d);ICON.cam.lookAt(ct);ICON.r.render(ICON.sc,ICON.cam);const u=ICON.r.domElement.toDataURL('image/png');ICON.sc.remove(obj);return u}
function iconFor(it){const key=[it.s,it.s==='weapon'?wkOf(it):'',it.r,it.v|0].join('|');if(ICON.c[key])return ICON.c[key];if(!iconInit())return '';
 const m=itemModel(it,true);if(it.s==='weapon')m.rotation.set(.15,.55,-Math.PI/4.2);else if(it.s==='helm')m.rotation.set(.2,-.55,0);else if(it.s==='ring')m.rotation.set(.75,.35,0);else if(it.s==='amulet')m.rotation.set(.15,-.3,0);else if(it.s==='chest')m.rotation.set(.12,-.4,0);else m.rotation.set(.18,-.5,0);
 return ICON.c[key]=snap(m,it.s==='weapon'?1.12:it.s==='ring'?1.9:1.6)}

let portraitUrl='';
function makePortrait(){portraitUrl='';if(!H||!GL.c[glf(H.cls)]||!iconInit())return;const r=glChar(H.cls);if(!r)return;r.mixer.update(.4);r.root.updateMatrixWorld(true);const hb=boneOf(r.m,'Head');if(!hb)return;
 ICON.sc.add(r.root);r.root.updateMatrixWorld(true);const hp=new THREE.Vector3();hb.getWorldPosition(hp);ICON.cam.position.set(hp.x+.12,hp.y+.1,hp.z+.62);ICON.cam.lookAt(hp.x,hp.y+.06,hp.z);ICON.r.render(ICON.sc,ICON.cam);portraitUrl=ICON.r.domElement.toDataURL('image/png');const hy=hp.y;ICON.cam.position.set(hp.x+.6,hy*.55,hp.z+5.4);ICON.cam.lookAt(hp.x,hy*.5,hp.z);ICON.r.render(ICON.sc,ICON.cam);bodyUrl=ICON.r.domElement.toDataURL('image/png');ICON.sc.remove(r.root);
 const im=$('portImg');if(im)im.src=portraitUrl}

/* stat comparison */
function calcStats(eq){const C=CLS[H.cls];const s={prim:10+H.lvl*3,vit:10+H.lvl*2,crit:.05,critd:.5,aspd:0,dmg:0,armor:H.lvl*3,life:0,lifehit:0,ls:0,cdr:0,resgen:0,move:0,aoe:0,single:0,elite:0,minion:0,dot:0,radius:0,killres:0,wdmg:8,asp:{}};
 for(const k of EQS){const it=eq[k];if(!it)continue;if(it.s==='weapon')s.wdmg=it.b;else s.armor+=it.b;for(const [a,v] of it.a){s[a]+=AFX[a].p?v/100:v}if(it.lg)s.asp[it.lg]=1}
 parStats(s);setStats(s,eq);gemStats(s,eq);mythStats(s,eq);
 if(H.spec){const sp=C.specs.find(x=>x.id===H.spec);if(sp)for(const k in sp.p)s[k]+=sp.p[k]}
 if(s.asp.cdr)s.cdr+=.2;if(s.asp.ls)s.ls+=.04;if(s.asp.wide)s.radius+=.2;s.cdr=Math.min(.6,s.cdr);
 s.maxhp=Math.round(80+H.lvl*18+s.vit*4+s.life);s.dr=Math.min(.8,s.armor/(s.armor+20*ZONE.mlvl+80));return s}
function compute(){if(!H)return;STATS=calcStats(H.eq);P.hp=Math.min(P.hp,STATS.maxhp)}
const dmgIdx=s=>s.wdmg*(1+s.prim/100)*(1+s.dmg+(s.single+s.aoe)/2+s.elite*.25+(s.asp.exec?.12:0)+(s.asp.nova?.1:0)+(s.asp.chain?.09:0))*(1+Math.min(1,s.crit)*s.critd)*(1+s.aspd)*(1+s.cdr*.3);
const tough=s=>s.maxhp/(1-s.dr)*(1+s.ls*3+(s.asp.barrier?.1:0));
function eqSlotFor(it){if(it.s!=='ring')return it.s;return !H.eq.ring1?'ring1':!H.eq.ring2?'ring2':itemPower(H.eq.ring1)<=itemPower(H.eq.ring2)?'ring1':'ring2'}
function cmpItem(it){const slot=eqSlotFor(it),old=H.eq[slot]||null,eq=Object.assign({},H.eq);eq[slot]=it;const a=calcStats(H.eq),b=calcStats(eq);
 const dd=dmgIdx(b)/dmgIdx(a)-1,dt=tough(b)/tough(a)-1;return {slot,old,a,b,dd,dt,score:dd*.62+dt*.38}}
function cmpHtml(c){const {a,b}=c;const pc=v=>(v>0?'+':'')+(v*100).toFixed(1).replace('.',',')+' %',nm=v=>(v>0?'+':'')+fmt(Math.round(v)).replace(/^\+?-/,'−');
 const rows=[['Schaden',c.dd,pc(c.dd)],['Zähigkeit',c.dt,pc(c.dt)],['Leben',b.maxhp-a.maxhp,nm(b.maxhp-a.maxhp)],['Rüstung',b.armor-a.armor,nm(b.armor-a.armor)],['Waffenschaden',b.wdmg-a.wdmg,nm(b.wdmg-a.wdmg)],[CLS[H.cls].prim,b.prim-a.prim,nm(b.prim-a.prim)],
  ['Krit-Chance',b.crit-a.crit,pc(b.crit-a.crit)],['Krit-Schaden',b.critd-a.critd,pc(b.critd-a.critd)],['Angriffstempo',b.aspd-a.aspd,pc(b.aspd-a.aspd)],['Abklingzeit-Reduktion',b.cdr-a.cdr,pc(b.cdr-a.cdr)],['Einzelzielschaden',b.single-a.single,pc(b.single-a.single)],['Flächenschaden',b.aoe-a.aoe,pc(b.aoe-a.aoe)],
  ['Lebensraub',b.ls-a.ls,pc(b.ls-a.ls)],['Lauftempo',b.move-a.move,pc(b.move-a.move)]].filter(r=>Math.abs(r[1])>1e-6);
 const v=c.score>.002?['up','▲ Verbesserung']:c.score<-.002?['dn','▼ Verschlechterung']:['eq','≈ Gleichwertig'];
 return `<div class="verdict ${v[0]}">${v[1]}</div><table class="cmpT">${rows.map(r=>`<tr><td>${r[0]}</td><td class="${r[1]>0?'up':'dn'}">${r[1]>0?'▲':'▼'} ${r[2]}</td></tr>`).join('')}</table>`}


/* paragon board */
const BC={};
/* items */
const WK={knight:'sword',mage:'staff',hunter:'bow',caller:'scythe'};
function makeItem(slot,il,rar,cls,forceLeg){il=clamp(Math.round(il),1,1000);if(forceLeg)rar=3;const R=RAR[rar];const s=slot;
 const nm=s==='weapon'?BASEN.weapon[cls||H.cls]:BASEN[s];const base=nm[R1()*nm.length|0];
 const b=s==='weapon'?Math.round(14*baseScale(s,il)*(.9+R1()*.2)*R.mul):Math.round((s==='amulet'||s==='ring'?2:5)*baseScale(s,il)*(.9+R1()*.2)*R.mul);
 const pool=AFXK.slice();const a=[];for(let k=0;k<R.af;k++){const i=R1()*pool.length|0;const key=pool.splice(i,1)[0];const v=AFX[key].v(ilA(il))*(.75+R1()*.5);a.push([key,AFX[key].p?Math.round(v*10)/10:Math.round(v)])}
 let lg=null,name=base;if(rar===3){const asp=ASP[R1()*ASP.length|0];lg=asp.id;name=base+' '+asp.n}else if(rar>0)name=PRE[R1()*PRE.length|0]+' '+base;
 const it={id:'i'+(R1()*1e9|0).toString(36),s,r:rar,il,n:name,b,a,lg,v:R1()*3|0,wk:s==='weapon'?WK[cls||H.cls]:undefined};rollSockets(it);return it}
function rollRarity(bonus){const r=R1()*100;const lt=TIERS[ZONE.tier].lt;const leg=(1.2+lt*1.2+bonus*3)*RATE.drop*1.6,rare=(10+lt*4+bonus*12)*RATE.drop,mag=40+bonus*10;
 return r<leg?3:r<leg+rare?2:r<leg+rare+mag?1:0}
const SLOTSPOOL=['weapon','helm','chest','gloves','pants','boots','amulet','ring'];
function itemPower(it){return it?it.b+it.a.length*it.il*2+(it.lg?it.il*6:0):0}

/* ================= SAVE ================= */
const SAVE={db:null,uid:null,busy:false,pend:false,dbTried:false};
const LSK='aschenkrone.heroes';
function lsGet(){try{return JSON.parse(localStorage.getItem(LSK)||'{}')}catch(e){return {}}}
function lsSet(o){try{localStorage.setItem(LSK,JSON.stringify(o))}catch(e){}}
function serial(){return JSON.parse(JSON.stringify(H))}
async function save(){if(!H)return;H.t=Date.now();const o=lsGet();o[H.id]=serial();lsSet(o);
 if(!SAVE.db||!SAVE.uid)return;if(SAVE.busy){SAVE.pend=true;return}SAVE.busy=true;
 try{await SAVE.db.doc(`data/users/${SAVE.uid}/${H.id}`).set(serial())}catch(e){}SAVE.busy=false;if(SAVE.pend){SAVE.pend=false;save()}}
async function listHeroes(){const map=lsGet();if(SAVE.db&&SAVE.uid){try{const snap=await Promise.race([SAVE.db.collection(`data/users/${SAVE.uid}`).get(),new Promise((_,j)=>setTimeout(()=>j(0),10000))]);
  for(const d of snap.docs){const h=d.data();if(h&&h.id&&(!map[h.id]||(h.t||0)>(map[h.id].t||0)))map[h.id]=JSON.parse(JSON.stringify(h))}}catch(e){}}
 return Object.values(map).filter(h=>h&&h.id&&CLS[h.cls]).sort((a,b)=>(b.t||0)-(a.t||0))}
async function delHero(id){const o=lsGet();delete o[id];lsSet(o);if(SAVE.db&&SAVE.uid){try{await SAVE.db.doc(`data/users/${SAVE.uid}/${id}`).delete()}catch(e){}}renderTitle()}

/* ================= NET ================= */
const NET={cap:null,room:null,code:null,host:false,me:null,seq:1,hits:[],kills:[],dmg:[],fx:[],seen:{},remote:new Map(),hostPeer:null,noHost:0,lastSend:0,client:false,partyN:1};
function isClient(){return !!NET.room&&!NET.host}
function pushFx(arr){NET.fx.push([NET.seq++,...arr]);if(NET.fx.length>8)NET.fx.shift()}
const zkey=()=>ZONE.type+':'+ZONE.seed+':'+ZONE.depth;

/* ================= ZONES ================= */
function zoneMlvl(tier,depth){const t=TIERS[tier];return t.fix?t.fix+depth-1+Math.floor(H.pl/5):Math.min(99,H.lvl+t.off+Math.floor((depth-1)/2))}
function enterTown(){sfx('portal');ZONE={type:'town',seed:1,depth:0,tier:H.tier,mlvl:Math.max(1,H.lvl),bossDead:0};ZONE.key=zkey();buildZone(genTown());placeAtStart();P.pot=4;compute();P.hp=STATS.maxhp;updZoneLabel();save()}
function enterDungeon(seed,depth,tier,mlvl,spawn){sfx('portal');ZONE={type:'dun',seed,depth,tier,mlvl:mlvl||zoneMlvl(tier,depth),bossDead:0};ZONE.key=zkey();const map=genDungeon(seed,depth);buildZone(map);placeAtStart();questEvent('depth',depth);
 if(spawn)spawnMonsters(map);compute();updZoneLabel();save()}
function placeAtStart(){P.x=tc(MAP.start.cx);P.z=tc(MAP.start.cy)+(MAP.type==='town'?0:1.5);P.dash=null;for(const m of minions)m.x=P.x+R1()-.5,m.z=P.z+R1()-.5}
function updZoneLabel(){updQuestHud();if(ZONE.type==='story'){$('zone').innerHTML='Thron der Asche<small>Kapitel 1 · Monsterstufe '+ZONE.mlvl+(NET.room?' · Gruppe':'')+'</small>';return}if(ZONE.type==='raid'){$('zone').innerHTML=esc(RAIDS[ZONE.depth].n)+'<small>Dungeon · Monsterstufe '+ZONE.mlvl+' · '+esc(TIERS[ZONE.tier].n)+(NET.room?' · Gruppe':'')+'</small>';return}$('zone').innerHTML=ZONE.type==='town'?'Glutfeste<small>Lager · Weltstufe '+esc(TIERS[H.tier].n)+'</small>':
 'Gewölbe der Asche · Tiefe '+ZONE.depth+'<small>Monsterstufe '+ZONE.mlvl+' · '+esc(TIERS[ZONE.tier].n)+(NET.room?' · Gruppe':'')+'</small>'}
function spawnMonsters(map){const r=rng(map.seed*3+1);const dep=ZONE.depth;
 for(let k=1;k<map.rooms.length;k++){const o=map.rooms[k];const boss=k===map.rooms.length-1;
  if(boss){spawnMon(4,tc(o.cx),tc(o.cy),false);for(let q=0;q<3;q++)spawnMon(0,tc(o.cx)+(r()-.5)*6,tc(o.cy)+(r()-.5)*6,false);continue}
  const n=clamp(Math.round(o.w*o.h/14)+(r()*3|0),3,9);const elitePack=r()<.18+ZONE.tier*.05;
  for(let q=0;q<n;q++){const roll=r();const ty=roll<.4?0:roll<.65?1:roll<.85?2:(dep>1||r()<.5?3:0);const x=tc(o.x+1+r()*(o.w-2)),z=tc(o.y+1+r()*(o.h-2));if(!walk(x,z))continue;spawnMon(ty,x,z,elitePack&&q===0)}}}
function spawnMon(type,x,z,elite){const d=MON[type];const tier=TIERS[ZONE.tier];const L=ZONE.mlvl;const sc=1+.6*(NET.partyN-1);
 const mh=mhp(L)*d.hp*tier.hp*(elite?3.2:1)*sc;const md=makeMon(type,elite);const size=d.sz*(elite?1.2:1);md.root.scale.setScalar(size);md.root.position.set(x,0,z);scene.add(md.root);
 const m={id:monId++,type,x,z,r:R1()*6,hp:mh,mh,dm:mdm(L)*d.dm*tier.dm*(elite?1.5:1),elite:elite?1:0,boss:d.boss||0,aggro:0,cd:1+R1(),atk:0,atkHit:0,size,md,slow:0,flash:0,dying:0,t:R1()*9,slamT:6,summoned:0,sc};
 mons.push(m);return m}
const hpFrac=m=>isClient()?m.pct/100:m.hp/m.mh;

/* ================= COMBAT ================= */
function buffV(k){let v=0;for(const b of P.buffs)if(b.k===k)v+=b.v;return v}
function calcDmg(s,base,m,o={}){const S=STATS;let v=base*S.wdmg*(1+S.prim/100)*2.8*ADM.mult;let add=S.dmg+buffV('dmg');
 if(s&&s.tag==='single')add+=S.single;if(s&&s.tag==='aoe')add+=S.aoe;if(o.dot)add+=S.dot;if(o.minion)add+=S.minion;
 if(m&&(m.elite||m.boss))add+=S.elite+(s&&s.eb||0);const f=m?hpFrac(m):1;if(S.asp.exec&&f<.35)add+=.4;if(s&&s.exec&&f<.4)v*=2;
 v*=1+add;const crit=(s&&s.fcrit)||R1()<S.crit+(s&&s.cb||0);if(crit)v*=1+S.critd;v*=.9+R1()*.2;return {v:Math.max(1,Math.round(v)),crit}}
function hitMon(m,s,base,o={}){if(!m||m.dying||(!isClient()&&m.hp<=0))return;const {v,crit}=calcDmg(s,base,m,o);if(!o.el)o.el=vx(s).el||'phys';applyHit(m,v,crit,o);if(!o.noProc&&!o.minion){mythHit(m,s,crit);if(STATS.setN>=4)setProc(m,crit);gemProc(m)}
 if(!o.noProc){const S=STATS;if(S.asp.nova&&R1()<.12){ringFx(m.x,m.z,3.5,0xff6a1a,.4);puff(m.x,1,m.z,0xff6a1a,12,5,1,.5);for(const t of monsNear(m.x,m.z,3.5))if(t!==m)hitMon(t,null,.8,{noProc:1})}
  if(S.asp.chain&&R1()<.15){const ts=monsNear(m.x,m.z,9).filter(t=>t!==m).slice(0,3);if(ts.length){boltFx([[m.x,m.z],...ts.map(t=>[t.x,t.z])],0x9ad8ff);for(const t of ts)hitMon(t,null,.6,{noProc:1})}}}}
function applyHit(m,v,crit,o){m.flash=.12;if(!o.dot){sfx(crit?'crit':'hit',{skel:m.type===0,flesh:m.type!==0});const es=elSfx(o.el);if(es)sfx(es,{v:.6})}if(!o.dot)impact(m.x,1.1*Math.min(1.6,m.size),m.z,o.el||'phys',crit?.9:.55,m);if(crit){flash(m.x,1.2,m.z,0xffd060,1.5,5,.15);shake(.07);gfxPulse(.16);decal(m.x,m.z,.3,'burst',0xffd060,.3,{add:1,grow:5,op:.7})}num(m.x,m.z,fmt(v),o.minion?'#9effd0':o.dot?'#b8ff7a':'#fff',crit,2.2*m.size);
 const S=STATS;if(!o.dot&&!o.minion){const heal=Math.min(STATS.maxhp*.03,v*S.ls)+S.lifehit;if(heal>0)P.hp=Math.min(STATS.maxhp,P.hp+heal)}
 if(isClient()){NET.hits.push([NET.seq++,m.id,v]);if(NET.hits.length>16)NET.hits.shift();m.pct=Math.max(0,m.pct-v/(m.estMh||1e9)*100);return}
 if(m.slow!==undefined&&o.slow)m.slow=2;m.aggro=1;m.hp-=v;if(m.hp<=0)killMon(m)}
function monsNear(x,z,r){const o=[];for(const m of mons){if(m.dying||(isClient()?m.pct<=0:m.hp<=0))continue;const dx=m.x-x,dz=m.z-z;const rr=r+m.size*.4;if(dx*dx+dz*dz<=rr*rr)o.push(m)}
 return o.sort((a,b)=>((a.x-x)**2+(a.z-z)**2)-((b.x-x)**2+(b.z-z)**2))}
function killMon(m){if(m.dying)return;setDying(m);m.hp=0;deathFx(m);sfx('death',{skel:m.type===0});
 if(!isClient()){if(NET.room){NET.kills.push([NET.seq++,m.id,m.type,Math.round(m.x*10),Math.round(m.z*10),m.elite,m.boss]);if(NET.kills.length>10)NET.kills.shift()}
  reward(m.type,m.x,m.z,m.elite,m.boss,ZONE.mlvl);
  if(MON[m.type].story)storyKill(m.type,m.x,m.z);else if(MON[m.type].rb)raidKill(m.type,m.x,m.z);else if(m.boss){ZONE.bossDead=1;bossPortals()}}onKillLocal(m)}
function bossPortals(){if(!MAP||MAP.type!=='dun'||MAP.bossDone)return;MAP.bossDone=1;const b=MAP.boss;addPortal({cx:b.cx-1,cy:b.cy,kind:'next'});addPortal({cx:b.cx+2,cy:b.cy,kind:'town'});
 msg('Varkoth fällt. Ein Portal in die Tiefe öffnet sich.','#ff9a3a');$('boss').classList.add('hidden')}
function reward(type,x,z,elite,boss,L){const d=Math.hypot(P.x-x,P.z-z);if(d>50||P.dead)return;
 gainXP(mxp(L)*MON[type].xp*(elite?3:1)*TIERS[ZONE.tier].xp*RATE.xp);
 if(STATS.killres)P.res=Math.min(100,P.res+STATS.killres);
 if(MON[type]&&MON[type].story)storyReward(x,z,L);if(MON[type]&&MON[type].rb){raidReward(type,x,z,L);return}if(R1()<mythChance(elite,boss))dropItem(x+(R1()-.5)*1.5,z+(R1()-.5)*1.5,{it:makeMythic(L)});
 const il=L;let n=0;if(boss)n=6+(R1()*3|0);else if(elite)n=2+(R1()<.6?1:0);else if(R1()<.14*RATE.drop)n=1;
 for(let k=0;k<n;k++){const rr=boss&&k<2?3:rollRarity(elite?1:boss?2:0);dropItem(x+(R1()-.5)*2,z+(R1()-.5)*2,{it:makeItem(SLOTSPOOL[R1()*8|0],il,rr)})}
 if(R1()<(boss?1:elite?.8:.35))dropItem(x+(R1()-.5)*1.5,z+(R1()-.5)*1.5,{gold:Math.round(4*RATE.gold*Math.pow(1.1,L)*(1+R1())*(boss?8:elite?3:1))});
 if(R1()<(elite?.4:.07))dropItem(x,z,{pot:1});
 if(R1()<(boss?1:elite?.45:.05*RATE.drop))gemLoot(x+(R1()-.5)*1.6,z+(R1()-.5)*1.6,randGem(L))}
function dropItem(x,z,o){if(!walk(x,z)){x=P.x;z=P.z}const g=new THREE.Group();g.position.set(x,0,z);
 if(o.it){const col=new THREE.Color(RAR[o.it.r].c).getHex();const m=itemModel(o.it);const big=o.it.s==='weapon'?.55:.5;m.scale.setScalar(big);m.position.y=.35;if(o.it.s==='weapon')m.rotation.set(0,0,Math.PI/2.2);g.add(m);o.spin=m;
  const base=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT.ring,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,opacity:.7}));base.rotation.x=-Math.PI/2;base.position.y=.04;base.scale.setScalar(.7);g.add(base);
  if(o.it.r>=2){const beam=new THREE.Mesh(geo('beam',()=>new THREE.CylinderGeometry(.06,.3,8,10,1,true)),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:o.it.r===3?.5:.3,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=4;g.add(beam);flash(x,1,z,col,2,6,.6)}
  emit({x,y:.5,z,col,n:12,spd:2.5,size:.4,life:.6,up:2})}
 else if(o.pot){const m=new THREE.Group();mk(m,GEO.sph,M(0xd32f2f,'plain',{e:0x801010,ro:.1}),0,.2,0,.32,.36,.32);mk(m,cylG(.5,.5,1,8),M(0xd8d0c0,'plain',{ro:.1}),0,.42,0,.1,.12,.1);mk(m,cylG(.5,.5,1,8),M(0x6a4a2a,'wood'),0,.5,0,.08,.06,.08);g.add(m);addGlow(g,0xff3030,.8,0,.25,0)}
 else{for(let k=0;k<6;k++)mk(g,cylG(.5,.5,1,14),M(0xffc83a,'gold',{e:0x553300}),(R1()-.5)*.45,.03+k*.035,(R1()-.5)*.45,.2,.04,.2,(R1()-.5)*.3,0,(R1()-.5)*.3);emit({x,y:.3,z,col:0xffd24a,n:6,spd:2,size:.25,life:.4,streak:1})}
 scene.add(g);loot.push(Object.assign({x,z,mesh:g,t:0},o))}
function gainXP(v){if(H.lvl<MAXL){H.xp+=v;while(H.lvl<MAXL&&H.xp>=xpNeed(H.lvl)){H.xp-=xpNeed(H.lvl);H.lvl++;levelUp(false)}if(H.lvl>=MAXL)H.xp=0}
 else{H.pxp+=v;while(H.pxp>=pxpNeed(H.pl)){H.pxp-=pxpNeed(H.pl);H.pl++;levelUp(true)}}}
function levelUp(par){compute();P.hp=STATS.maxhp;sfx('level');const lc=par?0xa986ff:0xffd24a;lvlPillar(lc);lvlBanner(par);
 if(par){msg('Paragonstufe '+H.pl+'. Zwei neue Paragonpunkte.','#c6b0ff');$('bPar').classList.add('note')}
 else{msg('Stufe '+H.lvl+' erreicht. Neuer Fertigkeitspunkt.','#ffd24a');$('bSkill').classList.add('note');
  if(H.lvl===10)msg('Spezialisierung freigeschaltet. Öffne Fertigkeiten mit K.','#ff9a3a');
  if(H.lvl===MAXL){msg('Maximalstufe erreicht. Das Paragon-Brett ist offen.','#c6b0ff');$('bPar').classList.add('note')}}
 save();if(!$('pSkill').classList.contains('hidden'))renderSkills()}

/* player damage */
function hurtPlayer(v){if(ADM.god)return;if(P.dead||P.dodgeT>0||(P.dash&&P.dash.inv))return;sfx('hurt');v*=1-STATS.dr;v*=1-buffV('dr');
 if(P.barrier>0){const a=Math.min(P.barrier,v);P.barrier-=a;v-=a}
 P.hp-=v;num(P.x,P.z,fmt(v),'#ff5252',false,2.6);hurtFlash(.25+v/STATS.maxhp*3);if(v>STATS.maxhp*.12)shake(.25);
 if(STATS.asp.barrier&&P.hp<STATS.maxhp*.35&&(P.aspBar||0)<=0){P.barrier=STATS.maxhp*.3;P.barrierT=6;P.aspBar=20;msg('Der letzte Wall schützt dich.','#cfe3ff')}
 if(P.hp<=0&&!mythSave())die()}
function die(){P.hp=0;P.dead=true;if(P.model.gl)P.model.dead=1;else{P.model.root.rotation.z=Math.PI/2;P.model.root.position.y=.4}
 showOv('Du bist gefallen','Die Asche nimmt dich nicht. Noch nicht.','Wiederauferstehen',()=>{P.dead=false;P.model.dead=0;P.model.root.rotation.z=0;P.model.root.position.y=0;compute();P.hp=STATS.maxhp;P.res=0;
  if(isClient()||NET.room&&ZONE.type==='dun')placeAtStart();else enterTown()})}
function showOv(t,p,b,f){$('ovT').textContent=t;$('ovP').textContent=p;$('ovB').textContent=b;$('overlay').classList.remove('hidden');$('ovB').onclick=()=>{$('overlay').classList.add('hidden');f()}}

/* ================= SKILLS EXEC ================= */
function tryCast(id,src){if(!id)return;{const b0=skillDef(id);if(b0&&b0.t==='channel'){chanStart(id,src);return}}if(!H.sk[id]||P.dead||P.cast>0||P.dodgeT>0||P.dash||P.chan)return;const s=eff(id);
 if((P.cds[id]||0)>0)return;const cost=s.cost||0;if(P.res<cost){if(!P.noResT){msg('Nicht genug '+CLS[H.cls].res+'.','#aaa');P.noResT=1.5}return}
 if(s.k==='spec'&&s.spec!==H.spec)return;
 P.res-=cost;if(s.gen)P.res=Math.min(100,P.res+s.gen*(1+STATS.resgen));if(s.cd)P.cds[id]=s.cd*(1-STATS.cdr);
 const asp=1+STATS.aspd+buffV('aspd')+(P.swiftT>0?.3:0);const ct=(s.ct||.4)/asp;P.cast=ct;P.castMax=ct;P.atk=ct;if(P.mount)dismount();P.castPose=s.t==='melee'||s.t==='dash'||s.t==='leap'||s.t==='pulse'?null:(s.t==='buff'||s.t==='summon'||s.t==='nova')?'raise':'cast';if(P.model){P.model.pref=s.t==='melee'?((s.m>=2.4||VX[s.id]&&VX[s.id].chop)?/combo|thrust/i:/slash/i):null;P.model.atkDur=ct*1.35}
 let dx=mouse.wx-P.x,dz=mouse.wz-P.z;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;P.r=Math.atan2(dx,dz);
 const delay=s.t==='melee'?ct*.45:Math.min(.1,ct*.3);const ax=mouse.wx,az=mouse.wz;later(delay,()=>execSkill(s,dx,dz,ax,az))}
/* ================= SKILL VISUALS ================= */
const VX={k1:{el:'phys'},k2:{el:'phys'},k3:{el:'phys',chop:1},k4:{el:'phys'},k5:{},k6:{},k7:{el:'fire'},k8:{el:'blood',chop:1},k9:{el:'blood'},
 m1:{p:'spark',el:'fire'},m2:{p:'fireball',el:'fire'},m3:{p:'lance',el:'fire'},m4:{el:'ice'},m5:{el:'fire'},m6:{el:'shadow'},m7:{el:'fire'},m8:{p:'sun',el:'holy'},m9:{el:'fire'},
 h1:{p:'arrow',el:'phys'},h2:{p:'arrow_p',el:'phys'},h3:{p:'arrow',el:'phys'},h4:{el:'shadow'},h5:{el:'poison'},h6:{},h7:{el:'phys'},h8:{p:'mark',el:'blood'},h9:{el:'phys'},
 c1:{p:'soul',el:'soul'},c2:{p:'bone',el:'bone'},c3:{el:'corpse'},c4:{},c5:{el:'poison'},c6:{},c7:{},c8:{},c9:{el:'soul'}};
const vx=s=>(s&&VX[s.id])||{};
function castFx(s,x,z,dx,dz,tx,tz){castSnd(s);castCircle(s);if(CFX[s.id]){CFX[s.id](s,x,z,dx,dz,tx,tz);return}if(s.fx)s=Object.assign({},s,{id:s.fx});const v=vx(s),col=s.col,ang=Math.atan2(dx,dz);
 switch(s.id){
 case 'k1':slashArc(x,z,ang,s.arc*1.05,s.rng,0xff9a50,{w:.55,dur:.22});slashArc(x,z,ang,s.arc*1.02,s.rng+.04,0xfff4e0,{w:.07,dur:.16,sparks:0});break;
 case 'k3':slashArc(x,z,ang,2.1,1.9,0xff3a2a,{vert:1,w:.7,dur:.4});later(.1,()=>{const ix=x+dx*1.9,iz=z+dz*1.9;decal(ix,iz,1.6,'crack',0xffffff,3);emit({x:ix,y:.2,z:iz,col:0x8a7a6a,n:8,add:false,tex:'smoke',spd:2,size:1,life:.8,grow:1,alpha:.5});debris(ix,.2,iz,5,'rock',0x4a4038,4,.1);shake(.18)});break;
 case 'k8':slashArc(x,z,ang,2.3,2.2,0xff1030,{vert:1,w:1,dur:.5});later(.12,()=>{const ix=x+dx*2,iz=z+dz*2;decal(ix,iz,2.4,'crack',0xffffff,4);decal(ix,iz,1.6,'splat',0x5a0000,5);impact(ix,.4,iz,'blood',2);flash(ix,1,iz,0xff2020,3,10,.3);shake(.35)});break;
 case 'k5':shock(x,z,6,0xff5a20,.6);later(.1,()=>shock(x,z,4,0xffa040,.5));emit({x,y:1.4,z,col:0xffd080,col2:0xff3000,n:30,spd:9,size:.45,life:.45,streak:1,flat:1});flash(x,2,z,0xff6020,3,12,.4);shake(.15);break;
 case 'k6':case 'c6':emit({x,y:1,z,col:s.id==='k6'?0xd0e4ff:0xf0eadc,n:24,spd:3,size:.5,life:.6,r:1.6,inward:3,tex:'wisp',streak:1,sw:.3});beam(x,z,s.id==='k6'?0xb0d0ff:0xe0f0d0,4,.9,.5);shock(x,z,2.4,0xc0d8ff,.5);break;
 case 'k9':case 'm9':case 'c9':{const fire=s.id==='m9',soul=s.id==='c9';shock(x,z,s.r,col,.55);shock(x,z,s.r*.7,0xffffff,.35);
  if(s.id==='k9'){spikeRing(x,z,s.r,26,'blood');for(let k=0;k<6;k++)decal(x+(R1()-.5)*s.r,z+(R1()-.5)*s.r,.6+R1()*.6,'splat',0x4a0000,5)}
  emit({x,y:.4,z,col:fire?0xffd080:soul?0xc0fff0:0xff4040,col2:col,n:50,spd:s.r*2.2,size:fire?1.2:.45,life:.55,flat:1,tex:fire?'flame2':soul?'wisp':'spark',streak:fire?0:1,sw:.35,swirl:soul?6:0});flash(x,1,z,col,3,s.r*2,.4);shake(.2);break}
 case 'm4':spikeRing(x,z,s.r,34,'ice');shock(x,z,s.r,0x9ad8ff,.5);decal(x,z,s.r*.9,'frost',0xd8f0ff,4,{op:.5});emit({x,y:.3,z,col:0xffffff,col2:0x80c8ff,n:40,spd:s.r*2.4,size:.4,life:.45,flat:1,streak:1,tex:'spark'});emit({x,y:.4,z,col:0xe0f4ff,n:8,add:false,tex:'smoke',spd:s.r,size:1.6,life:1,grow:1,alpha:.35,flat:1});flash(x,1,z,0x80c8ff,3,s.r*2.5,.4);break;
 case 'm6':emit({x,y:1,z,col:0xd0a0ff,col2:0x6a20c0,n:24,spd:5,size:.4,life:.35,r:2,inward:6,streak:1});emit({x:tx,y:1,z:tz,col:0xe0c0ff,col2:0x8040ff,n:30,spd:6,size:.5,life:.45,streak:1});shock(tx,tz,s.r,0xb070ff,.4);flash(tx,1.2,tz,0xa060ff,3,8,.3);break;
 case 'm8':flash(x,1.5,z,0xfff0c0,4,12,.3);emit({x:x+dx,y:1.3,z:z+dz,col:0xffffff,col2:0xffd060,n:16,spd:8,size:.4,life:.25,streak:1,dir:[dx,0,dz],jit:.8});break;
 case 'c4':case 'c7':case 'c8':decal(x,z,s.id==='c7'?4:2.4,'rune',0x39ff9a,2.2,{add:1,spin:1.5,op:.9});emit({x,y:.2,z,col:0xc0fff0,col2:0x10a070,n:24,spd:3,size:.6,life:.9,r:1.5,up:2,tex:'wisp',streak:1,sw:.3,grav:-3});flash(x,1,z,0x39ff9a,2.5,10,.5);break;
 case 'h6':emit({x,y:1,z,col:0xc0c8e0,col2:0x404860,n:18,add:false,tex:'smoke',spd:2,size:1.6,life:1.2,grow:1,alpha:.5,r:1});break;
 default:{if(s.t==='proj'){emit({x:x+dx*.9,y:1.25,z:z+dz*.9,col:0xffffff,col2:col,n:1,spd:0,size:1,life:.1,tex:'star',rot:R1()*6,jx:0,jy:0});emit({x:x+dx*.9,y:1.25,z:z+dz*.9,col:0xffffff,col2:col,n:6,spd:7,size:.3,life:.18,dir:[dx,0,dz],jit:1,streak:1,tex:'spark'})}}}}

/* projectile visuals */
function projVis(kind,col){const g=new THREE.Group();let tr=null,fx=null;
 if(kind==='arrow'||kind==='arrow_p'||kind==='mark'){mk(g,cylG(.5,.5,1,5),M(0x6a4a2a,'wood'),0,0,0,.035,1,.035,Math.PI/2,0,0);mk(g,coneG(.5,1,4),M(0xcfd4dc,'metal'),0,0,.56,.07,.18,.03,Math.PI/2,0,0);
  for(const s of [-1,1])mk(g,GEO.box,M(kind==='mark'?0xaa1010:0xe8e0d0,'cloth'),s*.035,0,-.42,.006,.07,.18);if(kind!=='arrow'){addGlow(g,col,kind==='mark'?1.6:1,0,0,.4);fx='spark'}tr=new Trail(kind==='arrow'?0x8a8070:col,kind==='arrow'?.03:.12,kind==='arrow'?6:14)}
 else if(kind==='bone'){mk(g,coneG(.5,1,7),M(0xece4d0,'bone'),0,0,.25,.13,1.15,.13,Math.PI/2,0,0);mk(g,GEO.sph,M(0xece4d0,'bone'),0,0,-.33,.16,.16,.16);for(let k=0;k<3;k++)mk(g,coneG(.5,1,5),M(0xece4d0,'bone'),0,.06,-.1+k*.2,.04,.14,.04,-.6,0,0);tr=new Trail(0xc8e0c0,.14,10)}
 else if(kind==='fireball'||kind==='mfire'){const big=kind==='fireball',q=big?1:.6;comet(g,'cometF',big?0xff4a08:col,2.8*q,1.15*q);comet(g,'cometF',0xffd890,1.5*q,.6*q);mk(g,GEO.sph,M(0xffffff,'plain',{e:0xffc060,ei:5}),0,0,0,.16*q,.16*q,.16*q);addGlow(g,0xff7020,1.1*q,0,0,0);tr=new Trail(0xff5010,big?.32:.18,big?12:9);fx='fire'}
 else if(kind==='lance'||kind==='sun'){const sun=kind==='sun';mk(g,cylG(.5,.5,1,8),M(0xffffff,'plain',{e:col,ei:4}),0,0,0,sun?.16:.09,sun?2:1.3,sun?.16:.09,Math.PI/2,0,0);comet(g,'cometE',col,sun?3.4:2.4,sun?1:.6);addGlow(g,col,sun?1.4:.8,0,0,.4);tr=new Trail(col,sun?.5:.18,sun?20:14);fx='spark'}
 else if(kind==='soul'){comet(g,'cometS',col,2.2,.8);comet(g,'cometS',0xd0fff0,1.1,.4);mk(g,GEO.sph,M(0xd0fff0,'plain',{e:col,ei:4}),0,0,0,.13,.13,.13);g.userData.orb=[addGlow(g,col,.35,.32,0,0),addGlow(g,col,.35,-.32,0,0)];tr=new Trail(col,.14,12);fx='soul'}
 else{comet(g,'cometE',col,1.9,.75);comet(g,'cometE',0xffffff,.9,.35);mk(g,GEO.sph,M(0xffffff,'plain',{e:col,ei:4}),0,0,0,.1,.1,.1);tr=new Trail(col,.1,10);fx='spark'}
 return {g,tr,fx}}
function spawnProj(x,z,dx,dz,s,owner,col){col=col??s.col;const kind=owner==='m'?'mfire':(vx(s).p||'orb');const v=projVis(kind,col);v.g.position.set(x,1.2,z);v.g.rotation.y=Math.atan2(dx,dz);scene.add(v.g);
 const spd=s?s.spd:11;projs.push({x,z,vx:dx*spd,vz:dz*spd,life:s?s.rng/spd:2,s,owner,mesh:v.g,tr:v.tr,fx:v.fx,hit:new Set(),col,pierce:s&&s.pierce,aoe:s&&s.r&&s.t==='proj'?s.r:0,dm:s&&s.dm,el:owner==='m'?'fire':vx(s).el,t:0})}
function projTick(p,dt){p.t+=dt;const cm=p.mesh.userData.cm;if(cm)for(const [h,v,w,l] of cm){const f=1+Math.sin(p.t*40+w*9)*.12+(R1()-.5)*.1;h.scale.set(w*f,l*(2-f),1);v.scale.set(w*f,l*(2-f),1)}p.mesh.position.set(p.x,1.2,p.z);p.mesh.rotation.y=Math.atan2(p.vx,p.vz);if(p.tr)p.tr.push(p.x,1.2,p.z);
 if(p.fx==='fire'){emit({x:p.x,y:1.2,z:p.z,col:0xffd080,col2:0xff2000,n:2,spd:.8,size:p.owner==='m'?.55:.9,life:.35,tex:'flame2',grow:-.3});if(R1()<.7)emit({x:p.x,y:1.2,z:p.z,col:0xfff0c0,col2:0xff3a00,n:1,spd:2.5,size:.16,life:.6,tex:'ember',streak:1,sw:.5,grav:-1});if(R1()<.3)emit({x:p.x,y:1.3,z:p.z,col:0x302820,n:1,add:false,tex:'smoke',spd:.5,size:.8,life:.8,grow:1,alpha:.4})}
 else if(p.fx==='soul'){const o=p.mesh.userData.orb;if(o){const a=p.t*14;o[0].position.set(Math.cos(a)*.32,Math.sin(a)*.32,0);o[1].position.set(-Math.cos(a)*.32,-Math.sin(a)*.32,0)}if(R1()<.6)emit({x:p.x,y:1.2,z:p.z,col:0xc0fff0,col2:0x10a070,n:1,spd:1.5,size:.4,life:.5,tex:'wisp',streak:1,sw:.3,grav:-2})}
 else if(p.fx==='spark'&&R1()<.7)emit({x:p.x,y:1.2,z:p.z,col:0xffffff,col2:p.col,n:1,spd:4,size:.28,life:.18,streak:1,tex:'spark'})}
function projEnd(p,hitWall){scene.remove(p.mesh);if(p.tr)p.tr.kill();if(hitWall&&p.owner!=='v')impact(p.x,1.1,p.z,p.el||'phys',.6)}
function boom(x,z,r,el,col){if(el==='fire'){impact(x,1,z,'fire',r/2);shock(x,z,r*1.1,0xff8030,.5);decal(x,z,r*.9,'scorch',0xffffff,5,{op:.85});debris(x,.3,z,6,'rock',0x2a2018,6,.12,1.2,{e:0xff4000});shake(.22)}
 else{impact(x,1,z,el,r/2);shock(x,z,r,col,.45)}}
function updProjs(dt){for(let i=projs.length-1;i>=0;i--){const p=projs[i];p.life-=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;projTick(p,dt);
 const wall=!walk(p.x,p.z);let dead=p.life<=0||wall;
 if(!dead&&p.owner==='p'){for(const m of monsNear(p.x,p.z,.55)){if(p.hit.has(m.id))continue;p.hit.add(m.id);
  if(p.aoe){boom(p.x,p.z,p.aoe,p.el,p.col);for(const t of monsNear(p.x,p.z,p.aoe))hitMon(t,p.s,p.s.m);dead=true;break}
  hitMon(m,p.s,p.s.m);if(!p.pierce){dead=true;break}}}
 else if(!dead&&p.owner==='v'){const hm=monsNear(p.x,p.z,.45);if(hm.length&&!p.pierce){dead=true;if(p.aoe)boom(p.x,p.z,p.aoe,p.el,p.col);else impact(p.x,1.1,p.z,p.el||'phys',.7,hm[0])}}
 else if(!dead&&p.owner==='m'){if(!P.dead&&Math.hypot(P.x-p.x,P.z-p.z)<.8){hurtPlayer(p.dm);impact(p.x,1.1,p.z,'fire',.6);dead=true}
  else for(const r of NET.remote.values()){if(r.zk===ZONE.key&&!r.dead&&Math.hypot(r.x-p.x,r.z-p.z)<.8){netDmg(r.peer,p.dm);impact(p.x,1.1,p.z,'fire',.6);dead=true;break}}}
 if(dead){projEnd(p,wall&&!p.aoe);if(wall&&p.aoe&&p.owner!=='m')boom(p.x,p.z,p.aoe,p.el,p.col);projs.splice(i,1)}}}

/* ground effects (gameplay + visuals; o.vis = visual only for remote players) */
function addGround(o){o.t=0;o.nt=0;const s=o.s||{},id=s.fx||s.id;
 if(id==='m5'){o.mark=decal(o.x,o.z,o.r,'rune',0xff4010,(o.delay||.8)+.3,{add:1,spin:2,op:.9});const rock=new THREE.Mesh(DBG.rock,M(0x2a1a10,'bone',{e:0xff4000,em:'lava',ei:2}));rock.scale.setScalar(.9);addGlow(rock,0xff6020,3.4,0,0,0);scene.add(rock);o.met=rock;o.mtr=new Trail(0xff6020,.6,16)}
 else if(id==='m7'){o.dec=[decal(o.x,o.z,o.r,'scorch',0xffffff,o.dur+.6,{op:.9}),decal(o.x,o.z,o.r*1.05,'rune',0xff5010,o.dur+.3,{add:1,spin:.6,op:.5})]}
 else if(id==='h5'){const g=new THREE.Group();g.position.set(o.x,0,o.z);for(let k=0;k<10;k++){const a=k/10*6.28;mk(g,coneG(.5,1,4),M(0x6a6a6a,'metal'),Math.cos(a)*.35,.1,Math.sin(a)*.35,.05,.2,.05,0,0,0)}mk(g,torG(.5,.08),M(0x5a5a5a,'metal'),0,.05,0,.75,.75,.75,Math.PI/2,0,0);scene.add(g);o.prop=g;o.dec=[decal(o.x,o.z,o.r,'splat',0x3a8a10,o.dur+.5,{op:.6})]}
 else if(id==='c5'){o.dec=[decal(o.x,o.z,o.r,'rune',0x60ff30,o.dur+.3,{add:1,spin:-.8,op:.55}),decal(o.x,o.z,o.r*.95,'scorch',0x0a2a0a,o.dur+.5,{op:.8})]}
 else if(id==='h9'){o.dec=[decal(o.x,o.z,o.r,'ring',0xe0ff90,o.dur+.2,{add:1,op:.5})]}
 else if(id==='c3'){o.dec=[decal(o.x,o.z,o.r*.8,'rune',0x9aff40,.4,{add:1,op:.9})]}
 else if(o.dot){o.dec=[decal(o.x,o.z,o.r,s.id==='k9'?'splat':'scorch',s.id==='k9'?0x3a0000:s.id==='c9'?0x0a3a2a:0xffffff,o.dur+.5,{op:.7})]}
 else if(o.follow&&id==='h7'){o.blades=[];for(let k=0;k<4;k++){const b=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.3,.12,.6,0);sh.quadraticCurveTo(.3,.04,0,0);mk(b,geo('bl',()=>new THREE.ShapeGeometry(sh)),M(0xe0e6ee,'metal',{side:1,e:0x404850}),0,0,0,1,1,1,-Math.PI/2,0,0);addGlow(b,0xc0d8ff,.5,.3,0,0);scene.add(b);o.blades.push({b,tr:new Trail(0xa0c8ff,.12,10)})}}
 grounds.push(o)}
function groundFx(g,dt){const s=g.s||{},id=s.fx||s.id,r=g.r;
 if(id==='m7'){emit({x:g.x,y:.2,z:g.z,r,col:0xffe0a0,col2:0xff2000,n:3,spd:2.5,up:1.6,size:1.1,life:.6,tex:'flame',grow:.4});if(R1()<.4)emit({x:g.x,y:1.5,z:g.z,r,col:0x2a2018,n:1,add:false,tex:'smoke',spd:1,size:1.6,life:1.4,grow:1,alpha:.4});if(R1()<.1)flash(g.x,1,g.z,0xff6020,1.8,r*2,.3)}
 else if(id==='h5'||id==='c5'){if(R1()<.7)emit({x:g.x,y:.4,z:g.z,r:r*.8,col:id==='h5'?0x8aff40:0x4a8a20,col2:0x1a3a08,n:1,add:false,tex:'smoke',spd:.6,size:1.8,life:1.6,grow:.8,alpha:.45,up:.5});if(id==='c5'&&R1()<.3)emit({x:g.x,y:.3,z:g.z,r,col:0x9aff70,n:1,spd:1.5,size:.4,life:1,up:2,swirl:2})}
 else if(id==='h9'){if(R1()<.7){const ax=g.x+(R1()-.5)*r*1.6,az=g.z+(R1()-.5)*r*1.6;if(Math.hypot(ax-g.x,az-g.z)<r){const v=projVis('arrow',0xe0ff90);v.g.rotation.x=Math.PI/2;v.g.position.set(ax,7,az);scene.add(v.g);v.tr.kill();scene.remove(v.tr.mesh);
   const a={g:v.g,x:ax,z:az,y:7};(g.fall||(g.fall=[])).push(a)}}
  if(g.fall)for(let k=g.fall.length-1;k>=0;k--){const a=g.fall[k];a.y-=dt*28;a.g.position.y=a.y;if(a.y<=.3){a.g.position.y=.25;emit({x:a.x,y:.2,z:a.z,col:0x8a7a60,n:3,add:false,tex:'smoke',spd:1.2,size:.5,life:.5,grow:1,alpha:.5});later(.6,()=>scene.remove(a.g));g.fall.splice(k,1)}}}
 else if(id==='k2'){if(!g.sl||g.t>g.sl){g.sl=g.t+.16;slashArc(g.x,g.z,R1()*6.28,4.2,r,0xffb090,{w:.8,sweep:.1,dur:.22,sparks:0})}if(R1()<.5)emit({x:g.x,y:.15,z:g.z,r:r*.8,col:0x8a7a68,n:1,add:false,tex:'smoke',spd:1,size:1,life:.6,grow:1,alpha:.35,flat:1})}
 else if(id==='h7'&&g.blades){g.blades.forEach((b,k)=>{const a=g.t*11+k/4*6.283;const bx=g.x+Math.cos(a)*r*.75,bz=g.z+Math.sin(a)*r*.75;b.b.position.set(bx,1.1,bz);b.b.rotation.y=-a;b.tr.push(bx,1.1,bz)})}
 else if(g.dot&&R1()<.6){const fire=id==='m9';emit({x:g.x,y:.2,z:g.z,r,col:fire?0xffc060:id==='c9'?0x80ffd0:0xff3030,col2:fire?0xff2000:id==='c9'?0x10a070:0x5a0000,n:1,spd:1.2,up:1.5,size:fire?.8:.5,life:.6,tex:fire?'flame':undefined})}}
function groundEnd(g){if(g.met){scene.remove(g.met);g.met=null}if(g.mtr)g.mtr.kill();if(g.prop)later(.4,()=>scene.remove(g.prop));if(g.blades)for(const b of g.blades){scene.remove(b.b);b.tr.kill()}if(g.fall)for(const a of g.fall)scene.remove(a.g)}
function groundBurst(g){const s=g.s||{},id=s.fx||s.id;
 if(id==='m5'){if(g.met){scene.remove(g.met);g.met=null}if(g.mtr)g.mtr.kill();impact(g.x,.8,g.z,'fire',2.2);shock(g.x,g.z,g.r*1.3,0xff7020,.6);shock(g.x,g.z,g.r*.7,0xffffff,.3);decal(g.x,g.z,g.r,'crack',0xffffff,6);decal(g.x,g.z,g.r*1.1,'scorch',0xffffff,6,{op:.9});
  debris(g.x,.4,g.z,14,'rock',0x2a2018,9,.18,1.6,{e:0xff3000});emit({x:g.x,y:.6,z:g.z,col:0x3a3028,col2:0x141010,n:10,add:false,tex:'smoke',spd:3,size:2.2,life:2,grow:1.4,alpha:.55,up:1.5});flash(g.x,2,g.z,0xff7020,6,18,.6);shake(.45)}
 else if(id==='c3')impact(g.x,.6,g.z,'corpse',2);
 else boom(g.x,g.z,g.r,vx(s).el||'phys',g.col)}
function updGrounds(dt){for(let i=grounds.length-1;i>=0;i--){const g=grounds[i];g.t+=dt;if(g.follow){g.x=P.x;g.z=P.z}
 if(g.delay>0){g.delay-=dt;if(g.met){const f=Math.max(0,g.delay/((g.s&&g.s.delay)||1));const mx=g.x+5*f,my=14*f+.6,mz=g.z-3.5*f;g.met.position.set(mx,my,mz);g.met.rotation.x+=dt*5;g.mtr.push(mx,my,mz);emit({x:mx,y:my,z:mz,col:0xffd080,col2:0xff2000,n:3,spd:1,size:1.4,life:.4,tex:'flame'})}
  if(g.delay<=0){groundBurst(g);if(!g.vis)for(const m of monsNear(g.x,g.z,g.r))hitMon(m,g.s,g.m);if(!g.dur){groundEnd(g);grounds.splice(i,1)}else g.t=0}continue}
 if(!g.dur){if(!g.done){g.done=1;groundBurst(g);if(!g.vis)for(const m of monsNear(g.x,g.z,g.r))hitMon(m,g.s,g.m)}groundEnd(g);grounds.splice(i,1);continue}
 groundFx(g,dt);if(!g.vis){g.nt-=dt;if(g.nt<=0){g.nt=g.tick;for(const m of monsNear(g.x,g.z,g.r))hitMon(m,g.s,g.m,{dot:g.dot,noProc:R1()>.3})}}
 if(g.t>=g.dur){groundEnd(g);grounds.splice(i,1)}}}

/* skill execution (gameplay) */
function execSkill(s,dx,dz,ax,az){if(P.dead)return;const col=s.col,sid=s.id;
 const fx=(k,a=0,b=0,c=0)=>pushFx([k,P.x*10|0,P.z*10|0,a,b,c,col,sid]);
 switch(s.t){
 case 'melee':{const ang=Math.atan2(dx,dz);castFx(s,P.x,P.z,dx,dz);fx(3,ang*100|0,s.arc*100|0,s.rng*10|0);
  for(const m of monsNear(P.x,P.z,s.rng)){let a=Math.atan2(m.x-P.x,m.z-P.z)-ang;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<=s.arc/2+.25)hitMon(m,s,s.m)}break}
 case 'proj':{const n=s.cnt||1,sp=s.spread||0;const base=Math.atan2(dx,dz);castFx(s,P.x,P.z,dx,dz);for(let k=0;k<n;k++){const a=base+(n>1?(k/(n-1)-.5)*sp:0);spawnProj(P.x+Math.sin(a)*.8,P.z+Math.cos(a)*.8,Math.sin(a),Math.cos(a),s,'p')}
  fx(0,base*100|0,n,sp*100|0);break}
 case 'nova':{castFx(s,P.x,P.z,dx,dz);fx(1,s.r*10|0);for(const m of monsNear(P.x,P.z,s.r))hitMon(m,s,s.m,{slow:s.slow});
  if(s.dot)addGround({x:P.x,z:P.z,r:s.r*.9,dur:4,tick:.5,m:s.dot,s,col,dot:1});break}
 case 'ground':{let tx=ax,tz=az;const dd=Math.hypot(tx-P.x,tz-P.z);if(dd>16){tx=P.x+(tx-P.x)/dd*16;tz=P.z+(tz-P.z)/dd*16}
  addGround({x:tx,z:tz,r:s.r,dur:s.dur||0,tick:s.tick||1,m:s.m,s,col,delay:s.delay||0,dot:!!s.dur});pushFx([2,tx*10|0,tz*10|0,s.r*10|0,((s.dur||0))*10|0,((s.delay||0))*100|0,col,sid]);break}
 case 'pulse':addGround({x:P.x,z:P.z,r:s.r,dur:s.dur,tick:s.tick,m:s.m,s,col,follow:1});if(s.mv)P.buffs.push({k:'move',v:s.mv,t:s.dur});if(s.spin){P.spinT=s.dur;sfx('whirl')}fx(1,s.r*10|0);break;
 case 'dash':case 'leap':{const dd=Math.hypot(ax-P.x,az-P.z);let L=Math.min(s.rng,Math.max(3,dd));const pt=phaseTarget(P.x,P.z,dx,dz,L);const tx=pt[0],tz=pt[1];L=Math.max(.5,pt[2]);
  P.dash={sx:P.x,sz:P.z,tx,tz,t:0,dur:s.t==='leap'?.55:L/26,s,hit:new Set(),leap:s.t==='leap',inv:1,tr:new Trail((s.fx||s.id)==='h4'?0x6040a0:(s.fx||s.id)==='k7'?0xff6020:0xff9050,s.t==='leap'?.25:.45,18)};
  if((s.fx||s.id)==='h4')impact(P.x,1,P.z,'shadow',1);else emit({x:P.x,y:.2,z:P.z,col:0x8a7a68,n:8,add:false,tex:'smoke',spd:2,size:1,life:.6,grow:1,alpha:.5,flat:1});fx(4,0,0,0);break}
 case 'blink':{const dd=Math.min(s.rng,Math.hypot(ax-P.x,az-P.z));const pt=phaseTarget(P.x,P.z,dx,dz,dd);const tx=pt[0],tz=pt[1];
  castFx(s,P.x,P.z,dx,dz,tx,tz);P.x=tx;P.z=tz;fx(4,s.r*10|0);for(const m of monsNear(P.x,P.z,s.r))hitMon(m,s,s.m);break}
 case 'buff':{if(s.buff==='barrier'){P.barrier=STATS.maxhp*s.val;P.barrierT=s.dur}else P.buffs.push({k:s.buff,v:s.val,t:s.dur});if(s.buff==='dr')P.buffs.push({k:'move',v:.3,t:s.dur});
  castFx(s,P.x,P.z,dx,dz);fx(1,25);break}
 case 'summon':{const g=!!s.golem;const cur=minions.filter(m=>m.golem===g&&!m.temp);castFx(s,P.x,P.z,dx,dz);
  if(!s.temp){let over=cur.length+s.cnt-(s.max||4);while(over-->0){const o=cur.shift();if(o)killMinion(o)}}
  for(let k=0;k<s.cnt;k++){const md=makeMinion(g);const a=R1()*6.283;const m={x:P.x+Math.cos(a)*1.5,z:P.z+Math.sin(a)*1.5,r:0,md,golem:g,temp:s.temp||0,mm:s.mm,cd:0,atk:0,t:R1()*9,s,rise:.6};
   if(!walk(m.x,m.z)){m.x=P.x;m.z=P.z}md.root.position.set(m.x,-1.6,m.z);scene.add(md.root);minions.push(m);emit({x:m.x,y:.1,z:m.z,col:0xb0ffe0,col2:0x10a070,n:14,spd:2.5,size:.5,life:.8,up:2.5});debris(m.x,.1,m.z,4,'rock',0x3a3028,3,.08,.8)}
  fx(1,20);break}}}
function killMinion(m){scene.remove(m.md.root);impact(m.x,.8,m.z,'soul',.8);debris(m.x,.6,m.z,4,'chip',0xe8e0cc,3,.07,.8);const i=minions.indexOf(m);if(i>=0)minions.splice(i,1)}

/* boss telegraphs */
function tele(x,z,r,t,dm,el){const d=decal(x,z,r,'rune',el&&ELC[el]?ELC[el]:0xff2000,t+.05,{add:1,spin:1,op:.9,fin:.15});const fill=decal(x,z,.1,'ring',0xff4010,t,{add:1,op:1,fin:.02});teles.push({x,z,r,t,m:t,dm,fill,el})}
function updTeles(dt){for(let i=teles.length-1;i>=0;i--){const o=teles[i];o.t-=dt;o.fill.m.scale.setScalar(Math.max(.1,o.r*(1-o.t/o.m)));
 if(o.t<=0){teles.splice(i,1);sfx('slam');gfxPulse(.25);impact(o.x,.6,o.z,o.el||'fire',2);shock(o.x,o.z,o.r*1.2,o.el&&ELC[o.el]?ELC[o.el]:0xff3000,.5);decal(o.x,o.z,o.r,'crack',0xffffff,5);debris(o.x,.3,o.z,10,'rock',0x2a1a10,7,.16,1.4,{e:0xff3000});shake(.4);
  if(o.dm&&!isClient()){for(const t of targets())if(Math.hypot(t.x-o.x,t.z-o.z)<=o.r){if(t.me)hurtPlayer(o.dm);else netDmg(t.peer,o.dm)}}}}}

/* remote player visuals */
function playFx(f){const [,k,x,z,a,b,c,col,sid]=f;const X=x/10,Z=z/10;const s=skillDef(sid)||{id:sid,col,t:'proj',spd:26,rng:16,arc:2,rng2:2};
 if(k===0){const n=+b||1,sp=(+c||0)/100,base=a/100;castFx(s,X,Z,Math.sin(base),Math.cos(base));for(let i=0;i<n;i++){const an=base+(n>1?(i/(n-1)-.5)*sp:0);spawnProj(X,Z,Math.sin(an),Math.cos(an),Object.assign({},s,{spd:s.spd||26,rng:s.rng||16}),'v',col)}}
 else if(k===1)castFx(s,X,Z,0,1);
 else if(k===2)addGround({x:X,z:Z,r:a/10,dur:b/10,tick:1,s,col,delay:(+c||0)/100,vis:1,dot:b>0});
 else if(k===3){const ang=a/100;castFx(Object.assign({},s,{arc:b/100,rng:c/10}),X,Z,Math.sin(ang),Math.cos(ang))}
 else if(k===4)emit({x:X,y:1,z:Z,col:0xffffff,col2:col,n:16,spd:3,size:.5,life:.4})}

function netDmg(peer,v){NET.dmg.push([NET.seq++,peer,Math.round(v)]);if(NET.dmg.length>12)NET.dmg.shift()}

/* ================= MONSTER AI (solo / host) ================= */
function targets(){const t=[];if(!P.dead)t.push({x:P.x,z:P.z,me:1});for(const r of NET.remote.values())if(r.zk===ZONE.key&&!r.dead)t.push({x:r.x,z:r.z,peer:r.peer});return t}
function updMonsters(dt){const tg=targets();let boss=null;
 for(let i=mons.length-1;i>=0;i--){const m=mons[i];m.t+=dt;
  if(m.dying){m.dying-=dt;if(m.md.gl){animGL(m.md,m.t,0,0);if(m.dying<.5)m.md.root.position.y-=dt*.8}else{m.md.root.position.y-=dt*.6;m.md.root.rotation.z+=dt*1.5}if(m.dying<=0){scene.remove(m.md.root);mons.splice(i,1)}continue}
  if(m.boss)boss=m;m.flash=Math.max(0,m.flash-dt);m.md.root.visible=Math.abs(m.x-P.x)<36&&Math.abs(m.z-P.z)<32;
  if(isClient()){m.x+=(m.tx-m.x)*Math.min(1,dt*10);m.z+=(m.tz-m.z)*Math.min(1,dt*10);const mv=Math.hypot(m.tx-m.x,m.tz-m.z)>.05?1:0;if(mv)m.r=Math.atan2(m.tx-m.x,m.tz-m.z);
   m.atk=Math.max(0,m.atk-dt);animRig(m.md,m.t,mv,m.atk/.5);m.md.root.position.set(m.x,0,m.z);m.md.root.rotation.y=m.r;continue}
  let best=null,bd=1e9;for(const t of tg){const d=(t.x-m.x)**2+(t.z-m.z)**2;if(d<bd){bd=d;best=t}}const d=Math.sqrt(bd);
  if(!m.aggro){if(best&&d<15){m.aggro=1;for(const o of mons)if(!o.aggro&&Math.hypot(o.x-m.x,o.z-m.z)<9)o.aggro=1}else{animRig(m.md,m.t,0,0);continue}}
  if(!best||d>60){animRig(m.md,m.t,0,0);continue}
  if(m.chg&&bossCharge(m,dt,tg)){animRig(m.md,m.t,1,0);m.md.root.position.set(m.x,0,m.z);m.md.root.rotation.y=m.r;continue}
  const D=MON[m.type];m.cd-=dt;m.slow=Math.max(0,m.slow-dt);const spd=D.sp*(m.slow>0?.5:1)*(m.elite?1.1:1);let mv=0;
  const dx=(best.x-m.x)/(d||1),dz=(best.z-m.z)/(d||1);m.r=Math.atan2(dx,dz);
  if(m.atk>0){m.atk-=dt;if(!m.atkHit&&m.atk<.25){m.atkHit=1;if(D.ranged){spawnProj(m.x+dx*.8,m.z+dz*.8,dx,dz,{spd:11,rng:14,dm:m.dm,col:D.col||0xff5a1a},'m',D.col||0xff5a1a);projs[projs.length-1].dm=m.dm}
     else{const rr=D.rg*m.size*.7+.9;slashArc(m.x,m.z,m.r,1.7,rr*.9,m.boss?0xff4010:m.type===1?0xc8ff60:0xffe0c0,{w:.45*m.size,sweep:.08,dur:.22,sparks:0,y:.9*m.size});for(const t of tg){if(Math.hypot(t.x-m.x,t.z-m.z)<=rr){if(t.me)hurtPlayer(m.dm);else if(t.peer)netDmg(t.peer,m.dm)}}if(m.boss)ringFx(m.x+dx*2,m.z+dz*2,2.5,0xff3000,.3)}}}
  else{const reach=D.ranged?D.rg:D.rg*m.size*.7+.4;let mx=0,mz=0;
   if(D.ranged){if(d>reach*.9){mx=dx;mz=dz}else if(d<5){mx=-dx;mz=-dz}}else if(d>reach){mx=dx;mz=dz}
   for(const o of mons){if(o===m||o.dying)continue;const ox=m.x-o.x,oz=m.z-o.z,od=ox*ox+oz*oz;const mn=(m.size+o.size)*.55;if(od<mn*mn&&od>1e-4){const k=(mn-Math.sqrt(od))/mn;mx+=ox*k*2;mz+=oz*k*2}}
   if(mx||mz){const l=Math.hypot(mx,mz);moveEnt(m,mx/l*spd*dt,mz/l*spd*dt,.35*m.size);mv=1}
   if(d<=reach+.2&&m.cd<=0){m.cd=D.cd*(.8+R1()*.4);m.atk=.5;m.atkHit=0}}
  if(m.boss&&best)bossAI(m,best,dt,D);
  animRig(m.md,m.t,mv,m.atk/.5);m.md.root.position.set(m.x,0,m.z);m.md.root.rotation.y=m.r}
 return boss}
/* minions */
function updMinions(dt){for(let i=minions.length-1;i>=0;i--){const m=minions[i];m.t+=dt;if(m.rise>0){m.rise-=dt;m.md.root.position.set(m.x,-1.6*Math.max(0,m.rise)/.6,m.z);if(R1()<.5)emit({x:m.x,y:.1,z:m.z,col:0x8a7a68,n:1,add:false,tex:'smoke',spd:1,size:.7,life:.6,grow:1,alpha:.5});continue}if(m.temp){m.temp-=dt;if(m.temp<=0){killMinion(m);continue}}
 let tgt=null;const near=monsNear(m.x,m.z,10);if(near.length&&Math.hypot(P.x-m.x,P.z-m.z)<16)tgt=near[0];m.cd-=dt;m.atk=Math.max(0,m.atk-dt);let mv=0;
 const spd=m.golem?4.5:6.5;
 if(tgt){const d=Math.hypot(tgt.x-m.x,tgt.z-m.z);const rr=(m.golem?2.4:1.7)+tgt.size*.3;m.r=Math.atan2(tgt.x-m.x,tgt.z-m.z);
  if(d>rr){moveEnt(m,(tgt.x-m.x)/d*spd*dt,(tgt.z-m.z)/d*spd*dt,.3);mv=1}else if(m.cd<=0){m.cd=m.golem?1.4:1;m.atk=.4;const s=m.s;later(.15,()=>{if(m.golem){for(const t of monsNear(tgt.x,tgt.z,2.2))hitMon(t,s,m.mm,{minion:1,noProc:1});ringFx(tgt.x,tgt.z,2.2,0xf0ead6,.3)}else hitMon(tgt,s,m.mm,{minion:1,noProc:1})})}}
 else{const d=Math.hypot(P.x-m.x,P.z-m.z);if(d>20){m.x=P.x+R1()-.5;m.z=P.z+R1()-.5}else if(d>3.5){moveEnt(m,(P.x-m.x)/d*spd*1.2*dt,(P.z-m.z)/d*spd*1.2*dt,.3);mv=1;m.r=Math.atan2(P.x-m.x,P.z-m.z)}}
 for(const o of minions){if(o===m)continue;const ox=m.x-o.x,oz=m.z-o.z,od=ox*ox+oz*oz;if(od<1&&od>1e-4){moveEnt(m,ox*dt*2,oz*dt*2,.3)}}
 animRig(m.md,m.t,mv,m.atk/.4);m.md.root.position.set(m.x,0,m.z);m.md.root.rotation.y=m.r}}

/* ================= PLAYER UPDATE ================= */
const BUB=new THREE.Mesh(new THREE.SphereGeometry(1.15,32,20),new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(0x9ac8ff)},t:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:'varying vec3 n;varying vec3 v;varying float y;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);y=position.y;gl_Position=projectionMatrix*w;}',
 fragmentShader:'uniform vec3 c;uniform float t;varying vec3 n;varying vec3 v;varying float y;void main(){float f=pow(1.-abs(dot(n,v)),2.4);float h=.5+.5*sin(y*18.-t*6.);gl_FragColor=vec4(c*(f*1.6+h*.06),f*.9+.05);}'}));BUB.visible=false;scene.add(BUB);
function updAuras(dt){BUB.visible=P.barrier>0&&!P.dead;if(BUB.visible){BUB.position.set(P.x,1.05+P.model.root.position.y,P.z);BUB.material.uniforms.t.value+=dt;BUB.material.uniforms.c.value.setHex(H.cls==='caller'?0xe8e0cc:0x9ac8ff)}
 if(buffV('dmg')>0&&R1()<dt*30)emit({x:P.x,y:.3,z:P.z,r:.6,col:0xffa040,col2:0xff2000,n:1,spd:1.5,up:2.5,size:.3,life:.7});
 if(buffV('dr')>0&&R1()<dt*12)emit({x:P.x,y:.6,z:P.z,r:.8,col:0x9aa0c0,col2:0x30344a,n:1,add:false,tex:'smoke',spd:.6,size:1.3,life:1,grow:.8,alpha:.4});
 if(P.swiftT>0&&R1()<dt*20)emit({x:P.x,y:.8,z:P.z,r:.5,col:0xc0f0ff,n:1,spd:2,size:.25,life:.35,streak:1})}
function updPlayer(dt){if(!P.model)return;updAuras(dt);if(!P.model.gl&&GL.c[glf(H.cls)]){const r=P.model.root.rotation.y;scene.remove(P.model.root);P.model=makeHero(H.cls);dressHero(P.model);P.model.root.rotation.y=r;scene.add(P.model.root)}const S=STATS;P.cast=Math.max(0,P.cast-dt);P.atk=Math.max(0,P.atk-dt);P.dodgeCd=Math.max(0,P.dodgeCd-dt);P.swiftT=Math.max(0,P.swiftT-dt);P.aspBar=Math.max(0,(P.aspBar||0)-dt);P.noResT=Math.max(0,(P.noResT||0)-dt);
 for(const k in P.cds)P.cds[k]=Math.max(0,P.cds[k]-dt);for(let i=P.buffs.length-1;i>=0;i--){P.buffs[i].t-=dt;if(P.buffs[i].t<=0)P.buffs.splice(i,1)}
 if(P.barrierT>0){P.barrierT-=dt;if(P.barrierT<=0)P.barrier=0}
 const C=CLS[H.cls];P.res=Math.min(100,P.res+C.regen*(1+S.resgen)*dt);
 if(ZONE.type==='town'&&MAP.fire&&Math.hypot(P.x-tc(MAP.fire.cx),P.z-tc(MAP.fire.cy))<5){P.hp=Math.min(S.maxhp,P.hp+S.maxhp*.25*dt);P.pot=4}
 if(P.dead){if(P.model.gl)animGL(P.model,performance.now()/1000,0,0);return}
 let mv=0;
 if(P.dash){const d=P.dash;d.t+=dt;const f=Math.min(1,d.t/d.dur);const nx=d.sx+(d.tx-d.sx)*f,nz=d.sz+(d.tz-d.sz)*f;
  P.x=nx;P.z=nz;if(f>=1&&!canAt(P.x,P.z,.4)){P.x=d.sx;P.z=d.sz}
  P.model.root.position.y=d.leap?Math.sin(f*Math.PI)*3.5:0;if(d.tr)d.tr.push(P.x,1+P.model.root.position.y,P.z);if(d.leap)emit({x:P.x,y:1+P.model.root.position.y,z:P.z,col:0xffc060,col2:0xff2000,n:2,spd:.6,size:.9,life:.35,tex:'flame'});else emit({x:P.x,y:.15,z:P.z,col:d.s&&(d.s.fx||d.s.id)==='h4'?0x2a2030:0x7a6a5a,n:1,add:false,tex:'smoke',spd:1,size:.9,life:.6,grow:1,alpha:.5});
  if(d.s&&!d.leap&&d.s.m){for(const m of monsNear(P.x,P.z,d.s.r||2)){if(d.hit.has(m.id))continue;d.hit.add(m.id);hitMon(m,d.s,d.s.m)}}
  if(f>=1){if(d.tr)d.tr.kill();if(d.leap){P.model.root.position.y=0;impact(P.x,.6,P.z,'fire',2.4);shock(P.x,P.z,d.s.r*1.3,0xff6020,.6);decal(P.x,P.z,d.s.r*.9,'crack',0xffffff,6);decal(P.x,P.z,d.s.r,'scorch',0xffffff,6,{op:.8});debris(P.x,.3,P.z,14,'rock',0x3a3028,8,.16,1.5,{e:0xff3000});flash(P.x,1.5,P.z,0xff6020,5,14,.5);shake(.5);pushFx([1,P.x*10|0,P.z*10|0,d.s.r*10|0,0,0,d.s.col]);for(const m of monsNear(P.x,P.z,d.s.r))hitMon(m,d.s,d.s.m)}P.dash=null}
  mv=1}
 else if((P._ct=chanTick(dt))){mv=P._ct===2?1:0}
 else{let ix=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),iz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);
  if(P.dodgeT>0){P.dodgeT-=dt;moveEnt(P,P.dvx*dt,P.dvz*dt,.4);mv=1}
  else if(ix||iz){const l=Math.hypot(ix,iz);ix/=l;iz/=l;const spd=6.4*(1+S.move+buffV('move'))*(P.cast>0?.55:1)*ADM.speed*(P.mount?1.9:1);moveEnt(P,ix*spd*dt,iz*spd*dt,.4);mv=1;if(P.cast<=0)P.r=Math.atan2(ix,iz);P.mt=null;P.tgt=null}
  else if(ctrlTick(dt,S))mv=1;
  if(!P.typing&&!uiBlock()){for(let k=0;k<5;k++)if(keys['Digit'+(k+1)])tryCast(H.bar[k+1],'Digit'+(k+1))}}
 P.moving=mv;animRig(P.model,performance.now()/1000,P.mount?0:mv,P.atk/(P.castMax||1));P.model.root.position.x=P.x;P.model.root.position.z=P.z;
 const cr=P.model.root.rotation.y;let da=P.r-cr;da=Math.atan2(Math.sin(da),Math.cos(da));P.model.root.rotation.y=cr+da*Math.min(1,dt*18);
 // loot pickup
 for(let i=loot.length-1;i>=0;i--){const l=loot[i];if(!lootTick(l,dt))continue;if(Math.hypot(l.x-P.x,l.z-P.z)<1.4){
  if(l.gold){H.gold+=l.gold;sfx('coin');msg('+'+fmt(l.gold)+' Gold','#ffd24a')}
  else if(l.pot){if(P.pot>=4)continue;P.pot++;msg('Heiltrank aufgehoben','#ff8a80')}
  else if(l.gem){addGem(l.gem);sfx('gem');msg(gemName(l.gem),gemOf(l.gem).g.c);if(!$('pChar').classList.contains('hidden'))renderChar()}
  else{if(H.inv.length>=INVMAX){if(!l.full){msg('Inventar voll. Zerlege Gegenstände mit Rechtsklick.','#ff8a80');l.full=1}continue}H.inv.push(l.it);sfx(l.it.r>=3?'legend':'item');msg((cmpItem(l.it).score>.002?'▲ ':'')+l.it.n,RAR[l.it.r].c);if(!$('pChar').classList.contains('hidden'))renderChar()}
  scene.remove(l.mesh);loot.splice(i,1);emit({x:l.x,y:.4,z:l.z,col:0xffffff,n:6,spd:2,size:.3,life:.3})}}}
function dodge(){if(P.dead||P.dodgeCd>0||P.dash)return;sfx('swing',{v:.7});let ix=(keys.KeyD?1:0)-(keys.KeyA?1:0),iz=(keys.KeyS?1:0)-(keys.KeyW?1:0);if(!ix&&!iz){ix=mouse.wx-P.x;iz=mouse.wz-P.z}const l=Math.hypot(ix,iz)||1;
 P.dvx=ix/l*16;P.dvz=iz/l*16;P.dodgeT=.3;P.dodgeCd=4;P.r=Math.atan2(ix,iz);puff(P.x,.4,P.z,0xbbbbbb,10,2,.8,.4);if(STATS.asp.swift)P.swiftT=4;mythDodge()}
function potion(){if(P.dead||P.pot<=0||P.hp>=STATS.maxhp)return;sfx('potion');P.pot--;P.hp=Math.min(STATS.maxhp,P.hp+STATS.maxhp*.45);puff(P.x,1,P.z,0xff4040,20,2,1,.8,1.5);msg('Heiltrank getrunken','#ff8a80')}
function interact(){if(nearJest()){talkJest();return}if(nearMirela()){talkMirela();return}if(nearStash()){openStash();return}const mw=nearMerchant();if(mw){openShop(mw.d.k);return}const ch=nearChest();if(ch){openChest(ch);return}const p=nearPortal();if(!p)return;if(isClient()){msg('Nur der Gruppenleiter öffnet Portale.','#aaa');return}
 if(p.kind==='dun')openTierPick();else if(p.kind==='raid')openRaidPick();else if(p.kind==='town')enterTown();else if(p.kind==='next')enterDungeon(R1()*1e9|0,ZONE.depth+1,ZONE.tier,0,true)}
function nearPortal(){for(const p of portalsW)if(Math.hypot(p.x-P.x,p.z-P.z)<2.6)return p;return null}
function openTierPick(){const t=TIERS.map((x,i)=>{const ok=H.lvl>=x.req&&H.pl>=(x.preq||0);return `<button data-tier="${i}" ${ok?'':'disabled'} style="text-align:left;display:block;width:100%;margin-top:6px"><b>${esc(x.n)}</b> · ${x.fix?'Monsterstufe '+x.fix+'+':'Monsterstufe = deine Stufe'+(x.off?' +'+x.off:'')} · ${x.xp}× Erfahrung${ok?'':' · ab Stufe '+x.req+(x.preq?' und Paragon '+x.preq:'')}</button>`}).join('');
 $('ovT').textContent='Weltstufe wählen';$('ovP').innerHTML=t;$('ovB').textContent='Abbrechen';$('overlay').classList.remove('hidden');$('ovB').onclick=()=>$('overlay').classList.add('hidden');
 $('ovP').querySelectorAll('[data-tier]').forEach(b=>b.onclick=()=>{$('overlay').classList.add('hidden');H.tier=+b.dataset.tier;enterDungeon(R1()*1e9|0,1,H.tier,0,true)})}
function townPortal(){if(ZONE.type==='town'||P.dead)return;if(isClient()){msg('Nur der Gruppenleiter kann die Gruppe in die Stadt bringen.','#aaa');return}
 if(P.tp)return;P.tp=1;msg('Stadtportal wird geöffnet …','#8ac4ff');ringFx(P.x,P.z,2,0x40a0ff,1.5);later(1.5,()=>{P.tp=0;if(!P.dead)enterTown()})}

/* ================= NET LOGIC ================= */
async function partyCreate(pub){const code='glut-'+(1000+(R1()*9000|0));LOBBY.pub=!!pub;await partyJoin(code,true);if(pub&&NET.room)lobbyPut()}
async function partyJoin(code,asHost){if(!NET.cap){msg('Mehrspieler ist in dieser Ansicht nicht verfügbar.','#ff8a80');return}
 code=String(code||'').trim().toLowerCase();if(!/^[a-z0-9][a-z0-9_.-]{0,47}$/.test(code)){msg('Ungültiger Code.','#ff8a80');return}
 try{if(NET.room)await partyLeave(true);NET.room=await NET.cap.join(code);NET.code=code;NET.host=!!asHost;NET.seen={};NET.hostPeer=null;NET.noHost=0;
  for(const r of NET.remote.values())removeRemote(r);NET.remote.clear();
  if(!asHost){for(const m of mons)scene.remove(m.md.root);mons=[];NET.waitZone=1}
  NET.room.onConnection(c=>{if(!c)NET.disc=Date.now()},()=>{});msg(asHost?'Gruppe '+code+' erstellt.':'Gruppe '+code+' beigetreten.','#9effd0');renderParty();updZoneLabel()}
 catch(e){NET.room=null;msg('Beitritt fehlgeschlagen ('+(e&&e.code||'Fehler')+').','#ff8a80')}}
async function partyLeave(silent){if(LOBBY.pub&&NET.host)lobbyDel();LOBBY.pub=false;if(NET.room){try{await NET.room.leave()}catch(e){}}const wasClient=isClient();NET.room=null;NET.code=null;NET.host=false;NET.partyN=1;
 for(const r of NET.remote.values())removeRemote(r);NET.remote.clear();if(!silent){msg('Gruppe verlassen.','#aaa');if(wasClient)enterTown()}renderParty();updZoneLabel()}
function removeRemote(r){if(r.md)scene.remove(r.md.root);const t=TAGS.get(r.peer);if(t){t.remove();TAGS.delete(r.peer)}}
function netTick(){if(!NET.room)return;let peers=[];try{peers=NET.room.peers()}catch(e){return}
 const me=peers.find(p=>p.sameTab);if(me)NET.me=me.peer;
 const others=peers.filter(p=>!p.sameTab&&p.kind==='viewer'&&p.presence&&p.presence.v===1);
 const hostP=others.filter(p=>p.presence.host).sort((a,b)=>a.peer<b.peer?-1:1)[0];
 if(NET.host){if(hostP&&NET.me&&hostP.peer<NET.me){NET.host=false;NET.hostPeer=hostP.peer;for(const m of mons)scene.remove(m.md.root);mons=[];NET.waitZone=1;msg('Ein anderer Spieler leitet die Gruppe.','#aaa')}}
 else{if(hostP){NET.hostPeer=hostP.peer;NET.noHost=0}else{NET.noHost+=.07;if(NET.noHost>4&&NET.me){const ids=[NET.me,...others.map(p=>p.peer)].sort();if(ids[0]===NET.me){NET.host=true;NET.noHost=0;msg('Du leitest jetzt die Gruppe.','#9effd0');if(ZONE.type==='dun'&&!ZONE.bossDead&&!mons.length)spawnMonsters(MAP);else hostAdopt()}}}}
 const seenPeers=new Set();
 for(const p of others){seenPeers.add(p.peer);procPeer(p)}
 for(const [k,r] of NET.remote)if(!seenPeers.has(k)){removeRemote(r);NET.remote.delete(k)}
 const n=1+[...NET.remote.values()].filter(r=>r.zk===ZONE.key).length;if(NET.host&&n!==NET.partyN){const ratio=(1+.6*(n-1))/(1+.6*(NET.partyN-1));for(const m of mons){m.mh*=ratio;m.hp*=ratio}}NET.partyN=n;
 const pr={v:1,nm:H.name,cls:H.cls,lv:H.lvl,pl:H.pl,x:Math.round(P.x*10),z:Math.round(P.z*10),r:Math.round(P.model.root.rotation.y*100),a:P.atk>0?1:0,mv:P.moving,hp:Math.round(P.hp/STATS.maxhp*100),dead:P.dead?1:0,lk:H.look||{},mt:P.mount?(P.mount.idx|0)+1:0,ch:P.chan?1:0,host:NET.host,zk:ZONE.key,fx:NET.fx.slice(-6)};
 if(NET.host){pr.zs=[ZONE.type,ZONE.seed,ZONE.depth,ZONE.tier,ZONE.mlvl,ZONE.bossDead,MAP&&MAP.gOpen||0];
  const ts=targets();const list=mons.filter(m=>!m.dying&&m.hp>0).map(m=>{let d=1e9;for(const t of ts)d=Math.min(d,(t.x-m.x)**2+(t.z-m.z)**2);return [d,m]}).sort((a,b)=>a[0]-b[0]).slice(0,34);
  pr.m=list.map(([,m])=>[m.id,m.type,Math.round(m.x*10),Math.round(m.z*10),Math.ceil(m.hp/m.mh*100),m.elite,m.atk>0?1:0,Math.round(m.mh)]);
  pr.mp=projs.filter(p=>p.owner==='m').slice(0,10).map(p=>[Math.round(p.x*10),Math.round(p.z*10)]);
  pr.tg=teles.map(t=>[Math.round(t.x*10),Math.round(t.z*10),Math.round(t.r*10),Math.round(t.t*10)]);pr.k=NET.kills.slice(-8);pr.d=NET.dmg.slice(-10);pr.h=null}
 else{pr.zs=null;pr.m=null;pr.mp=null;pr.tg=null;pr.k=null;pr.d=null;pr.h=NET.hits.slice(-14)}
 pr.cm=CHAT.out.length?CHAT.out:null;let s=JSON.stringify(pr);while(s.length>3900&&pr.m&&pr.m.length>5){pr.m=pr.m.slice(0,pr.m.length-4);s=JSON.stringify(pr)}
 NET.room.presence(pr).catch(()=>{});if(LOBBY.pub&&NET.host&&Date.now()-(LOBBY.put||0)>30000){LOBBY.put=Date.now();lobbyPut()}if(!$('pParty').classList.contains('hidden')&&(NET.pr=(NET.pr||0)+1)%15===0)renderParty()}
function hostAdopt(){/* convert client view monsters into authoritative ones */const old=mons;mons=[];for(const m of old){scene.remove(m.md.root);if(m.pct>0){const nm=spawnMon(m.type,m.x,m.z,m.elite);nm.hp=nm.mh*m.pct/100;nm.aggro=1}}}
function seenOf(peer,arrs){let s=NET.seen[peer];if(!s){s=NET.seen[peer]={};for(const k in arrs){const a=arrs[k];s[k]=Array.isArray(a)&&a.length?a[a.length-1][0]:0}}return s}
function procPeer(p){const pr=p.presence;let r=NET.remote.get(p.peer);
 if(!r||r.cls!==pr.cls){if(r)removeRemote(r);if(!CLS[pr.cls])return;const md=makeHero(pr.cls);scene.add(md.root);r={peer:p.peer,cls:pr.cls,md,x:pr.x/10,z:pr.z/10,t:0};NET.remote.set(p.peer,r)}
 {const lks=JSON.stringify(pr.lk||0);if(r.lks!==lks||r.lkm!==r.md){r.lks=lks;r.lkm=r.md;applyLook(r.md,sanLook(pr.lk))}}r.tx=(+pr.x||0)/10;r.tz=(+pr.z||0)/10;r.rot=(+pr.r||0)/100;r.nm=String(pr.nm||'Held').slice(0,16);r.lv=+pr.lv||1;r.pl=+pr.pl||0;r.hp=+pr.hp||0;r.dead=!!pr.dead;r.zk=String(pr.zk||'');r.a=pr.a;r.mv=pr.mv;r.mt=Math.max(0,Math.min(MOUNTS.length,pr.mt|0));r.ch=pr.ch?1:0;r.guest=p.guest;chatRecv(r,pr.cm);
 const sn=seenOf(p.peer,{fx:pr.fx,h:pr.h,k:pr.k,d:pr.d});
 const same=r.zk===ZONE.key;
 if(Array.isArray(pr.fx))for(const f of pr.fx){if(!Array.isArray(f)||f[0]<=sn.fx)continue;sn.fx=f[0];if(same)playFx(f)}
 if(NET.host&&Array.isArray(pr.h))for(const h of pr.h){if(!Array.isArray(h)||h[0]<=sn.h)continue;sn.h=h[0];const m=mons.find(x=>x.id===h[1]);if(m&&!m.dying&&same){m.hp-=clamp(+h[2]||0,0,1e12);m.flash=.12;m.aggro=1;if(m.hp<=0)killMon(m)}}
 if(!NET.host&&p.peer===NET.hostPeer){const zs=pr.zs;
  if(Array.isArray(zs)){const key=zs[0]+':'+zs[1]+':'+zs[2];if(key!==ZONE.key){if(zs[0]==='town'){enterTownClient()}else if(zs[0]==='story'){ZONE={type:'story',seed:+zs[1],depth:1,tier:+zs[3],mlvl:+zs[4],bossDead:0};ZONE.key=zkey();buildZone(genStory(+zs[1]));placeAtStart();compute();updZoneLabel()}else if(zs[0]==='raid'&&RAIDS[+zs[2]]){ZONE={type:'raid',seed:+zs[1],depth:+zs[2],tier:+zs[3],mlvl:+zs[4],bossDead:0};ZONE.key=zkey();buildZone(genRaid(+zs[2],+zs[1]));placeAtStart();compute();updZoneLabel()}else{ZONE={type:'dun',seed:+zs[1],depth:+zs[2],tier:+zs[3],mlvl:+zs[4],bossDead:0};ZONE.key=zkey();buildZone(genDungeon(+zs[1],+zs[2]));placeAtStart();compute();updZoneLabel()}NET.waitZone=0;sn.k=pr.k&&pr.k.length?pr.k[pr.k.length-1][0]:0}
   ZONE.mlvl=+zs[4];if(MAP&&MAP.type==='raid'){for(let k=0;k<Math.min(2,+zs[6]||0);k++)openGate(k,1)}else if(zs[5]&&!ZONE.bossDead){ZONE.bossDead=1;bossPortals()}}
  if(r.zk===ZONE.key&&Array.isArray(pr.m))syncMons(pr.m);
  if(Array.isArray(pr.k))for(const k of pr.k){if(!Array.isArray(k)||k[0]<=sn.k)continue;sn.k=k[0];const m=mons.find(x=>x.id===k[1]);if(m){m.pct=0;setDying(m);deathFx(m);onKillLocal(m)}if(same){reward(+k[2]||0,k[3]/10,k[4]/10,k[5],k[6],ZONE.mlvl);raidKill(+k[2]||0,k[3]/10,k[4]/10)}}
  if(Array.isArray(pr.d))for(const d of pr.d){if(!Array.isArray(d)||d[0]<=sn.d)continue;sn.d=d[0];if(d[1]===NET.me&&same)hurtPlayer(clamp(+d[2]||0,0,1e9))}
  syncVis(pr.mp,pr.tg)}}
function enterTownClient(){ZONE={type:'town',seed:1,depth:0,tier:H.tier,mlvl:Math.max(1,H.lvl),bossDead:0};ZONE.key=zkey();buildZone(genTown());placeAtStart();P.pot=4;compute();P.hp=STATS.maxhp;updZoneLabel()}
function syncMons(list){const ids=new Set();for(const e of list){if(!Array.isArray(e))continue;const [id,ty,x,z,pct,el,atk,mh]=e;ids.add(id);let m=mons.find(o=>o.id===id);
 if(!m){if(!MON[ty])continue;const md=makeMon(ty,el);const size=MON[ty].sz*(el?1.2:1);md.root.scale.setScalar(size);scene.add(md.root);m={id,type:ty,x:x/10,z:z/10,tx:x/10,tz:z/10,r:0,pct,elite:el,boss:MON[ty].boss||0,size,md,flash:0,dying:0,t:R1()*9,atk:0};mons.push(m)}
 if(m.dying)continue;m.tx=x/10;m.tz=z/10;m.pct=pct;m.estMh=mh;if(atk&&m.atk<=0)m.atk=.5}
 for(const m of mons)if(!ids.has(m.id)&&!m.dying&&m.pct>0){m.gone=(m.gone||0)+1;if(m.gone>20){scene.remove(m.md.root);mons.splice(mons.indexOf(m),1)}}else m.gone=0}
let visMP=[],visTG=[];
function syncVis(mp,tg){for(const o of visMP)scene.remove(o);visMP=[];if(Array.isArray(mp))for(const [x,z] of mp){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5a1a,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false,transparent:true}));s.scale.setScalar(1.6);s.position.set(x/10,1.2,z/10);scene.add(s);visMP.push(s)}
 if(Array.isArray(tg))for(const [x,z,r,t] of tg){if(!visTG.some(o=>Math.abs(o.x-x/10)<.2&&Math.abs(o.z-z/10)<.2)){tele(x/10,z/10,r/10,t/10,0);visTG.push({x:x/10,z:z/10,until:performance.now()+t*100+400})}}
 visTG=visTG.filter(o=>o.until>performance.now())}
function updRemotes(dt){for(const r of NET.remote.values()){const show=r.zk===ZONE.key;r.md.root.visible=show;const tag=tagFor(r.peer);tag.style.display=show?'block':'none';if(!show)continue;
 r.x+=(r.tx-r.x)*Math.min(1,dt*10);r.z+=(r.tz-r.z)*Math.min(1,dt*10);r.t+=dt;if(!r.md.gl&&GL.c[glf(r.cls)]){scene.remove(r.md.root);r.md=makeHero(r.cls);scene.add(r.md.root);r.lks=null}if(r.md.gl)r.md.dead=r.dead?1:0;r.md.root.position.set(r.x,r.dead&&!r.md.gl?.4:0,r.z);r.md.root.rotation.y=r.rot;r.md.root.rotation.z=r.dead&&!r.md.gl?Math.PI/2:0;
 r.atk=r.a?Math.min(1,(r.atk||0)+dt*3):0;animRig(r.md,r.t,r.mv&&!r.mt?1:0,r.a?(r.t*2.5)%1:0);
 if(r.mt){if(r.horse&&r.horse.idx!==r.mt-1){scene.remove(r.horse.g);r.horse=null}if(!r.horse){r.horse=makeMount(r.mt-1);scene.add(r.horse.g)}r.horse.g.visible=true;r.horse.g.position.set(r.x,0,r.z);r.horse.g.rotation.y=r.rot;animMount(r.horse,dt,r.mv?12:0);r.md.root.position.y=(r.horse.ry??RIDEY)+r.horse.inner.position.y;poseHero(r.md,'ride',1)}else if(r.horse){scene.remove(r.horse.g);r.horse=null}
 if(r.ch){r.spa=(r.spa||0)+dt*16;r.md.root.rotation.y=r.spa;poseHero(r.md,'spin',1);if(R1()<dt*20)emit({x:r.x,y:1,z:r.z,col:0xffffff,col2:0xffa050,n:1,spd:7,size:.22,life:.25,streak:1,tex:'spark',flat:1,r:1.5})}
 const [sx,sy,vis]=scr(r.x,2.9,r.z);tag.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`;tag.style.visibility=vis?'visible':'hidden';
 const lbl=r.nm+' · '+(r.pl?'P'+r.pl:'Stufe '+r.lv)+(r.guest?' · Gast':'');const sp=tag.firstChild;if(sp.textContent!==lbl)sp.textContent=lbl;tag.querySelector('b').style.width=r.hp+'%'}}

/* ================= UI ================= */
function msg(t,c){const d=document.createElement('div');d.textContent=t;if(c)d.style.borderColor=c,d.style.color=c;$('log').appendChild(d);while($('log').children.length>7)$('log').firstChild.remove();setTimeout(()=>d.remove(),6000)}
const panels=['pChar','pSkill','pPar','pParty','pQuest','pPet','pHelp','pShop','pAdmin','pStash','pSnd','pLoot'];
const uiBlock=()=>!$('overlay').classList.contains('hidden');
function toggle(id,force){setTimeout(()=>document.body.classList.toggle('rp',panels.some(p=>$(p).classList.contains('r')&&!$(p).classList.contains('hidden'))),0);const el=$(id);const open=force??el.classList.contains('hidden');setTimeout(()=>{const anyL=['pChar','pParty','pQuest','pPet','pHelp'].some(p=>!$(p).classList.contains('hidden'));if(playing)$('status').classList.toggle('hidden',anyL)},0);
 if(open){const keep=new Set([id]);if(id==='pShop'||id==='pStash')keep.add('pChar');if(id==='pChar')for(const q of ['pShop','pStash'])if(!$(q).classList.contains('hidden'))keep.add(q);panels.forEach(p=>{if(!keep.has(p))$(p).classList.add('hidden')});toggleBig(false);
  el.classList.remove('hidden');if(id==='pChar')renderChar();if(id==='pQuest')renderQuests();if(id==='pPet')renderPet();if(id==='pSkill'){renderSkills();$('bSkill').classList.remove('note')}if(id==='pPar'){renderPar();$('bPar').classList.remove('note')}if(id==='pParty')renderParty();if(id==='pAdmin')renderAdmin();if(id==='pStash')renderStash();if(id==='pSnd')renderSound();if(id==='pLoot')renderLoot();if(id==='pShop')renderShop()}
 else el.classList.add('hidden');hideTip()}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>toggle(b.closest('.panel').id,false));
$('bChar').onclick=()=>toggle('pChar');$('bSkill').onclick=()=>toggle('pSkill');$('bPar').onclick=()=>toggle('pPar');$('bParty').onclick=()=>toggle('pParty');$('bHelp').onclick=()=>toggle('pHelp');$('bQuest').onclick=()=>toggle('pQuest');$('bPet').onclick=()=>toggle('pPet');$('bAdm').onclick=()=>toggle('pAdmin');$('bSnd').onclick=()=>toggle('pSnd');$('bLoot').onclick=()=>toggle('pLoot');$('bMount').onclick=()=>toggleMount();

/* bar */
function buildBar(){const b=$('bar');let h='';for(let i=0;i<6;i++)h+=`<div class="slot" id="sl${i}"><span class="key">${BARKEYS[i]}</span><div class="ico"></div><div class="cd"></div><div class="cdt"></div></div>`;
 h+=`<div class="slot sep" id="slQ"><span class="key">Q</span>${svg('potion')}<div class="cd"></div><span class="cnt" id="potC"></span></div><div class="slot" id="slD"><span class="key">␣</span>${svg('roll')}<div class="cd"></div><div class="cdt"></div></div>`;b.innerHTML=h;
 for(let i=0;i<6;i++){const el=$('sl'+i);el.onmouseenter=e=>{const id=H.bar[i];if(id)showSkillTip(id,e)};el.onmouseleave=hideTip}refreshBar()}
function refreshBar(){for(let i=0;i<6;i++){const id=H.bar[i];const el=$('sl'+i);const s=id&&skillDef(id);el.querySelector('.ico').innerHTML=s?svg(s.ic):'';el.classList.toggle('empty',!s);if(s)el.style.color='#'+new THREE.Color(s.col).getHexString()}}
let hudT=0;
function lvlBanner(par){$('luT').textContent=par?'Paragon '+H.pl:'Stufe '+H.lvl;$('luS').textContent=par?'+2 Paragonpunkte · drücke P':H.lvl===10?'Spezialisierung frei · drücke K':'+1 Fertigkeitspunkt · drücke K';const e=$('lvlUp');e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
const PIL={m:null,t:9};
function lvlPillar(col){if(!PIL.m){PIL.m=new THREE.Mesh(new THREE.CylinderGeometry(.8,1.1,14,24,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));scene.add(PIL.m)}
 const fresh=PIL.t>1;PIL.t=0;PIL.m.material.color.setHex(col);if(!fresh)return;emit({x:P.x,y:.3,z:P.z,col:0xffffff,col2:col,n:50,spd:4,size:.45,life:1.3,up:3,r:1,swirl:3});shock(P.x,P.z,5,col,.8);decal(P.x,P.z,3,'rune',col,1.8,{add:1,spin:2});flash(P.x,2,P.z,col,4,14,1)}
function updPillar(dt){if(!PIL.m)return;PIL.t+=dt;const f=PIL.t/1.4;PIL.m.visible=f<1;if(f<1){PIL.m.material.opacity=.32*(1-f)*Math.min(1,PIL.t*8);PIL.m.scale.set(1+f*.5,1,1+f*.5);PIL.m.position.set(P.x,7,P.z)}}
function updStatus(){const S=STATS,par=H.lvl>=MAXL;$('stName').textContent=H.name;$('stLvl').textContent=par?'P'+H.pl:H.lvl;
 $('stHp').style.width=clamp(P.hp/S.maxhp,0,1)*100+'%';$('stHpT').textContent=fmt(Math.max(0,P.hp))+' / '+fmt(S.maxhp)+' Leben';
 const f=par?H.pxp/pxpNeed(H.pl):H.xp/xpNeed(H.lvl);$('stXpB').classList.toggle('par',par);$('stXp').style.width=clamp(f,0,1)*100+'%';$('stXpT').textContent=(par?'Paragon '+H.pl+' · ':'Stufe '+H.lvl+' · ')+Math.floor(clamp(f,0,1)*100)+' %';
 const bf=[];if(P.barrier>0)bf.push('Barriere '+fmt(P.barrier));for(const b of P.buffs)bf.push(({dmg:'Kriegsschrei',dr:'Nebelschleier',move:'Tempo',aspd:'Tempo'})[b.k]+' '+Math.ceil(b.t)+' s');if(P.swiftT>0)bf.push('Wind '+Math.ceil(P.swiftT)+' s');bf.push(fmt(H.gold)+' Gold');
 const bh=bf.map(x=>'<span>'+esc(x)+'</span>').join('');if($('stBuffs').innerHTML!==bh)$('stBuffs').innerHTML=bh;
 const sp=spAvail(),pp=H.pl?parAvail():0;const key=sp+'|'+pp;if($('stPts').dataset.k!==key){$('stPts').dataset.k=key;$('stPts').innerHTML=(sp>0?`<button id="stSk">+ ${sp} Fertigkeitspunkt${sp>1?'e':''} verteilen (K)</button>`:'')+(pp>0?`<button id="stPa">+ ${pp} Paragonpunkt${pp>1?'e':''} verteilen (P)</button>`:'');
  const a=$('stSk');if(a)a.onclick=()=>toggle('pSkill',true);const b=$('stPa');if(b)b.onclick=()=>toggle('pPar',true)}}
function updHUD(dt){hudT-=dt;const S=STATS;const hp=clamp(P.hp/S.maxhp,0,1);$('lifeFill').style.height=hp*100+'%';$('lifeTxt').textContent=fmt(Math.max(0,P.hp))+' / '+fmt(S.maxhp);
 $('barrierRing').style.opacity=P.barrier>0?.9:0;$('resFill').style.height=P.res+'%';$('resTxt').textContent=Math.floor(P.res)+' '+CLS[H.cls].res;
 for(let i=0;i<6;i++){const id=H.bar[i];const el=$('sl'+i);if(!id)continue;const s=skillDef(id);const cd=P.cds[id]||0;const full=s.cd?eff(id).cd*(1-S.cdr):1;
  el.querySelector('.cd').style.height=(cd>0?cd/full*100:0)+'%';el.querySelector('.cdt').textContent=cd>0?Math.ceil(cd):'';el.classList.toggle('nores',(s.cost||0)*(H.sk[id]&&H.sk[id].e?.85:1)>P.res||(s.k==='spec'&&s.spec!==H.spec))}
 $('slD').querySelector('.cd').style.height=P.dodgeCd/4*100+'%';$('slD').querySelector('.cdt').textContent=P.dodgeCd>0?Math.ceil(P.dodgeCd):'';$('potC').textContent=P.pot;$('slQ').classList.toggle('nores',P.pot<=0);
 if(hudT<=0){hudT=.2;updStatus();const par=H.lvl>=MAXL;$('xpbar').classList.toggle('par',par);const f=par?H.pxp/pxpNeed(H.pl):H.xp/xpNeed(H.lvl);$('xpfill').style.width=clamp(f,0,1)*100+'%';
  $('xptxt').textContent=par?'Paragon '+H.pl+' · '+fmt(H.pxp)+' / '+fmt(pxpNeed(H.pl)):fmt(H.xp)+' / '+fmt(xpNeed(H.lvl));
  $('lvlTag').textContent=H.name+' · '+CLS[H.cls].n+' · Stufe '+H.lvl+(par?' · Paragon '+H.pl:'');
  const pp=nearPortal(),nm=nearMerchant(),nc=nearChest();const pe=$('prompt');if(nearJest()&&!P.dead){pe.classList.remove('hidden');pe.innerHTML='<kbd>E</kbd> Sprechen · Bodo der Kreisläufer'}else if(nearMirela()&&!P.dead){pe.classList.remove('hidden');pe.innerHTML='<kbd>E</kbd> Sprechen · Schwester Mirela'}else if(nearStash()&&!P.dead){pe.classList.remove('hidden');pe.innerHTML='<kbd>E</kbd> Lager öffnen'}else if(nc&&!P.dead){pe.classList.remove('hidden');pe.innerHTML='<kbd>E</kbd> '+CHK[nc.kind].n+' öffnen'}else if(nm&&!P.dead){pe.classList.remove('hidden');pe.innerHTML='<kbd>E</kbd> Handeln · '+esc(nm.d.n)+', '+esc(nm.d.t)}else if(pp&&!P.dead){pe.classList.remove('hidden');pe.innerHTML='<kbd>E</kbd> '+(pp.kind==='raid'?'Dungeons wählen':pp.kind==='dun'?'Gewölbe betreten':pp.kind==='next'?'Tiefer hinab (Tiefe '+(ZONE.depth+1)+')':'Zurück zur Glutfeste')}
  else if(ZONE.type==='town'&&MAP.fire&&Math.hypot(P.x-tc(MAP.fire.cx),P.z-tc(MAP.fire.cy))<5){pe.classList.remove('hidden');pe.textContent='Das Lagerfeuer heilt dich und füllt deine Tränke.'}else pe.classList.add('hidden');
  if(spAvail()>0&&$('pSkill').classList.contains('hidden'))$('bSkill').classList.add('note');if(H.pl>0&&parAvail()>0&&$('pPar').classList.contains('hidden'))$('bPar').classList.add('note')}}
const LL=[];for(let i=0;i<14;i++){const d=document.createElement('div');d.className='lootl';d.style.display='none';numsEl.appendChild(d);LL.push(d)}
function updLootLabels(){let k=0;for(const l of loot){if(!l.it||k>=LL.length)continue;const dx=l.x-P.x,dz=l.z-P.z;if(dx*dx+dz*dz>16*16)continue;const [sx,sy,v]=scr(l.x,1.1,l.z);if(!v)continue;const d=LL[k++];
 const t=(cmpItem(l.it).score>.002?'▲ ':'')+l.it.n;if(d.textContent!==t)d.textContent=t;d.style.color=RAR[l.it.r].c;d.style.display='block';d.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`}for(;k<LL.length;k++)LL[k].style.display='none'}
function updBars(){updLootLabels();let k=0;const showB=mons.filter(m=>!m.dying&&(isClient()?m.pct<100:m.hp<m.mh)&&!m.boss).sort((a,b)=>((a.x-P.x)**2+(a.z-P.z)**2)-((b.x-P.x)**2+(b.z-P.z)**2));
 for(const m of showB){if(k>=HB.length)break;const [sx,sy,v]=scr(m.x,2.6*m.size,m.z);if(!v||sx<0||sy<0||sx>innerWidth||sy>innerHeight)continue;const d=HB[k++];d.style.display='block';d.className='hb'+(m.elite?' el':'');d.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,0)`;d.firstChild.style.width=hpFrac(m)*100+'%'}
 for(;k<HB.length;k++)HB[k].style.display='none'}
function updBoss(boss){const bm=boss||mons.find(m=>m.boss&&!m.dying);const el=$('boss');if(bm&&Math.hypot(bm.x-P.x,bm.z-P.z)<26){el.classList.remove('hidden');$('bossName').textContent=MON[bm.type].n;$('bossFill').style.width=hpFrac(bm)*100+'%'}else el.classList.add('hidden')}

/* minimap */
const mm=$('mini').getContext('2d');
function updMini(){if(!MAP)return;const W=MAP.W;const ci=Math.floor(P.x/T),cj=Math.floor(P.z/T);for(let j=cj-7;j<=cj+7;j++)for(let i=ci-7;i<=ci+7;i++)if(i>=0&&j>=0&&i<W&&j<MAP.H)explored[j*W+i]=1;
 const c=$('mini'),cw=c.width;mm.clearRect(0,0,cw,cw);const s=cw/Math.max(W,MAP.H);mm.fillStyle='rgba(180,150,120,.5)';
 for(let j=0;j<MAP.H;j++)for(let i=0;i<W;i++)if(explored[j*W+i]&&MAP.g[j*W+i]===0)mm.fillRect(i*s,j*s,s+.5,s+.5);
 for(const p of portalsW){mm.fillStyle='#'+new THREE.Color(p.col).getHexString();mm.fillRect(p.x/T*s-3,p.z/T*s-3,6,6)}
 mm.fillStyle='#e53935';for(const m of mons)if(!m.dying&&explored[Math.floor(m.z/T)*W+Math.floor(m.x/T)])mm.fillRect(m.x/T*s-1.5,m.z/T*s-1.5,m.boss?5:3,m.boss?5:3);
 mm.fillStyle='#4fc3f7';for(const r of NET.remote.values())if(r.zk===ZONE.key)mm.fillRect(r.x/T*s-2,r.z/T*s-2,4,4);
 mm.fillStyle='#fff';mm.beginPath();mm.arc(P.x/T*s,P.z/T*s,3,0,7);mm.fill()}

/* tooltip */
const tip=$('tip');
function placeTip(e){const w=tip.offsetWidth||270,h=tip.offsetHeight;let x=e.clientX+16,y=e.clientY+12;if(x+w>innerWidth)x=e.clientX-w-16;if(y+h>innerHeight)y=innerHeight-h-8;tip.style.left=Math.max(4,x)+'px';tip.style.top=Math.max(4,y)+'px'}
function hideTip(){tip.classList.add('hidden')}
const salv=it=>{const il=Math.max(1,+it.il||1);return Math.round(10*Math.pow(1.08,Math.min(il,100))*((+it.r||0)+1)*(1+Math.max(0,il-100)/250))};
function showSkillTip(id,e){const b=skillDef(id),s=eff(id),st=H.sk[id]||{r:0};let h=`<h4>${esc(b.n)}</h4><div class="t">${KIND[b.k]} · Rang ${st.r||0}/5</div><p style="margin:0">${esc(b.d)}</p><ul>`;
 if(s.m)h+=`<li>${Math.round(s.m*100)} % Waffenschaden${s.t==='pulse'||s.dur?' je Tick':''}</li>`;if(s.mm)h+=`<li>Diener: ${Math.round(s.mm*100)} % Waffenschaden</li>`;
 if(s.cost)h+=`<li>Kosten: ${Math.round(s.cost)} ${CLS[H.cls].res}</li>`;if(s.gen)h+=`<li>Erzeugt ${s.gen} ${CLS[H.cls].res}</li>`;if(s.cd)h+=`<li>Abklingzeit: ${(s.cd*(1-STATS.cdr)).toFixed(1).replace('.',',')} s</li>`;if(s.r)h+=`<li>Radius: ${s.r.toFixed(1).replace('.',',')} m</li>`;
 h+='</ul>';tip.innerHTML=h;tip.classList.remove('hidden');placeTip(e)}

/* character panel */
function equip(idx){const it=H.inv[idx];if(!it)return;let slot=it.s;if(slot==='ring')slot=!H.eq.ring1?'ring1':!H.eq.ring2?'ring2':itemPower(H.eq.ring1)<=itemPower(H.eq.ring2)?'ring1':'ring2';
 const old=H.eq[slot];H.eq[slot]=it;H.inv.splice(idx,1);if(old)H.inv.splice(idx,0,old);compute();dressHero(P.model);renderChar();save()}
function unequip(slot){const it=H.eq[slot];if(!it)return;if(H.inv.length>=INVMAX){msg('Inventar voll.','#ff8a80');return}delete H.eq[slot];H.inv.push(it);compute();dressHero(P.model);renderChar();save()}
function salvage(idx){const it=H.inv[idx];if(!it)return;H.gold+=salv(it);H.inv.splice(idx,1);renderChar();save()}
function gamble(slot){const cost=gambleCost();if(H.gold<cost){msg('Nicht genug Gold.','#ff8a80');return}if(H.inv.length>=INVMAX){msg('Inventar voll.','#ff8a80');return}
 H.gold-=cost;const it=makeItem(slot,Math.max(H.lvl,ZONE.type==='town'?zoneMlvl(H.tier,1):ZONE.mlvl),R1()<.06?3:R1()<.35?2:1);H.inv.push(it);msg('Gekauft: '+it.n,RAR[it.r].c);renderChar();save()}
const gambleCost=()=>Math.round(120*Math.pow(1.1,H.lvl+H.pl/3));
/* ================= INVENTORY v2 ================= */
let charTab='eq';
const STATDOC=[['Leben','maxhp',v=>fmt(v),'Wie viel Schaden du aushältst. Kommt aus Stufe, Vitalität und Leben-Affixen.'],
 ['Waffenschaden','wdmg',v=>fmt(v),'Grundwert jeder Fertigkeit. Fertigkeiten machen einen Prozentsatz davon, z. B. 270 % beim Blutspalter.'],
 ['PRIM','prim',v=>fmt(v),'Hauptattribut deiner Klasse. Jeder Punkt gibt +1 % Schaden.'],
 ['Vitalität','vit',v=>fmt(v),'Jeder Punkt gibt 4 Leben.'],
 ['Rüstung','armor',v=>fmt(v),'Verringert erlittenen Schaden. Je stärker die Monster, desto mehr Rüstung brauchst du.'],
 ['Schadensreduktion','dr',v=>pcs(v),'Aus Rüstung berechnet. So viel Schaden wird von jedem Treffer abgezogen (maximal 80 %).'],
 ['Krit-Chance','crit',v=>pcs(v),'Chance, dass ein Treffer kritisch ist.'],
 ['Krit-Schaden','critd',v=>'+'+pcs(v),'Zusatzschaden kritischer Treffer.'],
 ['Angriffstempo','aspd',v=>'+'+pcs(v),'Du wirkst Fertigkeiten schneller.'],
 ['Schaden','dmg',v=>'+'+pcs(v),'Erhöht jeden Schaden.'],
 ['Einzelzielschaden','single',v=>'+'+pcs(v),'Gilt für Fertigkeiten mit dem Merkmal „Einzelziel“.'],
 ['Flächenschaden','aoe',v=>'+'+pcs(v),'Gilt für Fertigkeiten mit dem Merkmal „Fläche“.'],
 ['Gegen Elite und Bosse','elite',v=>'+'+pcs(v),'Zusatzschaden gegen goldene Elitegegner und Bosse.'],
 ['Abklingzeit-Reduktion','cdr',v=>pcs(v),'Fertigkeiten mit Abklingzeit sind schneller wieder bereit (maximal 60 %).'],
 ['Lebensraub','ls',v=>pcs(v),'Ein Teil deines Schadens heilt dich.'],
 ['Leben pro Treffer','lifehit',v=>fmt(v),'Feste Heilung bei jedem Treffer.'],
 ['Lauftempo','move',v=>'+'+pcs(v),'Du bewegst dich schneller.'],
 ['Ressourcen-Erzeugung','resgen',v=>'+'+pcs(v),'Mehr Zorn, Mana, Energie oder Essenz.'],
 ['Dienerschaden','minion',v=>'+'+pcs(v),'Gilt für beschworene Skelette und Golems.'],
 ['Schaden über Zeit','dot',v=>'+'+pcs(v),'Gilt für Brand, Gift, Blutung und Flüche.']];
const pcs=v=>(v*100).toFixed(1).replace('.',',')+' %';
const AFXDOC={prim:'+1 % Schaden je Punkt',vit:'+4 Leben je Punkt',life:'Mehr Leben',armor:'Weniger erlittener Schaden',crit:'Häufiger kritische Treffer',critd:'Stärkere kritische Treffer',aspd:'Schneller angreifen',dmg:'Mehr Schaden',single:'Für Einzelziel-Fertigkeiten',aoe:'Für Flächen-Fertigkeiten',elite:'Gegen Elite und Bosse',lifehit:'Heilung bei jedem Treffer',cdr:'Kürzere Abklingzeiten',resgen:'Mehr Ressource',move:'Schneller laufen',minion:'Stärkere Diener',dot:'Stärkere Brand-, Gift- und Fluchwirkung'};
const ipow=it=>Math.round(it.il*10+it.r*40+(it.lg?50:0));
function itemHtml(it){const R=RAR[it.r];const prim=CLS[H.cls].prim;
 let h=`<div class="th r${it.r}"><img class="ico" src="${iconFor(it)}" alt=""><h4 style="color:${R.c}">${esc(it.n)}</h4><div class="t">${R.n} · ${SLOTN[it.s]}${it.s==='weapon'?' · '+({sword:'Schwert',staff:'Stab',bow:'Bogen',scythe:'Sense'})[wkOf(it)]:''}</div><div class="ip">${ipow(it)} Gegenstandsmacht · Stufe ${it.il}</div></div>`;
 h+=`<div class="main"><b>${fmt(it.b)}</b> ${it.s==='weapon'?'Waffenschaden':'Rüstung'}</div>`;
 if(it.a.length)h+='<ul class="afx">'+it.a.map(([k,v])=>`<li><span>+${String(v).replace('.',',')}${AFX[k].p?'':' '}${AFX[k].n.replace('{P}',prim)}</span><small>${AFXDOC[k]||''}</small></li>`).join('')+'</ul>';
 if(it.lg)h+=`<div class="lg"><b>Legendäre Kraft</b>${esc(ASPM[it.lg].d)}</div>`;return h}
function showItemTip(it,e,inInv){let h;if(inInv){const c=cmpItem(it);const left=itemHtml(it)+cmpHtml(c)+`<div class="cmp">Klick: anlegen · Rechtsklick: zerlegen für ${fmt(salv(it))} Gold</div><div class="note">Schaden: geschätzte Änderung deines Gesamtschadens. Zähigkeit: Leben und Rüstung zusammen.</div>`;
  if(c.old){h=`<div class="cols"><div>${left}</div><div class="old"><div class="lbl">Angelegt</div>${itemHtml(c.old)}</div></div>`;tip.classList.add('wide')}else{h=left+'<div class="cmp">Der Platz ist noch leer.</div>';tip.classList.remove('wide')}}
 else{h=itemHtml(it)+'<div class="cmp">Klick: ablegen</div>';tip.classList.remove('wide')}tip.innerHTML=h;tip.classList.remove('hidden');placeTip(e)}
let bodyUrl='';
function renderChar(){if(!H)return;const S=STATS,C=CLS[H.cls];$('goldTxt').textContent=fmt(H.gold)+' Gold';
 const tabs=`<div class="tabs">${[['eq','Ausrüstung'],['gm','Edelsteine'],['lk','Aussehen'],['st','Werte'],['hl','Erklärungen']].map(([k,n])=>`<button data-tab="${k}" class="${charTab===k?'on':''}">${n}</button>`).join('')}</div>`;let h=tabs;
 if(charTab==='eq'){const lab={weapon:'Waffe',helm:'Helm',chest:'Brust',gloves:'Hände',pants:'Beine',boots:'Füße',amulet:'Amulett',ring1:'Ring',ring2:'Ring'};
  const slot=k=>{const it=H.eq[k];const base=k.startsWith('ring')?'ring':k;return `<div class="cell slot-${k} ${it?'r'+it.r:'empty'}" data-eq="${k}" tabindex="0">${it?`<img src="${iconFor(it)}" alt="">`+sockDots(it):svg(SLOTIC[base])}<small>${lab[k]}</small></div>`};
  h+=`<div class="invwrap"><div class="doll"><div class="fig">${GL.c[glf(H.cls)]?'':(bodyUrl?`<img src="${bodyUrl}" alt="">`:'')}</div>${EQS.map(slot).join('')}
   <div class="dstat"><span>Schaden<b>${fmt(dmgIdx(S))}</b></span><span>Zähigkeit<b>${fmt(tough(S))}</b></span><span>Leben<b>${fmt(S.maxhp)}</b></span><span>Rüstung<b>${pcs(S.dr)}</b></span></div></div>
   <div class="bag"><div class="bh"><b>Inventar ${H.inv.length}/${INVMAX}</b><button id="sortInv">Sortieren</button></div><div id="inv">`;
  for(let i=0;i<INVMAX;i++){const it=H.inv[i];if(it){const sc=cmpItem(it).score;h+=`<div class="cell r${it.r}" data-inv="${i}"><img src="${iconFor(it)}" alt="">${sc>.002?'<span class="badge up">▲</span>':sc<-.002?'<span class="badge dn">▼</span>':''}${it.lg?'<span class="lgdot"></span>':''}${sockDots(it)}${it.mk?'<span class="mkb">✕</span>':''}</div>`}else h+='<div class="cell empty"></div>'}
  h+=`</div><div class="bh" style="margin-top:8px"><span class="muted">Zerlegen:</span><button data-salv="0">Gewöhnliche</button><button data-salv="1">Magische</button><button data-salv="worse">Alle schlechteren ▼</button></div>
   <div class="legend">${RAR.map((r,i)=>`<span style="color:${r.c}">◆ ${r.n}</span>`).join('')}<span class="up">▲ besser als angelegt</span></div>`;
  if(ZONE.type==='town')h+=`<div class="gauk"><b>Der Gaukler</b><span class="muted">Zufälliger Gegenstand, mindestens magisch, für ${fmt(gambleCost())} Gold.</span><div class="row">`+SLOTSPOOL.map(s=>`<button data-gam="${s}">${SLOTN[s]}</button>`).join('')+'</div></div>';
  h+='</div></div>'}
 else if(charTab==='lk'){h=renderLook(h)}
 else if(charTab==='gm'){h=renderGems(h)}
 else if(charTab==='st'){h+='<table class="stt">'+STATDOC.map(([n,k,f,d])=>`<tr><td>${n==='PRIM'?C.prim:n}<small>${d}</small></td><td>${f(S[k]||0)}</td></tr>`).join('')+'</table>';
  const asps=Object.keys(S.asp);h+=asps.length?'<h3 class="sub">Aktive legendäre Kräfte</h3>'+asps.map(a=>`<div class="lg">${esc(ASPM[a].d)}</div>`).join(''):'<p class="muted">Noch keine legendäre Kraft angelegt.</p>'}
 else{h+=`<div class="help"><h3 class="sub">Seltenheit</h3><p><b style="color:${RAR[0].c}">Gewöhnlich</b>: nur Grundwert. <b style="color:${RAR[1].c}">Magisch</b>: 2 Zusatzwerte. <b style="color:${RAR[2].c}">Selten</b>: 3 Zusatzwerte. <b style="color:${RAR[3].c}">Legendär</b>: 4 Zusatzwerte und eine legendäre Kraft.</p>
  <h3 class="sub">Gegenstandsmacht und Stufe</h3><p>Die Stufe eines Gegenstands entspricht der Stufe des Monsters, das ihn fallen ließ. Höhere Stufe heißt höherer Grundwert. Die Gegenstandsmacht fasst Stufe und Seltenheit in einer Zahl zusammen.</p>
  <h3 class="sub">Vergleich</h3><p>Fährst du über einen Gegenstand, siehst du ihn neben deinem angelegten Teil. Grüne Werte steigen, rote sinken. „Schaden“ schätzt deinen Gesamtschaden, „Zähigkeit“ fasst Leben und Rüstung zusammen. Ein grünes ▲ im Inventar und am Boden heißt: insgesamt besser.</p>
  <h3 class="sub">Bedienung</h3><p>Klick legt an oder ab. Rechtsklick zerlegt zu Gold. Gold gibst du beim Gaukler in der Glutfeste aus.</p>
  <h3 class="sub">Alle legendären Kräfte</h3>${ASP.map(a=>`<div class="lg"><b>Aspekt ${esc(a.n)}</b>${esc(a.d)}</div>`).join('')}</div>`}
 const b=$('charBody');b.innerHTML=h;
 b.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>{charTab=el.dataset.tab;renderChar()});if(charTab==='lk')bindLook(b);if(charTab==='gm')bindGems(b);
 b.querySelectorAll('[data-inv]').forEach(el=>{const i=+el.dataset.inv;el.onclick=e=>{if(e.shiftKey){const it=H.inv[i];if(it){if(it.mk)delete it.mk;else it.mk=1;renderChar();renderShop();save()}return}if(stashOpen()){deposit(i);return}equip(i);hideTip()};el.oncontextmenu=e=>{e.preventDefault();salvage(i);hideTip()};el.onmouseenter=e=>showItemTip(H.inv[i],e,true);el.onmousemove=placeTip;el.onmouseleave=hideTip});
 b.querySelectorAll('[data-eq]').forEach(el=>{const k=el.dataset.eq;el.onclick=()=>{unequip(k);hideTip()};el.onmouseenter=e=>{const it=H.eq[k];if(it)showItemTip(it,e)};el.onmousemove=placeTip;el.onmouseleave=hideTip});
 b.querySelectorAll('[data-gam]').forEach(el=>el.onclick=()=>gamble(el.dataset.gam));
 const so=$('sortInv');if(so)so.onclick=()=>{H.inv.sort((a,c)=>c.r-a.r||SLOTSPOOL.indexOf(a.s)-SLOTSPOOL.indexOf(c.s)||ipow(c)-ipow(a));renderChar();save()};
 b.querySelectorAll('[data-salv]').forEach(el=>el.onclick=()=>{const k=el.dataset.salv;let g=0;H.inv=H.inv.filter(it=>{const del=k==='worse'?(it.r<3&&cmpItem(it).score<-.002):it.r===+k;if(del){g+=salv(it);bbPush(it);return false}return true});H.gold+=g;if(g)msg('+'+fmt(g)+' Gold durch Zerlegen','#ffd24a');renderChar();save()})}

/* skills panel */
function renderSkills(){if(!H)return;const C=CLS[H.cls];$('spTxt').textContent=spAvail()+' Punkte';
 let h=`<div class="grp">Spezialisierung</div>`;
 if(H.lvl<10)h+='<p class="muted">Ab Stufe 10 wählst du eine von zwei Spezialisierungen. Jede schaltet eine eigene Fertigkeit und starke Boni frei.</p>';
 h+='<div class="spec">'+C.specs.map(s=>`<button data-spec="${s.id}" class="${H.spec===s.id?'on':''}" ${H.lvl<10?'disabled':''}><b>${esc(s.n)}</b><span class="muted">${s.tag==='single'?'Einzelziel':'Fläche'} · ${esc(s.d)}</span><br><span style="font-size:13px">${esc(s.pd)}</span></button>`).join('')+'</div>';
 let last='';
 for(const b of C.skills){if(b.k==='spec'&&b.spec!==H.spec)continue;if(b.k!==last){h+=`<div class="grp">${KIND[b.k]}${KREQ[b.k]>1?' · ab Stufe '+KREQ[b.k]:''}${GATE[b.k]?' · '+GATE[b.k]+' Punkte vergeben':''}</div>`;last=b.k}
  const st=H.sk[b.id]||{r:0,e:0,c:0};const lockR=skLock(b),lock=!!lockR;const pts=spAvail();
  h+=`<div class="sk ${st.r?'':'off'}"><div class="ic" style="color:#${new THREE.Color(b.col).getHexString()}" data-tipsk="${b.id}">${svg(b.ic)}</div><div><h3>${esc(b.n)} <em class="${b.tag}">${b.tag==='single'?'Einzelziel':b.tag==='aoe'?'Fläche':'Hilfe'}</em><span class="pips">${[1,2,3,4,5].map(i=>`<i class="${st.r>=i?'on':''}"></i>`).join('')}</span></h3>
  <p>${esc(b.d)}</p>${lockR?`<p class="lockr">Gesperrt: ${esc(lockR)}</p>`:''}<div class="row"><button data-up="${b.id}" ${lock||pts<1||st.r>=5?'disabled':''}>+ Rang</button>
  <button data-en="${b.id}" class="${st.e?'on':''}" ${!st.r||st.e||pts<1?'disabled':''}>Verstärkt</button>
  <button data-ch="${b.id}:1" class="${st.c===1?'on':''}" ${!st.e||(!st.c&&pts<1)?'disabled':''}>${esc(modText(b,1))}</button>
  <button data-ch="${b.id}:2" class="${st.c===2?'on':''}" ${!st.e||(!st.c&&pts<1)?'disabled':''}>${esc(modText(b,2))}</button></div>
  ${st.r?`<div class="row" style="margin-top:4px"><span class="muted">Leiste:</span>${BARKEYS.map((k,i)=>`<button data-bar="${b.id}:${i}" class="${H.bar[i]===b.id?'on':''}">${k}</button>`).join('')}</div>`:''}</div></div>`}
 const el=$('skillBody');el.innerHTML=h;
 el.querySelectorAll('[data-spec]').forEach(b=>b.onclick=()=>{if(H.lvl<10)return;const old=H.spec;H.spec=b.dataset.spec;if(old&&old!==H.spec){for(const s of C.skills)if(s.k==='spec'&&H.sk[s.id]){delete H.sk[s.id];H.bar=H.bar.map(x=>x===s.id?null:x)}}compute();renderSkills();refreshBar();save()});
 el.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const id=b.dataset.up;if(skLock(skillDef(id)))return;const st=H.sk[id]||(H.sk[id]={r:0,e:0,c:0});if(spAvail()<1||st.r>=5)return;st.r++;if(st.r===1){const fr=H.bar.indexOf(null);if(fr>=0)H.bar[fr]=id}renderSkills();refreshBar();save()});
 el.querySelectorAll('[data-en]').forEach(b=>b.onclick=()=>{const st=H.sk[b.dataset.en];if(st&&spAvail()>0){st.e=1;renderSkills();save()}});
 el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{const [id,c]=b.dataset.ch.split(':');const st=H.sk[id];if(!st||!st.e)return;if(!st.c&&spAvail()<1)return;st.c=+c;renderSkills();save()});
 el.querySelectorAll('[data-bar]').forEach(b=>b.onclick=()=>{const [id,i]=b.dataset.bar.split(':');H.bar=H.bar.map(x=>x===id?null:x);H.bar[+i]=id;renderSkills();refreshBar();save()});
 el.querySelectorAll('[data-tipsk]').forEach(b=>{b.onmouseenter=e=>showSkillTip(b.dataset.tipsk,e);b.onmouseleave=hideTip})}
$('skReset').onclick=()=>{H.sk={};H.bar=[null,null,null,null,null,null];renderSkills();refreshBar();save();msg('Fertigkeitspunkte zurückerstattet.','#ffd24a')};

/* paragon panel */
$('parReset').onclick=()=>{H.par=[];H.pb=[];parK=0;PGV.fit=1;PGV.pend=null;compute();renderPar();save()};

/* party panel */
function renderParty(){const b=$('partyBody');if(!b)return;let h='';
 if(!NET.cap){h='<p>Mehrspieler braucht die geteilte Ansicht von claude.ai. In dieser Ansicht ist er gerade nicht verfügbar.</p><p class="muted">Öffne das Spiel über seinen Link auf claude.ai. Dann kannst du Freunde einladen.</p>';b.innerHTML=h;return}
 if(!NET.room){h=`<p>Spielt zu zweit oder zu viert durch dasselbe Gewölbe. Monster werden stärker, Beute bekommt jeder für sich.</p>
 <ol class="muted"><li>Teile das Spiel mit deinem Freund: <claude-share></claude-share></li><li>Erstelle eine Gruppe und nenne ihm den Code.</li><li>Er öffnet den Link, wählt seinen Helden und tritt mit dem Code bei.</li></ol>
 <div class="row" style="margin:12px 0"><button id="pCreate">Private Gruppe erstellen</button><button id="pCreateP">Öffentliche Gruppe erstellen</button></div><div class="row"><input id="pCode" placeholder="Code, z. B. glut-1234" aria-label="Gruppencode"><button id="pJoin">Beitreten</button></div>`+lobbyHtml()}
 else{const mem=[...NET.remote.values()];h=`<p class="muted">Gruppencode</p><div class="code">${esc(NET.code)}</div><div class="row" style="margin:8px 0"><button id="pCopy">Code kopieren</button><button id="pLeave">Gruppe verlassen</button><claude-share></claude-share></div>
 ${NET.host&&LOBBY.pub?'<p class="muted" style="color:#9effd0">Öffentlich: Andere sehen deine Gruppe unter „Offene Gruppen“.</p>':''}<p class="muted">${NET.host?'Du leitest die Gruppe. Deine Portale bestimmen, wo alle spielen.':'Der Gruppenleiter wählt Gewölbe und Portale. Du folgst automatisch.'}</p>
 <div class="mem"><span>${esc(H.name)} (du)${NET.host?' · Leiter':''}</span><span>${esc(CLS[H.cls].n)} · ${H.lvl>=MAXL?'P'+H.pl:'Stufe '+H.lvl}</span></div>`+
 mem.map(r=>`<div class="mem"><span>${esc(r.nm)}${r.peer===NET.hostPeer?' · Leiter':''}${r.zk!==ZONE.key?' · woanders':''}</span><span>${esc(CLS[r.cls]?CLS[r.cls].n:'')} · ${r.pl?'P'+r.pl:'Stufe '+r.lv}</span></div>`).join('')+(mem.length?'':'<p class="muted">Noch niemand da. Warte auf deinen Freund.</p>')}
 b.innerHTML=h;
 const c=$('pCreate');if(c)c.onclick=()=>partyCreate(false);const cp2=$('pCreateP');if(cp2)cp2.onclick=()=>partyCreate(true);const lr=$('lbRef');if(lr)lr.onclick=async()=>{lr.disabled=true;await lobbyFetch();renderParty()};
 b.querySelectorAll('[data-lbj]').forEach(el=>el.onclick=()=>partyJoin(el.dataset.lbj,false));
 if(!NET.room&&SAVE.db&&Date.now()-LOBBY.t>15000){LOBBY.t=Date.now();lobbyFetch().then(()=>{if(!$('pParty').classList.contains('hidden')&&!NET.room)renderParty()})}const j=$('pJoin');if(j)j.onclick=()=>partyJoin($('pCode').value,false);
 const pc=$('pCode');if(pc){pc.onfocus=()=>P.typing=1;pc.onblur=()=>P.typing=0;pc.onkeydown=e=>{if(e.key==='Enter')partyJoin(pc.value,false)}}
 const l=$('pLeave');if(l)l.onclick=()=>partyLeave();const cp=$('pCopy');if(cp)cp.onclick=()=>{navigator.clipboard.writeText(NET.code).then(()=>msg('Code kopiert.','#9effd0'),()=>msg('Kopieren nicht erlaubt. Code: '+NET.code,'#aaa'))}}

/* ================= TITLE ================= */
let pickCls='knight';
function renderClasses(){$('classes').innerHTML=Object.entries(CLS).map(([k,c])=>`<button class="cls ${pickCls===k?'on':''}" data-cls="${k}" style="--c:${c.rc}"><span class="ci">${svg(c.skills[1].ic)}</span><h3>${esc(c.n)}</h3><span class="res" style="color:${c.rc}">${esc(c.res)}</span></button>`).join('');
 const c=CLS[pickCls];$('clsInfo').innerHTML=`<h3 style="color:${c.rc}">${esc(c.n)}</h3><small class="muted">${esc(c.prim)} · ${esc(c.res)}</small><p>${esc(c.d)}</p><div class="sp">${c.specs.map(s=>`<span style="color:${s.tag==='single'?'#ff9b8a':'#8ac4ff'}">${esc(s.n)} · ${s.tag==='single'?'Einzelziel':'Fläche'}</span>`).join('')}</div><p class="muted" style="margin-top:8px">Set: ${esc(SETS[pickCls]?SETS[pickCls].n:'')}</p>`;
 $('classes').querySelectorAll('[data-cls]').forEach(b=>b.onclick=()=>{pickCls=b.dataset.cls;sfx('click');renderClasses();showPreview()})}
let titleView='heroes',titleList=[];
const EMB={p:[],c:null};function embers(){const cv=$('embers');if(!cv||$('title').classList.contains('hidden')){requestAnimationFrame(embers);return}const W=cv.clientWidth,H2=cv.clientHeight;if(cv.width!==W){cv.width=W;cv.height=H2}const c=cv.getContext('2d');c.clearRect(0,0,W,H2);
 if(EMB.p.length<90)EMB.p.push({x:Math.random()*W,y:H2+10,v:.4+Math.random()*1.2,s:1+Math.random()*2.5,w:Math.random()*6.28,l:1});c.globalCompositeOperation='lighter';
 for(const p of EMB.p){p.y-=p.v;p.w+=.03;p.x+=Math.sin(p.w)*.5;p.l-=.0025;const a=Math.max(0,p.l)*Math.min(1,(H2-p.y)/80);c.fillStyle=`rgba(255,${120+p.s*30|0},40,${a})`;c.shadowColor='#ff6a10';c.shadowBlur=8;c.beginPath();c.arc(p.x,p.y,p.s,0,7);c.fill()}EMB.p=EMB.p.filter(p=>p.l>0&&p.y>-10);requestAnimationFrame(embers)}requestAnimationFrame(embers);
function setTV(v){titleView=v;for(const id of ['heroes','new','snd','help'])$('tv-'+id).classList.toggle('hidden',id!==v);$('tmenu').querySelectorAll('[data-tv]').forEach(b=>b.classList.toggle('on',b.dataset.tv===v));if(v==='snd')renderSound('sndBodyT');if(v==='new'){renderClasses();showPreview()}}
$('tmenu').querySelectorAll('[data-tv]').forEach(b=>b.onclick=()=>{auInit();sfx('click');const v=b.dataset.tv;if(v==='cont'){const h=titleList[0];if(h)startHero(h);return}setTV(v)});
async function renderTitle(){const list=await listHeroes();titleList=list;const el=$('heroes');const ct=$('tmCont');ct.classList.toggle('hidden',!list.length);if(list.length)$('tmContS').textContent=list[0].name+' · '+CLS[list[0].cls].n+' · Stufe '+list[0].lvl;
 el.innerHTML=list.length?list.map(h=>`<div class="hero" data-hsel="${esc(h.id)}" style="--c:${CLS[h.cls].rc}"><span class="hic">${svg(CLS[h.cls].skills[1].ic)}</span><div class="hin"><b>${esc(h.name)}</b><span class="muted">${esc(CLS[h.cls].n)} · Stufe ${h.lvl}${h.pl?' · Paragon '+h.pl:''}</span></div><div class="row"><button data-play="${esc(h.id)}">Spielen</button><button data-del="${esc(h.id)}" style="font-size:13px">Löschen</button></div></div>`).join(''):'<span class="muted">Noch keine Helden. Wähle „Neuer Held“.</span>';
 el.querySelectorAll('[data-hsel]').forEach(d=>d.onmouseenter=()=>{const h=list.find(x=>x.id===d.dataset.hsel);if(h&&pickCls!==h.cls){pickCls=h.cls;showPreview()}});if(!list.length&&titleView==='heroes')setTV('new');
 el.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>{const h=list.find(x=>x.id===b.dataset.play);if(h)startHero(h)});
 el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(b.dataset.armed){delHero(b.dataset.del)}else{b.dataset.armed=1;b.textContent='Wirklich löschen?';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent='Löschen'}},3000)}})}
$('heroName').onfocus=()=>P.typing=1;$('heroName').onblur=()=>P.typing=0;
$('createBtn').onclick=()=>{let n=$('heroName').value.replace(/[^\p{L}\p{N} _-]/gu,'').trim().slice(0,16);if(!n)n=['Asche','Glut','Rauch','Funke','Schatten'][R1()*5|0]+(R1()*99|0);H=null;startHero(newHero(pickCls,n),true)};
let preview=null;
function showPreview(){if(preview)scene.remove(preview.root);const c=pickCls;preview=makeHero(c);preview.root.position.set(tc(17),0,tc(19));scene.add(preview.root);if(!preview.gl)loadGL(glf(c)).then(g=>{if(g&&pickCls===c&&!playing)showPreview()})}
async function startHero(h,isNew){if(!h.dmg2){for(const it of [...Object.values(h.eq||{}),...(h.inv||[])])if(it&&it.s==='weapon')it.b=Math.round(it.b*14/9);h.dmg2=1}if(glOk()&&!GL.c[glf(h.cls)]){const b=$('createBtn');const t=b.textContent;b.textContent='Lade Figur …';b.disabled=true;await loadGL(glf(h.cls));b.textContent=t;b.disabled=false}
 loadGL('cultist');loadGL('ghoul');loadGL('brute');H=h;H.bar=H.bar||[null,null,null,null,null,null];H.inv=H.inv||[];H.eq=H.eq||{};loadStash();H.par=H.par||[];H.pb=H.pb||[];H.gems=H.gems||{};H.look=sanLook(H.look);H.sk=H.sk||{};
 if(preview){scene.remove(preview.root);preview=null}if(P.model)scene.remove(P.model.root);P.model=makeHero(H.cls);dressHero(P.model);scene.add(P.model.root);
 for(const m of minions)scene.remove(m.md.root);minions=[];P.cds={};P.buffs=[];P.dead=false;P.res=H.cls==='mage'||H.cls==='hunter'||H.cls==='rogue'?100:0;
 $('title').classList.add('hidden');$('resFill').style.background=CLS[H.cls].fill;['top','hud','mini','status'].forEach(i=>$(i).classList.remove('hidden'));
 compute();enterTown();P.hp=STATS.maxhp;buildBar();playing=true;makePortrait();$('stCls').textContent=CLS[H.cls].n;
 if(isNew){msg('Willkommen in der Glutfeste, '+H.name+'.','#ffd24a');msg('Das rote Portal im Norden führt ins Gewölbe. H zeigt die Steuerung.','#ffd24a');save()}}

/* ================= v7: PARAGON BOARDS ================= */
const PBD=[
 {id:'blut',n:'Blutrausch',d:'Kritische Treffer',c:'#ff5a5a',r:[[{crit:.03,critd:.1},'+3 % Krit-Chance, +10 % Krit-Schaden'],[{critd:.2},'+20 % Krit-Schaden'],[{crit:.025,prim:10},'+2,5 % Krit-Chance, +10 {P}']],
  leg:{n:'Blutrausch',d:'+8 % Krit-Chance und +40 % Krit-Schaden.',p:{crit:.08,critd:.4}},gk:'critd',gv:.025,gd:'+2,5 % Krit-Schaden je aktivem Knoten im Umkreis von 3'},
 {id:'wall',n:'Bollwerk',d:'Leben und Rüstung',c:'#8ac4ff',r:[[{life:120,armor:40},'+120 Leben, +40 Rüstung'],[{armor:90},'+90 Rüstung'],[{vit:15,life:60},'+15 Vitalität, +60 Leben']],
  leg:{n:'Unbeugsam',d:'+600 Leben, +300 Rüstung und 3 % Lebensraub.',p:{life:600,armor:300,ls:.03}},gk:'life',gv:30,gd:'+30 Leben je aktivem Knoten im Umkreis von 3'},
 {id:'zerst',n:'Zerstörer',d:'Flächenschaden',c:'#ffb04a',r:[[{aoe:.1},'+10 % Flächenschaden'],[{aoe:.06,radius:.04},'+6 % Flächenschaden, +4 % Radius'],[{aoe:.06,prim:10},'+6 % Flächenschaden, +10 {P}']],
  leg:{n:'Weltenbrand',d:'+30 % Flächenschaden und +15 % Radius.',p:{aoe:.3,radius:.15}},gk:'aoe',gv:.018,gd:'+1,8 % Flächenschaden je aktivem Knoten im Umkreis von 3'},
 {id:'henk',n:'Henkersbrett',d:'Einzelziel und Elite',c:'#ff8a3a',r:[[{single:.1},'+10 % Einzelzielschaden'],[{elite:.12},'+12 % Schaden gegen Elite'],[{single:.06,critd:.08},'+6 % Einzelzielschaden, +8 % Krit-Schaden']],
  leg:{n:'Richtschwert',d:'+30 % Einzelzielschaden und +20 % gegen Elite und Bosse.',p:{single:.3,elite:.2}},gk:'single',gv:.018,gd:'+1,8 % Einzelzielschaden je aktivem Knoten im Umkreis von 3'},
 {id:'zeit',n:'Zeitbruch',d:'Tempo und Abklingzeit',c:'#b08aff',r:[[{aspd:.04},'+4 % Angriffstempo'],[{cdr:.03},'+3 % Abklingzeit-Reduktion'],[{resgen:.08,move:.03},'+8 % Ressourcen, +3 % Lauftempo']],
  leg:{n:'Zeitriss',d:'+12 % Angriffstempo, +8 % Abklingzeit-Reduktion und +15 % Ressourcen.',p:{aspd:.12,cdr:.08,resgen:.15}},gk:'aspd',gv:.008,gd:'+0,8 % Angriffstempo je aktivem Knoten im Umkreis von 3'}];
const PBDM=Object.fromEntries(PBD.map(b=>[b.id,b]));
const GATES=[[7,0],[0,7],[14,7]];
function makeBoard(cls,def){const N=15,seed=(def?def.id.length*131+def.id.charCodeAt(0)*977+def.id.charCodeAt(1)*53:0)+cls.length*7919+cls.charCodeAt(0)*31,r=rng(seed);const nodes=[],grid={};const prim=CLS[cls].prim;
 const isGate=(x,y)=>GATES.some(([a,b])=>a===x&&b===y),nearGate=(x,y)=>GATES.some(([a,b])=>Math.abs(a-x)+Math.abs(b-y)<=2);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.abs(x-7)+Math.abs(y-7)*.85;if(d>9.3&&!isGate(x,y))continue;const special=(x===3||x===11)&&y===8;if(r()<.12&&x!==7&&y!==7&&!special&&!nearGate(x,y))continue;
  let t='n';if(x===7&&y===14)t='s';else if(isGate(x,y))t='gt';else if(x===7&&y===6)t='l';else if(special)t='g';
  else if([[4,11],[10,11],[7,3],[5,5],[9,5]].some(([a,b])=>Math.abs(a-x)+Math.abs(b-y)<=1)&&r()<.85)t='r';else if(r()<.2)t='m';
  let p={},d2='';const ro=r();
  if(t==='n'){if(ro<.45){p.prim=5;d2='+5 '+prim}else if(ro<.75){p.vit=5;d2='+5 Vitalität'}else{p.armor=12;d2='+12 Rüstung'}}
  else if(t==='m'){const o=[['dmg',.03,'+3 % Schaden'],['life',30,'+30 Leben'],['crit',.012,'+1,2 % Krit-Chance'],['critd',.05,'+5 % Krit-Schaden'],['armor',30,'+30 Rüstung'],['aspd',.015,'+1,5 % Angriffstempo']][ro*6|0];p[o[0]]=o[1];d2=o[2]}
  else if(t==='r'){const all=def?def.r:[[{single:.08,prim:10},'+8 % Einzelzielschaden, +10 {P}'],[{aoe:.08,prim:10},'+8 % Flächenschaden, +10 {P}'],[{critd:.12,crit:.02},'+12 % Krit-Schaden, +2 % Krit-Chance'],[{life:80,armor:40},'+80 Leben, +40 Rüstung'],[{elite:.1,dmg:.03},'+10 % gegen Elite, +3 % Schaden'],[{cdr:.03,resgen:.06},'+3 % Abklingzeit-Reduktion, +6 % Ressourcen']];
   const o=all[ro*all.length|0];p=Object.assign({},o[0]);d2=o[1].replace('{P}',prim)}
  else if(t==='g')d2=def?'Glyphe: '+def.gd:'Glyphe: +1,2 % Schaden je aktivem Knoten im Umkreis von 3';
  else if(t==='l'){const L=def?def.leg:CLS[cls].leg;p=L.p;d2=L.n+': '+L.d}
  else if(t==='gt')d2='Tor: Lege hier ein weiteres Paragon-Brett an.';else d2=def?'Eingang von '+def.n:'Startknoten';
  const n={i:nodes.length,x,y,t,p,d:d2};nodes.push(n);grid[x+','+y]=n}
 const st=grid['7,14'];const seen=new Set([st.i]);const q=[st];while(q.length){const n=q.shift();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const m=grid[(n.x+dx)+','+(n.y+dy)];if(m&&!seen.has(m.i)){seen.add(m.i);q.push(m)}}}
 for(const n of nodes)if(!seen.has(n.i))n.dead=1;
 return {N,nodes,grid,start:st.i,def,gk:def?def.gk:'dmg',gv:def?def.gv:.012}}
function board(cls){return BC[cls]||(BC[cls]=makeBoard(cls,null))}
function xboard(cls,id){const k=cls+':'+id;return BC[k]||(BC[k]=makeBoard(cls,PBDM[id]))}
function boardsOf(h){h=h||H;const L=[{B:board(h.cls),par:h.par,id:'start',n:'Startbrett'}];for(const e of h.pb||[])if(PBDM[e.id])L.push({B:xboard(h.cls,e.id),par:e.par,id:e.id,n:PBDM[e.id].n,at:e.at});return L}
function parSpent(){let s=0;for(const b of boardsOf())s+=b.par.length-(b.par.includes(b.B.start)?1:0);return s}
const parAvail=()=>H.pl*2+(H.ppx||0)-parSpent();
function parStats(s){for(const {B,par} of boardsOf()){for(const i of par){const n=B.nodes[i];if(!n)continue;for(const k in n.p)s[k]=(s[k]||0)+n.p[k]}
  for(const g of B.nodes.filter(n=>n.t==='g'&&par.includes(n.i))){const c=par.filter(i=>{const n=B.nodes[i];return n&&Math.abs(n.x-g.x)+Math.abs(n.y-g.y)<=3}).length;s[B.gk]=(s[B.gk]||0)+c*B.gv}}}
let parK=0;
/* ================= v7: APPEARANCE ================= */
const LOOK=[
 {k:'skin',n:'Haut',o:[['Natur',null],['Hell',0xfff2ea],['Gebräunt',0xd8b090],['Dunkel',0x9a6a4a],['Tiefbraun',0x6a4430],['Bleich',0xb8c4d0],['Asche',0x9a9a9a]]},
 {k:'hair',n:'Haare',o:[['Natur',null],['Schwarz',0x1a1410],['Braun',0x6a4424],['Blond',0xe8c878],['Rot',0xb84418],['Weiß',0xeeeeee],['Asche',0x80808a]]},
 {k:'cloth',n:'Stoff',o:[['Natur',null],['Blutrot',0xa01818],['Königsblau',0x2a40a8],['Waldgrün',0x2e7030],['Schwarz',0x262626],['Weiß',0xe8e2d8],['Violett',0x6a2a9a],['Ocker',0xb88a34]]},
 {k:'leather',n:'Leder',o:[['Natur',null],['Dunkelbraun',0x4a2a16],['Schwarz',0x222222],['Rotbraun',0x7a2a18],['Grau',0x6a6a6a],['Sand',0xb89a6a]]},
 {k:'metal',n:'Metall',o:[['Stahl',null],['Gold',0xe0b050],['Bronze',0xb07a3a],['Schwarzstahl',0x3a3a42],['Silber',0xe8ecf4],['Blutstahl',0x9a2a2a]]},
 {k:'cape',n:'Umhang',o:[['Natur',null],['Blutrot',0x7a0a0a],['Nachtblau',0x14204a],['Waldgrün',0x1a3a1a],['Schwarz',0x141214],['Weiß',0xd8d4cc],['Purpur',0x4a1060]]},
 {k:'eyes',n:'Augen',o:[['Normal',null],['Glut',0xff4010],['Frost',0x40b0ff],['Seele',0x40ff90],['Gold',0xffc040],['Schatten',0xa060ff]]},
 {k:'h',n:'Größe',o:[['Klein',.94],['Mittel',1],['Groß',1.06]],def:1},
 {k:'helm',n:'Helm',o:[['Zeigen',0],['Ausblenden',1]]}];
const LOOKM=Object.fromEntries(LOOK.map(l=>[l.k,l]));
function sanLook(lk){const o={};if(!lk||typeof lk!=='object')return o;for(const l of LOOK){const v=lk[l.k]|0;if(v>0&&v<l.o.length)o[l.k]=v}return o}
const lookVal=(lk,k)=>{const l=LOOKM[k],i=lk&&lk[k]!=null?lk[k]:(l.def||0);return (l.o[i]||l.o[0])[1]};
const GRAYC=new Map();
function grayTex(t){if(!t||!t.image)return null;let g=GRAYC.get(t.uuid);if(g!==undefined)return g;try{const im=t.image,w=Math.min(512,im.width||512),h=Math.min(512,im.height||512);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);
  const d=x.getImageData(0,0,w,h),p=d.data;let s=0,n=0;for(let i=0;i<p.length;i+=4){const l=p[i]*.299+p[i+1]*.587+p[i+2]*.114;p[i]=p[i+1]=p[i+2]=l;if(p[i+3]>100){s+=l;n++}}x.putImageData(d,0,0);
  g=new THREE.CanvasTexture(c);g.flipY=t.flipY;g.encoding=t.encoding;g.wrapS=t.wrapS;g.wrapT=t.wrapT;g.anisotropy=4;g.userData.avg=n?s/n/255:.5}catch(e){g=null}GRAYC.set(t.uuid,g);return g}
function dyeMat(mt,col,bright=.62){const u=mt.userData;if(u.m0===undefined){u.m0=mt.map||null;u.c0=mt.color.getHex()}
 if(col==null){mt.map=u.m0;mt.color.setHex(u.c0);return}const g=grayTex(u.m0);if(g){mt.map=g;mt.color.setHex(col).multiplyScalar(clamp(bright/(g.userData.avg||.5),.8,5))}else mt.color.setHex(col)}
const LK_CLOTH=/Trousers|Tunic|Wrapper|Woven tunic|Waist sash|Shoulder drape|Outfit|Briefs/,LK_LEATH=/Leather armor|Arm guards|Belt|Boot leather|Crossed straps|Arm wraps|Cord/,LK_METAL=/Pauldron|Buckle|Brass|Charms/,LK_HAIR=/^(Hair|Beard|Eyebrows)$/;
function applyLook(r,lk){if(!r||!r.gl)return;lk=lk||{};const skin=lookVal(lk,'skin'),hair=lookVal(lk,'hair'),cl=lookVal(lk,'cloth'),le=lookVal(lk,'leather'),me=lookVal(lk,'metal'),ey=lookVal(lk,'eyes');
 for(const mt of r.mats){const n=mt.name||'';
  if(/^Skin/.test(n)){if(mt.userData.s0===undefined)mt.userData.s0=mt.color.getHex();mt.color.setHex(mt.userData.s0);if(skin!=null)mt.color.multiply(new THREE.Color(skin)).multiplyScalar(skin===0xfff2ea?1.12:1)}
  else if(LK_HAIR.test(n))dyeMat(mt,hair,.5);else if(LK_CLOTH.test(n))dyeMat(mt,cl);else if(LK_LEATH.test(n))dyeMat(mt,le,.4);else if(LK_METAL.test(n))dyeMat(mt,me,.75);
  else if(n==='Eyes'){if(ey!=null){mt.emissive=new THREE.Color(ey);mt.emissiveIntensity=2.4;mt.userData.e0=ey}else{mt.emissive=new THREE.Color(0);mt.userData.e0=0}}}
 const cape=lookVal(lk,'cape');if(r.cape&&r.cape.length){for(const c of r.cape)for(const m of c.children)if(m.isMesh&&m.geometry===GEO.box&&m.scale.y>.1){if(m.userData.cm0===undefined)m.userData.cm0=m.material;m.material=cape!=null?M(cape,'cloth',{side:1}):m.userData.cm0}}
 const inner=r.root.children[0];if(inner){if(r.baseS===undefined)r.baseS=inner.scale.x;inner.scale.setScalar(r.baseS*(lookVal(lk,'h')||1))}}
function renderLook(h){h+=`<div class="lkwrap"><div class="lkd"><div class="fig"></div></div><div class="lkopts"><p class="muted">Ziehe die Figur zum Drehen. Die Farben sehen auch deine Mitspieler.</p>`;
 for(const l of LOOK){const cur=H.look&&H.look[l.k]!=null?H.look[l.k]:(l.def||0);h+=`<div class="lkrow"><span>${l.n}</span><div>`+l.o.map(([nm,v],i)=>{const sw=typeof v==='number'&&v>2?'#'+new THREE.Color(v).getHexString():'';return `<button class="sw ${i===cur?'on':''} ${sw?'':'tx'}" data-lk="${l.k}" data-li="${i}" title="${esc(nm)}" aria-label="${esc(l.n+': '+nm)}" ${sw?`style="--c:${sw}"`:''}>${sw?'':esc(nm)}</button>`}).join('')+'</div></div>'}
 return h+`<div class="row" style="margin-top:10px"><button id="lkReset">Zurücksetzen</button></div></div></div>`}
function bindLook(b){b.querySelectorAll('[data-lk]').forEach(el=>el.onclick=()=>{H.look=H.look||{};H.look[el.dataset.lk]=+el.dataset.li;afterLook()});const rs=$('lkReset');if(rs)rs.onclick=()=>{H.look={};afterLook()}}
function afterLook(){dressHero(P.model);DOLL.key='';renderChar();save()}

/* ================= v7: LOBBY ================= */
const LOBBY={list:[],t:0,pub:false,busy:0,err:0};
async function lobbyFetch(){if(!SAVE.db){LOBBY.list=[];return}try{const s=await Promise.race([SAVE.db.collection('lobby').get(),new Promise((_,j)=>setTimeout(()=>j(0),8000))]);const now=Date.now();
  LOBBY.list=s.docs.map(d=>d.data()).filter(e=>e&&typeof e.code==='string'&&/^[a-z0-9][a-z0-9_.-]{0,47}$/.test(e.code)&&now-(+e.t||0)<120000&&e.code!==NET.code).slice(0,12)}catch(e){LOBBY.list=[]}LOBBY.t=Date.now()}
async function lobbyPut(){if(!LOBBY.pub||!NET.room||!NET.host||!SAVE.db||!SAVE.uid||LOBBY.busy)return;LOBBY.busy=1;
 try{await SAVE.db.doc('lobby/'+SAVE.uid).set({code:NET.code,nm:String(H.name).slice(0,16),cls:H.cls,lv:H.lvl,pl:H.pl,n:NET.partyN,z:ZONE.type==='town'?'Glutfeste':ZONE.type==='raid'?RAIDS[ZONE.depth].n:'Gewölbe · Tiefe '+ZONE.depth,t:Date.now()});LOBBY.err=0}
 catch(e){if(!LOBBY.err){LOBBY.err=1;msg('Die Gruppe kann nicht öffentlich angezeigt werden. Teile den Code direkt.','#ffb080')}LOBBY.pub=false}LOBBY.busy=0}
async function lobbyDel(){if(!SAVE.db||!SAVE.uid)return;try{await SAVE.db.doc('lobby/'+SAVE.uid).delete()}catch(e){}}
function lobbyHtml(){let h=`<h3 class="sub">Offene Gruppen</h3><div class="row" style="margin-bottom:6px"><button id="lbRef">Aktualisieren</button></div>`;
 if(!SAVE.db)return h+'<p class="muted">Die Liste braucht eine Anmeldung bei claude.ai.</p>';
 if(!LOBBY.list.length)return h+'<p class="muted">Gerade ist keine öffentliche Gruppe offen. Erstelle selbst eine.</p>';
 return h+LOBBY.list.map(e=>`<div class="mem lb"><span><b>${esc(e.nm||'Held')}</b> · ${esc(CLS[e.cls]?CLS[e.cls].n:'')} · ${+e.pl?'P'+(+e.pl):'Stufe '+(+e.lv||1)}<small>${esc(e.z||'')} · ${Math.max(1,+e.n||1)} Spieler</small></span><button data-lbj="${esc(e.code)}">Beitreten</button></div>`).join('')}

/* ================= v7: CLASS SETS ================= */
const SETSLOTS=['helm','chest','gloves','pants','boots','weapon'];
const SETS={
 knight:{id:'blutf',n:'Rüstung des Blutfürsten',p:{helm:'Krone des Blutfürsten',chest:'Harnisch des Blutfürsten',gloves:'Klauen des Blutfürsten',pants:'Beinplatten des Blutfürsten',boots:'Sabatons des Blutfürsten',weapon:'Klinge des Blutfürsten'},
  b:[[2,{life:250,armor:120},'+250 Leben und +120 Rüstung.'],[4,{},'Jeder 5. Treffer entfesselt eine Blutnova: 250 % Waffenschaden im Umkreis. Sie heilt dich um 4 %.'],[6,{dmg:.6},'+60 % Schaden. Die Blutnova kommt jeden 3. Treffer und reicht weiter.']]},
 mage:{id:'sonne',n:'Gewand der Sonnenschmiede',p:{helm:'Diadem der Sonnenschmiede',chest:'Robe der Sonnenschmiede',gloves:'Handschuhe der Sonnenschmiede',pants:'Beinkleid der Sonnenschmiede',boots:'Sandalen der Sonnenschmiede',weapon:'Stab der Sonnenschmiede'},
  b:[[2,{crit:.06,cdr:.08},'+6 % Krit-Chance und 8 % Abklingzeit-Reduktion.'],[4,{},'Treffer haben 12 % Chance auf einen Meteor: 350 % Waffenschaden im Umkreis.'],[6,{dmg:.6},'+60 % Schaden. Meteore fallen doppelt so oft.']]},
 hunter:{id:'schatt',n:'Garnitur des Schattenläufers',p:{helm:'Maske des Schattenläufers',chest:'Wams des Schattenläufers',gloves:'Griffe des Schattenläufers',pants:'Hose des Schattenläufers',boots:'Treter des Schattenläufers',weapon:'Bogen des Schattenläufers'},
  b:[[2,{aspd:.12,move:.1},'+12 % Angriffstempo und +10 % Lauftempo.'],[4,{},'Kritische Treffer schießen 2 Schattenpfeile auf nahe Gegner: je 90 % Waffenschaden.'],[6,{dmg:.6},'+60 % Schaden. 4 Schattenpfeile.']]},
 caller:{id:'totk',n:'Ornat des Totenkönigs',p:{helm:'Krone des Totenkönigs',chest:'Ornat des Totenkönigs',gloves:'Knochenhände des Totenkönigs',pants:'Grabtuch des Totenkönigs',boots:'Grabschritte des Totenkönigs',weapon:'Sense des Totenkönigs'},
  b:[[2,{minion:.3,life:200},'+30 % Dienerschaden und +200 Leben.'],[4,{},'Getötete Gegner explodieren in Seelenfeuer: 200 % Waffenschaden im Umkreis.'],[6,{dmg:.6,minion:.6},'+60 % Schaden und +60 % Dienerschaden. Seelenfeuer reicht doppelt so weit.']]}};
const SETBY=Object.fromEntries(Object.entries(SETS).map(([c,s])=>[s.id,Object.assign({cls:c},s)]));
function makeSetItem(cls,slot,il){const S=SETS[cls];const it=makeItem(slot,il,3,cls);it.r=4;it.lg=null;it.set=S.id;it.n=S.p[slot];it.b=Math.round(it.b*1.12);it.a=it.a.map(([k,v])=>[k,AFX[k].p?Math.round(v*1.15*10)/10:Math.round(v*1.15)]);it.so=SOCKMAX[slot]||0;it.g=[];if(!it.so){delete it.so;delete it.g}return it}
function ownedSet(){const o=new Set();for(const it of [...Object.values(H.eq),...H.inv])if(it&&it.set===SETS[H.cls].id)o.add(it.s);return o}
function rollSetPiece(il){const own=ownedSet();const miss=SETSLOTS.filter(s=>!own.has(s));const pool=miss.length?miss:SETSLOTS;return makeSetItem(H.cls,pool[R1()*pool.length|0],il)}
function setStats(s,eq){const c={};for(const k of EQS){const it=eq[k];if(it&&it.set)c[it.set]=(c[it.set]||0)+1}s.setN=0;
 for(const id in c){const S=SETBY[id];if(!S)continue;for(const [n,p] of S.b)if(c[id]>=n)for(const k in p)s[k]=(s[k]||0)+p[k];if(S.cls===H.cls)s.setN=c[id]}}
function setHtml(it){const S=SETBY[it.set];if(!S)return '';const c=EQS.filter(k=>H.eq[k]&&H.eq[k].set===it.set).length;const own=new Set(EQS.filter(k=>H.eq[k]&&H.eq[k].set===it.set).map(k=>H.eq[k].s));
 return `<div class="setb"><b>${esc(S.n)} (${c}/6)</b>${SETSLOTS.map(s=>`<span class="${own.has(s)?'on':''}">${esc(S.p[s])}</span>`).join('')}${S.b.map(([n,,d])=>`<p class="${c>=n?'on':''}">(${n}) ${esc(d)}</p>`).join('')}</div>`}
function setProc(m,crit){const S=STATS,c=H.cls,six=S.setN>=6;
 if(c==='knight'){P.sc=(P.sc||0)+1;if(P.sc%(six?3:5))return;const R=six?7:4.5;shock(m.x,m.z,R,0xff2020,.45);impact(m.x,1,m.z,'blood',1.6);spikeRing(m.x,m.z,R*.7,12,'blood');for(const t of monsNear(m.x,m.z,R))hitMon(t,null,2.5,{noProc:1,el:'blood'});P.hp=Math.min(STATS.maxhp,P.hp+STATS.maxhp*.04)}
 else if(c==='mage'){if(R1()>(six?.24:.12))return;const x=m.x,z=m.z;decal(x,z,2.6,'rune',0xff5010,.6,{add:1,op:.9,spin:1});beam(x,z,0xff7020,12,.5,.55);later(.5,()=>{impact(x,1,z,'fire',2.2);shock(x,z,4,0xff5010,.5);decal(x,z,2,'scorch',0xffffff,6,{op:.8});debris(x,.3,z,10,'rock',0x2a1a10,7,.16,1.4,{e:0xff3000});shake(.25);for(const t of monsNear(x,z,3.6))hitMon(t,null,3.5,{noProc:1,el:'fire'})})}
 else if(c==='hunter'){if(!crit)return;const ts=monsNear(m.x,m.z,11).filter(t=>t!==m).slice(0,six?4:2);for(const t of ts){const dx=t.x-P.x,dz=t.z-P.z,l=Math.hypot(dx,dz)||1;emit({x:P.x,y:1.2,z:P.z,col:0xe0c8ff,col2:0x6020c0,n:4,dir:[dx/l,0,dz/l],jit:.04,spd:34,size:.6,life:Math.min(.3,l/34),streak:1,sw:.18,tex:'spark'});later(Math.min(.25,l/40),()=>{if(!t.dying)hitMon(t,null,.9,{noProc:1,el:'shadow'})})}}}
function soulBlast(x,z){const six=STATS.setN>=6,R=six?7:3.5;impact(x,1,z,'soul',1.8);shock(x,z,R,0x40ffb0,.45);for(const t of monsNear(x,z,R))hitMon(t,null,2,{noProc:1,el:'soul'})}
function onKillLocal(m){mythKill(m);qKill(m);if(H&&H.cls==='caller'&&STATS.setN>=4&&Math.hypot(P.x-m.x,P.z-m.z)<16)later(.15,()=>soulBlast(m.x,m.z))}

/* ================= v7: CHESTS ================= */
let chests=[];
const CHK={wood:{n:'Holztruhe',col:0x7a4a26,trim:0x5a5a60,glow:0xffc070},iron:{n:'Eisentruhe',col:0x3a3a44,trim:0x9aa4b0,glow:0x8ac4ff},gold:{n:'Schatztruhe',col:0x5a2a10,trim:0xd8a848,glow:0xffb030},win:{n:'Truhe des Triumphs',col:0x2a1440,trim:0xe0b050,glow:0x50ff90}};
const LIDG=new THREE.CylinderGeometry(.36,.36,1.12,16,1,false,0,Math.PI);
function makeChest(x,z,kind,ry){const d=CHK[kind],g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(kind==='win'?1.4:kind==='gold'?1.15:.95);zoneGroup.add(g);
 const wm=kind==='iron'?M(d.col,'metal'):wmat('wood',{c:d.col,bs:.03}),tm=M(d.trim,kind==='gold'||kind==='win'?'gold':'metal');
 mk(g,GEO.box,wm,0,.3,0,1.1,.6,.72);for(const s of [-1,1,0])mk(g,GEO.box,tm,s*.47,.3,0,.08,.62,.74);mk(g,GEO.box,tm,0,.04,0,1.14,.08,.76);mk(g,GEO.box,tm,0,.42,.37,.16,.2,.04);mk(g,GEO.sph,M(0x111111,'metal'),0,.4,.39,.04,.05,.02);
 const lid=new THREE.Group();lid.position.set(0,.6,-.36);g.add(lid);mk(lid,LIDG,wm,0,0,.36,1,1,1,0,0,Math.PI/2);for(const s of [-1,1,0])mk(lid,geo('lidT',()=>new THREE.CylinderGeometry(.375,.375,.08,16,1,false,0,Math.PI)),tm,s*.47,0,.36,1,1,1,0,0,Math.PI/2);
 if(kind==='win'||kind==='gold')for(let q=0;q<5;q++)mk(g,GEO.sph,M(0xffc83a,'gold',{e:0x553300}),(q-2)*.16,.66,.05,.09,.05,.09);
 g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});const gl=addGlow(g,d.glow,kind==='wood'?.7:1.2,0,.75,0);
 let bm=null;if(kind!=='wood'){bm=new THREE.Mesh(geo('cbeam',()=>new THREE.CylinderGeometry(.05,.4,7,10,1,true)),new THREE.MeshBasicMaterial({color:d.glow,transparent:true,opacity:kind==='iron'?.18:.32,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false,side:THREE.DoubleSide}));bm.position.y=3.5;g.add(bm)}
 const c={x,z,kind,g,lid,gl,bm,open:0,ot:0};chests.push(c);return c}
function buildChests(map){const r=rng(map.seed+4242);
 if(map.type==='dun'){const rooms=map.rooms.slice(1,-1).sort(()=>r()-.5).slice(0,3+(r()<.4?1:0));for(const o of rooms){const roll=r(),kind=roll<.12?'gold':roll<.45?'iron':'wood';chestIn(o,kind,r)}}
 else if(map.type==='raid'){for(const o of map.packs)chestIn(o,r()<.25?'gold':'iron',r)}}
function chestIn(o,kind,r){for(let t=0;t<12;t++){const i=o.x+1+(r()*(o.w-2)|0),j=o.y+1+(r()<.5?0:o.h-3);const x=tc(i),z=tc(j);if(!canAt(x,z,.7))continue;makeChest(x,z,kind,Math.atan2(tc(o.cx)-x,tc(o.cy)-z));return}}
function nearChest(){for(const c of chests)if(!c.open&&Math.hypot(c.x-P.x,c.z-P.z)<2.3)return c;return null}
function openChest(c){if(c.open)return;if(ZONE.type==='dun'&&c.kind!=='win'&&R1()<.45)later(.6,()=>questEvent('shard'));c.open=1;sfx('chest');c.ot=0;const d=CHK[c.kind];flash(c.x,1.2,c.z,d.glow,3,9,.5);emit({x:c.x,y:.8,z:c.z,col:0xffffff,col2:d.glow,n:22,spd:5,size:.3,life:.6,streak:1,tex:'spark',up:2});
 emit({x:c.x,y:.7,z:c.z,col:0xffe080,col2:0xffa020,n:10,spd:3,size:.2,life:1,grav:9,tex:'ember',up:2.5});if(c.kind!=='wood')beam(c.x,c.z,d.glow,8,.7,.6);msg(d.n+' geöffnet','#ffd24a');
 const L=ZONE.mlvl,drop=o=>{const a=R1()*6.28,rr=1+R1()*1.2;dropItem(c.x+Math.cos(a)*rr,c.z+Math.sin(a)*rr,o)};
 later(.35,()=>{if(c.kind==='wood'){drop({it:makeItem(SLOTSPOOL[R1()*8|0],L,rollRarity(1))});drop({gold:Math.round(10*RATE.gold*Math.pow(1.1,L))});if(R1()<.35)drop({pot:1})}
  else if(c.kind==='iron'){drop({it:makeItem(SLOTSPOOL[R1()*8|0],L,Math.max(2,rollRarity(2)))});drop({it:makeItem(SLOTSPOOL[R1()*8|0],L,rollRarity(2))});drop({gold:Math.round(20*RATE.gold*Math.pow(1.1,L))});drop({pot:1});later(.2,()=>gemLoot(c.x+1,c.z+1,randGem(L)))}
  else if(c.kind==='gold'){drop({it:makeItem(SLOTSPOOL[R1()*8|0],L+1,3)});for(let k=0;k<2;k++)drop({it:makeItem(SLOTSPOOL[R1()*8|0],L+1,Math.max(2,rollRarity(3)))});drop({gold:Math.round(60*RATE.gold*Math.pow(1.1,L))});drop({pot:1});for(let q=0;q<2;q++)later(.2+q*.1,()=>gemLoot(c.x+(R1()-.5)*2,c.z+1.2,randGem(L+8)))}
  else{drop({it:rollSetPiece(L+2)});for(let k=0;k<2;k++)drop({it:makeItem(SLOTSPOOL[R1()*8|0],L+2,3)});drop({gold:Math.round(120*RATE.gold*Math.pow(1.1,L))});drop({pot:1});shake(.2);for(let q=0;q<3;q++)later(.2+q*.1,()=>gemLoot(c.x+(R1()-.5)*2.4,c.z+1.4,randGem(L+14)))}})}
function updChests(dt,t){for(const c of chests){if(c.open){c.ot+=dt;const f=Math.min(1,c.ot/.45);c.lid.rotation.x=-1.9*(1-Math.pow(1-f,3));if(c.gl)c.gl.material.opacity=Math.max(0,1-c.ot*1.2);if(c.bm)c.bm.material.opacity=Math.max(0,c.bm.material.opacity-dt*.4)}
 else if(c.gl){c.gl.material.opacity=.6+Math.sin(t*3+c.x)*.3;if(R1()<dt*2)emit({x:c.x+(R1()-.5)*.8,y:.7,z:c.z+(R1()-.5)*.5,col:CHK[c.kind].glow,n:1,spd:.4,size:.14,life:1,tex:'ember',grav:-.6})}}}

/* ================= v7: BOSS DUNGEONS ================= */
const RAIDS=[
 {n:'Dornenhain',sub:'Ein verschlungener Wald voller Dornen',lv:1,mobs:[1,1,2,3],col:0x9aff5a,
  th:{n:'Dornenhain',sub:'Ein verschlungener Wald voller Dornen',out:'forest',floor:0x8aa860,fog:0x0e1a10,hemi:0xa8d098,hemiI:.55,sun:0xfff0d8,sunI:.75,fm:0xa8a8a8,torch:0xb0ff70,fx:0xc0ff90,dens:.02},
  b:[{n:'Dornenbestie',base:'ghoul',tint:0x6a9a4a,emis:0x0a2000,sz:1.9,hp:16,dm:1.9,sp:4.6,rg:2.2,cd:1.3,ab:['charge','rain'],el:'poison',col:0x9aff40,adds:[1],ex:'thorns'},
   {n:'Moosriese Grumhal',base:'brute',tint:0x5a7a3a,sz:2.1,hp:22,dm:2.2,sp:2.6,rg:3,cd:2,ab:['slam','nova','summon'],el:'poison',col:0x9aff40,adds:[1,0],ex:'moss'},
   {n:'Die Wurzelhexe',base:'cultist',tint:0x8aa070,sz:1.8,hp:34,dm:2.4,sp:3.2,rg:11,cd:1.8,ranged:1,ab:['nova','rain','summon'],el:'poison',col:0xb0ff40,adds:[1,2],ex:'antlers'}]},
 {n:'Sandgrab von Kesh',sub:'Versunkene Gräber unter goldenem Sand',lv:10,mobs:[0,0,2,3],col:0xffc050,
  th:{n:'Sandgrab von Kesh',sub:'Versunkene Gräber unter goldenem Sand',out:'desert',floor:0xe8c890,fog:0x2a1a0a,hemi:0xffd8a0,hemiI:.5,sun:0xffe8c8,sunI:.75,fm:0x8a8070,torch:0xffb040,fx:0xffd080,dens:.016},
  b:[{n:'Skarabäenfürst',base:'ghoul',tint:0xb89a50,emis:0x201000,sz:1.8,hp:16,dm:1.9,sp:4.8,rg:2.2,cd:1.2,ab:['charge','nova'],el:'phys',col:0xffc040,adds:[0],ex:'scarab'},
   {n:'Wächter von Kesh',base:'skel',sz:2.3,hp:22,dm:2.3,sp:2.8,rg:3,cd:1.9,ab:['slam','rain','summon'],el:'holy',col:0xffd060,adds:[0,0],ex:'guard'},
   {n:'Pharao Ankhamet',base:'cultist',tint:0xc8a860,sz:1.9,hp:34,dm:2.5,sp:3.2,rg:11,cd:1.7,ranged:1,ab:['nova','rain','summon'],el:'holy',col:0xffd060,adds:[0,2],ex:'pharaoh'}]},
 {n:'Moor der Ertrunkenen',sub:'Nebel, Schilf und schwarzes Wasser',lv:20,mobs:[1,1,0,3],col:0x50e0b0,
  th:{n:'Moor der Ertrunkenen',sub:'Nebel, Schilf und schwarzes Wasser',out:'swamp',floor:0x6a6a42,fog:0x0e1612,hemi:0x8aa890,hemiI:.5,sun:0xc8e0c8,sunI:.6,fm:0xa0a0a0,torch:0x70ffc0,fx:0x90ffd0,dens:.03},
  b:[{n:'Der Ertrunkene',base:'ghoul',tint:0x6a9a9a,emis:0x002020,sz:1.9,hp:16,dm:2,sp:4.4,rg:2.2,cd:1.3,ab:['charge','rain'],el:'ice',col:0x60e0ff,adds:[1],ex:'drowned'},
   {n:'Sumpfhexe Morra',base:'cultist',tint:0x7a9a6a,sz:1.8,hp:22,dm:2.2,sp:3,rg:11,cd:1.8,ranged:1,ab:['nova','summon','rain'],el:'poison',col:0x90ff60,adds:[1,1],ex:'hag'},
   {n:'Der Moorschlund',base:'brute',tint:0x4a5a3a,emis:0x001a08,sz:2.4,hp:34,dm:2.6,sp:2.5,rg:3.2,cd:2.1,ab:['slam','nova','summon','rain'],el:'poison',col:0x70ff90,adds:[1,3],ex:'bog'}]},
 {n:'Gipfel des Eiswächters',sub:'Schneestürme über einer alten Feste',lv:30,mobs:[0,0,3,2],col:0x80d0ff,
  th:{n:'Gipfel des Eiswächters',sub:'Schneestürme über einer alten Feste',out:'snow',floor:0xeef4ff,fog:0x1a2230,hemi:0xb8d0ff,hemiI:.45,sun:0xdce8ff,sunI:.55,fm:0x606878,torch:0x80d0ff,fx:0xe0f0ff,dens:.022},
  b:[{n:'Frostgänger',base:'skel',sz:2,hp:16,dm:2,sp:4.2,rg:2.4,cd:1.3,ab:['charge','rain'],el:'ice',col:0x80d0ff,adds:[0],ex:'frostskel'},
   {n:'Eisbrecher',base:'brute',tint:0x9ab8d0,emis:0x081830,sz:2.2,hp:22,dm:2.3,sp:2.7,rg:3,cd:2,ab:['slam','nova','summon'],el:'ice',col:0x80d0ff,adds:[0,3],ex:'icy'},
   {n:'Hrimgar, der Eiswächter',base:'brute',tint:0x7a98b8,emis:0x0a2040,sz:2.6,hp:36,dm:2.7,sp:3,rg:3.4,cd:1.8,ab:['slam','nova','rain','charge','summon'],el:'ice',col:0x9ae0ff,adds:[0,3],ex:'king'}]}];
const RB=[];
function bossEx(ex,r){const hd=r.head,sp=r.spine,m=r.m;const G=(c,ro=.6)=>M(c,'bone',{ro});
 const eyes=(c,s=.2)=>{for(const q of [-1,1])addGlow(hd,c,s,q*.033,-.02,.1)};
 if(ex==='thorns'){for(const [b,n] of [['Spine1',5],['Spine2',6],['LeftArm',3],['RightArm',3]]){const g=restGroup(m,b,[0,0,-.1]);if(g)for(let q=0;q<n;q++)mk(g,coneG(.5,1,5),G(0x3a2a14),(R1()-.5)*.25,q*.05,(R1()-.5)*.05,.04,.22,.04,-1+R1()*.5,0,(R1()-.5)*.8)}eyes(0xb0ff30)}
 else if(ex==='moss'){for(let q=0;q<9;q++)mk(sp,geo('mossB',()=>new THREE.DodecahedronGeometry(1,1)),M(0x3a6a22,'cloth',{ro:.95}),(R1()-.5)*.5,.1+R1()*.2,-.12+(R1()-.5)*.2,.12,.08,.12);
  const tr=new THREE.Group();tr.position.set(.12,.25,-.18);tr.rotation.z=-.3;sp.add(tr);mk(tr,cylG(.5,.7,1,6),M(0x4a3020,'wood'),0,.3,0,.07,.6,.07);for(let q=0;q<3;q++)mk(tr,geo('mossB',()=>new THREE.DodecahedronGeometry(1,1)),M(0x4a8a2a,'cloth',{ro:.95}),(R1()-.5)*.2,.6+q*.08,(R1()-.5)*.2,.2,.16,.2);
  for(let q=0;q<4;q++){mk(sp,cylG(.5,.5,1,6),M(0xe8dcc0,'plain'),-.2+q*.1,.25,-.2,.025,.08,.025);mk(sp,capG(.5,Math.PI/2),M(0xd04020,'plain',{e:0x400800}),-.2+q*.1,.29,-.2,.07,.05,.07)}eyes(0x9aff40)}
 else if(ex==='antlers'){for(const s of [-1,1]){const a=new THREE.Group();a.position.set(s*.08,.1,-.02);a.rotation.z=-s*.5;hd.add(a);const am=M(0x4a3a28,'wood');mk(a,cylG(.5,.5,1,5),am,0,.2,0,.035,.4,.035);for(let q=0;q<3;q++)mk(a,cylG(.5,.5,1,5),am,s*.05,.15+q*.1,0,.02,.18,.02,0,0,-s*.9)}
  handOrb(r.rh,0x9aff40);handOrb(r.lh,0x9aff40);eyes(0x9aff40,.24)}
 else if(ex==='scarab'){const sh=restGroup(m,'Spine2',[0,0,-.12]);if(sh){mk(sh,capG(.5,Math.PI/2),M(0x1a3a6a,'metal',{ro:.2}),0,-.05,0,.5,.32,.4,-1.4,0,0);mk(sh,GEO.box,M(0xd8a848,'gold'),0,-.05,.02,.015,.4,.32,-.2,0,0)}
  for(const s of [-1,1])mk(hd,coneG(.5,1,6),M(0xd8a848,'gold'),s*.06,-.06,.13,.03,.16,.03,1.6,0,s*.6);eyes(0xffc040)}
 else if(ex==='guard'){buildSkel(r,{bone:0xd8c898,eye:0xffd040,armor:0});const gm=M(0xd8a848,'gold');mk(hd,capG(.5,Math.PI*.55),M(0x1a3a8a,'cloth',{side:1}),0,.03,-.02,.25,.26,.27,-.5,0,0);mk(hd,torG(.5,.08),gm,0,.06,0,.25,.25,.27,Math.PI/2,0,0);for(const s of [-1,1])mk(hd,GEO.box,M(0x1a3a8a,'cloth'),s*.12,-.1,-.02,.03,.22,.1);
  const ch=restGroup(m,'Spine2',[0,-.05,.04]);if(ch)mk(ch,capG(.5,Math.PI/2),gm,0,0,0,.36,.3,.28,-1.57,0,0);if(r.rh)sword(r.rh,0xd8a848,1)}
 else if(ex==='pharaoh'){const gm=M(0xd8a848,'gold');mk(hd,GEO.sph,gm,0,-.02,.07,.19,.21,.12);for(const s of [-1,1]){mk(hd,GEO.box,M(0x1a3a8a,'cloth'),s*.12,-.1,-.02,.03,.24,.1);mk(hd,GEO.box,gm,s*.12,-.1,.03,.032,.24,.01)}mk(hd,capG(.5,Math.PI*.55),M(0x1a3a8a,'cloth',{side:1}),0,.04,-.03,.26,.27,.28,-.5,0,0);mk(hd,coneG(.5,1,4),gm,0,.18,.08,.05,.12,.03);
  if(r.rh){const st=new THREE.Group();r.rh.add(st);mk(st,cylG(.5,.5,1,6),gm,0,-.3,.02,.03,1.3,.03);mk(st,torG(.5,.12),gm,0,.42,.02,.14,.18,.14);addGlow(st,0xffd060,.6,0,.42,.02)}eyes(0xffd060,.26)}
 else if(ex==='drowned'){for(let q=0;q<10;q++){const g=restGroup(m,['Spine1','Spine2','LeftArm','RightArm','Hips'][q%5],[(R1()-.5)*.2,0,(R1()-.5)*.1]);if(g)mk(g,GEO.box,M(0x2a5a3a,'cloth',{side:1}),0,-.15,0,.05,.35+R1()*.2,.01,(R1()-.5)*.4,R1()*3,0)}
  for(let q=0;q<6;q++)mk(sp,GEO.sph,M(0xb8b0a0,'bone'),(R1()-.5)*.3,R1()*.2,-.12,.04,.03,.04);eyes(0x60e0ff,.24)}
 else if(ex==='hag'){mk(hd,capG(.5,Math.PI*.62),M(0x1a2a14,'cloth',{side:1}),0,.02,-.02,.29,.32,.3,-1,0,0);mk(hd,coneG(.5,1,8),M(0x1a2a14,'cloth'),0,-.05,-.17,.2,.32,.14,-2.1,0,0);
  if(r.rh){const st=new THREE.Group();r.rh.add(st);mk(st,cylG(.5,.5,1,6),M(0x3a2a1a,'wood'),0,-.3,.02,.03,1.3,.03);mk(st,GEO.sph,M(0xe0d8c4,'bone'),0,.4,.02,.1,.11,.12);addGlow(st,0x90ff60,.8,0,.42,.02)}handOrb(r.lh,0x90ff60);eyes(0x90ff60)}
 else if(ex==='bog'){for(let q=0;q<7;q++){mk(sp,cylG(.5,.5,1,6),M(0xd8d0b8,'plain'),(R1()-.5)*.4,.2+R1()*.1,-.2,.04,.14,.04);mk(sp,capG(.5,Math.PI/2),M(0x30c0a0,'plain',{e:0x10a080,ei:2}),(R1()-.5)*.4,.28+R1()*.1,-.2,.12,.07,.12)}
  for(let q=0;q<8;q++)mk(sp,geo('mossB',()=>new THREE.DodecahedronGeometry(1,1)),M(0x2a3a1a,'cloth',{ro:.95}),(R1()-.5)*.5,R1()*.3,-.1+(R1()-.5)*.2,.1,.07,.1);if(r.rh)club(r.rh,1);addGlow(sp,0x40ffb0,1.2,0,.25,-.25);eyes(0x70ff90,.24)}
 else if(ex==='frostskel'){buildSkel(r,{bone:0xc8e0f0,eye:0x60c0ff,armor:0});for(const b of ['LeftArm','RightArm','Spine2']){const g=restGroup(m,b,[0,.05,-.05]);if(g)for(let q=0;q<3;q++)mk(g,new THREE.OctahedronGeometry(.5,0),ICEM,(R1()-.5)*.15,q*.06,0,.06,.24,.06,(R1()-.5)*.5,0,(R1()-.5)*.6)}if(r.rh)sword(r.rh,0x9ad8ff,1.2)}
 else if(ex==='icy'){for(let q=0;q<9;q++)mk(sp,new THREE.OctahedronGeometry(.5,0),ICEM,(R1()-.5)*.5,.1+R1()*.25,-.16,.1,.4+R1()*.3,.1,-.5+(R1()-.5)*.6,0,(R1()-.5)*.8);addGlow(sp,0x80d0ff,1,0,.3,-.2);eyes(0x80d0ff,.24)}
 else if(ex==='king'){const gm=M(0xe0b050,'gold');mk(hd,torG(.5,.12),gm,0,.12,0,.26,.26,.2,Math.PI/2,0,0);for(let q=0;q<7;q++){const a=q/7*6.28;mk(hd,coneG(.5,1,4),gm,Math.cos(a)*.12,.2,Math.sin(a)*.1,.035,.12,.035);mk(hd,new THREE.OctahedronGeometry(.5,0),ICEM,Math.cos(a)*.125,.15,Math.sin(a)*.1,.03,.04,.03)}
  addWings(sp,0x9ab8d8);if(r.rh)sword(r.rh,0x9ad8ff,1.1);for(let q=0;q<6;q++)mk(sp,new THREE.OctahedronGeometry(.5,0),ICEM,(R1()-.5)*.5,.2+R1()*.2,-.16,.08,.3,.08);addGlow(sp,0x9ae0ff,1.6,0,.2,.25);eyes(0x9ae0ff,.28)}}
(function initRaids(){RAIDS.forEach((R,rid)=>{RB[rid]=[];R.b.forEach((b,k)=>{const key='rb'+rid+k,base=b.base;
  GLX[key]={file:base==='skel'?'ghoul':base,h:1,tint:b.tint,emis:b.emis,atk:base==='cultist'?/throw/i:/Punch/i,walkOnly:base==='cultist'?0:1,build:r=>{
   if(base==='brute')monsterExtras('brute',r);else if(base==='ghoul')monsterExtras('ghoul',r);else if(base==='cultist'){monsterExtras('cultist',r)}
   if(base==='skel'&&!/guard|frostskel/.test(b.ex))buildSkel(r,{armor:0});bossEx(b.ex,r)}};
  MONGL.push(key);RB[rid].push(MON.length);MON.push({n:b.n,hp:b.hp,dm:b.dm,sp:b.sp,rg:b.rg,cd:b.cd,sz:b.sz,xp:[14,18,30][k],boss:1,rb:[rid,k],ab:b.ab,el:b.el,col:b.col,adds:b.adds,ranged:b.ranged||0})})})})();
function raidMlvl(rid){return Math.max(zoneMlvl(H.tier,1),RAIDS[rid].lv)+2}
function genRaid(rid,seed){const r=rng(seed*7+rid*101+3);const W=46,Hh=128,g=new Uint8Array(W*Hh).fill(1);const rooms=[],packs=[],arenas=[];
 const room=(x,y,w,h)=>{x=clamp(x,4,W-w-4);const o={x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)};for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)g[j*W+i]=0;rooms.push(o);return o};
 const st=room(17,Hh-15,12,9);let cur=st.y;
 for(let k=0;k<3;k++){const pw=11+(r()*4|0),ph=8+(r()*2|0);const p=room(7+(r()*(W-14-pw)|0),cur-7-ph,pw,ph);packs.push(p);cur=p.y;const aw=17,ah=14;const a=room(((W-aw)>>1)+((r()-.5)*8|0),cur-7-ah,aw,ah);arenas.push(a);cur=a.y}
 const carve=(i,j)=>{if(i>2&&j>2&&i<W-3&&j<Hh-3)g[j*W+i]=0};
 const link=(a,b)=>{let x=a.cx,y=a.cy;while(y!==b.cy){for(let d=-1;d<=1;d++)carve(x+d,y);if(r()<.3&&x!==b.cx)x+=Math.sign(b.cx-x);y+=Math.sign(b.cy-y)}while(x!==b.cx){for(let d=-1;d<=1;d++)carve(x,y+d);x+=Math.sign(b.cx-x)}};
 for(let k=1;k<rooms.length;k++)link(rooms[k-1],rooms[k]);
 for(const o of rooms)for(let t=0;t<o.w*2;t++){const i=o.x-1+(r()*(o.w+2)|0),j=o.y-1+(r()*(o.h+2)|0);carve(i,j)}
 const gates=[];for(let k=0;k<2;k++){const a=arenas[k],j=a.y-3;const tiles=[];for(let i=1;i<W-1;i++)if(g[j*W+i]===0){g[j*W+i]=4;tiles.push(i)}gates.push({j,tiles,open:0})}
 return {type:'raid',W,H:Hh,g,rooms,start:st,boss:arenas[2],packs,arenas,gates,portals:[{cx:st.cx,cy:st.cy+3,kind:'town'}],seed,depth:rid,rid,theme:RAIDS[rid].th}}
function enterRaid(rid,seed,spawn){sfx('portal');ZONE={type:'raid',seed,depth:rid,tier:H.tier,mlvl:raidMlvl(rid),bossDead:0};ZONE.key=zkey();const map=genRaid(rid,seed);buildZone(map);placeAtStart();if(spawn)spawnRaid(map);compute();updZoneLabel();save()}
function spawnRaid(map){const r=rng(map.seed*5+map.rid);const R=RAIDS[map.rid];
 map.packs.forEach((o,k)=>{const n=6+(r()*3|0);const el=r()<.35;for(let q=0;q<n;q++){const x=tc(o.x+1+r()*(o.w-2)),z=tc(o.y+1+r()*(o.h-2));if(!walk(x,z))continue;spawnMon(R.mobs[r()*R.mobs.length|0],x,z,el&&q===0)}});
 map.arenas.forEach((a,k)=>{const b=spawnMon(RB[map.rid][k],tc(a.cx),tc(a.cy),false);b.r=0;for(let q=0;q<2;q++)spawnMon(R.mobs[q],tc(a.cx)+(q?3:-3),tc(a.cy)+2,false)})}
function openGate(k,quiet){if(!MAP||MAP.type!=='raid')return;const G=MAP.gates[k];if(!G||G.open)return;G.open=1;for(const i of G.tiles)MAP.g[G.j*MAP.W+i]=0;if(G.mesh)G.mesh.userData.fade=1;
 if(!quiet){msg('Die Barriere bricht. Der Weg ist frei.','#9effd0');const x=tc(G.tiles[0]+(G.tiles.length-1)/2),z=tc(G.j);shock(x,z,5,RAIDS[MAP.rid].col,.6);impact(x,1.5,z,'holy',1.4)}}
function raidKill(type,x,z){const D=MON[type];if(!D||!D.rb||!MAP||MAP.type!=='raid')return;const k=D.rb[1];MAP.gOpen=Math.max(MAP.gOpen||0,k+1);
 if(k<2)later(1.2,()=>openGate(k));else if(!MAP.won){MAP.won=1;ZONE.bossDead=1;const a=MAP.arenas[2];later(1.5,()=>{makeChest(tc(a.cx),tc(a.cy)-1,'win',0);addPortal({cx:a.cx,cy:a.cy+3,kind:'town'});beam(tc(a.cx),tc(a.cy)-1,0x50ff90,14,1.4,1.2)});
  msg(RAIDS[MAP.rid].n+' bezwungen! Die Truhe des Triumphs erscheint.','#50ff90');$('boss').classList.add('hidden')}}
function raidReward(type,x,z,L){const D=MON[type],k=D.rb[1];const n=2+(k===2?1:0);for(let q=0;q<n;q++)dropItem(x+(R1()-.5)*2.5,z+(R1()-.5)*2.5,{it:makeItem(SLOTSPOOL[R1()*8|0],L+1,q===0?3:Math.max(2,rollRarity(3)))});
 gemLoot(x-1,z,randGem(L+6));if(k<2&&R1()<.4)dropItem(x+(R1()-.5)*2,z+(R1()-.5)*2,{it:rollSetPiece(L+1)});dropItem(x,z+1,{gold:Math.round(30*RATE.gold*Math.pow(1.1,L)*(k+1))});dropItem(x+1,z,{pot:1})}
function bossAI(m,best,dt,D){const ab=D.ab||['slam','summon'];const en=m.hp<m.mh*.3?.7:1;m.abT=m.abT||{slam:4,rain:5,nova:4,charge:2.5};
 if(!m.met){m.met=1;sfx('boss');msg(D.n+' stellt sich euch!','#ff6a4a');if(D.rb)zoneCard(D.n,'Boss '+(D.rb[1]+1)+' von 3')}
 for(const a of ab){if(a==='summon')continue;m.abT[a]=(m.abT[a]??3)-dt;if(m.abT[a]>0)continue;
  if(a==='slam'){m.abT.slam=6.5*en;tele(best.x,best.z,4.5,1.3,m.dm*1.8,D.el)}
  else if(a==='rain'){m.abT.rain=8*en;for(let k=0;k<4;k++){const x=best.x+(R1()-.5)*8,z=best.z+(R1()-.5)*8;if(walk(x,z))tele(x,z,2.4,1.1+k*.18,m.dm*1.3,D.el)}}
  else if(a==='nova'){m.abT.nova=7.5*en;const n=12,c=D.col||0xff5a1a;shock(m.x,m.z,3,c,.4);for(let k=0;k<n;k++){const an=k/n*6.283+m.t;const dx=Math.cos(an),dz=Math.sin(an);spawnProj(m.x+dx,m.z+dz,dx,dz,{spd:8,rng:16,dm:m.dm*.7,col:c},'m',c);projs[projs.length-1].dm=m.dm*.7}}
  else if(a==='charge'){const d=Math.hypot(best.x-m.x,best.z-m.z);if(d>4&&d<22){m.abT.charge=9*en;const dx=(best.x-m.x)/d,dz=(best.z-m.z)/d;m.chg={dx,dz,w:.75,t:.6,hit:0};decal(m.x+dx*5,m.z+dz*5,1.2,'ring',0xff3000,.75,{add:1,op:.8})}else m.abT.charge=1}}
 if(ab.includes('summon'))for(const th of [.66,.33]){if(!m['sm'+th]&&m.hp<m.mh*th){m['sm'+th]=1;msg(D.n+' ruft Verstärkung.','#ff6a4a');const ad=D.adds||[0,1];for(let k=0;k<4;k++){const a=k/4*6.283;const sm=spawnMon(ad[k%ad.length],m.x+Math.cos(a)*4,m.z+Math.sin(a)*4,false);sm.aggro=1;if(!walk(sm.x,sm.z)){sm.x=m.x;sm.z=m.z}}}}}
function bossCharge(m,dt,tg){const c=m.chg;m.r=Math.atan2(c.dx,c.dz);if(c.w>0){c.w-=dt;if(R1()<.5)emit({x:m.x,y:.2,z:m.z,col:0x8a7a6a,n:1,add:false,tex:'smoke',spd:1,size:.8,life:.5,alpha:.5});return true}
 c.t-=dt;moveEnt(m,c.dx*20*dt,c.dz*20*dt,.35*m.size);emit({x:m.x,y:.3,z:m.z,col:0x9a8a7a,n:2,add:false,tex:'smoke',spd:1.5,size:1,life:.6,grow:1,alpha:.5});
 if(!c.hit)for(const t of tg)if(Math.hypot(t.x-m.x,t.z-m.z)<1.4+m.size*.3){c.hit=1;if(t.me)hurtPlayer(m.dm*1.6);else if(t.peer)netDmg(t.peer,m.dm*1.6);impact(t.x,1,t.z,'phys',1.4);shake(.3)}
 if(c.t<=0){m.chg=null;shock(m.x,m.z,3,0xffa060,.4);shake(.2)}return true}
function openRaidPick(){const h=RAIDS.map((R,i)=>{const lv=raidMlvl(i);return `<button data-raid="${i}" class="rpk" style="--c:#${new THREE.Color(R.col).getHexString()}"><b>${esc(R.n)}</b><small>${esc(R.sub)}</small><small>Monsterstufe ${lv} · Bosse: ${R.b.map(b=>esc(b.n)).join(', ')}</small><small class="setc">Setteile: ${esc(SETS[H.cls].n)}</small></button>`}).join('');
 $('ovT').textContent='Dungeons';$('ovP').innerHTML='<p class="muted">Drei Bosse nacheinander. Jeder Sieg öffnet die nächste Barriere. Bosse lassen Teile deines Klassensets fallen. Am Ende wartet die Truhe des Triumphs.</p>'+h;$('ovB').textContent='Abbrechen';$('overlay').classList.remove('hidden');$('ovB').onclick=()=>$('overlay').classList.add('hidden');
 $('ovP').querySelectorAll('[data-raid]').forEach(b=>b.onclick=()=>{$('overlay').classList.add('hidden');enterRaid(+b.dataset.raid,R1()*1e9|0,true)})}

/* ---- outdoor ground + vegetation ---- */
const GTX={};
function groundTex(kind){if(GTX[kind])return GTX[kind];const S=512,c=cv(S),x=c.getContext('2d'),r=rng(kind.length*91+7);
 const base={forest:'#5a6a34',desert:'#c8a468',swamp:'#3e3e26',snow:'#e4ecf6'}[kind];x.fillStyle=base;x.fillRect(0,0,S,S);
 const blot=(n,cols,a,rmin,rmax)=>{for(let k=0;k<n;k++){const px=r()*S,py=r()*S,rr=rmin+r()*(rmax-rmin);const g=x.createRadialGradient(px,py,0,px,py,rr);const cc=cols[r()*cols.length|0];g.addColorStop(0,cc.replace('A',a));g.addColorStop(1,cc.replace('A',0));x.fillStyle=g;for(const ox of [-S,0,S])for(const oy of [-S,0,S])x.fillRect(px-rr+ox,py-rr+oy,rr*2,rr*2)}};
 if(kind==='forest'){blot(60,['rgba(40,60,20,A)','rgba(90,80,40,A)','rgba(70,90,40,A)'],.6,20,70);x.lineWidth=1.2;for(let k=0;k<5000;k++){const px=r()*S,py=r()*S,l=3+r()*6;x.strokeStyle=`rgba(${80+r()*60|0},${100+r()*70|0},${40+r()*30|0},.7)`;x.beginPath();x.moveTo(px,py);x.lineTo(px+(r()-.5)*3,py-l);x.stroke()}blot(25,['rgba(70,50,30,A)'],.5,8,24)}
 else if(kind==='desert'){blot(40,['rgba(230,190,130,A)','rgba(170,130,80,A)'],.5,30,90);x.strokeStyle='rgba(150,110,60,.25)';x.lineWidth=2;for(let k=0;k<40;k++){const y0=r()*S;x.beginPath();for(let px=0;px<=S;px+=8){const y=y0+Math.sin(px*.03+k)*6;px?x.lineTo(px,y):x.moveTo(px,y)}x.stroke()}for(let k=0;k<3000;k++){x.fillStyle=`rgba(${120+r()*100|0},${90+r()*80|0},${50+r()*50|0},.5)`;x.fillRect(r()*S,r()*S,1.5,1.5)}}
 else if(kind==='swamp'){blot(70,['rgba(20,24,12,A)','rgba(70,72,40,A)','rgba(40,60,30,A)'],.7,15,60);blot(30,['rgba(10,14,10,A)'],.8,10,40);for(let k=0;k<2500;k++){x.fillStyle=`rgba(${50+r()*50|0},${60+r()*50|0},${30+r()*20|0},.6)`;x.fillRect(r()*S,r()*S,2,2)}}
 else{blot(50,['rgba(200,215,240,A)','rgba(255,255,255,A)','rgba(170,190,220,A)'],.6,25,80);for(let k=0;k<2000;k++){x.fillStyle=`rgba(255,255,255,${r()*.8})`;x.fillRect(r()*S,r()*S,1.5,1.5)}}
 const map=toTex(c,true,1),bump=toTex(c,false,1);return GTX[kind]={map,bump}}
const GRASST=ctex(64,64,g=>{for(let k=0;k<22;k++){const x=4+Math.random()*56,h=24+Math.random()*38,b=(Math.random()-.5)*14;const gr=g.createLinearGradient(0,64,0,64-h);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,.85)');g.fillStyle=gr;g.beginPath();g.moveTo(x-1.8,64);g.quadraticCurveTo(x+b*.4,64-h*.5,x+b,64-h);g.quadraticCurveTo(x+b*.4+1,64-h*.5,x+1.8,64);g.fill()}});
const GRASSG=(()=>{const a=new THREE.PlaneGeometry(1,1).translate(0,.5,0),b=a.clone().rotateY(Math.PI/2);const g=new THREE.BufferGeometry();const pa=[...a.attributes.position.array,...b.attributes.position.array],ua=[...a.attributes.uv.array,...b.attributes.uv.array],na=[...a.attributes.normal.array,...b.attributes.normal.array].map((v,i)=>i%3===1?1:0);
 g.setAttribute('position',new THREE.Float32BufferAttribute(pa,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(ua,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(na,3));g.setIndex([0,2,1,2,3,1,4,6,5,6,7,5]);return g})();
function instC(geo,mat,list,cols,shadow=true){const im=inst(geo,mat,list,shadow);if(im&&cols){const c=new THREE.Color();cols.forEach((h,k)=>{c.setHex(h);im.setColorAt(k,c)});im.instanceColor.needsUpdate=true}return im}
const VM={};const vmat=(k,c,o={})=>VM[k]||(VM[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9,flatShading:true},o)));
function vegWalls(map,isF,rr){const W=map.W,Hh=map.H,K=map.theme.out;const dist=new Uint8Array(W*Hh).fill(9);
 for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){if(map.g[j*W+i]!==1)continue;let d=9;for(let dj=-3;dj<=3;dj++)for(let di=-3;di<=3;di++)if(isF(i+di,j+dj)||(map.g[(j+dj)*W+i+di]===4))d=Math.min(d,Math.max(Math.abs(di),Math.abs(dj)));dist[j*W+i]=d}
 const V={trunk:[],fol:[],folC:[],cone:[],coneC:[],snow:[],rock:[],rockC:[],bush:[],bushC:[],reed:[],cact:[],leaf:[],branch:[],mound:[]};
 const tree=(x,z,s)=>{const h=2.2*s;if(K==='forest'){V.trunk.push([x,h/2,z,(rr()-.5)*.1,rr()*6,(rr()-.5)*.1,.32*s,h,.32*s]);for(let q=0;q<4;q++){V.fol.push([x+(rr()-.5)*1.2*s,h+.4*s+rr()*.9*s,z+(rr()-.5)*1.2*s,rr(),rr(),rr(),(.9+rr()*.5)*s,(.75+rr()*.4)*s,(.9+rr()*.5)*s]);V.folC.push([0x1e3a12,0x284a18,0x2e521a,0x3a4a14][rr()*4|0])}}
  else if(K==='snow'){V.trunk.push([x,.6*s,z,0,0,0,.2*s,1.2*s,.2*s]);for(let q=0;q<4;q++){const y=.9*s+q*.75*s,w=(1.5-q*.32)*s;V.cone.push([x,y+.55*s,z,0,rr()*6,0,w,1.3*s,w]);V.coneC.push([0x1e3a2a,0x24442e,0x1a3426][rr()*3|0]);V.snow.push([x,y+.75*s,z,0,rr()*6,0,w*.82,.9*s,w*.82])}}
  else if(K==='swamp'){const tl=(rr()-.5)*.4;V.trunk.push([x,1.4*s,z,tl,rr()*6,(rr()-.5)*.3,.28*s,2.8*s,.28*s]);for(let q=0;q<4;q++)V.branch.push([x+(rr()-.5)*.3,(1.6+q*.5)*s,z+(rr()-.5)*.3,(rr()-.5)*.6,rr()*6,.9+rr()*.6,.07*s,(1+rr()*.8)*s,.07*s])}
  else{if(rr()<.45){const tl=(rr()-.5)*.5;V.trunk.push([x,1.5*s,z,tl,0,(rr()-.5)*.4,.22*s,3*s,.22*s]);for(let q=0;q<7;q++)V.leaf.push([x+Math.sin(tl)*.5,3*s,z,0,q/7*6.28+rr()*.3,-.35-rr()*.3,s,s,s])}else{const h=(1.4+rr()*2)*s;V.rock.push([x,h/2,z,rr()*.3,rr()*6,rr()*.3,(.8+rr()*.6)*s,h,(.8+rr()*.6)*s]);V.rockC.push([0x9a7446,0x8a6440,0xa87a4a][rr()*3|0])}}};
 const low=(x,z)=>{if(K==='forest'){V.bush.push([x,.25,z,0,rr()*6,0,.7+rr()*.5,.5+rr()*.3,.7+rr()*.5]);V.bushC.push([0x223e14,0x2a4a18,0x334a16][rr()*3|0])}
  else if(K==='snow'){V.mound.push([x,0,z,0,rr()*6,0,.9+rr()*.7,.35+rr()*.25,.9+rr()*.7])}
  else if(K==='swamp'){for(let q=0;q<7;q++)V.reed.push([x+(rr()-.5)*.8,.6,z+(rr()-.5)*.8,(rr()-.5)*.2,0,(rr()-.5)*.2,.03,1.2+rr()*.6,.03])}
  else{if(rr()<.5){V.cact.push([x,.6,z,0,0,0,.22,1.2+rr()*.6,.22]);V.cact.push([x+.22,.8,z,0,0,-.9,.14,.45,.14])}else{V.rock.push([x,.25,z,rr(),rr()*6,rr(),.5+rr()*.5,.4+rr()*.3,.5+rr()*.5]);V.rockC.push(0x9a7446)}}};
 for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){const d=dist[j*W+i];if(d>3)continue;const x=tc(i)+(rr()-.5)*1.2,z=tc(j)+(rr()-.5)*1.2;const front=isF(i,j-1)||isF(i,j-2)||isF(i,j-3)||isF(i-1,j-2)||isF(i+1,j-2);
  if(front){low(x,z);if(rr()<.3){V.rock.push([x+.4,.2,z,rr(),rr()*6,rr(),.4,.3,.4]);V.rockC.push(K==='snow'?0x8a96a6:K==='desert'?0xb08050:0x5a564e)}continue}
  if(rr()<[0,.85,.75,.6][d])tree(x,z,.85+rr()*.5);else low(x,z)}
 const bark=wmat('wood',{c:K==='swamp'?0x3a3428:K==='desert'?0x8a6a44:0x5a3a24,bs:.03});
 inst(cylG(.5,.7,1,7),bark,V.trunk);instC(geo('foliage',()=>new THREE.DodecahedronGeometry(1,1)),vmat('fol',0xffffff),V.fol,V.folC);instC(coneG(.5,1,9),vmat('pine',0xffffff),V.cone,V.coneC);inst(coneG(.5,1,9),vmat('snowc',0xc8d4e4,{roughness:.8}),V.snow);
 instC(geo('dode',()=>new THREE.DodecahedronGeometry(1,0)),vmat('rock',0xffffff),V.rock,V.rockC);instC(geo('bush',()=>new THREE.DodecahedronGeometry(1,1)),vmat('bush',0xffffff),V.bush,V.bushC);
 inst(geo('reed',()=>new THREE.CylinderGeometry(.5,.5,1,4)),vmat('reed',0x7a7a3a),V.reed,false);inst(cylG(.5,.5,1,8),vmat('cact',0x4a7a3a,{flatShading:false}),V.cact);
 inst(geo('leafG',()=>new THREE.BoxGeometry(1.7,.03,.36).translate(.85,0,0)),vmat('palm',0x4a7a2a,{side:THREE.DoubleSide}),V.leaf);inst(geo('brG',()=>new THREE.CylinderGeometry(.5,.8,1,5).translate(0,.5,0)),bark,V.branch);
 inst(GEO.sph,vmat('mound',0xb8c4d4,{roughness:.85,flatShading:false}),V.mound,false)}
function raidProps(map,TH){const r=rng(map.seed+91),W=map.W,K=TH.out;const fl=[];for(let j=0;j<map.H;j++)for(let i=0;i<W;i++)if(map.g[j*W+i]===0)fl.push([i,j]);
 const grass=[],gc=[],rocks=[],rc=[],fl2=[],flc=[],mush=[],mushC=[],pools=[],pads=[],dunes=[],ice=[],logs=[];
 const gcol={forest:[0x4a7a24,0x5a8a2c,0x3e6a20],desert:[0x9a8448,0x8a7440],swamp:[0x5a6a2a,0x4a5a24],snow:[0xc8d4e0]}[K];
 for(const [i,j] of fl){const x=tc(i),z=tc(j);const n=K==='snow'?(r()<.15?1:0):K==='desert'?(r()<.35?1:0):3;
  for(let q=0;q<n;q++){const s=.7+r()*.6;grass.push([x+(r()-.5)*1.9,0,z+(r()-.5)*1.9,0,r()*3,0,s*1.3,s,s*1.3]);gc.push(gcol[r()*gcol.length|0])}
  const ro=r();if(ro<.025){rocks.push([x+(r()-.5),.12,z+(r()-.5),r(),r()*6,r(),.25+r()*.3,.15+r()*.2,.25+r()*.3]);rc.push(K==='snow'?0x6a7686:K==='desert'?0x8a6a44:0x5a564e)}
  else if(ro<.06&&K==='forest'){fl2.push([x+(r()-.5)*1.5,.18,z+(r()-.5)*1.5,0,0,0,.07,.07,.07]);flc.push([0xff5a6a,0xffe060,0xa080ff,0xffffff][r()*4|0])}
  else if(ro<.075&&(K==='forest'||K==='swamp')){mush.push([x+(r()-.5)*1.4,.12,z+(r()-.5)*1.4,0,0,0,.2,.12,.2]);mushC.push(K==='swamp'?0x30d0b0:0xc83a20)}
  else if(ro<.08&&K==='forest')logs.push([x,.22,z,0,r()*6,Math.PI/2,.35,2.2+r(),.35])
  else if(ro<.1&&K==='swamp'){const s=1+r()*1.6;pools.push([x,.02,z,-Math.PI/2,0,r()*6,s,s*(.7+r()*.3),1]);for(let q=0;q<3;q++)pads.push([x+(r()-.5)*s,.035,z+(r()-.5)*s,0,r()*6,0,.22,.01,.22])}
  else if(ro<.085&&K==='snow')ice.push([x,.4,z,(r()-.5)*.6,r()*6,(r()-.5)*.6,.25,.6+r()*.8,.25])}
 const gm=new THREE.MeshBasicMaterial({map:GRASST,alphaTest:.45,side:THREE.DoubleSide,color:K==='snow'?0x9aa4b0:0x8a8a8a});instC(GRASSG,gm,grass,gc,false);
 instC(geo('dode',()=>new THREE.DodecahedronGeometry(1,0)),vmat('rock2',0xffffff),rocks,rc);instC(GEO.sph,vmat('flower',0xffffff,{emissive:0x111111}),fl2,flc,false);
 instC(geo('mushC',()=>new THREE.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI/2)),vmat('mush',0xffffff,{emissive:K==='swamp'?0x0a6a50:0x200400,flatShading:false}),mush,mushC);inst(cylG(.5,.7,1,7),wmat('wood',{c:0x5a3a24,bs:.03}),logs);
 inst(GEO.sph,vmat('dune',0xa88a58,{flatShading:false}),dunes,false);inst(new THREE.OctahedronGeometry(.5,0),ICEM,ice);
 if(pools.length){inst(DECAL_GEO,new THREE.MeshStandardMaterial({color:0x0a1610,roughness:.05,metalness:.7,envMapIntensity:1.4}),pools,false);inst(cylG(.5,.5,1,10),vmat('pad',0x3a7a2a),pads,false)}
 // arenas: standing stones, braziers, rune circle
 const stone=M(K==='snow'?0x8a96a8:K==='desert'?0xb08a5a:0x6a6a5e,'bone',{ro:.9});
 map.arenas.forEach((a,k)=>{const cx=tc(a.cx),cz=tc(a.cy);const R=Math.min(a.w,a.h)*T*.42;const col=RAIDS[map.rid].col;
  for(let q=0;q<8;q++){const an=q/8*6.283+.2,x=cx+Math.cos(an)*R,z=cz+Math.sin(an)*R;if(!walk(x,z))continue;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=-an;zoneGroup.add(g);
   if(K==='desert'&&q%2){mk(g,GEO.box,stone,0,1.6,0,.7,3.2,.7);mk(g,coneG(.5,1,4),M(0xd8a848,'gold'),0,3.45,0,.75,.6,.75,0,Math.PI/4,0)}else{mk(g,GEO.box,stone,0,1.3,0,.9,2.6,.5,0,0,(r()-.5)*.05);mk(g,GEO.box,stone,0,2.7,0,1.1,.25,.6)}
   if(q%2===0){mk(g,cylG(.5,.35,1,8),M(0x2a2420,'metal'),0,.55,.9,.5,.4,.5);flame(zoneGroup,x+Math.cos(an)*.0-Math.sin(an)*.0,1.05,z,1.2)}g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})}
  const d=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT.rune,color:col,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));d.rotation.x=-Math.PI/2;d.position.set(cx,.03,cz);d.scale.setScalar(R*.8);zoneGroup.add(d);map.arenaRune=map.arenaRune||[];map.arenaRune.push(d)});
 // pack rooms: a campfire or ruin
 map.packs.forEach(o=>{const x=tc(o.cx),z=tc(o.cy)+1;if(!walk(x,z))return;for(let k=0;k<7;k++){const a=k/7*6.28;mk(zoneGroup,geo('dode',()=>new THREE.DodecahedronGeometry(1,0)),M(0x4a4440,'bone',{ro:.95}),x+Math.cos(a)*.8,.1,z+Math.sin(a)*.8,.2,.15,.2,a,a,0)}
  for(let k=0;k<3;k++){const l=mk(zoneGroup,cylG(.5,.5,1,7),M(0x3a2414,'wood'),x,.15,z,.15,1.2,.15);l.rotation.order='YXZ';l.rotation.set(Math.PI/2-.2,k*2.1,0)}flame(zoneGroup,x,.55,z,1.3)});
 // gates
 map.gates.forEach((G,k)=>{const i0=G.tiles[0],i1=G.tiles[G.tiles.length-1];const x=tc((i0+i1)/2),z=tc(G.j),w=(i1-i0+1)*T;const col=RAIDS[map.rid].col;const g=new THREE.Group();g.position.set(x,0,z);zoneGroup.add(g);
  const bm=new THREE.MeshBasicMaterial({map:WT.portal||FXT.rune,color:col,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false,side:THREE.DoubleSide});mk(g,GEO.box,bm,0,1.6,0,w,3.2,.05);
  for(const s of [-1,1]){mk(g,GEO.box,stone,s*(w/2+.4),1.8,0,.8,3.6,.8);mk(g,coneG(.5,1,4),stone,s*(w/2+.4),3.9,0,.9,.6,.9,0,Math.PI/4,0);addGlow(g,col,1.4,s*(w/2+.4),3.9,0)}
  const pl=new THREE.PointLight(col,1.2,8,2);pl.position.set(0,1.6,1);g.add(pl);g.userData.bm=bm;G.mesh=g})}
function updRaid(dt,t){if(!MAP||MAP.type!=='raid')return;for(const G of MAP.gates){const g=G.mesh;if(!g)continue;if(g.userData.fade){g.userData.f=(g.userData.f||0)+dt;g.userData.bm.opacity=Math.max(0,.55-g.userData.f*.6);g.scale.y=Math.max(.01,1-g.userData.f*.7);if(g.userData.f>1.6&&g.parent){g.parent.remove(g)}}else g.userData.bm.opacity=.4+Math.sin(t*3)*.15}
 if(MAP.arenaRune)for(const d of MAP.arenaRune)d.rotation.z=t*.05;
 const K=MAP.theme.out;MAP.amb=(MAP.amb||0)+dt;if(MAP.amb<.06)return;MAP.amb=0;const x=P.x+(R1()-.5)*26,z=P.z+(R1()-.5)*20;
 if(K==='forest'||K==='swamp')emit({x,y:.6+R1()*2,z,col:K==='swamp'?0x80ffd0:0xd8ff70,n:1,spd:.4,size:.16,life:3,tex:'ember',grav:-.05,drag:.99});
 else if(K==='snow')for(let q=0;q<3;q++)emit({x:P.x+(R1()-.5)*26,y:7,z:P.z+(R1()-.5)*20-4,col:0xffffff,n:1,dir:[.3,-1,.1],jit:.2,spd:1.5,size:.12,life:5,tex:'ember',add:false,alpha:.9});
 else emit({x,y:.3+R1(),z,col:0xd8b880,n:1,dir:[1,0,.2],jit:.2,spd:4,size:.5,life:1.2,add:false,tex:'smoke',alpha:.25,grow:.5})}

/* ================= v8: PARAGON VIEW (canvas) ================= */
const PGV={cv:null,ctx:null,cx:0,cy:0,z:1,fit:0,hov:null,drag:null,lay:[],w:0,h:0,dpr:1};
const PRot=(x,y,k)=>k===0?[x,y]:k===1?[14-y,x]:k===2?[14-x,14-y]:[y,14-x];
function parLayout(){const BL=boardsOf();const L=[];BL.forEach((b,k)=>{if(k===0){L.push({b,k,ox:0,oy:0,rk:0});return}const e=H.pb[k-1];const P0=L[e.at[0]];if(!P0){L.push({b,k,ox:0,oy:-17*k,rk:0});return}
  const gn=P0.b.B.nodes[e.at[1]];const [gx,gy]=PRot(gn.x,gn.y,P0.rk);const d=gy===0?[0,-1]:gx===0?[-1,0]:gx===14?[1,0]:[0,1];const rk=d[1]===-1?0:d[0]===-1?3:d[0]===1?1:2;
  const [sx,sy]=PRot(7,14,rk);L.push({b,k,rk,ox:P0.ox+gx+d[0]-sx,oy:P0.oy+gy+d[1]-sy})});return PGV.lay=L}
const PSN={prim:'{P}',vit:'Vitalität',armor:'Rüstung',life:'Leben',dmg:'% Schaden',crit:'% Krit-Chance',critd:'% Krit-Schaden',aspd:'% Angriffstempo',single:'% Einzelzielschaden',aoe:'% Flächenschaden',elite:'% gegen Elite',cdr:'% Abklingzeit-Reduktion',resgen:'% Ressourcen',radius:'% Radius',ls:'% Lebensraub',move:'% Lauftempo',minion:'% Dienerschaden'};
const PCOL={n:['#5a524a','#efe2c4'],m:['#2a3f8a','#7aa8ff'],r:['#7a6420','#ffd75a'],l:['#8a3a08','#ff9a2a'],g:['#6a1418','#ff4a4a'],gt:['#4a2470','#c890ff'],s:['#9a9a9a','#ffffff']};
function renderPar(){if(!H)return;H.pb=H.pb||[];const el=$('parBody');if(!el)return;
 if(!el.querySelector('#pgc')){el.innerHTML='<div class="pgw"><div class="pgcw"><canvas id="pgc"></canvas><div class="pgtools"><button id="pgFit">Zentrieren</button><button id="pgIn" aria-label="Vergrößern">+</button><button id="pgOut" aria-label="Verkleinern">−</button></div></div><div class="pgs" id="pgs"></div></div>';pgInit()}
 $('ppTxt').textContent=(H.pl?parAvail():0)+' Punkte';PGV.fit=1;pgSide()}
function pgInit(){const cv=$('pgc');PGV.cv=cv;PGV.ctx=cv.getContext('2d');
 cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;const wx=(mx-PGV.w/2)/PGV.z+PGV.cx,wy=(my-PGV.h/2)/PGV.z+PGV.cy;PGV.z=clamp(PGV.z*(e.deltaY<0?1.12:1/1.12),.25,3);PGV.cx=wx-(mx-PGV.w/2)/PGV.z;PGV.cy=wy-(my-PGV.h/2)/PGV.z},{passive:false});
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),sx=e.clientX-r.left,sy=e.clientY-r.top;const h=e.button===0?pgHit(sx,sy):null;cv.setPointerCapture(e.pointerId);if(h&&(h.L.b.par.includes(h.n.i)||pgAvail(h.L,h.n))){PGV.paint={x:sx,y:sy,n:0,first:h};return}PGV.drag={x:e.clientX,y:e.clientY,cx:PGV.cx,cy:PGV.cy,m:0}});
 cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();PGV.mx=e.clientX-r.left;PGV.my=e.clientY-r.top;if(PGV.paint){pgPaint(PGV.mx,PGV.my);return}const d=PGV.drag;if(d){const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>4)d.m=1;if(d.m){PGV.cx=d.cx-dx/PGV.z;PGV.cy=d.cy-dy/PGV.z}}});
 cv.addEventListener('pointerup',e=>{if(PGV.paint){const P0=PGV.paint;PGV.paint=null;if(!P0.n&&P0.first)pgClick(P0.first);else if(P0.n){msg(P0.n+(P0.n>1?' Paragonknoten':' Paragonknoten')+' vergeben','#c6b0ff');sfx('click')}return}const d=PGV.drag;PGV.drag=null;if(d&&!d.m&&PGV.hov)pgClick(PGV.hov)});cv.addEventListener('pointerleave',()=>{PGV.mx=-1;PGV.hov=null;pgSide()});
 $('pgFit').onclick=()=>PGV.fit=1;$('pgIn').onclick=()=>PGV.z=Math.min(3,PGV.z*1.25);$('pgOut').onclick=()=>PGV.z=Math.max(.25,PGV.z/1.25)}
function pgHit(sx,sy){const S=34,wx=(sx-PGV.w/2)/PGV.z+PGV.cx,wy=(sy-PGV.h/2)/PGV.z+PGV.cy;let best=null,bd=1e9;
 for(const l of parLayout())for(const n of l.b.B.nodes){if(n.dead)continue;const [a,b]=PRot(n.x,n.y,l.rk);const x=(l.ox+a+.5)*S,y=(l.oy+b+.5)*S;const r=(n.t==='l'?15:n.t==='g'||n.t==='gt'?12:n.t==='r'?10.5:n.t==='m'?9:n.t==='s'?11:7.5)+4;const d=Math.hypot(wx-x,wy-y);if(d<r&&d<bd){bd=d;best={L:l,n}}}return best}
function pgPaint(sx,sy){const P0=PGV.paint;const dx=sx-P0.x,dy=sy-P0.y,len=Math.hypot(dx,dy),steps=Math.max(1,Math.ceil(len/5));
 for(let i=1;i<=steps;i++){const h=pgHit(P0.x+dx*i/steps,P0.y+dy*i/steps);if(!h||h.L.b.par.includes(h.n.i)||h.n.t==='gt'||!pgAvail(h.L,h.n))continue;if(h.n.t!=='s'&&parAvail()<1)break;const before=h.L.b.par.length;pgClick(h);if(h.L.b.par.length>before){P0.n++;P0.first=null}}
 P0.x=sx;P0.y=sy}
function pgAvail(L,n){const par=L.b.par;if(par.includes(n.i)||n.dead)return false;if(n.t==='s')return L.k===0;return [[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{const m=L.b.B.grid[(n.x+dx)+','+(n.y+dy)];return m&&par.includes(m.i)})}
const pgLink=(k,i)=>H.pb.findIndex(e=>e.at&&e.at[0]===k&&e.at[1]===i);
function pgClick(h){const {L,n}=h;const par=L.b.par,B=L.b.B;
 if(n.t==='gt'&&par.includes(n.i)){const li=pgLink(L.k,n.i);if(li<0){PGV.pend={k:L.k,i:n.i};pgSide()}return}
 if(!H.pl||!pgAvail(L,n))return;if(n.t!=='s'&&parAvail()<1){msg('Keine Paragonpunkte frei.','#aaa');return}
 if(L.k===0&&n.t!=='s'&&!par.includes(B.start))par.push(B.start);par.push(n.i);compute();$('ppTxt').textContent=parAvail()+' Punkte';if(n.t==='gt')PGV.pend={k:L.k,i:n.i};pgSide();save()}
function pgTotals(){const s={};parStats(s);return s}
function pgSide(){const el=$('pgs');if(!el)return;const BL=boardsOf();let h='';
 h+=`<div class="pgpts"><b>${H.pl?parAvail():0}</b><span>freie Punkte</span><small>Paragon ${H.pl}${H.lvl<MAXL?' · ab Stufe 40':''}</small></div>`;
 const hv=PGV.hov;if(hv){const n=hv.n;h+=`<div class="pginfo t-${n.t}"><b>${({s:'Startknoten',n:'Normaler Knoten',m:'Magischer Knoten',r:'Seltener Knoten',g:'Glyphensockel',l:'Legendärer Knoten',gt:'Tor'})[n.t]}</b><p>${esc(n.d)}</p><small>${esc(hv.L.b.n)}${hv.L.b.par.includes(n.i)?' · aktiv':pgAvail(hv.L,n)?' · Klick zum Aktivieren':''}</small></div>`}
 else h+='<div class="pginfo"><small>Fahre über einen Knoten. Ziehen verschiebt, Mausrad zoomt.</small></div>';
 const used=new Set(H.pb.map(e=>e.id));const free=PBD.filter(d=>!used.has(d.id));let pend=PGV.pend&&pgLink(PGV.pend.k,PGV.pend.i)<0?PGV.pend:null;
 if(!pend)for(const L of parLayout()){const g=L.b.B.nodes.find(n=>n.t==='gt'&&L.b.par.includes(n.i)&&pgLink(L.k,n.i)<0);if(g){pend={k:L.k,i:g.i};break}}
 if(pend&&free.length)h+=`<h3 class="sub">Tor offen: neues Brett</h3><div class="pbch">${free.map(d=>`<button data-nb="${d.id}" data-k="${pend.k}" data-gt="${pend.i}"><b style="color:${d.c}">${esc(d.n)}</b><small>${esc(d.d)}. ${esc(d.leg.n)}: ${esc(d.leg.d)}</small></button>`).join('')}</div>`;
 h+=`<h3 class="sub">Bretter</h3><div class="pgbl">${BL.map((b,k)=>`<button data-gob="${k}"><span style="background:${k?b.B.def.c:'#e8d8b0'}"></span>${esc(b.n)}<small>${Math.max(0,b.par.length-1)} Knoten</small></button>`).join('')}</div>`;
 const T=pgTotals(),prim=CLS[H.cls].prim;const rows=Object.entries(T).filter(([k,v])=>PSN[k]&&Math.abs(v)>1e-6).map(([k,v])=>{const pc=PSN[k].startsWith('%');return `<tr><td>${esc(PSN[k].replace('{P}',prim).replace(/^% /,''))}</td><td>+${pc?(v*100).toFixed(1).replace('.',',')+' %':fmt(Math.round(v))}</td></tr>`}).join('');
 h+=`<h3 class="sub">Summe aller Bretter</h3>${rows?`<table class="stt pgt">${rows}</table>`:'<p class="muted">Noch keine Knoten aktiv.</p>'}`;
 el.innerHTML=h;
 el.querySelectorAll('[data-nb]').forEach(b=>b.onclick=()=>{H.pb.push({id:b.dataset.nb,at:[+b.dataset.k,+b.dataset.gt],par:[xboard(H.cls,b.dataset.nb).start]});PGV.pend=null;compute();parLayout();const L=PGV.lay[PGV.lay.length-1];PGV.tx=L.ox+7;PGV.ty=L.oy+7;pgSide();save();msg('Neues Paragon-Brett: '+PBDM[b.dataset.nb].n,'#c6b0ff')});
 el.querySelectorAll('[data-gob]').forEach(b=>b.onclick=()=>{const L=parLayout()[+b.dataset.gob];PGV.tx=L.ox+7;PGV.ty=L.oy+7})}
function pgPoly(c,x,y,r,n,rot=0){c.beginPath();for(let k=0;k<n;k++){const a=rot+k/n*Math.PI*2;k?c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.closePath()}
function pgDraw(t){const cv=PGV.cv;if(!cv||!cv.isConnected||$('pPar').classList.contains('hidden'))return;const W=cv.clientWidth,Hh=cv.clientHeight;if(W<10)return;const dpr=Math.min(2,devicePixelRatio||1);
 if(PGV.w!==W||PGV.h!==Hh||PGV.dpr!==dpr){PGV.w=W;PGV.h=Hh;PGV.dpr=dpr;cv.width=W*dpr;cv.height=Hh*dpr}const c=PGV.ctx;const L=parLayout();const S=34;
 if(PGV.fit){PGV.fit=0;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const l of L){x0=Math.min(x0,l.ox);y0=Math.min(y0,l.oy);x1=Math.max(x1,l.ox+15);y1=Math.max(y1,l.oy+15)}PGV.cx=(x0+x1)/2*S;PGV.cy=(y0+y1)/2*S;PGV.z=clamp(Math.min(W/((x1-x0+1)*S),Hh/((y1-y0+1)*S))*.95,.25,1.6);PGV.tx=null}
 if(PGV.tx!=null){PGV.cx+=(PGV.tx*S-PGV.cx)*.15;PGV.cy+=(PGV.ty*S-PGV.cy)*.15;if(Math.abs(PGV.tx*S-PGV.cx)<1&&Math.abs(PGV.ty*S-PGV.cy)<1)PGV.tx=null}
 c.setTransform(dpr,0,0,dpr,0,0);const bg=c.createRadialGradient(W/2,Hh/2,0,W/2,Hh/2,Math.max(W,Hh)*.7);bg.addColorStop(0,'#1c1210');bg.addColorStop(1,'#050303');c.fillStyle=bg;c.fillRect(0,0,W,Hh);
 c.save();c.translate(W/2,Hh/2);c.scale(PGV.z,PGV.z);c.translate(-PGV.cx,-PGV.cy);const z=PGV.z;
 const wp=(l,x,y)=>{const [a,b]=PRot(x,y,l.rk);return [(l.ox+a+.5)*S,(l.oy+b+.5)*S]};
 // board plates
 for(const l of L){const x=l.ox*S,y=l.oy*S,w=15*S,col=l.k?l.b.B.def.c:'#d8b070';c.save();c.shadowColor=col;c.shadowBlur=24;c.fillStyle='#120c0a';rrect(c,x-6,y-6,w+12,w+12,18);c.fill();c.restore();
  const g=c.createRadialGradient(x+w/2,y+w/2,10,x+w/2,y+w/2,w*.75);g.addColorStop(0,'#2a1d16');g.addColorStop(1,'#0e0907');c.fillStyle=g;rrect(c,x,y,w,w,14);c.fill();c.strokeStyle=col;c.globalAlpha=.55;c.lineWidth=2;c.stroke();c.globalAlpha=1;
  c.save();c.translate(x+w/2,y+w/2);c.rotate(t*.03*(l.k%2?-1:1));c.strokeStyle=col;c.globalAlpha=.12;c.lineWidth=2;for(const r of [w*.46,w*.38,w*.22]){c.beginPath();c.arc(0,0,r,0,7);c.stroke()}pgPoly(c,0,0,w*.38,l.k%2?6:5,0);c.stroke();
  for(let k=0;k<24;k++){const a=k/24*6.283;c.beginPath();c.moveTo(Math.cos(a)*w*.38,Math.sin(a)*w*.38);c.lineTo(Math.cos(a)*w*.46,Math.sin(a)*w*.46);c.stroke()}c.restore();c.globalAlpha=1;
  c.font='600 15px Cinzel,serif';c.fillStyle=col;c.textAlign='center';c.fillText(l.b.n.toUpperCase(),x+w/2,y-12)}
 // links
 const avs=new Set();if(H.pl&&parAvail()>0)for(const l of L)for(const n of l.b.B.nodes)if(!n.dead&&pgAvail(l,n))avs.add(l.k+':'+n.i);
 for(const l of L){const B=l.b.B,on=new Set(l.b.par);for(const n of B.nodes){if(n.dead)continue;for(const [dx,dy] of [[1,0],[0,1]]){const m=B.grid[(n.x+dx)+','+(n.y+dy)];if(!m||m.dead)continue;const [x1,y1]=wp(l,n.x,n.y),[x2,y2]=wp(l,m.x,m.y);const lit=on.has(n.i)&&on.has(m.i);
   c.strokeStyle=lit?'#ffd88a':'#3a2c22';c.lineWidth=lit?4:2;if(lit){c.save();c.shadowColor='#ffb040';c.shadowBlur=10}c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();if(lit)c.restore()}}}
 // board connectors
 for(const l of L){if(!l.k)continue;const e=H.pb[l.k-1],P0=L[e.at[0]];if(!P0)continue;const gn=P0.b.B.nodes[e.at[1]],[x1,y1]=wp(P0,gn.x,gn.y),[x2,y2]=wp(l,7,14);c.save();c.strokeStyle='#c890ff';c.shadowColor='#b070ff';c.shadowBlur=16;c.lineWidth=5;c.setLineDash([8,6]);c.lineDashOffset=-t*30;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
 // nodes
 let hov=null;const mx=(PGV.mx-W/2)/z+PGV.cx,my=(PGV.my-Hh/2)/z+PGV.cy;const pulse=.5+Math.sin(t*4)*.5;
 for(const l of L){const on=new Set(l.b.par);for(const n of l.b.B.nodes){if(n.dead)continue;const [x,y]=wp(l,n.x,n.y);const a=on.has(n.i),av=avs.has(l.k+':'+n.i);const cl=PCOL[n.t]||PCOL.n,col=a?cl[1]:cl[0];
  const r=n.t==='l'?15:n.t==='g'||n.t==='gt'?12:n.t==='r'?10.5:n.t==='m'?9:n.t==='s'?11:7.5;if(PGV.mx>=0&&Math.hypot(mx-x,my-y)<r+3)hov={L:l,n};
  c.save();if(a){c.shadowColor=cl[1];c.shadowBlur=n.t==='n'?8:18}
  if(n.t==='n'){c.fillStyle=col;rrect(c,x-r,y-r,r*2,r*2,3);c.fill()}
  else if(n.t==='m'){c.fillStyle=col;pgPoly(c,x,y,r*1.25,4,0);c.fill()}
  else if(n.t==='r'){c.fillStyle=col;pgPoly(c,x,y,r,6,Math.PI/6);c.fill();c.strokeStyle=a?'#fff2c0':'#a88a3a';c.lineWidth=1.5;c.stroke()}
  else if(n.t==='l'){const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,a?'#fff0c0':'#c86a20');g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=a?'#ffe0a0':'#b8742a';c.lineWidth=2.5;c.beginPath();c.arc(x,y,r+4,0,7);c.stroke();for(let k=0;k<8;k++){const an=k/8*6.283+t*.4;c.beginPath();c.moveTo(x+Math.cos(an)*(r+4),y+Math.sin(an)*(r+4));c.lineTo(x+Math.cos(an)*(r+9),y+Math.sin(an)*(r+9));c.stroke()}}
  else if(n.t==='g'){c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.fillStyle=a?'#ff6a6a':'#3a0c0e';pgPoly(c,x,y,r*.55,6,t*(a?.8:0));c.fill()}
  else if(n.t==='gt'){c.strokeStyle=col;c.lineWidth=3;pgPoly(c,x,y,r*1.2,4,0);c.stroke();c.fillStyle=a?'rgba(200,144,255,.6)':'rgba(74,36,112,.6)';pgPoly(c,x,y,r*.7,4,t*.6);c.fill()}
  else{c.fillStyle=col;pgPoly(c,x,y,r,8,0);c.fill()}
  c.restore();
  if(av){c.strokeStyle=`rgba(255,226,150,${.35+pulse*.6})`;c.lineWidth=2;c.beginPath();c.arc(x,y,r+5+pulse*2,0,7);c.stroke()}}}
 if(hov){const [x,y]=wp(hov.L,hov.n.x,hov.n.y);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x,y,19,0,7);c.stroke()}
 c.restore();cv.style.cursor=hov?'pointer':PGV.drag&&PGV.drag.m?'grabbing':'grab';
 const hk=hov?hov.L.k+':'+hov.n.i:'',pk=PGV.hov?PGV.hov.L.k+':'+PGV.hov.n.i:'';if(hk!==pk){PGV.hov=hov;pgSide()}}

/* ================= v8: SOCKETS & GEMS ================= */
const GEMS=[
 {id:'rub',n:'Rubin',c:'#ff2a44',h:0xff2a44,w:{proc:'fire',v:f=>4*f,d:v=>`${fmtp(v)} Chance: Treffer entzünden das Ziel für 80 % Waffenschaden als Feuer.`},a:{k:'life',v:f=>30*f},j:{k:'dmg',v:f=>.015*f}},
 {id:'sap',n:'Saphir',c:'#3a7aff',h:0x3a7aff,w:{proc:'frost',v:f=>4*f,d:v=>`${fmtp(v)} Chance: Treffer verlangsamen und verursachen 60 % Waffenschaden als Eis.`},a:{k:'armor',v:f=>25*f},j:{k:'elite',v:f=>.03*f}},
 {id:'sma',n:'Smaragd',c:'#2ee06a',h:0x2ee06a,w:{k:'crit',v:f=>.012*f},a:{k:'vit',v:f=>4*f},j:{k:'move',v:f=>.01*f}},
 {id:'top',n:'Topas',c:'#ffc42a',h:0xffc42a,w:{proc:'chain',v:f=>4*f,d:v=>`${fmtp(v)} Chance: Ein Blitz springt auf 2 nahe Gegner (je 60 % Waffenschaden).`},a:{k:'prim',v:f=>4*f},j:{k:'aoe',v:f=>.025*f}},
 {id:'ame',n:'Amethyst',c:'#b452ff',h:0xb452ff,w:{k:'ls',v:f=>.008*f},a:{k:'cdr',v:f=>.01*f},j:{k:'minion',v:f=>.04*f}},
 {id:'dia',n:'Diamant',c:'#e8f4ff',h:0xe8f4ff,w:{k:'critd',v:f=>.06*f},a:{k:'aspd',v:f=>.008*f},j:{k:'single',v:f=>.025*f}},
 {id:'sku',n:'Schädel',c:'#d8ccb0',h:0xd8ccb0,w:{k:'lifehit',v:f=>8*f},a:{k:'lifehit',v:f=>4*f},j:{k:'resgen',v:f=>.03*f}}];
const GEMM=Object.fromEntries(GEMS.map(g=>[g.id,g]));
const GTN=['Splitter','Roher','Reiner','Makelloser','Königlicher'],GTF=[1,1.8,3,4.5,6.5];
const fmtp=v=>(Math.round(v*10)/10).toString().replace('.',',')+' %';
const gemKey=(id,t)=>id+t,gemOf=k=>({g:GEMM[k.slice(0,3)],t:clamp(+k.slice(3)||1,1,5)});
const gemName=k=>{const {g,t}=gemOf(k);return t===1?g.n+'-Splitter':GTN[t-1]+' '+g.n};
const slotCat=s=>s==='weapon'?'w':s==='amulet'||s==='ring'?'j':'a';
const SOCKMAX={weapon:2,helm:2,chest:2,pants:2,amulet:1,ring:1,gloves:0,boots:0};
function gemEff(k,cat){const {g,t}=gemOf(k);const e=g[cat],f=GTF[t-1];if(e.proc)return {proc:e.proc,v:e.v(f),d:e.d(e.v(f))};const v=e.v(f),p=AFX[e.k]&&AFX[e.k].p||e.k==='ls';
 const nm=e.k==='prim'?CLS[H.cls].prim:e.k==='ls'?'% Lebensraub':(AFX[e.k]?AFX[e.k].n:e.k);return {k:e.k,v,d:'+'+(p||v<1?fmtp(v*100):fmt(Math.round(v)))+' '+nm.replace(/^% /,'').replace('{P}',CLS[H.cls].prim)}}
function gemStats(s,eq){s.gp={};for(const k of EQS){const it=eq[k];if(!it||!it.g)continue;const cat=slotCat(it.s);for(const gk of it.g){if(!gk||!GEMM[gk.slice(0,3)])continue;const e=gemEff(gk,cat);if(e.proc)s.gp[e.proc]=(s.gp[e.proc]||0)+e.v/100;else s[e.k]=(s[e.k]||0)+e.v}}}
function gemProc(m){const gp=STATS.gp;if(!gp)return;
 if(gp.fire&&R1()<gp.fire){impact(m.x,1,m.z,'fire',1);later(.1,()=>{if(!m.dying)hitMon(m,null,.8,{noProc:1,el:'fire',dot:1})})}
 if(gp.frost&&R1()<gp.frost){m.slow=2.5;debris(m.x,1,m.z,5,'shard',0,4,.08,.8);hitMon(m,null,.6,{noProc:1,el:'ice',slow:1})}
 if(gp.chain&&R1()<gp.chain){const ts=monsNear(m.x,m.z,8).filter(t=>t!==m).slice(0,2);if(ts.length){boltFx([[m.x,m.z],...ts.map(t=>[t.x,t.z])],0xffe060);for(const t of ts)hitMon(t,null,.6,{noProc:1,el:'holy'})}}}
function rollSockets(it){const mx=SOCKMAX[it.s]||0;if(!mx)return;const r=R1();let n=0;if(it.r===4)n=mx;else if(it.r===3)n=r<.45?mx:1;else if(it.r===2)n=r<.5?1:r<.65?mx:0;else if(it.r===1)n=r<.25?1:0;n=Math.min(n,mx);if(n){it.so=n;it.g=[]}}
function gemTierFor(L){let t=1+Math.floor(L/14);if(R1()<.25)t++;return clamp(t,1,5)}
function randGem(L){return gemKey(GEMS[R1()*GEMS.length|0].id,gemTierFor(L))}
function addGem(k,n=1){H.gems=H.gems||{};H.gems[k]=(H.gems[k]||0)+n}
const GICON={};
function gemIcon(k,sz=48){const key=k+sz;if(GICON[key])return GICON[key];const {g,t}=gemOf(k);const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d'),m=sz/2,r=sz*(.22+t*.04);
 const col=new THREE.Color(g.h),hex=a=>`rgba(${col.r*255|0},${col.g*255|0},${col.b*255|0},${a})`;const gl=x.createRadialGradient(m,m,0,m,m,sz*.5);gl.addColorStop(0,hex(.18+t*.06));gl.addColorStop(1,hex(0));x.fillStyle=gl;x.fillRect(0,0,sz,sz);
 if(g.id==='sku'){x.fillStyle='#e8dcc0';x.beginPath();x.arc(m,m-r*.15,r*.85,0,7);x.fill();x.fillRect(m-r*.5,m+r*.3,r,r*.5);x.fillStyle='#1a120a';for(const s of [-1,1]){x.beginPath();x.arc(m+s*r*.35,m-r*.2,r*.22,0,7);x.fill()}x.beginPath();x.moveTo(m,m+r*.05);x.lineTo(m-r*.1,m+r*.25);x.lineTo(m+r*.1,m+r*.25);x.fill();if(t>=4){x.strokeStyle=hex(.9);x.lineWidth=1.5;x.stroke()}}
 else{const n=g.id==='dia'?8:g.id==='sma'?4:g.id==='top'?6:g.id==='ame'?5:6;const pts=[];for(let k=0;k<n;k++){const a=k/n*6.283-Math.PI/2+(g.id==='sma'?Math.PI/4:0);pts.push([m+Math.cos(a)*r,m+Math.sin(a)*r*(g.id==='sma'?1.25:1)])}
  for(let k=0;k<n;k++){const [ax,ay]=pts[k],[bx,by]=pts[(k+1)%n];const sh=.55+.45*Math.cos(k/n*6.283-.8);x.fillStyle=`rgb(${Math.min(255,col.r*255*sh+30)|0},${Math.min(255,col.g*255*sh+30)|0},${Math.min(255,col.b*255*sh+30)|0})`;x.beginPath();x.moveTo(m,m);x.lineTo(ax,ay);x.lineTo(bx,by);x.closePath();x.fill()}
  x.fillStyle='rgba(255,255,255,.35)';pgPoly(x,m,m,r*.45,n,-Math.PI/2);x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.stroke();
  x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(m-r*.3,m-r*.35,r*.12,0,7);x.fill()}
 for(let k=0;k<t-1;k++){x.fillStyle='#ffd870';x.beginPath();x.arc(sz*.2+k*sz*.15,sz*.9,sz*.035,0,7);x.fill()}return GICON[key]=c.toDataURL()}
function sockHtml(it){if(!it.so)return '';const cat=slotCat(it.s);let h='<div class="sockl">';for(let i=0;i<it.so;i++){const k=it.g&&it.g[i];h+=k?`<div class="sk on"><img src="${gemIcon(k,32)}" alt=""><span><b style="color:${gemOf(k).g.c}">${esc(gemName(k))}</b>${esc(gemEff(k,cat).d)}</span></div>`:'<div class="sk"><i></i><span class="muted">Leerer Sockel</span></div>'}return h+'</div>'}
const sockDots=it=>it&&it.so?`<span class="sdots">${Array.from({length:it.so},(_,i)=>{const k=it.g&&it.g[i];return `<i style="${k?'background:'+gemOf(k).g.c+';box-shadow:0 0 4px '+gemOf(k).g.c:''}"></i>`}).join('')}</span>`:'';
let gemSel=null;
function renderGems(h){H.gems=H.gems||{};const keys=Object.keys(H.gems).filter(k=>H.gems[k]>0&&GEMM[k.slice(0,3)]).sort((a,b)=>a.slice(0,3).localeCompare(b.slice(0,3))||+b[3]-+a[3]);if(gemSel&&!H.gems[gemSel])gemSel=null;
 h+='<p class="muted">Wähle einen Edelstein und klicke dann auf einen leeren Sockel. Klickst du auf einen besetzten Sockel, kommt der Stein zurück in den Beutel. Drei gleiche Steine verschmelzen zu einer höheren Stufe.</p>';
 h+='<h3 class="sub">Beutel</h3><div class="gbag">'+(keys.length?keys.map(k=>{const {g,t}=gemOf(k);const cost=Math.round(40*Math.pow(2.2,t));return `<div class="gem ${gemSel===k?'sel':''}" data-gem="${k}" tabindex="0"><img src="${gemIcon(k)}" alt=""><b style="color:${g.c}">${esc(gemName(k))}</b><small>× ${H.gems[k]}</small>${t<5&&H.gems[k]>=3?`<button data-fuse="${k}" title="3 zu 1 verschmelzen">Verschmelzen · ${fmt(cost)} Gold</button>`:''}</div>`}).join(''):'<p class="muted">Noch keine Edelsteine. Sie fallen bei Monstern, liegen in Truhen und der Juwelier verkauft sie.</p>')+'</div>';
 h+='<h3 class="sub">Ausrüstung</h3><div class="geq">';for(const k of EQS){const it=H.eq[k];if(!it)continue;const mx=SOCKMAX[it.s]||0;if(!mx)continue;const so=it.so||0;const cost=Math.round(gambleCost()*(so+1)*1.5);
  h+=`<div class="gi"><div class="cell r${it.r}"><img src="${iconFor(it)}" alt=""></div><div class="gin"><b style="color:${RAR[it.r].c}">${esc(it.n)}</b><div class="gs">`;for(let i=0;i<so;i++){const g=it.g&&it.g[i];h+=g?`<button class="gsk on" data-sk="${k}:${i}" title="${esc(gemName(g)+': '+gemEff(g,slotCat(it.s)).d)}"><img src="${gemIcon(g,32)}" alt=""></button>`:`<button class="gsk ${gemSel?'av':''}" data-sk="${k}:${i}" title="Leerer Sockel"></button>`}
  h+=so<mx?`<button class="addsk" data-addsk="${k}">+ Sockel · ${fmt(cost)} Gold</button>`:'';h+='</div><small>'+(it.g||[]).filter(Boolean).map(g=>esc(gemEff(g,slotCat(it.s)).d)).join(' · ')+'</small></div></div>'}
 h+='</div>';const t=gemSel?gemOf(gemSel).t:Math.max(1,Math.min(5,1+Math.floor(H.lvl/14)));
 h+=`<h3 class="sub">Wirkung je Edelstein (${esc(GTN[t-1])} Stufe)</h3><table class="stt gtab"><tr><th></th><th>Waffe</th><th>Rüstung</th><th>Schmuck</th></tr>`+GEMS.map(g=>{const k=gemKey(g.id,t);return `<tr><td><img src="${gemIcon(k,24)}" alt=""> ${esc(g.n)}</td><td>${esc(gemEff(k,'w').d)}</td><td>${esc(gemEff(k,'a').d)}</td><td>${esc(gemEff(k,'j').d)}</td></tr>`}).join('')+'</table>';return h}
function bindGems(b){b.querySelectorAll('[data-gem]').forEach(el=>el.onclick=e=>{if(e.target.dataset.fuse)return;gemSel=gemSel===el.dataset.gem?null:el.dataset.gem;renderChar()});
 b.querySelectorAll('[data-fuse]').forEach(el=>el.onclick=()=>{const k=el.dataset.fuse,{g,t}=gemOf(k),cost=Math.round(40*Math.pow(2.2,t));if(H.gold<cost){msg('Nicht genug Gold.','#ff8a80');return}if((H.gems[k]||0)<3)return;H.gold-=cost;H.gems[k]-=3;addGem(gemKey(g.id,t+1));msg('Verschmolzen: '+gemName(gemKey(g.id,t+1)),g.c);renderChar();save()});
 b.querySelectorAll('[data-sk]').forEach(el=>el.onclick=()=>{const [k,i]=el.dataset.sk.split(':');const it=H.eq[k];if(!it)return;it.g=it.g||[];const cur=it.g[+i];
  if(cur){addGem(cur);it.g[+i]=null;msg(gemName(cur)+' entfernt','#aaa')}else if(gemSel&&H.gems[gemSel]>0){it.g[+i]=gemSel;H.gems[gemSel]--;msg(gemName(gemSel)+' gesockelt',gemOf(gemSel).g.c);impact(P.x,1.4,P.z,'holy',.6);if(!H.gems[gemSel])gemSel=null}else return;compute();renderChar();save()});
 b.querySelectorAll('[data-addsk]').forEach(el=>el.onclick=()=>{const it=H.eq[el.dataset.addsk];if(!it)return;const so=it.so||0,cost=Math.round(gambleCost()*(so+1)*1.5);if(so>=(SOCKMAX[it.s]||0))return;if(H.gold<cost){msg('Nicht genug Gold.','#ff8a80');return}H.gold-=cost;it.so=so+1;it.g=it.g||[];msg('Sockel hinzugefügt','#ffd24a');renderChar();save()})}
function gemLoot(x,z,k){const {g}=gemOf(k);const grp=new THREE.Group();grp.position.set(x,0,z);const m=new THREE.Group();m.position.y=.35;grp.add(m);
 const mt=new THREE.MeshStandardMaterial({color:g.h,emissive:g.h,emissiveIntensity:.9,roughness:.05,metalness:.2,flatShading:true});mk(m,g.id==='sku'?GEO.sph:new THREE.OctahedronGeometry(.5,0),g.id==='sku'?M(0xe8dcc0,'bone'):mt,0,0,0,.24,.32,.24);addGlow(grp,g.h,.9,0,.35,0);
 const b=new THREE.Mesh(geo('gbeam',()=>new THREE.CylinderGeometry(.04,.2,5,8,1,true)),new THREE.MeshBasicMaterial({color:g.h,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false,side:THREE.DoubleSide}));b.position.y=2.5;grp.add(b);
 scene.add(grp);loot.push({x,z,mesh:grp,t:0,spin:m,gem:k});emit({x,y:.5,z,col:g.h,n:8,spd:2,size:.3,life:.5,up:2,tex:'star'})}

{const _ih=itemHtml;itemHtml=function(it){return _ih(it)+(it&&it.so?sockHtml(it):'')+(it&&it.set?setHtml(it):'')}}
/* ================= v9: NEW CLASSES ================= */
Object.assign(CLS,{
rogue:{n:'Schattenklinge',prim:'Geschick',res:'Energie',rc:'#9a5cff',fill:'radial-gradient(circle at 40% 30%,#c8a0ff,#5a2aa8 55%,#16063a)',regen:12,
 d:'Flinke Assassine mit zwei Klingen, Giften und Schattenschritten. Trifft schnell und kritisch.',
 skills:[
 {id:'r1',n:'Stich',k:'basic',t:'melee',m:.9,rng:2.7,arc:1.6,gen:12,ct:.28,col:0xd8c8ff,ic:'slash',tag:'single',fx:'k1',d:'Blitzschneller Stich. Erzeugt Energie.'},
 {id:'r2',n:'Zwillingsklingen',k:'core',t:'melee',m:2.7,rng:3,arc:1.5,cost:24,ct:.45,col:0xa060ff,ic:'cleave',tag:'single',d:'Zwei Klingen schneiden über Kreuz durch das Ziel.'},
 {id:'r3',n:'Klingenwirbel',k:'core',t:'pulse',m:.42,r:3,dur:1,tick:.14,cost:28,ct:.2,col:0xc0a0ff,ic:'whirl',tag:'aoe',fx:'k2',spin:1,d:'Ein rasender Wirbel aus Hieben um dich.'},
 {id:'r4',n:'Schattenschritt',k:'skill',t:'dash',m:1.4,rng:10,r:2.2,cd:7,ct:.1,col:0x6a40c0,ic:'dash',tag:'aoe',fx:'h4',d:'Gleitet durch die Schatten und trifft alles auf dem Weg.'},
 {id:'r5',n:'Krähenfüße',k:'skill',t:'ground',m:.55,r:3.8,dur:5,tick:.45,cd:9,ct:.25,slow:1,col:0x9aff50,ic:'trap',tag:'aoe',fx:'h5',d:'Giftige Krähenfüße verlangsamen und verletzen Gegner.'},
 {id:'r6',n:'Rauchbombe',k:'def',t:'buff',buff:'dr',val:.45,dur:4,cd:15,ct:.1,col:0x9a90b8,ic:'eye',tag:'any',fx:'h6',d:'45 % weniger Schaden und schnelleres Laufen.'},
 {id:'r7',n:'Tanz der Klingen',k:'ult',t:'pulse',m:.7,r:4.8,dur:4.5,tick:.2,cd:40,ct:.2,col:0xb080ff,ic:'whirl',tag:'aoe',fx:'h7',d:'Vier Schattenklingen kreisen um dich.'},
 {id:'r8',n:'Herzstich',k:'spec',spec:'assassine',t:'melee',m:7,rng:2.8,arc:1,cd:7,ct:.5,fcrit:1,col:0xff3a6a,ic:'crown',tag:'single',fx:'k8',d:'Ein tödlicher, immer kritischer Stich.'},
 {id:'r9',n:'Giftnova',k:'spec',spec:'giftmischer',t:'nova',m:2.2,r:6.5,cd:8,ct:.35,dot:.55,col:0x8aff3a,ic:'nova',tag:'aoe',d:'Eine Welle aus Gift. Gegner im Feld leiden weiter.'}],
 specs:[{id:'assassine',n:'Assassine',tag:'single',d:'Tötet einzelne Ziele in Sekunden.',p:{single:.3,crit:.12,critd:.35},pd:'+30 % Einzelzielschaden, +12 % Krit-Chance, +35 % Krit-Schaden. Schaltet Herzstich frei.'},
  {id:'giftmischer',n:'Giftmischer',tag:'aoe',d:'Vergiftet ganze Rudel.',p:{aoe:.3,dot:.35,radius:.15},pd:'+30 % Flächenschaden, +35 % Schaden über Zeit, +15 % Radius. Schaltet Giftnova frei.'}],
 leg:{n:'Schattentanz',p:{aspd:.12,crit:.06},d:'+12 % Angriffstempo und +6 % Krit-Chance.'}},
barb:{n:'Barbar',prim:'Stärke',res:'Wut',rc:'#e0782a',fill:'radial-gradient(circle at 40% 30%,#ffb070,#b0480e 55%,#3a1405)',regen:0,
 d:'Ein Berg aus Muskeln mit riesiger Klinge. Wirbelt durch Horden und zerschmettert den Boden.',
 skills:[
 {id:'b1',n:'Wuchthieb',k:'basic',t:'melee',m:1.1,rng:3.2,arc:2.4,gen:14,ct:.45,col:0xffc080,ic:'slash',tag:'single',fx:'k1',d:'Breiter Hieb. Erzeugt Wut.'},
 {id:'b2',n:'Wirbelwind',k:'core',t:'pulse',m:.55,r:3.8,dur:2.6,tick:.2,cost:36,ct:.15,mv:.25,spin:1,col:0xffa050,ic:'whirl',tag:'aoe',fx:'k2',d:'Du wirbelst durch die Gegner. Trifft alles im Umkreis und macht dich schneller.'},
 {id:'b3',n:'Hammer der Ahnen',k:'core',t:'nova',m:2.4,r:4.5,cost:30,ct:.55,col:0xffd070,ic:'meteor',tag:'aoe',d:'Schmettert die Waffe in den Boden. Die Erde bricht im Umkreis.'},
 {id:'b4',n:'Sprung',k:'skill',t:'leap',m:2.4,r:4.2,rng:12,cd:10,ct:.15,col:0xff8030,ic:'dash',tag:'aoe',fx:'k7',d:'Springt zum Ziel und erschüttert die Landestelle.'},
 {id:'b5',n:'Kampfschrei',k:'skill',t:'buff',buff:'dmg',val:.25,dur:8,cd:18,gen:30,ct:.3,col:0xff9a40,ic:'shout',tag:'any',fx:'k5',d:'+25 % Schaden für 8 Sekunden. Gibt 30 Wut.'},
 {id:'b6',n:'Unerschütterlich',k:'def',t:'buff',buff:'barrier',val:.4,dur:6,cd:18,ct:.2,col:0xd8c0a0,ic:'shield',tag:'any',fx:'k6',d:'Eine Barriere aus purem Trotz.'},
 {id:'b7',n:'Berserkerzorn',k:'ult',t:'buff',buff:'dmg',val:.6,dur:10,cd:45,gen:100,ct:.3,col:0xff3010,ic:'crown',tag:'any',fx:'k5',d:'+60 % Schaden für 10 Sekunden und volle Wut.'},
 {id:'b8',n:'Todesstoß',k:'spec',spec:'kriegsherr',t:'melee',m:7.5,rng:3.4,arc:1.2,cd:8,ct:.55,exec:1,col:0xff2020,ic:'cleave',tag:'single',fx:'k8',d:'Gewaltiger Schlag. Doppelter Schaden gegen Ziele unter 40 % Leben.'},
 {id:'b9',n:'Erdbeben',k:'spec',spec:'zerstoerer',t:'nova',m:2.6,r:7,cd:8,ct:.45,dot:.5,col:0xffa040,ic:'nova',tag:'aoe',d:'Der Boden bebt im weiten Umkreis und reißt weiter auf.'}],
 specs:[{id:'kriegsherr',n:'Kriegsherr',tag:'single',d:'Fällt Bosse mit wenigen Schlägen.',p:{single:.3,elite:.25,critd:.3},pd:'+30 % Einzelzielschaden, +25 % gegen Elite und Bosse, +30 % Krit-Schaden. Schaltet Todesstoß frei.'},
  {id:'zerstoerer',n:'Zerstörer',tag:'aoe',d:'Wirbelt und bebt durch ganze Horden.',p:{aoe:.3,radius:.25,killres:5},pd:'+30 % Flächenschaden, +25 % Radius, jeder Kill gibt 5 Wut. Schaltet Erdbeben frei.'}],
 leg:{n:'Urgewalt',p:{life:300,dmg:.15},d:'+300 Leben und +15 % Schaden.'}}});
Object.assign(VX,{r1:{el:'phys'},r2:{el:'shadow',chop:1},r3:{el:'phys'},r4:{el:'shadow'},r5:{el:'poison'},r6:{},r7:{el:'shadow'},r8:{el:'shadow',chop:1},r9:{el:'poison'},
 b1:{el:'phys'},b2:{el:'phys'},b3:{el:'phys'},b4:{el:'phys'},b5:{},b6:{},b7:{},b8:{el:'blood',chop:1},b9:{el:'phys'}});
BASEN.weapon.rogue=['Dolch','Kurzschwert','Schattenklinge'];BASEN.weapon.barb=['Zweihänder','Großschwert','Schlachtklinge'];WK.rogue='sword';WK.barb='sword';
const glf=c=>(GLCFG[c]&&GLCFG[c].file)||c;
function baseDye(r,re,col){for(const mt of r.mats)if(re.test(mt.name||'')){dyeMat(mt,col);mt.userData.m0=mt.map;mt.userData.c0=mt.color.getHex()}}
Object.assign(GLCFG,{
 rogue:{file:'hunter',atk:/slash|thrust|combo|Punch/i,cape:0x1a1024,build:r=>{baseDye(r,LK_CLOTH,0x2a1840);baseDye(r,LK_LEATH,0x16121a);for(const b of ['LeftUpLeg','RightUpLeg']){const g=restGroup(r.m,b,[0,-.1,.08]);if(g)mk(g,GEO.box,M(0x2a2a30,'leather'),0,0,0,.05,.16,.04)}}},
 barb:{file:'knight',atk:/slash|combo|thrust/i,h:1.06,cape:0x4a3424,capeTrim:0x8a6a3a,build:r=>{baseDye(r,LK_CLOTH,0x5a3a24);baseDye(r,LK_LEATH,0x3a2416);
  for(const [b,s] of [['LeftArm',-1],['RightArm',1]]){const g=restGroup(r.m,b,[s*.02,.06,0]);if(!g)continue;for(let q=0;q<6;q++)mk(g,geo('furB',()=>new THREE.DodecahedronGeometry(1,1)),M(0x5a4030,'cloth',{ro:1}),s*(R1()-.3)*.08,(R1()-.5)*.06,(R1()-.5)*.12,.09,.06,.09)}
  const sp=restGroup(r.m,'Spine2',[0,.15,-.05]);if(sp)for(let q=0;q<10;q++)mk(sp,geo('furB',()=>new THREE.DodecahedronGeometry(1,1)),M(0x4a3424,'cloth',{ro:1}),(q/9-.5)*.36,(R1()-.5)*.05,(R1()-.5)*.08,.08,.07,.08)}}});
SETS.rogue={id:'nachtk',n:'Rüstzeug der Nachtklinge',p:{helm:'Kapuze der Nachtklinge',chest:'Lederwams der Nachtklinge',gloves:'Griffe der Nachtklinge',pants:'Beinlinge der Nachtklinge',boots:'Schleicher der Nachtklinge',weapon:'Dolch der Nachtklinge'},
 b:[[2,{crit:.06,aspd:.1},'+6 % Krit-Chance und +10 % Angriffstempo.'],[4,{},'Kritische Treffer entfesseln 3 Schattenschnitte um das Ziel: je 80 % Waffenschaden.'],[6,{dmg:.6},'+60 % Schaden. 6 Schattenschnitte.']]};
SETS.barb={id:'ahnen',n:'Erbe der Ahnenkrieger',p:{helm:'Hörnerhelm der Ahnen',chest:'Fellpanzer der Ahnen',gloves:'Fäuste der Ahnen',pants:'Beinschienen der Ahnen',boots:'Stampfer der Ahnen',weapon:'Klinge der Ahnen'},
 b:[[2,{life:300,aoe:.1},'+300 Leben und +10 % Flächenschaden.'],[4,{},'Jeder 6. Treffer spaltet die Erde: 300 % Waffenschaden im Umkreis.'],[6,{dmg:.6},'+60 % Schaden. Die Erdspalte kommt jeden 3. Treffer.']]};
for(const c of ['rogue','barb'])SETBY[SETS[c].id]=Object.assign({cls:c},SETS[c]);
const _setProc=setProc;setProc=function(m,crit){const c=H.cls,six=STATS.setN>=6;
 if(c==='rogue'){if(!crit)return;const n=six?6:3;for(let k=0;k<n;k++){const a=k/n*6.283+R1(),x=m.x+Math.cos(a)*1.6,z=m.z+Math.sin(a)*1.6;later(k*.06,()=>{slashArc(x,z,a+Math.PI,1.6,1.6,0xa060ff,{w:.5,dur:.18,y:1});for(const t of monsNear(x,z,1.8))hitMon(t,null,.8,{noProc:1,el:'shadow'})})}}
 else if(c==='barb'){P.sc=(P.sc||0)+1;if(P.sc%(six?3:6))return;const R=5;shock(m.x,m.z,R,0xffa040,.5);decal(m.x,m.z,R*.8,'crackW',0xff7020,1.2,{add:1,op:.9});decal(m.x,m.z,R*.7,'crack',0xffffff,6);debris(m.x,.3,m.z,14,'rock',0x3a2a1a,8,.18,1.4);shake(.25);for(const t of monsNear(m.x,m.z,R))hitMon(t,null,3,{noProc:1})}
 else _setProc(m,crit)};
const CFX={b3:(s,x,z,dx,dz)=>{const tx=x+dx*1.2,tz=z+dz*1.2;later(.08,()=>{shock(tx,tz,s.r,0xffc060,.5);decal(tx,tz,s.r*.75,'crack',0xffffff,6);decal(tx,tz,s.r*.6,'crackW',0xff8030,1,{add:1,op:.9});debris(tx,.3,tz,16,'rock',0x4a3a2a,8,.18,1.4);emit({x:tx,y:.3,z:tz,col:0x8a7a68,n:10,add:false,tex:'smoke',spd:4,size:1.4,life:.9,grow:1,alpha:.5,flat:1});impact(tx,.6,tz,'phys',1.6);shake(.3);sfx('slam')})},
 b9:(s,x,z)=>{for(let k=0;k<3;k++)later(k*.18,()=>{const r=s.r*(.45+k*.28);shock(x,z,r,0xffa040,.45);debris(x+(R1()-.5)*r,.3,z+(R1()-.5)*r,8,'rock',0x4a3a2a,7,.16,1.2);shake(.2)});decal(x,z,s.r*.8,'crack',0xffffff,7);sfx('slam')},
 r2:(s,x,z,dx,dz)=>{const a=Math.atan2(dx,dz);slashArc(x,z,a+.5,1.6,s.rng*.9,0xc080ff,{w:.6,sweep:.12,dur:.22,y:1.1});later(.1,()=>slashArc(x,z,a-.5,1.6,s.rng*.9,0x8a40ff,{w:.6,sweep:.12,dur:.22,y:1.2,rev:1}))},
 r9:(s,x,z)=>{shock(x,z,s.r,0x8aff3a,.5);emit({x,y:.4,z,col:0xc0ff60,col2:0x2a6a08,n:26,spd:s.r*1.6,size:.5,life:.6,flat:1,tex:'drop',streak:1,sw:.4});emit({x,y:.4,z,col:0x6aff3a,col2:0x1a3a08,n:8,add:false,tex:'smoke',spd:s.r*.8,size:1.6,life:1.2,grow:1,alpha:.45,flat:1})}};

/* ================= v9: SOUND ================= */
const AU={ctx:null,on:true,mv:.45,sv:.7,last:{},mood:null,nodes:[],int:0,intT:0,beat:0,next:0,bar:0};
try{const o=JSON.parse(localStorage.getItem('aschenkrone.audio')||'{}');if(o.mv!=null)AU.mv=o.mv;if(o.sv!=null)AU.sv=o.sv;if(o.on===false)AU.on=false}catch(e){}
function auSave(){try{localStorage.setItem('aschenkrone.audio',JSON.stringify({mv:AU.mv,sv:AU.sv,on:AU.on}))}catch(e){}}
function auInit(){if(AU.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C();AU.ctx=c;
 AU.master=c.createGain();AU.master.connect(c.destination);AU.comp=c.createDynamicsCompressor();AU.comp.threshold.value=-14;AU.comp.ratio.value=4;AU.comp.connect(AU.master);
 AU.mus=c.createGain();AU.mus.connect(AU.comp);AU.fx=c.createGain();AU.fx.connect(AU.comp);
 AU.rev=c.createConvolver();const L=c.sampleRate*3.2,b=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}AU.rev.buffer=b;AU.revG=c.createGain();AU.revG.gain.value=.55;AU.rev.connect(AU.revG);AU.revG.connect(AU.comp);
 const nl=c.sampleRate*1.5,nb=c.createBuffer(1,nl,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;AU.noise=nb;auVol();
 setInterval(musTick,100)}catch(e){AU.ctx=null}}
function auVol(){if(!AU.ctx)return;const t=AU.ctx.currentTime;AU.master.gain.setTargetAtTime(AU.on?1:0,t,.05);AU.mus.gain.setTargetAtTime(AU.mv*.55,t,.2);AU.fx.gain.setTargetAtTime(AU.sv,t,.05)}
for(const ev of ['pointerdown','keydown'])addEventListener(ev,()=>{auInit();if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume()},{passive:true});
const mtof=m=>440*Math.pow(2,(m-69)/12);
function env(g,t,a,d,peak,sus=0,rel=0){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);if(sus){g.gain.setTargetAtTime(sus*peak,t+a,d/3)}else g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function nz(t,dur,{type='bandpass',f=1000,f2,q=1,vol=.5,a=.005,rev=0,dest}={}){const c=AU.ctx,s=c.createBufferSource();s.buffer=AU.noise;s.playbackRate.value=.8+Math.random()*.4;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;const g=c.createGain();env(g,t,a,dur,vol);
 s.connect(fl);fl.connect(g);g.connect(dest||AU.fx);if(rev){const r=c.createGain();r.gain.value=rev;g.connect(r);r.connect(AU.rev)}s.start(t,Math.random()*.5);s.stop(t+a+dur+.05)}
function tone(t,f,dur,{type='sine',f2,vol=.3,a=.005,rev=0,dest,det=0,lp}={}){const c=AU.ctx,o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);o.detune.value=det;const g=c.createGain();env(g,t,a,dur,vol);
 let n=o;if(lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;o.connect(fl);n=fl}n.connect(g);g.connect(dest||AU.fx);if(rev){const r=c.createGain();r.gain.value=rev;g.connect(r);r.connect(AU.rev)}o.start(t);o.stop(t+a+dur+.05)}
function sfx(k,o={}){if(!AU.ctx||!AU.on||AU.sv<=0)return;const now=AU.ctx.currentTime,gap={hit:.045,crit:.08,swing:.06,death:.07,coin:.05,fire:.08,ice:.08,zap:.08,arrow:.05,magic:.07}[k]||.03;if(now-(AU.last[k]||0)<gap)return;AU.last[k]=now;const t=now+.005,v=o.v||1;
 switch(k){
 case 'swing':nz(t,.16,{f:900,f2:2600,q:1.4,vol:.22*v});break;
 case 'hit':tone(t,140,.13,{f2:55,vol:.42*v});nz(t,.06,{type:'lowpass',f:2200,vol:.35*v});if(o.skel)for(let q=0;q<3;q++)tone(t+q*.025,1800+Math.random()*900,.04,{type:'square',vol:.04});else if(o.flesh)nz(t,.12,{type:'lowpass',f:700,vol:.25*v});break;
 case 'crit':tone(t,110,.2,{f2:40,vol:.55});tone(t,1240,.35,{type:'triangle',vol:.08,rev:.4});tone(t,1873,.3,{type:'triangle',vol:.05,rev:.4});nz(t,.08,{type:'highpass',f:3000,vol:.2});break;
 case 'fire':nz(t,.45,{type:'lowpass',f:1600,f2:300,vol:.45*v,a:.02});tone(t,70,.4,{f2:40,vol:.3*v});break;
 case 'ice':for(let q=0;q<4;q++)tone(t+q*.03,2200+Math.random()*2400,.25,{vol:.06*v,rev:.5});nz(t,.18,{type:'highpass',f:4000,vol:.2*v});break;
 case 'zap':{const c=AU.ctx;for(let q=0;q<6;q++)nz(t+q*.025,.04,{type:'highpass',f:2500+Math.random()*3000,vol:.22*v});tone(t,90,.2,{type:'sawtooth',vol:.08,lp:600});break}
 case 'poison':nz(t,.35,{f:500,f2:900,q:4,vol:.25*v});tone(t,220,.3,{type:'sine',f2:180,vol:.06});break;
 case 'shadow':nz(t,.3,{f:400,f2:1200,q:3,vol:.25*v,rev:.4});tone(t,160,.35,{type:'sawtooth',f2:60,vol:.06,lp:500});break;
 case 'holy':for(const m of [0,4,7,12])tone(t,mtof(84+m),.8,{type:'sine',vol:.05*v,rev:.7,a:.01});break;
 case 'magic':tone(t,300,.3,{type:'triangle',f2:900,vol:.1*v,rev:.4});nz(t,.25,{f:2500,f2:5000,q:2,vol:.12*v});break;
 case 'arrow':nz(t,.12,{f:2500,f2:900,q:2,vol:.22*v});tone(t,600,.05,{type:'square',vol:.03});break;
 case 'death':if(o.skel){for(let q=0;q<7;q++)tone(t+q*.03+Math.random()*.02,900+Math.random()*1600,.05,{type:'square',vol:.05})}else{tone(t,120,.5,{type:'sawtooth',f2:45,vol:.18,lp:500});nz(t,.35,{type:'lowpass',f:500,vol:.3})}break;
 case 'boss':tone(t,70,1.4,{type:'sawtooth',f2:35,vol:.35,lp:400,rev:.6});tone(t,105,1.2,{type:'sawtooth',f2:50,vol:.2,lp:300,det:15});nz(t,1,{type:'lowpass',f:300,vol:.4,a:.1,rev:.5});break;
 case 'hurt':tone(t,180,.18,{type:'sawtooth',f2:90,vol:.12,lp:800});nz(t,.08,{type:'lowpass',f:900,vol:.25});break;
 case 'coin':for(let q=0;q<3;q++)tone(t+q*.05,2600+q*350+Math.random()*200,.12,{type:'triangle',vol:.07,rev:.2});break;
 case 'item':tone(t,880,.2,{type:'triangle',vol:.06});break;
 case 'ditem':nz(t,.09,{type:'lowpass',f:900,vol:.08});tone(t,180,.12,{type:'triangle',f2:120,vol:.05});break;
 case 'dmagic':nz(t,.08,{type:'lowpass',f:1200,vol:.07});tone(t+.02,mtof(79),.35,{vol:.035,rev:.4});break;
 case 'drare':nz(t,.08,{type:'lowpass',f:1400,vol:.07});tone(t+.02,mtof(81),.5,{vol:.05,rev:.5});tone(t+.1,mtof(88),.6,{vol:.045,rev:.6});break;
 case 'dleg':tone(t,62,.9,{type:'sine',f2:38,vol:.22});nz(t,.35,{type:'lowpass',f:300,vol:.16});for(const [m,d] of [[67,.05],[74,.14],[79,.23],[83,.32]])tone(t+d,mtof(m),1.4,{type:'sine',vol:.06,rev:.9});tone(t+.05,mtof(55),1.6,{type:'sawtooth',vol:.025,lp:900,a:.2,rev:.7});break;
 case 'danc':tone(t,48,1.3,{type:'sine',f2:30,vol:.26});nz(t,.5,{type:'lowpass',f:250,vol:.18});for(const m of [50,57,62,65])tone(t+.1,mtof(m),2.6,{type:'sawtooth',vol:.025,lp:1100,a:.5,rev:.9,det:(Math.random()-.5)*14});for(const [m,d] of [[74,.2],[81,.35],[86,.5]])tone(t+d,mtof(m),1.6,{vol:.055,rev:.9});break;
 case 'dset':tone(t,70,.8,{type:'sine',f2:44,vol:.2});nz(t,.3,{type:'lowpass',f:350,vol:.13});for(let q=0;q<7;q++)tone(t+.05+q*.055,mtof([72,76,79,84,88,91,96][q]),.9,{vol:.04,rev:.9});tone(t+.1,mtof(60),2,{type:'triangle',vol:.04,a:.3,rev:.8});break;
 case 'dmyth':tone(t,40,1.8,{type:'sine',f2:24,vol:.3});nz(t,.8,{type:'lowpass',f:220,vol:.2});nz(t+.05,1.2,{type:'bandpass',f:3000,q:.6,vol:.04});for(const m of [48,55,60,63,67])tone(t+.15,mtof(m),3.2,{type:'sawtooth',vol:.025,lp:1300,a:.6,rev:1,det:(Math.random()-.5)*16});for(const [m,d] of [[79,.3],[84,.45],[87,.6],[91,.75],[96,.95]])tone(t+d,mtof(m),2,{vol:.05,rev:1});break;
 case 'legend':for(const [m,d] of [[72,0],[79,.08],[84,.16],[88,.24]])tone(t+d,mtof(m),1.6,{type:'sine',vol:.07,rev:.8});tone(t,mtof(48),1.4,{type:'triangle',vol:.06,rev:.5});break;
 case 'gem':for(let q=0;q<5;q++)tone(t+q*.06,mtof(84+[0,3,7,10,12][q]),.5,{vol:.05,rev:.7});break;
 case 'level':for(const m of [50,57,62,65,69,74])tone(t,mtof(m),2.4,{type:'sawtooth',vol:.035,lp:1600,a:.3,rev:.8,det:(Math.random()-.5)*12});for(const [m,d] of [[86,.1],[93,.3],[98,.5]])tone(t+d,mtof(m),1.5,{vol:.06,rev:.8});break;
 case 'chest':tone(t,160,.5,{type:'sawtooth',f2:240,vol:.06,lp:900});nz(t,.4,{f:300,q:6,vol:.15});later(.3,()=>sfx('coin'));break;
 case 'tpcharge':nz(t,3,{f:200,f2:1600,q:2,vol:.12,a:1.4,rev:.6});tone(t,mtof(57),3,{type:'triangle',f2:mtof(69),vol:.05,a:1,rev:.8});tone(t+.5,mtof(76),2.4,{vol:.03,a:1,rev:.9});break;
 case 'portal':nz(t,1.2,{f:300,f2:2000,q:3,vol:.25,a:.3,rev:.7});tone(t,mtof(57),1.4,{type:'triangle',vol:.06,a:.4,rev:.8});tone(t,mtof(64),1.4,{type:'triangle',vol:.05,a:.4,rev:.8});break;
 case 'potion':tone(t,300,.15,{f2:500,vol:.12});tone(t+.12,320,.15,{f2:560,vol:.1});break;
 case 'slam':tone(t,60,.6,{f2:28,vol:.6});nz(t,.5,{type:'lowpass',f:900,f2:120,vol:.5});break;
 case 'whirl':nz(t,.5,{f:600,f2:1800,q:1.2,vol:.2,a:.1});break;
 case 'neigh':tone(t,520,.6,{type:'sawtooth',f2:900,vol:.08,lp:2200,rev:.3});tone(t+.25,880,.7,{type:'sawtooth',f2:420,vol:.07,lp:1800,rev:.3});nz(t,.5,{f:1800,q:2,vol:.08});break;
 case 'roar':if(o&&o.drake){tone(t,90,1.1,{type:'sawtooth',f2:55,vol:.16,lp:700,rev:.4});nz(t,.9,{f:500,q:1,vol:.12})}else{tone(t,160,.8,{type:'sawtooth',f2:80,vol:.13,lp:900,rev:.3});nz(t+.05,.6,{f:700,q:2,vol:.08})}break;case 'flap':nz(t,.18,{type:'lowpass',f:500,vol:.14});break;case 'paw':nz(t,.05,{type:'lowpass',f:600,vol:.07});break;case 'hoof':tone(t,180+Math.random()*40,.07,{f2:70,vol:.18});nz(t,.04,{type:'lowpass',f:1200,vol:.12});break;
 case 'click':tone(t,1400,.04,{type:'square',vol:.03});break;
 case 'buy':sfx('coin');tone(t+.1,mtof(76),.3,{type:'triangle',vol:.05,rev:.4});break}}
function elSfx(el){return el==='fire'?'fire':el==='ice'?'ice':el==='holy'?'holy':el==='poison'||el==='corpse'?'poison':el==='shadow'||el==='soul'?'shadow':null}
/* ---- generative music ---- */
const MOODS={town:{root:50,sc:[0,2,3,5,7,8,10],chords:[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]],bright:1100,pluck:1,bell:0,drum:0,tempo:66},
 dun:{root:45,sc:[0,1,3,5,7,8,10],chords:[[0,3,7],[1,5,8],[-2,1,5],[0,3,7]],bright:650,pluck:0,bell:1,drum:1,tempo:60},
 forest:{root:52,sc:[0,2,3,5,7,9,10],chords:[[0,3,7],[5,9,12],[3,7,10],[-2,2,5]],bright:1300,pluck:1,bell:0,drum:1,tempo:70,flute:1},
 desert:{root:50,sc:[0,1,4,5,7,8,10],chords:[[0,4,7],[1,4,8],[-2,1,5],[0,4,7]],bright:1000,pluck:1,bell:0,drum:1,tempo:76,hand:1},
 swamp:{root:43,sc:[0,1,3,6,7,8,10],chords:[[0,3,6],[1,4,8],[-1,3,6],[0,3,7]],bright:500,pluck:0,bell:1,drum:1,tempo:56},
 snow:{root:54,sc:[0,2,3,5,7,8,11],chords:[[0,3,7],[-4,0,3],[-7,-3,0],[-1,2,5]],bright:1600,pluck:0,bell:1,drum:1,tempo:62,flute:1}};
function musMood(){if(!playing)return 'town';if(ZONE.type==='town')return 'town';if(ZONE.type==='raid'&&MAP&&MAP.theme&&MAP.theme.out)return MAP.theme.out;return 'dun'}
function musDrone(M){const c=AU.ctx,t=c.currentTime;for(const n of AU.nodes){try{n.g.gain.setTargetAtTime(0,t,1.2);n.o.forEach(o=>o.stop(t+5))}catch(e){}}AU.nodes=[];
 const g=c.createGain();g.gain.value=0;g.gain.setTargetAtTime(.16,t,2);const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=M.bright*.35;fl.Q.value=2;fl.connect(g);g.connect(AU.mus);const rv=c.createGain();rv.gain.value=.3;g.connect(rv);rv.connect(AU.rev);
 const lfo=c.createOscillator();lfo.frequency.value=.05;const lg=c.createGain();lg.gain.value=M.bright*.15;lfo.connect(lg);lg.connect(fl.frequency);const os=[lfo];
 for(const [m,d] of [[M.root-12,-6],[M.root-12,7],[M.root-5,0]]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=mtof(m);o.detune.value=d;o.connect(fl);os.push(o)}os.forEach(o=>o.start());AU.nodes.push({g,o:os})}
function musTick(){if(!AU.ctx||!AU.on)return;const c=AU.ctx,mood=musMood();const M=MOODS[mood];if(AU.mood!==mood){AU.mood=mood;musDrone(M);AU.next=c.currentTime+.3;AU.beat=0}
 let near=0,boss=0;if(playing)for(const m of mons)if(m.aggro&&!m.dying&&Math.abs(m.x-P.x)<22&&Math.abs(m.z-P.z)<22){near++;if(m.boss)boss=1}AU.int+=((boss?1:Math.min(1,near/6))-AU.int)*.08;
 const spb=60/(M.tempo*(1+AU.int*.25))/2;while(AU.next<c.currentTime+.25){const t=AU.next,b=AU.beat%16,bar=Math.floor(AU.beat/16)%4,ch=M.chords[bar];
  if(b===0){for(const n of ch)tone(t,mtof(M.root+n),spb*16*1.05,{type:'sawtooth',vol:.028,a:spb*4,lp:M.bright,rev:.6,dest:AU.mus,det:(Math.random()-.5)*14});tone(t,mtof(M.root+ch[0]-24),spb*16,{type:'triangle',vol:.09,a:.4,dest:AU.mus})}
  if(M.pluck&&(b%2===0)&&Math.random()<.55-AU.int*.2){const n=M.sc[Math.random()*M.sc.length|0]+(Math.random()<.3?12:0);tone(t,mtof(M.root+12+n),spb*3,{type:'triangle',vol:.05,a:.003,rev:.35,dest:AU.mus,lp:2400})}
  if(M.flute&&b%8===4&&Math.random()<.5){const n=M.sc[Math.random()*M.sc.length|0];tone(t,mtof(M.root+24+n),spb*6,{type:'sine',vol:.035,a:.25,rev:.6,dest:AU.mus})}
  if(M.bell&&b===8&&Math.random()<.4){const n=M.sc[Math.random()*4|0];for(const [h,v] of [[1,.05],[2.76,.018],[5.4,.01]])tone(t,mtof(M.root+12+n)*h,3,{type:'sine',vol:v,rev:.8,dest:AU.mus})}
  if(M.drum&&AU.int>.15){const I=AU.int;if(b%4===0)tone(t,mtof(M.root-24)*2,.35,{f2:mtof(M.root-24),vol:.3*I,dest:AU.mus});if(boss&&b%4===2)tone(t,mtof(M.root-24)*2,.25,{f2:mtof(M.root-24),vol:.2*I,dest:AU.mus});
   if(b%2===1)nz(t,.05,{type:'highpass',f:6000,vol:.05*I,dest:AU.mus});if(M.hand&&b%4===3)tone(t,300,.08,{f2:180,vol:.12*I,dest:AU.mus});if(b===12&&I>.5)nz(t,.3,{type:'lowpass',f:400,vol:.2*I,dest:AU.mus})}
  AU.next+=spb;AU.beat++}}
function renderSound(id){const b=$(id||'sndBody');if(!b)return;b.innerHTML=`<div class="snd"><label><input type="checkbox" id="sOn" ${AU.on?'checked':''}> Ton an</label>
 <label>Musik <input type="range" id="sMv" min="0" max="1" step=".05" value="${AU.mv}"></label><label>Effekte <input type="range" id="sSv" min="0" max="1" step=".05" value="${AU.sv}"></label>
 <p class="muted">Musik und Klänge entstehen live im Browser. Jedes Gebiet hat eine eigene Stimmung. Im Kampf setzen Trommeln ein, bei Bossen lauter.</p></div>`;
 $('sOn').onchange=e=>{AU.on=e.target.checked;auInit();auVol();auSave()};$('sMv').oninput=e=>{AU.mv=+e.target.value;auVol();auSave()};$('sSv').oninput=e=>{AU.sv=+e.target.value;auVol();auSave();sfx('hit')}}

/* ================= v9: STASH ================= */
const STASH={tabs:[[],[],[],[]],tab:0,loaded:0,busy:0};const STN=['Lager I','Lager II','Lager III','Lager IV'],STMAX=50,INVMAX=60;
async function loadStash(){if(STASH.loaded)return;let o=null;try{o=JSON.parse(localStorage.getItem('aschenkrone.stash')||'null')}catch(e){}
 if(SAVE.db&&SAVE.uid){try{const sn=await Promise.race([SAVE.db.doc(`data/users/${SAVE.uid}/stash`).get(),new Promise((_,j)=>setTimeout(()=>j(0),8000))]);if(sn.exists){const d=sn.data();if(d&&Array.isArray(d.tabs)&&(!o||(d.t||0)>(o.t||0)))o=JSON.parse(JSON.stringify(d))}}catch(e){}}
 if(o&&Array.isArray(o.tabs))STASH.tabs=[0,1,2,3].map(i=>Array.isArray(o.tabs[i])?o.tabs[i].filter(it=>it&&it.s).slice(0,STMAX):[]);STASH.loaded=1}
async function saveStash(){const o={t:Date.now(),tabs:STASH.tabs};try{localStorage.setItem('aschenkrone.stash',JSON.stringify(o))}catch(e){}if(!SAVE.db||!SAVE.uid)return;if(STASH.busy){STASH.pend=1;return}STASH.busy=1;
 try{await SAVE.db.doc(`data/users/${SAVE.uid}/stash`).set(JSON.parse(JSON.stringify(o)))}catch(e){}STASH.busy=0;if(STASH.pend){STASH.pend=0;saveStash()}}
let stashW=null;
function buildStash(map){const fx=tc(map.fire.cx),fz=tc(map.fire.cy),x=fx+2.6,z=fz+9.2;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.PI;g.scale.setScalar(1.35);zoneGroup.add(g);
 const wm=wmat('wood',{c:0x5a2e14,bs:.03}),tm=M(0xd8a848,'gold');mk(g,GEO.box,wm,0,.32,0,1.4,.64,.8);for(const s of [-1,-.33,.33,1])mk(g,GEO.box,tm,s*.66,.32,0,.06,.66,.82);mk(g,GEO.box,tm,0,.05,0,1.44,.1,.84);
 const lid=new THREE.Group();lid.position.set(0,.64,-.4);lid.userData.dyn=1;g.add(lid);mk(lid,geo('slid',()=>new THREE.CylinderGeometry(.4,.4,1.42,16,1,false,0,Math.PI)),wm,0,0,.4,1,1,1,0,0,Math.PI/2);mk(lid,GEO.box,tm,0,.36,.4,.2,.08,.2);
 mk(g,GEO.box,tm,0,.46,.41,.2,.24,.04);mk(g,GEO.sph,M(0x3a8aff,'plain',{e:0x2050ff,ei:2}),0,.46,.44,.07,.07,.04);addGlow(g,0x6a9aff,.9,0,.9,0);g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
 const ci=Math.floor(x/T),cj=Math.floor(z/T);map.g[cj*map.W+ci]=3;const tag=document.createElement('div');tag.className='mtag';tag.innerHTML='<b>Lager</b><span>Geteilt mit allen Helden</span>';numsEl.appendChild(tag);stashW={x,z,g,lid,tag,o:0}}
function nearStash(){return ZONE.type==='town'&&stashW&&Math.hypot(P.x-stashW.x,P.z-stashW.z)<2.8}
function openStash(){loadStash().then(()=>{toggle('pChar',true);toggle('pStash',true);renderStash()});if(stashW)stashW.o=1;sfx('chest')}
function stashOpen(){return !$('pStash').classList.contains('hidden')}
function renderStash(){if(!H||!stashOpen())return;const tb=STASH.tabs[STASH.tab];let h=`<div class="tabs">${STN.map((n,i)=>`<button data-st="${i}" class="${i===STASH.tab?'on':''}">${n} <small>${STASH.tabs[i].length}</small></button>`).join('')}</div><p class="muted">Klick im Inventar legt einen Gegenstand hier ab. Klick hier holt ihn zurück. Alle deine Helden teilen dieses Lager.</p><div id="stg">`;
 for(let i=0;i<STMAX;i++){const it=tb[i];h+=it?`<div class="cell r${it.r}" data-sti="${i}"><img src="${iconFor(it)}" alt="">${sockDots(it)}</div>`:'<div class="cell empty"></div>'}
 h+=`</div><div class="row" style="margin-top:8px"><button id="stSort">Sortieren</button><button id="stAll">Alles Unnötige einlagern</button></div>`;const b=$('stashBody');b.innerHTML=h;
 b.querySelectorAll('[data-st]').forEach(el=>el.onclick=()=>{STASH.tab=+el.dataset.st;renderStash()});
 b.querySelectorAll('[data-sti]').forEach(el=>{const i=+el.dataset.sti;el.onclick=()=>{if(H.inv.length>=INVMAX){msg('Inventar voll.','#ff8a80');return}const it=tb.splice(i,1)[0];H.inv.push(it);hideTip();sfx('item');renderChar();renderStash();save();saveStash()};el.onmouseenter=e=>showItemTip(tb[i],e,false);el.onmousemove=placeTip;el.onmouseleave=hideTip});
 $('stSort').onclick=()=>{tb.sort((a,c)=>c.r-a.r||SLOTSPOOL.indexOf(a.s)-SLOTSPOOL.indexOf(c.s)||ipow(c)-ipow(a));renderStash();saveStash()};
 $('stAll').onclick=()=>{let n=0;H.inv=H.inv.filter(it=>{if(it.r>=3&&tb.length<STMAX){tb.push(it);n++;return false}return true});msg(n?n+' Gegenstände eingelagert.':'Nichts Legendäres im Inventar.','#9ec8ff');renderChar();renderStash();save();saveStash()}}
function deposit(i){const tb=STASH.tabs[STASH.tab];if(tb.length>=STMAX){msg('Dieses Lagerfach ist voll.','#ff8a80');return}const it=H.inv.splice(i,1)[0];if(!it)return;tb.push(it);hideTip();sfx('item');renderChar();renderStash();save();saveStash()}
function updStash(dt,t){if(!stashW)return;const open=stashOpen();stashW.lid.rotation.x+=((open?-1.6:0)-stashW.lid.rotation.x)*Math.min(1,dt*8);const town=ZONE.type==='town'&&playing;
 if(!town){stashW.tag.style.display='none';if(open)toggle('pStash',false);return}const [sx,sy,ok]=scr(stashW.x,1.9,stashW.z);const far=Math.hypot(P.x-stashW.x,P.z-stashW.z)>22;stashW.tag.style.display=ok&&!far?'block':'none';stashW.tag.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`;
 if(open&&Math.hypot(P.x-stashW.x,P.z-stashW.z)>6)toggle('pStash',false)}

/* ================= v9: ITEM LEVEL 1000 + UPGRADES ================= */
const ILCAP=[100,200,400,800,1000];
const itemCap=it=>it.anc||it.set?1000:ILCAP[it.r]||100;
function baseScale(s,il){const k=s==='weapon'?1.12:1.09;return Math.pow(k,Math.min(il,99)-1)*(il>99?1+(il-99)*.006:1)}
const ilA=il=>il<=99?il:99+(il-99)*.15;
function upCost(il,n){let c=0;for(let k=0;k<n;k++){const l=il+k;c+=30+l*4+Math.pow(l,1.35)*.3}return Math.round(c*1.5)}
function upgradeItem(it,n){const cap=itemCap(it),old=it.il,nw=Math.min(cap,old+n);if(nw<=old)return false;
 const rb=(100+nw)/(100+old);it.b=Math.max(1,Math.round(it.b*rb));it.a=it.a.map(([k,v])=>{const f=Math.pow(rb,.6);return [k,AFX[k].p?Math.round(v*f*10)/10:Math.round(v*f)]});it.il=nw;it.up=(it.up||0)+(nw-old);return true}
function renderUpgrade(){let h=`<p class="muted say">„Bring mir deine Ausrüstung. Ich schmiede jede Stufe hinein, die das Metall verträgt.“</p><p class="muted">Gewöhnlich bis Stufe 100, magisch 200, selten 400, legendär 800. Sets und Ahnen-Gegenstände bis 1000.</p><div class="upl">`;
 const rows=[...EQS.filter(k=>H.eq[k]).map(k=>({it:H.eq[k],src:'eq:'+k})),...H.inv.map((it,i)=>({it,src:'inv:'+i})).filter(o=>o.it.r>=2)];
 for(const {it,src} of rows){const cap=itemCap(it),full=it.il>=cap;const c10=upCost(it.il,Math.min(10,cap-it.il)),cmax=upCost(it.il,cap-it.il);
  h+=`<div class="sc r${it.r}${it.anc?' anc':''}" data-usrc="${src}"><div class="cell r${it.r}"><img src="${iconFor(it)}" alt="">${src.startsWith('eq')?'<span class="eqm">E</span>':''}</div><div class="si"><b style="color:${RAR[it.r].c}">${esc(it.n)}</b>
   <div class="upbar"><i style="width:${Math.max(1,it.il/cap*100)}%"></i><span class="ul">Stufe ${it.il} von ${cap}</span><span class="ur">${Math.floor(it.il/cap*100)} %</span></div>
   <div class="row">${full?'<span class="muted">Maximal aufgewertet.</span>':`<button data-up="${src}" data-n="10" ${H.gold>=c10?'':'disabled'}>+${Math.min(10,cap-it.il)} · ${fmt(c10)} Gold</button><button data-up="${src}" data-n="100" ${H.gold>=upCost(it.il,Math.min(100,cap-it.il))?'':'disabled'}>+${Math.min(100,cap-it.il)} · ${fmt(upCost(it.il,Math.min(100,cap-it.il)))}</button><button data-up="${src}" data-n="${cap-it.il}" ${H.gold>=cmax?'':'disabled'}>Maximum · ${fmt(cmax)}</button>`}</div></div></div>`}
 return h+(rows.length?'':'<p class="muted">Lege Ausrüstung an oder trage seltene Gegenstände bei dir.</p>')+'</div>'}
function bindUpgrade(b){b.querySelectorAll('[data-usrc]').forEach(el=>{const it=srcItem(el.dataset.usrc);if(!it)return;el.onmouseenter=e=>showShopTip2(it,e);el.onmousemove=placeTip;el.onmouseleave=hideTip});
 b.querySelectorAll('[data-up]').forEach(el=>el.onclick=()=>{const it=srcItem(el.dataset.up);if(!it)return;const n=Math.min(+el.dataset.n,itemCap(it)-it.il),c=upCost(it.il,n);if(n<=0||H.gold<c)return;H.gold-=c;upgradeItem(it,n);compute();sfx('slam');merchSay('up','buy');later(.15,()=>sfx('legend'));impact(P.x,1.4,P.z,'fire',.8);msg(it.n+' auf Stufe '+it.il+' aufgewertet','#ffb060');hideTip();renderChar();renderShop();save()})}
function srcItem(src){const [a,b]=src.split(':');return a==='eq'?H.eq[b]:H.inv[+b]}
function showShopTip2(it,e){tip.innerHTML=itemHtml(it);tip.classList.remove('wide');tip.classList.remove('hidden');placeTip(e)}

function castSnd(s){if(!s)return;const el=(VX[s.id]||{}).el,t=s.t;if(t==='melee')sfx('swing');else if(t==='proj'){const p=(VX[s.id]||{}).p||'';sfx(/arrow|mark/.test(p)?'arrow':el==='fire'?'fire':'magic',{v:.6})}else if(t==='buff')sfx('magic');else if(t==='nova'||t==='ground'){const e=elSfx(el);sfx(e||'magic',{v:.8})}else if(t==='blink')sfx('magic')}
/* ================= v10: LOOT FILTER + GROUND LOOT ================= */
const LF={min:0,only:0,up:0,gold:1,pot:1,gem:1,v:1};try{Object.assign(LF,JSON.parse(localStorage.getItem('aschenkrone.lf')||'{}'))}catch(e){}LF.v=(LF.v||1)+1;
function lfSave(){LF.v++;try{localStorage.setItem('aschenkrone.lf',JSON.stringify(LF))}catch(e){}}
function lootShown(l){if(l.gold)return !!LF.gold;if(l.pot)return !!LF.pot;if(l.gem)return !!LF.gem;const it=l.it;if(!it)return true;
 if(LF.only)return !!(it.set||it.anc||it.r===5);if(it.r<LF.min&&!it.anc)return false;if(LF.up&&!(it.set||it.anc)&&cmpItem(it).score<=.002)return false;return true}
const lootCol=it=>it.anc?0xff3424:new THREE.Color(RAR[it.r].c).getHex();
function maybeAnc(it){if(it&&it.r===3&&!it.anc&&!it.set&&!it.chk){it.chk=1;if(R1()<.07+(ZONE.tier||0)*.03){boostItem(it,1.35);it.anc=1;it.n='Ahnen-'+it.n}}return it}
const BEAMG=new THREE.CylinderGeometry(1,1,1,12,1,true).translate(0,.5,0);
const BEAMTX=ctex(32,128,g=>{const gr=g.createLinearGradient(0,128,0,0);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,32,128);const h=g.createLinearGradient(0,0,32,0);h.addColorStop(0,'rgba(0,0,0,.6)');h.addColorStop(.5,'rgba(0,0,0,0)');h.addColorStop(1,'rgba(0,0,0,.6)');g.globalCompositeOperation='destination-out';g.fillStyle=h;g.fillRect(0,0,32,128)});
function bmat(col,op){return new THREE.MeshBasicMaterial({map:BEAMTX,color:col,transparent:true,opacity:op,blending:THREE.AdditiveBlending,toneMapped:false,depthWrite:false,side:THREE.DoubleSide})}
function dropItem(x,z,o){const sx=x,sz=z;if(!walk(x,z)){x=P.x;z=P.z}const g=new THREE.Group();g.position.set(sx,0,sz);
 if(o.it){maybeAnc(o.it);const it=o.it,col=lootCol(it),hi=it.r>=3||it.anc,top=it.anc||it.r===4;
  const m=itemModel(it);m.scale.setScalar(it.s==='weapon'?.62:.55);const hold=new THREE.Group();hold.add(m);if(it.s==='weapon')m.rotation.set(Math.PI/2-.15,0,R1()*6);else m.rotation.set(-.35,R1()*6,0);hold.position.y=.25;g.add(hold);o.spin=hold;o.by=.25;
  const gl=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:decalTex,color:col,transparent:true,opacity:hi?.75:it.r>=1?.4:.2,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));gl.rotation.x=-Math.PI/2;gl.position.y=.03;gl.scale.setScalar(hi?1.1:.7);g.add(gl);
  if(it.r>=1){const rn=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT.rune,color:col,transparent:true,opacity:hi?.8:.35,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));rn.rotation.x=-Math.PI/2;rn.position.y=.035;rn.scale.setScalar(hi?.75:.5);g.add(rn);o.rune=rn}
  if(it.r>=2||it.anc){const H0=top?16:hi?12:7;const core=new THREE.Mesh(BEAMG,bmat(0xffffff,top?.9:.7));core.scale.set(.05,H0,.05);const mid=new THREE.Mesh(BEAMG,bmat(col,.75));mid.scale.set(.14,H0,.14);const out=new THREE.Mesh(BEAMG,bmat(col,top?.32:.2));out.scale.set(hi?.55:.35,H0*.8,hi?.55:.35);g.add(core,mid,out);o.beams=[core,mid,out]}
  if(hi){o.lc=col;o.li=top?2.2:1.5;o.spark=top?14:7}
  o.lab=1}
 else if(o.pot){const m=new THREE.Group();mk(m,GEO.sph,M(0xd32f2f,'plain',{e:0x801010,ro:.1}),0,.2,0,.32,.36,.32);mk(m,cylG(.5,.5,1,8),M(0xd8d0c0,'plain',{ro:.1}),0,.42,0,.1,.12,.1);mk(m,cylG(.5,.5,1,8),M(0x6a4a2a,'wood'),0,.5,0,.08,.06,.08);g.add(m);addGlow(g,0xff3030,.8,0,.25,0);o.spin=m;o.by=0}
 else{const m=new THREE.Group();for(let k=0;k<7;k++)mk(m,cylG(.5,.5,1,14),M(0xffc83a,'gold',{e:0x553300}),(R1()-.5)*.5,.03+k*.03,(R1()-.5)*.5,.2,.04,.2,(R1()-.5)*.4,0,(R1()-.5)*.4);g.add(m);addGlow(g,0xffc040,.7,0,.15,0);o.spin=m;o.by=0}
 o.fly={sx,sz,t:0,dur:.5+R1()*.15,h:1.4+R1()*1.1};scene.add(g);loot.push(Object.assign({x,z,mesh:g,t:0},o))}
function lootTick(l,dt){l.t+=dt;const g=l.mesh;if(l.by===undefined)l.by=l.spin?l.spin.position.y:0;
 if(l.fly){const f=l.fly;f.t+=dt;const k=Math.min(1,f.t/f.dur);g.position.set(f.sx+(l.x-f.sx)*k,Math.sin(k*Math.PI)*f.h,f.sz+(l.z-f.sz)*k);if(l.spin)l.spin.rotation.x+=dt*14;
  if(k>=1){l.fly=null;g.position.set(l.x,0,l.z);if(l.spin)l.spin.rotation.x=0;const c=l.it?lootCol(l.it):l.gem?gemOf(l.gem).g.h:l.gold?0xffc040:0xff4040;emit({x:l.x,y:.2,z:l.z,col:c,n:l.it&&l.it.r>=3?16:6,spd:2.5,size:.25,life:.4,streak:1,tex:'spark',flat:1});
   const aud=lootShown(l);if(l.it&&(l.it.r>=3||l.it.anc)){flash(l.x,1,l.z,lootCol(l.it),3,8,.5);if(aud)sfx(l.it.r===5?'dmyth':l.it.r===4?'dset':l.it.anc?'danc':'dleg');shock(l.x,l.z,1.6,lootCol(l.it),.4)}else if(l.it){if(aud)sfx(l.it.r===2?'drare':l.it.r===1?'dmagic':'ditem')}else if(l.gold)sfx('coin');else if(l.gem)sfx('gem')}return false}
 if(l.lv!==LF.v){l.lv=LF.v;l.vis=lootShown(l)}g.visible=l.vis;if(!l.vis)return false;
 if(l.spin){l.spin.position.y=(l.by||0)+Math.sin(l.t*2.2)*.05;l.spin.rotation.y+=dt*.6}if(l.rune)l.rune.rotation.z+=dt*.5;
 if(l.beams){const p=.8+Math.sin(l.t*3)*.2;l.beams[1].material.opacity=.75*p;l.beams[2].scale.x=l.beams[2].scale.z=(l.it.r>=3||l.it.anc?.55:.35)*(.9+Math.sin(l.t*2)*.12)}
 if(l.spark&&R1()<dt*l.spark&&Math.abs(l.x-P.x)<30)emit({x:l.x+(R1()-.5)*.8,y:.2,z:l.z+(R1()-.5)*.8,col:0xffffff,col2:lootCol(l.it),n:1,spd:.3,size:.22,life:1.4,tex:'star',grav:-1.6});
 return true}
const LL2=[];for(let i=0;i<24;i++){const d=document.createElement('div');d.className='lootl';d.style.display='none';numsEl.appendChild(d);LL2.push(d)}
function updLootLabels(){for(const d of LL)d.style.display='none';let k=0;const near=loot.filter(l=>(l.it||l.gem)&&l.vis&&!l.fly&&Math.abs(l.x-P.x)<20&&Math.abs(l.z-P.z)<16).sort((a,b)=>((b.it?b.it.r+(b.it.anc?2:0):1)-(a.it?a.it.r+(a.it.anc?2:0):1)));
 for(const l of near){if(k>=LL2.length)break;const [sx,sy,v]=scr(l.x,.9,l.z);if(!v)continue;const d=LL2[k++];let t,cls;
  if(l.gem){t=gemName(l.gem);cls='lootl gm';d.style.color=gemOf(l.gem).g.c}else{const it=l.it;t=(cmpItem(it).score>.002?'▲ ':'')+it.n;cls='lootl r'+it.r+(it.anc?' anc':'');d.style.color=it.anc?'#ff6a50':RAR[it.r].c}
  if(d.textContent!==t)d.textContent=t;if(d.className!==cls)d.className=cls;d.style.display='block';d.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`}for(;k<LL2.length;k++)LL2[k].style.display='none'}
function renderLoot(){const b=$('lootBody');if(!b)return;const pre=[['Alles',{min:0,only:0}],['Ab Magisch',{min:1,only:0}],['Ab Selten',{min:2,only:0}],['Ab Legendär',{min:3,only:0}],['Nur Set und Ahnen',{only:1}]];
 const cur=LF.only?4:LF.min;b.innerHTML=`<p class="muted">Der Filter blendet Beute am Boden aus. Ausgeblendetes wird nicht aufgehoben.</p><div class="lfp">${pre.map(([n,o],i)=>`<button data-lf="${i}" class="${i===cur?'on':''}">${n}</button>`).join('')}</div>
 <div class="lfc"><label><input type="checkbox" data-lt="up" ${LF.up?'checked':''}> Nur Verbesserungen ▲ (Set und Ahnen immer)</label><label><input type="checkbox" data-lt="gold" ${LF.gold?'checked':''}> Gold zeigen</label><label><input type="checkbox" data-lt="pot" ${LF.pot?'checked':''}> Heiltränke zeigen</label><label><input type="checkbox" data-lt="gem" ${LF.gem?'checked':''}> Edelsteine zeigen</label></div>
 <h3 class="sub">Farben am Boden</h3><div class="lfl"><span style="color:${RAR[1].c}">Magisch</span><span style="color:${RAR[2].c}">Selten</span><span style="color:${RAR[3].c}">Legendär</span><span style="color:#3cff70">Set</span><span style="color:#ff5a40">Ahnen</span></div><p class="muted">Legendäre, Set- und Ahnen-Gegenstände leuchten mit hohen Lichtsäulen. Ahnen-Gegenstände sind seltene, um 35 % stärkere legendäre Gegenstände.</p>`;
 b.querySelectorAll('[data-lf]').forEach(el=>el.onclick=()=>{Object.assign(LF,pre[+el.dataset.lf][1]);lfSave();renderLoot();sfx('click')});
 b.querySelectorAll('[data-lt]').forEach(el=>el.onchange=()=>{LF[el.dataset.lt]=el.checked?1:0;lfSave()})}

/* ================= v10: D4 CONTROLS ================= */
function hovMon(){let b=null,bd=1e9;for(const m of mons){if(m.dying||(isClient()?m.pct<=0:m.hp<=0))continue;const d=Math.hypot(m.x-mouse.wx,m.z-mouse.wz);const r=1+m.size*.55;if(d<r&&d<bd){bd=d;b=m}}return b}
function basicRange(){const s=H&&skillDef(H.bar[0]);if(!s)return 2.5;return s.t==='melee'?s.rng*.8:s.t==='proj'?Math.min(13,(s.rng||14)*.8):2.5}
const HOVR=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT.ring,color:0xff3020,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));HOVR.rotation.x=-Math.PI/2;HOVR.visible=false;scene.add(HOVR);
const MVM=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT.ring,color:0xffd080,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));MVM.rotation.x=-Math.PI/2;scene.add(MVM);
function ctrlTick(dt,S){const alive=m=>m&&!m.dying&&(isClient()?m.pct>0:m.hp>0);const hm=playing&&!uiBlock()?hovMon():null;
 HOVR.visible=!!hm;if(hm){HOVR.position.set(hm.x,.05,hm.z);HOVR.scale.setScalar(.9+hm.size*.5+Math.sin(performance.now()/120)*.05)}R.domElement.style.cursor=hm?'crosshair':'default';
 MVM.material.opacity=Math.max(0,MVM.material.opacity-dt*2);MVM.scale.setScalar(.3+(1-MVM.material.opacity)*.5);
 if(!P.typing&&!uiBlock()&&mouse.l){if(keys.ShiftLeft||keys.ShiftRight){P.mt=null;P.tgt=null;tryCast(H.bar[0])}else if(hm&&(P.click||!alive(P.tgt))){P.tgt=hm;P.mt=null}else if(!hm&&(P.click||!alive(P.tgt))){P.tgt=null;P.mt={x:mouse.wx,z:mouse.wz};if(P.click){MVM.position.set(mouse.wx,.05,mouse.wz);MVM.material.opacity=.9}}}
 P.click=0;if(P.tgt&&!alive(P.tgt))P.tgt=null;if(!P.mt&&!P.tgt)return 0;
 let tx,tz,stop=.3;if(P.tgt){tx=P.tgt.x;tz=P.tgt.z;stop=basicRange()+P.tgt.size*.3}else{tx=P.mt.x;tz=P.mt.z}
 const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);
 if(d>stop){const spd=6.4*(1+S.move+buffV('move'))*(P.cast>0?.55:1)*ADM.speed*(P.mount?1.9:1);const ox=P.x,oz=P.z;moveEnt(P,dx/d*spd*dt,dz/d*spd*dt,.4);if(P.cast<=0)P.r=Math.atan2(dx,dz);if(Math.hypot(P.x-ox,P.z-oz)<spd*dt*.15){if(!P.tgt)P.mt=null}return 1}
 if(P.tgt){if(P.cast<=0){const wx=mouse.wx,wz=mouse.wz;mouse.wx=P.tgt.x;mouse.wz=P.tgt.z;tryCast(H.bar[0]);mouse.wx=wx;mouse.wz=wz;if(!mouse.l)P.tgt=null}}else P.mt=null;return 0}

/* ================= v10: EFFECTS ================= */
const _slashArc=slashArc;slashArc=function(x,z,ang,arc,r,col,o={}){const a=_slashArc(x,z,ang,arc,r,col,o);if(o.core===0)return a;
 _slashArc(x,z,ang,arc*.96,r-.05,0xffffff,Object.assign({},o,{w:(o.w||.9)*.32,core:0}));_slashArc(x,z,ang,arc*1.04,r+.25,col,Object.assign({},o,{w:(o.w||.9)*1.6,core:0,dur:(o.dur||.25)*1.4}));
 if(!o.vert&&r>1.2&&(o.sparks!==0)){const n=5,ts=ang-arc/2;for(let k=0;k<n;k++){const a2=ts+arc*(k+.5)/n,dl=(o.sweep||.1)*(k/n);later(dl,()=>emit({x:x+Math.sin(a2)*r,y:(o.y??1.05),z:z+Math.cos(a2)*r,col:0xffffff,col2:col,n:2,dir:[Math.cos(a2),.2,-Math.sin(a2)],jit:.6,spd:5,size:.22,life:.22,streak:1,tex:'spark'}))}}return a};
FXT.boltT=ctex(16,64,g=>{const gr=g.createLinearGradient(0,0,16,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.42,'rgba(255,255,255,.5)');gr.addColorStop(.5,'rgba(255,255,255,1)');gr.addColorStop(.58,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,16,64)});
const BOLTG=new THREE.PlaneGeometry(1,1).translate(0,.5,0);
function boltSeg(grp,a,b,w,col){const d=new THREE.Vector3().subVectors(b,a),L=d.length();if(L<.01)return;const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
 for(const [c,ww,op] of [[col,w*3.2,.55],[0xffffff,w,1]])for(const rot of [0,Math.PI/2]){const m=new THREE.Mesh(BOLTG,new THREE.MeshBasicMaterial({map:FXT.boltT,color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));m.position.copy(a);m.quaternion.copy(q);m.rotateY(rot);m.scale.set(ww,L,1);grp.add(m)}}
boltFx=function(pts,col){const grp=new THREE.Group();scene.add(grp);const P3=(x,z,y)=>new THREE.Vector3(x,y,z);
 for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];let prev=P3(a[0],a[1],1.2);const N=7;for(let k=1;k<=N;k++){const f=k/N,j=k<N?1:0;const nx=a[0]+(b[0]-a[0])*f+(R1()-.5)*.8*j,nz=a[1]+(b[1]-a[1])*f+(R1()-.5)*.8*j,ny=1.2+(R1()-.5)*.6*j;const cur=P3(nx,nz,ny);boltSeg(grp,prev,cur,.09,col);
   if(j&&R1()<.35){const br=P3(nx+(R1()-.5)*1.6,nz+(R1()-.5)*1.6,ny+(R1()-.5)*.8);boltSeg(grp,cur,br,.05,col)}prev=cur}}
 for(const p of pts){flash(p[0],1.2,p[1],col,2,7,.15);emit({x:p[0],y:1.2,z:p[1],col:0xffffff,col2:col,n:6,spd:5,size:.25,life:.2,streak:1,tex:'spark'})}sfx('zap');
 let t=0;const fade=()=>{t+=.016;grp.children.forEach(m=>m.material.opacity*=.82);if(t<.22)requestAnimationFrame(fade);else{scene.remove(grp);grp.children.forEach(m=>m.material.dispose())}};requestAnimationFrame(fade)};
const _boom=boom;boom=function(x,z,r,el,col){_boom(x,z,r,el,col);if(el==='fire'){emit({x,y:.8,z,col:0xfff0c0,col2:0xff3000,n:6,spd:2*r,size:r*.9,life:.5,tex:'flame2',grow:.8,up:1.5});
 emit({x,y:1.2,z,col:0x3a2a20,col2:0x0a0806,n:5,add:false,spd:1.2,size:r*.8,life:1.8,tex:'smoke',grow:1.4,grav:-2.4,alpha:.6});emit({x,y:.6,z,col:0xffe0a0,col2:0xff3a00,n:24,spd:9,size:.22,life:.9,streak:1,tex:'ember',grav:5,up:1.2});
 decal(x,z,r*1.1,'crackW',0xff6020,1.3,{add:1,op:.9});decal(x,z,.4,'burst',0xffa040,.45,{add:1,grow:r*2.5,op:.9});flash(x,1.5,z,0xff7a30,4,r*4,.35);gfxPulse(.35)}
 else{decal(x,z,.4,'burst',col||0xffffff,.4,{add:1,grow:r*2.2,op:.85});gfxPulse(.2)}};
let GPU=0;function gfxPulse(v){GPU=Math.max(GPU,v)}
function castCircle(s){if(!s)return;const t=s.t,el=(VX[s.id]||{}).el;if(!(t==='nova'||t==='ground'||t==='buff'||t==='blink'||(t==='proj'&&!/arrow|mark/.test((VX[s.id]||{}).p||''))))return;
 const col=s.col||0xffffff;decal(P.x,P.z,t==='proj'?1.1:1.7,'rune',col,.55,{add:1,spin:3,op:.85,fin:.2});decal(P.x,P.z,.3,'ring',col,.35,{add:1,grow:6,op:.8,fin:.02});emit({x:P.x,y:.15,z:P.z,col:0xffffff,col2:col,n:10,spd:1.5,size:.25,life:.6,tex:'star',grav:-2,r:1.2})}

/* ================= v11: SKILL GATES (Diablo 4 style) ================= */
const GATE={basic:0,core:2,skill:6,def:10,ult:16,spec:0};
function skLock(b){const st=H.sk[b.id];if(st&&st.r)return '';const lv=(b.req&&b.req.lvl)||KREQ[b.k];if(H.lvl<lv)return 'Ab Stufe '+lv;const need=b.req&&b.req.pts!=null?b.req.pts:GATE[b.k];const sp=spentSk();if(sp<need)return `Braucht ${need} vergebene Punkte (du hast ${sp})`;return ''}
{const b2=CLS.barb.skills.find(s=>s.id==='b2');Object.assign(b2,{t:'channel',m:.5,r:3.8,tick:.22,cost:10,drain:20,mvs:.8,req:{lvl:5,pts:4},d:'Halte die Taste gedrückt. Du wirbelst durch die Gegner, triffst alles im Umkreis und läufst dabei zum Mauszeiger. Kostet laufend Wut.'});delete b2.dur;delete b2.fx;delete b2.mv;delete b2.spin;
 const i=CLS.barb.skills.indexOf(b2),b3=CLS.barb.skills.find(s=>s.id==='b3');CLS.barb.skills.splice(i,1);CLS.barb.skills.splice(CLS.barb.skills.indexOf(b3)+1,0,b2)}

/* ================= v11: POSES ================= */
const _q1=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_Y=new THREE.Vector3(0,1,0);
function aimBone(b,dirW,w=1){if(!b||!b.parent)return;b.updateMatrixWorld(true);b.getWorldQuaternion(_q1);const cur=_Y.clone().applyQuaternion(_q1);const dq=new THREE.Quaternion().setFromUnitVectors(cur,dirW.clone().normalize());const nw=dq.multiply(_q1);b.parent.getWorldQuaternion(_q2);const loc=_q2.invert().multiply(nw);b.quaternion.slerp(loc,w);b.updateMatrixWorld(true)}
function poseHero(r,mode,w=1){if(!r||!r.gl||w<=0)return;const bn=r.bones||(r.bones={});const B=n=>bn[n]!==undefined?bn[n]:(bn[n]=r.m.getObjectByName(n)||null);r.root.updateMatrixWorld(true);const rq=r.root.getWorldQuaternion(new THREE.Quaternion());const L=(x,y,z)=>new THREE.Vector3(x,y,z).applyQuaternion(rq);
 if(mode==='spin'){aimBone(B('RightArm'),L(-1,-.05,.45),w);aimBone(B('RightForeArm'),L(-.85,.05,.7),w);aimBone(B('LeftArm'),L(1,-.2,.2),w);aimBone(B('LeftForeArm'),L(1,-.1,.35),w);aimBone(B('Spine1'),L(0,1,.12),w*.6)}
 else if(mode==='cast'){aimBone(B('RightArm'),L(-.3,.15,1),w);aimBone(B('RightForeArm'),L(-.1,.35,1),w);aimBone(B('LeftArm'),L(.3,.15,1),w);aimBone(B('LeftForeArm'),L(.1,.35,1),w)}
 else if(mode==='raise'){aimBone(B('RightArm'),L(-.35,1,.25),w);aimBone(B('RightForeArm'),L(-.15,1,.2),w);aimBone(B('LeftArm'),L(.35,1,.25),w);aimBone(B('LeftForeArm'),L(.15,1,.2),w)}
 else if(mode==='ride'){for(const s of [1,-1]){const n=s>0?'Left':'Right';aimBone(B(n+'UpLeg'),L(s*.42,-.45,.78),w);aimBone(B(n+'Leg'),L(s*.2,-1,-.05),w);aimBone(B(n+'Foot'),L(s*.1,-.2,1),w)}aimBone(B('RightArm'),L(-.25,-1,.25),w);aimBone(B('RightForeArm'),L(-.05,-.35,1),w);aimBone(B('LeftArm'),L(.25,-1,.25),w);aimBone(B('LeftForeArm'),L(.05,-.35,1),w)}}

/* ================= v11: WHIRLWIND (channel) ================= */
const CHRING=ctex(256,256,g=>{g.translate(128,128);g.globalCompositeOperation='lighter';for(let k=0;k<5;k++){g.save();g.rotate(k/5*6.283);const gr=g.createLinearGradient(0,-110,0,-60);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,.8)');g.strokeStyle=gr;g.lineWidth=9;g.beginPath();g.arc(0,0,96,-1.6,-.4);g.stroke();g.lineWidth=3;g.beginPath();g.arc(0,0,78,-1.5,-.6);g.stroke();g.restore()}
 const rg=g.createRadialGradient(0,0,40,0,0,120);rg.addColorStop(0,'rgba(255,255,255,0)');rg.addColorStop(.7,'rgba(255,255,255,.18)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(-128,-128,256,256)});
function chanStart(id,src){if(P.chan||P.dead||P.dash||P.dodgeT>0||!H.sk[id])return;const s=eff(id);if(s.k==='spec'&&s.spec!==H.spec)return;if(P.res<(s.cost||0)){if(!P.noResT){msg('Nicht genug '+CLS[H.cls].res+'.','#aaa');P.noResT=1.5}return}
 if(P.mount)dismount();P.res-=s.cost||0;const ring=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:CHRING,color:s.col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));ring.rotation.x=-Math.PI/2;scene.add(ring);
 P.chan={id,s,src:src||'mouse',t:0,nt:0,snd:0,a:P.model?P.model.root.rotation.y:0,ring,tr:[new Trail(s.col,.55,18),new Trail(0xfff0d0,.2,14),new Trail(s.col,.45,18)]};P.mt=null;P.tgt=null;sfx('whirl');shock(P.x,P.z,2.4,s.col,.35)}
function chanEnd(){const c=P.chan;if(!c)return;c.tr.forEach(t=>t.kill());scene.remove(c.ring);c.ring.material.dispose();P.chan=null;emit({x:P.x,y:.4,z:P.z,col:0x8a7a68,n:6,add:false,tex:'smoke',spd:3,size:1.2,life:.6,grow:1,alpha:.35,flat:1})}
function chanTick(dt){const c=P.chan;if(!c)return false;const s=c.s;const held=c.src==='mouse'?mouse.l:!!keys[c.src];
 if(!held||P.dead||P.res<=0||P.dash){chanEnd();return false}
 c.t+=dt;P.res=Math.max(0,P.res-(s.drain||20)*dt*((H.sk[c.id]||{}).e?.85:1));P.cast=0;P.atk=0;const S=STATS,R=s.r*(1+(S.radius||0));
 let mv=0;const dx=mouse.wx-P.x,dz=mouse.wz-P.z,d=Math.hypot(dx,dz);if(d>.9&&!uiBlock()){const spd=6.4*(1+S.move+buffV('move'))*(s.mvs||.8)*ADM.speed*(P.mount?1.9:1);moveEnt(P,dx/d*spd*dt,dz/d*spd*dt,.4);mv=1;P.r=Math.atan2(dx,dz)}
 c.nt-=dt;if(c.nt<=0){c.nt=s.tick/(1+S.aspd+buffV('aspd'));for(const m of monsNear(P.x,P.z,R))hitMon(m,s,s.m);const a=c.a+R1()*6.28;slashArc(P.x,P.z,a,2.6,R*.82,s.col,{w:.75,dur:.2,sweep:.05,y:.85+R1()*.45,sparks:0})}
 c.a+=dt*(15+Math.min(6,c.t*4));const lean=.12;
 for(let k=0;k<2;k++){const a=c.a+k*Math.PI,rr=R*.5;c.tr[k*2].push(P.x+Math.sin(a)*rr,1.05+Math.sin(c.t*5+k*2)*.14,P.z+Math.cos(a)*rr)}
 if(P.model&&P.model.rh){const v=new THREE.Vector3();P.model.rh.getWorldPosition(v);c.tr[1].push(v.x,v.y,v.z)}
 c.ring.position.set(P.x,.06,P.z);c.ring.rotation.z=-c.a*.6;c.ring.scale.setScalar(R*.95);c.ring.material.opacity=Math.min(.75,c.t*4);
 if(R1()<dt*30)emit({x:P.x+(R1()-.5)*R,y:.15,z:P.z+(R1()-.5)*R,col:0x8a7a66,col2:0x4a4036,n:1,add:false,tex:'smoke',spd:2,size:.9,life:.55,grow:1.2,alpha:.32,swirl:7});
 if(R1()<dt*20)emit({x:P.x,y:1,z:P.z,col:0xffffff,col2:s.col,n:1,spd:7,size:.22,life:.25,streak:1,tex:'spark',flat:1,r:R*.4});
 c.snd-=dt;if(c.snd<=0){c.snd=.4;sfx('whirl')}return mv?2:1}

/* ================= v11: MOUNT ================= */
function makeHorse(coat){const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);const cm=M(coat,'leather',{ro:.55}),dk=M(0x15100c,'leather',{ro:.5}),mn=M(coat===0xd8d0c4?0x9a948c:0x0c0806,'cloth',{ro:1}),hoof=M(0x1a1410,'bone',{ro:.6});
 const S=(p,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,m=cm)=>mk(p,GEO.sph,m,x,y,z,sx,sy,sz,rx,ry,rz);
 S(inner,0,1.38,0,.88,.82,1.9);S(inner,0,1.36,.72,.84,.86,.95);S(inner,0,1.44,-.72,.88,.86,1);S(inner,0,1.18,0,.7,.4,1.3);
 const neck=new THREE.Group();neck.position.set(0,1.58,.95);neck.rotation.x=.7;inner.add(neck);mk(neck,cylG(.62,1,1,10),cm,0,.42,0,.38,.95,.5);
 const head=new THREE.Group();head.position.set(0,.86,0);head.rotation.x=1.55;neck.add(head);S(head,0,.12,0,.32,.36,.42);mk(head,cylG(.7,1,1,10),cm,0,.42,.02,.26,.6,.32,0,0,0);S(head,0,.72,.05,.22,.2,.28,0,0,0,dk);
 for(const s of [-1,1]){mk(head,coneG(.5,1,5),cm,s*.09,-.05,-.13,.08,.2,.06,-.4,0,s*.25);S(head,s*.14,.18,.06,.05,.06,.05,0,0,0,M(0x050505,'plain',{ro:.05}));mk(head,GEO.box,M(0x3a2414,'leather'),s*.15,.4,.08,.015,.55,.03)}
 for(let k=0;k<9;k++)mk(neck,GEO.box,mn,0,.05+k*.1,-.2,.06,.14,.16+(k%2)*.04,.2,0,0);mk(head,GEO.box,mn,0,-.05,-.12,.07,.16,.12);
 const tail=new THREE.Group();tail.position.set(0,1.62,-1.55);tail.rotation.x=.5;inner.add(tail);for(let k=0;k<4;k++)mk(tail,coneG(.5,1,6),mn,(k-1.5)*.04,-.45,0,.14,.95,.1,Math.PI,0,(k-1.5)*.08);
 const legs=[];for(const [x,z,ph] of [[-.27,.78,0],[.27,.78,.5],[-.27,-.78,.25],[.27,-.78,.75]]){const u=new THREE.Group();u.position.set(x,1.12,z);inner.add(u);mk(u,cylG(.7,1,1,8),cm,0,-.3,0,.17,.62,.2);const l=new THREE.Group();l.position.y=-.6;u.add(l);S(l,0,0,0,.13,.13,.13);mk(l,cylG(.85,1,1,8),cm,0,-.26,0,.09,.52,.09);mk(l,cylG(1,.8,1,8),hoof,0,-.55,0,.11,.1,.11);legs.push({u,l,ph,front:z>0})}
 const sad=new THREE.Group();sad.position.set(0,1.8,-.02);inner.add(sad);const col=new THREE.Color(H?CLS[H.cls].rc:'#7a1a10').multiplyScalar(.55).getHex();
 mk(sad,GEO.box,M(col,'cloth',{side:1}),0,-.04,0,.98,.04,1.05);mk(sad,GEO.box,M(0xc9a040,'gold'),0,-.04,.53,.99,.05,.03);mk(sad,capG(.5,Math.PI/2),M(0x4a2414,'leather',{ro:.4}),0,0,0,.5,.18,.72);mk(sad,GEO.box,M(0x3a1a0c,'leather'),0,.1,.3,.12,.16,.08);mk(sad,GEO.box,M(0x3a1a0c,'leather'),0,.1,-.33,.4,.12,.06);
 for(const s of [-1,1]){mk(sad,GEO.box,M(0x2a1a10,'leather'),s*.46,-.35,0,.02,.6,.04);mk(sad,torG(.5,.18),M(0x8a8a90,'metal'),s*.46,-.68,0,.12,.12,.12,0,Math.PI/2,0)}

 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return {g,inner,legs,neck,head,tail,t:0}}
function animHorse(h,dt,spd){h.t+=dt*(spd>.1?1:0)*(6+spd*.9);h.it=(h.it||0)+dt;const gal=Math.min(1,spd/6);const ph=h.t;
 for(const L of h.legs){const a=(ph+L.ph*6.283);L.u.rotation.x=Math.sin(a)*.75*gal+(1-gal)*Math.sin(h.it*.8+L.ph)*.02;L.l.rotation.x=Math.max(0,Math.sin(a+(L.front?-1:1)*.9))*(L.front?-1.2:1.1)*gal}
 h.inner.position.y=Math.abs(Math.sin(ph*1))*.12*gal+Math.sin(h.it*1.6)*.01;h.inner.rotation.x=Math.sin(ph)*.06*gal;h.neck.rotation.x=.7+Math.sin(ph+.6)*.12*gal+Math.sin(h.it*.7)*.03;h.tail.rotation.x=.5+gal*.5+Math.sin(h.it*2.3)*.08;h.tail.rotation.z=Math.sin(h.it*1.7)*.15}
const RIDEY=.86;
function mountOk(){return ZONE.type==='town'||ZONE.type==='raid'}
function toggleMount(){if(!playing||P.dead)return;if(P.mount){dismount();return}if(!mountOk()){msg('Dein Pferd kann nicht in die Gewölbe.','#aaa');return}if(P.chan)chanEnd();
 const h=makeHorse(lookVal(H.look,'horse')||0x3a2414);h.g.position.set(P.x,0,P.z);h.g.rotation.y=P.model?P.model.root.rotation.y:0;scene.add(h.g);P.mount=h;P.mt=null;
 emit({x:P.x,y:1,z:P.z,col:0x8a7a6a,n:14,add:false,tex:'smoke',spd:3,size:1.4,life:.8,grow:1,alpha:.5});impact(P.x,1.2,P.z,'holy',.6);sfx('neigh');msg('Aufgesessen','#e0c080')}
function dismount(){const h=P.mount;if(!h)return;scene.remove(h.g);P.mount=null;if(P.model)P.model.root.position.y=0;emit({x:P.x,y:.8,z:P.z,col:0x8a7a6a,n:8,add:false,tex:'smoke',spd:2,size:1.1,life:.6,grow:1,alpha:.45})}
function mountTick(dt,mv){const h=P.mount;if(!h||!P.model)return;if(!mountOk()){dismount();return}h.g.position.set(P.x,0,P.z);let da=P.model.root.rotation.y-h.g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));h.g.rotation.y+=da*Math.min(1,dt*10);P.model.root.rotation.y=h.g.rotation.y;
 const sp=mv?6.4*1.9:0;animHorse(h,dt,sp);P.model.root.position.y=RIDEY+h.inner.position.y;h.hs=(h.hs||0)-dt;if(mv&&h.hs<=0){h.hs=.16;sfx('hoof')}}

/* ================= v11: TOWN ================= */
const ROADTX=(()=>{const S=512,c=cv(S),x=c.getContext('2d'),r=rng(311);x.fillStyle='#3a3430';x.fillRect(0,0,S,S);for(let row=0;row<16;row++){let px=-(row%2)*16;while(px<S){const w=26+r()*18,h=28;const y=row*32+2,gx=px+2;const l=60+r()*40|0;x.fillStyle=`rgb(${l+20},${l+12},${l})`;x.beginPath();x.moveTo(gx+5,y);x.lineTo(gx+w-5,y);x.quadraticCurveTo(gx+w,y,gx+w,y+5);x.lineTo(gx+w,y+h-5);x.quadraticCurveTo(gx+w,y+h,gx+w-5,y+h);x.lineTo(gx+5,y+h);x.quadraticCurveTo(gx,y+h,gx,y+h-5);x.lineTo(gx,y+5);x.quadraticCurveTo(gx,y,gx+5,y);x.fill();
 const gr=x.createLinearGradient(gx,y,gx,y+h);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=gr;x.fill();px+=w+3}}for(let k=0;k<1200;k++){x.fillStyle=`rgba(${r()*40|0},${r()*30|0},${r()*20|0},.3)`;x.fillRect(r()*S,r()*S,2,2)}return {map:toTex(c,true,1),bump:toTex(c,false,1)}})();
const BANT=ctex(64,160,g=>{g.fillStyle='#6a0c0a';g.beginPath();g.moveTo(0,0);g.lineTo(64,0);g.lineTo(64,140);g.lineTo(32,160);g.lineTo(0,140);g.fill();g.strokeStyle='#d8a848';g.lineWidth=3;g.strokeRect(4,4,56,132);g.fillStyle='#e8b850';g.beginPath();g.moveTo(14,80);g.lineTo(12,48);g.lineTo(23,62);g.lineTo(32,40);g.lineTo(41,62);g.lineTo(52,48);g.lineTo(50,80);g.closePath();g.fill();g.fillRect(14,82,36,6)});
function roadStrip(x0,z0,x1,z1,w){const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz);const t=ROADTX.map.clone(),b=ROADTX.bump.clone();t.needsUpdate=b.needsUpdate=true;t.repeat.set(w/4,L/4);b.repeat.copy(t.repeat);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,L),new THREE.MeshStandardMaterial({map:t,bumpMap:b,bumpScale:.06,roughness:.85,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(dx,dz);m.position.set((x0+x1)/2,.012,(z0+z1)/2);m.receiveShadow=true;zoneGroup.add(m);
 for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.PlaneGeometry(.35,L),new THREE.MeshStandardMaterial({color:0x5a524a,roughness:.9,polygonOffset:true,polygonOffsetFactor:-3}));e.rotation.copy(m.rotation);const nx=Math.cos(Math.atan2(dx,dz))*s*(w/2),nz=-Math.sin(Math.atan2(dx,dz))*s*(w/2);e.position.set(m.position.x+nx,.016,m.position.z+nz);e.receiveShadow=true;zoneGroup.add(e)}}
function bldg(x,z,ry,o){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;zoneGroup.add(g);const w=o.w||4,d=o.d||3.6,h=o.h||2.6,fl=o.fl||1;
 const pm=new THREE.MeshStandardMaterial({map:WT.plaster,color:o.pc||0xe0d4c0,roughness:.92,bumpMap:WT.plaster,bumpScale:.03}),rm=new THREE.MeshStandardMaterial({map:WT.roof,color:o.rc||0xffffff,roughness:.85,bumpMap:WT.roof,bumpScale:.06}),tb=M(0x2a1a10,'wood'),st=wmat('wall',{c:0x8a8078,bs:.05});
 mk(g,GEO.box,st,0,.35,0,w+.2,.7,d+.2);const H2=h*fl;mk(g,GEO.box,pm,0,.7+H2/2,0,w,H2,d);
 for(let f=0;f<fl;f++){const y0=.7+f*h;for(const [sx,sz,lw,ld] of [[0,d/2+.02,w,0],[0,-d/2-.02,w,0],[w/2+.02,0,0,d],[-w/2-.02,0,0,d]]){const n=Math.max(2,Math.round((lw||ld)/.9));for(let k=0;k<=n;k++){const t=-.5+k/n;mk(g,GEO.box,tb,sx+(lw?t*lw:0),y0+h/2,sz+(ld?t*ld:0),lw?.12:.08,h,ld?.12:.08)}
   mk(g,GEO.box,tb,sx,y0+.06,sz,lw?lw:.1,.12,ld?ld:.1);mk(g,GEO.box,tb,sx,y0+h-.06,sz,lw?lw:.1,.12,ld?ld:.1);if(lw){mk(g,GEO.box,tb,sx-lw*.32,y0+h/2,sz,.08,h*1.1,.08,0,0,.75);mk(g,GEO.box,tb,sx+lw*.32,y0+h/2,sz,.08,h*1.1,.08,0,0,-.75)}}}
 const RH=w*.42;const roof=mk(g,geo('rf'+w+d,()=>{const s=new THREE.Shape();s.moveTo(-w/2-.4,0);s.lineTo(0,RH);s.lineTo(w/2+.4,0);s.lineTo(-w/2-.4,0);return new THREE.ExtrudeGeometry(s,{depth:d+.6,bevelEnabled:false})}),rm,0,.7+H2,-d/2-.3);
 mk(g,GEO.box,tb,0,.7+H2+RH,0,.16,.16,d+.7);for(const s of [-1,1]){const a=Math.atan2(RH,w/2+.4);mk(g,GEO.box,tb,s*(w/4+.2),.7+H2+RH/2,d/2+.31,Math.hypot(RH,w/2+.4),.14,.06,0,0,-s*a)}
 if(o.chim!==0){mk(g,GEO.box,st,w*.25,.7+H2+RH*.7,-d*.2,.55,RH*1.3,.55);const sp=new THREE.Vector3(w*.25,.7+H2+RH*1.4,-d*.2).applyEuler(g.rotation).add(g.position);(MAPREF.smoke||(MAPREF.smoke=[])).push([sp.x,sp.y,sp.z])}
 mk(g,GEO.box,M(0x3a2414,'wood'),0,1.55,d/2+.03,1,1.7,.06);mk(g,GEO.box,tb,0,2.45,d/2+.05,1.3,.12,.1);mk(g,GEO.sph,M(0xb08a3a,'gold'),.33,1.5,d/2+.08,.07,.07,.04);
 for(let f=0;f<fl;f++)for(const s of (f?[-1,0,1]:[-1,1])){const wx=s*w*.32,wy=1.75+f*h+(f?.1:0);if(!f&&Math.abs(wx)<.8)continue;mk(g,GEO.box,M(0xffb060,'plain',{e:0xff9a40,ei:1.7}),wx,wy,d/2+.02,.6,.6,.03);mk(g,GEO.box,tb,wx,wy,d/2+.05,.07,.66,.04);mk(g,GEO.box,tb,wx,wy,d/2+.05,.66,.07,.04);
  for(const q of [-1,1])mk(g,GEO.box,M(0x4a2a18,'wood'),wx+q*.45,wy,d/2+.08,.28,.66,.04,0,q*.3,0);if(R1()<.6){mk(g,GEO.box,tb,wx,wy-.42,d/2+.16,.72,.14,.22);for(let k=0;k<4;k++)mk(g,GEO.sph,M([0xd03040,0xffd040,0xc060ff,0xff8040][k],'plain',{ro:.8}),wx-.27+k*.18,wy-.3,d/2+.18,.08,.07,.08)}}
 const lp=new THREE.Vector3(.8,2.2,d/2+.3);mk(g,GEO.box,M(0x2a2420,'metal'),lp.x,lp.y,lp.z,.18,.26,.18);mk(g,GEO.box,M(0xffc070,'plain',{e:0xffa040,ei:2.2}),lp.x,lp.y,lp.z,.13,.2,.13);const wl=lp.clone().applyEuler(g.rotation).add(g.position);torches.push({x:wl.x,z:wl.z,y:2.2,f:addGlow(zoneGroup,0xffa050,.8,wl.x,2.2,wl.z),s:.8,ph:R1()*6,house:1});
 if(o.sign){const sg=new THREE.Group();sg.position.set(-w/2+.3,2.6,d/2+.6);g.add(sg);mk(sg,GEO.box,tb,0,0,-.3,.06,.06,.7);mk(sg,GEO.box,M(0x5a3a1e,'wood'),0,-.4,0,.06,.6,.8);mk(sg,cylG(.5,.5,1,10),M(0xc9a040,'gold'),.04,-.4,0,.06,.02,.3,0,0,Math.PI/2)}
 g.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});
 const W=MAPREF.W;const r2=Math.max(w,d)/2+.4;for(let a=-r2;a<=r2;a+=T/2)for(let b=-r2;b<=r2;b+=T/2){const p=new THREE.Vector3(a,0,b);if(Math.abs(a)>w/2+.3||Math.abs(b)>d/2+.3)continue;p.applyEuler(g.rotation).add(g.position);const i=Math.floor(p.x/T),j=Math.floor(p.z/T);if(MAPREF.g[j*W+i]===0)MAPREF.g[j*W+i]=3}return g}
let MAPREF=null,townNpc=[];
function chapel(x,z,ry){const g=bldg(x,z,ry,{w:5,d:7,h:4.4,chim:0,pc:0xcfc6b8,rc:0x8a8a9a});const st=wmat('wall',{c:0x9a9088,bs:.05}),rm=new THREE.MeshStandardMaterial({map:WT.roof,color:0x8a8a9a,roughness:.85});
 const tw=new THREE.Group();tw.position.set(0,0,-3.2);g.add(tw);mk(tw,GEO.box,st,0,4,0,2.2,8,2.2);mk(tw,coneG(.5,1,4),rm,0,9.4,0,2.6,3.2,2.6,0,Math.PI/4,0);mk(tw,cylG(.5,.5,1,6),M(0xc9a040,'gold'),0,11.2,0,.06,.6,.06);mk(tw,GEO.box,M(0xc9a040,'gold'),0,11.3,0,.36,.06,.06);
 for(const s of [-1,1])for(const q of [0,1]){const a=q*Math.PI/2;mk(tw,GEO.box,M(0x0a0806,'plain'),Math.sin(a)*1.11*s,6.6,Math.cos(a)*1.11*s,q?.05:.7,1.1,q?.7:.05)}
 const rw=mk(g,cylG(.5,.5,1,20),M(0xff8a40,'plain',{e:0xd04a20,ei:2.2}),0,4.4,3.52,1.2,.05,1.2,Math.PI/2,0,0);mk(g,torG(.5,.1),M(0x5a5048,'bone'),0,4.4,3.54,1.3,1.3,1.3);addGlow(g,0xff8040,2.2,0,4.4,3.9);
 g.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}})}
function stable(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;zoneGroup.add(g);const tb=M(0x3a2414,'wood'),rm=new THREE.MeshStandardMaterial({map:WT.roof,roughness:.85});
 for(const [a,b] of [[-2.6,-1.4],[2.6,-1.4],[-2.6,1.4],[2.6,1.4],[0,-1.4],[0,1.4]])mk(g,cylG(.5,.5,1,6),tb,a,1.4,b,.16,2.8,.16);mk(g,GEO.box,rm,0,2.95,0,6,.12,3.6,.12,0,0);mk(g,GEO.box,M(0x4a2a18,'wood'),0,1.1,-1.45,5.4,2.2,.1);
 for(const s of [-1,1])mk(g,GEO.box,tb,s*1.3,.55,1.6,2.4,.08,.08);for(let k=0;k<4;k++)mk(g,cylG(.5,.5,1,12),M(0xc8a858,'cloth',{ro:1}),-1.8+k*.55,.35,-.6+(k%2)*.4,.6,.7,.6,0,0,Math.PI/2);mk(g,GEO.box,M(0x5a3a22,'wood'),1.5,.3,-.5,1.4,.5,.5);mk(g,GEO.box,M(0x1a2a3a,'plain',{ro:.1}),1.5,.52,-.5,1.3,.05,.4);
 const h=makeHorse(0x5a3a22);h.g.position.set(.6,0,.2);h.g.rotation.y=Math.PI/2;h.g.scale.setScalar(.95);h.g.userData.dyn=1;g.add(h.g);townNpc.push({horse:h});g.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});
 const W=MAPREF.W;for(let a=-3;a<=3;a+=1)for(let b=-1.6;b<=1.6;b+=1){const p=new THREE.Vector3(a,0,b).applyEuler(g.rotation).add(g.position);const i=Math.floor(p.x/T),j=Math.floor(p.z/T);if(MAPREF.g[j*W+i]===0)MAPREF.g[j*W+i]=3}}
function tower(x,z,h=8,r=1.6){const st=wmat('wall',{c:0x8a8078,bs:.05});const g=new THREE.Group();g.position.set(x,0,z);zoneGroup.add(g);mk(g,cylG(.5,.55,1,14),st,0,h/2,0,r*2,h,r*2);mk(g,cylG(.5,.5,1,14),st,0,h+.2,0,r*2.3,.4,r*2.3);
 for(let k=0;k<10;k++){const a=k/10*6.283;mk(g,GEO.box,st,Math.cos(a)*r*1.05,h+.75,Math.sin(a)*r*1.05,.5,.7,.5,0,-a,0)}mk(g,coneG(.5,1,14),new THREE.MeshStandardMaterial({map:WT.roof,color:0x9a4a3a,roughness:.85}),0,h+2.6,0,r*2.4,3.2,r*2.4);
 const bn=mk(g,GEO.box,new THREE.MeshStandardMaterial({map:BANT,side:THREE.DoubleSide,roughness:.9,transparent:true,alphaTest:.5}),0,h-1.6,r*1.02,.9,2.2,.02);for(let k=0;k<3;k++){const a=k*2.1+.5;mk(g,GEO.box,M(0xffb060,'plain',{e:0xff9a40,ei:1.5}),Math.cos(a)*r*1.01,h*.6,Math.sin(a)*r*1.01,.25,.5,.25,0,-a,0)}
 g.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});return g}
function lanternString(a,b,n=9){const g=new THREE.Group();zoneGroup.add(g);const pts=[];for(let k=0;k<=24;k++){const f=k/24;pts.push(new THREE.Vector3(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-Math.sin(f*Math.PI)*.8,a[2]+(b[2]-a[2])*f))}
 const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x1a120c}));g.add(ln);for(let k=1;k<n;k++){const p=pts[Math.round(k/n*24)];const c=[0xffb050,0xff6a3a,0xffd870][k%3];mk(g,GEO.sph,M(c,'plain',{e:c,ei:2.4}),p.x,p.y-.14,p.z,.16,.2,.16);addGlow(g,c,.6,p.x,p.y-.14,p.z)}}
function townExtras(map){MAPREF=map;townNpc=[];const fx=tc(map.fire.cx),fz=tc(map.fire.cy),W=map.W,r=rng(909);
 // roads and plaza
 roadStrip(fx,8,fx,60,4.2);roadStrip(10,fz,60,fz,3.6);roadStrip(fx,fz-22,49,15,2.6);roadStrip(20,21,fx,21,2.4);roadStrip(fx,28,52,28,2.4);roadStrip(fx,45,52,45,2.4);roadStrip(18,57.5,fx,57.5,2.4);
 {const t=ROADTX.map.clone(),b=ROADTX.bump.clone();t.needsUpdate=b.needsUpdate=true;t.repeat.set(3,3);b.repeat.set(3,3);const pl=new THREE.Mesh(new THREE.CircleGeometry(7.5,40),new THREE.MeshStandardMaterial({map:t,bumpMap:b,bumpScale:.06,roughness:.85,polygonOffset:true,polygonOffsetFactor:-4}));pl.rotation.x=-Math.PI/2;pl.position.set(fx,.018,fz);pl.receiveShadow=true;zoneGroup.add(pl);
  mk(zoneGroup,torG(.5,.06),wmat('wall',{c:0x7a7268,bs:.04}),fx,.05,fz,15.2,15.2,.4,Math.PI/2,0,0)}
 // statue
 {const g=new THREE.Group();g.position.set(fx,0,fz-6.2);zoneGroup.add(g);const st=wmat('wall',{c:0xa09888,bs:.04}),br=M(0x5a6a5a,'metal',{ro:.45});mk(g,GEO.box,st,0,.6,0,2,1.2,2);mk(g,GEO.box,st,0,1.35,0,1.6,.3,1.6);
  mk(g,cylG(.5,.6,1,10),br,0,2.4,0,.7,1.8,.6);mk(g,GEO.sph,br,0,3.55,0,.45,.5,.45);mk(g,torG(.5,.2),M(0xd8a848,'gold'),0,3.82,0,.45,.45,.3,Math.PI/2,0,0);for(let k=0;k<5;k++){const a=k/5*6.283;mk(g,coneG(.5,1,4),M(0xd8a848,'gold'),Math.cos(a)*.2,3.98,Math.sin(a)*.2,.07,.18,.07)}
  const sw=new THREE.Group();sw.position.set(.35,2.4,.25);sw.rotation.z=.2;g.add(sw);sword(sw,0x8a9a8a,1.3);mk(g,cylG(.5,.5,1,8),br,-.5,2.6,.1,.28,1.2,.28,0,0,.5);addGlow(g,0xffd060,.9,0,3.9,0);g.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});
  const ci=Math.floor(fx/T),cj=Math.floor((fz-6.2)/T);map.g[cj*W+ci]=3}
 // buildings
 chapel(16,21,Math.PI/2);bldg(55,31,-Math.PI/2,{w:5.2,d:4.4,h:2.5,fl:2,sign:1,pc:0xd8c8a8});bldg(15,38,Math.PI/2,{w:4,d:3.6,h:2.6});bldg(55,45,-Math.PI/2,{w:4.4,d:3.6,h:2.6,pc:0xc8b898});stable(18,54,0);
 // tables and benches at the tavern
 for(const [x,z] of [[49.6,24.4],[46.8,24.4]]){mk(zoneGroup,GEO.box,M(0x4a2e18,'wood'),x,.75,z,1.2,.08,.8);for(const s of [-1,1])mk(zoneGroup,GEO.box,M(0x3a2414,'wood'),x,.42,z+s*.7,1.2,.06,.3);mk(zoneGroup,cylG(.5,.5,1,8),M(0x8a8a90,'metal'),x+.3,.86,z,.08,.14,.08);map.g[Math.floor(z/T)*W+Math.floor(x/T)]=3}
 // towers, gate, wall crown
 for(const [x,z] of [[6,6],[62,6],[6,62],[62,62]])tower(x,z,8.5,1.7);for(const s of [-1,1])tower(fx+s*3.2,5.2,9.5,1.4);
 {const st=wmat('wall',{c:0x8a8078,bs:.05});mk(zoneGroup,GEO.box,st,fx,8.2,5.2,5,1.4,2.2);for(let k=0;k<5;k++)mk(zoneGroup,GEO.box,st,fx-2+k,9.2,5.2,.5,.6,2.2);const pc=new THREE.Group();pc.position.set(fx,4.5,5.3);zoneGroup.add(pc);for(let k=0;k<6;k++)mk(pc,GEO.box,M(0x2a2420,'metal'),-1.5+k*.6,2.5,0,.08,3.4,.08);for(let k=0;k<4;k++)mk(pc,GEO.box,M(0x2a2420,'metal'),0,1.2+k*.8,0,3.4,.08,.08)}
 // lantern strings across main road and plaza
 lanternString([fx-2.4,3.2,fz-11],[fx+2.4,3.2,fz-11]);lanternString([fx-2.4,3.2,fz+15],[fx+2.4,3.2,fz+15]);lanternString([fx-7,3.4,fz-3],[fx+7,3.4,fz-3],12);for(const [x,z] of [[fx-2.4,fz-11],[fx+2.4,fz-11],[fx-2.4,fz+15],[fx+2.4,fz+15],[fx-7,fz-3],[fx+7,fz-3]]){mk(zoneGroup,cylG(.5,.5,1,6),M(0x2a1a10,'wood'),x,1.7,z,.12,3.4,.12).castShadow=true;map.g[Math.floor(z/T)*W+Math.floor(x/T)]=map.g[Math.floor(z/T)*W+Math.floor(x/T)]||0}
 // grass, bushes, autumn trees, crates
 const grass=[],gc=[],bush=[],bc=[],fol=[],fc=[],trunk=[],flw=[],flc=[];const RDS=[[fx,8,fx,60,2.6],[10,fz,60,fz,2.4],[20,21,fx,21,1.6],[fx,28,52,28,1.6],[fx,45,52,45,1.6],[18,57.5,fx,57.5,1.6],[fx,fz-22,49,15,1.6]];
 const segD=(x,z,q)=>{const dx=q[2]-q[0],dz=q[3]-q[1],l2=dx*dx+dz*dz,u=Math.max(0,Math.min(1,((x-q[0])*dx+(z-q[1])*dz)/l2));return Math.hypot(x-q[0]-dx*u,z-q[1]-dz*u)};const onRoad=(x,z)=>Math.hypot(x-fx,z-fz)<9||RDS.some(q=>segD(x,z,q)<q[4]+1.1);map.roads=RDS;
 for(let j=3;j<W-3;j++)for(let i=3;i<W-3;i++){if(map.g[j*W+i]!==0)continue;const x=tc(i),z=tc(j);if(onRoad(x,z))continue;const edge=Math.min(i,j,W-1-i,map.H-1-j);const nb=r();
  const nq=edge<=4?2:nb<.45?1:0;for(let q=0;q<nq;q++){const s=.55+r()*.5;grass.push([x+(r()-.5)*1.8,0,z+(r()-.5)*1.8,0,r()*3,0,s*1.3,s,s*1.3]);gc.push([0x6a7a2a,0x7a8a34,0x8a7a2a,0x5a6a24][r()*4|0])}
  if(edge<=3&&nb<.3){bush.push([x+(r()-.5),.3,z+(r()-.5),0,r()*6,0,.75,.5,.75]);bc.push([0x3a5a1e,0x4a6a22,0x5a5a1a][r()*3|0])}
  else if(edge>4&&nb>.93){const fcol=[0xe04040,0xf0d040,0xa060e0,0xffffff,0xf08030][r()*5|0];for(let q=0;q<6;q++){flw.push([x+(r()-.5)*1.4,.12,z+(r()-.5)*1.4,0,0,0,.07,.07,.07]);flc.push(fcol)}}}
 for(const [a,b,horiz] of [[9.5,0,1],[60.5,0,1],[9.5,0,0],[60.5,0,0]])for(let v=13;v<=57;v+=7.3){const x=horiz?v:a,z=horiz?a:v;const i=Math.floor(x/T),j=Math.floor(z/T);if(map.g[j*W+i]!==0||onRoad(x,z)||map.portals.some(p=>Math.hypot(tc(p.cx)-x,tc(p.cy)-z)<5))continue;
  trunk.push([x,1.3,z,0,r()*6,0,.3,2.6,.3]);for(let q=0;q<5;q++){fol.push([x+(r()-.5)*1.4,2.7+r()*1.1,z+(r()-.5)*1.4,r(),r(),r(),1+r()*.4,.8+r()*.3,1+r()*.4]);fc.push([0xc85a1a,0xd8901e,0x9a3a12,0xe0b030,0x6a7a20][r()*5|0])}map.g[j*W+i]=3}
 if(flw.length)instC(GEO.sph,M(0xffffff,'plain',{ro:.8}),flw,flc,false);
 const gm=new THREE.MeshBasicMaterial({map:GRASST,alphaTest:.45,side:THREE.DoubleSide,color:0x7a7a7a});instC(GRASSG,gm,grass,gc,false);instC(geo('bush',()=>new THREE.DodecahedronGeometry(1,1)),vmat('bush',0xffffff),bush,bc);
 inst(cylG(.5,.7,1,7),wmat('wood',{c:0x4a3020,bs:.03}),trunk);instC(geo('foliage',()=>new THREE.DodecahedronGeometry(1,1)),vmat('fol',0xffffff),fol,fc);
 for(const [x,z] of [[58.3,29],[58.3,30.3],[17.6,40.7],[53,47.9],[22.8,51.6],[23.8,51.5]]){const k=r();if(k<.5)mk(zoneGroup,GEO.box,M(0x6a4a2a,'wood'),x,.35,z,.7,.7,.7,0,r()*1.5,0).castShadow=true;else mk(zoneGroup,cylG(.5,.45,1,10),M(0x5a3a22,'wood'),x,.45,z,.65,.9,.65).castShadow=true;const i=Math.floor(x/T),j=Math.floor(z/T);if(map.g[j*W+i]===0)map.g[j*W+i]=3}
 // guards and villagers
 for(const sd of [-1,1]){const ch=makeHero('knight');ch.root.position.set(fx+sd*2.4,0,9.5);ch.root.userData.dyn=1;zoneGroup.add(ch.root);townNpc.push({ch,mdl:'knight',x:fx+sd*2.4,z:9.5,guard:1})}
 {const pd=map.portals.find(q=>q.kind==='dun');if(pd){const cx=tc(pd.cx)+4.6,cz=tc(pd.cy)+.5,ch=makeHero('barb');ch.root.userData.dyn=1;zoneGroup.add(ch.root);townNpc.push({ch,mdl:'barb',x:cx+2,z:cz,circ:{x:cx,z:cz,r:2},ang:0,jest:1,wait:0})}}
 townLife(map,fx,fz);for(const [m,a,b] of [['caller',[fx-1.2,fz+22],[fx-1.2,fz+10]],['mage',[fx+10,fz-.8],[fx+24,fz-.8]],['hunter',[fx+1.4,fz-10],[fx+1.4,fz-24]],['knight',[fx-10,fz+.8],[fx-24,fz+.8]],['caller',[fx+3,28.6],[51,28.6]],['hunter',[21,20.4],[fx-3,20.4]],['mage',[fx+3,45.6],[51,45.6]]]){const ch=makeHero(m);ch.root.userData.dyn=1;zoneGroup.add(ch.root);townNpc.push({ch,mdl:m,x:a[0],z:a[1],a,b,to:1,wait:R1()*3})}}
function updTown(dt,t){if(ZONE.type!=='town')return;for(const n of townNpc){if(n.horse){animHorse(n.horse,dt,0);continue}
  if(!n.ch.gl&&GL.c[glf(n.mdl)]){const p=n.ch.root.parent;if(!p)continue;p.remove(n.ch.root);const ry=n.ch.root.rotation.y;n.ch=glChar(n.mdl);n.ch.root.rotation.y=ry;n.ch.root.userData.dyn=1;p.add(n.ch.root)}
  let mv=0;if(n.circ){if(n.wait>0)n.wait-=dt;else{n.ang+=dt*.5;const c=n.circ,nx=c.x+Math.cos(n.ang)*c.r,nz=c.z+Math.sin(n.ang)*c.r;n.ch.root.rotation.y=Math.atan2(nx-n.x,nz-n.z);n.x=nx;n.z=nz;mv=.6}}else if(!n.guard){if(n.wait>0)n.wait-=dt;else{const [tx,tz]=n.to?n.b:n.a;const dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d<.3){n.wait=2+R1()*4;n.to=1-n.to}else{n.x+=dx/d*1.3*dt;n.z+=dz/d*1.3*dt;n.ch.root.rotation.y=Math.atan2(dx,dz);mv=.6}}}
  n.ch.root.position.set(n.x,0,n.z);if(n.ch.gl){n.ch.walkOnly=1;animGL(n.ch,t,mv,0)}}}
/* static mesh merge */
function mergeStatic(root){root.updateMatrixWorld(true);const groups=new Map();
 const walk=o=>{if(o.userData&&o.userData.dyn)return;for(const c of o.children.slice())walk(c);if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&o.geometry&&o.geometry.attributes.position&&!o.material.transparent&&o.visible&&o.parent){const k=o.material.uuid+(o.castShadow?'s':'')+(o.receiveShadow?'r':'');let L=groups.get(k);if(!L)groups.set(k,L={mat:o.material,cs:o.castShadow,rs:o.receiveShadow,list:[]});L.list.push(o)}};walk(root);
 for(const L of groups.values()){if(L.list.length<2)continue;let n=0;const parts=[];for(const o of L.list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);parts.push(g);n+=g.attributes.position.count}
  const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let off=0;for(const g of parts){const c=g.attributes.position.count;pos.set(g.attributes.position.array,off*3);if(g.attributes.normal)nor.set(g.attributes.normal.array,off*3);if(g.attributes.uv)uv.set(g.attributes.uv.array,off*2);off+=c;g.dispose()}
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(pos,3));mg.setAttribute('normal',new THREE.BufferAttribute(nor,3));mg.setAttribute('uv',new THREE.BufferAttribute(uv,2));mg.computeBoundingSphere();
  const m=new THREE.Mesh(mg,L.mat);m.castShadow=L.cs;m.receiveShadow=L.rs;root.add(m);for(const o of L.list)o.parent.remove(o)}}
/* ================= v11: DUNGEON ATMOSPHERE ================= */
function dunExtras(map,TH){const r=rng(map.seed+515),W=map.W;map.shafts=[];
 for(const o of map.rooms.slice(1)){if(r()>.45)continue;const x=tc(o.x+1+r()*(o.w-2)),z=tc(o.y+1+r()*(o.h-2));if(!walk(x,z))continue;const col=TH.fx===0x80d0ff?0xb8e0ff:0xffe8c0;
  const m=new THREE.Mesh(geo('shaft',()=>new THREE.CylinderGeometry(.9,2.2,12,16,1,true).translate(0,6,0)),new THREE.MeshBasicMaterial({map:BEAMTX,color:col,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));m.rotation.set(Math.PI+.25,0,.15);m.position.set(x+1.5,12,z-2.8);zoneGroup.add(m);
  const d=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:decalTex,color:col,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));d.rotation.x=-Math.PI/2;d.position.set(x,.03,z);d.scale.set(2.6,2.2,1);zoneGroup.add(d);map.shafts.push({x,z,col,m})}
 const pools=[];for(let k=0;k<10;k++){const o=map.rooms[1+(r()*(map.rooms.length-1)|0)];if(!o)continue;const x=tc(o.x+1+r()*(o.w-2)),z=tc(o.y+1+r()*(o.h-2));if(!walk(x,z))continue;const s=.8+r()*1.2;pools.push([x,.022,z,-Math.PI/2,0,r()*6,s,s*(.6+r()*.4),1])}
 if(pools.length)inst(DECAL_GEO,new THREE.MeshStandardMaterial({color:0x06080a,roughness:.04,metalness:.8,envMapIntensity:1.6,transparent:true,opacity:.85}),pools,false);
 const rub=[],rc=[];for(let j=1;j<map.H-1;j++)for(let i=1;i<W-1;i++){if(map.g[j*W+i]!==0||r()>.08)continue;const nearWall=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>map.g[(j+b)*W+i+a]===1);if(!nearWall)continue;for(let q=0;q<3;q++){rub.push([tc(i)+(r()-.5)*1.4,.08,tc(j)+(r()-.5)*1.4,r(),r()*6,r(),.12+r()*.18,.08+r()*.12,.12+r()*.18]);rc.push([0x4a443e,0x3a3632,0x5a524a][r()*3|0])}}
 instC(geo('dode',()=>new THREE.DodecahedronGeometry(1,0)),vmat('rub',0xffffff),rub,rc);
 for(const o of map.rooms.slice(1,-1)){if(r()>.3)continue;const d=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:FXT.rune,color:TH.fx||0xff7a30,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));d.rotation.x=-Math.PI/2;d.position.set(tc(o.cx),.025,tc(o.cy));d.scale.setScalar(2+r()*1.5);zoneGroup.add(d)}}
function updDun(dt,t){if(!MAP||!MAP.shafts)return;for(const s of MAP.shafts){if(Math.abs(s.x-P.x)>22||Math.abs(s.z-P.z)>18)continue;s.m.material.opacity=.13+Math.sin(t*.7+s.x)*.04;if(R1()<dt*4)emit({x:s.x+(R1()-.5)*2,y:.5+R1()*4,z:s.z+(R1()-.5)*2,col:s.col,n:1,spd:.15,size:.08,life:3,tex:'ember',grav:-.05,drag:.99})}}

LOOK.push({k:'horse',n:'Pferd',o:[['Braun',0x3a2414],['Rappe',0x141010],['Schimmel',0xd8d0c4],['Fuchs',0x8a4a1a],['Grau',0x6a6660]]});LOOKM.horse=LOOK[LOOK.length-1];
/* ================= v12: MYTHIC ITEMS ================= */
RAR[5]={n:'Mythisch',c:'#c66bff',af:5,mul:1.45};ILCAP[5]=1000;
const MYTH=[
 {id:'glut',n:'Herz der Glutkrone',s:'amulet',p:{dmg:.25,critd:.2},pw:'Jeder 10. Treffer lässt eine Feuersäule aus dem Boden brechen: 300 % Waffenschaden im Umkreis.'},
 {id:'schatten',n:'Schattenmantel des Ewigen',s:'chest',p:{life:400,armor:250},pw:'Nach jeder Ausweichrolle explodiert ein Schattenstoß um dich: 300 % Waffenschaden.'},
 {id:'seelen',n:'Krone der tausend Seelen',s:'helm',p:{life:300,crit:.05},pw:'Jeder getötete Gegner heilt dich um 3 % deines Lebens.'},
 {id:'stern',n:'Ring des Sternenfalls',s:'ring',p:{crit:.06,critd:.25},pw:'Kritische Treffer haben 35 % Chance, einen Stern herabstürzen zu lassen: 250 % Waffenschaden.'},
 {id:'titan',n:'Faust des Titanen',s:'gloves',p:{aspd:.12,prim:40},pw:'Dein Grundangriff löst eine Schockwelle aus: 150 % Waffenschaden im Umkreis.'},
 {id:'zeitlos',n:'Stiefel der Zeitlosen',s:'boots',p:{move:.25,cdr:.2},pw:'+25 % Lauftempo und 20 % kürzere Abklingzeiten.'},
 {id:'welt',n:'Weltenbrecher',s:'weapon',p:{dmg:.35,aoe:.2},pw:'Jeder 4. Treffer spaltet die Erde: 350 % Waffenschaden im Umkreis.'},
 {id:'unsterb',n:'Beinschienen des Unsterblichen',s:'pants',p:{life:500,armor:300},pw:'Einmal pro Minute: Tödlicher Schaden heilt dich stattdessen auf 50 % Leben.'}];
const MYTHM=Object.fromEntries(MYTH.map(m=>[m.id,m]));
function makeMythic(L,id){const own=new Set([...Object.values(H.eq),...H.inv].filter(it=>it&&it.my).map(it=>it.my));let pool=MYTH.filter(m=>!own.has(m.id));if(!pool.length)pool=MYTH;const d=id?MYTHM[id]:pool[R1()*pool.length|0];
 const it=makeItem(d.s,Math.min(1000,(L||H.lvl)+6),3);it.r=5;it.lg=null;it.my=d.id;it.n=d.n;it.chk=1;boostItem(it,1.4);const mx=SOCKMAX[d.s]||0;if(mx){it.so=mx;it.g=[]}return it}
function mythStats(s,eq){s.my={};for(const k of EQS){const it=eq[k];if(!it||!it.my||!MYTHM[it.my])continue;s.my[it.my]=1;const p=MYTHM[it.my].p;for(const a in p)s[a]=(s[a]||0)+p[a]}}
const MYL={dmg:['Schaden',1],critd:['Kritischer Schaden',1],crit:['Kritische Trefferchance',1],life:['Leben',0],armor:['Rüstung',0],aspd:['Angriffstempo',1],prim:['Hauptattribut',0],move:['Lauftempo',1],cdr:['Kürzere Abklingzeit',1],aoe:['Flächenschaden',1]};
function mythHtml(it){const d=MYTHM[it.my];if(!d)return '';const bon=Object.entries(d.p).map(([k,v])=>{const l=MYL[k]||[k,0];return '+'+(l[1]?Math.round(v*100)+' %':v)+' '+l[0]}).join(' · ');return `<div class="mythp"><b>Mythische Kraft</b><p>${esc(d.pw)}</p><p style="color:#d0a0ff">${esc(bon)}</p></div>`}
function mythHit(m,s,crit){const my=STATS.my;if(!my)return;P.mh=(P.mh||0)+1;const now=performance.now();
 if(my.glut&&P.mh%10===0){const x=m.x,z=m.z;beam(x,z,0xff6020,10,1.1,.6);later(.15,()=>{impact(x,1,z,'fire',2);shock(x,z,4,0xff6020,.45);decal(x,z,2.4,'crackW',0xff6020,1.2,{add:1,op:.9});for(const t of monsNear(x,z,3.5))hitMon(t,null,3,{noProc:1,el:'fire'})})}
 if(my.stern&&crit&&R1()<.35&&now-(P.myS||0)>300){P.myS=now;const x=m.x,z=m.z;beam(x,z,0xc8b0ff,16,.6,.5);later(.25,()=>{impact(x,1,z,'holy',1.8);shock(x,z,3,0xc8b0ff,.4);for(const t of monsNear(x,z,2.6))hitMon(t,null,2.5,{noProc:1,el:'holy'})})}
 if(my.titan&&s&&s.k==='basic'&&now-(P.myT||0)>350){P.myT=now;shock(m.x,m.z,3,0xffc070,.35);for(const t of monsNear(m.x,m.z,3))if(t!==m)hitMon(t,null,1.5,{noProc:1})}
 if(my.welt&&P.mh%4===0){const x=m.x,z=m.z;decal(x,z,3.2,'crack',0xffffff,6);decal(x,z,3,'crackW',0xff8030,1,{add:1,op:.9});debris(x,.3,z,12,'rock',0x3a2a1a,8,.16,1.3);shake(.2);for(const t of monsNear(x,z,4.5))hitMon(t,null,3.5,{noProc:1})}}
function mythKill(m){if(STATS.my&&STATS.my.seelen&&Math.hypot(P.x-m.x,P.z-m.z)<16){P.hp=Math.min(STATS.maxhp,P.hp+STATS.maxhp*.03);emit({x:m.x,y:1,z:m.z,col:0xd0b0ff,n:3,spd:2,size:.4,life:.8,tex:'wisp',streak:1,sw:.3,grav:-3})}}
function mythDodge(){if(STATS.my&&STATS.my.schatten)later(.28,()=>{impact(P.x,1,P.z,'shadow',2);shock(P.x,P.z,4,0x9a60ff,.45);for(const t of monsNear(P.x,P.z,4))hitMon(t,null,3,{noProc:1,el:'shadow'})})}
function mythSave(){if(STATS.my&&STATS.my.unsterb&&P.hp<=0&&(performance.now()-(P.myU||-1e9))>60000){P.myU=performance.now();P.hp=STATS.maxhp*.5;beam(P.x,P.z,0xc66bff,12,1.2,1);impact(P.x,1,P.z,'holy',2);msg('Die Beinschienen des Unsterblichen retten dich!','#c66bff');sfx('legend');return true}return false}
{const _ih2=itemHtml;itemHtml=function(it){const h=_ih2(it);return it&&it.my?h+mythHtml(it):h}}
function mythChance(elite,boss){return (boss?.15:elite?.05:.004)*RATE.drop}

/* ================= v12: DETAILED GROUND LOOT ================= */
function addOutline(obj,col,op){const sh=[];obj.traverse(o=>{if(o.isMesh&&!o.userData.ol)sh.push(o)});const mt=new THREE.MeshBasicMaterial({color:col,side:THREE.BackSide,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
 for(const o of sh){const c=new THREE.Mesh(o.geometry,mt);c.userData.ol=1;c.scale.setScalar(1.09);o.add(c)}return mt}
const _dropItem=dropItem;dropItem=function(x,z,o){_dropItem(x,z,o);const l=loot[loot.length-1];if(!l||!l.it)return;const it=l.it,col=lootCol(it),hi=it.r>=3||it.anc,myth=it.r===5;
 if(l.spin){const m=l.spin.children[0];if(m)m.scale.multiplyScalar(1.3);l.olm=addOutline(l.spin,col,it.r>=1?(hi?.55:.32):.12)}
 const sh=new THREE.Mesh(DECAL_GEO,new THREE.MeshBasicMaterial({map:decalTex,color:0x000000,transparent:true,opacity:.55,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.02;sh.scale.setScalar(.55);l.mesh.add(sh);
 if(myth){if(l.beams){l.beams.forEach(b=>b.scale.y=22)}l.spark=26;l.orb=[];for(let k=0;k<3;k++){const s=addGlow(l.mesh,0xd090ff,.45,0,.6,0);l.orb.push(s)}l.li=3}
 l.glint=hi?1.4:it.r>=1?.5:0};
const _lootTick=lootTick;lootTick=function(l,dt){const r=_lootTick(l,dt);if(!r)return r;if(l.olm)l.olm.opacity=(l.it.r>=3?.42:.24)+Math.sin(l.t*3)*.12;
 if(l.orb)l.orb.forEach((s,k)=>{const a=l.t*2.2+k*2.094;s.position.set(Math.cos(a)*.75,.5+Math.sin(l.t*3+k)*.25,Math.sin(a)*.75)});
 if(l.glint&&R1()<dt*l.glint)emit({x:l.x+(R1()-.5)*.6,y:.3+R1()*.3,z:l.z+(R1()-.5)*.6,col:0xffffff,col2:lootCol(l.it),n:1,spd:0,size:.55,life:.35,tex:'star',rot:R1()*6,jx:0,jy:0});
 if(!l.land&&!l.fly){l.land=1;l.hop=.25}if(l.hop>0){l.hop-=dt;l.mesh.position.y=Math.sin((1-l.hop/.25)*Math.PI)*.22}return r};

/* ================= v12: STORY BOSS ================= */
(function(){const key='story0';GLX[key]={file:'brute',h:1,tint:0x3a3030,emis:0x2a0800,atk:/Punch/i,walkOnly:1,build:r=>{monsterExtras('brute',r);const hd=r.head,sp=r.spine,gm=M(0xe0a040,'gold'),lv=M(0xff5010,'plain',{e:0xff3000,ei:3});if(hd){mk(hd,torG(.5,.12),gm,0,.12,0,.28,.28,.22,Math.PI/2,0,0);for(let q=0;q<7;q++){const a=q/7*6.28;mk(hd,coneG(.5,1,4),gm,Math.cos(a)*.13,.22,Math.sin(a)*.11,.04,.16,.04);mk(hd,new THREE.OctahedronGeometry(.5,0),lv,Math.cos(a)*.135,.15,Math.sin(a)*.11,.03,.04,.03)}addGlow(hd,0xff6020,1.2,0,.2,0)}if(sp){addWings(sp,0x3a1010);for(let q=0;q<8;q++)mk(sp,new THREE.OctahedronGeometry(.5,0),lv,(R1()-.5)*.5,.15+R1()*.25,-.17,.07,.28,.07,-.4+(R1()-.5)*.6,0,(R1()-.5)*.8);addGlow(sp,0xff4010,2.2,0,.2,.25)}if(r.rh)sword(r.rh,0xff6020,1.3)}};
 MONGL.push(key);MON.push({n:'Malgorath, der Aschenkönig',hp:70,dm:2.8,sp:3.2,rg:3.4,cd:1.7,sz:2.25,xp:60,boss:1,story:1,ab:['slam','nova','rain','charge','summon'],el:'fire',col:0xff5010,adds:[3,2]});window.__SB=MON.length-1})();
const SBOSS=()=>MON.findIndex(m=>m.story);
function genStory(seed){const W=40,Hh=64,g=new Uint8Array(W*Hh).fill(1);const rooms=[];const room=(x,y,w,h)=>{const o={x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)};for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)g[j*W+i]=0;rooms.push(o);return o};
 const st=room(15,52,10,8),hall=room(16,36,8,12),ar=room(8,6,24,24);for(let j=30;j<52;j++)for(let i=18;i<22;i++)g[j*W+i]=0;
 const r=rng(seed);for(let k=0;k<8;k++){const a=k/8*6.283;const i=Math.round(ar.cx+Math.cos(a)*8),j=Math.round(ar.cy+Math.sin(a)*7);g[j*W+i]=2}
 return {type:'story',W,H:Hh,g,rooms,start:st,boss:ar,portals:[{cx:st.cx,cy:st.cy+2,kind:'town'}],seed,depth:1,theme:Object.assign({},THEMES[1],{n:'Thron der Asche',sub:'Wo der Aschenkönig wartet'})}}
function enterStory(seed,spawn){sfx('portal');if(P.mount)dismount();ZONE={type:'story',seed,depth:1,tier:H.tier,mlvl:Math.max(zoneMlvl(H.tier,1),H.lvl)+3,bossDead:0};ZONE.key=zkey();const map=genStory(seed);buildZone(map);placeAtStart();
 if(spawn){const h=map.rooms[1];for(let k=0;k<6;k++)spawnMon([0,2,3][k%3],tc(h.x+1+R1()*(h.w-2)),tc(h.y+1+R1()*(h.h-2)),k===0);const a=map.boss;const b=spawnMon(SBOSS(),tc(a.cx),tc(a.cy),false);b.r=0}
 compute();updZoneLabel();save()}
function storyKill(type,x,z){const D=MON[type];if(!D||!D.story||!MAP||MAP.won)return;MAP.won=1;ZONE.bossDead=1;const a=MAP.boss;later(1.5,()=>{makeChest(tc(a.cx),tc(a.cy)-1,'win',0);addPortal({cx:a.cx,cy:a.cy+4,kind:'town'});beam(tc(a.cx),tc(a.cy)-1,0xff7030,16,1.6,1.4)});
 msg('Malgorath ist gefallen!','#ffb060');$('boss').classList.add('hidden');questEvent('story')}
function storyReward(x,z,L){dropItem(x,z,{it:makeMythic(L)});for(let k=0;k<2;k++)dropItem(x+(R1()-.5)*3,z+(R1()-.5)*3,{it:makeItem(SLOTSPOOL[R1()*8|0],L+2,3)});dropItem(x+1,z+1,{gold:Math.round(200*RATE.gold*Math.pow(1.1,L))});gemLoot(x-1.2,z,randGem(L+14))}

/* ================= v12: QUESTS ================= */
const QUESTS=[
 {n:'Funken in der Asche',need:20,ev:'kill',obj:'Töte Monster im Gewölbe der Asche',
  give:'Seit der Krone das Feuer genommen wurde, regt sich etwas unter der Glutfeste. Die Toten wandeln wieder in den Gewölben. Geh hinab durch das rote Portal und lichte ihre Reihen.',
  done:'Du riechst nach Rauch und altem Staub. Gut. Die Toten haben dich bemerkt, und das heißt, sie fürchten dich.',rw:{xp:4,gold:3,it:3}},
 {n:'Splitter der Krone',need:3,ev:'shard',obj:'Sammle Kronsplitter (Elite-Gegner und Truhen im Gewölbe)',
  give:'Die Aschenkrone ist zerbrochen, als der König fiel. Ihre Splitter tragen noch seine Glut. Die stärksten Toten haben sie an sich gerissen. Bring sie mir.',
  done:'Spürst du die Wärme? Die Splitter flüstern. Sie sprechen von einem Thron, tief unter uns.',rw:{xp:5,gold:4,gems:3}},
 {n:'In die Tiefe',need:3,ev:'depth',obj:'Erreiche Tiefe 3 im Gewölbe',
  give:'Folge dem Flüstern. Steig hinab, bis die Steine selbst zu glühen beginnen. Dort unten muss der Weg zum Thron liegen.',
  done:'Ein Siegel versperrt den Weg zum Thron. Die Splitter zeigen nach Osten, zu einem Wald voller Dornen.',rw:{xp:6,gold:5,it:3}},
 {n:'Die Wurzel des Übels',need:1,ev:'thorn',obj:'Besiege die Dornenbestie im Dornenhain (grünes Portal)',
  give:'Im Dornenhain wacht eine Bestie über das Siegel. Solange sie lebt, bleibt der Thron verschlossen. Nimm das grüne Portal und brich das Siegel.',
  done:'Das Siegel ist gebrochen. Ich spüre ihn jetzt. Er ist erwacht.',rw:{xp:8,gold:6,set:1}},
 {n:'Der Aschenkönig',need:1,ev:'story',obj:'Besiege Malgorath im Thron der Asche',
  give:'Malgorath. Einst unser König, jetzt nur noch Glut und Hass. Er sitzt auf dem Thron der Asche und zieht das Feuer aus der Welt. Ich öffne dir das Tor. Beende es.',
  done:'Die Flammen der Glutfeste lodern wieder. Du hast getan, was kein Ritter vor dir vermochte. Doch die Krone ist noch nicht ganz. Andere Splitter liegen in fernen Ländern.',rw:{xp:15,gold:12,myth:1}}];
function qs(){if(!H.q)H.q={i:0,st:'offer',p:0};return H.q}
function questEvent(ev,v){if(!H)return;const q=qs();if(q.i>=QUESTS.length||q.st!=='active')return;const Q=QUESTS[q.i];if(Q.ev!==ev)return;
 if(ev==='depth'){q.p=Math.max(q.p,v|0)}else q.p++;if(ev==='shard'){msg(`Kronsplitter gefunden (${Math.min(q.p,Q.need)}/${Q.need})`,'#ffb060');beam(P.x,P.z,0xffa040,8,.6,.8);sfx('gem')}
 if(q.p>=Q.need){q.st='ready';msg('Quest erfüllt: '+Q.n+'. Kehre zu Schwester Mirela zurück.','#ffd24a');sfx('legend')}updQuestHud();save()}
function qKill(m){if(!H)return;if(ZONE.type==='dun'){questEvent('kill');if(m.elite&&R1()<.6)questEvent('shard')}if(m.type===RB[0][0])questEvent('thorn')}
function updQuestHud(){const el=$('qtrack');if(!el)return;if(!H||!playing){el.classList.add('hidden');return}const q=qs();el.classList.remove('hidden');
 if(q.i>=QUESTS.length){el.innerHTML='<b>Kapitel 1 abgeschlossen</b><small>Die Asche erwacht · Fortsetzung folgt</small>';return}const Q=QUESTS[q.i];
 el.innerHTML=`<span class="qch">Kapitel 1 · Die Asche erwacht</span><b>${esc(Q.n)}</b>`+(q.st==='offer'?'<small>Sprich mit Schwester Mirela an der Kapelle.</small>':q.st==='ready'?'<small class="ok">Erledigt. Kehre zu Mirela zurück.</small>':`<small>${esc(Q.obj)}${Q.need>1?` · ${Math.min(q.p,Q.need)}/${Q.need}`:''}</small>`)}
let mirela=null;
function buildMirela(map){const x=21.6,z=21,ch=makeHero('mage');ch.root.position.set(x,0,z);ch.root.rotation.y=Math.PI/2;ch.root.userData.dyn=1;zoneGroup.add(ch.root);
 const tag=document.createElement('div');tag.className='mtag qtag';tag.innerHTML='<i class="qm"></i><b>Schwester Mirela</b><span>Hüterin der Kapelle</span>';numsEl.appendChild(tag);
 const pl=new THREE.PointLight(0xffd080,1.2,6,2);pl.position.set(x,2.4,z);zoneGroup.add(pl);map.g[Math.floor(z/T)*map.W+Math.floor(x/T)]=3;mirela={x,z,ch,tag}}
let qT=-1;function updMirela(t){if((t|0)!==qT){qT=t|0;updQuestHud()}if(!mirela)return;if(ZONE.type!=='town'||!playing){mirela.tag.style.display='none';return}
 if(!mirela.ch.gl&&GL.c[glf('mage')]){const p=mirela.ch.root.parent;if(p){p.remove(mirela.ch.root);mirela.ch=glChar('mage');mirela.ch.root.position.set(mirela.x,0,mirela.z);mirela.ch.root.userData.dyn=1;p.add(mirela.ch.root)}}
 const near=Math.hypot(P.x-mirela.x,P.z-mirela.z)<9;const want=near?Math.atan2(P.x-mirela.x,P.z-mirela.z):Math.PI/2;let da=want-mirela.ch.root.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));mirela.ch.root.rotation.y+=da*.05;animRig(mirela.ch,t,0,0);
 const q=H?qs():null;const mk2=!q||q.i>=QUESTS.length?'':q.st==='offer'?'!':q.st==='ready'?'?':'';const qm=mirela.tag.querySelector('.qm');if(qm.textContent!==mk2)qm.textContent=mk2;qm.style.display=mk2?'block':'none';
 const [sx,sy,ok]=scr(mirela.x,2.6,mirela.z);const far=Math.hypot(P.x-mirela.x,P.z-mirela.z)>24;mirela.tag.style.display=ok&&!far?'block':'none';mirela.tag.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`}
function nearMirela(){return ZONE.type==='town'&&mirela&&Math.hypot(P.x-mirela.x,P.z-mirela.z)<3}
function dlg(name,text,btns){const d=$('dlg');d.innerHTML=`<div class="dn">${esc(name)}</div><p>${esc(text)}</p><div class="db">${btns.map((b,i)=>`<button data-db="${i}" class="${b.main?'main':''}">${esc(b.t)}</button>`).join('')}</div>`;d.classList.remove('hidden');
 d.querySelectorAll('[data-db]').forEach(el=>el.onclick=()=>{const b=btns[+el.dataset.db];d.classList.add('hidden');sfx('click');if(b.f)b.f()})}
function talkMirela(){const q=qs();sfx('click');if(q.i>=QUESTS.length){dlg('Schwester Mirela','Die Glut kehrt zurück in unsere Herzen. Ruh dich aus, Held. Wenn die Splitter wieder rufen, wirst du es als Erster erfahren.',[{t:'Lebewohl',main:1}]);return}const Q=QUESTS[q.i];
 if(q.st==='offer')dlg('Schwester Mirela',Q.give,[{t:'Annehmen: '+Q.n,main:1,f:()=>{q.st='active';q.p=Q.ev==='depth'?q.p:0;msg('Neue Quest: '+Q.n,'#ffd24a');if(Q.ev==='depth'&&ZONE.type==='dun')questEvent('depth',ZONE.depth);updQuestHud();save()}},{t:'Später'}]);
 else if(q.st==='active')dlg('Schwester Mirela',Q.ev==='story'?'Das Tor zum Thron steht offen. Malgorath wartet. Bist du bereit?':'Noch nicht erledigt. '+Q.obj+'.',Q.ev==='story'?[{t:'Zum Thron der Asche reisen',main:1,f:()=>{if(isClient()){msg('Nur der Gruppenleiter kann reisen.','#aaa');return}enterStory(R1()*1e9|0,true)}},{t:'Später'}]:[{t:'Weiter'}]);
 else dlg('Schwester Mirela',Q.done,[{t:'Belohnung nehmen',main:1,f:()=>questReward()}])}
function questReward(){const q=qs(),Q=QUESTS[q.i],rw=Q.rw,L=Math.max(1,H.lvl);gainXP(mxp(L)*rw.xp*20*RATE.xp);const g=Math.round(30*rw.gold*Math.pow(1.1,L));H.gold+=g;sfx('buy');msg('+'+fmt(g)+' Gold','#ffd24a');
 const give=it=>{if(H.inv.length<INVMAX)H.inv.push(it);else{STASH.tabs[0].push(it);saveStash()}msg('Belohnung: '+it.n,it.r===5?'#c66bff':RAR[it.r].c)};
 if(rw.it)give(makeItem(SLOTSPOOL[R1()*8|0],L+2,rw.it));if(rw.set)give(rollSetPiece(L+2));if(rw.myth)give(makeMythic(L));if(rw.gems)for(let k=0;k<rw.gems;k++)addGem(randGem(L+10));
 impact(P.x,1.4,P.z,'holy',1.4);beam(P.x,P.z,0xffd060,10,1,1);q.i++;q.p=0;q.st='offer';
 if(q.i>=QUESTS.length){dlg('Kapitel 1 abgeschlossen','Die Asche erwacht. Malgorath ist besiegt, und die Glutfeste brennt wieder. Doch die Krone ist noch nicht ganz. Fortsetzung folgt.',[{t:'Weiter',main:1}])}else{const N=QUESTS[q.i];later(.4,()=>dlg('Schwester Mirela',N.give,[{t:'Annehmen: '+N.n,main:1,f:()=>{q.st='active';msg('Neue Quest: '+N.n,'#ffd24a');if(N.ev==='depth'&&ZONE.type==='dun')questEvent('depth',ZONE.depth);updQuestHud();save()}},{t:'Später'}]))}
 updQuestHud();renderChar();save()}
function renderQuests(){const b=$('questBody');if(!b||!H)return;const q=qs();let h='<h3 class="sub">Kapitel 1 · Die Asche erwacht</h3><div class="ql">';
 QUESTS.forEach((Q,i)=>{const st=i<q.i?'done':i===q.i?q.st:'lock';h+=`<div class="qe ${st}"><b>${esc(Q.n)}</b><small>${st==='done'?'Abgeschlossen':st==='lock'?'Noch gesperrt':st==='offer'?'Bei Schwester Mirela abholen':st==='ready'?'Erledigt, Belohnung bei Mirela':esc(Q.obj)+(Q.need>1?` · ${Math.min(q.p,Q.need)}/${Q.need}`:'')}</small>${i<=q.i&&st!=='lock'?`<p>${esc(Q.give)}</p>`:''}</div>`});
 h+='</div><p class="muted">Schwester Mirela steht vor der Kapelle im Westen der Glutfeste. Ein Ausrufezeichen zeigt eine neue Quest, ein Fragezeichen eine erledigte.</p>';b.innerHTML=h}

/* ================= v13: MOUNTS (TIGER, DRAGON) ================= */
const MOUNTS=[
 {n:'Tiger',k:'tiger',base:'#d8761e',str:'#140c08',bel:'#f2e6d0',eye:0xc8ff40},
 {n:'Schneetiger',k:'tiger',base:'#e8e4dc',str:'#26262e',bel:'#ffffff',eye:0x60c8ff},
 {n:'Glutdrache',k:'drake',base:0x8a1e12,bel:0xd8a050,wing:0x5a120a,eye:0xffa020,fx:0xff6020},
 {n:'Frostdrache',k:'drake',base:0x2a5a8a,bel:0xc8e0f0,wing:0x1a3a6a,eye:0x80e8ff,fx:0x9ae0ff},
 {n:'Schattendrache',k:'drake',base:0x221a2c,bel:0x5a3a6a,wing:0x2a1038,eye:0xd070ff,fx:0xb060ff}];
const _tigTex={};
function tigerTex(d){const key=d.base+d.str;if(_tigTex[key])return _tigTex[key];const c=cv(512),x=c.getContext('2d'),r=rng(77);c.height=256;x.fillStyle=d.base;x.fillRect(0,0,512,256);
 const g=x.createLinearGradient(0,150,0,256);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.45,d.bel);g.addColorStop(1,d.bel);x.fillStyle=g;x.fillRect(0,150,512,106);
 x.fillStyle=d.str;for(let k=0;k<30;k++){const sx=k*17+r()*8,len=90+r()*80,w=3+r()*5;x.beginPath();x.moveTo(sx-w,0);for(let y=0;y<=len;y+=10)x.lineTo(sx-w*(1-y/len)+Math.sin(y*.07+k)*5,y);for(let y=len;y>=0;y-=10)x.lineTo(sx+w*(1-y/len)+Math.sin(y*.07+k)*5,y);x.fill()}
 const n=x.getImageData(0,0,512,256);for(let i=0;i<n.data.length;i+=4){const v=(r()-.5)*18;n.data[i]+=v;n.data[i+1]+=v;n.data[i+2]+=v}x.putImageData(n,0,0);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return _tigTex[key]=t}
let _scaleTex=null;function scaleTex(){if(_scaleTex)return _scaleTex;const c=cv(256),x=c.getContext('2d');x.fillStyle='#9a9a9a';x.fillRect(0,0,256,256);
 for(let row=0;row<17;row++)for(let k=0;k<17;k++){const cx=k*16+(row%2)*8,cy=row*16;const g=x.createRadialGradient(cx,cy-4,1,cx,cy,11);g.addColorStop(0,'#e8e8e8');g.addColorStop(.7,'#a0a0a0');g.addColorStop(1,'#404040');x.fillStyle=g;x.beginPath();x.arc(cx,cy,10,0,Math.PI);x.fill()}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return _scaleTex=t}
function mountSaddle(inner,y,z,sc){const sad=new THREE.Group();sad.userData.saddle=1;sad.position.set(0,y,z);sad.scale.setScalar(sc);inner.add(sad);const col=new THREE.Color(H?CLS[H.cls].rc:'#7a1a10').multiplyScalar(.55).getHex();
 mk(sad,GEO.box,M(col,'cloth',{side:1}),0,-.04,0,.98,.04,1.05);mk(sad,GEO.box,M(0xc9a040,'gold'),0,-.04,.53,.99,.05,.03);mk(sad,capG(.5,Math.PI/2),M(0x4a2414,'leather',{ro:.4}),0,0,0,.5,.18,.72);mk(sad,GEO.box,M(0x3a1a0c,'leather'),0,.1,.3,.12,.16,.08);
 for(const s of [-1,1]){mk(sad,GEO.box,M(0x2a1a10,'leather'),s*.46,-.35,0,.02,.6,.04);mk(sad,torG(.5,.18),M(0x8a8a90,'metal'),s*.46,-.68,0,.12,.12,.12,0,Math.PI/2,0)}return sad}
function makeTiger(d){const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);const tex=tigerTex(d);const cm=new THREE.MeshStandardMaterial({map:tex,roughness:.78}),bm=M(parseInt(d.bel.slice(1),16),'cloth',{ro:.85}),dk=M(0x1a0e0a,'plain',{ro:.5});
 const S=(p,x,y,z,sx,sy,sz,m=cm,rx=0,ry=0,rz=0)=>mk(p,GEO.sph,m,x,y,z,sx,sy,sz,rx,ry,rz);
 S(inner,0,.95,0,.56,.54,1.35);S(inner,0,1.0,.55,.56,.6,.72);S(inner,0,.98,-.6,.54,.56,.66);S(inner,0,.74,.05,.42,.28,1.05,bm);
 const neck=new THREE.Group();neck.position.set(0,1.12,.95);inner.add(neck);S(neck,0,.05,.1,.36,.38,.42);
 const head=new THREE.Group();head.position.set(0,.16,.32);neck.add(head);S(head,0,0,0,.38,.34,.38);for(const s of [-1,1]){S(head,s*.17,-.08,.08,.18,.16,.18,bm);S(head,s*.13,.08,.27,.055,.05,.035,M(d.eye,'plain',{e:d.eye,ei:2.4}));mk(head,coneG(.5,1,6),cm,s*.2,.28,-.06,.12,.18,.07,0,0,s*.3);S(head,s*.2,.27,-.03,.06,.08,.03,bm)
  for(let q=0;q<3;q++)mk(head,GEO.box,M(0xf8f4ec,'plain'),s*(.24+q*.0),-.1+q*.035,.36,.28,.006,.006,0,s*.35,s*(q-1)*.12)}
 S(head,0,-.09,.27,.22,.16,.2,bm);S(head,0,-.04,.43,.07,.05,.05,M(0x8a4a4a,'leather'));S(head,0,-.17,.24,.15,.07,.17,bm);mk(head,GEO.box,dk,0,-.12,.44,.02,.05,.01);
 const legs=[];for(const [x,z,ph] of [[-.27,.62,0],[.27,.62,.12],[-.27,-.66,.5],[.27,-.66,.62]]){const u=new THREE.Group();u.position.set(x,.9,z);inner.add(u);mk(u,cylG(.75,1,1,8),cm,0,-.22,0,.17,.48,.2);const l=new THREE.Group();l.position.y=-.45;u.add(l);S(l,0,0,0,.12,.12,.12);mk(l,cylG(.9,1,1,8),cm,0,-.2,0,.11,.4,.11);S(l,0,-.42,.06,.14,.08,.18,bm);legs.push({u,l,ph,front:z>0})}
 const tail=new THREE.Group();tail.position.set(0,1.05,-1.25);tail.rotation.x=1.25;inner.add(tail);let p=tail;const segs=[];for(let k=0;k<6;k++){const sg=new THREE.Group();sg.position.y=k?-.26:0;sg.rotation.x=k?.14:0;p.add(sg);mk(sg,cylG(.85,1,1,6),k===5?dk:cm,0,-.13,0,.075-k*.007,.28,.075-k*.007);segs.push(sg);p=sg}
 mountSaddle(inner,1.5,.02,.78);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.scale.setScalar(.95);
 return {g,inner,legs,neck,head,tail,segs,t:0,nb:0,tb:1.25,ry:.5,kind:'tiger'}}
function wingGeo(){return geo('wingM',()=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(1.7,.55);s.lineTo(2.05,.15);s.quadraticCurveTo(1.7,-.15,1.55,-.55);s.quadraticCurveTo(1.25,-.35,1.0,-.7);s.quadraticCurveTo(.75,-.45,.5,-.8);s.quadraticCurveTo(.25,-.45,0,-.5);s.lineTo(0,0);return new THREE.ShapeGeometry(s,6)})}
function makeDrake(d){const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);const st=scaleTex();const cm=new THREE.MeshStandardMaterial({color:d.base,map:st,bumpMap:st,bumpScale:.03,roughness:.45,metalness:.35}),bm=M(d.bel,'leather',{ro:.6}),bone=M(0xd8ccb0,'bone',{ro:.5}),wm=new THREE.MeshStandardMaterial({color:new THREE.Color(d.wing).multiplyScalar(.7),roughness:.85,side:THREE.DoubleSide});
 const S=(p,x,y,z,sx,sy,sz,m=cm,rx=0,ry=0,rz=0)=>mk(p,GEO.sph,m,x,y,z,sx,sy,sz,rx,ry,rz);const E=M(d.eye,'plain',{e:d.eye,ei:3});
 S(inner,0,1.0,0,.56,.54,1.25);S(inner,0,1.06,.5,.56,.6,.7);S(inner,0,.8,.1,.42,.3,1.05,bm);
 const neck=new THREE.Group();neck.position.set(0,1.25,.85);neck.rotation.x=.55;inner.add(neck);for(let k=0;k<4;k++)S(neck,0,k*.22,0,.3-k*.03,.3,.32-k*.03);for(let k=0;k<4;k++)mk(neck,coneG(.5,1,4),bone,0,k*.22+.05,-.25+k*.01,.06,.16,.06,-.6,0,0);
 const head=new THREE.Group();head.position.set(0,.85,.05);head.rotation.x=-.55;neck.add(head);S(head,0,0,0,.3,.26,.34);S(head,0,-.04,.32,.2,.15,.32);S(head,0,-.15,.26,.17,.07,.28,bm);
 for(const s of [-1,1]){S(head,s*.14,.08,.12,.055,.045,.06,E);mk(head,coneG(.5,1,6),bone,s*.12,.17,-.2,.07,.42,.07,-2.2,0,s*.18);mk(head,coneG(.5,1,6),bone,s*.2,.02,-.1,.04,.2,.04,-1.9,0,s*.6);S(head,s*.07,-.01,.6,.025,.02,.02,M(0x000000,'plain',{e:d.fx,ei:2}));
  for(let q=0;q<3;q++)mk(head,coneG(.5,1,4),bone,s*.1,-.1,.38+q*.09,.025,.06,.025,Math.PI,0,0)}
 const spine=[];for(let k=0;k<9;k++){const z=.75-k*.24;spine.push(mk(inner,coneG(.5,1,4),bone,0,1.52-Math.abs(k-2)*.02,z,.07,.2-Math.abs(k-3)*.012,.07,-.3,0,0))}
 const wings=[];for(const s of [-1,1]){const wg=new THREE.Group();wg.position.set(s*.42,1.42,.35);wg.scale.setScalar(.62);inner.add(wg);const arm=new THREE.Group();wg.add(arm);mk(arm,cylG(.6,1,1,6),cm,s*.85,.12,0,.05,1.8,.05,0,0,s*-1.25);mk(arm,coneG(.5,1,4),bone,s*1.72,.32,0,.05,.2,.05,0,0,s*-.6);
  const mem=new THREE.Mesh(wingGeo(),wm);mem.rotation.x=-Math.PI/2;mem.scale.set(s,1,1);arm.add(mem);for(const [a,b] of [[1.55,-.55],[1.0,-.7],[.5,-.8]])mk(arm,cylG(.5,1,1,4),cm,s*a*.5,.01,-b*.5,.025,Math.hypot(a,b),.025,Math.PI/2,0,0).rotation.set(Math.PI/2,0,Math.atan2(s*a,b));wings.push({wg,s})}
 const legs=[];for(const [x,z,ph] of [[-.3,.58,0],[.3,.58,.12],[-.3,-.6,.5],[.3,-.6,.62]]){const u=new THREE.Group();u.position.set(x,.95,z);inner.add(u);S(u,0,-.1,0,.2,.26,.24);mk(u,cylG(.75,1,1,8),cm,0,-.28,0,.15,.42,.17);const l=new THREE.Group();l.position.y=-.48;u.add(l);S(l,0,0,0,.11,.11,.11);mk(l,cylG(.9,1,1,8),cm,0,-.2,0,.1,.4,.1);S(l,0,-.44,.06,.14,.07,.18,bm);for(let q=-1;q<=1;q++)mk(l,coneG(.5,1,4),bone,q*.07,-.46,.22,.03,.1,.03,Math.PI/2,0,0);legs.push({u,l,ph,front:z>0})}
 const tail=new THREE.Group();tail.position.set(0,1.0,-1.15);tail.rotation.x=1.35;inner.add(tail);let p=tail;const segs=[];for(let k=0;k<8;k++){const sg=new THREE.Group();sg.position.y=k?-.28:0;sg.rotation.x=k?.06:0;p.add(sg);mk(sg,cylG(.82,1,1,6),cm,0,-.14,0,.2-k*.02,.3,.2-k*.02);mk(sg,coneG(.5,1,4),bone,0,-.1,.14-k*.01,.04,.12,.04,.9,0,0);segs.push(sg);p=sg}
 mk(p,new THREE.OctahedronGeometry(.5,0),bone,0,-.38,0,.22,.3,.04);
 mountSaddle(inner,1.56,0,.8);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.scale.setScalar(.92);
 return {g,inner,legs,neck,head,tail,segs,wings,t:0,nb:.55,tb:1.35,ry:.56,kind:'drake',fx:d.fx}}
function makeMount(i){const d=MOUNTS[i]||MOUNTS[0];const h=d.k==='tiger'?makeTiger(d):makeDrake(d);h.idx=i;return h}
function animMount(h,dt,spd){if(!h.kind){animHorse(h,dt,spd);return}h.t+=dt*(spd>.1?1:0)*(5+spd*.7);h.it=(h.it||0)+dt;const gal=Math.min(1,spd/6),ph=h.t;
 for(const L of h.legs){const a=ph+L.ph*6.283;L.u.rotation.x=Math.sin(a)*.8*gal+(1-gal)*Math.sin(h.it*.8+L.ph)*.02;L.l.rotation.x=Math.max(0,Math.sin(a+(L.front?-1:1)*.9))*(L.front?-1.1:1.2)*gal}
 h.inner.position.y=Math.abs(Math.sin(ph))*.1*gal+Math.sin(h.it*1.8)*.012;h.inner.rotation.x=Math.sin(ph)*.08*gal;h.neck.rotation.x=h.nb+Math.sin(ph+.6)*.08*gal+Math.sin(h.it*.7)*.04;h.head.rotation.y=Math.sin(h.it*.4)*.15*(1-gal);
 h.tail.rotation.x=h.tb-gal*.25+Math.sin(h.it*1.3)*.06;h.tail.rotation.z=Math.sin(h.it*1.1)*.2;h.segs.forEach((s,k)=>{if(k)s.rotation.z=Math.sin(h.it*1.6-k*.5)*.12})
 if(h.wings){for(const w of h.wings){const fl=gal>0?Math.sin(h.it*7)*.55*gal:0;w.wg.rotation.z=w.s*(-.1+fl)+w.s*(1-gal)*(1.0+Math.sin(h.it*.9)*.05);w.wg.rotation.y=w.s*(1-gal)*-.55}
  if(R1()<dt*(gal?2:.8)){const p=new THREE.Vector3(0,-.02,.62).applyMatrix4(h.head.matrixWorld);emit({x:p.x,y:p.y,z:p.z,col:h.fx,col2:0x333333,n:1,spd:.6,size:.25,life:.7,tex:'smoke',grav:-1.5,up:.6})}}}
function remountKind(){return (H&&H.look&&H.look.mount)|0}
toggleMount=function(){if(!playing||P.dead)return;if(P.mount){dismount();return}if(!mountOk()){msg('Dein Reittier kann nicht in die Gewölbe.','#aaa');return}if(P.chan)chanEnd();
 const h=makeMount(remountKind());h.g.position.set(P.x,0,P.z);h.g.rotation.y=P.model?P.model.root.rotation.y:0;scene.add(h.g);P.mount=h;P.mt=null;
 const fx=h.fx||0xffa040;emit({x:P.x,y:1,z:P.z,col:0x8a7a6a,n:14,add:false,tex:'smoke',spd:3,size:1.4,life:.8,grow:1,alpha:.5});impact(P.x,1.2,P.z,h.kind==='drake'?'fire':'holy',.6);if(h.kind==='drake')emit({x:P.x,y:.5,z:P.z,col:fx,n:24,spd:5,size:.3,life:.7,tex:'ember',up:3});sfx('roar',{drake:h.kind==='drake'});msg('Aufgesessen: '+MOUNTS[h.idx].n,'#e0c080')};
mountTick=function(dt,mv){const h=P.mount;if(!h||!P.model)return;if(!mountOk()){dismount();return}h.g.position.set(P.x,0,P.z);let da=P.model.root.rotation.y-h.g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));h.g.rotation.y+=da*Math.min(1,dt*10);P.model.root.rotation.y=h.g.rotation.y;
 animMount(h,dt,mv?6.4*1.9:0);P.model.root.position.y=(h.ry!=null?h.ry:RIDEY)+h.inner.position.y;h.hs=(h.hs||0)-dt;if(mv&&h.hs<=0){h.hs=h.kind==='drake'?.45:.2;sfx(h.kind==='drake'?'flap':'paw')}};
{const i=LOOK.findIndex(l=>l.k==='horse');const e={k:'mount',n:'Reittier',o:MOUNTS.map((m,j)=>[m.n,'m'+j])};if(i>=0)LOOK.splice(i,1,e);else LOOK.push(e);LOOKM.mount=e;delete LOOKM.horse}

/* ================= v13: MINIMAP + WORLD MAP ================= */
const EXPL=new Map();
function explFor(map){const k=(ZONE&&ZONE.key||'x')+':'+map.W+'x'+map.H;let e=EXPL.get(k);if(!e||e.length!==map.W*map.H){e=new Uint8Array(map.W*map.H);if(map.type==='town')e.fill(1);EXPL.set(k,e)}if(EXPL.size>30){EXPL.delete(EXPL.keys().next().value)}return e}
function mapPOI(){const L=[];if(!MAP)return L;
 if(ZONE.type==='town'){for(const w of merchW)L.push({x:w.x,z:w.z,k:w.d.k==='up'?'anvil':w.d.k==='sell'?'coin':w.d.k==='wpn'?'sword':w.d.k==='arm'?'shield':w.d.k==='jew'?'gem':'anc',n:w.d.n,t:w.d.t});
  if(stashW)L.push({x:stashW.x,z:stashW.z,k:'chest',n:'Lager',t:'Geteilt mit allen Helden'});
  if(mirela&&H){const q=qs();L.push({x:mirela.x,z:mirela.z,k:'quest',m:q.i>=QUESTS.length?'':q.st==='offer'?'!':q.st==='ready'?'?':'·',n:'Schwester Mirela',t:'Quests'})}
  L.push({x:tc(MAP.fire.cx),z:tc(MAP.fire.cy),k:'fire',n:'Feuer der Glutfeste'})}
 for(const p of portalsW)L.push({x:p.x,z:p.z,k:'portal',col:'#'+new THREE.Color(p.col).getHexString(),n:p.kind==='dun'?'Gewölbe der Asche':p.kind==='raid'?'Dungeons':p.kind==='town'?'Zur Glutfeste':p.kind==='down'?'Tiefer hinab':'Portal'});
 for(const c of chests)if(!c.open)L.push({x:c.x,z:c.z,k:'tchest',n:'Truhe'});return L}
function poiIcon(c,k,x,y,r,o){c.save();c.translate(x,y);c.lineJoin='round';
 const disc=(f,s)=>{c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=f;c.fill();c.lineWidth=Math.max(1,r*.16);c.strokeStyle=s;c.stroke()};const w=r*.55;c.lineWidth=Math.max(1.2,r*.18);c.strokeStyle='#fff';c.fillStyle='#fff';
 if(k==='quest'){c.font=`bold ${r*2}px Cinzel,serif`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='#000';c.strokeText(o.m||'!',0,r*.1);c.fillStyle='#ffd24a';c.fillText(o.m||'!',0,r*.1)}
 else if(k==='sword'){disc('#5a1810','#e0a060');c.beginPath();c.moveTo(-w,w);c.lineTo(w,-w);c.moveTo(-w*.6,w*.1);c.lineTo(-w*.1,w*.6);c.stroke()}
 else if(k==='shield'){disc('#1e2e4a','#a0c0e8');c.beginPath();c.moveTo(0,-w);c.lineTo(w,-w*.6);c.quadraticCurveTo(w,w*.5,0,w*1.1);c.quadraticCurveTo(-w,w*.5,-w,-w*.6);c.closePath();c.fill()}
 else if(k==='gem'){disc('#103a28','#70e0a0');c.beginPath();c.moveTo(0,-w);c.lineTo(w*.8,-w*.2);c.lineTo(0,w);c.lineTo(-w*.8,-w*.2);c.closePath();c.fillStyle='#90ffc0';c.fill()}
 else if(k==='anvil'){disc('#3a2a14','#ffb040');c.fillStyle='#ffd080';c.fillRect(-w,-w*.5,w*2,w*.5);c.fillRect(-w*.35,0,w*.7,w*.55);c.fillRect(-w*.8,w*.55,w*1.6,w*.3)}
 else if(k==='anc'){disc('#2a1040','#c080ff');c.beginPath();c.moveTo(0,-w);c.lineTo(w*.7,0);c.lineTo(0,w);c.lineTo(-w*.7,0);c.closePath();c.strokeStyle='#e0b0ff';c.stroke()}
 else if(k==='chest'||k==='tchest'){if(k==='chest')disc('#3a2410','#e8c070');c.fillStyle=k==='tchest'?'#ffc040':'#e8c070';c.fillRect(-w,-w*.35,w*2,w*1.1);c.fillStyle='#000';c.fillRect(-w,-w*.05,w*2,w*.12);if(k==='tchest'){c.strokeStyle='#000';c.lineWidth=1;c.strokeRect(-w,-w*.35,w*2,w*1.1)}}
 else if(k==='portal'){c.beginPath();c.arc(0,0,r*.8,0,7);c.lineWidth=r*.35;c.strokeStyle=o.col;c.stroke();c.beginPath();c.arc(0,0,r*.3,0,7);c.fillStyle='#fff';c.fill()}
 else if(k==='coin'){disc('#4a3410','#ffd24a');c.beginPath();c.arc(0,0,w*.75,0,7);c.fillStyle='#ffd24a';c.fill();c.fillStyle='#6a4a10';c.font=`bold ${w*1.3}px serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('G',0,w*.05)}
 else if(k==='fire'){c.beginPath();c.moveTo(0,-w*1.2);c.quadraticCurveTo(w,0,0,w);c.quadraticCurveTo(-w,0,0,-w*1.2);c.fillStyle='#ff8a30';c.fill()}
 c.restore()}
function drawMap(c,cw,chh,cx,cz,s,big){const W=MAP.W,Hh=MAP.H,e=explored;c.clearRect(0,0,cw,chh);const ox=cw/2-cx*s,oy=chh/2-cz*s;const tx=i=>ox+(i*T)*s,ty=j=>oy+(j*T)*s,ts=T*s;
 const i0=Math.max(0,Math.floor(-ox/ts)-1),i1=Math.min(W-1,Math.ceil((cw-ox)/ts)+1),j0=Math.max(0,Math.floor(-oy/ts)-1),j1=Math.min(Hh-1,Math.ceil((chh-oy)/ts)+1);const town=MAP.type==='town';
 c.fillStyle=town?'#4a3c2a':'#6a5640';for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const v=MAP.g[j*W+i];if(e[j*W+i]&&(v!==1))c.fillRect(Math.floor(tx(i)),Math.floor(ty(j)),Math.ceil(ts)+1,Math.ceil(ts)+1)}
 if(town&&MAP.roads){c.strokeStyle='#8a7656';c.lineCap='round';for(const q of MAP.roads){c.lineWidth=q[4]*2*s;c.beginPath();c.moveTo(ox+q[0]*s,oy+q[1]*s);c.lineTo(ox+q[2]*s,oy+q[3]*s);c.stroke()}c.fillStyle='#8a7656';c.beginPath();c.arc(ox+tc(MAP.fire.cx)*s,oy+tc(MAP.fire.cy)*s,7.5*s,0,7);c.fill()}
 if(town){c.fillStyle='#1e150e';for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(MAP.g[j*W+i]===3)c.fillRect(Math.floor(tx(i)),Math.floor(ty(j)),Math.ceil(ts)+1,Math.ceil(ts)+1)}
 c.strokeStyle=town?'rgba(220,190,140,.75)':'rgba(236,206,150,.85)';c.lineWidth=Math.max(1,s*.9);c.beginPath();const fl=(i,j)=>i>=0&&j>=0&&i<W&&j<Hh&&MAP.g[j*W+i]!==1;
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(!e[j*W+i]||!fl(i,j))continue;const x=tx(i),y=ty(j);if(!fl(i,j-1)){c.moveTo(x,y);c.lineTo(x+ts,y)}if(!fl(i,j+1)){c.moveTo(x,y+ts);c.lineTo(x+ts,y+ts)}if(!fl(i-1,j)){c.moveTo(x,y);c.lineTo(x,y+ts)}if(!fl(i+1,j)){c.moveTo(x+ts,y);c.lineTo(x+ts,y+ts)}}c.stroke();
 const seen=(x,z)=>e[Math.floor(z/T)*W+Math.floor(x/T)];const px=x=>ox+x*s,py=z=>oy+z*s;
 for(const m of mons)if(!m.dying&&seen(m.x,m.z)){const b=m.boss||MON[m.type].boss;c.fillStyle=b?'#ff3030':m.elite?'#ffa030':'#d83a30';c.beginPath();c.arc(px(m.x),py(m.z),b?(big?6:4.5):m.elite?2.8:2,0,7);c.fill();if(b){c.strokeStyle='#000';c.lineWidth=1.5;c.stroke()}}
 const ir=big?11:7.5;const pois=mapPOI();for(const o of pois){if(!seen(o.x,o.z))continue;poiIcon(c,o.k,px(o.x),py(o.z),o.k==='tchest'?ir*.8:ir,o)}
 if(big){c.font='13px Cinzel,serif';c.textAlign='left';c.textBaseline='middle';for(const o of pois){if(!seen(o.x,o.z)||!o.n||o.k==='tchest')continue;const x=px(o.x)+ir+5,y=py(o.z);c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.85)';c.strokeText(o.n,x,y);c.fillStyle=o.k==='quest'?'#ffd24a':'#f0e0c0';c.fillText(o.n,x,y)}}
 c.fillStyle='#4fc3f7';for(const r of NET.remote.values())if(r.zk===ZONE.key){c.beginPath();c.arc(px(r.x),py(r.z),big?5:3.5,0,7);c.fill()}
 const a=P.model?P.model.root.rotation.y:0;c.save();c.translate(px(P.x),py(P.z));c.rotate(-a+Math.PI);const ar=big?10:7;c.beginPath();c.moveTo(0,-ar);c.lineTo(ar*.7,ar*.75);c.lineTo(0,ar*.35);c.lineTo(-ar*.7,ar*.75);c.closePath();c.fillStyle='#fff';c.shadowColor='#ffd060';c.shadowBlur=8;c.fill();c.shadowBlur=0;c.strokeStyle='#2a1a0a';c.lineWidth=1.2;c.stroke();c.restore()}
updMini=function(){if(!MAP||!explored)return;const W=MAP.W;const ci=Math.floor(P.x/T),cj=Math.floor(P.z/T);for(let j=cj-8;j<=cj+8;j++)for(let i=ci-8;i<=ci+8;i++)if(i>=0&&j>=0&&i<W&&j<MAP.H&&(i-ci)*(i-ci)+(j-cj)*(j-cj)<=64)explored[j*W+i]=1;
 const c=$('mini'),dpr=Math.min(2,window.devicePixelRatio||1),cw=c.clientWidth||190;if(c.width!==Math.round(cw*dpr)){c.width=c.height=Math.round(cw*dpr)}const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 x.save();x.beginPath();x.arc(cw/2,cw/2,cw/2-2,0,7);x.clip();drawMap(x,cw,cw,P.x,P.z,cw/(2*15*T)*1.0,false);x.restore();
 if(!$('bigmap').classList.contains('hidden'))drawBig()};
function drawBig(){const c=$('bigmap'),dpr=Math.min(2,window.devicePixelRatio||1),w=innerWidth,h=innerHeight;if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 const s=Math.min(w*.8/(MAP.W*T),h*.8/(MAP.H*T));drawMap(x,w,h,MAP.W*T/2,MAP.H*T/2,s,true);x.font='22px Cinzel,serif';x.textAlign='center';x.fillStyle='#f0c860';x.fillText($('zone').childNodes[0]?$('zone').childNodes[0].textContent:'',w/2,44);x.font='13px sans-serif';x.fillStyle='#bfae94';x.fillText('Tab schließt die Karte',w/2,66)}
function toggleBig(f){const b=$('bigmap');const open=f??b.classList.contains('hidden');b.classList.toggle('hidden',!open);if(open)drawBig()}

/* ================= v13: TOWN LIFE ================= */
let critters=[];
function makeChicken(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);const wh=M([0xf0ece0,0x8a5a2a,0x2a2220][R1()*3|0],'cloth',{ro:.9});mk(b,GEO.sph,wh,0,.22,0,.14,.13,.18);mk(b,GEO.sph,wh,0,.36,.12,.08,.09,.08);mk(b,coneG(.5,1,4),M(0xe0a020,'plain'),0,.35,.21,.025,.06,.025,Math.PI/2,0,0);mk(b,GEO.box,M(0xd02020,'plain'),0,.46,.12,.02,.06,.06);mk(b,GEO.box,wh,0,.3,-.16,.06,.12,.08,-.5,0,0);
 for(const s of [-1,1])mk(g,cylG(.5,.5,1,4),M(0xe0a020,'plain'),s*.05,.06,0,.015,.14,.015);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return {g,b}}
function makeDog(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);const fm=M(0x6a4a2a,'cloth',{ro:.9}),dk=M(0x2a1a10,'cloth');mk(b,GEO.sph,fm,0,.42,0,.2,.2,.38);const hd=new THREE.Group();hd.position.set(0,.6,.34);b.add(hd);mk(hd,GEO.sph,fm,0,0,0,.15,.14,.16);mk(hd,GEO.sph,fm,0,-.04,.14,.08,.07,.1);mk(hd,GEO.sph,dk,0,-.02,.24,.03,.025,.025);for(const s of [-1,1])mk(hd,GEO.box,dk,s*.11,.04,-.02,.03,.14,.08,0,0,s*.3);
 const legs=[];for(const [x,z] of [[-.1,.2],[.1,.2],[-.1,-.22],[.1,-.22]]){const l=new THREE.Group();l.position.set(x,.32,z);g.add(l);mk(l,cylG(.5,.5,1,5),fm,0,-.16,0,.06,.32,.06);legs.push(l)}const tl=new THREE.Group();tl.position.set(0,.5,-.36);b.add(tl);mk(tl,cylG(.5,1,1,5),fm,0,.12,0,.03,.25,.04);tl.rotation.x=-.8;g.traverse(o=>{if(o.isMesh)o.castShadow=true});return {g,b,legs,tl,hd}}
function townLife(map,fx,fz){critters=[];const add=(o,x,z,kind,box)=>{o.g.position.set(x,0,z);o.g.userData.dyn=1;zoneGroup.add(o.g);critters.push(Object.assign(o,{x,z,kind,box,tx:x,tz:z,w:R1()*2,t:R1()*9}))};
 for(let k=0;k<5;k++)add(makeChicken(),22+R1()*4,51.5+R1()*4,'hen',[21,51,27,57]);add(makeDog(),fx+6,fz+3,'dog',null)}
function critTick(dt,t){if(ZONE.type!=='town')return;const fx=tc(MAP.fire.cx),fz=tc(MAP.fire.cy);for(const c of critters){c.t+=dt;const dx=c.tx-c.x,dz=c.tz-c.z,d=Math.hypot(dx,dz);
  if(d<.15){c.w-=dt;if(c.w<=0){if(c.kind==='hen'){c.tx=c.box[0]+R1()*(c.box[2]-c.box[0]);c.tz=c.box[1]+R1()*(c.box[3]-c.box[1]);c.w=1+R1()*3}else{const a=R1()*6.283,rr=6+R1()*1.2;c.tx=fx+Math.cos(a)*rr;c.tz=fz+Math.sin(a)*rr;if(R1()<.3){c.tx=P.x+(R1()-.5)*3;c.tz=P.z+(R1()-.5)*3;if(!walk(c.tx,c.tz)||Math.hypot(c.tx-fx,c.tz-fz)>14){c.tx=fx+Math.cos(a)*rr;c.tz=fz+Math.sin(a)*rr}}c.w=2+R1()*4}}
   if(c.kind==='hen'){c.b.rotation.x=Math.max(0,Math.sin(c.t*5))*.6;c.b.position.y=0}else{c.b.position.y=Math.sin(c.t*1.5)*.01;c.legs.forEach(l=>l.rotation.x*=.8);c.tl.rotation.z=Math.sin(c.t*(d<.15?3:9))*.5;c.hd.rotation.x=Math.sin(c.t*.7)*.1}}
  else{const sp=c.kind==='hen'?1.1:2.6;c.x+=dx/d*Math.min(d,sp*dt);c.z+=dz/d*Math.min(d,sp*dt);c.g.rotation.y=Math.atan2(dx,dz);if(c.kind==='hen'){c.b.rotation.x=0;c.b.position.y=Math.abs(Math.sin(c.t*14))*.04}else{c.legs.forEach((l,k)=>l.rotation.x=Math.sin(c.t*14+(k%3?Math.PI:0))*.6);c.b.position.y=Math.abs(Math.sin(c.t*14))*.03;c.tl.rotation.z=Math.sin(c.t*12)*.4}}
  c.g.position.set(c.x,0,c.z)}}

{const _ut=updTown;updTown=function(dt,t){_ut(dt,t);critTick(dt,t)}}


/* loot lights: fixed pool, no shader recompiles when loot drops */
const LOOTL=[];for(let i=0;i<5;i++){const l=new THREE.PointLight(0xffffff,0,7,2);scene.add(l);LOOTL.push(l)}
function lootLights(){const c=[];for(const l of loot)if(l.lc!=null&&!l.fly)c.push([(l.x-P.x)**2+(l.z-P.z)**2,l]);c.sort((a,b)=>a[0]-b[0]);
 for(let i=0;i<LOOTL.length;i++){const L=LOOTL[i],e=c[i];if(e&&e[0]<900){const l=e[1];L.color.setHex(l.lc);L.intensity=l.li*(0.85+Math.sin((l.t||0)*3)*.15);L.distance=l.li>2.5?9:7;L.position.set(l.x,1,l.z)}else L.intensity=0}}
/* ================= ADMIN + MERCHANTS ================= */
const ADM={mult:1,god:0,nocd:0,speed:1};
function boostItem(it,f){it.b=Math.round(it.b*f);it.a=it.a.map(([k,v])=>[k,AFX[k].p?Math.round(v*f*10)/10:Math.round(v*f)]);return it}
function ancItem(slot,il){const it=boostItem(makeItem(slot,il,3),1.35);it.anc=1;it.n='Ahnen-'+it.n;return it}

/* ---- merchants ---- */
const MERCH=[
 {k:'wpn',n:'Brann',t:'Waffenschmied',mdl:'knight',col:0x7a1a10,ox:-4.6,oz:-9.5,say:'Geschmiedet im Feuer der Glutfeste. Keine Klinge verlässt meine Esse ohne Meisterzeichen.'},
 {k:'arm',n:'Hilde',t:'Rüstungsschmiedin',mdl:'hunter',col:0x2a3a5a,ox:4.6,oz:-9.5,say:'Platte, Leder, Kettenhemd. Alles hält mehr aus als du.'},
 {k:'jew',n:'Oswin',t:'Juwelier',mdl:'caller',col:0x1a5a3a,ox:-4.6,oz:1.6,say:'Ringe und Amulette mit Kräften, die nur Wenige tragen.'},
 {k:'up',n:'Gorrim',t:'Meisterschmied',mdl:'barb',col:0x5a2a10,ox:-4.6,oz:-16.5,say:'Jede Stufe kostet Schweiß und Gold.'},
 {k:'anc',n:'Die Verhüllte',t:'Händlerin der Ahnen',mdl:'mage',col:0x3a1a5a,ox:4.6,oz:1.6,say:'Uralte Gegenstände. Stärker als alles, was im Gewölbe fällt. Ihr Preis ist hoch.'}];
let merchW=[];
function stall(g,col){const cm=M(col,'cloth',{side:1});for(const [a,b] of [[-1.3,-.9],[1.3,-.9],[-1.3,.9],[1.3,.9]])mk(g,cylG(.5,.5,1,6),M(0x3a2414,'wood'),a,1.2,b,.09,2.4,.09);
 const aw=mk(g,GEO.box,cm,0,2.5,-.2,3,.05,2,.12,0,0);mk(g,GEO.box,M(0xb08a3a,'gold'),0,2.32,1.02,3,.08,.04);for(let k=0;k<7;k++)mk(g,GEO.box,cm,-1.35+k*.45,2.2,1.06,.22,.36,.02,0,0,0);
 mk(g,GEO.box,M(0x5a3a22,'wood'),0,.85,.7,2.6,.1,.75);mk(g,GEO.box,M(0x3a2414,'wood'),0,.42,.7,2.5,.8,.6);return aw}
function merchProps(g,k,col){
 if(k==='up'){mk(g,GEO.box,M(0x2a2a2e,'metal'),-.5,1.05,.7,.6,.24,.32);mk(g,coneG(.5,1,4),M(0x2a2a2e,'metal'),-.15,1.08,.7,.22,.42,.22,0,0,Math.PI/2);const fo=mk(g,GEO.box,wmat('wall',{c:0x6a6058,bs:.05}),1.5,.7,-.3,1,1.4,1);mk(g,GEO.box,M(0xff8a20,'plain',{e:0xff5000,ei:4}),1.5,1.1,.21,.6,.4,.05);addGlow(g,0xff7020,2.2,1.5,1.1,.3);for(let q=0;q<4;q++)mk(g,cylG(.5,.5,1,6),M(0x8a8a90,'metal'),-1.2+q*.12,1.2,.4,.03,.5,.03,0,0,.3)}
 else if(k==='wpn'){mk(g,GEO.box,M(0x2a2a2e,'metal'),-.7,1.05,.7,.55,.22,.3);mk(g,coneG(.5,1,4),M(0x2a2a2e,'metal'),-.35,1.08,.7,.2,.4,.2,0,0,Math.PI/2);
  const fo=mk(g,GEO.box,wmat('wall',{c:0x6a6058,bs:.05}),1.6,.6,-.4,.9,1.2,.9);mk(g,GEO.box,M(0xff6a20,'plain',{e:0xff4000,ei:3}),1.6,1.0,.06,.5,.3,.05);addGlow(g,0xff6a20,1.6,1.6,1.05,.2);
  for(let q=0;q<3;q++){const s=new THREE.Group();s.position.set(.2+q*.35,.92,.55);s.rotation.set(0,0,Math.PI/2-.15);g.add(s);sword(s,[0xb8c0cc,0xc9a040,0x9ad0b0][q],.55)}}
 else if(k==='arm'){const st=new THREE.Group();st.position.set(-1.6,0,-.3);g.add(st);mk(st,cylG(.5,.5,1,6),M(0x3a2414,'wood'),0,.8,0,.08,1.6,.08);mk(st,GEO.box,M(0x8a8f98,'metal'),0,1.35,0,.55,.6,.32);
  mk(st,GEO.sph,M(0x8a8f98,'metal'),0,1.85,0,.24,.26,.24);mk(st,GEO.box,M(0xb08a3a,'gold'),0,1.35,.17,.08,.5,.02);for(const s of [-1,1])mk(st,GEO.sph,M(0x8a8f98,'metal'),s*.34,1.58,0,.17,.12,.17);
  for(let q=0;q<2;q++){const sh=new THREE.Group();sh.position.set(.3+q*.7,1.05,.6);sh.rotation.x=-1.2;g.add(sh);mk(sh,cylG(.5,.5,1,16),M([0x7a1a10,0x2a3a5a][q],'metal'),0,0,0,.6,.06,.6);mk(sh,GEO.sph,M(0xb08a3a,'gold'),0,.04,0,.12,.06,.12)}}
 else if(k==='jew'){for(let q=0;q<6;q++){const c=[0xff3040,0x40a0ff,0x40ff90,0xffd040,0xc060ff,0xffffff][q];mk(g,new THREE.OctahedronGeometry(.5),M(c,'plain',{e:c,ei:1.6,ro:.1}),-.9+q*.36,1.02,.7,.09,.14,.09);addGlow(g,c,.28,-.9+q*.36,1.02,.7)}
  for(const s of [-1,1]){mk(g,cylG(.5,.5,1,8),M(0xe8e0d0,'plain'),s*1.05,1.05,.55,.06,.24,.06);addGlow(g,0xffb060,.45,s*1.05,1.22,.55)}mk(g,torG(.5,.1),M(0xc9a040,'gold'),.2,1.0,.85,.22,.22,.22,Math.PI/2,0,0)}
 else{const rn=mk(g,new THREE.RingGeometry(.7,.9,40),new THREE.MeshBasicMaterial({color:0xb070ff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,toneMapped:false,side:THREE.DoubleSide,depthWrite:false}),0,.06,-.3,1,1,1,-Math.PI/2,0,0);
  const fl=new THREE.Group();fl.position.set(0,1.6,.6);fl.userData.dyn=1;rn.userData.dyn=1;g.add(fl);const it=itemModel({s:'weapon',r:3,wk:WK[H?H.cls:'knight'],v:1,lg:'x',il:40});it.scale.setScalar(.7);fl.add(it);addGlow(fl,0xb070ff,1.1,0,0,0);g.userData.float=fl;g.userData.rune=rn;
  for(const s of [-1,1]){mk(g,GEO.box,M(col,'cloth',{side:1}),s*1.45,1.5,1,.5,1.6,.03);mk(g,GEO.box,M(0xb08a3a,'gold'),s*1.45,2.3,1,.56,.05,.05)}}}
function buildMerchants(map){merchW.forEach(w=>w.tag&&w.tag.remove());merchW=[];const fx=tc(map.fire.cx),fz=tc(map.fire.cy),W=map.W;
 for(const d of MERCH){const x=fx+d.ox,z=fz+d.oz,g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=d.ox<0?Math.PI/2:-Math.PI/2;zoneGroup.add(g);stall(g,d.col);merchProps(g,d.k,d.col);
  g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});const ch=makeHero(d.mdl);const np=new THREE.Vector3(0,0,1.75).applyEuler(g.rotation).add(g.position);ch.root.position.copy(np);ch.root.rotation.y=g.rotation.y;ch.root.userData.dyn=1;zoneGroup.add(ch.root);
  torches.push({x:np.x,z:np.z,y:2.1,f:addGlow(zoneGroup,0xffa050,.01,np.x,2.1,np.z),s:.01,ph:0,house:1});
  const tag=document.createElement('div');tag.className='mtag';tag.innerHTML=`<b>${esc(d.n)}</b><span>${esc(d.t)}</span>`;numsEl.appendChild(tag);
  const ci=Math.floor(x/T),cj=Math.floor(z/T);map.g[cj*W+ci]=3;merchW.push({d,g,ch,x:np.x,z:np.z,cx:x,cz:z,tag})}}
function clearMerchants(){if(mirela){mirela.tag.remove();mirela=null}for(const w of merchW)if(w.tag)w.tag.remove();merchW=[];if(stashW){stashW.tag.remove();stashW=null}}
function updMerch(t){const town=ZONE.type==='town'&&playing;if(!town&&!$('pShop').classList.contains('hidden'))toggle('pShop',false);for(const w of merchW){if(!town){w.tag.style.display='none';continue}
  if(!w.ch.gl&&GL.c[glf(w.d.mdl)]){zoneGroup.remove(w.ch.root);const r=w.ch.root.rotation.y;w.ch=glChar(w.d.mdl);w.ch.root.position.set(w.x,0,w.z);w.ch.root.rotation.y=r;w.ch.root.userData.dyn=1;zoneGroup.add(w.ch.root)}
  const near=Math.hypot(P.x-w.x,P.z-w.z)<9;const want=near?Math.atan2(P.x-w.x,P.z-w.z):w.g.rotation.y;w.ch.root.position.set(w.x,0,w.z);let da=want-w.ch.root.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));w.ch.root.rotation.y+=da*.05;animRig(w.ch,t,0,0);
  const u=w.g.userData;if(u.float){u.float.position.y=1.6+Math.sin(t*1.6)*.1;u.float.rotation.y=t*.9}if(u.rune)u.rune.rotation.z=t*.5;
  const [sx,sy,ok]=scr(w.x,2.55,w.z);if(!ok||Math.hypot(P.x-w.x,P.z-w.z)>22){w.tag.style.display='none';continue}w.tag.style.display='block';w.tag.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`}}
function nearMerchant(){if(ZONE.type!=='town')return null;for(const w of merchW)if(Math.hypot(P.x-w.x,P.z-w.z)<3.4)return w;return null}

/* ---- stock ---- */
function shopKey(){return H.lvl+'|'+H.pl+'|'+(H.shopN||0)}
function stockFor(k){if(k==='up')return [];const il=Math.min(99,H.lvl+4),L=Math.min(99,H.lvl+10);const arm=['helm','chest','gloves','pants','boots'];
 if(k==='wpn')return [0,1,2,3,4,5].map(i=>boostItem(makeItem('weapon',il,i<4?3:2),1.2));
 if(k==='arm')return [...arm.map(s=>boostItem(makeItem(s,il,3),1.2)),...[0,1,2].map(()=>boostItem(makeItem(arm[R1()*5|0],il,2),1.2))];
 if(k==='jew')return ['amulet','amulet','ring','ring','ring','ring'].map((s,i)=>boostItem(makeItem(s,il,i%3?3:2),1.2));
 return ['weapon',arm[R1()*5|0],R1()<.5?'amulet':'ring',arm[R1()*5|0]].map(s=>ancItem(s,L))}
function ensureStock(){if(!H.shop||H.shop.key!==shopKey()){H.shop={key:shopKey(),st:{}};for(const d of MERCH)H.shop.st[d.k]=stockFor(d.k)}}
function price(it){return Math.round(gambleCost()*(it.r===3?5:it.r===2?2:1)*(it.anc?3.5:1)*(1+Math.max(0,it.il-H.lvl)*.04))}
let shopK='wpn';
function openShop(k){ensureStock();shopK=k;toggle('pChar',true);toggle('pShop',true);renderShop()}
function renderShop(){if(!H||$('pShop').classList.contains('hidden'))return;ensureStock();const d=MERCH.find(m=>m.k===shopK);$('shopT').textContent=d.n+' · '+d.t;$('shopG').textContent=fmt(H.gold)+' Gold';
 if(shopK==='up'){const b=$('shopBody');b.innerHTML=`<div class="tabs">${MERCH.map(m=>`<button data-mk="${m.k}" class="${m.k===shopK?'on':''}">${esc(m.t)}</button>`).join('')}</div>`+renderUpgrade();b.querySelectorAll('[data-mk]').forEach(el=>el.onclick=()=>{shopK=el.dataset.mk;renderShop()});bindUpgrade(b);return}
 let h=`<div class="tabs">${MERCH.map(m=>`<button data-mk="${m.k}" class="${m.k===shopK?'on':''}">${esc(m.t)}</button>`).join('')}</div><p class="muted say">„${esc(d.say)}“</p><div class="shopg">`;
 const st=H.shop.st[shopK]||(H.shop.st[shopK]=[]);if(!st.length)h+='<p class="muted">Ausverkauft. Komm nach deinem nächsten Stufenaufstieg wieder oder lass neue Ware bringen.</p>';
 st.forEach((it,i)=>{const p=price(it),ok=H.gold>=p,sc=cmpItem(it).score;h+=`<div class="sc r${it.r}${it.anc?' anc':''}" data-si="${i}"><div class="cell r${it.r}"><img src="${iconFor(it)}" alt="">${sc>.002?'<span class="badge up">▲</span>':sc<-.002?'<span class="badge dn">▼</span>':''}</div>
  <div class="si"><b style="color:${RAR[it.r].c}">${esc(it.n)}</b><small>${SLOTN[it.s]} · Stufe ${it.il} · ${ipow(it)} Macht</small><div class="row"><button data-buy="${i}" ${ok?'':'disabled'}>Kaufen · ${fmt(p)} Gold</button><button data-buye="${i}" ${ok?'':'disabled'}>Kaufen und anlegen</button></div></div></div>`});
 h+='</div>';if(shopK==='jew'){const T=clamp(1+Math.floor(H.lvl/14),1,4);h+='<h3 class="sub">Edelsteine</h3><div class="gshop">'+GEMS.map(g=>{const k=gemKey(g.id,T),p=Math.round(60*Math.pow(2.4,T)*(1+H.lvl/20));return `<button data-bgem="${k}" data-p="${p}" ${H.gold>=p?'':'disabled'} title="${esc(gemName(k))}"><img src="${gemIcon(k,36)}" alt=""><small>${esc(g.n)}</small><small>${fmt(p)}</small></button>`}).join('')+'</div><p class="muted">Sockel setzt du im Heldenfenster unter „Edelsteine“ ein.</p>'}
 h+=`<div class="bh" style="margin-top:10px"><span class="muted">Neue Ware für ${fmt(gambleCost())} Gold</span><button id="reroll">Neue Ware</button></div>`;
 const b=$('shopBody');b.innerHTML=h;
 b.querySelectorAll('[data-mk]').forEach(el=>el.onclick=()=>{shopK=el.dataset.mk;renderShop()});
 b.querySelectorAll('[data-si]').forEach(el=>{const i=+el.dataset.si;el.onmouseenter=e=>showShopTip(H.shop.st[shopK][i],e);el.onmousemove=placeTip;el.onmouseleave=hideTip});
 b.querySelectorAll('[data-buy]').forEach(el=>el.onclick=()=>buy(+el.dataset.buy,false));b.querySelectorAll('[data-buye]').forEach(el=>el.onclick=()=>buy(+el.dataset.buye,true));
 b.querySelectorAll('[data-bgem]').forEach(el=>{const k=el.dataset.bgem;el.onmouseenter=e=>{tip.innerHTML=`<b style="color:${gemOf(k).g.c}">${esc(gemName(k))}</b><div class="muted" style="margin-top:4px">Waffe: ${esc(gemEff(k,'w').d)}<br>Rüstung: ${esc(gemEff(k,'a').d)}<br>Schmuck: ${esc(gemEff(k,'j').d)}</div>`;tip.classList.remove('wide');tip.classList.remove('hidden');placeTip(e)};el.onmousemove=placeTip;el.onmouseleave=hideTip;el.onclick=()=>{const p=+el.dataset.p;if(H.gold<p)return;H.gold-=p;addGem(k);merchSay('jew','buy');msg('Gekauft: '+gemName(k),gemOf(k).g.c);renderShop();save()}});
 $('reroll').onclick=()=>{const c=gambleCost();if(H.gold<c){msg('Nicht genug Gold.','#ff8a80');return}H.gold-=c;H.shopN=(H.shopN||0)+1;ensureStock();renderShop();renderChar();save()}}
function showShopTip(it,e){const c=cmpItem(it);const left=itemHtml(it)+cmpHtml(c)+`<div class="cmp">Preis: ${fmt(price(it))} Gold${it.anc?' · Ahnengegenstand: 35 % stärkere Werte':' · Meisterwerk: 20 % stärkere Werte'}</div>`;
 if(c.old){tip.innerHTML=`<div class="cols"><div>${left}</div><div class="old"><div class="lbl">Angelegt</div>${itemHtml(c.old)}</div></div>`;tip.classList.add('wide')}else{tip.innerHTML=left+'<div class="cmp">Der Platz ist noch leer.</div>';tip.classList.remove('wide')}tip.classList.remove('hidden');placeTip(e)}
function buy(i,eq){const st=H.shop.st[shopK],it=st[i];if(!it)return;const p=price(it);if(H.gold<p){msg('Nicht genug Gold.','#ff8a80');return}if(H.inv.length>=INVMAX){msg('Inventar voll.','#ff8a80');return}
 H.gold-=p;st.splice(i,1);H.inv.push(it);sfx('buy');msg('Gekauft: '+it.n,RAR[it.r].c);emit({x:P.x,y:1.2,z:P.z,col:0xffe080,col2:0xffa020,n:14,spd:4,size:.3,life:.5,streak:1,tex:'spark',up:1.5});
 if(eq)equip(H.inv.length-1);hideTip();renderChar();renderShop();save()}

/* ---- admin ---- */
const XPR=[15,50,200],DRR=[2.5,6,15],DMR=[1,10,100],SPR=[1,1.5,2];
const cyc=(a,v)=>a[(a.indexOf(v)+1)%a.length];
function renderAdmin(){if(!H)return;const on=v=>v?' on':'';
 $('admBody').innerHTML=`<p class="muted">Werkzeuge zum Testen. Sie gelten nur für dich.</p>
 <h3 class="sub">Charakter · Stufe ${H.lvl}${H.pl?' · Paragon '+H.pl:''}</h3><div class="ag"><button data-a="l1">+1 Stufe</button><button data-a="l5">+5 Stufen</button><button data-a="lmax">Stufe 40</button><button data-a="p10">+10 Paragon</button><button data-a="sp">+5 Fertigkeitspunkte</button><button data-a="pp">+10 Paragonpunkte</button><button data-a="pfill">Alle Paragon-Bretter füllen</button></div>
 <h3 class="sub">Gold · ${fmt(H.gold)}</h3><div class="ag"><button data-a="g1">+10.000</button><button data-a="g2">+100.000</button><button data-a="g3">+1 Mio.</button></div>
 <h3 class="sub">Gegenstände</h3><div class="ag"><button data-a="geq">Legendäre Ausrüstung anlegen</button><button data-a="ginv">6 Legendäre ins Inventar</button><button data-a="ganc">Ahnen-Waffe</button><button data-a="gset">Klassenset anlegen</button><button data-a="gems">Edelsteine</button><button data-a="sock">Sockel füllen</button><button data-a="upmax">Ausrüstung maximal aufwerten</button><button data-a="gclr">Inventar leeren</button></div>
 <h3 class="sub">Kampf</h3><div class="ag"><button data-a="god" class="tg${on(ADM.god)}">Unverwundbar: ${ADM.god?'an':'aus'}</button><button data-a="cd" class="tg${on(ADM.nocd)}">Ohne Abklingzeit: ${ADM.nocd?'an':'aus'}</button><button data-a="dm" class="tg${on(ADM.mult>1)}">Schaden ×${ADM.mult}</button><button data-a="spd" class="tg${on(ADM.speed>1)}">Lauftempo ×${String(ADM.speed).replace('.',',')}</button></div>
 <h3 class="sub">Welt</h3><div class="ag"><button data-a="kill">Alle Gegner töten</button><button data-a="heal">Heilen und Tränke füllen</button><button data-a="town">Zur Glutfeste</button></div>
 <div class="ag" style="margin-top:6px"><span class="muted">Gewölbe Tiefe</span><input id="admD" type="number" min="1" max="99" value="${Math.max(1,ZONE.depth+1)}" style="width:70px"><button data-a="dun">Teleport</button></div>
 <h3 class="sub">Raten</h3><div class="ag"><button data-a="xp" class="tg">Erfahrung ×${RATE.xp}</button><button data-a="dr" class="tg">Beute ×${String(RATE.drop).replace('.',',')}</button></div>`;
 const d=$('admD');d.onfocus=()=>P.typing=1;d.onblur=()=>P.typing=0;
 $('admBody').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{adm(b.dataset.a);renderAdmin()})}
function admLvl(n){const t=Math.min(MAXL,H.lvl+n);if(t===H.lvl){msg('Maximalstufe erreicht. Nutze Paragon.','#aaa');return}H.lvl=t;H.xp=0;levelUp(false);buildBar()}
function adm(a){const host=!isClient();
 switch(a){case 'l1':admLvl(1);break;case 'l5':admLvl(5);break;case 'lmax':admLvl(MAXL);break;
 case 'p10':if(H.lvl<MAXL){msg('Paragon gibt es erst ab Stufe 40.','#aaa');break}H.pl+=10;H.pxp=0;levelUp(true);break;
 case 'sp':H.spx=(H.spx||0)+5;msg('+5 Fertigkeitspunkte','#ffd24a');$('bSkill').classList.add('note');break;case 'pp':H.ppx=(H.ppx||0)+10;msg('+10 Paragonpunkte','#c6b0ff');$('bPar').classList.add('note');break;
 case 'pfill':admFillParagon();break;
 case 'g1':H.gold+=1e4;break;case 'g2':H.gold+=1e5;break;case 'g3':H.gold+=1e6;break;
 case 'geq':{const il=Math.min(99,H.lvl+4);for(const s of ['weapon','helm','chest','gloves','pants','boots','amulet'])H.eq[s]=boostItem(makeItem(s,il,3),1.2);H.eq.ring1=boostItem(makeItem('ring',il,3),1.2);H.eq.ring2=boostItem(makeItem('ring',il,3),1.2);compute();P.hp=STATS.maxhp;dressHero(P.model);msg('Legendäre Ausrüstung angelegt.','#ff9a3a');break}
 case 'ginv':for(let k=0;k<6&&H.inv.length<INVMAX;k++)H.inv.push(makeItem(SLOTSPOOL[R1()*SLOTSPOOL.length|0],Math.min(99,H.lvl+2),3));msg('Legendäre Gegenstände im Inventar.','#ff9a3a');break;
 case 'ganc':if(H.inv.length>=INVMAX){msg('Inventar voll.','#ff8a80');break}H.inv.push(ancItem('weapon',Math.min(99,H.lvl+10)));msg('Ahnen-Waffe im Inventar.','#c6b0ff');break;
 case 'gclr':H.inv=[];break;
 case 'upmax':for(const k of EQS){const it=H.eq[k];if(it)upgradeItem(it,itemCap(it)-it.il)}compute();P.hp=STATS.maxhp;msg('Ausrüstung maximal aufgewertet.','#ffb060');break;
 case 'gems':for(const g of GEMS){addGem(gemKey(g.id,5),3);addGem(gemKey(g.id,3),3)}msg('Edelsteine erhalten.','#c6b0ff');break;
 case 'sock':for(const k of EQS){const it=H.eq[k];if(it&&SOCKMAX[it.s]){it.so=SOCKMAX[it.s];it.g=it.g||[]}}compute();msg('Alle Sockel geöffnet.','#c6b0ff');break;
 case 'gset':{const il=Math.min(99,H.lvl+2);for(const sl of SETSLOTS)H.eq[sl]=makeSetItem(H.cls,sl,il);compute();P.hp=STATS.maxhp;dressHero(P.model);msg(SETS[H.cls].n+' angelegt.','#3cff70');break}
 case 'god':ADM.god^=1;break;case 'cd':ADM.nocd^=1;break;case 'dm':ADM.mult=cyc(DMR,ADM.mult);break;case 'spd':ADM.speed=cyc(SPR,ADM.speed);break;
 case 'kill':if(!host){msg('Nur der Gruppenleiter kann das.','#aaa');break}{let n=0;for(const m of mons.slice())if(!m.dying&&m.hp>0){killMon(m);n++}msg(n+' Gegner getötet.','#ffd24a')}break;
 case 'heal':P.hp=STATS.maxhp;P.pot=4;P.res=100;break;
 case 'town':if(!host){msg('Nur der Gruppenleiter kann das.','#aaa');break}if(ZONE.type!=='town')enterTown();break;
 case 'dun':if(!host){msg('Nur der Gruppenleiter kann das.','#aaa');break}{const dd=clamp(+$('admD').value||1,1,99);toggle('pAdmin',false);enterDungeon(R1()*1e9|0,dd,H.tier,0,true)}break;
 case 'xp':RATE.xp=cyc(XPR,RATE.xp);break;case 'dr':RATE.drop=cyc(DRR,RATE.drop);break}
 if(!$('pChar').classList.contains('hidden'))renderChar();renderShop();save()}

/* ================= INPUT ================= */
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'){if(e.key==='Escape')e.target.blur();return}keys[e.code]=true;if(!playing)return;
 if(e.code==='Space'){e.preventDefault();if(!uiBlock())dodge()}
 else if(e.code==='KeyQ')potion();else if(e.code==='KeyE')interact();else if(e.code==='KeyT')townPortal();
 else if(e.code==='KeyC'||e.code==='KeyI')toggle('pChar');else if(e.code==='KeyK')toggle('pSkill');else if(e.code==='KeyP')toggle('pPar');else if(e.code==='KeyG')toggle('pParty');else if(e.code==='KeyH')toggle('pHelp');else if(e.code==='KeyJ')toggle('pQuest');else if(e.code==='KeyB')toggle('pPet');else if(e.code==='Tab'){e.preventDefault();toggleBig()}else if(e.code==='KeyO')toggle('pAdmin');else if(e.code==='KeyM')toggle('pSnd');else if(e.code==='KeyL')toggle('pLoot');else if(e.code==='KeyZ'&&playing)toggleMount();
 else if(e.code==='Escape'){panels.forEach(p=>$(p).classList.add('hidden'));hideTip();if(playing)$('status').classList.remove('hidden')}});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;mouse.l=mouse.r=false});
R.domElement.addEventListener('mousedown',e=>{if(e.button===0){P.click=1;if(playing&&H&&!uiBlock()){mouse.x=e.clientX;mouse.y=e.clientY;aim();const hm=hovMon();if(hm){P.tgt=hm;P.mt=null}else if(!(keys.ShiftLeft||keys.ShiftRight)){P.tgt=null;P.mt={x:mouse.wx,z:mouse.wz};MVM.position.set(mouse.wx,.05,mouse.wz);MVM.material.opacity=.9}}}if(e.button===0&&playing&&chests.length){aim();for(const c of chests)if(!c.open&&Math.hypot(mouse.wx-c.x,mouse.wz-c.z)<1.2&&Math.hypot(P.x-c.x,P.z-c.z)<4){openChest(c);return}}if(e.button===0&&playing&&ZONE.type==='town'){aim();if(stashW&&Math.hypot(mouse.wx-stashW.x,mouse.wz-stashW.z)<1.3&&Math.hypot(P.x-stashW.x,P.z-stashW.z)<6){openStash();return}for(const w of merchW)if(Math.hypot(mouse.wx-w.x,mouse.wz-w.z)<1.4&&Math.hypot(P.x-w.x,P.z-w.z)<8){openShop(w.d.k);return}}if(e.button===0)mouse.l=true;if(e.button===2)mouse.r=true});
addEventListener('mouseup',e=>{if(e.button===0)mouse.l=false;if(e.button===2)mouse.r=false});
addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
R.domElement.addEventListener('contextmenu',e=>e.preventDefault());
const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),-1),hitV=new THREE.Vector3(),ndc=new THREE.Vector2();
function aim(){ndc.set(mouse.x/innerWidth*2-1,-(mouse.y/innerHeight)*2+1);ray.setFromCamera(ndc,cam);if(ray.ray.intersectPlane(plane,hitV)){mouse.wx=hitV.x;mouse.wz=hitV.z}}

/* ================= LOOP ================= */
const clock=new THREE.Clock();let netAcc=0,miniAcc=0,saveAcc=0,lightAcc=0,camZoom=.82;const camPos=new THREE.Vector3();
R.domElement.addEventListener('wheel',e=>{camZoom=clamp(camZoom+e.deltaY*.0007,.45,1.2)},{passive:true});
function frame(){requestAnimationFrame(frame);let dt=Math.min(.05,clock.getDelta());if(hsCd>0)hsCd-=dt;if(HS>0){HS-=dt;dt*=.12}const t=performance.now()/1000;
 for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const f=timers[i].f;timers.splice(i,1);f()}}
 const town=MAP&&MAP.type==='town';let px=tc(17),pz=tc(19);
 if(playing&&H){px=P.x;pz=P.z;aim();if(ADM.nocd){P.cds={};P.res=100}updPlayer(dt);if(P.spinT>0&&P.model){P.spinT-=dt;P.model.root.rotation.y+=dt*16}if(P.model&&!P.dead){if(P.chan)P.model.root.rotation.y=P.chan.a;mountTick(dt,P.moving);if(P.chan)poseHero(P.model,'spin',1);else if(P.mount)poseHero(P.model,'ride',1);else if(P.cast>0&&P.castPose)poseHero(P.model,P.castPose,Math.sin(Math.min(1,1-P.cast/(P.castMax||1))*Math.PI)*.9)}tpTick(dt);petTick(dt);bubTick(dt);if(!warmed&&playing)prewarm();const boss=updMonsters(dt);updMinions(dt);updProjs(dt);updGrounds(dt);updTeles(dt);updRemotes(dt);updHUD(dt);updBars();updBoss(boss);
  netAcc+=dt;if(netAcc>.07){netAcc=0;netTick()}miniAcc+=dt;if(miniAcc>.12){miniAcc=0;updMini()}saveAcc+=dt;if(saveAcc>25){saveAcc=0;save()}
  camPos.set(P.x,0,P.z).addScaledVector(CAMOFF,camZoom);cam.position.lerp(camPos,Math.min(1,dt*8));cam.lookAt(cam.position.x-CAMOFF.x*camZoom,.9,cam.position.z-CAMOFF.z*camZoom);if(SHK>.002){cam.position.x+=(R1()-.5)*SHK;cam.position.y+=(R1()-.5)*SHK;cam.position.z+=(R1()-.5)*SHK*.5;SHK*=Math.pow(.004,dt)}
  heroLight.position.set(P.x,3.4,P.z+.8);moon.position.set(P.x-12,30,P.z+8);moon.target.position.set(P.x,0,P.z);
  for(const m of mons){if(m.md&&m.flash!==undefined){const f=m.flash>0;if(f!==m.fl){m.fl=f;if(m.md.gl){glFlash(m.md,f);continue}m.md.root.traverse(o=>{if(o.isMesh&&o.material.emissive){if(f){o.userData.e=o.material;o.material=FLASH}else if(o.userData.e){o.material=o.userData.e}}})}}}
  const TH=MAP&&MAP.theme;if(R1()<dt*(town?14:TH&&TH.ice?30:TH&&TH.lava?16:8)){if(town)puff(P.x+(R1()-.5)*26,7,P.z+(R1()-.5)*20,0x6a625a,1,.25,.22,5,-.5);else if(TH&&TH.ice)puff(P.x+(R1()-.5)*26,7,P.z+(R1()-.5)*20,TH.fx,1,.2,.2,5,-.7);else if(TH&&TH.cath)puff(P.x+(R1()-.5)*20,1+R1()*3,P.z+(R1()-.5)*16,TH.fx,1,.15,.14,5,.2);else puff(P.x+(R1()-.5)*20,.2,P.z+(R1()-.5)*16,TH?TH.fx:0xff7a30,1,.35,TH&&TH.lava?.22:.16,3.5,1.2)}
  if(MAP&&MAP.smoke&&R1()<dt*5)for(const sm of MAP.smoke)puff(sm[0],sm[1],sm[2],0x3a3434,1,.25,1.4,3,1.2)}
 else{const a=Math.sin(t*.25)*.35;cam.position.set(px+.25+Math.sin(a)*.8,1.9,pz+4.6);cam.lookAt(px+.25,1.15,pz);heroLight.position.set(px+.8,2.4,pz+2.4);moon.position.set(px-12,30,pz+8);moon.target.position.set(px,0,pz);if(preview){preview.root.rotation.y=Math.sin(t*.4)*.6+.35;animRig(preview,t,0,0)}}
 updMist(dt,px,pz,town);
 lightAcc+=dt;if(lightAcc>.4){lightAcc=0;const near=torches.filter(o=>!o.fire).map(o=>[(o.x-px)**2+(o.z-pz)**2,o]).sort((a,b)=>a[0]-b[0]).slice(0,tLights.length);tLights.forEach((l,i)=>{const o=near[i];if(o){l.position.set(o[1].x,(o[1].y||2)+.2,o[1].z);l.userData.on=o[1].house?.7:o[1].s||1}else l.userData.on=0})}
 tLights.forEach((l,i)=>l.intensity=l.userData.on?(1.5+Math.sin(t*9+i*2)*.22+Math.sin(t*23+i)*.12)*Math.min(1.4,l.userData.on):0);
 for(const o of torches){const fl=1+Math.sin(t*10+o.ph)*.09+Math.sin(t*27+o.ph)*.06;o.f.scale.setScalar(1.05*(o.s||1)*fl);if(o.f2)o.f2.scale.setScalar(.55*(o.s||1)*(2-fl));
  if(!o.house&&R1()<dt*(o.fire?6:.9))puff(o.x+(R1()-.5)*.2,(o.y||1)+.15,o.z+(R1()-.5)*.2,0xffa040,1,.35,o.fire?.3:.16,o.fire?1.4:.8,1.8)}
 if(fireLight)fireLight.intensity=2.8+Math.sin(t*8)*.35+Math.sin(t*21)*.25;
 for(const p of portalsW){p.disc.rotation.z=-t*1.4;if(R1()<.3)puff(p.x+(R1()-.5)*2.2,1.6+(R1()-.5)*2.4,p.z,p.col,1,.6,.6,.8,.5)}
 updParticles(dt);updRings(dt);updNums(dt);updMerch(t);updMirela(t);updTown(dt,t);lootLights();updDun(dt,t);updStash(dt,t);updChests(dt,t);updRaid(dt,t);pgDraw(t);dollFrame(t);if(composer){if(gradePass){gradePass.uniforms.tm.value=t%100;gradePass.uniforms.pu.value=GPU}GPU*=Math.pow(.02,dt);composer.render()}else R.render(scene,cam)}
const FLASH=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.8});

/* ================= BOOT ================= */
makeSceneEnv();initMist();buildZone(genTown());renderClasses();showPreview();renderTitle();frame();
(async()=>{try{const c=window.claude;if(c&&c.use){const [room,user,db]=await Promise.all([c.use('room').catch(()=>null),c.use('user').catch(()=>null),c.use('db').catch(()=>null)]);
 NET.cap=room;if(user&&db){try{SAVE.uid=await user.id();SAVE.db=db}catch(e){}}if(!playing)renderTitle();renderParty()}else if(!playing)renderTitle()}catch(e){if(!playing)try{renderTitle()}catch(_){}}})();
/* ================= v14: SELLING, MARKS, BUYBACK ================= */
MERCH.push({k:'sell',n:'Edda',t:'Krämerin',mdl:'hunter',col:0x6a5a2a,ox:4.6,oz:-16.5,say:'Ich nehme alles, was du nicht brauchst. Und was du bereust, verkaufe ich dir zurück.'});
{const _sf=stockFor;stockFor=function(k){return k==='sell'?[]:_sf(k)}}
const BBMAX=15;
const isPrecious=it=>it&&(it.r>=3||it.anc);
function bbPush(it){if(!H.bb)H.bb=[];const g=salv(it);delete it.mk;H.bb.unshift({it,g});if(H.bb.length>BBMAX)H.bb.length=BBMAX}
function sellList(list){if(!list.length)return;let g=0;const set=new Set(list);H.inv=H.inv.filter(it=>{if(set.has(it)){g+=salv(it);bbPush(it);return false}return true});H.gold+=g;sfx('coin');msg('+'+fmt(g)+' Gold · '+list.length+(list.length>1?' Gegenstände':' Gegenstand')+' verkauft','#ffd24a');renderChar();renderShop();save()}
function confirmSell(list,f){const pre=list.filter(isPrecious);if(!pre.length){f();return}
 const names=pre.slice(0,4).map(it=>it.n).join(', ')+(pre.length>4?' und '+(pre.length-4)+' weitere':'');const g=list.reduce((a,it)=>a+salv(it),0);
 dlg('Wirklich verkaufen?',(pre.length===1&&list.length===1?`${pre[0].n} ist ${pre[0].anc?'ein Ahnen-Gegenstand':RAR[pre[0].r].n}. `:`Darunter ${pre.length} wertvolle: ${names}. `)+`Du bekommst ${fmt(g)} Gold. Über „Zuletzt verkauft“ kannst du ihn zurückkaufen.`,[{t:'Verkaufen',main:1,f},{t:'Abbrechen'}])}
salvage=function(idx){const it=H.inv[idx];if(!it)return;confirmSell([it],()=>sellList([it]))};
function buyBack(i){const e=H.bb&&H.bb[i];if(!e)return;if(H.gold<e.g){msg('Nicht genug Gold.','#aaa');return}if(H.inv.length>=INVMAX){msg('Inventar voll.','#aaa');return}H.gold-=e.g;H.bb.splice(i,1);H.inv.push(e.it);sfx('buy');msg('Zurückgekauft: '+e.it.n,RAR[e.it.r]?RAR[e.it.r].c:'#fff');renderChar();renderShop();save()}
function bbHtml(big){const L=H.bb||[];if(!L.length)return big?'<p class="muted">Noch nichts verkauft.</p>':'';return `<div class="bbrow">${big?'':'<span class="muted">Zuletzt verkauft:</span>'}${L.map((e,i)=>`<button class="cell r${e.it.r}" data-bb="${i}" title="Zurückkaufen für ${fmt(e.g)} Gold"><img src="${iconFor(e.it)}" alt=""><span class="bbp">${fmt(e.g)}</span></button>`).join('')}</div>`}
function bindBB(root){root.querySelectorAll('[data-bb]').forEach(el=>{const i=+el.dataset.bb;el.onclick=()=>{hideTip();buyBack(i)};el.onmouseenter=e=>showItemTip(H.bb[i].it,e,true);el.onmousemove=placeTip;el.onmouseleave=hideTip})}
{const _rc=renderChar;renderChar=function(){_rc.apply(this,arguments);try{const lg=document.querySelector('#pChar .legend');if(!lg||!H)return;const d=document.createElement('div');d.className='bbwrap';d.innerHTML='<p class="muted mkhint">Umschalt + Klick markiert einen Gegenstand für den Verkauf bei Edda. Rechtsklick verkauft sofort.</p>'+bbHtml(false);lg.after(d);bindBB(d)}catch(e){}}}
{const _rs=renderShop;renderShop=function(){if(shopK!=='sell'||!H||$('pShop').classList.contains('hidden'))return _rs.apply(this,arguments);
 const d=MERCH.find(m=>m.k==='sell'),b=$('shopBody');$('shopT').textContent=d.n+' · '+d.t;$('shopG').textContent=fmt(H.gold)+' Gold';
 const mk=H.inv.filter(it=>it.mk),grp=[['Markierte',mk],['Alle Gewöhnlichen',H.inv.filter(it=>it.r===0)],['Alle Magischen',H.inv.filter(it=>it.r===1)],['Alle Seltenen',H.inv.filter(it=>it.r===2)],['Alle schlechteren ▼',H.inv.filter(it=>it.r<3&&!it.anc&&cmpItem(it).score<-.002)]];
 let h=`<div class="tabs">${MERCH.map(m=>`<button data-mk="${m.k}" class="${m.k===shopK?'on':''}">${esc(m.t)}</button>`).join('')}</div><p class="muted say">„${esc(d.say)}“</p><h3 class="sub">Verkaufen</h3><div class="sellbtns">`+
  grp.map(([n,l],i)=>`<button data-sg="${i}" ${l.length?'':'disabled'} class="${i===0?'main':''}">${esc(n)} <small>${l.length} · ${fmt(l.reduce((a,it)=>a+salv(it),0))} Gold</small></button>`).join('')+'</div>';
 h+='<h3 class="sub">Markiert</h3>'+(mk.length?`<div class="mkgrid">${H.inv.map((it,i)=>it.mk?`<button class="cell r${it.r} mk" data-um="${i}" title="Markierung entfernen"><img src="${iconFor(it)}" alt=""><span class="mkb">✕</span></button>`:'').join('')}</div>`:'<p class="muted">Nichts markiert. Markiere im Inventar mit Umschalt + Klick.</p>');
 h+='<h3 class="sub">Zurückkaufen</h3>'+bbHtml(true)+'<p class="muted">Die letzten '+BBMAX+' verkauften Gegenstände kannst du zum gleichen Preis zurückkaufen.</p>';
 b.innerHTML=h;b.querySelectorAll('[data-mk]').forEach(el=>el.onclick=()=>{shopK=el.dataset.mk;renderShop()});
 b.querySelectorAll('[data-sg]').forEach(el=>el.onclick=()=>{const l=grp[+el.dataset.sg][1].slice();confirmSell(l,()=>sellList(l))});
 b.querySelectorAll('[data-um]').forEach(el=>{const i=+el.dataset.um;el.onclick=()=>{hideTip();delete H.inv[i].mk;renderChar();renderShop();save()};el.onmouseenter=e=>showItemTip(H.inv[i],e,true);el.onmousemove=placeTip;el.onmouseleave=hideTip});bindBB(b)}}

for(const c in CLS)for(const sk of CLS[c].skills)if(/^(dash|blink|leap)$/.test(sk.t)&&!/Wände/.test(sk.d))sk.d+=' Geht auch durch Wände.';
/* ================= v15: TOWN PORTAL CHANNEL ================= */
let _swTex=null;function swirlTex(){if(_swTex)return _swTex;const c=cv(256),x=c.getContext('2d');const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(140,200,255,.9)');g.addColorStop(.7,'rgba(40,90,220,.5)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,256,256);
 x.translate(128,128);for(let k=0;k<7;k++){x.rotate(Math.PI*2/7);x.beginPath();for(let r=4;r<124;r+=3){const a=r*.045;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.strokeStyle='rgba(220,240,255,.55)';x.lineWidth=5;x.stroke()}const t=new THREE.CanvasTexture(c);return _swTex=t}
const TPDUR=3;
townPortal=function(){if(ZONE.type==='town'||P.dead)return;if(isClient()){msg('Nur der Gruppenleiter kann die Gruppe in die Stadt bringen.','#aaa');return}if(P.tp)return;if(P.mount)dismount();if(P.chan)chanEnd();
 P.mt=null;P.tgt=null;const g=new THREE.Group();g.position.set(P.x,0,P.z);scene.add(g);
 const disc=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshBasicMaterial({map:swirlTex(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,color:0x80c0ff}));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.06,8,48),new THREE.MeshBasicMaterial({color:0x9ad8ff,blending:THREE.AdditiveBlending,transparent:true,toneMapped:false,depthWrite:false}));
 const pg=new THREE.Group();pg.add(disc,ring);pg.scale.set(.01,.01,.01);const a=P.model?P.model.root.rotation.y:0;pg.position.set(Math.sin(a)*1.6,1.25,Math.cos(a)*1.6);pg.rotation.y=a;g.add(pg);
 decal(P.x,P.z,3.2,'rune',0x60b0ff,TPDUR+.4,{add:1,op:.9});decal(P.x,P.z,2.2,'ring',0x9ad8ff,TPDUR+.4,{add:1,op:.7});
 P.tp={t:0,x:P.x,z:P.z,g,pg,disc,ring,acc:0,pul:0};$('tpbar').classList.remove('hidden');sfx('tpcharge');msg('Stadtportal wird geöffnet …','#8ac4ff')};
function tpEnd(){const T=P.tp;if(!T||typeof T!=='object')return;scene.remove(T.g);T.disc.geometry.dispose();T.ring.geometry.dispose();P.tp=0;$('tpbar').classList.add('hidden')}
function tpCancel(why){if(!P.tp)return;tpEnd();msg(why,'#aaa');sfx('click')}
function tpTick(dt){const T=P.tp;if(!T||typeof T!=='object')return;if(P.dead||P.dash||Math.hypot(P.x-T.x,P.z-T.z)>.35){tpCancel('Stadtportal abgebrochen.');return}
 T.t+=dt;const f=Math.min(1,T.t/TPDUR);$('tpfill').style.width=(f*100)+'%';$('tptime').textContent=Math.max(0,TPDUR-T.t).toFixed(1)+' s';
 if(P.model)poseHero(P.model,'raise',Math.min(1,T.t*3)*.9);
 T.acc+=dt;while(T.acc>.03){T.acc-=.03;for(let k=0;k<2;k++){const an=T.t*7+k*Math.PI,r=1.7-f*.9;emit({x:P.x+Math.cos(an)*r,y:.2+f*2.2*R1(),z:P.z+Math.sin(an)*r,col:0x9ad8ff,col2:0x2050ff,n:1,spd:.3,size:.35,life:.6,tex:'wisp',up:2.5})}}
 T.pul-=dt;if(T.pul<=0){T.pul=.6;shock(P.x,P.z,2.4-f,0x60b0ff,.5)}
 const s=Math.max(.01,Math.min(1,(f-.35)/.5));T.pg.scale.set(s*.9,s*1.25,s);T.disc.rotation.z-=dt*4;T.ring.material.opacity=.6+Math.sin(T.t*9)*.3;
 if(f>=1){const x=P.x,z=P.z;flash(x,1.2,z,0x80c0ff,5,12,.6);beam(x,z,0x80c0ff,14,1.4,.9);sfx('portal');tpEnd();if(!P.dead){P.tpArrive=1;enterTown()}}}
{const _et=enterTown;enterTown=function(){_et.apply(this,arguments);if(P.tpArrive){P.tpArrive=0;later(.1,()=>{beam(P.x,P.z,0x80c0ff,14,1.4,1);flash(P.x,1.2,P.z,0x80c0ff,4,12,.5);impact(P.x,1,P.z,'holy',1.2);ringFx(P.x,P.z,2.4,0x80c0ff,.7)})}}}

/* ================= v15: GOLD SANITY ================= */
{const _sh=startHero;startHero=function(h,isNew){if(h){if(!isFinite(h.gold)||h.gold>1e12)h.gold=1e9;if(h.bb)h.bb.forEach(e=>{if(e&&e.it)e.g=salv(e.it)})}return _sh.apply(this,arguments)}}

/* ================= v15: COMPANION PETS ================= */
const PETS=[{id:'funke',n:'Glutfunke',d:'Ein schwebender Feuergeist. Schnell und hell.',col:'#ff8a30',k:'wisp'},
 {id:'tiger',n:'Tigerjunges',d:'Tapst neben dir her und schnappt sich alles.',col:'#d8761e',k:'mini',m:0},
 {id:'drache',n:'Glutdrachen-Junges',d:'Flattert mit kleinen Flügeln zur Beute.',col:'#c03020',k:'mini',m:2},
 {id:'frost',n:'Frostdrachen-Junges',d:'Ein eisblauer kleiner Drache.',col:'#4a8ad0',k:'mini',m:3},
 {id:'kraehe',n:'Schattenkrähe',d:'Fliegt lautlos über das Schlachtfeld.',col:'#7a5aa0',k:'bird'}];
const PETRK=[['0','Gewöhnlich'],['1','Magisch'],['2','Selten'],['3','Legendär'],['anc','Ahnen'],['4','Set'],['5','Mythisch']];
const PETDEF={0:'sell',1:'sell',2:'keep',3:'keep',anc:'keep',4:'keep',5:'keep'};
let pet=null,petStat={n:0,g:0};
function petCfg(){if(!H.petR)H.petR=Object.assign({},PETDEF);if(H.petUp===undefined)H.petUp=1;if(H.petOn===undefined)H.petOn=1;if(!H.pet)H.pet='funke';return H}
function buildPetModel(d){const root=new THREE.Group();let o={root,kind:d.k};
 if(d.k==='wisp'){const c=new THREE.Color(d.col).getHex();mk(root,GEO.sph,M(c,'plain',{e:c,ei:3}),0,0,0,.28,.32,.28);addGlow(root,c,1.6,0,0,0);for(const s of [-1,1])mk(root,GEO.sph,M(0x000000,'plain',{e:0xfff0c0,ei:3}),s*.07,.04,.12,.05,.06,.03);o.fy=1.3}
 else if(d.k==='bird'){const bm=M(0x1a1420,'cloth',{ro:.8}),body=new THREE.Group();root.add(body);mk(body,GEO.sph,bm,0,0,0,.26,.22,.42);mk(body,GEO.sph,bm,0,.1,.24,.17,.17,.17);mk(body,coneG(.5,1,6),M(0x2a2a30,'metal'),0,.08,.4,.06,.18,.06,Math.PI/2,0,0);for(const s of [-1,1])mk(body,GEO.sph,M(0,'plain',{e:0xb070ff,ei:3}),s*.07,.14,.33,.035,.035,.02);mk(body,GEO.box,bm,0,0,-.38,.22,.03,.3,-.2,0,0);
  o.wings=[];for(const s of [-1,1]){const w=new THREE.Group();w.position.set(s*.16,.06,0);body.add(w);mk(w,GEO.box,bm,s*.32,0,0,.62,.025,.34);o.wings.push({w,s})}o.fy=1.9;o.body=body}
 else{const m=makeMount(d.m);m.g.traverse(x=>{});const sad=[];m.inner.children.forEach(ch=>{if(ch.userData&&ch.userData.saddle)sad.push(ch)});sad.forEach(sd=>m.inner.remove(sd));m.g.scale.setScalar(.34);root.add(m.g);o.mount=m;o.fy=0}
 root.traverse(x=>{if(x.isMesh)x.castShadow=true});return o}
function petSpawn(){petDespawn();if(!H||!petCfg().petOn)return;const d=PETS.find(p=>p.id===H.pet)||PETS[0];pet=Object.assign(buildPetModel(d),{d,x:P.x-1.2,z:P.z-1.2,y:0,t:0,state:'follow',tgt:null,r:0});pet.root.position.set(pet.x,pet.fy,pet.z);scene.add(pet.root)}
function petDespawn(){if(pet){scene.remove(pet.root);pet=null}}
function petRule(it){const H0=petCfg();const k=it.anc?'anc':String(it.r);let r=H0.petR[k]||'keep';if(r==='sell'&&H0.petUp&&cmpItem(it).score>.002)r='keep';return r}
function petWants(l){if(!lootShown(l)||l.fly||l.petRes)return false;if(l.gold||l.gem)return true;if(l.pot)return P.pot<4;if(l.it){const r=petRule(l.it);if(r==='leave')return false;if(r==='keep'&&H.inv.length>=INVMAX&&isPrecious(l.it))return false;return true}return false}
function petCollect(l){const i=loot.indexOf(l);if(i<0)return;
 if(l.gold){H.gold+=l.gold;sfx('coin');petStat.g+=0}
 else if(l.pot){if(P.pot>=4)return;P.pot++;msg('Begleiter: Heiltrank','#ff8a80')}
 else if(l.gem){addGem(l.gem);sfx('gem');msg('Begleiter: '+gemName(l.gem),gemOf(l.gem).g.c)}
 else if(l.it){let r=petRule(l.it);if(r==='keep'&&H.inv.length>=INVMAX)r='sell';
  if(r==='keep'){H.inv.push(l.it);sfx(l.it.r>=3?'legend':'item');msg('Begleiter: '+(cmpItem(l.it).score>.002?'▲ ':'')+l.it.n,RAR[l.it.r].c)}
  else{const g=salv(l.it);H.gold+=g;bbPush(l.it);petStat.g+=g;sfx('coin');msg('Begleiter verkauft '+l.it.n+' · +'+fmt(g)+' Gold','#c8b060')}
  petStat.n++;if(!$('pChar').classList.contains('hidden'))renderChar()}
 scene.remove(l.mesh);loot.splice(i,1);emit({x:l.x,y:.5,z:l.z,col:new THREE.Color(pet.d.col).getHex(),n:10,spd:2.5,size:.35,life:.45,tex:'spark'});save()}
function petTick(dt){if(!H)return;if(!petCfg().petOn||P.dead||!playing){if(pet&&(!H.petOn))petDespawn();return}if(!pet||pet.d.id!==H.pet){petSpawn();if(!pet)return}
 pet.t+=dt;if(Math.hypot(pet.x-P.x,pet.z-P.z)>26){pet.x=P.x-1;pet.z=P.z-1;pet.tgt=null}
 if(pet.tgt&&loot.indexOf(pet.tgt)<0)pet.tgt=null;
 if(!pet.tgt){let best=null,bd=14*14;for(const l of loot){if(!petWants(l))continue;const d=(l.x-P.x)**2+(l.z-P.z)**2;if(d<bd){bd=d;best=l}}if(best){pet.tgt=best;best.petRes=1}}
 let tx,tz,sp;if(pet.tgt){tx=pet.tgt.x;tz=pet.tgt.z;sp=13}else{const a=P.model?P.model.root.rotation.y:0;tx=P.x-Math.sin(a)*1.6+Math.cos(a)*1.1;tz=P.z-Math.cos(a)*1.6-Math.sin(a)*1.1;sp=Math.min(12,2+Math.hypot(tx-pet.x,tz-pet.z)*2.5)}
 const dx=tx-pet.x,dz=tz-pet.z,d=Math.hypot(dx,dz);let mv=0;if(d>.15){const st=Math.min(d,sp*dt);pet.x+=dx/d*st;pet.z+=dz/d*st;mv=st/dt;const want=Math.atan2(dx,dz);let da=want-pet.r;da=Math.atan2(Math.sin(da),Math.cos(da));pet.r+=da*Math.min(1,dt*10)}
 if(pet.tgt&&d<.7){const l=pet.tgt;pet.tgt=null;l.petRes=0;petCollect(l)}
 pet.root.position.set(pet.x,pet.fy+(pet.kind==='wisp'?Math.sin(pet.t*3)*.15:pet.kind==='bird'?Math.sin(pet.t*2)*.2:0),pet.z);pet.root.rotation.y=pet.r;
 if(pet.mount)animMount(pet.mount,dt,mv>1?Math.min(14,mv*1.3):0);
 if(pet.wings){const fl=Math.sin(pet.t*(mv>1?18:7))*.7;pet.wings.forEach(w=>w.w.rotation.z=w.s*fl);if(pet.body)pet.body.rotation.x=mv>1?.25:0}
 if(pet.kind==='wisp'&&R1()<dt*14)emit({x:pet.x,y:pet.root.position.y,z:pet.z,col:0xffb040,col2:0xff3000,n:1,spd:.4,size:.3,life:.5,tex:'flame',up:1.5})}
function renderPet(){const b=$('petBody');if(!b||!H)return;petCfg();
 let h='<h3 class="sub">Begleiter wählen</h3><div class="petgrid">'+PETS.map(p=>`<button class="petc ${H.pet===p.id?'on':''}" data-pet="${p.id}"><i style="--c:${p.col}"></i><b>${esc(p.n)}</b><small>${esc(p.d)}</small></button>`).join('')+'</div>';
 h+=`<label class="petsw"><input type="checkbox" id="petOn" ${H.petOn?'checked':''}> Begleiter begleitet mich und sammelt Beute ein</label>`;
 h+='<h3 class="sub">Was der Begleiter mit Gegenständen macht</h3><div class="petrules">'+PETRK.map(([k,n])=>{const col=k==='anc'?'#ff4a4a':RAR[+k].c;return `<div class="pr"><span style="color:${col}">${n}</span>`+[['keep','Behalten'],['sell','Verkaufen'],['leave','Liegen lassen']].map(([v,t])=>`<button data-pr="${k}" data-v="${v}" class="${H.petR[k]===v?'on':''}">${t}</button>`).join('')+'</div>'}).join('')+'</div>';
 h+=`<label class="petsw"><input type="checkbox" id="petUp" ${H.petUp?'checked':''}> Verbesserungen (▲) immer behalten</label>`;
 h+=`<p class="muted">Gold, Edelsteine und Heiltränke sammelt er immer ein. Ist das Inventar voll, verkauft er einfache Gegenstände und lässt wertvolle liegen. Verkauftes kannst du bei Edda oder im Inventar zurückkaufen.</p><p class="muted">Diese Sitzung: ${petStat.n} Gegenstände eingesammelt, ${fmt(petStat.g)} Gold durch Verkauf.</p>`;
 b.innerHTML=h;
 b.querySelectorAll('[data-pet]').forEach(el=>el.onclick=()=>{H.pet=el.dataset.pet;H.petOn=1;petSpawn();sfx('click');renderPet();save()});
 b.querySelectorAll('[data-pr]').forEach(el=>el.onclick=()=>{H.petR[el.dataset.pr]=el.dataset.v;sfx('click');renderPet();save()});
 $('petOn').onchange=e=>{H.petOn=e.target.checked?1:0;if(H.petOn)petSpawn();else petDespawn();save()};$('petUp').onchange=e=>{H.petUp=e.target.checked?1:0;save()}}

/* ================= v15: PREWARM SHADERS (no hitch on first drops) ================= */
let warmed=0;
function prewarm(){if(warmed||!H||!P.model)return;warmed=1;try{const n0=loot.length;const its=[0,1,2,3,4].map(r=>makeItem(['weapon','helm','chest','ring','boots'][r],Math.max(1,H.lvl),r));its.push(makeMythic(H.lvl));const a=makeItem('gloves',H.lvl,3);a.anc=1;its.push(a);
 for(const it of its)dropItem(P.x,P.z-60,{it});dropItem(P.x,P.z-60,{gold:1});
 const added=loot.splice(n0);for(const l of added)l.mesh.position.set(P.x,0,P.z);R.compile(scene,cam);for(const l of added)scene.remove(l.mesh)}catch(e){}}

/* ================= v16: NPC SPEECH BUBBLES ================= */
const VLINES=['Hast du gehört? Im Gewölbe stöhnen die Toten wieder.','Die Glutfeste brennt noch. Solange wir an sie glauben.','Pass auf dich auf da unten, Held.','Mein Bruder ist ins Gewölbe gegangen. Er kam nicht zurück.','Die Taverne hat heute frisches Brot. Und warmes Bier!','Schöne Rüstung. Hoffentlich hält sie.','Man sagt, der Aschenkönig schläft nicht. Er wartet.','Die Hühner legen kaum noch. Seit die Asche fällt.','Brann schmiedet die besten Klingen im ganzen Land.','Wieder ein Held? Die Letzten haben nicht lange gehalten.','Hörst du die Glocke? Mirela betet wieder.','Gold allein macht keinen Helden. Mut schon eher.','Ich hab einen Kronsplitter gesehen. Im Traum.','Edda kauft alles. Wirklich alles.','Riechst du das? Rauch aus dem Osten.','Mögen die Flammen dich schützen.','Bring mir ein Andenken aus der Tiefe mit!','Die Wachen sagen, im Dornenhain wächst etwas Böses.'];
const GLINES=['Halt. Ach, du bist es. Weiter.','Die Mauern halten. Noch.','Keine Untoten in der Stadt. Befehl des Hauptmanns.','Ich stehe hier seit drei Tagen. Bring mir ein Bier.','Das Tor bleibt bewacht, Held. Geh nur.','Gute Jagd da draußen.'];
const MLINES={
 wpn:{greet:['Brauchst du eine schärfere Klinge?','Willkommen an meiner Esse.','Stahl, der Knochen spaltet. Schau ruhig.'],buy:['Gute Wahl! Die schneidet durch alles.','Eine Klinge, die deiner würdig ist.','Pass auf, die ist frisch geschärft.','Die hab ich drei Nächte lang geschmiedet. Nutze sie gut.'],pass:['Gute Klingen! Frisch aus dem Feuer!','He, Held! Deine Waffe sieht stumpf aus.']},
 arm:{greet:['Ohne Rüstung bist du nur Futter für die Toten.','Komm, probier etwas an.','Platte oder Leder? Ich hab beides.'],buy:['Steht dir ausgezeichnet!','Die hält mehr aus als du.','Gute Wahl. Damit kommst du lebend zurück.','Sitzt wie angegossen.'],pass:['Rüstung für jeden Geldbeutel!','Dein Brustpanzer hat ein Loch, Held.']},
 jew:{greet:['Ringe mit Kräften, die nur wenige tragen.','Sieh dir diese Steine an. Sie leuchten im Dunkeln.','Willkommen, willkommen. Fass nichts an ohne zu zahlen.'],buy:['Ein exzellenter Geschmack!','Dieser Stein hat auf dich gewartet.','Trag ihn mit Stolz.','Ah, eine weise Wahl.'],pass:['Edelsteine! Funkelnd und mächtig!','Psst, Held. Ich hab da einen besonderen Ring.']},
 up:{greet:['Jede Stufe kostet Schweiß und Gold.','Gib her. Ich mach das besser.','Mein Hammer wartet.'],buy:['Fertig! Stärker als je zuvor.','Das hat gesessen. Schau dir den Glanz an.','Noch ein paar Schläge und es ist unzerstörbar.','So. Jetzt taugt das was.'],pass:['Bring mir deine Ausrüstung. Ich mach sie besser.','Hörst du den Amboss? Das ist Musik.']},
 anc:{greet:['Uralte Dinge suchen neue Träger.','Du hast den Blick eines Suchenden.','Diese Gegenstände sind älter als die Glutfeste.'],buy:['Möge die Kraft der Ahnen dich leiten.','Er hat dich gewählt, nicht du ihn.','Trage ihn mit Ehrfurcht.','Eine Wahl, die die Alten ehrt.'],pass:['Die Ahnen flüstern deinen Namen.','Komm näher. Ich beiße nicht.']},
 sell:{greet:['Ich nehme alles, was du nicht brauchst.','Was hast du mir heute mitgebracht?','Altes Zeug? Her damit.'],buy:['Ein faires Geschäft!','Danke, das verkauf ich weiter. Mit Gewinn.','Gold für Gerümpel. Wir sind beide zufrieden.','Komm bald wieder!'],back:['Doch nicht verkaufen? Hier, nimm es zurück.','Ich wusste, du würdest es vermissen.'],pass:['Ich kaufe alles! Wirklich alles!','Volle Taschen, Held? Komm zu Edda!']}};
const MIRLINES=['Die Flammen sei mit dir, Held.','Kehre zurück, wenn du Antworten suchst.','Die Kapelle steht dir immer offen.'];
const pick=a=>a[R1()*a.length|0];
const BUBS=[],lastSay={};
function say(src,text,dur=3.6,col){let b=BUBS.find(x=>x.src===src);if(!b){const el=document.createElement('div');el.className='bub';numsEl.appendChild(el);b={el,src};BUBS.push(b)}b.el.textContent=text;b.el.style.borderColor=col||'';b.t=dur;b.d=dur;b.el.style.display='block'}
function bubTick(dt){for(let i=BUBS.length-1;i>=0;i--){const b=BUBS[i];b.t-=dt;const p=b.src.pos?b.src.pos():[b.src.x,b.src.z];if(b.t<=0||ZONE.type!=='town'||!p){b.el.remove();BUBS.splice(i,1);continue}
 const [sx,sy,ok]=scr(p[0],b.src.h||2.6,p[1]);b.el.style.display=ok?'block':'none';b.el.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`;b.el.style.opacity=Math.min(1,b.t*2,(b.d-b.t)*6)}
 if(ZONE.type!=='town'||!playing||!H||P.dead)return;const now=performance.now()/1000;
 for(const n of townNpc){if(n.horse||!n.ch)continue;if((n.cdT||0)>now)continue;if(Math.hypot(P.x-n.x,P.z-n.z)<3.6){n.cdT=now+20+R1()*20;if(!n.pos){n.pos=()=>[n.x,n.z];n.h=2.5}say(n,pick(n.guard?GLINES:VLINES));n.wait=Math.max(n.wait||0,2.8);n.ch.root.rotation.y=Math.atan2(P.x-n.x,P.z-n.z)}}
 for(const w of merchW){if((w.cdT||0)>now)continue;const d=Math.hypot(P.x-w.x,P.z-w.z);if(d<5.5&&d>2.2){w.cdT=now+30+R1()*20;w.h=2.7;const L=MLINES[w.d.k];if(L)say(w,pick(L.pass),3.4)}}
 if(mirela&&((mirela.cdT||0)<now)&&Math.hypot(P.x-mirela.x,P.z-mirela.z)<5&&Math.hypot(P.x-mirela.x,P.z-mirela.z)>3){mirela.cdT=now+35;mirela.h=2.7;say(mirela,pick(MIRLINES))}}
function merchSay(k,kind){const w=merchW.find(x=>x.d.k===k);const L=MLINES[k];if(!w||!L||!L[kind])return;const line=pick(L[kind]);lastSay[k]=line;w.h=2.7;w.cdT=performance.now()/1000+20;say(w,line,3.8,'#f0c860');if(!$('pShop').classList.contains('hidden')&&shopK===k){const sy=document.querySelector('#shopBody .say');if(sy){sy.textContent='„'+line+'“';sy.classList.remove('sayf');void sy.offsetWidth;sy.classList.add('sayf')}}}
{const _os=openShop;openShop=function(k){_os.apply(this,arguments);merchSay(k,'greet')}}
{const _rsh=renderShop;renderShop=function(){_rsh.apply(this,arguments);try{const sy=document.querySelector('#shopBody .say');if(sy&&lastSay[shopK])sy.textContent='„'+lastSay[shopK]+'“'}catch(e){}}}

{const _b=buy;buy=function(i,eq){const n=H.inv.length;_b.apply(this,arguments);if(H.inv.length>n||eq)merchSay(shopK,'buy')}}
{const _sl=sellList;sellList=function(list){const n=H.inv.length;_sl.apply(this,arguments);if(H.inv.length<n&&!$('pShop').classList.contains('hidden')&&shopK==='sell')merchSay('sell','buy')}}
{const _bb=buyBack;buyBack=function(i){const n=H.inv.length;_bb.apply(this,arguments);if(H.inv.length>n&&ZONE.type==='town')merchSay('sell','back')}}


/* ================= v16b: BODO ================= */
const JLINES=['Links, rechts, links … oder war es rechts?','Ich laufe im Kreis, also bin ich.','Runde 4.817. Neuer Rekord!','Wenn ich schnell genug laufe, überhole ich mich selbst.','Hat jemand meinen Verstand gesehen? Er ist mir davongelaufen.','Pflastersteine zählen ist mein Hobby. Es sind 3.212. Oder 3.213.','Psst. Das Portal da drüben summt immer in Moll.','Ich bin nicht verrückt. Mein Huhn hat mich testen lassen.','Noch eine Runde, dann geh ich heim. Das sag ich seit drei Jahren.','Kreise haben kein Ende. Genau wie meine Geschichten.','Wer hat hier eigentlich die Ecken versteckt?','Mir ist schwindelig. Ach nein, das ist nur die Welt.'];
const JTALK=['Na, großer Held? Dickes Schwert, schwere Rüstung … aber du hast einen Kleinen! … Rucksack. Einen kleinen Rucksack, mein ich. Hehe!','Ich hab’s genau gesehen, als du vorbeigelaufen bist. Du hast einen Kleinen! … Geldbeutel. Was dachtest du denn?','Alle reden von dir. Aber unter uns: Du hast einen Kleinen. … Heiltrank dabei. Nur einen kleinen! Hihi.','Psst, komm näher. Ich muss dir was sagen … Du hast einen Kleinen! … Begleiter. Der ist echt winzig. Hehe!'];
function jestNpc(){return ZONE.type==='town'?townNpc.find(n=>n.jest):null}
function nearJest(){const j=jestNpc();return j&&Math.hypot(P.x-j.x,P.z-j.z)<2.8}
function talkJest(){const j=jestNpc();if(!j)return;if(!j.pos){j.pos=()=>[j.x,j.z];j.h=2.6}j.wait=4.5;j.ch.root.rotation.y=Math.atan2(P.x-j.x,P.z-j.z);j.talkT=performance.now()/1000+7;say(j,pick(JTALK),5.5,'#ff9ad0');sfx('click')}
{const _bt=bubTick;bubTick=function(dt){const j=jestNpc();if(j&&playing&&H&&!P.dead){const now=performance.now()/1000;j.jT=j.jT||now+2;if(now>j.jT&&(j.talkT||0)<now&&Math.hypot(P.x-j.x,P.z-j.z)<20){j.jT=now+6+R1()*4;if(!j.pos){j.pos=()=>[j.x,j.z];j.h=2.6}say(j,pick(JLINES),4)}j.cdT=Math.max(j.cdT||0,now+.1)}_bt(dt)}}


/* ================= v16c: ADMIN FILL PARAGON ================= */
function admFillParagon(){if(H.lvl<MAXL){H.lvl=MAXL;H.xp=0}if(!H.pl)H.pl=1;
 const all=B=>B.nodes.filter(n=>!n.dead).map(n=>n.i);H.pb=[];H.par=all(board(H.cls));const ids=PBD.map(b=>b.id);const used=new Set();
 let grew=true;while(grew){grew=false;const L=parLayout();
  outer:for(const l of L)for(const n of l.b.B.nodes){if(n.t!=='gt'||n.dead)continue;if(H.pb.some(e=>e.at[0]===l.k&&e.at[1]===n.i))continue;
   for(const id of ids){if(used.has(id))continue;H.pb.push({id,at:[l.k,n.i],par:[]});const L2=parLayout(),nb=L2[L2.length-1];
    if(L2.slice(0,-1).some(o=>Math.abs(o.ox-nb.ox)<15&&Math.abs(o.oy-nb.oy)<15)){H.pb.pop();break}
    used.add(id);H.pb[H.pb.length-1].par=all(xboard(H.cls,id));grew=true;break outer}}}
 H.ppx=Math.max(H.ppx||0,parSpent()-H.pl*2);PGV.fit=1;compute();P.hp=STATS.maxhp;try{renderPar()}catch(e){}save();
 msg('Paragon: '+(H.pb.length+1)+' Bretter vollständig gefüllt.','#c6b0ff')}

/* ================= v17: LONGER BUBBLES, BODO PUSH-UPS, CHAT ================= */
const GREEK=['Gamó to kérató mou! … Verzeihung. Das war Griechisch.','Malákas! Wer hat den Boden so hart gemacht?','Skatá! Schon wieder dieser Boden!','Ánte gamísou, Schwerkraft!','Gamó to spíti mou! Meine Arme!','Na se pári o diáolos, du Pflasterstein!','Gamó ti Panagía mou … ganz leise gesagt.','Gamó to kérato tou kerátou sou! So, jetzt ist es raus.','Ti malakía ine aftí?! Wer baut Kreise ohne Ecken?','Ánte ke gamísou, Portal! Hör auf zu summen!','Γαμώτο! … Das heißt „Hoppla“. Ehrlich.','Gamó to xeméli mou! Bei allen Göttern des Olymp!'];
const CHAT={out:[],seq:1,open:0,unread:0,tab:'all',lt:0};
/* longer speech bubbles: time scales with text length */
{const _say=say;say=function(src,text,dur=3.6,col){if(src&&src.jest&&JLINES.includes(text)&&R1()<.3){text=pick(GREEK);col='#ffb070';grunt('dn',src.x,src.z)}const d=Math.max(dur*1.6,3.5+String(text).length*.075);_say(src,text,d,col);const now=performance.now()/1000;if(src&&src.jest)src.jT=Math.max(src.jT||0,now+d+5+R1()*5);const nm=npcName(src),key=nm+'|'+text;if(CHAT.lk!==key||now-CHAT.lt>8){CHAT.lk=key;CHAT.lt=now;chatLog(nm,text,col)}}}
function npcName(s){if(!s)return'?';if(s.d&&s.d.n)return s.d.n;if(typeof mirela!=='undefined'&&s===mirela)return'Mirela';if(s.jest)return'Bodo';if(s.guard)return'Wache';return'Bewohner'}
{const _tj=talkJest;talkJest=function(){_tj();const j=jestNpc();if(j){j.talkT=performance.now()/1000+12;j.wait=Math.max(j.wait,8);j.pu=0;if(j.ch&&j.ch.root)j.ch.root.rotation.x=0}}}

/* ---- push-up sounds ---- */
function grunt(k,x,z){if(!AU.ctx||!AU.on||AU.sv<=0)return;const d=Math.hypot(P.x-x,P.z-z);const v=Math.max(0,Math.min(1,1.25-d/18));if(v<=0)return;const t=AU.ctx.currentTime+.005,f=95+Math.random()*25;
 if(k==='up'){tone(t,f,.42,{type:'sawtooth',f2:f*1.45,vol:.16*v,lp:650});tone(t,f*2.02,.38,{type:'sawtooth',f2:f*2.9,vol:.05*v,lp:1100});nz(t,.3,{f:700,q:3,vol:.05*v})}
 else if(k==='dn'){nz(t,.28,{type:'lowpass',f:900,f2:300,vol:.2*v,a:.02});tone(t,f*1.2,.22,{type:'sawtooth',f2:f*.8,vol:.07*v,lp:500})}
 else if(k==='strain'){tone(t,f*1.1,1.1,{type:'sawtooth',f2:f*1.9,vol:.17*v,lp:700,a:.1});tone(t,f*2.2,1,{type:'sawtooth',f2:f*3.6,vol:.05*v,lp:1300,a:.15});nz(t,.9,{f:900,q:4,vol:.05*v,a:.2})}
 else if(k==='flop'){tone(t,70,.35,{f2:35,vol:.45*v});nz(t,.25,{type:'lowpass',f:500,vol:.35*v});tone(t+.12,f*1.3,1.1,{type:'sawtooth',f2:f*.6,vol:.12*v,lp:600,rev:.3})}
 else if(k==='huff'){for(let q=0;q<3;q++)nz(t+q*.32,.18,{type:'lowpass',f:1100,f2:400,vol:.13*v})}}

/* ---- Bodo push-ups ---- */
const PU_START=['Zeit für meine Liegestütze! Schaut alle her!','Muskeln, aufwachen! Wir machen Liegestütze.','Ein Held braucht Arme. Ich übe schon mal.','Zwanzig Liegestütze. Heute schaffe ich das!'];
const PU_FAIL=['Drei … oder zwei. Die Hälfte zählt doppelt.','Ich mache nur Pause. Der Boden ist so schön kühl.','Der Boden hat mich festgehalten! Habt ihr das gesehen?','Fünf! Fast. Morgen schaffe ich zwanzig.','Meine Arme sind heute auf Urlaub.'];
const PU_OK=['Zehn! Wer hat gezählt? Ich nicht.','Geschafft! Jetzt bin ich bereit für den Aschenkönig.','Sieben am Stück! Neuer Rekord für Bodo!'];
function puStart(j,now){j.pu=1;j.puT=0;j.puN=3+(R1()*4|0);j.puFail=R1()<.65;j.puRep=-1;j.wait=99;if(!j.pos){j.pos=()=>[j.x,j.z];j.h=2.6}j.talkT=now+3;say(j,pick(PU_START),3.5,'#ff9ad0')}
function puEnd(j,now){j.pu=0;j.wait=1.5;j.ch.root.rotation.x=0;j.ch.root.position.y=0;j.jT=now+7+R1()*4;j.puNext=now+30+R1()*25}
const _yq=new THREE.Quaternion(),_ya=new THREE.Vector3(0,1,0);
function puPose(j,dt){const now=performance.now()/1000;const r=j.ch;j.puT+=dt;const T=j.puT;
 /* phases: 0-0.8 get down, then reps of 1.3s, failing gets slower, then end */
 const getDown=.8,rep=1.3;let pitch,k=0;
 if(T<getDown){pitch=1.25*(T/getDown);k=0}
 else{const n=(T-getDown)/rep,ri=Math.floor(n),ph=n-ri;
  if(ri>=j.puN){/* finish */const e=T-getDown-j.puN*rep;
   if(j.puFail){if(!j.puEnd){j.puEnd=1;grunt('flop',j.x,j.z);j.talkT=now+9;say(j,pick(GREEK),3,'#ffb070')}if(e>1.8&&j.puEnd===1){j.puEnd=2;say(j,pick(PU_FAIL),4,'#ff9ad0')}pitch=Math.min(Math.PI/2-.02,1.25+e*1.2);k=1;if(e>4.2){j.puEnd=0;puEnd(j,now);return}}
   else{if(!j.puEnd){j.puEnd=1;grunt('huff',j.x,j.z);j.talkT=now+8;say(j,pick(PU_OK),4,'#ff9ad0')}pitch=Math.max(0,1.25-e*1.4);k=0;if(e>1){j.puEnd=0;puEnd(j,now);return}}}
  else{const slow=j.puFail&&ri===j.puN-1;
   if(ri!==j.puRep){j.puRep=ri;grunt('dn',j.x,j.z)}
   const down=Math.min(1,ph/.4),upP=slow?Math.max(0,(ph-.4)/.6)*.45:Math.max(0,(ph-.45)/.55);
   if(ph>.45&&!j.puUp){j.puUp=1;grunt(slow?'strain':'up',j.x,j.z)}if(ph<.45)j.puUp=0;
   k=down-upP;k=Math.max(0,Math.min(1,k));pitch=1.25+.22*k}}
 r.root.rotation.order='YXZ';r.root.rotation.x=pitch;r.root.position.y=.12;
 if(!r.gl)return;const bn=r.bones||(r.bones={});const B=n=>bn[n]!==undefined?bn[n]:(bn[n]=r.m.getObjectByName(n)||null);
 const ry=r.root.rotation.y;_yq.setFromAxisAngle(_ya,ry);const L=(x,y,z)=>new THREE.Vector3(x,y,z).applyQuaternion(_yq);
 const w=Math.min(1,pitch/1.1);r.root.updateMatrixWorld(true);
 for(const s of [-1,1]){const side=s<0?'Right':'Left';
  aimBone(B(side+'Arm'),L(s*(.15+.7*k),-1+.4*k,-.1-.15*k),w);
  aimBone(B(side+'ForeArm'),L(-s*.15*k,-1,.25*k),w)}
 aimBone(B('Head'),L(0,.2,1),w*.5)}
{const _ut=updTown;updTown=function(dt,t){_ut(dt,t);const j=jestNpc();if(!j||!j.ch||!j.ch.root)return;const now=performance.now()/1000;
 if(!j.pu){if(!j.puNext)j.puNext=now+12+R1()*10;if(now>j.puNext&&(j.talkT||0)<now&&(j.wait||0)<=0)puStart(j,now);return}j.talkT=Math.max(j.talkT||0,now+1);j.jT=Math.max(j.jT||0,now+4);
 puPose(j,dt)}}

/* ---- chat window ---- */

function chatEsc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function chatLog(who,text,col,kind){const box=$('chatLog');if(!box)return;const d=document.createElement('div');d.className='cl'+(kind?' '+kind:'');const tm=new Date();const hh=String(tm.getHours()).padStart(2,'0')+':'+String(tm.getMinutes()).padStart(2,'0');
 d.innerHTML=`<span class="ct">${hh}</span> <b style="color:${col||'#e6c46b'}">${chatEsc(who)}:</b> ${chatEsc(text)}`;d.dataset.k=kind||'npc';
 const atBottom=box.scrollHeight-box.scrollTop-box.clientHeight<30;box.appendChild(d);while(box.children.length>120)box.firstChild.remove();chatFilter(d);if(atBottom)box.scrollTop=box.scrollHeight}
function chatFilter(d){const t=CHAT.tab;d.style.display=(t==='all'||(t==='npc'&&d.dataset.k==='npc')||(t==='grp'&&d.dataset.k!=='npc'))?'':'none'}
function chatSend(){const inp=$('chatIn');const v=inp.value.trim().slice(0,160);inp.value='';inp.blur();if(!v)return;
 const nm=H&&H.name?H.name:'Ich';if(typeof NET!=='undefined'&&NET.room){CHAT.out.push([CHAT.seq++,v]);if(CHAT.out.length>6)CHAT.out.shift();chatLog(nm,v,'#9effd0','me')}
 else{chatLog(nm,v,'#9effd0','me');chatLog('System','Du bist in keiner Gruppe. Mit G eine Gruppe öffnen, dann lesen Freunde mit.','#8ab0d8','sys')}}
function chatRecv(r,cm){if(!Array.isArray(cm))return;r.cmS=r.cmS||0;for(const m of cm){if(!Array.isArray(m)||!(+m[0]>r.cmS))continue;r.cmS=+m[0];if(r.cmInit)chatLog(r.nm||'Held',String(m[1]||'').slice(0,160),'#7ec8ff','grp')}r.cmInit=1}
(function(){const st=document.createElement('style');st.textContent=`
#chat{position:fixed;right:14px;bottom:14px;width:min(340px,30vw);z-index:5;font-size:13px;display:flex;flex-direction:column;background:rgba(10,7,5,.78);border:1px solid #5d412b;border-radius:6px;box-shadow:0 4px 16px rgba(0,0,0,.5);transition:opacity .3s}
#chat.dim{opacity:.55}#chat:hover,#chat.foc{opacity:1}
#chat .ch{display:flex;align-items:center;gap:4px;padding:4px 6px;border-bottom:1px solid #3a2a1a;font-family:Cinzel,serif;color:#e6c46b;font-size:12px;cursor:default}
#chat .ch b{flex:1;letter-spacing:.06em}#chat .ch button{background:#1a120c;border:1px solid #4a3322;color:#c8b08a;font-size:11px;padding:1px 7px;border-radius:3px;cursor:pointer}#chat .ch button.on{border-color:#e6c46b;color:#ffe9b0}
#chatLog{height:150px;overflow-y:auto;padding:4px 8px;line-height:1.4;color:#eadcc0;scrollbar-width:thin}#chat.min #chatLog,#chat.min .cin{display:none}
#chatLog .cl{margin:2px 0;word-wrap:break-word}#chatLog .ct{color:#7a6a52;font-size:11px}#chatLog .sys{color:#8ab0d8;font-style:italic}
#chat .cin{display:flex;border-top:1px solid #3a2a1a}#chatIn{flex:1;background:rgba(0,0,0,.4);border:0;color:#f3e6c8;padding:6px 8px;font-size:13px;outline:none}#chatIn::placeholder{color:#7a6a52}
#chat .cnt{background:#a02a1a;color:#fff;border-radius:8px;padding:0 6px;font-size:11px;display:none}`;document.head.appendChild(st);
 const c=document.createElement('div');c.id='chat';c.className='dim hidden';c.innerHTML='<div class="ch"><b>Chat</b><span class="cnt" id="chatCnt"></span><button data-t="all" class="on">Alle</button><button data-t="npc">Gespräche</button><button data-t="grp">Gruppe</button><button data-t="min" title="Ein- und ausklappen">–</button></div><div id="chatLog"></div><div class="cin"><input id="chatIn" maxlength="160" placeholder="Enter drücken zum Schreiben …"></div>';document.body.appendChild(c);
 c.querySelectorAll('.ch button').forEach(b=>b.onclick=e=>{e.stopPropagation();const t=b.dataset.t;if(t==='min'){c.classList.toggle('min');b.textContent=c.classList.contains('min')?'+':'–';return}CHAT.tab=t;c.querySelectorAll('.ch button[data-t]').forEach(x=>x.classList.toggle('on',x.dataset.t===t));for(const d of $('chatLog').children)chatFilter(d);$('chatLog').scrollTop=1e9});
 const inp=$('chatIn');inp.onfocus=()=>{P.typing=1;c.classList.add('foc')};inp.onblur=()=>{P.typing=0;c.classList.remove('foc')};inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();chatSend()}else if(e.key==='Escape'){inp.value='';inp.blur()}};
 c.addEventListener('pointerdown',e=>e.stopPropagation());c.addEventListener('wheel',e=>e.stopPropagation());
 addEventListener('keydown',e=>{if(e.key!=='Enter'||e.target.tagName==='INPUT'||!playing)return;e.preventDefault();e.stopImmediatePropagation();if(c.classList.contains('min')){c.classList.remove('min');c.querySelector('[data-t=min]').textContent='–'}inp.focus()},true);
 setInterval(()=>{const show=typeof playing!=='undefined'&&playing;c.classList.toggle('hidden',!show)},500);
 chatLog('System','Willkommen in Aschenkrone. Enter öffnet den Chat.','#8ab0d8','sys')})();

const hot=window.claude&&window.claude.hot;
function hotBoot(d){if(d&&d.h&&d.h.id&&CLS[d.h.cls])startHero(d.h)}
if(hot){try{hot.snapshot(()=>({h:H?serial():null}))}catch(e){}if(hot.ready)hot.ready(hotBoot);else hotBoot(hot.data||{})}
if(location.protocol==='file:')window.__ak={get townNpc(){return townNpc},pgHit,get PGV(){return PGV},get pet(){return pet},townPortal,renderPet,phaseTarget,canAt,toggleBig,toggle:(i,f)=>toggle(i,f),get critters(){return critters},itemHtml:it=>itemHtml(it),hitMon,killMon,talkMirela,enterStory,makeMythic,questEvent,get mirela(){return mirela},spawnMon,SBOSS,questReward,zoom:v=>{camZoom=v},P,get H(){return H},get mons(){return mons},get minions(){return minions},tryCast,gainXP,compute,enterDungeon,makeItem,get STATS(){return STATS},renderSkills,refreshBar,get loot(){return loot},scr,get merchW(){return merchW},get chests(){return chests},dropItem,hovMon,scene,R,get zg(){return zoneGroup},toggleMount,get MAP(){return MAP},enterRaid,openChest,renderPar,xboard,board,RB,MON,openShop,adm,ADM,impact,deathFx};
addEventListener('beforeunload',()=>{if(H){const o=lsGet();o[H.id]=serial();lsSet(o)}});
})();
