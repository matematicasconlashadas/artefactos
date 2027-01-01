'use strict';
const INK='#14274a';
const svg=(s,cl='',vb='0 0 200 200',ar='')=>`<svg class="${cl}" viewBox="${vb}"${ar&&' preserveAspectRatio="none"'} aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const letrero=(t,x,y,s,f=INK)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${f}" stroke="none" font-family="'Lilita One',Andika,sans-serif">${t}</text>`;
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');

// ---------- words: which pictogram, and the colour behind it ----------
const OBJ=['chair','computer','door','noticeboard','shelf','table','whiteboard','window'],LUG=['classroom','gym','library','school playground'];
const NI={f:'girl',m:'boy'};
const IMG={'school playground':'playground',feathers:'feather','Cut the mask.':'scissors','Colour the mask.':'colour','Stick the feathers.':'stick','Go to the parade!':'parade'},im=k=>IMG[k]||k;
const FON={chair:'#cfe6f5',computer:'#fff0b3',door:'#d5efd0',noticeboard:'#d3ecec',shelf:'#e2dcfa',table:'#ffd9e4',whiteboard:'#ffe0b0',window:'#d9f2c9',classroom:'#ffe9c4',gym:'#cfe6f5',library:'#e9dcfa',playground:'#d9f2c9','school playground':'#d9f2c9',
 book:'#d3ecec',ball:'#fff0b3',bag:'#ffe0c2',mask:'#fff0b0',parade:'#cfe6f5',feathers:'#ffd9e4',costume:'#d5efd0',music:'#fff3dc',dance:'#e2dcfa',nose:'#cfe6f5',eyes:'#ffe0b0',mouth:'#d5efd0',ears:'#e2dcfa',school:'#cfe6f5',farm:'#d5f3dd',mountain:'#fff0b3',korea:'#d3ecec',sad:'#d9e6ff',bird:'#d5efd0',boy:'#fff0b3',scissors:'#fff0b0',colour:'#d5efd0',stick:'#ffd9e4',sweep:'#ffe0c2',lunch:'#d9f2c9',read:'#cfe6f5',play:'#fff0b0',
 chicken:'#d3f0ff',cow:'#ffe0a8',donkey:'#ffe3c4',duck:'#fff0b0',farmer:'#d5f3dd',goat:'#d9e6ff',horse:'#e6f4c4',sheep:'#b9e3c0',pig:'#ffe9b0',highland:'#cfe3f5',food:'#ffe3c4',grass:'#d9f2ff',shelter:'#fff0b0',water:'#c9ecf7',
 cheese:'#e5dbff',chips:'#fff0b0',kilt:'#d9e6ff',bagpipes:'#ffe3c4',acorn:'#d5f3dd',stork:'#d3f0ff',bed:'#e6f4c4',hometable:'#ffe0b8',tidy:'#d3f0ff',homesweep:'#fff0b0',plants:'#e5dbff',scotland:'#e4ecff',extremadura:'#e6f4c4'};
const HEX={red:'#e03a3a',blue:'#3e86de',green:'#46b25c',yellow:'#ffd032',pink:'#fa8cb8',purple:'#965cce'},COLS=Object.keys(HEX);
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x.toFixed(1),q.y.toFixed(1),q.w.toFixed(1),q.h.toFixed(1))};
const g200=(x,y,w,s)=>`<g transform="translate(${x} ${y}) scale(${w/200})">${s}</g>`;
// pictures made with more than one pictogram, or with something added, in a box of 200 x 200
const LANA=(x,y,h,q)=>P(`M${x} ${y}q${-q} ${h*.5} ${q*.4} ${h}q${q} ${-h*.4} ${q*1.4} ${-h}Z`,'#e08a3c','stroke="#7a3a12" stroke-width="2.5"');
const JUNTA={food:()=>una1('sack',4,14,118,180)+una1('wheat',84,50,116,146),
 highland:()=>P('M152 48Q130 48 120 26M176 48Q194 46 197 24','none','stroke="#7a5a2c" stroke-width="13"')+P('M152 48Q130 48 120 26M176 48Q194 46 197 24','none','stroke="#f3e2b4" stroke-width="7"')+una1('highland',0,34,200,146)+[14,30,46,62,78,94,110,126].map((x,i)=>LANA(x+6,102+(i%2)*4,26,7)).join('')+[146,154,162,170,178].map((x,i)=>LANA(x-1,44+(i%2)*2,34-Math.abs(i-2)*2,6)).join('')};
