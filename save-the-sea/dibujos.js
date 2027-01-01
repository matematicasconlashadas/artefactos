'use strict';
// ---------- Pictures, 200 x 200. The words are ARASAAC pictograms (Sergio Palao, Gobierno de Aragón, CC BY-NC-SA), in pictos.js; scenes, toys of the game and icons are drawn here ----------
const INK='#1d2350';
const svg=(s,cl='',vb='0 0 200 200')=>`<svg class="${cl}" viewBox="${vb}" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const cor=(x,y,k,f='#e8354f')=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 12C-6 -8 -34 -6 -30 16C-28 32 -8 40 0 52C8 40 28 32 30 16C34 -6 6 -8 0 12Z" fill="${f}" stroke-width="${5/k}"/>`;
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');


// ---------- parts, sea animals and rubbish ----------
const FON={ears:'#ffe3c4',eyes:'#d3f0ff',fin:'#fff0b0',mouth:'#d5f3dd',nose:'#e5dbff',shell:'#ffe9f0',tail:'#d2f3ea',teeth:'#ffd6e4',octopus:'#d3f0ff',seagull:'#bfe3f5',seahorse:'#d2f3ea',seal:'#ffe3c4',turtle:'#d3f0ff','sea lion':'#d5f3dd',fish:'#fff0b0'};
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x,q.y,q.w,q.h)};
const agua=(o=.75)=>P('M0 150Q25 138 50 150T100 150T150 150T200 150V200H0Z','#2f86c9',NS+` opacity="${o}"`);
// pictures made with more than one pictogram, in a box of 200 x 200
const JUNTA={sucio:()=>una1('sea',0,0,200)+una1('plastic bottle',20,86,56,84)+una1('can',92,104,52,66)+una1('paper bag',140,70,54,78),
 playa:()=>una1('beach',0,0,200)+una1('plastic bottle',14,110,50,78)+una1('can',74,132,44,56)+una1('box',124,122,68,68)};
