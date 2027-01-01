'use strict';
const INK='#14274a';
const svg=(s,cl='',vb='0 0 200 200',ar='')=>`<svg class="${cl}" viewBox="${vb}"${ar&&' preserveAspectRatio="none"'} aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const cor=(x,y,k,f='#e8354f')=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 12C-6 -8 -34 -6 -30 16C-28 32 -8 40 0 52C8 40 28 32 30 16C34 -6 6 -8 0 12Z" fill="${f}" stroke-width="${5/k}"/>`;
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');

// ---------- words: which pictogram, and the colour behind it ----------
const IMG={egg:'plain','guinea pig':'guinea','play with':'play','Cut the ears.':'scissors','Colour the ears.':'colour','Stick the ears.':'stick','Write Happy Easter.':'write'},im=k=>IMG[k]||k;
const FON={mum:'#ffe0b0',dad:'#cfe6f5',sister:'#d5efd0',brother:'#fff0b3',grandma:'#d3ecec',grandad:'#f6dcc6',aunty:'#d9dcf7',uncle:'#fbd3d8',
 mask:'#fff0b0',drum:'#d9f2c9',guitar:'#cfe6f5',trumpet:'#e2dcfa',maracas:'#c9efdf',costume:'#fff3dc',feather:'#ffd9e4',
 bird:'#cdeeff',cat:'#ffe0c2',dog:'#d9f2c9',fish:'#bfe9f2','guinea pig':'#fff0b0',hamster:'#e2dcfa',lizard:'#ffe3ee',rabbit:'#c9efdf',
 egg:'#d3f0ff',bunny:'#d5f3dd',basket:'#ffe0ec',chick:'#d3e9ff',chocolate:'#fff0b0'};
const GENTE=['mum','dad','sister','brother','grandma','grandad','aunty','uncle'],MASC=['bird','cat','dog','fish','guinea pig','hamster','lizard','rabbit'];
const HEX={red:'#e03a3a',blue:'#3e86de',green:'#46b25c',yellow:'#ffd032',pink:'#fa8cb8',purple:'#965cce'},SUA={red:'#ffd9d4',blue:'#d5e6ff',green:'#d6f3dc',yellow:'#fff2bd',pink:'#ffe0ec',purple:'#e9dcfa'},COLS=Object.keys(HEX);
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x.toFixed(1),q.y.toFixed(1),q.w.toFixed(1),q.h.toFixed(1))};
const base=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fff3dc',NS+' class="fon"');

// ---------- family: the person on a colour, with a mask or with the picture of the adjective ----------
const OJOS={mum:[.5,.38,.68],dad:[.49,.4,.68],sister:[.52,.52,.62],brother:[.49,.49,.68],grandma:[.5,.43,.5],grandad:[.49,.36,.56],aunty:[.48,.46,.5],uncle:[.49,.4,.68]};
const cara=(k,o={},x=0,y=0,w=200)=>{const [a,b,c]=OJOS[k];return AR(k,x,y,w)+(o.m?AR('antifaz_'+o.m,x+w*(a-c/2),y+w*b-w*c*.175,w*c,w*c*.35):'')};
const insig=(a,x=158,y=42,r=38)=>C(x,y,r,'#fff','stroke-width="5"')+AR(im(a),x-r*.72,y-r*.72,r*1.44);
// a: chatty, funny...  m: colour of the mask  h: hearts
const ret=(k,o={})=>svg(base(k)+(o.a?cara(k,o,-6,30,170):cara(k,o,10,16,180))+(o.a?insig(o.a,152,46,46):'')+(o.h?cor(34,22,.7)+cor(168,18,.6)+cor(172,72,.4):''),'pic');