const pon=(k,x,y,w,h=w)=>{const m=Math.min(w,h);return JUNTA[k]?g200(x+(w-m)/2,y+(h-m)/2,m,JUNTA[k]()):una1(im(k),x,y,w,h)};
const base=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>svg(base(k)+pon(k,16,16,168),'pic');
const dib=k=>/^mask_/.test(k)?svg(base('mask')+una1(k,14,10,172,180),'pic'):foto(k);
const vacio=()=>svg(R(0,0,200,200,18,'#33206b',NS)+letrero('?',100,146,130,'#ffd95e'),'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);

// ---------- what we have got and what we haven't got ----------
const conx=(p,si,x,y,w)=>R(x,y,w,w,14,si?'#fff':'#e4e7ea','stroke-width="4"')+`<g ${si?'':'opacity=".55"'}>${una1(im(p),x+w*.1,y+w*.1,w*.8)}</g>`+(si?OK(x+w-8,y+10,w*.16):C(x+w-8,y+12,w*.2,'#fff','stroke="#c0341f" stroke-width="4"')+AR('no',x+w-8-w*.14,y+12-w*.14,w*.28));
const tiene=L=>svg(R(0,0,280,170,18,'#dff1fb',NS+' class="fon"')+L.map(([p,s],i)=>conx(p,s,12+i*134,30,116)).join(''),'pic','0 0 280 170');
const uno=(p,s)=>svg(base(p)+conx(p,s,24,28,144),'pic');
// a place of the school with one thing on a card
const lugar=(p,w)=>svg(R(0,0,280,200,18,FON[p],NS+' class="fon"')+una1(im(p),w?8:40,w?14:8,w?168:200,w?172:184)+(w?R(180,62,94,94,14,'#fff','stroke-width="4"')+una1(im(w),188,70,78):''),'pic','0 0 280 200');
// the little ones at the door of a place
const visita=p=>svg(R(0,0,280,200,18,FON[p],NS+' class="fon"')+una1(im(p),112,8,160,150)+una1('little',6,72,118,122),'pic','0 0 280 200');
const nosotros=()=>svg(R(0,0,200,200,18,'#dff1fb',NS+' class="fon"')+una1('boy',4,26,98,112)+una1('girl',84,60,112,136),'pic');
const dentro=(s,i)=>svg(base(s?'classroom':'playground')+una1((s?'in':'out')+(i%2?'b':'g'),16,12,168,176),'pic');
const mano=(f,L)=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+AR(f,0,28,140,170,'xMidYMax meet')+L.map((w,i)=>R(154+(L.length>2?0:28),6+i*64,66,60,10,'#fff','stroke-width="4"')+una1(w,160+(L.length>2?0:28),11+i*64,54,50)).join(''),'pic','0 0 280 200');
const quiero=w=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+AR('boy',0,56,130,140,'xMidYMax meet')+P('M128 126L148 104V24Q148 10 162 10H258Q272 10 272 24V126Q272 140 258 140H162Q150 140 148 130Z','#fff','stroke-width="4"')+una1(w,158,18,84,112)+letrero('?',252,96,56,'#c23a1c'),'pic','0 0 280 200');
const junto2=(a,b)=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+una1(a,14,24,120,160)+una1(b,146,24,120,160),'pic','0 0 280 200');
const cartel=w=>svg(R(4,20,272,120,20,'#fff','stroke-width="8"')+C(26,40,7,'#e03a3a','stroke-width="3"')+C(254,40,7,'#e03a3a','stroke-width="3"')+`<text x="140" y="96" font-size="${Math.min(64,400/w.length)}" text-anchor="middle" fill="${INK}" stroke="none" font-weight="700" font-family="Andika,sans-serif">${w}</text>`,'pic','0 0 280 160');
const pais=k=>svg(base(k==='london'?'window':k==='korea'?'noticeboard':'table')+(k==='london'?una1('bigben',20,8,150,122)+una1('uk',58,130,84,62):k==='trinidad'?una1('steel',24,8,150,116)+una1('trinidad',58,130,84,62):una1(k,22,30,156,140)),'pic');

