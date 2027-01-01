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

// ---------- birthdays ----------
const HEX={red:'#e03a3a',blue:'#3e86de',green:'#46b25c',yellow:'#ffd032',pink:'#fa8cb8',purple:'#965cce'},SUA={red:'#ffd9d4',blue:'#d5e6ff',green:'#d6f3dc',yellow:'#fff2bd',pink:'#ffe0ec',purple:'#e9dcfa'},COLS=Object.keys(HEX);
const FON={birthday:'#fff0b0',cake:'#d3f0ff',candles:'#e5dbff',card:'#d5f3dd','party hat':'#ffe3c4',present:'#ffd6e4',ball:'#d3f0ff',car:'#fff0b0',doll:'#d5f3dd',drum:'#e5dbff',puzzle:'#ffe3c4',scooter:'#ffd6e4',teddy:'#d6f3dc',train:'#fff0b0',balloon:'#ffe3c4'};
const IMG={'party hat':'hat7',present:'gift_green','Sing Happy Birthday!':'sing','Make a wish!':'wish','Blow out the candles!':'blow','We blow out the candles.':'blow2','Cut the card.':'scissors','Colour the cake.':'colour','Stick a star.':'stick','Write Happy Birthday.':'write',star:'star_yellow'},im=k=>IMG[k]||k;
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x.toFixed(1),q.y.toFixed(1),q.w.toFixed(1),q.h.toFixed(1))};
const g200=(x,y,w,s)=>`<g transform="translate(${x} ${y}) scale(${w/200})">${s}</g>`;
const TX=(t,x,y,z,f=INK,e='')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" stroke="none" font-family="Andika,sans-serif" ${e}>${t}</text>`;
// a cake with n candles, "off" of them without fire, in a box of 200 x 200
const vela=(i,off,x,y,h)=>{const k=(off?'off_':'candle_')+COLS[i%6],[a,b]=TAM[k],H=off?h*.61:h,w=H*a/b;return AR(k,(x-w/2).toFixed(1),(y-H).toFixed(1),w.toFixed(1),H.toFixed(1))};
const velas=(n,off,cx,y,W,h)=>{const p=Math.min(W/Math.max(n,1),h*.34);return Array.from({length:n},(_,i)=>vela(i,i>=n-off,cx+(i-(n-1)/2)*p,y,h)).join('')};
const past=(n,off=0)=>velas(n,off,100,112,144,n>7?74:84)+una1('body',14,106,172,90);
const pastel=(n,off=0,f='#d3f0ff')=>svg(R(0,0,200,200,18,f,NS+' class="fon"')+past(n,off),'pic');
// the front of a birthday card
const lin=n=>['Happy','Birthday,',n+'!'];
const tarj=(c,e,p='cake')=>R(26,6,148,188,12,HEX[c],'stroke-width="5"')+R(40,20,120,160,8,'#fffdf6',NS)+(p==='cake'?past1(52,62,96):una1(im(p),58,62,84))+(e?una1('star_'+e,124,2,62):'')+TX('Happy',86,50,21)+TX('Birthday!',100,172,22);
const past1=(x,y,w)=>una1('cake',x,y,w,w*.92);
const tarjeta=(c,e,p)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+tarj(c,e,p),'pic');
// inside of the card: only words, to read them. A gap can be left
const dentro=(L,c='pink')=>svg(R(6,10,288,180,12,HEX[c],'stroke-width="5"')+R(22,26,256,148,8,'#fffdf6',NS)+L.map((t,i)=>TX(t,150,72+i*46,40)).join(''),'pic','0 0 300 200');
const REG=(c,x,y,w)=>una1('gift_'+c,x,y,w);
const regalo=(c,g)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+P('M12 186H188','none','stroke-width="4" stroke="#0003"')+(g?REG(c,14,8,172):REG(c,66,114,68)),'pic');
const regalos=n=>{const c=n<5?2:n<10?3:4,w=184/c,h=Math.ceil(n/c);return svg(R(0,0,200,200,18,'#fff2bd',NS)+Array.from({length:n},(_,i)=>REG(COLS[i%6],8+(i%c)*w+3,8+(184-h*w)/2+Math.floor(i/c)*w+3,w-6)).join(''),'pic')};
const sombra=k=>svg(`<defs><filter id="neg" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .1  0 0 0 0 .32  0 0 0 1 0"/></filter></defs>`+R(0,0,200,200,18,'#fff2bd',NS)+`<g filter="url(#neg)">${una1(k,22,10,156)}</g>`+REG('pink',136,132,60),'pic');
// pictures made with more than one pictogram, in a box of 200 x 200
const JUNTA={birthday:()=>una1('birthday',0,4,200,192),cake:()=>una1('cake',14,14,172),candles:()=>[['red',46],['yellow',100],['blue',154]].map(([c,x])=>una1('candle_'+c,x-30,6+(c==='yellow'?0:14),60,172)).join(''),
 card:()=>tarj('pink','yellow'),'We give cards.':()=>una1('thanksf',-6,30,130,166)+g200(98,30,104,tarj('blue','yellow')),
 'We wear party hats.':()=>una1('boy',0,84,98,112)+una1('girl2',102,84,98,112)+una1('hat7',18,30,62,84)+una1('hat7',120,30,62,84),
 'We sing Happy Birthday.':()=>una1('sing',44,0,112)+una1('cake',50,106,100,92),
 'We play pass the parcel.':()=>una1('circle',0,40,200,156)+una1('parcel',66,0,66),
 'Eat the cake!':()=>una1('eatf',0,16,132,168)+una1('slice',104,96,96)};
