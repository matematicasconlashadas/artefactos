'use strict';
// ---------- Pictures, 200 x 200. The words are ARASAAC pictograms (Sergio Palao, Gobierno de Aragón, CC BY-NC-SA), in pictos.js; scenes, toys of the game and icons are drawn here ----------
const INK='#1d2350';
const svg=(s,cl='',vb='0 0 200 200',ar='')=>`<svg class="${cl}" viewBox="${vb}"${ar&&' preserveAspectRatio="none"'} aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const cor=(x,y,k,f='#e8354f')=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 12C-6 -8 -34 -6 -30 16C-28 32 -8 40 0 52C8 40 28 32 30 16C34 -6 6 -8 0 12Z" fill="${f}" stroke-width="${5/k}"/>`;
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');

// ---------- Easter ----------
const HEX={red:'#e03a3a',blue:'#3e86de',green:'#46b25c',yellow:'#ffd032',pink:'#fa8cb8',purple:'#965cce'},SUA={red:'#ffd9d4',blue:'#d5e6ff',green:'#d6f3dc',yellow:'#fff2bd',pink:'#ffe0ec',purple:'#e9dcfa'},COLS=Object.keys(HEX);
const FON={egg:'#d3f0ff',bunny:'#d5f3dd',basket:'#ffe0ec',chick:'#d3e9ff',chocolate:'#fff0b0'};
const IMG={egg:'plain','Cut the ears.':'scissors','Colour the ears.':'colour','Stick the ears.':'stick','Write Happy Easter.':'write','We hide the eggs.':'hideegg','We look for the eggs.':'look','We say Happy Easter.':'easterbunny','We eat the chocolate.':'EATC'},im=k=>IMG[k]||k;
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x.toFixed(1),q.y.toFixed(1),q.w.toFixed(1),q.h.toFixed(1))};
const g200=(x,y,w,s)=>`<g transform="translate(${x} ${y}) scale(${w/200})">${s}</g>`;
const TX=(t,x,y,z,f=INK,e='')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" stroke="none" font-family="Andika,sans-serif" ${e}>${t}</text>`;
const lin=n=>['Happy','Easter,',n+'!'];
// a card with only words, to read them. A gap can be left
const dentro=(L,c='pink')=>svg(R(6,10,288,180,12,HEX[c],'stroke-width="5"')+R(22,26,256,148,8,'#fffdf6',NS)+L.map((t,i)=>TX(t,150,72+i*46,40)).join(''),'pic','0 0 300 200');
// eggs: one with a star, big or small, many, and in the basket
const E1=(c,x,y,w)=>una1('egg_'+c,x,y,w);
const huevo=(c,e)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+E1(c,14,8,184)+(e?una1('star_'+e,72,86,66):''),'pic');
const tam=(c,g)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+P('M12 188H188','none','stroke-width="4" stroke="#0003"')+(g?E1(c,14,6,182):E1(c,66,118,70)),'pic');
const huevos=L=>{const c=L.length<5?2:L.length<10?3:4,w=184/c,h=Math.ceil(L.length/c);return svg(R(0,0,200,200,18,'#e2f6d8',NS)+L.map((k,i)=>E1(k,8+(i%c)*w+2,8+(184-h*w)/2+Math.floor(i/c)*w+2,w-4)).join(''),'pic')};
let nC=0;const cesta0=L=>{const id='ce'+(++nC),b=una1('basket',4,4,192),n=L.length,A=n>5?L.slice(0,n-5):[],F=n>5?L.slice(n-5):L,fila=(Q,y)=>Q.map((k,i)=>una1(TAM['egg_'+k]?'egg_'+k:k,100+(i-(Q.length-1)/2)*30-25,y,50,58)).join('');
 return b+fila(A,46)+fila(F,72)+`<defs><clipPath id="${id}"><path d="M0 118Q100 142 200 118V200H0Z"/></clipPath></defs><g clip-path="url(#${id})">${b}</g>`};
const cesta=(L=[],f='#d3f0ff')=>svg(R(0,0,200,200,18,f,NS+' class="fon"')+cesta0(L),'pic');
// something in the basket: only the dark shape
const sombra=k=>svg(`<defs><filter id="neg" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .05  0 0 0 0 .2  0 0 0 0 .18  0 0 0 1 0"/></filter></defs>`+R(0,0,200,200,18,'#fff2bd',NS)+`<g filter="url(#neg)">${una1(im(k),36,4,128,124)}</g>`+`<g transform="translate(30 96) scale(.7 .5)">${una1('basket',4,4,192)}</g>`,'pic');
// the headband with bunny ears (own drawing), alone or on the head of a friend
const oreja=(x,g,c)=>`<g transform="translate(${x} 104) rotate(${g})">`+P('M-22 0C-40 -46 -24 -98 0 -100C24 -98 40 -46 22 0Z',HEX[c])+P('M-10 -10C-18 -44 -10 -78 0 -80C10 -78 18 -44 10 -10Z','#fff',NS+' opacity=".72"')+'</g>';
const diad=(c,e,t)=>oreja(66,-11,c)+oreja(134,11,c)+P('M12 150Q100 72 188 150L180 182Q100 112 20 182Z',HEX[c])+(e?una1('star_'+e,76,100,48):'')+(t?`<path id="arc" d="M12 196Q100 126 188 196" stroke="none"/>`:'');
const orejas=(c,e)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+diad(c,e),'pic');
// where the head of each friend is, in parts of the picture: centre, top and width
const CAB={boy:[.5,.1,.86],boy2:[.5,.06,.86],girlh:[.5,.02,.72],girl2h:[.5,.02,.72]};
const conOr=(k,c,e,x,y,w)=>{const q=cabe(k,x,y+w*.3,w,w*.7),[a,b,z]=CAB[k],m=q.w*z,u=q.x+q.w*a-m/2;return una1(k,x,y+w*.3,w,w*.7)+g200(u,q.y+q.h*b-m*.68,m,diad(c,e))};
const amigo=(k,c,e)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+conOr(k,c,e,10,2,196),'pic');
// pictures made with more than one pictogram, in a box of 200 x 200
const EATC=()=>una1('eatf',0,14,136,172)+una1('chocoegg',122,60,76,100);
const JUNTA={EATC,'We eat the chocolate.':()=>una1('eatf',0,14,136,172)+una1('chocolate',116,70,84),'We eat chocolate eggs.':EATC,'We wear bunny ears.':()=>conOr('girlh','pink',null,-4,40,116)+conOr('boy2','purple',null,92,40,116),
 'We count the eggs.':()=>una1('count',0,0,120,104)+g200(74,76,124,cesta0(['red','blue','yellow'])),'We find the eggs.':()=>una1('look',4,4,192)};