// ---------- a room with things in it. With tap = true every thing can be touched ----------
const SITIO={window:[8,20,86,78],whiteboard:[108,14,112,84],noticeboard:[234,10,84,58],shelf:[232,72,88,42],door:[328,48,72,148],chair:[14,128,68,104],table:[92,146,138,90],computer:[120,86,86,70]};
const PARED={classroom:['#fde8c0','#e0b070','#c98e4e'],library:['#eadcf5','#b88a5e','#96693f'],gym:['#cfe6f5','#e3a765','#c78746']};
const sala=(p,L,tap,hechos=[])=>{const [a,b,c]=PARED[p]||PARED.classroom;return svg(`<clipPath id="sl"><rect width="408" height="250" rx="18"/></clipPath><g clip-path="url(#sl)">`+R(0,0,408,250,0,a,NS)+P('M0 192H408V250H0Z',b,NS)+P('M0 192H408','none',`stroke="${c}" stroke-width="8"`)+P('M60 196L30 250M160 196L146 250M260 196L272 250M350 196L380 250','none',`stroke="${c}" stroke-width="3" opacity=".5"`)+'</g>'
 +['window','whiteboard','noticeboard','shelf','door','chair','table','computer'].filter(k=>L.includes(k)).map(k=>{const [x,y,w,h]=SITIO[k],pie=k==='computer'&&!L.includes('table')?R(116,154,92,84,6,'#9fb4c8','stroke-width="4"')+P('M116 194H208M152 174H172M152 214H172','none','stroke-width="4"'):'',q=pie+una1(k,x,y,w,h);return tap?`<g class="toc ${hechos.includes(k)?'si':''}" data-o="${k}" role="button" tabindex="0" aria-label="Thing">${q}${R(x-2,y-2,w+4,h+4,12,'#ffffff00','class="mar" stroke="none"')}</g>`:q}).join(''),'pic sala','0 0 408 250')};

// ---------- Carnival: a mask with a star and two feathers ----------
const careta=(k,a,b,c)=>svg(base('mask')+(k>2?`<g transform="translate(200 2) scale(-1 1)">${AR('feather_'+c,8,0,92)}</g>`+AR('feather_'+c,8,2,92):'')+AR(k?'mask_'+a:'mask_blank',12,30,176)+(k>1?AR('star_'+b,72,82,56):''),'pic');

// ---------- the model farm: a green board with a fence; needs behind, animals in front ----------
const SIT={shelter:[8,24,128,74],grass:[144,46,64,52],food:[216,42,58,58],water:[286,44,58,56]},PEQ={chicken:.78,duck:.78,goat:.92};
// q: every piece can be touched (to take it out)
function granja({a,n:N,p},q=0){const L=a.flatMap(([k,c])=>Array(c).fill(k)),m=L.length,y0=N.length||q?104:64,f=m<5?1:2,c=Math.ceil(m/f)||1,w=Math.min(336/c,150),h=(232-y0)/f,t=q?' class="pieza"':'';
 const cielo=p==='Scotland'?['#c3d3e6','#8d9cc4','#7fb36a']:p==='Extremadura'?['#ffe3ad','#c9a65a','#b5b955']:['#cdeefc','#9ccf7c','#8ecb5f'];
 return svg(R(0,0,360,240,16,cielo[0],NS+' class="fon"')+P('M0 66Q60 34 130 56T260 48T360 60V120H0Z',cielo[1],NS)+P('M0 78Q180 62 360 78V224Q360 240 344 240H16Q0 240 0 224Z',cielo[2],NS)
  +(p==='Extremadura'?[[300,56],[240,58],[160,60]].map(([x,y])=>R(x-3,y,6,18,1,'#6b4a2c',NS)+`<ellipse cx="${x}" cy="${y-6}" rx="22" ry="14" fill="#4f7a35" stroke="none"/>`).join(''):p==='Scotland'?P('M170 66L214 20L240 48L268 26L320 66Z','#76739e',NS)+P('M204 30L214 20L224 31L214 36Z','#fff',NS):'')
  +P('M4 90H356M4 104H356','none','stroke="#a9713e" stroke-width="5"')+Array.from({length:10},(_,i)=>P(`M${14+i*37} 80V112`,'none','stroke="#8a5529" stroke-width="7"')).join('')
  +(p?P('M20 14V84','none','stroke="#6b4a2c" stroke-width="5"')+una1(p.toLowerCase(),22,12,76,52):'')
  +N.map(k=>{const [x,y,w2,h2]=SIT[k],X=p&&k==='shelter'?100:x;return `<g${t} data-q="n:${k}">${k==='food'?g200(x,y,w2,JUNTA.food()):una1(k==='grass'?'grass2':k,X,y,w2,h2)}</g>`}).join('')
  +L.map((k,i)=>{const r=Math.floor(i/c),en=r<f-1||m%c===0?c:m-c*(f-1),z=PEQ[k]||1,W=w*.94*z,H=h*.94*z,x=180+(i%c-(en-1)/2)*w,y=y0+(r+1)*h,s=cabe(k,0,0,W,H);return `<g${t} data-q="a:${k}"><ellipse cx="${x}" cy="${y-5}" rx="${s.w*.42}" ry="5" fill="#0003" stroke="none"/>${AR(k,(x-s.w/2).toFixed(1),(y-4-s.h).toFixed(1),s.w.toFixed(1),s.h.toFixed(1))}</g>`}).join(''),'pic gr1','0 0 360 240')}
