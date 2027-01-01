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


// ---------- words ----------
const HEX={red:'#e03a3a',blue:'#3e86de',green:'#46b25c',yellow:'#ffd032',pink:'#fa8cb8',purple:'#965cce'},SUA={red:'#ffd9d4',blue:'#d5e6ff',green:'#d6f3dc',yellow:'#fff2bd',pink:'#ffe0ec',purple:'#e9dcfa'},COLS=Object.keys(HEX);
const FON={catch:'#e6f4c4',climb:'#ffe3c4',dance:'#ffd6e4',draw:'#fff0b0','ride a bike':'#d3f0ff',sing:'#e5dbff',swim:'#c9ecf7',throw:'#d5f3dd',clap:'#ffe0b8',listen:'#d9e6ff',smile:'#fff0a8',watch:'#d2f3ea',
 apples:'#e6f4c4',carrots:'#d3f0ff',cheese:'#e5dbff',crisps:'#d5f3dd',milk:'#ffe3c4',oranges:'#d9e6ff',pizza:'#fff0b0',sweets:'#ffd6e4','hide and seek':'#d5f3dd','musical chairs':'#ffe0b8',statues:'#e5dbff',tag:'#d3f0ff',
 birthday:'#fff0b0',cake:'#d3f0ff',candles:'#e5dbff',card:'#d5f3dd','party hat':'#ffe3c4',present:'#ffd6e4'};
const IMG={'ride a bike':'bike','hide and seek':'hideseek','musical chairs':'chairs','the piñata':'pinata','Count to ten!':'count','Find your friends!':'look','Dance!':'dance','Sit down!':'sit',"Don't move!":'still','Run!':'run','Touch a friend!':'touch',"Now it's your turn!":'turn','Close your eyes!':'eyes',
 'party hat':'hat7',present:'gift_green','Sing Happy Birthday!':'singhb','Make a wish!':'wish','Blow out the candles!':'blow','We blow out the candles.':'blow2',star:'star_yellow'},im=k=>IMG[k]||k;
