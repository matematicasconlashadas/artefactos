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

// ---------- activities, people, ideas for everybody, South Africa ----------
const IMG={'build models':'build','dress up':'dressup','play football':'football','play games':'games','read stories':'stories','Play with a friend!':'both','Use pictures!':'usepic','Go slowly!':'slow','You can sit down!':'seat','Take a break!':'rest','Help your friends!':'helpf','Take turns!':'turns','Share!':'share','Push!':'push','Shout!':'shoutf','Go away!':'apart','The teacher helps the children.':'teacher','Friends play football.':'football',everybody:'race'},im=k=>IMG[k]||k;
const FON={'build models':'#ffe9c9','dress up':'#ffd9e6',jump:'#d3f0ff','play football':'#dff3c4','play games':'#e5dbff','read stories':'#fff0b0',run:'#ffe0cc',skip:'#d2f3ea',friends:'#d5f3dd',grandparents:'#e5dbff',parents:'#ffe9c9',teacher:'#d3f0ff',juice:'#ffe3c4',jacket:'#e4ecff',jelly:'#ffe0e6'};
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x,q.y,q.w,q.h)};
const g200=(x,y,w,s)=>`<g transform="translate(${x} ${y}) scale(${w/200})">${s}</g>`;
// pictures made with more than one pictogram, in a box of 200 x 200
const JUNTA={'Grandma tells stories.':()=>una1('grandma',0,10,124,150)+una1('book',96,84,104),'Parents cook for the family.':()=>una1('parents',0,0,200,112)+una1('cook',46,104,108,96)};
const pon=(k,x,y,w,h=w)=>{const m=Math.min(w,h);return JUNTA[k]?g200(x+(w-m)/2,y+(h-m)/2,m,JUNTA[k]()):una1(im(k),x,y,w,h)};
const fondo=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>svg(fondo(k)+pon(k,16,16,168),'pic');
const dib=foto;
const vacio=()=>svg(R(0,0,200,200,18,'#0d4b45',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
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
const pista=(k,t)=>svg(R(0,0,200,200,18,'#7cc67c',NS+' class="fon"')+P('M36 166C90 186 176 184 162 150C150 122 50 134 42 104C36 78 156 96 152 72C148 46 96 52 66 40','none','stroke="#fff" stroke-width="34"')+P('M36 166C90 186 176 184 162 150C150 122 50 134 42 104C36 78 156 96 152 72C148 46 96 52 66 40','none','stroke="#d9603a" stroke-width="26"')+una1('trophy',10,4,52)+PT.slice(1,4).map(([x,y],i)=>C(x,y,9,i+1<=k?'#ffd23f':'#fff','stroke-width="3"')).join('')+`<g class="corre">${g200(PT[Math.min(k,4)][0]-24,PT[Math.min(k,4)][1]-34,56,camiseta(t))}</g>`,'pic');
// a balloon that carries a word
const DR=['#e4573d','#2f86c9','#2f9f6a','#8f5bd0','#e08a1f','#d64c86'];
const globo=(w,i)=>svg(P('M100 206Q88 222 104 234T98 262','none','stroke-width="4"')+P('M100 6C158 6 190 46 190 96C190 150 142 186 112 196L120 210H80L88 196C58 186 10 150 10 96C10 46 42 6 100 6Z',DR[i%6])+P('M36 78Q42 44 70 30','none','stroke="#fff" stroke-width="9" opacity=".75"')+C(100,100,62,'#fff8e6',NS)+pon(w,58,58,84),'pic','0 0 200 266');

// ---------- teams: a sports shirt of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const camiseta=t=>P('M66 22L16 50L34 92L52 84V182H148V84L166 92L184 50L134 22Q100 54 66 22Z',TEAM[t].c,'stroke="#fff" stroke-width="10"')+star(100,116,38,t==='yellow'?INK:'#fff',NS);
const ficha=(t,cl='vag')=>svg(camiseta(t),cl);
const flor2=(cl='pic')=>svg(R(0,0,200,200,18,'#e8562a',NS)+star(100,106,70,'#ffd23f'),cl);
