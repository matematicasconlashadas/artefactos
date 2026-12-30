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

// ---------- actions and audience ----------
const IMG={'ride a bike':'bike'},im=k=>IMG[k]||k;
const FON={catch:'#e6f4c4',climb:'#ffe3c4',dance:'#ffd6e4',draw:'#fff0b0','ride a bike':'#d3f0ff',sing:'#e5dbff',swim:'#c9ecf7',throw:'#d5f3dd',clap:'#ffe0b8',listen:'#d9e6ff',smile:'#fff0a8',watch:'#d2f3ea'};
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const pon=(k,x,y,w,h=w)=>{const q=cabe(im(k),x,y,w,h);return AR(im(k),q.x,q.y,q.w,q.h)};
const fondo=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>svg(fondo(k)+pon(k,16,16,168),'pic');
const dib=w=>FON[w]?foto(w):svg(fondo('')+pon(w,16,16,168),'pic');
const vacio=()=>svg(R(0,0,200,200,18,'#4a1f5c',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`;
// two actions together
const dos=(a,b)=>svg(R(0,0,280,200,18,'#fff',NS+' class="fon"')+R(8,30,126,140,16,FON[a],'stroke-width="4"')+R(146,30,126,140,16,FON[b],'stroke-width="4"')+pon(a,16,42,110,116)+pon(b,154,42,110,116)+C(140,100,18,'#ffd23f','stroke-width="4"')+P('M131 100H149M140 91V109','none','stroke-width="5"'),'pic','0 0 280 200');
// a team on the stage (left) and the audience (right)
const talento=(a,b)=>svg(R(0,0,280,200,18,'#3a1c58',NS)+P('M60 0L20 150H132L96 0Z','#ffe9a0','stroke="none" opacity=".55"')+R(4,152,146,44,8,'#c98f58','stroke-width="4"')+pon(a,24,40,108,112)+P('M0 0H34Q34 90 0 150ZM156 0H124Q124 90 156 150Z','#cf2f45','stroke-width="4"')+R(166,30,108,124,16,'#fff','stroke-width="4"')+pon(b,176,42,88,100)+[182,220,258].map((x,i)=>C(x,182,15,['#ff8f3f','#3fc48a','#4aa8ff'][i],'stroke-width="4"')).join(''),'pic','0 0 280 200');
// friends say what they can do: [action, yes or no]
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);
const conx=(p,si,x,y,w)=>R(x,y,w,w,14,si?'#fff':'#e4e7ea','stroke-width="4"')+`<g ${si?'':'opacity=".6"'}>${pon(p,x+w*.08,y+w*.08,w*.84)}</g>`+(si?OK(x+w-10,y+12,w*.17):C(x+w-10,y+13,w*.2,'#fff','stroke="#c0341f" stroke-width="4"')+AR('no',x+w-10-w*.14,y+13-w*.14,w*.28));
const puede=(f,L)=>svg(R(0,0,280,200,18,'#e4ecff',NS+' class="fon"')+(f?AR(f,0,40,140,160,'xMidYMax meet'):'')+(L.length>1?L.map(([p,s],i)=>conx(p,s,170,8+i*96,88)).join(''):conx(L[0][0],L[0][1],140,34,126)),'pic','0 0 280 200');
// two friends: one talks to the other
const amigos=(a,b,x)=>svg(R(0,0,280,200,18,'#e4ecff',NS)+AR(a,0,70,110,130,'xMidYMax meet')+AR(b,172,70,110,130,'xMidYMax meet')+(x?R(92,8,96,96,16,'#fff','stroke-width="4"')+pon(x,100,16,80):P('M96 16H184Q196 16 196 28V68Q196 80 184 80H120L96 100L100 80H96Q84 80 84 68V28Q84 16 96 16Z','#fff','stroke-width="4"')+C(116,48,6,INK,NS)+C(140,48,6,INK,NS)+C(164,48,6,INK,NS)),'pic','0 0 280 200');
// behind the curtain: it opens a little more with every mistake
const telon=(k,m)=>{const g=[46,84,130][Math.min(m,2)]/2,t=(d)=>[0,1,2].map(i=>P(d>0?`M${100+g+8+i*((92-g)/3)} 22V190`:`M${100-g-8-i*((92-g)/3)} 22V190`,'none','stroke="#8f1c34" stroke-width="5"')).join('');return svg(R(0,0,200,200,18,FON[k],NS)+pon(k,20,30,160,156)+P(`M4 14H${100-g}Q${92-g} 110 ${100-g} 196H4Z`,'#d8334f')+P(`M196 14H${100+g}Q${108+g} 110 ${100+g} 196H196Z`,'#d8334f')+t(1)+t(-1)+P('M0 6H200V26Q175 46 150 26Q125 46 100 26Q75 46 50 26Q25 46 0 26Z','#ffc72b'),'pic')};
// a drum that carries a word
const DR=['#e4573d','#2f86c9','#2f9f6a','#8f5bd0','#e08a1f','#d64c86'];
const tambor=(w,i)=>svg(P('M14 74V150Q14 196 116 196T218 150V74Z',DR[i%6])+[0,1,2,3,4].map(j=>P(`M${24+j*42} ${128+[0,18,24,18,0][j]}l18 32l18 -32`,'none','stroke="#ffe9a0" stroke-width="5"')).join('')+`<ellipse cx="116" cy="76" rx="104" ry="72" fill="#fff8e6"/>`+pon(w,62,20,108,112),'pic','0 -6 232 210');
// street artists in London
const GENTE={sing:['sing','sing2'],dance:['dance'],draw:['draw','draw2'],'throw and catch':['juggler','juggler2']};
const calle=k=>{const G=GENTE[k];return svg(R(0,0,280,200,18,'#bfe3f5',NS)+`<g opacity=".75">${pon('bigben',176,2,100,140)}</g>`+R(0,96,70,70,0,'#d99a7a',NS)+R(10,106,18,22,3,'#fff3c4',NS)+R(42,106,18,22,3,'#fff3c4',NS)+R(0,150,280,50,0,'#b9b3c8',NS)+(k==='sing'?AR(G[0],30,44,112,112)+AR(G[1],140,44,112,112)+R(20,146,240,48,8,'#cf2f45')+[50,110,170,230].map(x=>star(x,170,13)).join(''):G.length>1?AR(G[0],14,40,124,150,'xMidYMax meet')+AR(G[1],142,40,124,150,'xMidYMax meet'):AR(G[0],60,24,160,166,'xMidYMax meet')),'pic','0 0 280 200')};
const londres=()=>svg(R(0,0,200,200,18,'#bfe3f5',NS)+pon('bigben',8,8,184,184),'pic');

// ---------- teams: a music note of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const corchea=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${f}" stroke="none"><ellipse cx="-26" cy="34" rx="19" ry="14" transform="rotate(-18 -26 34)"/><ellipse cx="32" cy="24" rx="19" ry="14" transform="rotate(-18 32 24)"/><path d="M-17 -36L50 -48V24H40V-24L-7 -15V34H-17Z"/></g>`;
const ficha=(t,cl='vag')=>svg(C(100,104,88,'#0003',NS)+C(100,96,88,TEAM[t].c,'stroke="#fff" stroke-width="12"')+corchea(94,100,1.2,t==='yellow'?INK:'#fff'),cl);