const PLU={apples:'apple',carrots:'carrot',oranges:'orange'};
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x.toFixed(1),q.y.toFixed(1),q.w.toFixed(1),q.h.toFixed(1))};
const g200=(x,y,w,s)=>`<g transform="translate(${x} ${y}) scale(${w/200})">${s}</g>`;
const TX=(t,x,y,z,f=INK,e='')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" stroke="none" font-family="Andika,sans-serif" ${e}>${t}</text>`;
// a cake with n candles, "off" of them without fire, in a box of 200 x 200
const vela=(i,off,x,y,h)=>{const k=(off?'off_':'candle_')+COLS[i%6],[a,b]=TAM[k],H=off?h*.61:h,w=H*a/b;return AR(k,(x-w/2).toFixed(1),(y-H).toFixed(1),w.toFixed(1),H.toFixed(1))};
const velas=(n,off,cx,y,W,h)=>{const p=Math.min(W/Math.max(n,1),h*.34);return Array.from({length:n},(_,i)=>vela(i,i>=n-off,cx+(i-(n-1)/2)*p,y,h)).join('')};
const past=(n,off=0)=>velas(n,off,100,112,144,n>7?74:84)+una1('body',14,106,172,90);
const pastel=(n,off=0,f='#d3f0ff')=>svg(R(0,0,200,200,18,f,NS+' class="fon"')+past(n,off),'pic');
const lin=n=>['Happy','Birthday,',n+'!'];
const tarj=(c,e)=>R(26,6,148,188,12,HEX[c],'stroke-width="5"')+R(40,20,120,160,8,'#fffdf6',NS)+una1('cake',52,62,96,88)+(e?una1('star_'+e,124,2,62):'')+TX('Happy',86,50,21)+TX('Birthday!',100,172,22);
const tarjeta=(c,e)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+tarj(c,e),'pic');
const dentro=(L,c='pink')=>svg(R(6,10,288,180,12,HEX[c],'stroke-width="5"')+R(22,26,256,148,8,'#fffdf6',NS)+L.map((t,i)=>TX(t,150,72+i*46,40)).join(''),'pic','0 0 300 200');
const REG=(c,x,y,w)=>una1('gift_'+c,x,y,w);
const regalo=(c,g)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+P('M12 186H188','none','stroke-width="4" stroke="#0003"')+(g?REG(c,14,8,172):REG(c,66,114,68)),'pic');
// pictures made with more than one pictogram, in a box of 200 x 200
const JUNTA={statues:()=>P('M96 164H188V192H96ZM108 148H176V164H108Z','#c9c3d8')+una1('still',92,2,96,148)+una1('statue',4,18,84,176),
 'pin the tail on the donkey':()=>una1('donkey',30,34,166,160)+C(46,112,24,'none','stroke="#c0341f" stroke-width="7" stroke-dasharray="10 12"')+una1('eyes',4,0,70),
 'pass the parcel':()=>una1('circle',0,40,200,156)+una1('parcel',66,0,66),'We play pass the parcel.':()=>una1('circle',0,40,200,156)+una1('parcel',66,0,66),
 'Stop the music!':()=>una1('music',4,30,192,140)+una1('no',40,40,120),
 birthday:()=>una1('birthday',0,4,200,192),cake:()=>una1('cake',14,14,172),candles:()=>[['red',46],['yellow',100],['blue',154]].map(([c,x])=>una1('candle_'+c,x-30,6+(c==='yellow'?0:14),60,172)).join(''),
 card:()=>tarj('pink','yellow'),'We give cards.':()=>una1('thanksf',-6,30,130,166)+g200(98,30,104,tarj('blue','yellow')),
 'We wear party hats.':()=>una1('boy',0,84,98,112)+una1('girl2',102,84,98,112)+una1('hat7',18,30,62,84)+una1('hat7',120,30,62,84),
 'We sing Happy Birthday.':()=>una1('singhb',44,0,112)+una1('cake',50,106,100,92),
 'Eat the cake!':()=>una1('eatf',0,16,132,168)+una1('slice',104,96,96)};
const pon=(k,x,y,w,h=w)=>{const m=Math.min(w,h),X=x+(w-m)/2,Y=y+(h-m)/2;if(JUNTA[k])return g200(X,Y,m,JUNTA[k]());
 if(PLU[k])return una1(PLU[k],X+m*.23,Y,m*.54)+una1(PLU[k],X,Y+m*.44,m*.54)+una1(PLU[k],X+m*.46,Y+m*.44,m*.54);return una1(im(k),x,y,w,h)};
