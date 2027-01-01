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

// ---------- activities, people, ideas for everybody, sea animals, parts and rubbish ----------
const IMG={'build models':'build','dress up':'dressup','play football':'football','play games':'games','read stories':'stories','Play with a friend!':'both','Use pictures!':'usepic','Go slowly!':'slow','You can sit down!':'seat','Take a break!':'rest','Help your friends!':'helpf','Take turns!':'turns','Share!':'share','Push!':'push','Shout!':'shoutf','Go away!':'apart','The teacher helps the children.':'teacher','Friends play football.':'football'},im=k=>IMG[k]||k;
const FON={'build models':'#ffe9c9','dress up':'#ffd9e6',jump:'#d3f0ff','play football':'#dff3c4','play games':'#e5dbff','read stories':'#fff0b0',run:'#ffe0cc',skip:'#d2f3ea',friends:'#d5f3dd',grandparents:'#e5dbff',parents:'#ffe9c9',teacher:'#d3f0ff',juice:'#ffe3c4',jacket:'#e4ecff',jelly:'#ffe0e6',
 ears:'#ffe3c4',eyes:'#d3f0ff',fin:'#fff0b0',mouth:'#d5f3dd',nose:'#e5dbff',shell:'#ffe9f0',tail:'#d2f3ea',teeth:'#ffd6e4',octopus:'#d3f0ff',seagull:'#bfe3f5',seahorse:'#d2f3ea',seal:'#ffe3c4',turtle:'#d3f0ff','sea lion':'#d5f3dd',fish:'#fff0b0'};
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x,q.y,q.w,q.h)};
const g200=(x,y,w,s)=>`<g transform="translate(${x} ${y}) scale(${w/200})">${s}</g>`;
// pictures made with more than one pictogram, in a box of 200 x 200
const JUNTA={'Grandma tells stories.':()=>una1('grandma',0,10,124,150)+una1('book',96,84,104),'Parents cook for the family.':()=>una1('parents',0,0,200,112)+una1('cook',46,104,108,96),
 sucio:()=>una1('sea',0,0,200)+una1('plastic bottle',20,86,56,84)+una1('can',92,104,52,66)+una1('paper bag',140,70,54,78),playa:()=>una1('beach',0,0,200)+una1('plastic bottle',14,110,50,78)+una1('can',74,132,44,56)+una1('box',124,122,68,68)};
