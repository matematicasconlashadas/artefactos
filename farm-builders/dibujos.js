'use strict';
// ---------- Pictures, 200 x 200. The words are ARASAAC pictograms (Sergio Palao, Gobierno de Aragón, CC BY-NC-SA), in pictos.js; scenes, toys of the game and icons are drawn here ----------
const INK='#2a2118';
const svg=(s,cl='',vb='0 0 200 200')=>`<svg class="${cl}" viewBox="${vb}" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const cor=(x,y,k,f='#e8354f')=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 12C-6 -8 -34 -6 -30 16C-28 32 -8 40 0 52C8 40 28 32 30 16C34 -6 6 -8 0 12Z" fill="${f}" stroke-width="${5/k}"/>`;
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');


// ---------- words ----------
const FON={chicken:'#d3f0ff',cow:'#ffe0a8',donkey:'#ffe3c4',duck:'#fff0b0',farmer:'#d5f3dd',goat:'#d9e6ff',horse:'#e6f4c4',sheep:'#b9e3c0',pig:'#ffe9b0',pinkpig:'#d9e6ff',highland:'#cfe3f5',food:'#ffe3c4',grass:'#d9f2ff',shelter:'#fff0b0',water:'#c9ecf7',
 cheese:'#e5dbff',chair:'#d5f3dd',chips:'#fff0b0',chocolate:'#ffe0ec',kilt:'#d9e6ff',bagpipes:'#ffe3c4',acorn:'#d5f3dd',stork:'#d3f0ff',bed:'#e6f4c4',table:'#ffe0b8',tidy:'#d3f0ff',sweep:'#fff0b0',plants:'#e5dbff',train:'#ffe3c4',Scotland:'#e4ecff',Extremadura:'#e6f4c4'};
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x.toFixed(1),q.y.toFixed(1),q.w.toFixed(1),q.h.toFixed(1))};
const g200=(x,y,w,s)=>`<g transform="translate(${x} ${y}) scale(${w/200})">${s}</g>`;
const TX=(t,x,y,z,f=INK,e='')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" stroke="none" font-family="Andika,sans-serif" ${e}>${t}</text>`;
// pictures made with more than one pictogram, or with something added, in a box of 200 x 200
const LANA=(x,y,h,q)=>P(`M${x} ${y}q${-q} ${h*.5} ${q*.4} ${h}q${q} ${-h*.4} ${q*1.4} ${-h}Z`,'#e08a3c','stroke="#7a3a12" stroke-width="2.5"');
const JUNTA={food:()=>una1('sack',4,14,118,180)+una1('wheat',84,50,116,146),
 highland:()=>P('M152 48Q130 48 120 26M176 48Q194 46 197 24','none','stroke="#7a5a2c" stroke-width="13"')+P('M152 48Q130 48 120 26M176 48Q194 46 197 24','none','stroke="#f3e2b4" stroke-width="7"')+una1('highland',0,34,200,146)+[14,30,46,62,78,94,110,126].map((x,i)=>LANA(x+6,102+(i%2)*4,26,7)).join('')+[146,154,162,170,178].map((x,i)=>LANA(x-1,44+(i%2)*2,34-Math.abs(i-2)*2,6)).join('')};
const pon=(k,x,y,w,h=w)=>{const m=Math.min(w,h),X=x+(w-m)/2,Y=y+(h-m)/2;if(JUNTA[k])return g200(X,Y,m,JUNTA[k]());return una1({Scotland:'scotland',Extremadura:'extremadura'}[k]||k,x,y,w,h)};
const fondo=k=>R(0,0,200,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>svg(fondo(k)+pon(k,14,14,172),'pic'),dib=foto;
const vacio=()=>svg(R(0,0,200,200,18,'#5a3318',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;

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
const dosF=(a,b,sin)=>`<div class="dosF"><div>${sin?'':'<b>1</b>'}${a}</div><div>${sin?'':'<b>2</b>'}${b}</div></div>`;
// something for somebody: We need water for the ducks
const nece=(q,w)=>svg(R(0,0,300,200,18,'#fff',NS+' class="fon"')+R(6,20,126,160,16,FON[q],'stroke-width="4"')+pon(q,14,42,110,116)+R(168,20,126,160,16,FON[w],'stroke-width="4"')+una1(w,176,28,76,76)+una1(w,212,98,76,76)+P('M138 100H160M152 90L163 100L152 110','none','stroke-width="6"'),'pic','0 0 300 200');
// the barn door opens a little more after every mistake
const puerta=(w,m)=>{const a=[46,84,128,190][Math.min(m,3)];return svg(R(0,0,300,240,18,'#cdeefc',NS)+R(0,196,300,44,0,'#8ecb5f',NS)+P('M20 216V104L150 14L280 104V216Z','#b8402f')+P('M20 104L150 14L280 104','none','stroke="#fff" stroke-width="12"')+P('M20 104L150 14L280 104','none','stroke-width="3"')+R(52,92,196,124,4,'#3a2214')
 +`<svg x="55" y="95" width="${a}" height="118" viewBox="55 95 ${a} 118">${(q=>AR(w,60,(210-q.h).toFixed(1),q.w.toFixed(1),q.h.toFixed(1)))(cabe(w,0,0,180,112))}</svg>`+(a>180?'':R(52+a,92,196-a,124,4,'#d9694f')+P(`M${58+a} 98L242 210M242 98L${58+a} 210`,'none','stroke="#fff" stroke-width="7"')+C(64+a,156,5,'#ffd23f','stroke-width="3"')),'pic','0 0 300 240')};
// a card to read
const carta=L=>svg(R(6,6,288,188,12,'#c9935a','stroke-width="5"')+R(20,20,260,160,6,'#fffdf4',NS)+[[14,14],[286,14],[14,186],[286,186]].map(([x,y])=>C(x,y,4,'#ffd23f','stroke-width="2"')).join('')+L.map((t,i)=>TX(t,150,18+164/(L.length+1)*(i+1)+9,Math.min(27,430/Math.max(...L.map(x=>x.length))))).join(''),'pic','0 0 300 200');
// the /tʃ/ train
const tren=L=>svg(P('M0 182H640','none','stroke="#6b4a2c" stroke-width="8"')+una1('train',6,26,170,150)+L.map((k,i)=>{const x=190+i*150;return P(`M${x-14} 140H${x}`,'none','stroke-width="8"')+R(x,34,134,116,12,['#cf2f45','#2766cf','#1f7f45'][i])+R(x+12,42,110,100,8,FON[k],'stroke-width="3"')+pon(k,x+20,47,94,90)+C(x+32,158,18,'#ffc81f')+C(x+102,158,18,'#ffc81f')}).join(''),'pic','0 0 640 190');

// ---------- teams: a barn of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const granero=c=>P('M30 184V86L62 44L100 22L138 44L170 86V184Z',c)+P('M18 94L58 38L100 12L142 38L182 94','none','stroke="#fffdf6" stroke-width="20"')+P('M18 94L58 38L100 12L142 38L182 94','none','stroke-width="4"')+R(64,112,72,72,4,'#fffdf6')+P('M64 112L136 184M136 112L64 184','none',`stroke="${c}" stroke-width="10"`)+R(64,112,72,72,4,'none')+C(100,74,14,'#8fd8ff');
const ficha=(t,cl='vag')=>svg(granero(TEAM[t].c),cl);
const flor2=(cl='pic')=>svg(R(0,0,200,200,18,'#c9793a',NS)+granero('#b8402f'),cl);