const fondo=k=>R(0,0,200,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>k==='card'?tarjeta('pink','yellow'):svg(fondo(k)+pon(k,16,16,168),'pic');
const dib=k=>k==='pastel'?pastel(6):foto(k);
const vacio=()=>svg(R(0,0,200,200,18,'#1b2160',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;
const NI={f:'girl',m:'boy'};
// two actions together
const dos=(a,b)=>svg(R(0,0,280,200,18,'#fff',NS+' class="fon"')+R(8,30,126,140,16,FON[a],'stroke-width="4"')+R(146,30,126,140,16,FON[b],'stroke-width="4"')+pon(a,16,42,110,116)+pon(b,154,42,110,116)+C(140,100,18,'#ffd23f','stroke-width="4"')+P('M131 100H149M140 91V109','none','stroke-width="5"'),'pic','0 0 280 200');
// yes and no: what a friend can do
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);
const conx=(p,si,x,y,w)=>R(x,y,w,w,14,si?'#fff':'#e4e7ea','stroke-width="4"')+`<g ${si?'':'opacity=".6"'}>${pon(p,x+w*.08,y+w*.08,w*.84)}</g>`+(si?OK(x+w-10,y+12,w*.17):C(x+w-10,y+13,w*.2,'#fff','stroke="#c0341f" stroke-width="4"')+AR('no',x+w-10-w*.14,y+13-w*.14,w*.28));
const puede=(f,L)=>svg(R(0,0,280,200,18,'#e4ecff',NS+' class="fon"')+AR(f,0,40,140,160,'xMidYMax meet')+(L.length>1?L.map(([p,s],i)=>conx(p,s,170,8+i*96,88)).join(''):conx(L[0][0],L[0][1],140,34,126)),'pic','0 0 280 200');
// the card of a friend: what they can do, what they like and how old they are
const corazon=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 12C-6 -8 -34 -6 -30 16C-28 32 -8 40 0 52C8 40 28 32 30 16C34 -6 6 -8 0 12Z" fill="#e8354f" stroke="#fff" stroke-width="8"/>`;
const carnet=(v,a,g,k)=>svg(R(0,0,300,200,18,'#e4ecff',NS+' class="fon"')+AR(NI[v],2,50,96,146,'xMidYMax meet')+conx(a,1,102,8,90)+R(102,104,90,90,14,FON[g],'stroke-width="4"')+pon(g,109,111,76)+corazon(186,94,.5)+R(208,8,86,186,14,'#d3f0ff','stroke-width="4"')+g200(210,24,82,past(k))+TX(k,251,172,56),'pic','0 0 300 200');
// two friends: one talks to the other
const amigos=(a,b,x)=>svg(R(0,0,280,200,18,'#e4ecff',NS)+AR(a,0,70,110,130,'xMidYMax meet')+AR(b,172,70,110,130,'xMidYMax meet')+R(92,8,96,96,16,'#fff','stroke-width="4"')+pon(x,100,16,80),'pic','0 0 280 200');
// a friend likes it or doesn't like it
const gusta=(v,k,s)=>svg(R(0,0,200,200,18,s?'#dff3c4':'#ffdcd6',NS+' class="fon"')+AR((s?'like':'dislike')+v,14,2,186,196)+C(86,148,50,'#fff','stroke-width="5"')+pon(k,53,115,66),'pic');
// the shopping list and the message: only words, to read them
const papel=L=>svg(R(24,6,232,188,10,'#fffdf4','stroke-width="4"')+[0,1,2].map(i=>P(`M40 ${88+i*42}H240`,'none','stroke="#9cc7e6" stroke-width="3"')).join('')+`<text x="140" y="36" font-size="24" font-weight="800" text-anchor="middle" fill="#a3265f" stroke="none" font-family="'Baloo 2',Andika,sans-serif">Our list</text>`+L.map((w,i)=>`<text x="56" y="${81+i*42}" font-size="30" font-weight="700" fill="${INK}" stroke="none" font-family="Andika,sans-serif">${w}</text>`).join(''),'pic','0 0 280 200');
const mensaje=L=>svg(R(4,8,292,184,20,'#27306f','stroke="#8fd8ff" stroke-width="5"')+R(20,24,260,152,10,'#e9fbff',NS)+C(276,16,8,'#ff5a6e',NS)+L.map((t,i)=>TX(t,150,200/(L.length+1)*(i+1)+10,Math.min(34,460/Math.max(...L.map(x=>x.length))))).join(''),'pic','0 0 300 200');
// how many: friends, and plates of food
const reja=(n,f)=>{const c=n<5?n<3?n:2:n<10?3:4,w=184/c,h=Math.ceil(n/c);return Array.from({length:n},(_,i)=>f(8+(i%c)*w,8+(184-h*w)/2+Math.floor(i/c)*w,w)).join('')};
const caras=n=>svg(R(0,0,200,200,18,'#dff3c4',NS)+reja(n,(x,y,w)=>AR('smile',x+2,y+2,w-4)),'pic');
const platos=(n,k)=>{const c=n<3?1:n<9?2:3,f=Math.ceil(n/c),w=Math.min(152/c,232/f),x0=(160-c*w)/2,y0=(240-f*w)/2;return svg(R(0,0,160,240,18,FON[k],NS)+Array.from({length:n},(_,i)=>{const x=x0+(i%c)*w,y=y0+Math.floor(i/c)*w;return AR('plate',x,y,w)+una1(PLU[k]||im(k),x+w*.2,y+w*.16,w*.6)}).join(''),'pic','0 0 160 240')};
// countries, and street artists in London
const PAIS={Mexico:'mexico','the United Kingdom':'uk','the United States':'usa'};
const mundo=c=>svg(R(0,0,200,200,18,'#bfe3f5',NS)+una1('world',50,84,100,112)+una1(PAIS[c],30,6,140,92),'pic');
const GENTE={sing:['sing','sing2'],dance:['dance'],draw:['draw','draw2'],'throw and catch':['juggler','juggler2']};
const calle=k=>{const G=GENTE[k];return svg(R(0,0,280,200,18,'#bfe3f5',NS)+`<g opacity=".75">${pon('bigben',176,2,100,140)}</g>`+R(0,150,280,50,0,'#b9b3c8',NS)+(k==='sing'?AR(G[0],30,44,112,112)+AR(G[1],140,44,112,112)+R(20,146,240,48,8,'#cf2f45')+[50,110,170,230].map(x=>star(x,170,13)).join(''):G.length>1?AR(G[0],14,40,124,150,'xMidYMax meet')+AR(G[1],142,40,124,150,'xMidYMax meet'):AR(G[0],60,24,160,166,'xMidYMax meet')),'pic','0 0 280 200')};
// the parcel with layers of paper
const CAPA=['#d64c86','#2f86c9','#2f9f6a'];
const paquete=q=>q>2?svg(una1('teddy',10,10,180),'pic'):svg(g200(q*16,q*20,200-q*32,R(16,56,168,128,10,CAPA[q])+[0,1,2,3].map(i=>C(44+i*38,90+(i%2)*56,9,'#ffffff88',NS)).join('')+R(86,56,28,128,0,'#ffd23f')+P('M100 54Q50 -4 44 34Q42 56 100 54Q158 56 156 34Q150 -4 100 54Z','#ffd23f')),'pic');
// the big cake of the class: one layer for each team
const granpastel=(L,n=0,off=0)=>{const T=Math.max(L.length,1),W=i=>300+i*36,alto=92,y0=96,H=y0+T*alto+38;let s='';L.forEach((c,i)=>{const w=W(i),k='layer_'+c,h=w*TAM[k][1]/TAM[k][0],y=y0+i*alto,v=Math.min(h,i===L.length-1?alto+30:alto+8);s+=`<svg x="${240-w/2}" y="${y}" width="${w}" height="${v}" viewBox="0 0 ${w} ${v}">${AR(k,0,0,w,h,'none')}</svg>`});
 return svg(velas(n,off,240,y0+6,272,88)+s+`<ellipse cx="240" cy="${H-12}" rx="222" ry="11" fill="#fff" stroke-width="5"/>`,'gran',`0 0 480 ${H}`)};

// ---------- teams: a rocket of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const nave=(c,f=1)=>(f?P('M78 154Q70 178 100 200Q130 178 122 154Z','#ff9d2e',NS+' class="fuego"')+P('M88 154Q84 170 100 186Q116 170 112 154Z','#ffe27a',NS):'')+P('M62 104L30 142V168L66 148ZM138 104L170 142V168L134 148Z',c)+P('M100 4C136 32 146 72 140 112L130 154H70L60 112C54 72 64 32 100 4Z','#fffdf6')+P('M100 4C118 18 130 36 136 56H64C70 36 82 18 100 4Z',c)+C(100,90,22,'#8fd8ff')+P('M88 84Q92 76 102 76','none','stroke="#fff" stroke-width="6"')+R(70,138,60,16,4,c);
const ficha=(t,cl='vag')=>svg(nave(TEAM[t].c),cl);
const flor2=(cl='pic')=>svg(R(0,0,200,200,18,'#3b3fa8',NS)+star(100,106,70,'#ffd23f'),cl);