const pon=(k,x,y,w,h=w)=>{const m=Math.min(w,h);return JUNTA[k]?g200(x+(w-m)/2,y+(h-m)/2,m,JUNTA[k]()):una1(im(k),x,y,w,h)};
const fondo=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>svg(fondo(k)+pon(k,16,16,168),'pic');
const dib=foto;
const vacio=()=>svg(R(0,0,200,200,18,'#3a1a5e',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);
const NOO=(x,y,r)=>C(x,y,r,'#fff','stroke="#c0341f" stroke-width="5"')+P(`M${x-r*.42} ${y-r*.42}L${x+r*.42} ${y+r*.42}M${x+r*.42} ${y-r*.42}L${x-r*.42} ${y+r*.42}`,'none',`stroke="#c0341f" stroke-width="${r*.3}"`);
const NI={f:'girl',m:'boy'};
// somebody talks or thinks about an activity. m: '?' asks, 1 yes, 0 no, null nothing
const dice1=(who,k,m)=>svg(R(0,0,280,200,18,m===0?'#ffe1db':m===1?'#dff3c4':'#e4ecff',NS+' class="fon"')+una1(im(who),4,62,122,134)+P('M130 10H254Q272 10 272 28V130Q272 148 254 148H158L120 162L132 134Q124 130 124 120V28Q124 10 130 10Z','#fff','stroke-width="5"')+pon(k,140,20,116)+(m==='?'?`<text x="254" y="140" font-size="56" font-weight="800" text-anchor="middle" fill="#c0341f" stroke="#fff" stroke-width="8" paint-order="stroke" font-family="'Baloo 2',Andika,sans-serif">?</text>`:m===1?OK(250,150,24):m===0?NOO(250,150,24):''),'pic','0 0 280 200');
const quiere=(v,k,m)=>dice1(NI[v],k,m);
// two pictures together: two activities, or an activity and a person
const dos=(a,b,c='#fff')=>svg(R(0,0,300,200,18,'#e4ecff',NS+' class="fon"')+[[a,0],[b,1]].map(([k,i])=>R(10+i*146,24,134,152,16,FON[k]||c,'stroke-width="4"')+pon(k,18+i*146,38,118,124)).join('')+C(150,100,20,'#ffd23f','stroke-width="4"')+P('M150 90V110M140 100H160'),'pic','0 0 300 200');
// a friend finds it difficult, or does it very well
const intenta=(k,s)=>svg(fondo(k)+pon(k,10,20,140,150)+(s?una1('medal',128,4,68,110)+star(158,160,30):C(158,46,38,'#fff','stroke-width="4"')+una1('sad',128,16,60)+P('M150 116L140 152H156L146 188L180 140H162L172 116Z','#ffd23f','stroke-width="4"')),'pic');
// a poster to read: only words
const TX=(x,y,t,s,f=INK,e='')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${f}" stroke="none" font-family="Andika,sans-serif" ${e}>${t}</text>`;
const cartel=k=>svg(R(12,8,276,184,10,'#fffdf4','stroke-width="4"')+R(12,8,276,34,10,'#e8562a','stroke-width="4"')+[40,110,190,260].map(x=>star(x,25,11,'#ffd23f',NS)).join('')+TX(150,82,'Do you want to',30)+TX(150,122,k+'?',34,'#b03a14')+TX(150,170,'Come here!',30),'pic','0 0 300 200');
// South Africa: the flag, and where it is
const sud=()=>svg(R(0,0,280,200,18,'#bfe3f5',NS+' class="fon"')+una1('africa',6,16,132,168)+C(82,158,22,'none','stroke="#c0341f" stroke-width="7"')+una1('southafrica',146,46,124,108),'pic','0 0 280 200');
// the relay race: the team runs one part of the track with every right answer
const PT=[[36,166],[158,150],[44,104],[150,74],[66,40]];
const pista=(k,t)=>svg(R(0,0,200,200,18,'#7cc67c',NS+' class="fon"')+P('M36 166C90 186 176 184 162 150C150 122 50 134 42 104C36 78 156 96 152 72C148 46 96 52 66 40','none','stroke="#fff" stroke-width="34"')+P('M36 166C90 186 176 184 162 150C150 122 50 134 42 104C36 78 156 96 152 72C148 46 96 52 66 40','none','stroke="#d9603a" stroke-width="26"')+una1('trophy',10,4,52)+PT.slice(1,4).map(([x,y],i)=>C(x,y,9,i+1<=k?'#ffd23f':'#fff','stroke-width="3"')).join('')+`<g class="corre">${g200(PT[Math.min(k,4)][0]-24,PT[Math.min(k,4)][1]-34,56,vagon(TEAM[t].c))}</g>`,'pic');
// a balloon that carries a word
const DR=['#e4573d','#2f86c9','#2f9f6a','#8f5bd0','#e08a1f','#d64c86'];
const globo=(w,i)=>svg(P('M100 206Q88 222 104 234T98 262','none','stroke-width="4"')+P('M100 6C158 6 190 46 190 96C190 150 142 186 112 196L120 210H80L88 196C58 186 10 150 10 96C10 46 42 6 100 6Z',DR[i%6])+P('M36 78Q42 44 70 30','none','stroke="#fff" stroke-width="9" opacity=".75"')+C(100,100,62,'#fff8e6',NS)+pon(w,58,58,84),'pic','0 0 200 266');

// ---------- sea animals ----------
// "it hasn't got...": the part with a red cross
const sinP=p=>svg(R(0,0,200,200,18,'#e8ecf1',NS)+`<g opacity=".6">${pon(p,20,20,160)}</g>`+P('M34 34L166 166M166 34L34 166','none','stroke="#fff" stroke-width="26"')+P('M34 34L166 166M166 34L34 166','none','stroke="#c0341f" stroke-width="15"'),'pic');
const vf=s=>svg(s?C(100,100,84,'#1f8a4c',NS)+P('M58 102L90 134L146 70','none','stroke="#fff" stroke-width="22"'):C(100,100,84,'#c0341f',NS)+P('M66 66L134 134M134 66L66 134','none','stroke="#fff" stroke-width="22"'),'pic');
// the animal in the dark: only its shape
const negra=w=>svg(R(0,0,200,200,18,'#8fd6ee',NS)+`<g style="filter:brightness(0) opacity(.85)">${pon(w,16,16,168)}</g>`,'pic');
const burbuja=w=>svg(C(100,100,96,'#dff6ff','stroke="#fff" stroke-width="6"')+pon(w,46,46,108)+P('M28 78Q38 44 68 30','none','stroke="#fff" stroke-width="10"')+C(152,150,8,'#fff',NS),'pic');
const flota=w=>svg(pon(w,20,14,160)+P('M4 176Q28 164 52 176T100 176T148 176T196 176','none','stroke="#fff" stroke-width="8" opacity=".85"'),'pic');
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
const st5='stroke-width="5"';
// the rubbish monster
const LM={head:[238,66],back:[104,84],body:[142,160]};
const monstruo=(h,extra='')=>`<svg class="esc3" viewBox="0 0 320 240" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${DEF}${una1('can',84,186,44,52)}${una1('can',170,186,44,52)}${P('M46 156Q44 92 112 90Q160 90 186 96L190 44Q192 24 214 24H270Q294 26 294 48V100Q292 122 268 122H240Q250 206 152 208Q48 208 46 156Z','url(#m-bolsa)',st5)}${P('M214 24Q222 4 240 10Q260 2 268 24','#ffd34d',st5)}<g transform="translate(226 138) rotate(-28)">${una1('plastic bottle',0,-18,40,72)}</g>${h.map(([p,l])=>pieza(p,LM[l][0],LM[l][1],l==='head'?1.05:1.3)).join('')}${extra}</g></svg>`;
// the part is going to its place: an arrow shows it
const falta=(p,l)=>{const [x,y]=LM[l],s=l==='body'?-1:1;return monstruo([[p,l]],P(`M${x} ${y-62}V${y-46}`,'none','stroke="#fff" stroke-width="16"')).replace('class="esc3"','class="esc3 pic"').replace('viewBox="0 0 320 240"','viewBox="0 -44 320 284"').replace('</g></svg>',P(`M${x} -36V${y-44}M${x-13} ${y-58}L${x} ${y-42}L${x+13} ${y-58}`,'none','stroke="#fff" stroke-width="17"')+P(`M${x} -36V${y-44}M${x-13} ${y-58}L${x} ${y-42}L${x+13} ${y-58}`,'none','stroke="#e2304a" stroke-width="9"')+'</g></svg>')};

// ---------- both topics together ----------
// the card of a team: its activity and its sea animal
const equipoC=(a,w)=>svg(R(0,0,300,200,18,'#fff3dc',NS+' class="fon"')+R(6,6,288,188,16,'none','stroke="#e0457b" stroke-width="5" stroke-dasharray="4 14"')+una1('friends',14,40,90,120)+[[a,110],[w,202]].map(([k,x])=>R(x,52,86,96,14,FON[k],'stroke-width="4"')+pon(k,x+6,58,74,84)).join(''),'pic','0 0 300 200');
// a ticket with a message: only words, to read them
const billete=L=>svg(P('M8 10H292V74Q270 78 270 100T292 126V190H8V126Q30 122 30 100T8 74Z','#fffaf0','stroke-width="5"')+P('M46 14V186','none','stroke="#e0457b" stroke-width="4" stroke-dasharray="4 12"')+L.map((t,i)=>TX(160,200/(L.length+1)*(i+1)+9,t.replace(/'/g,'’'),Math.min(27,390/Math.max(...L.map(x=>x.length))))).join(''),'pic','0 0 300 200');
// the lucky wheel: six pictures; it turns until the arrow shows one of them
const RUE=['#e0457b','#3f8fe0','#2f9f6a','#ff9d2e','#8f5bd0','#e8562a'];
const ruleta=(L,g=0)=>`<svg class="pic rul" viewBox="0 0 400 420" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${P('M150 410L200 220L250 410Z','#6b2f7a')}<g class="gira" style="transform:rotate(${g}deg)">${C(200,210,190,'#ffd23f')}${L.map((k,i)=>{const a=i*Math.PI/3-Math.PI/2,p=q=>`${(200+172*Math.cos(q)).toFixed(1)} ${(210+172*Math.sin(q)).toFixed(1)}`,x=200+112*Math.cos(a),y=210+112*Math.sin(a);return P(`M200 210L${p(a-Math.PI/6)}A172 172 0 0 1 ${p(a+Math.PI/6)}Z`,RUE[i],'stroke="#fff"')+`<g transform="rotate(${i*60} ${x.toFixed(1)} ${y.toFixed(1)})">${C(x.toFixed(1),y.toFixed(1),48,'#fffaf0',NS)}${pon(k,x-34,y-34,68)}</g>`}).join('')}${Array.from({length:12},(_,i)=>C((200+181*Math.cos(i*Math.PI/6+.26)).toFixed(1),(210+181*Math.sin(i*Math.PI/6+.26)).toFixed(1),6,'#fff',NS)).join('')}${C(200,210,24,'#fffaf0')}${star(200,212,14)}</g>${P('M176 4H224L200 52Z','#c0341f','stroke="#fff"')}</g></svg>`;

// ---------- teams: a roller coaster car of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const nino=(x,y,p,f)=>P(`M${x-17} ${y+34}L${x-30} ${y-22}M${x+17} ${y+34}L${x+30} ${y-22}`,'none','stroke-width="17"')+P(`M${x-17} ${y+34}L${x-30} ${y-22}M${x+17} ${y+34}L${x+30} ${y-22}`,'none',`stroke="${f}" stroke-width="8"`)+C(x,y,19,f,'stroke-width="5"')+P(`M${x-19} ${y-3}Q${x-18} ${y-23} ${x} ${y-22}T${x+19} ${y-3}Q${x} ${y-14} ${x-19} ${y-3}Z`,p,'stroke-width="4"')+P(`M${x-7} ${y+6}Q${x} ${y+14} ${x+8} ${y+6}`,'none','stroke-width="4"')+C(x-6,y,2.4,INK,NS)+C(x+7,y,2.4,INK,NS);
const vagon=c=>nino(62,66,'#5a3420','#f6cfae')+nino(120,66,'#f0b93a','#c98a5e')+C(44,166,15,'#3b3558')+C(146,166,15,'#3b3558')+P('M10 84Q18 98 34 98H138Q150 98 158 106L186 134Q194 156 170 158H34Q12 156 10 130Z',c)+P('M158 112L180 135','none','stroke="#fff" stroke-width="7"')+star(88,129,22,c==='#ffc81f'?INK:'#fff',NS);
const ficha=(t,cl='vag')=>svg(vagon(TEAM[t].c),cl,'0 26 200 158');
const flor2=(cl='pic')=>svg(R(0,0,200,200,18,'#c2255c',NS)+star(100,106,70,'#ffd23f'),cl);
// the boats of the last ride, one for each team
const barca=(c,x,y,k,i)=>`<g transform="translate(${x} ${y}) scale(${k})"><g class="boga" style="animation-delay:${-i*.4}s">${P('M0 6V-96','none','stroke-width="8"')}${P('M4 -96L64 -74L4 -52Z',c)}${star(24,-73,10,c==='#ffc81f'?INK:'#fff',NS)}${P('M-112 0H112Q92 52 60 54H-60Q-92 52 -112 0Z',c)}${P('M-100 16H100','none','stroke="#fff" stroke-width="7"')}${P('M-38 6L-84 66M38 6L84 66','none','stroke-width="14"')}${P('M-38 6L-84 66M38 6L84 66','none','stroke="#e9b46a" stroke-width="7"')}</g></g>`;
const rio=L=>{const N=L.length,k=N<2?1.2:N<3?.94:.74,P4=[[[240,170]],[[130,130],[340,210]],[[112,104],[362,150],[180,232]],[[112,96],[352,120],[140,220],[376,236]]][N-1];return svg(`<defs><linearGradient id="agr" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5fc4e8"/><stop offset="1" stop-color="#1c5fa8"/></linearGradient></defs>`+R(4,4,472,292,32,'url(#agr)','stroke="#fff" stroke-width="6"')+[60,120,180,240].map((y,i)=>P(`M${24+i*18} ${y}q22 -12 44 0t44 0M${270+i*22} ${y+22}q22 -12 44 0t44 0`,'none','stroke="#e4f8ff" stroke-width="5" opacity=".7"')).join('')+L.map((t,i)=>barca(TEAM[t].c,P4[i][0],P4[i][1],k,i)).join(''),'gran','0 0 480 300')};