// ---------- pets ----------
const rueda=(x,y,r)=>P(`M${x-r*.7} ${y+r*1.12}L${x} ${y}L${x+r*.7} ${y+r*1.12}Z`,'none','stroke="#7b5bd0" stroke-width="9"')+C(x,y,r,'#ffffffaa','stroke="#7b5bd0" stroke-width="10"')+[0,1,2,3].map(i=>{const a=i*Math.PI/4+.2;return P(`M${(x-r*Math.cos(a)).toFixed(1)} ${(y-r*Math.sin(a)).toFixed(1)}L${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}`,'none','stroke="#b9a5ee" stroke-width="4"')}).join('')+C(x,y,7,'#7b5bd0',NS);
const alSuelo=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+h-b*e,w:a*e,h:b*e}};
const mas=(k,x=16,y=16,w=168,h=168)=>{if(k==='hamster'){const r=Math.min(w/2,h/2.16)*.94,a=x+w/2,b=y+h-r*1.14,q=alSuelo('hamster',a-r*.72,b-r*.3,r*1.44,r*1.16);return rueda(a,b,r)+AR('hamster',q.x,q.y,q.w,q.h)}
 const q=alSuelo(im(k),x,y,w,h);return AR(im(k),q.x,q.y,q.w,q.h)};
const suelo=k=>base(k)+'<ellipse cx="100" cy="182" rx="84" ry="12" fill="#14274a" opacity=".1" stroke="none"/>';
const burb=(L)=>L.map(([x,y,r])=>C(x,y,r,'#ffffffdd','stroke="#4fa9cf" stroke-width="3"')+C(x-r*.3,y-r*.3,r*.2,'#bfe9f7',NS)).join('');
const COSA={
 feed:()=>AR('bowl',104,138,88,50)+[[128,150],[140,146],[152,148],[164,146],[146,153],[158,154],[172,152],[134,155]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#8a4a24" stroke-width="2"/>`).join(''),
 wash:()=>burb([[34,176,18],[62,182,14],[88,172,17],[116,182,15],[142,174,18],[168,180,14],[30,60,10],[58,34,14],[20,104,8],[104,24,8]])+`<g transform="rotate(-14 96 58)">${AR('sponge',62,40,70,44)}</g>`,
 hug:()=>cor(38,34,1)+cor(84,18,.7)+cor(26,100,.6)+cor(172,112,.7)+cor(150,166,.45),
 'play with':()=>AR('ball',126,128,60,60)+P('M118 126Q96 104 74 112M192 116Q196 104 190 94','none','stroke="#e4573d" stroke-width="6"')};
const cuida=(p,a)=>svg(suelo(p)+mas(p,12,46,150,128)+COSA[a]()+insig(a),'pic');
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);
const conx=(p,si,x,y,w)=>R(x,y,w,w,14,si?'#fff':'#e4e7ea','stroke-width="4"')+`<g ${si?'':'opacity=".6"'}>${mas(p,x+w*.1,y+w*.1,w*.8,w*.8)}</g>`+(si?OK(x+w-8,y+10,w*.16):C(x+w-8,y+12,w*.22,'#fff','stroke="#c0341f" stroke-width="4"')+AR('no',x+w-8-w*.17,y+12-w*.17,w*.34));
const tiene=(f,L)=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+(f?AR(f,0,40,140,160,'xMidYMax meet'):'')+(L.length>1?L.map(([p,s],i)=>conx(p,s,170,8+i*96,88)).join(''):conx(L[0][0],L[0][1],142,34,126)),'pic','0 0 280 200');
const caja=(p,k)=>{const q=alSuelo(p==='hamster'?'box':im(p),40,0,120,96),h=p==='hamster'?110:q.h,v=Math.min(.95,.46+.2*k),b=96+h*(1-v);return svg(`<clipPath id="cb"><path d="M0 -60H200V112H0Z"/></clipPath><g clip-path="url(#cb)">${mas(p,30,b-110,140,110)}</g>`+AR('box',34,64,132,136)+`<text x="96" y="168" font-size="56"  text-anchor="middle" fill="#fff" stroke="none" font-family="'Lilita One',Andika,sans-serif">?</text>`,'pic','0 -34 200 236')};
// a person and a pet of the same family
const pareja=(f,p,o={})=>svg(R(0,0,280,200,18,FON[f],NS+' class="fon"')+R(142,40,128,146,16,'#fff','stroke-width="4"')+cara(f,o,2,56,140)+(o.a?insig(o.a,44,40,34):'')+mas(p,152,50,108,124),'pic','0 0 280 200');

