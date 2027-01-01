'use strict';
// ---------- monsters, balloons, jelly and icons: our own drawings ----------
const svg=(s,cl='',vb='0 0 200 200')=>`<svg class="${cl}" viewBox="${vb}" aria-hidden="true">${s}</svg>`;
const p_=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`,c_=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const onda=(r,n,h,k=1)=>{let d='';for(let i=0;i<=n*2;i++){const a=i/n*Math.PI-Math.PI/2,q=i%2?r-h:r+h,x=(q*Math.cos(a)).toFixed(1),y=(q*k*Math.sin(a)).toFixed(1);d+=(i?'L':'M')+x+' '+y}return d+'Z'};
const CU={ // bodies, about 180 x 190, with the centre at 0,0
 bola:'M0 -92C56 -92 92 -50 92 2C92 62 54 92 0 92C-54 92 -92 62 -92 2C-92 -50 -56 -92 0 -92Z',
 pera:'M0 -96C34 -96 52 -70 56 -34C60 -4 98 12 98 50C98 84 58 94 0 94C-58 94 -98 84 -98 50C-98 12 -60 -4 -56 -34C-52 -70 -34 -96 0 -96Z',
 alto:'M0 -108C42 -108 64 -78 64 -32V46C64 82 44 94 0 94C-44 94 -64 82 -64 46V-32C-64 -78 -42 -108 0 -108Z',
 cubo:'M-56 -84H56C80 -84 90 -72 90 -50V58C90 84 76 92 52 92H-52C-76 92 -90 84 -90 58V-50C-90 -72 -80 -84 -56 -84Z',
 gota:'M6 -118C14 -84 88 -46 88 20C88 66 52 94 0 94C-52 94 -88 66 -88 20C-88 -32 -18 -60 6 -118Z',
 pelo:onda(90,15,9)};
// name, body, light, colour, shadow, eyes, top, skin, teeth
const MO=[['Bobo','bola','#7fe7d2','#21b8a3','#0c7f78',2,'cuernos','pecas',2],['Fizz','pelo','#ffc98a','#ff8a3c','#c94f14',1,'antenas','',3],['Mimi','pera','#ffb3d1','#f2649a','#b32f68',3,'orejas','barriga',1],['Zuzu','alto','#cfe98a','#86c232','#4d8514',2,'cresta','rayas',2],['Gugu','cubo','#a9d4ff','#4a93ea','#1f5cae',2,'cuernos','barriga',4],['Lolo','gota','#ffe793','#f7bd1f','#bd7d06',1,'','pecas',2],
 ['Pipo','pelo','#d3b5ff','#9566e0','#5d35a3',2,'orejas','barriga',1],['Roro','bola','#ffae9c','#ef5b49','#a92a22',3,'antenas','rayas',2],['Nini','gota','#a6f0f2','#2bb9cc','#107a90',2,'','barriga',3],['Kiki','alto','#ffc4e4','#e25bb4','#96297a',1,'antenas','pecas',2],['Tato','pera','#c5f2b0','#4fb864','#1f7a3c',2,'cuernos','rayas',1],['Dudu','cubo','#ffd6a3','#e8963f','#a45a12',3,'orejas','pecas',2]];
const ojo=(x,y,r,m)=>m==='ja'?p_(`M${x-r*.8} ${y+r*.3}Q${x} ${y-r*.9} ${x+r*.8} ${y+r*.3}`,'none','stroke="#1b2440" stroke-width="8" stroke-linecap="round"'):`<g class="ojo">${c_(x,y,r,'#fff')}${c_(x+(m==='uy'?-r*.1:r*.14),y+(m==='uy'?r*.3:-r*.12),r*.56,'#1b2440')}${c_(x+r*.34,y-r*.34,r*.2,'#fff')}${c_(x-r*.1,y+r*.1,r*.1,'#fff')}</g>${m==='uy'?p_(`M${x-r} ${y-r*(x<0?1.1:1.5)}L${x+r} ${y-r*(x<0?1.5:1.1)}`,'none','stroke="#1b2440" stroke-width="7" stroke-linecap="round"'):''}`;
// one monster; the right hand is up, at MANO
const MANO=[104,-128];
function mons(i,m='ok',hand=1){i%=MO.length;const [,b,l,f,s,n,t,sk,te]=MO[i],u='m'+i,B=CU[b],ar=`stroke="${f}" stroke-width="24" stroke-linecap="round"`,top=b==='alto'?-100:b==='cubo'?-80:b==='gota'?-60:-84,w=b==='alto'?36:b==='gota'?34:46,ey=b==='alto'?-46:b==='gota'?4:b==='pera'?-34:-24,my=ey+(n===1?56:48),ax=b==='alto'?52:b==='gota'?70:b==='pera'?62:78;
 const T={cuernos:[-1,1].map(k=>p_(`M${k*w-14} ${top+14}Q${k*w-10*k} ${top-34} ${k*(w+20)} ${top-44}Q${k*(w+14)} ${top-8} ${k*w+14} ${top+16}Z`,'#fff3d4','stroke="#d9b978" stroke-width="3"')).join(''),
  antenas:[-1,1].map(k=>p_(`M${k*w*.6} ${top+12}Q${k*w*.7} ${top-28} ${k*(w+10)} ${top-44}`,'none',`stroke="${s}" stroke-width="8" stroke-linecap="round"`)+c_(k*(w+12),top-48,13,'#ffe27a')+c_(k*(w+12)-4,top-52,4,'#fff')).join(''),
  orejas:[-1,1].map(k=>el(k*(w+12),top+4,24,30,f,`transform="rotate(${k*28} ${k*(w+12)} ${top+4})"`)+el(k*(w+12),top+6,12,17,l,`transform="rotate(${k*28} ${k*(w+12)} ${top+6})"`)).join(''),
  cresta:[-26,0,26].map((x,k)=>p_(`M${x-16} ${top+14}Q${x-6} ${top-(k===1?46:28)} ${x+8} ${top-(k===1?40:22)}Q${x+6} ${top-6} ${x+16} ${top+14}Z`,s)).join('')}[t]||'';
 const boca={ok:p_(`M-26 ${my}Q0 ${my+30} 26 ${my}Z`,'#5d1834')+dientes(te,my,1),uy:p_(`M-18 ${my+14}Q-9 ${my} 0 ${my+10}T18 ${my+8}`,'none','stroke="#5d1834" stroke-width="7" stroke-linecap="round"'),ja:p_(`M-36 ${my-4}H36Q34 ${my+44} 0 ${my+44}T-36 ${my-4}Z`,'#5d1834')+el(0,my+32,18,10,'#ff7d93')+dientes(te,my-4,1),ei:p_(`M-34 ${my-2}H34Q30 ${my+36} 0 ${my+36}T-34 ${my-2}Z`,'#5d1834')+el(0,my+28,16,8,'#ff7d93')+dientes(te,my-2,1)}[m];
 return `<defs><radialGradient id="${u}" cx=".36" cy=".26" r=".85"><stop stop-color="${l}"/><stop offset=".5" stop-color="${f}"/><stop offset="1" stop-color="${s}"/></radialGradient><clipPath id="${u}c"><path d="${B}"/></clipPath></defs>`
 +[-1,1].map(k=>p_(`M${k*34} 80V112`,'none',`stroke="${s}" stroke-width="26" stroke-linecap="round"`)+el(k*40,118,26,13,s)).join('')
 +p_(hand?`M${ax-8} 6Q${ax+34} -28 ${MANO[0]-4} ${MANO[1]+12}`:`M${ax-8} 10Q${ax+46} -4 ${ax+40} -48`,'none',ar)+p_(`M${-ax+8} 10Q${-ax-44} ${m==='ei'||m==='ja'?-4:36} ${-ax-34} ${m==='ei'||m==='ja'?-46:62}`,'none',ar)
 +T+p_(B,`url(#${u})`)+`<g clip-path="url(#${u}c)">`
 +(sk==='barriga'?el(0,72,54,52,l,'opacity=".7"'):sk==='rayas'?[-6,30,64].map(y=>[-1,1].map(k=>p_(`M${k*104} ${y}Q${k*70} ${y+2} ${k*58} ${y+12}Q${k*72} ${y+18} ${k*104} ${y+18}Z`,s,'opacity=".55"')).join('')).join(''):sk==='pecas'?[[-66,30,12],[-50,60,8],[62,42,13],[46,70,7],[58,-44,8]].map(([x,y,r])=>c_(x,y,r,s,'opacity=".45"')).join(''):'')
 +p_(B,'none',`stroke="#fff" stroke-width="10" opacity=".28" transform="translate(5 6)"`)+'</g>'+el(-36,top+30,20,9,'#fff',`opacity=".5" transform="rotate(-32 -36 ${top+30})"`)
 +(n===1?ojo(0,ey,34,m):n===2?ojo(-29,ey,25,m)+ojo(29,ey,25,m):ojo(-42,ey+6,19,m)+ojo(0,ey-12,23,m)+ojo(42,ey+6,19,m))+[-1,1].map(k=>el(k*52,my-2,12,7,'#ff8fa3','opacity=".6"')).join('')+boca}
