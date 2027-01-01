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
 const PA=['#ff6b6b','#ffd34d','#58c27d','#5aa9f0','#ff9fc4','#a97be0'];
 // spring: painted eggs, tulips, bunnies, fences and trees in blossom
 const hv=(x,y,k,i=0)=>{const f=PA[i%6],g=PA[(i+2)%6];return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="2" rx="34" ry="7" fill="#0b3a30" opacity=".22"/>${p('M0 -100C28 -100 42 -58 42 -36C42 -12 24 0 0 0C-24 0 -42 -12 -42 -36C-42 -58 -28 -100 0 -100Z',f)}${p('M-41 -46L-28 -56L-14 -44L0 -56L14 -44L28 -56L41 -46L42 -34L28 -42L14 -30L0 -42L-14 -30L-28 -42L-42 -34Z','#fffdf2')}${rep(3,q=>c(-18+q*18,-74,4.5,g)+c(-18+q*18,-16,4.5,g))}${p('M-24 -66Q-20 -84 -8 -91','none','stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"')}</g>`};
 const tul=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M0 0V-54','none','stroke="#2f8a4a" stroke-width="6"')}${p('M0 -4Q-26 -20 -24 -44Q-4 -30 0 -4Q4 -26 22 -36Q24 -14 0 -4Z','#3fa35a')}${p('M-20 -54V-92L-9 -76L0 -98L9 -76L20 -92V-54Q0 -34 -20 -54Z',f)}</g>`;
 const tulis=(n,y,h,s,k=1)=>{const q=az(s);return rep(n,i=>tul((q()*1720-60).toFixed(0),(y+q()*h).toFixed(0),(k*(.7+q()*.5)).toFixed(2),PA[Math.floor(q()*6)]))};
 const huevosE=(n,y,h,s,k=.6)=>{const q=az(s);return rep(n,i=>hv((i*1680/n-20+q()*70).toFixed(0),(y+q()*h).toFixed(0),(k*(.8+q()*.4)).toFixed(2),i))};
 const conE=(x,y,k,f,g=1)=>`<g transform="translate(${x} ${y}) scale(${k*g} ${k})">${c(-52,-28,18,'#fff')}<ellipse cx="-8" cy="-42" rx="50" ry="42" fill="${f}"/>${p('M22 -112C6 -150 8 -196 22 -198C38 -196 40 -150 34 -112Z',f)}${p('M42 -112C38 -150 50 -192 64 -190C78 -184 68 -140 54 -108Z',f)}${p('M24 -122C18 -150 18 -182 23 -184C30 -180 32 -150 30 -122Z','#ffb8cf')}<ellipse cx="42" cy="-90" rx="34" ry="29" fill="${f}"/>${c(54,-96,4.5,'#1d2350')}${c(74,-86,4.5,'#f08aac')}<ellipse cx="26" cy="-5" rx="26" ry="9" fill="${f}"/><ellipse cx="-26" cy="-5" rx="30" ry="10" fill="${f}"/></g>`;
 const valla=(y,n,f='#fffdf4')=>r(-80,y-62,1760,12,f)+r(-80,y-28,1760,12,f)+rep(n,i=>p(`M${-70+i*1740/n} ${y}v-84l16 -20l16 20v84Z`,f)+r(-70+i*1740/n+26,y-84,6,84,'#0b3a30',0,'opacity=".08"'));
 const flori=(x,y,k)=>arb(x,y,k,'#ffc4da','#ff9fc0')+rep(9,i=>c(x+((i*47)%150-72)*k,y-(90+(i*31)%96)*k,6*k,'#fff'));
 const seto=(x,y,k,f,g)=>`<g transform="translate(${x} ${y}) scale(${k})">${c(-60,-40,52,f)}${c(0,-66,66,g)}${c(64,-40,54,f)}${r(-108,-40,222,44,f,20)}${rep(6,i=>c(-70+i*28,-50-(i%3)*24,6,i%2?'#fff':'#ffd34d'))}</g>`;
 const mari=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k}) rotate(-14)">${p('M0 0C-30 -34 -50 -14 -34 6C-46 26 -14 30 0 4C14 30 46 26 34 6C50 -14 30 -34 0 0Z',f)}${r(-3,-10,6,28,'#3a2a4a',3)}</g>`;
 const bote=(x,y,f)=>r(x-26,y-60,52,60,'#eef6f8',6)+r(x-26,y-60,52,30,f,6)+p(`M${x+12} ${y-34}v16q6 8 8 -2v-14Z`,f)+r(x-30,y-68,60,10,'#c8d6dc',4);
 return {
 // a green village on an Easter morning: start, places, pages
 home:()=>cielo('#5cb8ea','#a5dcf5','#fff0c9')+L(1,sol(1270,200,64)+nube(150,110,1.5,'#fff',.9)+nube(620,70,1.2,'#fff',.8)+nube(960,240,1,'#fff',.7)+p('M-80 560Q240 380 640 530T1690 450V960H-80Z','#a8dc8c'))
  +L(2,p('M-80 640Q420 510 900 640T1690 590V960H-80Z','#84cc70')+rep(4,i=>flori(90+i*470,640-(i%2)*26,1.15))+r(690,480,190,140,'#fff6e2')+p('M670 490L785 400L900 490Z','#d9694a')+r(760,550,50,70,'#8a5a3a',6)+r(704,520,38,38,'#a9dcf5',4)+r(828,520,38,38,'#a9dcf5',4))
  +L(3,p('M-80 730Q520 640 1000 730T1690 700V960H-80Z','#5fb457')+valla(772,24)+bander(-60,250,800,320,80,18)+bander(780,320,1680,240,80,18)+conE(190,850,1,'#f7efe6')+conE(1420,850,1,'#d8b594',-1))
  +L(4,p('M-80 850Q600 790 1690 846V960H-80Z','#3f9648')+tulis(26,880,30,17,1.1)+huevosE(12,884,18,23,.75)+mari(420,470,1,'#ffb347')+mari(1130,420,.9,'#ff9fc4')),
 // the bunnies' garden: burrows in the hill and tulips
 garden:()=>cielo('#8fd3f2','#c9edf7','#fff7d6')+L(1,sol(260,170,56)+nube(560,90,1.5,'#fff',.9)+nube(1200,140,1.2,'#fff',.8)+p('M-80 420Q300 260 760 400T1690 330V960H-80Z','#b5e39a'))
  +L(2,p('M-80 560Q380 380 860 540T1690 470V960H-80Z','#8dd077')+rep(3,i=>`<ellipse cx="${310+i*500}" cy="${560-(i%2)*10}" rx="92" ry="66" fill="#8a5a3a"/><ellipse cx="${310+i*500}" cy="${570-(i%2)*10}" rx="72" ry="54" fill="#3a2418"/>`+conE(300+i*500,612-(i%2)*10,.62,['#f7efe6','#d8b594','#c9ced6'][i],i%2?-1:1))+flori(80,560,1.2)+flori(1530,520,1.3))
  +L(3,p('M-80 660Q600 590 1690 650V960H-80Z','#6cbf5e')+tulis(40,700,60,31,1)+valla(800,22))
  +L(4,p('M-80 850Q600 800 1690 850V960H-80Z','#3f9648')+tulis(22,890,20,41,1.2)+huevosE(8,892,10,29,.7)+mari(700,330,1,'#ff9fc4')+mari(1010,250,.8,'#ffd34d')),
 // a studio to paint eggs: shelves with eggs, a big window and pots of paint
 studio:()=>cielo('#f6b27a','#ffd2a0','#ffe9c8')+L(1,rep(14,i=>r(-80+i*128,-60,64,900,'#fff',0,'opacity=".16"')))
  +L(2,r(500,80,600,400,'#fffaf0',14)+r(518,98,564,364,'#a9def5',6)+sol(960,190,40)+p('M518 380Q700 300 860 360T1082 330V462H518Z','#8fd077')+flori(640,440,.7)+r(794,98,12,364,'#fffaf0')+r(518,270,564,10,'#fffaf0')+r(476,476,648,20,'#fffaf0',6)
   +[0,1].map(q=>rep(3,j=>r(q?1160:30,220+j*140,410,16,'#a8622f',4)+rep(6,i=>hv((q?1200:70)+i*66,220+j*140,.72,i+j*2+q)))).join('')+guirn(-60,40,820,60,50,(x,y,i)=>hv(x,+y+62,.56,i),12)+guirn(780,60,1680,40,50,(x,y,i)=>hv(x,+y+62,.56,i+3),12))
  +L(3,halo(800,620,420)+r(-80,690,1760,280,'#b56b36')+r(-80,672,1760,26,'#e8a564')+rep(6,i=>bote(120+i*78,672,PA[i]))+rep(5,i=>hv(1130+i*92,676,1,i+1))+rep(5,i=>r(640+i*20,570+(i%2)*14,8,100,'#c98a4e',3)+p(`M${638+i*20} ${572+(i%2)*14}q6 -40 12 0Z`,PA[i]))+p('M622 610H752L740 676H634Z','#5aa9f0'))
  +L(4,r(-80,866,1760,100,'#7d4520')+rep(26,i=>c(-20+i*66,888+(i%4)*14,8+(i%3)*5,PA[i%6],'opacity=".85"'))+huevosE(7,894,6,37,.7)),
 // the craft table: paper ears, scissors, crayons
 craft:()=>cielo('#8e6bc4','#c39ae0','#f5cfe6')+L(1,rep(9,j=>rep(13,i=>c(-30+i*136+(j%2)*68,20+j*76,9,'#fff','opacity=".16"'))))
  +L(2,r(180,110,1240,430,'#8a5a3a',14)+r(200,130,1200,390,'#d9b27c',6)+rep(5,i=>{const x=320+i*240,f=PA[(i*2+1)%6];return r(x-86,170,172,200,'#fffdf6',6)+`<g transform="translate(${x} 330) scale(.9)">${p('M-34 0C-58 -46 -46 -110 -26 -112C-6 -108 -4 -46 -14 0ZM34 0C58 -46 46 -110 26 -112C6 -108 4 -46 14 0Z',f)}${p('M-66 26Q0 -34 66 26L60 44Q0 -10 -60 44Z',f)}</g>`+c(x,176,8,'#e0507e')})+rep(8,i=>hv(270+i*150,496,.72,i+1))+bander(-60,30,820,60,60,20)+bander(780,60,1680,30,60,20))
  +L(3,halo(420,600,300)+halo(1240,600,300)+r(-80,680,1760,290,'#d98f5a')+r(-80,664,1760,24,'#f6bf8a')+p('M150 590H300L288 672H162Z','#5aa9f0')+rep(6,i=>p(`M${164+i*20} 592L${158+i*21} 512L${168+i*21} 490L${178+i*21} 514L${184+i*20} 592Z`,PA[i]))+conE(1420,676,1,'#fff')+hv(1290,676,1,3)+hv(1200,676,.85,0))
  +L(4,r(-80,862,1760,110,'#9a5a34')+rep(9,i=>`<g transform="translate(${20+i*200} ${880+(i%2)*10}) rotate(${i%2?-9:11})">${r(-56,-30,112,62,PA[i%6],5)}${p('M-30 20C-40 -4 -34 -26 -26 -26C-18 -24 -16 -4 -20 20ZM10 20C0 -4 6 -26 14 -26C22 -24 24 -4 20 20Z','#fffdf6','opacity=".85"')}</g>`)),
 // the park of the egg hunt: big trees, a path and light between the leaves
 park:()=>cielo('#5fc0c9','#a8e2d2','#f3f6c4')+L(1,sol(800,150,60)+p('M-80 460Q400 340 860 450T1690 400V960H-80Z','#9bd7a0')+rep(11,i=>arb(-30+i*166,500-(i%3)*18,.9,'#7cc48c','#6bb87e')))
  +L(2,p('M-80 580Q500 480 1000 570T1690 530V960H-80Z','#78c56a')+p('M640 960Q600 800 800 730T850 600L880 590Q960 760 800 960Z','#f2dfb0')+rep(7,i=>i%2?flori(60+i*250,610,1.35):arb(60+i*250,620,1.5,'#4fa85a','#459a50')))
  +L(3,p('M-80 740Q340 670 640 760V960H-80ZM960 760Q1300 670 1690 730V960H960Z','#58ae52')+rep(4,i=>seto([60,330,1240,1540][i],800-(i%3)*16,1.25,'#2f8a4a','#3a9a54'))+hv(180,806,.9,0)+hv(440,812,.8,4)+hv(1130,812,.85,3)+hv(1400,806,.9,1)+conE(560,840,.8,'#f7efe6')+conE(1050,846,.75,'#c9ced6',-1))
  +L(4,p('M-80 862Q600 820 1690 862V960H-80Z','#2f7f3f')+tulis(20,892,18,53,1.2)+huevosE(6,896,8,59,.75)+mari(300,400,1,'#ffd34d')+mari(1290,360,1.1,'#ff9fc4')),
 // the last day before the holidays, with the light of the evening
 play:()=>cielo('#3f7fc0','#f59a8a','#ffd08a')+L(1,sol(800,470,80)+nube(200,150,1.6,'#ffd9d0',.8)+nube(1150,120,1.5,'#ffd9d0',.75)+p('M-80 560Q400 450 820 550T1690 500V960H-80Z','#8fb870'))
  +L(2,p('M-80 650Q420 560 900 650T1690 610V960H-80Z','#6aa65c')+rep(5,i=>flori(40+i*390,660-(i%2)*22,1.25))+luces(-60,130,820,180,90,16)+luces(780,180,1680,120,90,16))
  +L(3,p('M-80 750Q560 690 1690 742V960H-80Z','#468f4c')+halo(800,780,560)+bander(-60,260,800,320,70,18)+bander(780,320,1680,250,70,18)+conE(130,866,1.15,'#f7efe6')+conE(1480,866,1.15,'#d8b594',-1)+conE(1290,850,.7,'#c9ced6',-1))
  +L(4,p('M-80 866Q600 826 1690 866V960H-80Z','#2c6f3c')+tulis(22,894,18,67,1.2)+huevosE(12,896,8,71,.8))
}
})();
let escAct='';
function escena(k){if(k===escAct)return;escAct=k;document.body.dataset.esc=k;const d=document.createElement('div');d.className='capa';d.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${SC[k]()}</svg>`;const b=document.getElementById('bg'),v=[...b.children];b.append(d);setTimeout(()=>v.forEach(x=>x.remove()),700)}
// the lamp light follows the pointer a little and grows with every right answer
const suave=matchMedia('(prefers-reduced-motion:reduce)').matches;let cuadro=0;
if(!suave)addEventListener('pointermove',e=>{if(cuadro)return;cuadro=requestAnimationFrame(()=>{cuadro=0;const s=document.getElementById('bg').style;s.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));s.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3));const l=document.getElementById('luz').style;l.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`})},{passive:true});
function brilla(){const l=document.getElementById('luz2');l.classList.remove('on');void l.offsetWidth;l.classList.add('on')}