const nece=(q,w)=>svg(R(0,0,300,200,18,'#fff',NS+' class="fon"')+R(6,20,126,160,16,FON[q],'stroke-width="4"')+pon(q,14,42,110,116)+R(168,20,126,160,16,FON[w],'stroke-width="4"')+una1(w,176,28,76,76)+una1(w,212,98,76,76)+P('M138 100H160M152 90L163 100L152 110','none','stroke-width="6"'),'pic','0 0 300 200');
const puerta=(w,m)=>{const a=[46,84,128,190][Math.min(m,3)];return svg(R(0,0,300,240,18,'#cdeefc',NS)+R(0,196,300,44,0,'#8ecb5f',NS)+P('M20 216V104L150 14L280 104V216Z','#b8402f')+P('M20 104L150 14L280 104','none','stroke="#fff" stroke-width="12"')+P('M20 104L150 14L280 104','none','stroke-width="3"')+R(52,92,196,124,4,'#3a2214')
 +`<svg x="55" y="95" width="${a}" height="118" viewBox="55 95 ${a} 118">${(q=>AR(w,60,(210-q.h).toFixed(1),q.w.toFixed(1),q.h.toFixed(1)))(cabe(w,0,0,180,112))}</svg>`+(a>180?'':R(52+a,92,196-a,124,4,'#d9694f')+P(`M${58+a} 98L242 210M242 98L${58+a} 210`,'none','stroke="#fff" stroke-width="7"')+C(64+a,156,5,'#ffd23f','stroke-width="3"')),'pic','0 0 300 240')};