const pon=(k,x,y,w,h=w)=>{const m=Math.min(w,h);return JUNTA[k]?g200(x+(w-m)/2,y+(h-m)/2,m,JUNTA[k]()):una1(im(k),x,y,w,h)};
const fondo=k=>R(0,0,200,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>svg(fondo(k)+pon(k,16,16,168),'pic');
const tinto=(w,c)=>svg(R(0,0,200,200,18,'#fffdf2',NS+' class="fon"')+una1(w+'_'+c,14,10,172,180),'pic');
const dib=k=>k==='diadema'?orejas('pink','yellow'):k==='cesta'?cesta(['red','blue','yellow']):k.startsWith('egg_')?huevo(k.slice(4)):foto(k);
const vacio=()=>svg(R(0,0,200,200,18,'#17493c',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;
const NI={f:'girl',m:'boy'};
// a bush: closed, or with the egg that was behind it
const mata=c=>svg(R(0,0,200,200,18,'#dcefc4',NS+' class="fon"')+(c?E1(c,40,2,120):'')+una1('bush',c?24:6,c?88:10,c?152:188,c?110:180),'pic');

// ---------- the garden of the hunt: things behind the plants. Every thing is a button ----------
const SITIO=[[11,36],[35,33],[59,36],[84,33],[19,65],[43,63],[67,66],[90,63],[10,95],[34,96],[59,95],[83,96]];
const tapaP=i=>['<img class="tp ma" alt="" src="'+PIC.bush+'">',svg(rep5(9,j=>P(`M${20+j*20} 200Q${10+j*20+(j%3)*8} ${110-(j%2)*40} ${28+j*18} ${70+(j%3)*26}Q${36+j*18} 130 ${40+j*18} 200Z`,j%2?'#3f9a4a':'#58b554','stroke-width="4"')),'tp hi','0 60 200 140',1),svg(rep5(4,j=>P(`M${35+j*44} 200V${110+(j%2)*24}`,'none','stroke="#2f7a3f" stroke-width="10"')+P(`M${14+j*44} ${108+(j%2)*24}V${62+(j%2)*24}L${25+j*44} ${82+(j%2)*24}L${35+j*44} ${56+(j%2)*24}L${46+j*44} ${82+(j%2)*24}L${56+j*44} ${62+(j%2)*24}V${108+(j%2)*24}Q${35+j*44} ${134+(j%2)*24} ${14+j*44} ${108+(j%2)*24}Z`,['#ff8f5a','#ffffff','#ffb3d1','#ffe27a'][j],'stroke-width="5"')),'tp fl','0 40 200 160',1)][i%3];
function rep5(n,f){return Array.from({length:n},(_,i)=>f(i)).join('')}
const jardin=(L,d='h')=>`<div class="jardin"><svg class="cam" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="500" fill="#bfe6f7"/><path d="M0 120Q200 40 420 110T800 80V500H0Z" fill="#a9dc84"/><path d="M0 230Q260 160 520 230T800 200V500H0Z" fill="#8fce6d"/><path d="M0 370Q240 310 480 372T800 340V500H0Z" fill="#76bd59"/><path d="M360 500Q420 380 330 300T470 110" fill="none" stroke="#f0dcae" stroke-width="26" opacity=".8"/></svg>${L.map((x,i)=>x?`<span class="sit" style="left:${SITIO[i][0]}%;top:${SITIO[i][1]}%">${x.ya?'':`<button class="hue" data-${d}="${i}" aria-label="Look here ${i+1}">${svg(una1(TAM['egg_'+x.k]?'egg_'+x.k:im(x.k),0,0,200),'')}</button>`}${tapaP(i*5+(i>>2))}</span>`:'').join('')}</div>`;

// ---------- teams: an egg of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const ficha=(t,cl='vag')=>svg(P('M100 8C146 8 176 74 176 118C176 164 142 192 100 192C58 192 24 164 24 118C24 74 54 8 100 8Z',TEAM[t].c,'stroke="#fff" stroke-width="10"')+P('M52 82Q62 48 82 34','none','stroke="#fff" stroke-width="10" opacity=".8"')+star(100,122,44,t==='yellow'?INK:'#fff',NS),cl);
const flor2=(cl='pic')=>svg(R(0,0,200,200,18,'#d9661f',NS)+P('M100 26C136 26 160 78 160 114C160 152 134 176 100 176C66 176 40 152 40 114C40 78 64 26 100 26Z','#ffd23f',NS)+star(100,112,38,'#d9661f',NS),cl);
