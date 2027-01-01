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

// ---------- food, party games and games from other countries ----------
const FON={apples:'#dff3c4',carrots:'#ffe3c4',cheese:'#ffe9f0',crisps:'#d9e6ff',milk:'#d3f0ff',oranges:'#d5f3dd',pizza:'#e5dbff',sweets:'#fff0b0','hide and seek':'#d5f3dd','musical chairs':'#ffd6e4',statues:'#d3f0ff',tag:'#fff0b0','pass the parcel':'#e5dbff','the piñata':'#ffe9c9','pin the tail on the donkey':'#d2f3ea'};
const IMG={'hide and seek':'hideseek','musical chairs':'chairs','pass the parcel':'circle','the piñata':'pinata','Count to ten!':'count','Find your friends!':'look','Dance!':'dance','Sit down!':'sit',"Don't move!":'still','Run!':'run','Touch a friend!':'touch',"Now it's your turn!":'turn','Sit in a circle!':'circle','Pass the parcel!':'pass_','Open the parcel!':'open','Close your eyes!':'eyes','Hit the piñata!':'pinata','Share the sweets!':'sweets'},im=k=>IMG[k]||k;
const PLU={apples:'apple',carrots:'carrot',oranges:'orange'};
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x,q.y,q.w,q.h)};
const g200=(x,y,w,s)=>`<g transform="translate(${x} ${y}) scale(${w/200})">${s}</g>`;
// pictures made with more than one pictogram, in a box of 200 x 200
const JUNTA={statues:()=>P('M96 164H188V192H96ZM108 148H176V164H108Z','#c9c3d8')+una1('still',92,2,96,148)+una1('statue',4,18,84,176),
 'pin the tail on the donkey':()=>una1('donkey',30,34,166,160)+C(46,112,24,'none','stroke="#c0341f" stroke-width="7" stroke-dasharray="10 12"')+una1('eyes',4,0,70,70),
 'pass the parcel':()=>una1('circle',0,40,200,156)+una1('parcel',66,0,66,66),
 'Stop the music!':()=>una1('music',4,30,192,140)+una1('no',40,40,120,120)};
const pon=(k,x,y,w,h=w)=>{const m=Math.min(w,h),X=x+(w-m)/2,Y=y+(h-m)/2;if(JUNTA[k])return g200(X,Y,m,JUNTA[k]());
 if(PLU[k])return una1(PLU[k],X+m*.23,Y,m*.54)+una1(PLU[k],X,Y+m*.44,m*.54)+una1(PLU[k],X+m*.46,Y+m*.44,m*.54);return una1(im(k),x,y,w,h)};
