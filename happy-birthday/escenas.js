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
 const star5=(x,y)=>p(`M${x} ${y-9}L${x+3} ${y-3}L${x+9} ${y}L${x+3} ${y+3}L${x} ${y+9}L${x-3} ${y+3}L${x-9} ${y}L${x-3} ${y-3}Z`,'#fff','opacity=".1"');
 const tar=(x,y,k,f,g,q=0)=>`<g transform="translate(${x} ${y}) scale(${k})">${r(-46,-6,92,8,'#fff',4)}${r(-6,2,12,20,'#fff')}${r(-26,20,52,8,'#fff',4)}${r(-38,-50,76,46,f,8)}${p('M-38 -34V-42Q-38 -52 -28 -52H28Q38 -52 38 -42V-34Q30 -20 22 -34Q12 -18 2 -34Q-8 -20 -18 -34Q-28 -20 -38 -34Z',g)}${rep(q,i=>r(-14+i*14-(q-1)*2,-74,5,22,FI[i%6])+c(-11.5+i*14-(q-1)*2,-80,5,'#ffe27a'))}</g>`;
 const caja=(x,y,w,h,f,g)=>r(x,y-h,w,h,f,6)+r(x-4,y-h,w+8,h*.24,f,5)+r(x-4,y-h+h*.2,w+8,4,'#0002')+r(x+w*.42,y-h,w*.16,h,g)+p(`M${x+w/2} ${y-h}q${-w*.4} ${-h*.42} ${-w*.34} ${-h*.08}q${w*.1} ${h*.1} ${w*.34} ${h*.08}q${w*.4} ${-h*.42} ${w*.34} ${-h*.08}q${-w*.1} ${h*.1} ${-w*.34} ${h*.08}Z`,g);
 const casa=(x,y,f,d,i)=>`<g transform="translate(${x} ${y})">${r(0,-330,216,330,f)}${rep(9,j=>r(0,-300+j*34,216,3,'#000',0,'opacity=".08"'))}${p('M-6 -330L108 -430L222 -330Z','#4a3550')}${r(150,-440,34,70,d)}${r(146,-448,42,12,'#4a3550')}${[[26,-296],[126,-296],[26,-178]].map(([u,v],j)=>r(u-6,v-6,76,96,'#fff5e2',4)+r(u,v,64,84,(i+j)%4?'#ffd98a':'#7a6aa0',2)+p(`M${u+32} ${v}V${v+84}M${u} ${v+42}H${u+64}`,'none','stroke="#fff5e2" stroke-width="5"')).join('')}${r(124,-150,72,150,'#fff5e2',6)}${r(132,-140,56,140,FI[i%6],4)}${c(178,-66,5,'#ffe27a')}${r(142,-128,36,30,'#ffe9b0',4)}</g>`;
 const farol=(x,y)=>halo(x,y-250,150)+r(x-5,y-230,10,230,'#2c2140',4)+p(`M${x-20} ${y-232}L${x-26} ${y-276}H${x+26}L${x+20} ${y-232}Z`,'#fff2b8')+p(`M${x-32} ${y-276}H${x+32}L${x} ${y-304}Z`,'#2c2140');
 return {
 // a street with birthday flags in the evening: start, places, pages
 home:()=>cielo('#3a2a78','#8a4fa8','#ff9a8f','#ffd49a')+L(1,est(40,240)+sol(300,430,60)+nube(520,130,1.4,'#ffc2cf',.6)+nube(1120,90,1.6,'#ffc2cf',.55)+aero(860,230,.5,'#ff5a6e','#ffd34d')+bigben(1130,640,.75,'#8a6a94','#6a4a7a'))
  +L(2,p('M-80 640Q500 590 1690 640V960H-80Z','#8a5f8e')+rep(8,i=>casa(-90+i*222,720,['#c4614e','#d98a5a','#a8506a','#c97a4a'][i%4],'#7a3f4a',i)))
  +L(3,r(-80,718,1760,40,'#cdb9c9')+r(-80,756,1760,210,'#5d4a72')+rep(9,i=>r(-60+i*200,846,110,10,'#fff',4,'opacity=".35"'))+bander(-60,330,800,390,90,20)+bander(780,390,1680,320,90,20)+farol(170,770)+farol(800,770)+farol(1430,770))
  +L(4,ramo(60,560,1.15)+ramo(1540,560,1.15)+conf(50,560,91)),
 // a cake shop: shelves, lamps and a glass counter
 shop:()=>cielo('#f7a8bd','#ffc9d2','#ffe3dc')+L(1,rep(20,i=>r(-80+i*88,-60,44,800,'#fff',0,'opacity=".28"')))
  +L(2,rep(3,j=>r(60,236+j*140,1480,14,'#b8687a',4)+rep(10,i=>(i+j)%4===3?p(`M${110+i*146} ${236+j*140}v-50q0 -20 26 -20t26 20v50Z`,'#e9f6fb')+rep(3,q=>c(122+i*146+q*14,222+j*140-(q%2)*14,8,FI[(i+q)%6])):tar(136+i*146,208+j*140,1,FI[(i*2+j)%6],i%2?'#fff4dc':'#ffe0ec',(i+j)%3?0:3)))+rep(5,i=>r(46+i*372,110,14,560,'#9a4f64')))
  +L(3,rep(14,i=>p(`M${-80+i*126} -60h126v140q-63 66 -126 0Z`,i%2?'#fff4dc':'#e0507e'))+rep(4,i=>p(`M${230+i*380} 80V176`,'none','stroke="#6a3148" stroke-width="5"')+halo(230+i*380,214,180)+p(`M${188+i*380} 212Q${190+i*380} 166 ${230+i*380} 166T${272+i*380} 212Z`,'#8f5bd0')+c(230+i*380,216,14,'#fff6cf'))
   +r(-80,660,1760,150,'#d9f1fb',0,'opacity=".62"')+rep(11,i=>tar(-10+i*164,776,1.2,FI[(i+2)%6],'#fff4dc',i%2?0:2))+r(-80,640,1760,24,'#fff')+r(-80,804,1760,160,'#b8506f')+rep(12,i=>r(-60+i*150,822,130,110,'#c9688a',10)))
  +L(4,r(-80,884,1760,90,'#7c2f4c')+conf(22,420,19)),
 // a desk to make cards, in front of a big window
 studio:()=>cielo('#8a5a34','#b67c48','#d9a268')+L(1,rep(20,i=>r(-80+i*88,-60,4,900,'#5a3418',0,'opacity=".25"')))
  +L(2,r(420,90,760,440,'#fff3dc',14)+r(440,110,720,400,'#ffc58a',6)+sol(980,330,44)+p('M440 430Q640 350 860 410T1160 380V510H440Z','#a56a86')+rep(6,i=>arb(470+i*136,500,.5,'#7a5a84','#6a4a74'))+r(794,110,12,400,'#fff3dc')+r(440,300,720,10,'#fff3dc')+r(396,526,808,20,'#fff3dc',6)
   +guirn(-60,120,400,170,40,(x,y,i)=>`<g transform="translate(${x} ${y}) rotate(${i%2?5:-5})">${r(-22,0,44,58,FI[i%6],4)}${r(-15,8,30,42,'#fffdf6',3)}${c(0,28,8,FI[(i+2)%6])}</g>`,7)+guirn(1200,170,1660,120,40,(x,y,i)=>`<g transform="translate(${x} ${y}) rotate(${i%2?5:-5})">${r(-22,0,44,58,FI[(i+3)%6],4)}${r(-15,8,30,42,'#fffdf6',3)}${c(0,28,8,FI[i%6])}</g>`,7)
   +[0,1].map(q=>r(q?1240:40,430,320,14,'#6b3f1e',4)+rep(5,i=>r((q?1256:56)+i*60,350,46,80,FI[(i+q*2)%6],8)+r((q?1256:56)+i*60,366,46,12,'#fff',0,'opacity=".6"'))).join(''))
  +L(3,halo(300,560,300)+halo(1330,560,260)+r(-80,680,1760,290,'#8a5228')+r(-80,664,1760,26,'#c98a4e')+rep(6,i=>p(`M${120+i*18} 664L${112+i*20} 560L${124+i*20} 540L${132+i*20} 562Z`,FI[i]))+p('M104 590H250L238 672H116Z','#4aa8ff')+p('M1330 664V600L1270 540','none','stroke="#3d2412" stroke-width="12" stroke-linecap="round"')+p('M1214 566L1292 500L1324 556Q1280 610 1214 566Z','#e0507e')+r(1290,650,90,16,'#3d2412',8)+rep(4,i=>c(1440+i*44,644-(i%2)*8,20,FI[i+1])))
  +L(4,r(-80,868,1760,100,'#5e3516')+rep(7,i=>`<g transform="translate(${60+i*250} ${862+(i%2)*12}) rotate(${i%2?-8:9})">${r(-52,-34,104,68,FI[i%6],6)}${r(-42,-24,84,48,'#fffdf6',4)}</g>`)+conf(30,360,27)),
 // a present shop: boxes on the shelves and little lights
 gifts:()=>cielo('#0f4f5e','#1c7480','#49a5a2')+L(1,rep(12,j=>rep(12,i=>c(-40+i*150+(j%2)*75,-20+j*80,7,'#fff','opacity=".12"'))))
  +L(2,rep(3,j=>r(40,262+j*150,1520,16,'#0b3843',4)+rep(11,i=>{const w=66+((i*7+j*5)%4)*14,h=58+((i*5+j*3)%4)*16;return caja(72+i*136,262+j*150,w,h,FI[(i+j*2)%6],(i+j)%2?'#fff4dc':'#ffd34d')}))+rep(4,i=>r(30+i*510,120,16,560,'#0b3843')))
  +L(3,luces(-60,70,820,90,70,18)+luces(780,90,1680,70,70,18)+halo(400,240,300)+halo(1200,240,300)+r(-80,700,1760,270,'#123f4d')+r(-80,684,1760,24,'#e6b45a')+caja(70,684,150,130,'#e0507e','#ffd34d')+caja(238,684,96,84,'#8f5bd0','#fff4dc')+caja(1270,684,110,96,'#ff8f3f','#fff4dc')+caja(1396,684,150,140,'#4aa8ff','#ffd34d')+rep(9,i=>r(-60+i*190,730,170,120,'#1a5665',12)))
  +L(4,r(-80,880,1760,90,'#0a2c37')+conf(34,460,33)),
 // the living room of a house in the evening
 house:()=>cielo('#3d2f86','#6a4bb0','#a873c4')+L(1,rep(12,j=>rep(11,i=>star5(-30+i*160+(j%2)*80,10+j*76))))
  +L(2,r(130,130,330,330,'#fff3dc',12)+r(148,148,294,294,'#141c4e',4)+`<g>${rep(18,i=>c(160+(i*83)%270,160+(i*57)%240,2.4,'#fff'))}</g>`+c(380,210,30,'#fff2c4')+r(290,148,10,294,'#fff3dc')+r(148,290,294,10,'#fff3dc')+p('M100 110H200Q190 330 110 480H100Z','#e0507e')+p('M490 110H390Q400 330 480 480H490Z','#e0507e')+r(90,100,410,20,'#7a3f1e',8)
   +r(1080,330,420,330,'#8a4636',8)+rep(8,j=>rep(6,i=>r(1084+i*70+(j%2)*20,336+j*40,60,32,'#a35a46',3)))+r(1050,310,480,30,'#fff3dc',6)+p('M1170 660V480Q1290 400 1410 480V660Z','#2a1420')+halo(1290,600,230)+p('M1230 654Q1220 580 1270 540Q1280 580 1296 520Q1340 570 1350 610Q1356 650 1330 656Z','#ff8f3f')+p('M1260 656Q1256 610 1290 580Q1326 620 1312 656Z','#ffe27a')+rep(4,i=>`<g transform="translate(${1110+i*110} 310)">${r(-24,-58,48,58,FI[i],4)}${r(-16,-50,32,42,'#fffdf6',3)}${c(0,-30,8,FI[(i+3)%6])}</g>`))
  +L(3,r(-80,690,1760,280,'#7a4a86')+r(-80,676,1760,20,'#fff3dc')+bander(-60,60,820,110,90,22)+bander(780,110,1680,60,90,22)+`<ellipse cx="800" cy="830" rx="640" ry="86" fill="#c98ad0"/><ellipse cx="800" cy="828" rx="580" ry="70" fill="#e6b4e0"/>`+ramo(560,420,1)+ramo(1000,430,.9))
  +L(4,conf(56,860,61)),
 // the birthday at night, in the garden, with lanterns and the light of the candles
 play:()=>cielo('#150f3f','#3a1f6e','#7a3a94','#e07a9a')+L(1,est(110,460)+cohete(260,200,110,'#ffd34d')+cohete(1360,180,120,'#ff7da8')+p('M-80 610Q300 510 760 590T1690 550V960H-80Z','#3a2468'))
  +L(2,p('M-80 670Q500 600 1000 650T1690 630V960H-80Z','#2e1d58')+rep(10,i=>arb(-20+i*180,690-(i%3)*12,.95,'#4a3580','#3f2c72'))+luces(-60,150,820,190,90,16)+luces(780,190,1680,140,90,16))
  +L(3,p('M-80 740Q600 700 1690 736V960H-80Z','#46307a')+halo(800,760,620)+`<ellipse cx="800" cy="840" rx="640" ry="84" fill="#c96aa0"/><ellipse cx="800" cy="836" rx="600" ry="70" fill="#f2a5c4"/>`+rep(7,i=>farolillo(110+i*230,290+(i%2)*46,.9,FI[i%6]))+ramo(60,520,1.1)+ramo(1540,520,1.1))
  +L(4,rep(12,i=>halo(30+i*140,880,54)+r(22+i*140,884,16,40,FI[i%6],4)+p(`M${30+i*140} 852q12 18 0 30q-12 -12 0 -30Z`,'#ffe27a'))+conf(60,760,43))
}
})();
let escAct='';
function escena(k){if(k===escAct)return;escAct=k;document.body.dataset.esc=k;const d=document.createElement('div');d.className='capa';d.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${SC[k]()}</svg>`;const b=document.getElementById('bg'),v=[...b.children];b.append(d);setTimeout(()=>v.forEach(x=>x.remove()),700)}
// the lamp light follows the pointer a little and grows with every right answer
const suave=matchMedia('(prefers-reduced-motion:reduce)').matches;let cuadro=0;
if(!suave)addEventListener('pointermove',e=>{if(cuadro)return;cuadro=requestAnimationFrame(()=>{cuadro=0;const s=document.getElementById('bg').style;s.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));s.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3));const l=document.getElementById('luz').style;l.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`})},{passive:true});
function brilla(){const l=document.getElementById('luz2');l.classList.remove('on');void l.offsetWidth;l.classList.add('on')}
