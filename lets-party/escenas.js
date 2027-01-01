'use strict';
// ---------- full-screen scenes (fixed behind the game). Layers .l1 (far) to .l4 (near) move a little with the pointer ----------
const SC=(()=>{
 const p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,r=(x,y,w,h,f,q=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${e}/>`,c=(x,y,q,f,e='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
 const L=(k,s)=>`<g class="l${k}">${s}</g>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const az=s=>()=>(s=s*16807%2147483647)/2147483647;
 const cielo=(...a)=>`<defs><linearGradient id="cie" x1="0" y1="0" x2="0" y2="1">${a.map((x,i)=>`<stop offset="${i/(a.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient><radialGradient id="hal"><stop stop-color="#ffe2a0" stop-opacity=".95"/><stop offset=".25" stop-color="#ffc661" stop-opacity=".5"/><stop offset="1" stop-color="#ffab3d" stop-opacity="0"/></radialGradient></defs>`+r(-80,-60,1760,1020,'url(#cie)');
 const halo=(x,y,q)=>`<circle class="hal" cx="${x}" cy="${y}" r="${q}" fill="url(#hal)"/>`;
 const nube=(x,y,k,f,o=.8)=>`<path transform="translate(${x} ${y}) scale(${k})" opacity="${o}" d="M0 60Q-6 24 40 26Q58 -14 108 4Q140 -22 176 10Q222 8 220 44Q236 60 212 62H12Q0 66 0 60Z" fill="${f}"/>`;
 const arb=(x,y,k,a,b)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M-12 0Q-4 -60 -10 -90H12Q6 -50 16 0Z','#6b4636')}${c(-34,-112,44,a)}${c(34,-116,46,b)}${c(0,-150,50,a)}${p('M14 -198Q58 -176 78 -128Q60 -72 14 -92Q40 -140 14 -198Z',b)}</g>`;
 const est=(n,h)=>{const q=az(77);return rep(n,()=>c((q()*1700-50).toFixed(0),(q()*h).toFixed(0),(1+q()*2.6).toFixed(1),'#fff8dc',`opacity="${(.4+q()*.6).toFixed(2)}"`))};
 const guirn=(x,y,x2,y2,h,F,q=16)=>p(`M${x} ${y}Q${(x+x2)/2} ${(y+y2)/2+h*2} ${x2} ${y2}`,'none','stroke="#3a1c4a" stroke-width="4"')+rep(q-1,i=>{const t=(i+1)/q,a=(1-t)*(1-t)*x+2*t*(1-t)*(x+x2)/2+t*t*x2,b=(1-t)*(1-t)*y+2*t*(1-t)*((y+y2)/2+h*2)+t*t*y2;return F(a.toFixed(0),b.toFixed(0),i)});
 const FI=['#ff5a6e','#ffd34d','#3fc48a','#4aa8ff','#ff8f3f','#c77bff'];

 const bigben=(x,y,k,f,g,l='#fff2bd')=>`<g transform="translate(${x} ${y}) scale(${k})">${r(-34,-330,68,330,f)}${r(-42,-338,84,14,g)}${r(-40,-410,80,76,f)}${c(0,-372,28,l)}${p('M0 -372V-392M0 -372L14 -364','none',`stroke="${g}" stroke-width="5" stroke-linecap="round"`)}${p('M-46 -410H46L20 -464H-20Z',g)}${r(-16,-486,32,24,f)}${p('M-22 -486H22L0 -560Z',g)}${rep(3,i=>r(-24+i*19,-300,9,260,g,3,'opacity=".45"'))}</g>`;
 const flor=(x,y,k,f)=>p(`M${x} ${y+26*k}V${y}`,'none',`stroke="#2f7a3f" stroke-width="${4*k}"`)+rep(5,q=>c((x+Math.cos(q*1.257)*8*k).toFixed(1),(y+Math.sin(q*1.257)*8*k).toFixed(1),6*k,f))+c(x,y,5*k,'#fff1a8');
 const prado=(n,y,h,s)=>{const q=az(s);return rep(n,i=>flor(+(q()*1700-50).toFixed(0),+(y+q()*h).toFixed(0),.7+q()*.6,FI[i%6]))};
 const rayos=(x,y,n,f)=>rep(n,i=>{const a=i/n*6.283,b=a+.12;return p(`M${x} ${y}L${(x+1500*Math.cos(a)).toFixed(0)} ${(y+1500*Math.sin(a)).toFixed(0)}L${(x+1500*Math.cos(b)).toFixed(0)} ${(y+1500*Math.sin(b)).toFixed(0)}Z`,f,'opacity=".12"')});
 const sol=(x,y,q)=>rayos(x,y,16,'#fff')+halo(x,y,q*4.6)+c(x,y,q,'#fff6cf');
 const FR=['#e8432f','#ff9d2e','#8fc93a','#ffd34d','#ff8f3f','#c0341f'];
 const glb=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M0 60Q-10 90 4 120T-2 190','none','stroke="#fff" stroke-width="3" opacity=".8"')}${p('M0 -60C36 -60 54 -34 54 -6C54 28 26 48 8 54L13 64H-13L-8 54C-26 48 -54 28 -54 -6C-54 -34 -36 -60 0 -60Z',f)}${p('M-34 -12Q-32 -34 -14 -44','none','stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"')}</g>`;
 const ramo=(x,y,k)=>[[-60,0,0],[0,-50,1],[60,0,2],[-26,40,3],[34,44,4]].map(([a,b,i])=>glb(x+a*k,y+b*k,k,FI[i])).join('');
 const bander=(x,y,x2,y2,h,q=18)=>guirn(x,y,x2,y2,h,(a,b,i)=>p(`M${a-20} ${b}h40l-20 44Z`,FI[i%6]),q);
 const luces=(x,y,x2,y2,h,q=18)=>guirn(x,y,x2,y2,h,(a,b)=>halo(a,+b+14,52)+c(a,+b+12,9,'#fff6cf'),q);
 const farolillo=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${halo(0,0,130)}${p('M0 -120V-52','none','stroke="#3a2a4a" stroke-width="3"')}<ellipse rx="50" ry="44" fill="${f}"/>${[-26,0,26].map(a=>`<ellipse rx="${Math.abs(a)||8}" ry="44" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>`).join('')}${r(-20,-52,40,10,'#ffd34d',3)}${r(-20,42,40,10,'#ffd34d',3)}</g>`;
 const mesa=(x,y,w,f)=>r(x+30,y,18,130,'#8a5a3a')+r(x+w-48,y,18,130,'#8a5a3a')+p(`M${x} ${y-10}H${x+w}V${y+44}`+rep(Math.round(w/50),i=>`q${-w/Math.round(w/50)/2} 34 ${-w/Math.round(w/50)} 0`)+'Z',f)+r(x-8,y-18,w+16,16,'#fff',8);
 const cajon=(x,y,f,s)=>{const q=az(s);return rep(15,i=>c(x+18+(i%5)*31+q()*8,y-8-Math.floor(i/5)*17+q()*6,17,f))+r(x-4,y,172,56,'#b9783f',6)+r(x-4,y+16,172,6,'#8a5528')+r(x-4,y+38,172,6,'#8a5528')};
 const cohete=(x,y,q,f)=>halo(x,y,q*1.4)+rep(14,i=>{const a=i*6.283/14;return p(`M${(x+q*.35*Math.cos(a)).toFixed(0)} ${(y+q*.35*Math.sin(a)).toFixed(0)}L${(x+q*Math.cos(a)).toFixed(0)} ${(y+q*Math.sin(a)).toFixed(0)}`,'none',`stroke="${f}" stroke-width="5" stroke-linecap="round"`)+c((x+q*1.14*Math.cos(a)).toFixed(0),(y+q*1.14*Math.sin(a)).toFixed(0),5,'#fff6cf')});
 const aero=(x,y,k,f,g)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M0 -150C90 -150 120 -80 120 -40C120 20 60 60 34 90H-34C-60 60 -120 20 -120 -40C-120 -80 -90 -150 0 -150Z',f)}${p('M0 -150C40 -150 50 -80 50 -40C50 20 26 60 14 90H-14C-26 60 -50 20 -50 -40C-50 -80 -40 -150 0 -150Z',g)}${p('M-30 92L-20 124M30 92L20 124','none','stroke="#4a3426" stroke-width="4"')}${r(-24,122,48,34,'#a8693a',6)}</g>`;
 const sillaE=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${r(-34,-128,12,128,f,4)}${r(22,-62,12,62,f,4)}${r(-34,-70,68,16,f,6)}${r(-34,-128,12,20,'#fff',4,'opacity=".4"')}</g>`;
 const conf=(n,h,s)=>{const q=az(s);return rep(n,i=>{const x=(q()*1600).toFixed(0),y=(q()*h).toFixed(0);return r(x,y,12,7,FI[i%6],2,`transform="rotate(${(q()*180).toFixed(0)} ${x} ${y})" opacity=".8"`)})};
 return {
 // the school garden at the end of the school year, in the evening sun: start, places, pages
 home:()=>cielo('#2f7fb8','#7cc3d8','#ffd9a0','#ffb27a')+L(1,sol(1240,330,62)+nube(170,120,1.5,'#fff',.6)+nube(760,80,1.2,'#fff',.5)+aero(520,250,.55,'#ff5a6e','#ffd34d')+aero(1010,190,.4,'#8f5bd0','#fff4dc')+p('M-80 560Q300 450 760 540T1690 490V960H-80Z','#8fce93'))
  +L(2,r(1060,360,440,260,'#fff0d2',6)+p('M1030 372L1280 250L1530 372Z','#d8563f')+c(1280,322,24,'#fff4dc')+p('M1280 322V306M1280 322H1292','none','stroke="#5a3a2a" stroke-width="4"')+rep(4,i=>r(1090+i*104,410,64,70,'#ffe08a',6)+r(1086+i*104,482,72,8,'#d8b98a'))+r(1240,520,80,100,'#8a4a34',8)+p('M-80 610Q500 540 1000 600T1690 580V960H-80Z','#66b46c')+rep(6,i=>arb(-10+i*165,630-(i%3)*14,.9+(i%2)*.2,'#4f9f5a','#3f8a4c')))
  +L(3,p('M-80 700Q600 640 1690 690V960H-80Z','#4b9e58')+bander(-60,120,820,170,80)+bander(780,170,1680,110,80)+luces(-60,230,1680,230,90,20)+ramo(90,520,1)+ramo(1500,520,1))
  +L(4,p('M-80 850Q700 810 1690 852V960H-80Z','#2f7a44')+prado(44,862,30,57)+conf(46,520,91)),
 // a market shop with awnings, crates and lamps
 shop:()=>cielo('#ffce8f','#ffdfae','#ffeccb')+L(1,rep(20,i=>r(-80+i*88,-60,44,800,'#f6b873',0,'opacity=".35"')))
  +L(2,rep(3,j=>r(60,250+j*150,1480,16,'#9a6236',4)+rep(11,i=>{const x=90+i*132,k=(i+j*2)%5,y=250+j*150;return k<1?r(x,y-86,60,86,FI[(i+j)%6],8)+r(x+8,y-58,44,28,'#fff4dc',4):k<2?rep(3,q=>c(x+16+q*30,y-18,18,FR[(i+q)%6])):k<3?p(`M${x} ${y}V${y-62}q0 -14 14 -18v-22h28v22q14 4 14 18V${y}Z`,'#e9f6fb')+r(x+4,y-46,48,24,'#4aa8ff'):k<4?p(`M${x} ${y}L${x+70} ${y}V${y-22}L${x} ${y-56}Z`,'#ffcf3f')+c(x+24,y-16,7,'#e8a81f')+c(x+48,y-12,5,'#e8a81f'):r(x,y-70,70,70,'#c98f58',4)+r(x+10,y-52,50,20,'#fff4dc',3)}))+rep(5,i=>r(46+i*372,130,16,620,'#7f4d28')))
  +L(3,r(-80,690,1760,280,'#a8693a')+r(-80,676,1760,22,'#d9a066')+rep(8,i=>cajon(40+i*200,740,FR[i%6],31+i))+rep(14,i=>p(`M${-80+i*126} -60h126v150q-63 70 -126 0Z`,i%2?'#fff4dc':'#e2503a'))+rep(4,i=>p(`M${230+i*380} 90V190`,'none','stroke="#5a3a2a" stroke-width="5"')+halo(230+i*380,226,170)+p(`M${188+i*380} 226Q${190+i*380} 180 ${230+i*380} 180T${272+i*380} 226Z`,'#2f7a6a')+c(230+i*380,230,14,'#fff6cf')))
  +L(4,r(-80,856,1760,110,'#7f4d28')+r(-80,848,1760,12,'#d9a066')),
 // a bright kitchen
 kitchen:()=>cielo('#ffb9c4','#ffd3cf','#ffe9d6')+L(1,rep(12,j=>rep(22,i=>r(-80+i*80,-60+j*66,76,62,(i+j)%2?'#fff':'#ffd9dc',6,'opacity=".5"'))))
  +L(2,r(560,110,480,330,'#fff',16)+r(580,130,440,290,'#a5dcf0',8)+sol(880,230,34).replace(/opacity=".12"/g,'opacity="0"')+p('M580 360Q720 300 860 350T1020 330V420H580Z','#7cc67c')+r(794,130,12,290,'#fff')+r(540,436,520,18,'#d98a6a',6)+rep(2,s=>r(90+s*1080,300,340,16,'#c9705c',4)+rep(4,i=>s?p(`M${1190+i*82} 300v-54h56v54Z`,FI[i])+r(1186+i*82,238,64,12,'#fff4dc',4):p(`M${106+i*82} 262h60q0 38 -30 38t-30 -38Z`,FI[i+1])))+r(90,130,340,12,'#8a5a3a',4)+rep(4,i=>p(`M${130+i*84} 142v30`,'none','stroke="#8a5a3a" stroke-width="6"')+`<ellipse cx="${130+i*84}" cy="196" rx="30" ry="26" fill="${['#c98f58','#5a6a86','#d8563f','#8a9ab0'][i]}"/>`)+r(1170,130,340,12,'#8a5a3a',4)+rep(5,i=>p(`M${1200+i*68} 142q-16 40 0 60q16 -20 0 -60Z`,i%2?'#5bb166':'#ff8f3f')))
  +L(3,halo(800,90,360)+r(-80,640,1760,330,'#e07a62')+r(-80,620,1760,34,'#fff4e4',8)+rep(8,i=>r(-40+i*212,680,188,240,'#ee927a',12)+c(140+i*212,790,10,'#fff4e4'))+rep(3,i=>p(`M${120+i*70} 620v-60q0 -40 30 -40t30 40v60Z`,['#ffd34d','#3fc48a','#4aa8ff'][i])+r(136+i*70,506,28,16,'#fff4dc',4))+p('M1180 560H1420Q1410 626 1360 626H1240Q1190 626 1180 560Z','#4aa8ff')+rep(5,i=>c(1210+i*44,552-(i%2)*14,28,FR[i])))
  +L(4,r(-80,880,1760,90,'#a8444a')+rep(24,i=>r(-80+i*74,880,37,90,'#fff',0,'opacity=".22"'))+conf(24,420,19)),
 // a garden to run, hide, dance and sit down
 garden:()=>cielo('#46a6e0','#a5dcf0','#f4f6cc')+L(1,sol(300,160,58)+nube(620,90,1.4,'#fff',.85)+nube(1180,150,1.3,'#fff',.7)+p('M-80 520Q300 420 700 500T1690 450V960H-80Z','#a9dca0'))
  +L(2,p('M-80 600Q400 530 900 590T1690 560V960H-80Z','#7cc67c')+rep(10,i=>arb(-20+i*180,624-(i%3)*12,.8+(i%2)*.2,'#55a860','#469654'))+rep(22,i=>r(-70+i*80,610,16,90,'#fff4dc',6))+r(-80,630,1760,12,'#fff4dc')+r(-80,664,1760,12,'#fff4dc'))
  +L(3,p('M-80 690Q500 640 1000 684T1690 660V960H-80Z','#5bb166')+`<ellipse cx="800" cy="800" rx="560" ry="96" fill="#8fd694"/>`+rep(7,i=>sillaE(430+i*122,800+Math.sin(i/6*3.14)*30,1,FI[i%6]))+arb(110,800,2,'#3f9450','#338244')+arb(1500,800,2,'#3f9450','#338244')+bander(150,330,1470,330,110,24)+r(1300,730,80,110,'#24405a',10)+c(1340,762,16,'#8fb0c8')+c(1340,806,24,'#8fb0c8'))
  +L(4,p('M-80 880Q700 840 1690 884V960H-80Z','#368845')+rep(5,i=>c(1290+i*70,890,56,'#2f7a3f'))+prado(34,888,14,57)),
 // hot-air balloons over the world at sunset
 world:()=>cielo('#1f3f8f','#6a5ab8','#ff9d8a','#ffd9a0')+L(1,est(50,260)+halo(800,640,560)+nube(100,330,1.5,'#ffc9b8',.55)+nube(1150,280,1.6,'#ffc9b8',.5)+nube(620,200,1.1,'#ffc9b8',.45))
  +L(2,aero(230,280,1,'#d8293a','#fff4dc')+aero(620,190,.62,'#2f9f6a','#fff4dc')+aero(1330,250,1.05,'#2766cf','#ffd34d')+aero(990,160,.5,'#ff8f3f','#ffe9a8'))
  +L(3,c(800,1980,1400,'#2f86c9')+p('M-80 750Q120 640 330 640Q480 660 520 700Q380 780 200 830L-80 900Z','#5bb166')+p('M640 596Q820 560 960 600Q1000 660 880 690Q700 700 640 596Z','#6cc47a')+p('M1100 640Q1330 620 1690 800V960H1300Q1200 760 1100 640Z','#5bb166')+bigben(800,640,.44,'#d9b27a','#8a6a4a')+p('M130 700L170 640H190V620H210V600H270V620H290V640H310L350 700Z','#e0b070')+r(222,640,36,60,'#a8743a')+`<g transform="translate(1330 740)">${r(-34,-40,68,40,'#c9b8a0')}${p('M-20 -40L-12 -130H12L20 -40Z','#5fae9a')}${c(0,-142,13,'#5fae9a')}${p('M10 -120L30 -170','none','stroke="#5fae9a" stroke-width="9" stroke-linecap="round"')}${c(32,-178,8,'#ffd34d')}${p('M-16 -152l4 -14l6 10l6 -14l6 14l6 -10l4 14Z','#5fae9a')}</g>`)
  +L(4,rep(16,i=>p(`M${-60+i*110} -60h100v104l-17 16l-17 -16l-16 16l-17 -16l-16 16l-17 -16Z`,FI[i%6])+c(-10+i*110,8,15,'#fff','opacity=".45"'))+nube(-60,810,2.4,'#fff',.35)+nube(1150,830,2.4,'#fff',.35)),
 // the party, at night, with lanterns and fireworks
 play:()=>cielo('#0e2350','#1f4a86','#4a5aa8','#c87aa0')+L(1,est(90,420)+cohete(280,210,110,'#ff7da8')+cohete(1330,190,120,'#ffd34d')+cohete(840,130,80,'#4ad0e0')+p('M-80 600Q300 500 760 580T1690 540V960H-80Z','#1f5a5a'))
  +L(2,p('M-80 660Q500 590 1000 640T1690 620V960H-80Z','#1c4c46')+rep(10,i=>arb(-20+i*180,680-(i%3)*12,.95,'#2f7a5a','#276a4e'))+luces(-60,180,820,220,90,14)+luces(780,220,1680,170,90,14))
  +L(3,p('M-80 730Q600 690 1690 726V960H-80Z','#2a6a4a')+`<ellipse cx="800" cy="830" rx="620" ry="90" fill="#e6a35a"/><ellipse cx="800" cy="826" rx="580" ry="76" fill="#ffcf8a"/>`+rep(7,i=>farolillo(120+i*226,300+(i%2)*50,.9,FI[i%6]))+mesa(20,700,330,'#d8334f')+mesa(1250,700,330,'#2f86c9')+rep(6,i=>c(60+i*50,664,20,FR[i])+c(1290+i*50,664,20,FR[(i+2)%6]))+ramo(30,480,.9)+ramo(1570,480,.9))
  +L(4,conf(90,820,61))
}
})();
let escAct='';
function escena(k){if(k===escAct)return;escAct=k;document.body.dataset.esc=k;const d=document.createElement('div');d.className='capa';d.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${SC[k]()}</svg>`;const b=document.getElementById('bg'),v=[...b.children];b.append(d);setTimeout(()=>v.forEach(x=>x.remove()),700)}
// the lamp light follows the pointer a little and grows with every right answer
const suave=matchMedia('(prefers-reduced-motion:reduce)').matches;let cuadro=0;
if(!suave)addEventListener('pointermove',e=>{if(cuadro)return;cuadro=requestAnimationFrame(()=>{cuadro=0;const s=document.getElementById('bg').style;s.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));s.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3));const l=document.getElementById('luz').style;l.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`})},{passive:true});
function brilla(){const l=document.getElementById('luz2');l.classList.remove('on');void l.offsetWidth;l.classList.add('on')}