const dientes=(n,y,k)=>Array.from({length:n},(_,i)=>{const x=(i-(n-1)/2)*15;return p_(`M${x-6} ${y}H${x+6}L${x} ${y+11*k}Z`,'#fff','stroke="#fff" stroke-width="2" stroke-linejoin="round"')}).join('');
const carita=(i,m='ok',cl='')=>svg(`<g transform="translate(0 14)">${mons(i,m,0)}</g>`,cl,'-150 -160 300 300');
// balloons: rows from the top, with the string to the hand of the monster
const BC=[['#ff9aa8','#f0435f','#b01f3d'],['#ffe48a','#fbb820','#c97f05'],['#9fe6ff','#27a6dc','#0f6a9c'],['#c6f09a','#5fb93a','#33801a'],['#e6c4ff','#a25fe0','#6a2fa8'],['#ffc78f','#f5822e','#b4500d']];
const FIL={6:[2,3,1],8:[3,3,2],10:[3,4,3]};
const sitios=n=>{const F=FIL[n]||[n],L=[];F.forEach((k,f)=>{for(let i=0;i<k;i++)L.push([300+(i-(k-1)/2)*(n>9?124:134)+(f%2?0:k===F[1]?34:0),84+f*100+(Math.abs(i-(k-1)/2)*16)])});return L};
const globo=(x,y,i,hx,hy)=>{const [l,f,s]=BC[i%6];return `<g class="gl" data-g="${i}"><path d="M${x} ${y+64}Q${(x+hx)/2+(x-hx)*.2} ${(y+hy)/2+50} ${hx} ${hy}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".75"/><g class="gb" style="--d:${-(i*.37)}s"><radialGradient id="g${i%6}" cx=".34" cy=".26" r=".8"><stop stop-color="${l}"/><stop offset=".55" stop-color="${f}"/><stop offset="1" stop-color="${s}"/></radialGradient>${p_(`M${x} ${y-60}C${x+38} ${y-60} ${x+54} ${y-32} ${x+54} ${y-4}C${x+54} ${y+30} ${x+22} ${y+52} ${x} ${y+58}C${x-22} ${y+52} ${x-54} ${y+30} ${x-54} ${y-4}C${x-54} ${y-32} ${x-38} ${y-60} ${x} ${y-60}Z`,`url(#g${i%6})`)}${p_(`M${x-8} ${y+68}L${x} ${y+56}L${x+8} ${y+68}Z`,s)}${el(x-22,y-28,11,19,'#fff',`opacity=".6" transform="rotate(28 ${x-22} ${y-28})"`)}${p_(`M${x+40} ${y+6}Q${x+34} ${y+30} ${x+14} ${y+42}`,'none','stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".3"')}</g></g>`};
const gelA=`<defs><linearGradient id="ge" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff9fc4"/><stop offset=".4" stop-color="#f8487f"/><stop offset="1" stop-color="#b91a55"/></linearGradient></defs>`;
const charcoA=gelA+p_('M30 812C10 772 90 748 160 752C210 728 390 728 440 752C520 748 590 772 570 812C560 840 440 850 300 850S40 840 30 812Z','url(#ge)','opacity=".95"')+el(300,778,216,20,'#ffc0d8','opacity=".55"');
const charcoB=p_('M30 812C60 790 110 800 150 808C200 792 250 806 300 808C360 794 400 800 450 808C500 796 550 796 570 812C560 846 440 854 300 854S40 846 30 812Z','url(#ge)','opacity=".88"')+[[96,826,30],[330,834,46],[490,824,22]].map(([x,y,r])=>el(x,y,r,5,'#fff','opacity=".45"')).join('');
const gotas=Array.from({length:12},(_,i)=>{const a=-Math.PI*(.12+.76*i/11);return `<circle class="gt" cx="300" cy="780" r="${10+i%3*6}" fill="#f8487f" style="--x:${(Math.cos(a)*(190+i%3*50)).toFixed(0)}px;--y:${(Math.sin(a)*(150+i%4*46)).toFixed(0)}px"/>`}).join('');
// the whole scene of a round
function escenaM(i,n,quedan,m){const L=sitios(n),hx=300+(MANO[0]-58)*1,hy=448;
 return svg(charcoA+`<g id="vuelo"><g class="bal">${L.map(([x,y],k)=>k<quedan?globo(x,y,k,hx,hy):'').join('')}<g id="mon" transform="translate(${hx-MANO[0]} ${hy-MANO[1]})">${mons(i,m)}</g></g></g>`+charcoB+`<g id="gotas">${gotas}</g>`,'esce','0 0 600 870')}
const star=(f='#ffd23f')=>p_('M100 14L125 70L186 77L141 118L153 178L100 148L47 178L59 118L14 77L75 70Z',f,'stroke="#1b2440" stroke-width="8" stroke-linejoin="round"');
const IC={oir:p_('M38 78H70L112 40V160L70 122H38Z','currentColor')+p_('M134 74Q152 100 134 126M156 54Q188 100 156 146','none','stroke="currentColor" stroke-width="13" stroke-linecap="round"'),
 len:p_('M44 132Q40 72 98 70Q152 70 154 132Z','#3aa655')+c_(170,104,20,'#8fd694')+c_(176,98,5,'#1b2440')+p_('M58 134V152M138 134V152','none','stroke="#8fd694" stroke-width="18" stroke-linecap="round"')+p_('M72 130L86 74M124 130L112 74','none','stroke="#1f7036" stroke-width="6"'),
 ayu:p_('M100 20C60 20 38 48 38 80C38 108 62 120 70 146H130C138 120 162 108 162 80C162 48 140 20 100 20Z','#ffd23f','stroke="currentColor" stroke-width="10"')+p_('M74 164H126M82 182H118','none','stroke="currentColor" stroke-width="12" stroke-linecap="round"'),
 casa:p_('M26 100L100 34L174 100M48 88V168H152V88','none','stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"'),
 tem:p_('M30 40H90V100H30ZM110 40H170V100H110ZM30 118H90V172H30ZM110 118H170V172H110Z','currentColor'),
 ok:p_('M36 104L82 150L166 56','none','stroke="currentColor" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"'),no:p_('M52 52L148 148M148 52L52 148','none','stroke="currentColor" stroke-width="26" stroke-linecap="round"')};
const ico=(k,c='i')=>svg(IC[k],c);
// ---------- full-screen scenes. Layers .l1 (far) to .l4 (near) move a little with the pointer ----------
const SC=(()=>{const L=(k,s)=>`<g class="l${k}">${s}</g>`,az=s=>()=>(s=s*16807%2147483647)/2147483647,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const cielo=(...a)=>`<defs><linearGradient id="cie" x1="0" y1="0" x2="0" y2="1">${a.map((x,i)=>`<stop offset="${i/(a.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient><radialGradient id="hal"><stop stop-color="#fff0c4" stop-opacity=".95"/><stop offset=".3" stop-color="#ffd58a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb36b" stop-opacity="0"/></radialGradient><linearGradient id="lag" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff9fc0"/><stop offset="1" stop-color="#c22561"/></linearGradient></defs><rect x="-80" y="-60" width="1760" height="1020" fill="url(#cie)"/>`;
 const halo=(x,y,q)=>c_(x,y,q,'url(#hal)');
 const nube=(x,y,k,f,o)=>p_('M0 60Q-6 24 40 26Q58 -14 108 4Q140 -22 176 10Q222 8 220 44Q236 60 212 62H12Q0 66 0 60Z',f,`transform="translate(${x} ${y}) scale(${k})" opacity="${o}"`);
 const seta=(x,y,k,a,b)=>`<g transform="translate(${x} ${y}) scale(${k})">${halo(0,-40,130)}${p_('M-26 0Q-20 -40 -22 -74H22Q20 -40 26 0Z','#ffe9cf')}${p_('M-78 -66Q-70 -150 0 -152Q70 -150 78 -66Q0 -46 -78 -66Z',a)}${[[-38,-98,13],[4,-122,16],[42,-92,12]].map(([u,v,r])=>c_(u,v,r,b)).join('')}${p_('M-10 0V-26Q0 -40 10 -26V0Z','#7a3b2a')}${c_(0,-54,7,'#ffd877')}</g>`;
 const isla=(x,y,k,s='')=>`<g transform="translate(${x} ${y}) scale(${k})">${p_('M-150 0Q-120 60 -60 70Q-30 130 0 132Q36 126 56 74Q124 60 150 0Z','#2b6f7c')}${p_('M-90 30Q-50 60 -40 84M40 40Q30 80 14 104','none','stroke="#1d5664" stroke-width="10" stroke-linecap="round"')}${p_('M-160 0Q-150 -26 -96 -22Q-40 -40 10 -24Q80 -38 120 -20Q160 -20 160 0Q80 22 0 16T-160 0Z','#62c48b')}${s}</g>`;
 const arb=(x,y,k,a,b)=>`<g transform="translate(${x} ${y}) scale(${k})">${p_('M-8 0Q-2 -60 -6 -110H8Q4 -60 10 0Z','#4a5a72')}${c_(0,-150,56,a)}${p_('M0 -150m-34 0a34 34 0 1 1 34 34a22 22 0 1 1 22 -22a10 10 0 1 1 -10 -10','none',`stroke="${b}" stroke-width="11" stroke-linecap="round"`)}</g>`;
 const asoma=(x,y,k,f,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${p_('M-60 30Q-64 -44 0 -48Q64 -44 60 30Z',f)}${[-20,20].map(a=>c_(a,-16,15,'#fff')+c_(a+3,-14,8,'#1b2440')).join('')}${p_('M-34 -40L-44 -70L-16 -48ZM34 -40L44 -70L16 -48Z',s)}</g>`;
 const est=(n,h)=>{const q=az(77);return rep(n,()=>c_((q()*1700-50).toFixed(0),(q()*h).toFixed(0),(1+q()*2.6).toFixed(1),'#fff8dc',`opacity="${(.4+q()*.6).toFixed(2)}"`))};
 const lago=(c1)=>p_('M-90 780Q300 742 800 764T1700 752V970H-90Z','url(#lag)')+rep(9,i=>el(60+i*190,800+(i*53)%70,60+(i*17)%40,6,'#fff',`opacity="${.18+i%3*.1}"`));
 const faro=(x,y,f)=>halo(x,y,90)+el(x,y,24,28,f)+`<rect x="${x-10}" y="${y-34}" width="20" height="8" rx="3" fill="#ffe27a"/>`;
 return {
 home:()=>cielo('#0d5069','#1f8a98','#7cc9b8','#ffe0a6','#ffb98a')+L(1,halo(1220,420,420)+c_(1220,430,74,'#fff4d2')+nube(70,90,1.6,'#d9f5ef',.55)+nube(760,50,1.2,'#d9f5ef',.5)+nube(1180,150,1.5,'#fff3dd',.7)+nube(420,250,1,'#fff3dd',.55))
  +L(2,p_('M-90 620Q140 470 380 590Q560 440 820 580Q1060 450 1280 570Q1460 480 1700 590V970H-90Z','#4fa79b')+isla(250,300,.9,seta(-60,-16,.6,'#f2649a','#ffe3ef')+arb(70,-14,.7,'#ffd15c','#f08a24'))+isla(1400,250,.72,arb(-50,-16,.8,'#ff9fb5','#d8426e')+seta(60,-14,.55,'#f7a531','#fff0c9')))
  +L(3,p_('M-90 700Q200 590 520 690T1100 670T1700 690V970H-90Z','#1f7d7a')+arb(90,690,1.2,'#8fdc9e','#2c9a5e')+arb(1500,690,1.35,'#ffc65c','#ea7a1e')+seta(1330,706,.9,'#ef5b49','#ffe0d6')+seta(300,704,.75,'#9566e0','#e9dcff'))
  +L(4,lago()+asoma(1490,790,1,'#4fb864','#1f7a3c')+asoma(700,800,.7,'#9566e0','#5d35a3')),
 fiesta:()=>cielo('#0a2f55','#16577a','#2f8f95','#e98a72')+L(1,est(90,520)+halo(300,210,300)+c_(300,210,66,'#fff4d2')+c_(280,196,10,'#f2ddb0')+c_(322,226,14,'#f2ddb0'))
  +L(2,p_('M-90 620Q140 470 380 590Q560 440 820 580Q1060 450 1280 570Q1460 480 1700 590V970H-90Z','#256f7e')+isla(1330,330,.9,seta(-50,-16,.7,'#f2649a','#ffe3ef')+arb(70,-14,.7,'#ffd15c','#f08a24')))
  +L(3,p_('M-90 700Q200 590 520 690T1100 670T1700 690V970H-90Z','#15575f')+seta(120,706,1.1,'#ef5b49','#ffe0d6')+seta(1480,706,1.2,'#9566e0','#e9dcff')+p_('M-40 60Q400 220 800 90T1640 70','none','stroke="#0a2238" stroke-width="5"')+[[80,112,'#f0435f'],[240,150,'#fbb820'],[400,160,'#27a6dc'],[560,146,'#5fb93a'],[720,118,'#a25fe0'],[900,78,'#f5822e'],[1080,58,'#f0435f'],[1260,62,'#fbb820'],[1440,76,'#27a6dc']].map(([x,y,f])=>faro(x,y+28,f)).join(''))+L(4,lago())};
})();