const pon=(k,x,y,w,h=w)=>una1(k,x,y,w,h);
const fondo=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fff8e8',NS+' class="fon"');
const foto=k=>svg(fondo(k)+(JUNTA[k]?`<g transform="translate(10 10) scale(.9)">${JUNTA[k]()}</g>`:pon(k,16,16,168)),'pic');
const dib=foto;
const vacio=()=>svg(R(0,0,200,200,18,'#0b3f66',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`;
// "it hasn't got...": the part with a red cross
const sinP=p=>svg(R(0,0,200,200,18,'#e8ecf1',NS)+`<g opacity=".6">${pon(p,20,20,160)}</g>`+P('M34 34L166 166M166 34L34 166','none','stroke="#fff" stroke-width="26"')+P('M34 34L166 166M166 34L34 166','none','stroke="#c0341f" stroke-width="15"'),'pic');
const vf=s=>svg(s?C(100,100,84,'#1f8a4c',NS)+P('M58 102L90 134L146 70','none','stroke="#fff" stroke-width="22"'):C(100,100,84,'#c0341f',NS)+P('M66 66L134 134M134 66L66 134','none','stroke="#fff" stroke-width="22"'),'pic');
// the animal in the dark: only its shape
const negra=w=>svg(R(0,0,200,200,18,'#8fd6ee',NS)+`<g style="filter:brightness(0) opacity(.85)">${pon(w,16,16,168)}</g>`,'pic');
const burbuja=w=>svg(C(100,100,96,'#dff6ff','stroke="#fff" stroke-width="6"')+pon(w,46,46,108)+P('M28 78Q38 44 68 30','none','stroke="#fff" stroke-width="10"')+C(152,150,8,'#fff',NS),'pic');
const flota=w=>svg(pon(w,20,14,160)+P('M4 176Q28 164 52 176T100 176T148 176T196 176','none','stroke="#fff" stroke-width="8" opacity=".85"'),'pic');
// how many: a group of animals in the sea, with some others
const banco=(w,k,z,m)=>{const t=k+m,c=4,f=Math.ceil(t/c),W=280/c,H=200/f,q=mez([...Array(k).fill(w),...Array(m).fill(z)]);return svg(R(0,0,280,200,18,'#bfe8f5',NS)+q.map((x,i)=>{const s=Math.min(W,H)*.86;return una1(x,(i%c)*W+(W-s)/2+((i*7)%3-1)*2,Math.floor(i/c)*H+(H-s)/2,s)}).join(''),'pic','0 0 280 200')};
// a postcard to read
const postal=L=>svg(R(4,4,292,192,10,'#fffdf4','stroke-width="4"')+R(218,16,64,72,4,'#fff','stroke-width="3" stroke-dasharray="6 6"')+una1('mexico',222,22,56,60)+['Hello from Mexico!','Look at my photo.',...L].map((t,i)=>`<text x="20" y="${44+i*42}" font-size="${i?21:22}" font-weight="700" fill="${i?INK:'#c0341f'}" stroke="none" font-family="Andika,sans-serif">${t.replace("'",'’')}</text>`+P(`M20 ${54+i*42}H${i<2?206:280}`,'none','stroke="#9cc7e6" stroke-width="3"')).join(''),'pic','0 0 300 200');

// ---------- things made with clean rubbish: our own drawings ----------
const DEF=`<defs><pattern id="m-bottles" width="46" height="46" patternUnits="userSpaceOnUse"><rect stroke="none" width="46" height="46" fill="#7fcfe8"/><path d="M0 12H46M0 35H46" stroke="#4aa9cc" stroke-width="4"/><path d="M12 0V46" stroke="#e8fbff" stroke-width="7" opacity=".8"/></pattern>
<pattern id="m-boxes" width="28" height="28" patternUnits="userSpaceOnUse"><rect stroke="none" width="28" height="28" fill="#cf9a5c"/><path d="M0 7Q7 0 14 7T28 7M0 21Q7 14 14 21T28 21" stroke="#a87339" stroke-width="3" fill="none"/></pattern>
<pattern id="m-cartons" width="60" height="60" patternUnits="userSpaceOnUse"><rect stroke="none" width="60" height="60" fill="#f7fbff"/><path d="M0 14H60" stroke="#3a9e63" stroke-width="16"/><path d="M0 44H60" stroke="#e8583f" stroke-width="8"/></pattern>
<pattern id="m-cans" width="50" height="50" patternUnits="userSpaceOnUse"><rect stroke="none" width="50" height="50" fill="#d9dee6"/><path d="M0 25H50" stroke="#d8293a" stroke-width="22"/><path d="M10 0V50" stroke="#fff" stroke-width="5" opacity=".7"/></pattern>
<pattern id="m-bolsa" width="80" height="80" patternUnits="userSpaceOnUse"><rect stroke="none" width="80" height="80" fill="#8d6bd1"/><path d="M10 0Q30 40 6 80M50 0Q36 44 62 80" stroke="#7452b8" stroke-width="6" fill="none"/></pattern></defs>`;
const CARTON='url(#m-boxes)';
// each part, about 70 wide, round the point 0,0
const PZ={eyes:()=>[-19,19].map(x=>C(x,0,18,'#2f86c9','stroke-width="4"')+C(x,0,12,'#fff',NS)+C(x+3,1,6.5,INK,NS)).join(''),
 mouth:()=>P('M-30 -12Q0 6 30 -12Q22 22 0 22T-30 -12Z','#e2304a','stroke-width="4"')+P('M-14 12Q0 4 14 12','none','stroke="#ff9db0" stroke-width="5"'),
 teeth:()=>P('M-34 -14H34V14H-34Z','#e2304a','stroke-width="4"')+P('M-32 -13L-24 5L-16 -13L-8 5L0 -13L8 5L16 -13L24 5L32 -13Z','#fff','stroke-width="3"'),
 nose:()=>`<ellipse rx="17" ry="13" fill="#2a2a38" stroke-width="4"/>`+C(-5,-4,4,'#fff',NS),
 ears:()=>[-1,1].map(s=>`<g transform="translate(${s*30} 0) scale(${s} 1)">`+P('M-10 20Q-20 -10 -4 -26Q18 -22 16 6Q10 20 -10 20Z',CARTON,'stroke-width="4"')+P('M-4 10Q-8 -6 2 -14','none','stroke="#e58a8a" stroke-width="7"')+'</g>').join(''),
 fin:()=>P('M-32 22Q-22 -34 28 -36Q10 -6 32 22Z','#ffb52e','stroke-width="4"')+P('M-14 14Q-8 -12 10 -22M6 14Q4 -4 14 -16','none','stroke="#c9791a" stroke-width="4"'),
 tail:()=>P('M26 0Q4 -10 -32 -36Q-18 0 -32 36Q4 10 26 0Z','#3fc48a','stroke-width="4"')+P('M12 0H-16M4 -6L-20 -22M4 6L-20 22','none','stroke="#1f8a5a" stroke-width="4"'),
 shell:()=>P('M-42 24Q-40 -32 0 -34Q40 -32 42 24Z','#6fae4a','stroke-width="4"')+P('M-14 -30L-20 -4L0 10L20 -4L14 -30M-20 -4L-40 6M20 -4L40 6M0 10V24','none','stroke="#3a7a2a" stroke-width="4"'),
 arms:()=>[-34,-12,12,34].map((x,i)=>P(`M${x*.5} -22Q${x*1.1} 0 ${x} 20Q${x} 36 ${x+(i<2?-12:12)} 28`,'none','stroke-width="16"')+P(`M${x*.5} -22Q${x*1.1} 0 ${x} 20Q${x} 36 ${x+(i<2?-12:12)} 28`,'none','stroke="#ff8f6a" stroke-width="9"')).join('')};
const pieza=(p,x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${PZ[p]()}</g>`;
const suelta=p=>svg(`<g transform="translate(100 100) scale(2)">${DEF}${PZ[p]()}</g>`,'pic');
const hoy=(h,p)=>h.some(x=>x[0]===p);
// the bodies of the sculptures, 320 x 240, looking to the right; f is the material
const st5='stroke-width="5"';
const CU={
 seal:{l:{head:[244,58],back:[140,128],body:[112,184]},b:f=>P('M34 196Q50 128 134 130Q196 136 204 88Q210 42 248 42Q288 44 288 82Q288 106 264 114Q250 132 252 164Q250 210 214 212H72Q34 212 34 196Z',f,st5)+P('M196 176Q196 216 158 228Q146 214 172 178Z',f,st5)+P('M264 96L296 88M264 102L298 104','none','stroke-width="3"'),p:{eyes:[244,70,.72],nose:[284,82,.9],tail:[42,176,1.1,34]}},
 octopus:{l:{head:[160,44],body:[160,146]},b:f=>P('M94 132C76 20 244 20 226 132Q226 166 160 166T94 132Z',f,st5),p:{eyes:[160,92,1.2],mouth:[160,130,.8],arms:[160,184,1.55]}},
 seagull:{l:{head:[244,54],back:[146,98],body:[156,168]},b:f=>P('M126 196V226M126 226h20M168 198V226M168 226h20','none','stroke-width="13"')+P('M126 196V226M126 226h20M168 198V226M168 226h20','none','stroke="#ff9d2e" stroke-width="7"')+P('M52 148Q104 88 186 110Q196 46 242 46Q284 50 280 92Q276 122 252 140Q232 200 152 204Q76 200 52 148Z',f,st5)+P('M84 146Q140 112 196 146Q150 186 84 146Z','#fff',st5)+P('M112 148H168','none','stroke="#8aa0b5" stroke-width="5"'),p:{eyes:[246,80,.75],mouth:'pico',tail:[44,146,1.05,12]}},
 seahorse:{l:{head:[190,36],back:[128,112],body:[172,154]},b:f=>P('M152 50Q160 22 192 24Q212 28 216 52L262 66Q270 80 258 88L212 90Q212 130 202 162Q188 196 160 194Q132 178 136 128Q138 78 152 50Z',f,st5)+P('M164 34L156 14L178 26L186 6L198 26','#ffd34d',st5)+P('M196 104Q198 140 178 176','none','stroke="#fff" stroke-width="7" opacity=".8" stroke-dasharray="4 13"'),p:{eyes:[196,58,.72],fin:[122,126,.95,-62],tail:'espiral'}},
 turtle:{l:{head:[270,104],back:[150,96],body:[150,176]},b:f=>P('M74 176L44 214H88L110 186ZM196 184L212 220H256L230 176Z',f,st5)+P('M60 160Q38 168 30 182Q50 186 66 178Z',f,st5)+P('M56 152Q150 126 230 142Q236 92 276 92Q312 98 308 130Q300 160 256 160Q220 196 146 196Q72 194 56 152Z',f,st5),p:{shell:[146,112,2.15],eyes:[276,114,.68],mouth:[288,142,.6]}},
 fish:{l:{head:[248,92],back:[166,66],body:[140,150]},b:f=>P('M64 130Q136 58 224 88Q284 108 292 134Q278 164 226 184Q138 206 64 130Z',f,st5)+P('M206 94Q186 134 206 184','none',st5)+P('M286 128Q270 140 272 150','none',st5),p:{eyes:[242,122,.8],fin:[156,64,1.25,8],tail:[50,130,1.35]}}};
const HECHO={pico:()=>P('M272 78L312 92L272 106Z','#ffd34d',st5)+P('M276 92H304','none','stroke-width="3"'),espiral:()=>['stroke-width="24"','stroke="#3fc48a" stroke-width="15"'].map(e=>P('M166 190Q156 222 184 228Q210 226 206 206Q196 194 186 206','none',e)).join('')};
const DET={tail:1,arms:1}; // these parts go behind the body
const escultura=(w,mat,h,extra='')=>{const c=CU[w],D=p=>{const q=c.p[p];return typeof q==='string'?HECHO[q]():pieza(p,...q)};const hay=h.map(x=>x[0]);return `<svg class="esc3" viewBox="0 0 320 240" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${DEF}${hay.filter(p=>DET[p]).map(D).join('')}${c.b(`url(#m-${mat})`)}${hay.filter(p=>!DET[p]).map(D).join('')}${extra}</g></svg>`};
// the rubbish monster
const LM={head:[238,66],back:[104,84],body:[142,160]};
const monstruo=(h,extra='')=>`<svg class="esc3" viewBox="0 0 320 240" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${DEF}${una1('can',84,186,44,52)}${una1('can',170,186,44,52)}${P('M46 156Q44 92 112 90Q160 90 186 96L190 44Q192 24 214 24H270Q294 26 294 48V100Q292 122 268 122H240Q250 206 152 208Q48 208 46 156Z','url(#m-bolsa)',st5)}${P('M214 24Q222 4 240 10Q260 2 268 24','#ffd34d',st5)}<g transform="translate(226 138) rotate(-28)">${una1('plastic bottle',0,-18,40,72)}</g>${h.map(([p,l])=>pieza(p,LM[l][0],LM[l][1],l==='head'?1.05:1.3)).join('')}${extra}</g></svg>`;
// the part is going to its place: an arrow shows it
const falta=(p,l)=>{const [x,y]=LM[l],s=l==='body'?-1:1;return monstruo([[p,l]],P(`M${x} ${y-62}V${y-46}`,'none','stroke="#fff" stroke-width="16"')).replace('class="esc3"','class="esc3 pic"').replace('viewBox="0 0 320 240"','viewBox="0 -44 320 284"').replace('</g></svg>',P(`M${x} -36V${y-44}M${x-13} ${y-58}L${x} ${y-42}L${x+13} ${y-58}`,'none','stroke="#fff" stroke-width="17"')+P(`M${x} -36V${y-44}M${x-13} ${y-58}L${x} ${y-42}L${x+13} ${y-58}`,'none','stroke="#e2304a" stroke-width="9"')+'</g></svg>')};

// ---------- teams: a swim ring of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const ficha=(t,cl='vag')=>svg(C(100,100,92,TEAM[t].c,'stroke="#fff" stroke-width="9"')+[45,135,225,315].map(a=>`<g transform="rotate(${a} 100 100)">${P('M84 12Q100 8 116 12L111 54Q100 50 89 54Z','#fff',NS)}</g>`).join('')+C(100,100,44,'#e8f8ff','stroke="#fff" stroke-width="7"')+star(100,103,30,TEAM[t].c,NS),cl);
const flor2=(cl='pic')=>svg(R(0,0,200,200,18,'#1d6fa8',NS)+P('M20 120Q40 104 60 120T100 120T140 120T180 120M20 152Q40 136 60 152T100 152T140 152T180 152','none','stroke="#8fdcf5" stroke-width="8"')+star(100,72,44,'#ffd23f'),cl);
const carita=k=>foto(k);