// ---------- Carnival ----------
const careta=(k,a,b,c)=>svg(base('trumpet')+AR(k?'mask_'+a:'mask_blank',12,30,176)+(k>1?AR('star_'+b,78,92,44):'')+(k>2?`<g transform="translate(204 14) scale(-1 1)">${AR('feather_'+c,0,0,104)}</g>`:''),'pic');

// ---------- Easter ----------
const E1=(c,x,y,w)=>una1('egg_'+c,x,y,w);
const huevo=(c,e)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+E1(c,14,8,184)+(e?una1('star_'+e,72,86,66):''),'pic');
const huevos=L=>{const c=L.length<5?2:L.length<10?3:4,w=184/c,h=Math.ceil(L.length/c);return svg(R(0,0,200,200,18,'#e2f6d8',NS)+L.map((k,i)=>E1(k,8+(i%c)*w+2,8+(184-h*w)/2+Math.floor(i/c)*w+2,w-4)).join(''),'pic')};
let nC=0;const cesta0=L=>{const id='ce'+(++nC),b=una1('basket',4,4,192),n=L.length,A=n>5?L.slice(0,n-5):[],F=n>5?L.slice(n-5):L,fila=(Q,y)=>Q.map((k,i)=>una1(TAM['egg_'+k]?'egg_'+k:k,100+(i-(Q.length-1)/2)*30-25,y,50,58)).join('');
 return b+fila(A,46)+fila(F,72)+`<defs><clipPath id="${id}"><path d="M0 118Q100 142 200 118V200H0Z"/></clipPath></defs><g clip-path="url(#${id})">${b}</g>`};
const cesta=(L=[],f='#d3f0ff')=>svg(R(0,0,200,200,18,f,NS+' class="fon"')+cesta0(L),'pic');
const sombra=k=>svg(`<defs><filter id="neg" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .05  0 0 0 0 .2  0 0 0 0 .18  0 0 0 1 0"/></filter></defs>`+R(0,0,200,200,18,'#fff2bd',NS)+`<g filter="url(#neg)">${una1(im(k),36,4,128,124)}</g>`+`<g transform="translate(30 96) scale(.7 .5)">${una1('basket',4,4,192)}</g>`,'pic');
const oreja=(x,g,c)=>`<g transform="translate(${x} 104) rotate(${g})">`+P('M-22 0C-40 -46 -24 -98 0 -100C24 -98 40 -46 22 0Z',HEX[c])+P('M-10 -10C-18 -44 -10 -78 0 -80C10 -78 18 -44 10 -10Z','#fff',NS+' opacity=".72"')+'</g>';
const diad=(c,e,t)=>oreja(66,-11,c)+oreja(134,11,c)+P('M12 150Q100 72 188 150L180 182Q100 112 20 182Z',HEX[c])+(e?una1('star_'+e,76,100,48):'')+(t?`<path id="arc" d="M12 196Q100 126 188 196" stroke="none"/>`:'');
const orejas=(c,e)=>svg(R(0,0,200,200,18,SUA[c],NS+' class="fon"')+diad(c,e),'pic');
const tinto=(w,c)=>svg(R(0,0,200,200,18,'#fffdf2',NS+' class="fon"')+una1(w+'_'+c,14,10,172,180),'pic');