const carta=L=>svg(R(6,6,288,188,12,'#c9935a','stroke-width="5"')+R(20,20,260,160,6,'#fffdf4',NS)+[[14,14],[286,14],[14,186],[286,186]].map(([x,y])=>C(x,y,4,'#ffd23f','stroke-width="2"')).join('')+L.map((t,i)=>TX(t.replace(/'/g,'’'),150,18+164/(L.length+1)*(i+1)+9,Math.min(27,430/Math.max(...L.map(x=>x.length))))).join(''),'pic','0 0 300 200');
const TX=(t,x,y,z,f=INK,e='')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" stroke="none" font-family="Andika,sans-serif" ${e}>${t}</text>`;

// ---------- the dragon egg (own drawing) and its four crystals ----------
const LUZ={school:'#4aa8ff',carn:'#ff7ac0',farm:'#4fd07a',world:'#ffc93a'},gema=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">`+P('M-26 -18L-14 -36H14L26 -18L0 40Z',f,`stroke="${INK}" stroke-width="${4/k}"`)+P('M-26 -18H26L0 40Z','#ffffff40',NS)+P('M-14 -36L-9 -18L0 40L9 -18L14 -36M-26 -18H26','none',`stroke="#fff" stroke-width="${2.4/k}" opacity=".8"`)+'</g>';
const cristal=k=>svg(C(100,100,92,LUZ[k]+'44',NS)+gema(100,100,2,LUZ[k]),'pic');
const CAS='M200 14C262 14 304 112 304 176C304 236 256 268 200 268C144 268 96 236 96 176C96 112 138 14 200 14Z',ZIG='M92 176L116 154L140 182L166 156L194 184L220 156L246 182L272 154L308 178';
const huevo=ab=>{const N=ab.length,ok=N>3,G=[['school',46,74],['carn',354,74],['farm',46,192],['world',354,192]],man=[[160,90,17],[238,76,12],[250,136,20],[146,152,13],[200,122,11],[166,214,18],[240,212,15],[200,56,9]].map(([x,y,r])=>C(x,y,r,'#ffe08a','stroke="#c98a1c" stroke-width="3"')).join('');
 return svg('<defs><linearGradient id="hv" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c7a4ff"/><stop offset=".55" stop-color="#8a57d6"/><stop offset="1" stop-color="#5b2fa6"/></linearGradient><radialGradient id="hx"><stop stop-color="#fff3b8"/><stop offset=".5" stop-color="#ffd45c" stop-opacity=".6"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient><clipPath id="ab"><path d="'+ZIG+'V300H92Z"/></clipPath><clipPath id="ar"><path d="'+ZIG+'V0H92Z"/></clipPath></defs>'
  +`<circle cx="200" cy="150" r="${ok?190:60+N*30}" fill="url(#hx)" stroke="none" opacity="${ok?1:.25+N*.16}"/>`+G.map(([k,x,y])=>ab.includes(k)?P(`M${x} ${y}L200 160`,'none',`stroke="${LUZ[k]}" stroke-width="10" opacity=".55"`):'').join('')
  +(ok?`<g transform="translate(74 -14) rotate(24 304 90) scale(.86)"><g clip-path="url(#ar)">${P(CAS,'url(#hv)')}${man}</g>${P(ZIG,'none')}</g>`+una1('dragon_purple',104,-4,196,220):'')
  +(ok?`<g clip-path="url(#ab)">${P(CAS,'url(#hv)')}${man}</g>${P(ZIG,'none')}`:P(CAS,'url(#hv)')+man+P('M134 92Q146 46 180 32','none','stroke="#fff" stroke-width="9" opacity=".6"')+(N?P(['M200 14L188 44L212 66L198 92','M200 14L188 44L212 66L198 92M304 176L272 160L256 184L232 172','M200 14L188 44L212 66L198 92L222 118M304 176L272 160L256 184L232 172M96 176L128 160L146 186L176 172'][N-1],'none','stroke="#fff3b8" stroke-width="7"')+P(['M200 14L188 44L212 66L198 92','M200 14L188 44L212 66L198 92M304 176L272 160L256 184L232 172','M200 14L188 44L212 66L198 92L222 118M304 176L272 160L256 184L232 172M96 176L128 160L146 186L176 172'][N-1],'none','stroke-width="3"'):''))
  +P('M70 236Q200 300 330 236Q336 292 200 296Q64 292 70 236Z','#9a6a34')+P('M84 252Q200 306 316 252M96 272Q200 306 304 272M110 246L150 284M170 262L220 292M240 262L200 292M290 248L250 286','none','stroke="#5f3c18" stroke-width="5"')
  +G.map(([k,x,y])=>ab.includes(k)?C(x,y,42,LUZ[k]+'55',NS)+gema(x,y,.9,LUZ[k]):`<g opacity=".5">${gema(x,y,.9,'#6b6390')}</g>`).join(''),'pic arca','0 0 400 300')};

// ---------- teams: the ARASAAC dragon in four colours ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const ficha=(t,cl='vag')=>svg(una1('dragon_'+t,4,4,192),cl);
const moneda=(cl='pic')=>svg(R(0,0,200,200,18,'#33206b',NS)+C(100,100,76,'#ffffff18',NS)+gema(100,98,1.7,'#b48cff'),cl);