const pon=(k,x,y,w,h=w)=>{const m=Math.min(w,h);return JUNTA[k]?g200(x+(w-m)/2,y+(h-m)/2,m,JUNTA[k]()):una1(im(k),x,y,w,h)};
const fondo=k=>R(0,0,200,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>k==='card'?tarjeta('pink','yellow'):svg(fondo(k)+pon(k,16,16,168),'pic');
const dib=k=>k==='pastel'?pastel(6):foto(k);
const vacio=()=>svg(R(0,0,200,200,18,'#4a1f63',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;
const NI={f:'girl',m:'boy'};
// a friend and the cake with the candles
const amigo=(v,n)=>svg(R(0,0,300,200,18,'#e4ecff',NS+' class="fon"')+AR(NI[v],0,40,130,160,'xMidYMax meet')+(n?g200(112,8,186,past(n)):''),'pic','0 0 300 200');
// the parcel with layers of paper
const CAPA=['#d64c86','#2f86c9','#2f9f6a'];
const paquete=q=>q>2?svg(una1('teddy',10,10,180),'pic'):svg(g200(q*16,q*20,200-q*32,R(16,56,168,128,10,CAPA[q])+[0,1,2,3].map(i=>C(44+i*38,90+(i%2)*56,9,'#ffffff88',NS)).join('')+R(86,56,28,128,0,'#ffd23f')+P('M100 54Q50 -4 44 34Q42 56 100 54Q158 56 156 34Q150 -4 100 54Z','#ffd23f')),'pic');
// the big cake of the class: one layer for each team, and one candle for each friend
const granpastel=(L,n=0,off=0)=>{const T=Math.max(L.length,1),W=i=>300+i*36,alto=92,y0=96,H=y0+T*alto+38;let s='';L.forEach((c,i)=>{const w=W(i),k='layer_'+c,h=w*TAM[k][1]/TAM[k][0],y=y0+i*alto,v=Math.min(h,i===L.length-1?alto+30:alto+8);s+=`<svg x="${240-w/2}" y="${y}" width="${w}" height="${v}" viewBox="0 0 ${w} ${v}">${AR(k,0,0,w,h,'none')}</svg>`});
 return svg((L.length?velas(n,off,240,y0+6,272,88):'')+s+`<ellipse cx="240" cy="${H-12}" rx="222" ry="11" fill="#fff" stroke-width="5"/>`,'gran',`0 0 480 ${H}`)};

// ---------- teams: a balloon of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const ficha=(t,cl='vag')=>svg(P('M100 172Q88 180 102 188T98 200','none','stroke="#fff" stroke-width="5"')+P('M100 6C152 6 180 42 180 86C180 132 140 158 112 164L120 178H80L88 164C60 158 20 132 20 86C20 42 48 6 100 6Z',TEAM[t].c,'stroke="#fff" stroke-width="9"')+P('M46 74Q50 46 76 32','none','stroke="#fff" stroke-width="10" opacity=".8"')+star(104,92,40,t==='yellow'?INK:'#fff',NS),cl);
const flor2=(cl='pic')=>svg(R(0,0,200,200,18,'#7a3fb0',NS)+star(100,106,70,'#ffd23f'),cl);