// ---------- any word of the term ----------
const foto=k=>GENTE.includes(k)?ret(k):MASC.includes(k)?svg(suelo(k)+mas(k,20,22,160,158),'pic'):svg(base(k)+una1(im(k),16,16,168),'pic');
const dib=k=>/^egg_/.test(k)?huevo(k.slice(4)):/^mask_/.test(k)?tinto('mask',k.slice(5)):k==='diadema'?orejas('pink','yellow'):foto(k);
const vacio=()=>svg(R(0,0,200,200,18,'#0b3f6e',NS)+`<text x="100" y="146" font-size="130" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Lilita One',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;

// ---------- the garden of the egg hunt: things behind the plants. Every thing is a button ----------
const SITIO=[[11,36],[35,33],[59,36],[84,33],[19,65],[43,63],[67,66],[90,63],[10,95],[34,96],[59,95],[83,96]];
const tapaP=i=>['<img class="tp ma" alt="" src="'+PIC.bush+'">',svg(rep5(9,j=>P(`M${20+j*20} 200Q${10+j*20+(j%3)*8} ${110-(j%2)*40} ${28+j*18} ${70+(j%3)*26}Q${36+j*18} 130 ${40+j*18} 200Z`,j%2?'#3f9a4a':'#58b554','stroke-width="4"')),'tp hi','0 60 200 140',1),svg(rep5(4,j=>P(`M${35+j*44} 200V${110+(j%2)*24}`,'none','stroke="#2f7a3f" stroke-width="10"')+P(`M${14+j*44} ${108+(j%2)*24}V${62+(j%2)*24}L${25+j*44} ${82+(j%2)*24}L${35+j*44} ${56+(j%2)*24}L${46+j*44} ${82+(j%2)*24}L${56+j*44} ${62+(j%2)*24}V${108+(j%2)*24}Q${35+j*44} ${134+(j%2)*24} ${14+j*44} ${108+(j%2)*24}Z`,['#ff8f5a','#ffffff','#ffb3d1','#ffe27a'][j],'stroke-width="5"')),'tp fl','0 40 200 160',1)][i%3];
function rep5(n,f){return Array.from({length:n},(_,i)=>f(i)).join('')}
const jardin=(L,d='h')=>`<div class="jardin"><svg class="cam" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="500" fill="#bfe6f7"/><path d="M0 120Q200 40 420 110T800 80V500H0Z" fill="#a9dc84"/><path d="M0 230Q260 160 520 230T800 200V500H0Z" fill="#8fce6d"/><path d="M0 370Q240 310 480 372T800 340V500H0Z" fill="#76bd59"/><path d="M360 500Q420 380 330 300T470 110" fill="none" stroke="#f0dcae" stroke-width="26" opacity=".8"/></svg>${L.map((x,i)=>x?`<span class="sit" style="left:${SITIO[i][0]}%;top:${SITIO[i][1]}%">${x.ya?'':`<button class="hue" data-${d}="${i}" aria-label="Look here ${i+1}">${svg(una1(TAM['egg_'+x.k]?'egg_'+x.k:im(x.k),0,0,200),'')}</button>`}${tapaP(i*5+(i>>2))}</span>`:'').join('')}</div>`;

// ---------- teams: a sailing boat of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const barco=t=>P('M100 14V146','none','stroke="#fff" stroke-width="14"')+P('M92 16Q28 70 18 128H92Z',TEAM[t].c,'stroke="#fff" stroke-width="10"')+P('M108 30Q164 74 176 128H108Z','#fff','stroke="#fff" stroke-width="6"')+star(62,98,25,t==='yellow'?INK:'#fff',NS)+P('M10 142H190Q176 188 144 188H56Q24 188 10 142Z',TEAM[t].c,'stroke="#fff" stroke-width="10"')+P('M28 158H172','none','stroke="#fff" stroke-width="6" opacity=".6"');
const ficha=(t,cl='vag')=>svg(barco(t),cl);
const moneda=(cl='pic')=>svg(R(0,0,200,200,18,'#0f6e80',NS)+C(100,100,74,'#ffd23f','stroke="#b9780a" stroke-width="8"')+star(100,104,44,'#e79a12',NS),cl);