const fondo=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>svg(fondo(k)+pon(k,16,16,168),'pic');
const dib=foto;
const vacio=()=>svg(R(0,0,200,200,18,'#0f4a5c',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`;
// a friend likes it or doesn't like it: the thing goes on the ball of the ARASAAC pictogram
const gusta=(v,k,s)=>svg(R(0,0,200,200,18,s?'#dff3c4':'#ffdcd6',NS+' class="fon"')+AR((s?'like':'dislike')+v,14,2,186,196)+C(86,148,50,'#fff','stroke-width="5"')+pon(k,53,115,66),'pic');
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);
const conx=(p,si,x,y,w)=>R(x,y,w,w,14,si?'#fff':'#e4e7ea','stroke-width="4"')+`<g ${si?'':'opacity=".6"'}>${pon(p,x+w*.08,y+w*.08,w*.84)}</g>`+(si?OK(x+w-10,y+12,w*.17):C(x+w-10,y+13,w*.2,'#fff','stroke="#c0341f" stroke-width="4"')+AR('no',x+w-10-w*.14,y+13-w*.14,w*.28));
const NI={f:'girl',m:'boy'};
const dosGustos=(v,L)=>svg(R(0,0,280,200,18,'#e4ecff',NS+' class="fon"')+AR(NI[v],0,40,140,160,'xMidYMax meet')+L.map(([p,s],i)=>conx(p,s,170,8+i*96,88)).join(''),'pic','0 0 280 200');
// a friend asks about something
const pide=(v,k)=>svg(R(0,0,280,200,18,'#e4ecff',NS)+AR(NI[v],0,56,126,144,'xMidYMax meet')+P('M130 14H250Q268 14 268 32V128Q268 146 250 146H156L118 160L132 132Q124 128 124 118V32Q124 14 130 14Z','#fff','stroke-width="5"')+pon(k,138,24,112)+`<text x="252" y="136" font-size="52" font-weight="800" text-anchor="middle" fill="#c0341f" stroke="#fff" stroke-width="8" paint-order="stroke" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic','0 0 280 200');
// how many: friends who like it, and plates of food
const reja=(n,f)=>{const c=n<5?n<3?n:2:n<10?3:n<17?4:n<26?5:6,w=184/c,h=Math.ceil(n/c);return Array.from({length:n},(_,i)=>f(8+(i%c)*w,8+(184-h*w)/2+Math.floor(i/c)*w,w)).join('')};
const caras=n=>svg(R(0,0,200,200,18,'#dff3c4',NS)+reja(n,(x,y,w)=>AR('smile',x+2,y+2,w-4)),'pic');
const platos=(n,k)=>{const c=n<3?1:n<9?2:3,f=Math.ceil(n/c),w=Math.min(152/c,232/f),x0=(160-c*w)/2,y0=(240-f*w)/2;return svg(R(0,0,160,240,18,FON[k],NS)+Array.from({length:n},(_,i)=>{const x=x0+(i%c)*w,y=y0+Math.floor(i/c)*w;return AR('plate',x,y,w)+una1(PLU[k]||im(k),x+w*.2,y+w*.16,w*.6)}).join(''),'pic','0 0 160 240')};
// the shopping list: only words, to read them
const papel=L=>svg(R(24,6,232,188,10,'#fffdf4','stroke-width="4"')+[0,1,2].map(i=>P(`M40 ${88+i*42}H240`,'none','stroke="#9cc7e6" stroke-width="3"')).join('')+`<text x="140" y="36" font-size="24" font-weight="800" text-anchor="middle" fill="#c0341f" stroke="none" font-family="'Baloo 2',Andika,sans-serif">Our list</text>`+L.map((w,i)=>`<text x="56" y="${81+i*42}" font-size="30" font-weight="700" fill="${INK}" stroke="none" font-family="Andika,sans-serif">${w}</text>`).join(''),'pic','0 0 280 200');
// a balloon that carries a word
const DR=['#e4573d','#2f86c9','#2f9f6a','#8f5bd0','#e08a1f','#d64c86'];
const globo=(w,i)=>svg(P('M100 206Q88 222 104 234T98 262','none','stroke-width="4"')+P('M100 6C158 6 190 46 190 96C190 150 142 186 112 196L120 210H80L88 196C58 186 10 150 10 96C10 46 42 6 100 6Z',DR[i%6])+P('M36 78Q42 44 70 30','none','stroke="#fff" stroke-width="9" opacity=".75"')+C(100,100,62,'#fff8e6',NS)+pon(w,58,58,84),'pic','0 0 200 266');
// countries
const PAIS={Mexico:'mexico','the United Kingdom':'uk','the United States':'usa'};
const mundo=c=>svg(R(0,0,200,200,18,'#bfe3f5',NS)+(c?una1('world',50,84,100,112)+una1(PAIS[c],30,6,140,92):una1('world',16,10,168,180)),'pic');
// the parcel with layers of paper, and the piñata
const CAPA=['#d64c86','#2f86c9','#2f9f6a'];
const paquete=q=>q>2?svg(una1('cake',10,10,180),'pic'):svg(g200(q*16,q*20,200-q*32,R(16,56,168,128,10,CAPA[q])+[0,1,2,3].map(i=>C(44+i*38,90+(i%2)*56,9,'#ffffff88',NS)).join('')+R(86,56,28,128,0,'#ffd23f')+P('M100 54Q50 -4 44 34Q42 56 100 54Q158 56 156 34Q150 -4 100 54Z','#ffd23f')),'pic');

// ---------- teams: a balloon of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const ficha=(t,cl='vag')=>svg(P('M100 172Q88 180 102 188T98 200','none','stroke="#fff" stroke-width="5"')+P('M100 6C152 6 180 42 180 86C180 132 140 158 112 164L120 178H80L88 164C60 158 20 132 20 86C20 42 48 6 100 6Z',TEAM[t].c,'stroke="#fff" stroke-width="9"')+P('M46 74Q50 46 76 32','none','stroke="#fff" stroke-width="10" opacity=".8"')+star(104,92,40,t==='yellow'?INK:'#fff',NS),cl);
const flor2=(cl='pic')=>svg(R(0,0,200,200,18,'#d64c86',NS)+star(100,106,70,'#ffd23f'),cl);
