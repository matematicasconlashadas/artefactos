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
 // spring: painted eggs, tulips, bunnies, fences and trees in blossom
 const hv=(x,y,k,i=0)=>{const f=PA[i%6],g=PA[(i+2)%6];return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="2" rx="34" ry="7" fill="#0b3a30" opacity=".22"/>${p('M0 -100C28 -100 42 -58 42 -36C42 -12 24 0 0 0C-24 0 -42 -12 -42 -36C-42 -58 -28 -100 0 -100Z',f)}${p('M-41 -46L-28 -56L-14 -44L0 -56L14 -44L28 -56L41 -46L42 -34L28 -42L14 -30L0 -42L-14 -30L-28 -42L-42 -34Z','#fffdf2')}${rep(3,q=>c(-18+q*18,-74,4.5,g)+c(-18+q*18,-16,4.5,g))}${p('M-24 -66Q-20 -84 -8 -91','none','stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"')}</g>`};
 const tul=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M0 0V-54','none','stroke="#2f8a4a" stroke-width="6"')}${p('M0 -4Q-26 -20 -24 -44Q-4 -30 0 -4Q4 -26 22 -36Q24 -14 0 -4Z','#3fa35a')}${p('M-20 -54V-92L-9 -76L0 -98L9 -76L20 -92V-54Q0 -34 -20 -54Z',f)}</g>`;
 const tulis=(n,y,h,s,k=1)=>{const q=az(s);return rep(n,i=>tul((q()*1720-60).toFixed(0),(y+q()*h).toFixed(0),(k*(.7+q()*.5)).toFixed(2),PA[Math.floor(q()*6)]))};
 const huevosE=(n,y,h,s,k=.6)=>{const q=az(s);return rep(n,i=>hv((i*1680/n-20+q()*70).toFixed(0),(y+q()*h).toFixed(0),(k*(.8+q()*.4)).toFixed(2),i))};
 const conE=(x,y,k,f,g=1)=>`<g transform="translate(${x} ${y}) scale(${k*g} ${k})">${c(-52,-28,18,'#fff')}<ellipse cx="-8" cy="-42" rx="50" ry="42" fill="${f}"/>${p('M22 -112C6 -150 8 -196 22 -198C38 -196 40 -150 34 -112Z',f)}${p('M42 -112C38 -150 50 -192 64 -190C78 -184 68 -140 54 -108Z',f)}${p('M24 -122C18 -150 18 -182 23 -184C30 -180 32 -150 30 -122Z','#ffb8cf')}<ellipse cx="42" cy="-90" rx="34" ry="29" fill="${f}"/>${c(54,-96,4.5,'#1d2350')}${c(74,-86,4.5,'#f08aac')}<ellipse cx="26" cy="-5" rx="26" ry="9" fill="${f}"/><ellipse cx="-26" cy="-5" rx="30" ry="10" fill="${f}"/></g>`;
 // ---------- sea, islands and boats ----------
 const olas=(y,f,w=100,a=14,e='')=>p(`M-90 ${y}q${w/4} ${-a} ${w/2} 0`+rep(Math.ceil(1800/w*2),()=>`t${w/2} 0`)+'V970H-90Z',f,e);
 const espuma=(n,y,h,s,f='#fff')=>{const q=az(s);return rep(n,()=>{const x=(q()*1680-40).toFixed(0),v=(y+q()*h).toFixed(0),w=20+q()*40;return p(`M${x} ${v}q${w/4} -8 ${w/2} 0t${w/2} 0`,'none',`stroke="${f}" stroke-width="4" stroke-linecap="round" opacity=".45"`)})};
 const palma=(x,y,k,g=1,a='#2f9a55',b='#1f7d48')=>`<g transform="translate(${x} ${y}) scale(${k*g} ${k})">${p('M-14 0Q-6 -110 34 -196L52 -190Q18 -104 18 0Z','#a8703c')}${rep(6,i=>p(`M${-10+i*7} ${-24-i*30}q14 6 28 2`,'none','stroke="#7d4f28" stroke-width="5"'))}${[[-120,-8,a],[-86,-70,b],[-10,-104,a],[74,-78,b],[122,-14,a],[90,46,b],[-76,50,b]].map(([u,v,f])=>p(`M44 -194Q${44+u*.4} ${-194+v-34} ${44+u} ${-194+v+34}Q${44+u*.5} ${-194+v*.6+14} 44 -194Z`,f)).join('')}${c(36,-184,11,'#7d4f28')}${c(56,-180,11,'#8f5c30')}</g>`;
 const isla=(x,y,k,f='#7cc46a',d='#f6dc9c')=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M-190 0Q-130 -46 0 -50T190 0Z',d)}${p('M-130 -26Q-90 -112 -10 -104Q50 -150 96 -78Q128 -62 140 -24Q0 -56 -130 -26Z',f)}<ellipse cy="4" rx="206" ry="12" fill="#fff" opacity=".5"/></g>`;
 const velero=(x,y,k,f='#e0452f',g=1)=>`<g transform="translate(${x} ${y}) scale(${k*g} ${k})">${p('M-8 -40V-330H8V-40Z','#7d4f28')}${p('M-16 -320Q-120 -220 -138 -84Q-70 -104 -16 -84Z','#fffaf0')}${p('M-16 -240Q-84 -200 -112 -160Q-124 -130 -134 -100Q-70 -118 -16 -100Z',f,'opacity=".9"')}${p('M18 -300Q112 -226 128 -92Q70 -108 18 -92Z','#fffaf0')}${p('M8 -352L66 -334L8 -314Z',f)}${p('M-170 -66H176Q160 24 96 28H-88Q-150 24 -170 -66Z','#a8622f')}${p('M-170 -66H176L170 -40H-164Z','#ffd34d')}${[-90,-30,30,90].map(a=>c(a,-12,13,'#ffe9a8','stroke="#6b3d1c" stroke-width="6"')).join('')}</g>`;
 const gaviota=(x,y,k)=>p(`M${x} ${y}q${14*k} ${-18*k} ${28*k} 0q${14*k} ${-18*k} ${28*k} 0`,'none',`stroke="#fff" stroke-width="${5*k}" stroke-linecap="round"`);
 const roca=(x,y,k,f,g)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M-90 0L-70 -56L-20 -84L34 -70L80 -30L94 0Z',f)}${p('M-20 -84L34 -70L20 -30L-34 -36Z',g)}</g>`;
 const cofre=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${halo(0,-70,190)}${p('M-86 -70Q-86 -120 0 -124T86 -70Z','#8a4b22')}${rep(9,i=>c(-64+i*16,-74-(i%3)*9,13,i%2?'#ffd23f':'#ffe58a'))}${r(-90,-70,180,70,'#a85f2c',6)}${r(-90,-70,180,12,'#ffd23f')}${r(-12,-70,24,70,'#ffd23f')}${c(0,-40,9,'#6b3d1c')}</g>`;
 const oro=(x,y,w,h,s)=>{const q=az(s);return p(`M${x} ${y}Q${x+w*.3} ${y-h*1.1} ${x+w*.5} ${y-h}T${x+w} ${y}Z`,'#e79a12')+rep(Math.round(w/7),()=>{const t=q(),u=1-Math.abs(t-.5)*2;return c((x+t*w).toFixed(0),(y-q()*h*u*.95).toFixed(0),(7+q()*6).toFixed(0),q()<.5?'#ffd23f':'#ffe58a','stroke="#c27c0a" stroke-width="2"')})};
 const gema=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M-26 -14L-14 -30H14L26 -14L0 20Z',f)}${p('M-26 -14H26L0 20ZM-10 -14L0 -30L10 -14','none','stroke="#fff" stroke-width="3" opacity=".6"')}</g>`;
 const caseta=(x,y,k,f,g)=>`<g transform="translate(${x} ${y}) scale(${k})">${r(-52,-116,104,116,'#fff8ea')}${[-52,-18,16].map(a=>r(a,-116,18,116,f)).join('')}${p('M-66 -108L0 -172L66 -108Z',g)}${r(-20,-70,40,70,'#7d4f28',4)}${c(12,-34,4,'#ffd23f')}</g>`;
 const faro=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${halo(0,-250,170)}${p('M-40 0L-26 -220H26L40 0Z','#fffaf2')}${p('M-37 -50L-33 -100H33L37 -50ZM-30 -150L-27 -200H27L30 -150Z','#e8576b')}${r(-34,-232,68,14,'#7d2f45',4)}${r(-20,-270,40,40,'#fff3b0',4)}${p('M-30 -268L0 -304L30 -268Z','#e8576b')}</g>`;
 const delfin=(x,y,k,g=1)=>`<g transform="translate(${x} ${y}) scale(${k*g} ${k})">${p('M-80 20Q-50 -66 34 -54Q66 -50 92 -22L66 -22Q40 -14 10 -18Q-34 -14 -56 26L-60 52L-78 34L-104 34Z','#4f86b8')}${p('M0 -56Q14 -84 34 -86Q26 -70 34 -52Z','#4f86b8')}${p('M66 -22Q34 -12 4 -18Q-20 -10 -40 6Q0 -34 66 -22Z','#d9ecf7')}${c(58,-36,4,'#14274a')}</g>`;
 const hoja=(x,y,k,g,f)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})">${p('M0 0Q-60 -90 0 -210Q60 -90 0 0Z',f)}${p('M0 -6V-190M0 -60L-24 -86M0 -60L24 -86M0 -110L-22 -136M0 -110L22 -136','none','stroke="#fff" stroke-width="4" opacity=".22"')}</g>`;
 const helecho=(x,y,k,f,g)=>[-64,-38,-14,12,36,62].map((a,i)=>hoja(x,y,k,a,i%2?f:g)).join('');
 const pata=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#c99a55" opacity=".6"><ellipse rx="16" ry="12"/><circle cx="-16" cy="-15" r="6"/><circle cx="-5" cy="-21" r="6"/><circle cx="7" cy="-21" r="6"/><circle cx="17" cy="-14" r="6"/></g>`;
 const papel=(n,y,h,s)=>{const q=az(s);return rep(n,i=>r((q()*1680-40).toFixed(0),(y+q()*h).toFixed(0),14,8,FI[i%6],2,`transform="rotate(${(q()*50-25).toFixed(0)} 800 300)"`))};
 return {
 // the bay with the four islands: start, places, pages
 home:()=>cielo('#1f9bd1','#7fd0ea','#fdf3cf')+L(1,sol(1180,190,62)+nube(120,120,1.7,'#fff',.95)+nube(560,70,1.2,'#fff',.85)+nube(1330,320,1.1,'#fff',.7)+gaviota(420,250,1)+gaviota(500,300,.7)+gaviota(980,120,.8)+olas(520,'#3db8cf',160,6))
  +L(2,isla(210,560,1,'#e59a5c')+caseta(170,480,.6,'#e8576b','#a8452a')+caseta(250,474,.6,'#4aa8ff','#24609a')+isla(620,540,.8,'#a97be0')+bander(530,420,720,430,20,8)+r(526,416,6,60,'#7d4f28')+r(716,426,6,60,'#7d4f28')+isla(1030,545,.85,'#4fae62')+palma(1000,474,.6)+palma(1060,480,.5,-1)+isla(1420,565,1,'#a8dc8c')+hv(1370,486,.8,1)+hv(1430,474,1,3)+hv(1490,488,.75,4)+olas(566,'#25a3c4',140,8)+espuma(16,585,60,7))
  +L(3,olas(660,'#1689b5',170,12)+velero(800,742,1.05)+olas(728,'#0f76a5',190,14)+espuma(18,750,60,19))
  +L(4,olas(810,'#0a5f8f',220,14)+p('M-90 970V800Q90 780 210 850T420 960V970ZM1690 970V790Q1500 780 1390 850T1180 960V970Z','#f6dc9c')+palma(70,850,1.35)+palma(1540,850,1.4,-1)+cofre(1400,896,.55)),
 // beach huts and family photos at sunset
 family:()=>cielo('#f2795a','#ffb37a','#ffe9b8')+L(1,sol(800,400,90)+nube(160,130,1.6,'#ffe1d0',.85)+nube(1180,90,1.5,'#ffe1d0',.8)+olas(520,'#f08a62',160,5)+rep(7,i=>r(690-i*16+(i%2)*20,540+i*18,220+i*20,6,'#fff3c4',3,'opacity=".6"')))
  +L(2,olas(610,'#d9694f',180,8)+isla(1440,600,.8,'#b5563c','#f0b070')+velero(300,640,.5,'#e0452f'))
  +L(3,p('M-90 700Q300 620 800 672T1700 640V970H-90Z','#f8d694')+[['#e8576b','#a8322f'],['#3fa6b8','#1f6e80'],['#ffb52e','#c06a12'],['#5aa96a','#2f7a45'],['#8f7bea','#5a45b0'],['#ff8f5a','#b8482a']].map(([a,b],i)=>caseta(120+i*270,716-(i%2)*18,1.25,a,b)).join('')+guirn(-60,300,820,360,60,(x,y,i)=>r(x-22,+y+4,44,54,'#fffaf0',4)+r(x-16,+y+10,32,32,PA[i%6],2),12)+guirn(780,360,1680,290,60,(x,y,i)=>r(x-22,+y+4,44,54,'#fffaf0',4)+r(x-16,+y+10,32,32,PA[(i+3)%6],2),12))
  +L(4,p('M-90 850Q500 800 1700 852V970H-90Z','#e9b96c')+palma(40,880,1.7,1,'#3f7a45','#2c5f38')+palma(1570,880,1.7,-1,'#3f7a45','#2c5f38')+rep(9,i=>c(180+i*150,876+(i%3)*8,7+(i%2)*4,'#fff3d6','opacity=".8"'))),
 // the island of the parade, at night
 carn:()=>cielo('#1c1147','#4b2382','#c2478f')+L(1,est(110,420)+c(1310,150,54,'#fff3c9')+halo(1310,150,220)+olas(560,'#3a1f78',170,6))
  +L(2,isla(260,600,1.2,'#5a2f9a','#8a4fb8')+isla(1340,600,1.2,'#5a2f9a','#8a4fb8')+rep(9,i=>r(330+i*110,430-(i*53)%90,86,330,['#7a3aa8','#a03a90','#5e35a0'][i%3],6)+rep(4,j=>r(346+i*110+(j%2)*32,460-(i*53)%90+Math.floor(j/2)*50,20,26,'#ffd977',3)))+luces(-60,150,820,220,80,16)+luces(780,220,1680,140,80,16))
  +L(3,p('M-90 690Q800 640 1700 690V970H-90Z','#7d3596')+halo(800,760,460)+bander(-60,300,800,350,60,18)+bander(780,350,1680,290,60,18)+[150,1450].map((x,i)=>farolillo(x,520,1.1,FI[i*3])).join('')+[330,1270].map((x,i)=>farolillo(x,580,.8,FI[i+1])).join('')+papel(60,80,560,23))
  +L(4,p('M-90 840Q800 790 1700 840V970H-90Z','#421a6b')+[190,1410].map(x=>r(x-62,770,124,96,'#e0452f',10)+`<ellipse cx="${x}" cy="770" rx="62" ry="18" fill="#fff6dc"/>`+rep(4,i=>p(`M${x-60+i*30} 782l15 78l15 -78`,'none','stroke="#ffd34d" stroke-width="5"'))).join('')+papel(46,846,90,31)),
 // a green jungle with a waterfall
 pets:()=>cielo('#4cc0c8','#a9e6c9','#f4f5bf')+L(1,sol(420,150,54)+p('M-90 470Q200 250 520 400T1080 330T1700 420V970H-90Z','#7fce9a')+p('M-90 560Q240 420 640 520T1700 480V970H-90Z','#5cba7f'))
  +L(2,roca(810,620,3.4,'#6f8f8a','#8aa8a0')+p('M740 372Q780 352 850 372L876 660H714Z','#d6f4fb')+rep(6,i=>p(`M${752+i*18} 380L${742+i*22} 650`,'none','stroke="#fff" stroke-width="5" opacity=".8"'))+rep(4,i=>palma([90,330,1240,1490][i],660,1.5,i%2?-1:1))+halo(795,660,200))
  +L(3,p('M-90 700Q400 640 800 690T1700 670V970H-90Z','#3f9e5c')+`<ellipse cx="800" cy="742" rx="430" ry="60" fill="#3fb6cf"/><ellipse cx="800" cy="736" rx="380" ry="44" fill="#6fd3e2"/>`+espuma(12,715,40,13)+helecho(30,840,1.1,'#2f8a4c','#3aa35a')+helecho(1570,840,1.1,'#2f8a4c','#3aa35a')+flor(420,800,1.6,'#ff7da8')+flor(1180,800,1.6,'#ffb52e'))
  +L(4,p('M-90 850Q500 810 1700 850V970H-90Z','#f0d28e')+rep(11,i=>pata(240+i*112,872+(i%2)*14,1)).replace(/^/,'')+helecho(-10,960,1.5,'#1b6e48','#247f52')+helecho(1610,960,1.5,'#1b6e48','#247f52')),
 // spring on the island of the rabbits, with a lighthouse
 easter:()=>cielo('#6cc3f0','#c3ecf7','#ffeef0')+L(1,sol(300,160,56)+nube(620,100,1.6,'#fff',.95)+nube(1010,190,1.1,'#fff',.8)+olas(500,'#6fcbe0',170,6)+isla(780,520,.5,'#b5e39a'))
  +L(2,olas(560,'#4db6d6',150,8)+espuma(12,575,40,9)+p('M860 700Q1120 470 1400 500T1700 540V970H860Z','#a8dc8c')+faro(1330,520,1.15)+p('M-90 560Q160 500 420 640T760 760V970H-90Z','#97d47e')+conE(180,600,.8,'#f7efe6')+conE(1130,610,.7,'#d8b594',-1))
  +L(3,p('M-90 710Q560 640 1700 712V970H-90Z','#6cbf5e')+tulis(44,740,60,31,1)+hv(90,780,1.4,4)+hv(1520,780,1.5,1)+hv(1430,800,1,2))
  +L(4,p('M-90 856Q600 806 1700 856V970H-90Z','#3f9648')+tulis(24,894,20,41,1.2)+huevosE(9,896,10,29,.75)+conE(1400,890,1,'#fff',-1)),
 // the open sea after the storm: the sun opens the clouds
 sea:()=>cielo('#17487e','#4f8fbd','#ffd9a0')+L(1,sol(1250,330,70)+nube(-20,60,2.4,'#2c5f94',.9)+nube(420,30,2.1,'#3a72a6',.85)+nube(820,110,1.5,'#c7ddec',.7)+gaviota(700,300,1)+gaviota(610,350,.7)+olas(500,'#2f86ad',170,8))
  +L(2,isla(1330,530,.9,'#c98a3e','#ffe0a0')+palma(1300,460,.7)+palma(1370,466,.6,-1)+halo(1330,490,180)+olas(570,'#1f77a3',180,14)+espuma(16,590,60,17))
  +L(3,delfin(260,650,1)+delfin(420,690,.8)+olas(690,'#14608f',210,20)+espuma(16,715,70,27))
  +L(4,olas(800,'#0d4a77',250,24)+espuma(14,830,60,37)+olas(880,'#0a3a62',280,20)),
 // the cave of the treasure
 cave:()=>cielo('#0a1c3d','#153a66','#2a5a7e')+L(1,p('M-90 -70H1700V970H-90Z','#12294f')+p('M520 -70Q440 260 560 520H1040Q1180 240 1080 -70Z','#5fb9d6')+c(830,170,60,'#fff6cf')+halo(830,170,300)+olas(430,'#2f86ad',120,6))
  +L(2,p('M-90 -70H640Q520 120 580 330T540 640L-90 700ZM1700 -70H1000Q1130 130 1060 330T1090 640L1700 700Z','#1b3a68')+rep(9,i=>p(`M${-40+i*200} -70h110l-55 ${150+(i*67)%130}Z`,'#0f2547'))+[220,1390].map(x=>halo(x,380,240)+r(x-8,390,16,120,'#7d4f28',4)+p(`M${x} 310Q${x+34} 360 ${x} 396Q${x-34} 360 ${x} 310Z`,'#ff9d2e')+p(`M${x} 340Q${x+16} 370 ${x} 392Q${x-16} 370 ${x} 340Z`,'#ffe58a')).join(''))
  +L(3,p('M-90 700Q800 610 1700 700V970H-90Z','#23477a')+halo(800,720,620)+oro(-60,800,520,150,5)+oro(1130,800,540,160,8)+oro(480,760,640,60,12)+[[180,690,1.3,'#e8355f'],[330,740,1,'#4aa8ff'],[1290,690,1.3,'#3fc48a'],[1470,730,1.1,'#c77bff'],[660,730,1,'#ff8f3f']].map(a=>gema(...a)).join(''))
  +L(4,oro(-120,960,760,120,21)+oro(960,960,780,130,33)+p('M-90 930H1700V970H-90Z','#0f2547')+roca(40,960,1.4,'#0f2547','#1b3a68')+roca(1570,960,1.5,'#0f2547','#1b3a68'))
}
})();
let escAct='';
function escena(k){if(k===escAct)return;escAct=k;document.body.dataset.esc=k;const d=document.createElement('div');d.className='capa';d.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${SC[k]()}</svg>`;const b=document.getElementById('bg'),v=[...b.children];b.append(d);setTimeout(()=>v.forEach(x=>x.remove()),700)}
// the lamp light follows the pointer a little and grows with every right answer
const suave=matchMedia('(prefers-reduced-motion:reduce)').matches;let cuadro=0;
if(!suave)addEventListener('pointermove',e=>{if(cuadro)return;cuadro=requestAnimationFrame(()=>{cuadro=0;const s=document.getElementById('bg').style;s.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));s.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3));const l=document.getElementById('luz').style;l.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`})},{passive:true});
function brilla(){const l=document.getElementById('luz2');l.classList.remove('on');void l.offsetWidth;l.classList.add('on')}
