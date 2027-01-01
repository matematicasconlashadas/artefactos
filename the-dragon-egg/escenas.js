'use strict';
// ---------- full-screen scenes (fixed behind the game). Layers .l1 (far) to .l4 (near) move a little with the pointer ----------
const SC=(()=>{
 const p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,r=(x,y,w,h,f,q=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${e}/>`,c=(x,y,q,f,e='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
 const L=(k,s)=>`<g class="l${k}">${s}</g>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const az=s=>()=>(s=s*16807%2147483647)/2147483647;
 const cielo=(...a)=>`<defs><linearGradient id="cie" x1="0" y1="0" x2="0" y2="1">${a.map((x,i)=>`<stop offset="${i/(a.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient><radialGradient id="hal"><stop stop-color="#ffe2a0" stop-opacity=".95"/><stop offset=".25" stop-color="#ffc661" stop-opacity=".5"/><stop offset="1" stop-color="#ffab3d" stop-opacity="0"/></radialGradient></defs>`+r(-80,-60,1760,1020,'url(#cie)');
 const halo=(x,y,q)=>`<circle class="hal" cx="${x}" cy="${y}" r="${q}" fill="url(#hal)"/>`;
 const nube=(x,y,k,f,o=.8)=>`<path transform="translate(${x} ${y}) scale(${k})" opacity="${o}" d="M0 60Q-6 24 40 26Q58 -14 108 4Q140 -22 176 10Q222 8 220 44Q236 60 212 62H12Q0 66 0 60Z" fill="${f}"/>`;
 const est=(n,h)=>{const q=az(77);return rep(n,()=>c((q()*1700-50).toFixed(0),(q()*h).toFixed(0),(1+q()*2.6).toFixed(1),'#fff8dc',`opacity="${(.4+q()*.6).toFixed(2)}"`))};
 const guirn=(x,y,x2,y2,h,F,q=16)=>p(`M${x} ${y}Q${(x+x2)/2} ${(y+y2)/2+h*2} ${x2} ${y2}`,'none','stroke="#3a1c4a" stroke-width="4"')+rep(q-1,i=>{const t=(i+1)/q,a=(1-t)*(1-t)*x+2*t*(1-t)*(x+x2)/2+t*t*x2,b=(1-t)*(1-t)*y+2*t*(1-t)*((y+y2)/2+h*2)+t*t*y2;return F(a.toFixed(0),b.toFixed(0),i)});
 const FI=['#ff5a6e','#ffd34d','#3fc48a','#4aa8ff','#ff8f3f','#c77bff'];

 const flor=(x,y,k,f)=>p(`M${x} ${y+26*k}V${y}`,'none',`stroke="#2f7a3f" stroke-width="${4*k}"`)+rep(5,q=>c((x+Math.cos(q*1.257)*8*k).toFixed(1),(y+Math.sin(q*1.257)*8*k).toFixed(1),6*k,f))+c(x,y,5*k,'#fff1a8');
 const rayos=(x,y,n,f)=>rep(n,i=>{const a=i/n*6.283,b=a+.12;return p(`M${x} ${y}L${(x+1500*Math.cos(a)).toFixed(0)} ${(y+1500*Math.sin(a)).toFixed(0)}L${(x+1500*Math.cos(b)).toFixed(0)} ${(y+1500*Math.sin(b)).toFixed(0)}Z`,f,'opacity=".12"')});
 const sol=(x,y,q)=>rayos(x,y,16,'#fff')+halo(x,y,q*4.6)+c(x,y,q,'#fff6cf');
 const bander=(x,y,x2,y2,h,q=18)=>guirn(x,y,x2,y2,h,(a,b,i)=>p(`M${a-20} ${b}h40l-20 44Z`,FI[i%6]),q);
 const luces=(x,y,x2,y2,h,q=18)=>guirn(x,y,x2,y2,h,(a,b)=>halo(a,+b+14,52)+c(a,+b+12,9,'#fff6cf'),q);
 const farolillo=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${halo(0,0,130)}${p('M0 -120V-52','none','stroke="#3a2a4a" stroke-width="3"')}<ellipse rx="50" ry="44" fill="${f}"/>${[-26,0,26].map(a=>`<ellipse rx="${Math.abs(a)||8}" ry="44" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>`).join('')}${r(-20,-52,40,10,'#ffd34d',3)}${r(-20,42,40,10,'#ffd34d',3)}</g>`;
 const PA=['#ff6b6b','#ffd34d','#58c27d','#5aa9f0','#ff9fc4','#a97be0'];

 const arbol=(x,y,k,a='#4fae62',b='#3b9450')=>`<g transform="translate(${x} ${y}) scale(${k})">${r(-13,-110,26,112,'#8a5a34',6)}${c(-44,-140,52,b)}${c(46,-136,50,b)}${c(0,-182,66,a)}${c(-22,-128,40,a)}${c(30,-120,38,a)}</g>`;
 const valla=(x,y,n,f='#ffffff')=>r(x,y-52,n*34,9,f)+r(x,y-24,n*34,9,f)+rep(n,i=>p(`M${x+4+i*34} ${y}V${y-68}l12 -14l12 14V${y}Z`,f));
 const venta=(x,y,w,h,f='#bfe6f7')=>r(x-7,y-7,w+14,h+14,'#fff',6)+r(x,y,w,h,f)+p(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,'none','stroke="#fff" stroke-width="6"')+p(`M${x+8} ${y+h*.42}L${x+w*.3} ${y+8}`,'none','stroke="#fff" stroke-width="5" opacity=".6"');
 const suelo=(y,a,b,n=14)=>p(`M-90 ${y}H1700V970H-90Z`,a)+rep(n,i=>p(`M${800+(i-n/2+.5)*70} ${y}L${800+(i-n/2+.5)*330} 970`,'none',`stroke="${b}" stroke-width="4" opacity=".55"`));
 const libros=(x,y,w,s)=>{const q=az(s);let a=x,o='';while(a<x+w-16){const g=12+q()*14,h=52+q()*28;o+=r(a.toFixed(0),(y-h).toFixed(0),g.toFixed(0),h.toFixed(0),['#d9484c','#3f7fd0','#3fa86a','#f0a52e','#8b5cc0','#f3e3c0','#2f8f9a'][Math.floor(q()*7)],2);a+=g+1.5}return o};
 const estante=(x,y,w,n,s)=>r(x-14,y-14,w+28,n*108+20,'#7a4a26',6)+r(x,y,w,n*108,'#5a3318')+rep(n,i=>libros(x+6,y+i*108+94,w-12,s+i*13)+r(x-6,y+i*108+94,w+12,12,'#a8683a'));
 const lampara=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M0 -300V-40','none','stroke="#3a2a4a" stroke-width="5"')}${halo(0,24,240)}${p('M-62 10Q-54 -44 0 -46T62 10Z','#ffd23f')}<ellipse cy="10" rx="62" ry="12" fill="#fff8dc"/></g>`;
 const casa=(x,y,w,h,f,g)=>r(x,y-h,w,h,f)+p(`M${x-6} ${y-h}h${w+12}v-16h${-w-12}Z`,'#fff')+rep(3,i=>r(x+18,y-h+26+i*98,w/2-30,64,'#fff',4)+r(x+24,y-h+32+i*98,w/2-42,52,'#ffe9a8')+r(x+w/2+12,y-h+26+i*98,w/2-30,64,'#fff',4)+r(x+w/2+18,y-h+32+i*98,w/2-42,52,i%2?'#ffe9a8':'#8fb8dc'))+r(x+w/2-24,y-84,48,84,g,4)+c(x+w/2+14,y-42,4,'#ffd23f')+p(`M${x+w/2-34} ${y-84}h68l-10 -16h-48Z`,'#fff');
 const papel=(n,y,h,s)=>{const q=az(s);return rep(n,i=>r((q()*1680-40).toFixed(0),(y+q()*h).toFixed(0),14,8,FI[i%6],2,`transform="rotate(${(q()*50-25).toFixed(0)} 800 300)"`))};
 const star3=(x,y,q,f)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,h=i%2?q*.48:q;d+=(i?'L':'M')+(x+h*Math.cos(a)).toFixed(1)+' '+(y+h*Math.sin(a)).toFixed(1)}return p(d+'Z',f)};
 // a crystal that shines, an island in the sky, a castle, a mountain, and the friendly dragon far away (all drawn here)
 const gem=(x,y,k,f,g=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${g?halo(0,0,150):''}${p('M-24 0L-34 -70L0 -120L34 -70L24 0Z',f)}${p('M-24 0L-34 -70L0 -120L-6 -60L-8 0Z','#fff','opacity=".35"')}${p('M34 -70L0 -120L-6 -60L-8 0H24Z','#1d1640','opacity=".14"')}</g>`;
 const grupo=(x,y,k,a,b)=>gem(x-46*k,y,k*.62,b,0)+gem(x+48*k,y,k*.7,b,0)+gem(x,y,k,a);
 const isla=(x,y,w,a,b,s)=>{const q=az(s),n=7;let d=`M${x-w} ${y}`;for(let i=1;i<n;i++){const t=i/n;d+=`L${(x-w+2*w*t).toFixed(0)} ${(y+w*(.35+.75*Math.sin(t*3.14))*(.75+q()*.4)).toFixed(0)}`}return p(d+`L${x+w} ${y}Z`,b)+p(d.replace(/L([\d.-]+) ([\d.-]+)/g,(m,a1,b1)=>`L${(+a1+w*.16).toFixed(0)} ${(y+(b1-y)*.72).toFixed(0)}`)+`L${x+w} ${y}Z`,'#1d1640','opacity=".12"')+`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.17}" fill="${a}"/><ellipse cx="${x-w*.1}" cy="${y-w*.03}" rx="${w*.8}" ry="${w*.1}" fill="#fff" opacity=".18"/>`};
 const torre=(x,y,w,h,f,t)=>r(x-w/2,y-h,w,h,f)+r(x,y-h,w/2,h,'#1d1640',0,'opacity=".1"')+p(`M${x-w*.68} ${y-h}H${x+w*.68}L${x} ${y-h-w*1.25}Z`,t)+p(`M${x} ${y-h-w*1.25}v-34q22 -10 40 4v18q-18 -12 -40 -2`,'#ffd23f')+p(`M${x-w*.14} ${y-h*.6}q0 -${w*.26} ${w*.14} -${w*.26}t${w*.14} ${w*.26}v${w*.34}h-${w*.28}Z`,'#ffe9a8');
 const castillo=(x,y,k,f='#b9a6e8',t='#5a3aa8',g='#cdbdf2')=>`<g transform="translate(${x} ${y}) scale(${k})">${torre(-150,0,70,190,f,t)}${torre(150,0,70,190,f,t)}${torre(-62,-20,62,250,g,t)}${torre(66,-20,62,250,g,t)}${r(-150,-130,300,130,g)}${rep(9,i=>r(-150+i*35,-148,20,20,g))}${torre(0,-90,84,210,f,t)}${p('M-36 0V-54Q-36 -92 0 -92T36 -54V0Z','#4a2a6e')}${p('M-26 0V-52Q-26 -80 0 -80T26 -52V0Z','#ffcf70')}</g>`;
 const monte=(x,y,w,h,f,g)=>p(`M${x-w} ${y}L${x-w*.4} ${y-h*.55}L${x-w*.22} ${y-h*.5}L${x} ${y-h}L${x+w*.3} ${y-h*.5}L${x+w*.45} ${y-h*.56}L${x+w} ${y}Z`,f)+p(`M${x} ${y-h}L${x+w*.3} ${y-h*.5}L${x+w*.45} ${y-h*.56}L${x+w} ${y}H${x+w*.1}L${x-w*.06} ${y-h*.4}Z`,g)+p(`M${x} ${y-h}L${x-w*.13} ${y-h*.7}L${x-w*.05} ${y-h*.74}L${x+w*.02} ${y-h*.64}L${x+w*.08} ${y-h*.75}L${x+w*.17} ${y-h*.7}Z`,'#fff');
 const vuela=(x,y,k,c1,al=1)=>`<image href="${PIC['dragon_'+c1]}" x="${x}" y="${y}" width="${200*k}" height="${200*k}" opacity="${al}"/>`;
 const granja1=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M-120 0V-120L-80 -176L0 -214L80 -176L120 -120V0Z','#c8452f')}${p('M-132 -112L-84 -184L0 -226L84 -184L132 -112','none','stroke="#fff6e4" stroke-width="16" stroke-linejoin="round"')}${r(-44,-96,88,96,'#fff6e4')}${p('M-36 -88L36 -4M36 -88L-36 -4','none','stroke="#c8452f" stroke-width="9"')}${c(0,-142,20,'#ffe9a8','stroke="#fff6e4" stroke-width="8"')}</g>`;
 const surcos=(x,y,w,h,f,g)=>p(`M${x} ${y}h${w}l${w*.25} ${h}h${-w*1.5}Z`,f)+rep(6,i=>p(`M${x+w*(i+.5)/6} ${y}L${x-w*.25+w*1.5*(i+.5)/6} ${y+h}`,'none',`stroke="${g}" stroke-width="7"`));
 const lunar=(x,y,q,f='#fff3cf')=>halo(x,y,q*4.4)+c(x,y,q,f)+c(x-q*.3,y-q*.2,q*.16,'#e9d59c')+c(x+q*.35,y+q*.3,q*.22,'#e9d59c');
 return {
 // islands in the sky at dawn: start, map and pages
 home:()=>cielo('#3d2f8f','#b86bc4','#ffb98a')+L(1,est(60,260)+sol(800,520,84)+nube(90,180,1.8,'#ffd9e6',.7)+nube(1180,120,1.9,'#ffd9e6',.65)+nube(560,90,1.2,'#ffd9e6',.5)+monte(220,760,420,300,'#8a6cc4','#7457b0')+monte(1400,760,460,340,'#8a6cc4','#7457b0'))
  +L(2,isla(290,500,190,'#8fd68a','#7a5a9e',11)+castillo(290,494,.62)+isla(1310,520,200,'#9be07f','#7a5a9e',23)+granja1(1290,514,.66)+arbol(1420,516,.62)+isla(800,640,230,'#ffd98a','#8a5f98',37)+grupo(800,632,1.1,'#ffd84d','#c79bff'))
  +L(3,vuela(520,200,1,'blue')+vuela(960,250,.8,'red')+nube(-60,640,2.4,'#fff',.85)+nube(1180,660,2.5,'#fff',.85)+nube(520,770,1.6,'#fff',.6))
  +L(4,rep(9,i=>nube(-120+i*200,800+(i%2)*26,1.9,'#fff',.95))+r(-90,884,1790,90,'#fff')),
 // the great hall of the castle, with the things of a school
 school:()=>cielo('#4f7fc9','#86b4e8','#d8ecff')+L(1,rep(5,i=>{const x=40+i*330;return p(`M${x} 560V210Q${x} 60 ${x+100} 60T${x+200} 210V560Z`,'#fff7dc')+p(`M${x+14} 546V212Q${x+14} 76 ${x+100} 76T${x+186} 212V546Z`,'#8fd0f5')+p(`M${x+14} 440Q${x+90} 390 ${x+186} 430V546H${x+14}Z`,'#8fd58a')+p(`M${x+100} 76V546M${x+14} 240H${x+186}M${x+14} 390H${x+186}`,'none','stroke="#fff7dc" stroke-width="9"')})+halo(800,240,700))
  +L(2,rep(6,i=>r(-46+i*330,-20,72,640,'#c9b8ec')+r(-10+i*330,-20,36,640,'#a994dc',0,'opacity=".5"')+r(-58+i*330,560,96,46,'#b09be0',6))+[[118,'#e8453f'],[448,'#ffc72b'],[1108,'#3fa86a'],[1438,'#e86aa8']].map(([x,f],i)=>p(`M${x-34} -10H${x+78}V210L${x+22} 170L${x-34} 210Z`,f)+star3(x+22,90,34,'#fff')).join('')+estante(560,330,200,2,17)+estante(850,330,200,2,41))
  +L(3,suelo(620,'#dcb9f0','#a784d4',18)+p('M600 620H1000L1290 970H310Z','#4a5fc4')+p('M622 620H978L1240 970H360Z','none','stroke="#ffd98a" stroke-width="9"')+lampara(230,330,1.1)+lampara(1370,330,1.1))
  +L(4,[90,1510].map((x,i)=>`<g transform="translate(${x} 910) scale(1.6)">${[['#d9484c',0],['#3f7fd0',-26],['#f0a52e',-52]].map(([f,v],i)=>r(-70+(i%2)*12,v-24,132,24,f,5)+r(-60+(i%2)*12,v-18,112,5,'#fff',2,'opacity=".5"')).join('')}</g>`+gem(x+(i?-10:10),788,.7,'#4aa8ff')).join('')+r(-90,908,1790,70,'#7a5ab8')),
 // a town at night, ready for the parade
 carn:()=>cielo('#221a5e','#7a2f8f','#f0708a')+L(1,est(110,420)+lunar(1260,150,62)+rep(12,i=>r(-60+i*145,400-(i*61)%110,120,400,['#4a2f8a','#5c358f','#3f2a7c'][i%3],4))+castillo(420,600,.8,'#5c4aa8','#36246e','#6d5abc'))
  +L(2,[['#ff9fc4','#3f7fd0'],['#8fd8f0','#e8453f'],['#ffd977','#2f8a5a'],['#b9a1f0','#d9702f'],['#9fe0b0','#a8328a'],['#ff9d7a','#2f6fa0'],['#fff0c8','#e8355f'],['#8fc0ff','#7a4fc0']].map(([a,b],i)=>{const x=-60+i*218,h=[300,270,316,284,284,316,270,300][i];return casa(x,730,206,h,a,b)+p(`M${x-14} ${730-h-14}H${x+220}L${x+103} ${730-h-100}Z`,b)}).join(''))
  +L(3,p('M-90 722H1700V970H-90Z','#5b3f96')+rep(26,i=>`<ellipse cx="${-60+(i*131)%1720}" cy="${770+(i%5)*32}" rx="46" ry="11" fill="#7354b4" opacity=".7"/>`)+halo(800,820,560)+luces(-60,90,820,190,70,16)+luces(780,190,1680,90,70,16)+[[210,330,1,'#ff5a6e'],[430,370,.8,'#ffc72b'],[1170,370,.8,'#3fc48a'],[1390,330,1,'#4aa8ff']].map(a=>farolillo(...a)).join('')+papel(80,120,600,23))
  +L(4,[150,1450].map((x,i)=>`<g transform="translate(${x} 880)">${p('M-86 -10Q-90 -120 0 -132T86 -10Q0 40 -86 -10Z',['#ff7ac0','#ffc93a'][i])}${rep(3,j=>`<path transform="translate(${-50+j*50} -120) rotate(${-22+j*22})" d="M0 0Q-26 -60 0 -130Q26 -60 0 0Z" fill="${['#4aa8ff','#3fc48a','#ff8f3f'][j]}"/>`)}<ellipse cx="-34" cy="-62" rx="22" ry="16" fill="#221a5e"/><ellipse cx="34" cy="-62" rx="22" ry="16" fill="#221a5e"/></g>`).join('')+p('M-90 896H1700V970H-90Z','#3a2670')+papel(50,800,130,31)),
 // green hills with farms under a big sky
 farm:()=>cielo('#4fb9ec','#aee3f5','#fff3c4')+L(1,sol(1240,170,66)+nube(150,110,1.7,'#fff',.95)+nube(700,70,1.3,'#fff',.8)+monte(420,600,460,250,'#a9b8e8','#93a3d8')+monte(1050,600,420,210,'#b7c5ee','#a0b0e0')+p('M-90 560Q300 440 760 540T1700 480V970H-90Z','#a6de84'))
  +L(2,p('M-90 640Q360 520 900 620T1700 580V970H-90Z','#86cc66')+surcos(980,610,260,110,'#e3c25a','#c79f3a')+granja1(330,650,1.15)+arbol(90,660,1.1)+arbol(560,640,.9,'#6cc070','#4fae62')+arbol(1500,640,1.3)+`<g transform="translate(1330 620)">${p('M-34 0L-22 -170H22L34 0Z','#fff6e4')}${p('M-28 -170L0 -204L28 -170Z','#c8452f')}<g class="aspas">${rep(4,i=>`<path transform="translate(0 -168) rotate(${i*90+20})" d="M-5 0H5V-100H26V-24H5Z" fill="#8a5a34" opacity=".9"/>`)}</g></g>`)
  +L(3,p('M-90 730Q500 660 1000 720T1700 700V970H-90Z','#6fbb52')+`<ellipse cx="1130" cy="800" rx="230" ry="46" fill="#7fd0f2"/><ellipse cx="1100" cy="790" rx="130" ry="14" fill="#fff" opacity=".45"/>`+valla(-60,800,22,'#fff6e4'))
  +L(4,p('M-90 862Q700 820 1700 862V970H-90Z','#4f9f41')+rep(10,i=>flor([40,130,240,420,600,820,1010,1290,1430,1550][i],872+(i%3)*12,1.6,PA[i%6]))+gem(1490,860,.62,'#4fd07a')),
 // the top of the world: mountains, balloons and flags
 world:()=>cielo('#2f7fc4','#8fcdf0','#ffe9c4')+L(1,sol(300,190,64)+nube(560,110,1.4,'#fff',.85)+nube(1250,90,1.6,'#fff',.85)+monte(250,720,520,420,'#8fa5dc','#7689c6')+monte(1370,720,560,470,'#8fa5dc','#7689c6'))
  +L(2,monte(800,800,620,620,'#a48fd4','#8671bc')+[[330,330,1.3,'#e8453f','#ffd34d'],[1240,280,1.1,'#3fa86a','#fff'],[1470,430,.8,'#4a7fe0','#ffb0d0']].map(([x,y,k,f,g])=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="64" ry="72" fill="${f}"/><ellipse rx="26" ry="72" fill="${g}"/>${p('M-40 56L-18 104M40 56L18 104','none','stroke="#5a3318" stroke-width="4"')}${r(-20,102,40,28,'#a8683a',6)}</g>`).join('')+nube(330,560,1.9,'#fff',.8)+nube(980,520,1.9,'#fff',.75))
  +L(3,p('M-90 760Q360 640 820 740T1700 700V970H-90Z','#74b86a')+bander(-60,560,800,650,40,18)+bander(780,650,1680,560,40,18)+[120,1480,1590].map((x,i)=>p(`M${x-60} 790L${x} 610L${x+60} 790Z`,'#2f7a5a')+p(`M${x-48} 730L${x} 570L${x+48} 730Z`,'#3f9470')).join(''))
  +L(4,p('M-90 864Q800 810 1700 864V970H-90Z','#4c8f55')+rep(7,i=>flor([60,170,330,700,930,1330,1540][i],872+(i%2)*14,1.5,PA[i%6]))+gem(1440,870,.7,'#ffc93a')),
 // the dragon flight: over the clouds, with the islands far away
 sea:()=>cielo('#1f5fb8','#6fb8ee','#ffe6c8')+L(1,sol(1300,260,72)+est(24,140)+nube(60,120,1.5,'#fff',.7)+nube(840,90,1.4,'#fff',.7)+isla(240,380,120,'#8fd68a','#7f78b8',5)+castillo(240,376,.4)+isla(720,330,90,'#ffb0d6','#7f78b8',9)+farolillo(720,300,.45,'#ff5a6e')+isla(1080,430,130,'#9be07f','#7f78b8',13)+granja1(1080,424,.42))
  +L(2,nube(-80,500,2.6,'#fff',.75)+nube(560,540,2.2,'#fff',.7)+nube(1200,500,2.7,'#fff',.75)+vuela(1310,330,1,'purple',.9)+vuela(440,410,.8,'green',.95))
  +L(3,rep(8,i=>nube(-140+i*230,690+(i%2)*34,2.1,'#fff',.85)))
  +L(4,rep(9,i=>nube(-150+i*205,810+(i%3)*18,2,'#fff',.97))+r(-90,900,1790,80,'#fff')),
 // the crystal cave where the egg sleeps
 cueva:()=>cielo('#1a1145','#3a2380','#5e3aa6')+L(1,halo(800,430,760)+rep(9,i=>p(`M${-90+i*210} -60h210l-${70+(i*37)%50} ${170+(i*83)%170}Z`,'#2a1b62'))+est(60,520))
  +L(2,grupo(240,640,1.7,'#4aa8ff','#7f6be8')+grupo(1360,640,1.7,'#ff7ac0','#a05fe0')+grupo(520,600,1,'#4fd07a','#5fa0e0')+grupo(1080,600,1,'#ffc93a','#e08a5f'))
  +L(3,p('M-90 690Q800 610 1700 690V970H-90Z','#4a2f94')+halo(800,760,600)+`<ellipse cx="800" cy="800" rx="520" ry="70" fill="#7a55c8" opacity=".7"/>`)
  +L(4,p('M-90 970V-60H60Q-10 300 40 560T-10 970ZM1700 970V-60H1540Q1610 300 1560 560T1610 970Z','#150d38')+p('M-90 890Q800 850 1700 890V970H-90Z','#2a1b62')+gem(150,900,1.1,'#7fd0ff')+gem(1450,900,1.1,'#ff9fd0')),
 // the party in the sky when the baby dragon is born
 fiesta:()=>cielo('#4a2f9a','#d86aa8','#ffd08a')+L(1,rayos(800,480,18,'#fff')+est(60,260)+halo(800,480,820)+nube(100,150,1.7,'#ffe0ec',.7)+nube(1200,130,1.8,'#ffe0ec',.7))
  +L(2,isla(230,560,180,'#8fd68a','#7a5a9e',11)+castillo(230,554,.6)+isla(1370,570,190,'#9be07f','#7a5a9e',23)+granja1(1370,564,.64)+vuela(420,190,.9,'yellow')+vuela(1040,170,.9,'blue')+vuela(110,190,.7,'red')+vuela(1370,170,.7,'green'))
  +L(3,luces(-60,60,820,130,60,16)+luces(780,130,1680,60,60,16)+rep(8,i=>nube(-140+i*230,740+(i%2)*30,2,'#fff',.8))+papel(70,120,600,23))
  +L(4,rep(9,i=>nube(-150+i*205,830+(i%3)*16,1.9,'#fff',.95))+r(-90,910,1790,70,'#fff'))
}
})();
let escAct='';
function escena(k){if(k===escAct)return;escAct=k;document.body.dataset.esc=k;const d=document.createElement('div');d.className='capa';d.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${SC[k]()}</svg>`;const b=document.getElementById('bg'),v=[...b.children];b.append(d);setTimeout(()=>v.forEach(x=>x.remove()),700)}
// the lamp light follows the pointer a little and grows with every right answer
const suave=matchMedia('(prefers-reduced-motion:reduce)').matches;let cuadro=0;
if(!suave)addEventListener('pointermove',e=>{if(cuadro)return;cuadro=requestAnimationFrame(()=>{cuadro=0;const s=document.getElementById('bg').style;s.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));s.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3));const l=document.getElementById('luz').style;l.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`})},{passive:true});
function brilla(){const l=document.getElementById('luz2');l.classList.remove('on');void l.offsetWidth;l.classList.add('on')}
