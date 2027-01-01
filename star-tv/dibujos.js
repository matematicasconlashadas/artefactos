'use strict';
const INK='#16283a';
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
const IMG={'T-shirt':'tshirt','living room':'livingroom','Christmas tree':'xtree','Father Christmas':'santa',star:'star_yellow',sun:'s_sunny',blue:'c_blue',brown:'c_brown',bell:'bell_yellow',boat:'boat',
 'Cut the paper.':'scissors','Colour the box.':'colour','Stick a pumpkin.':'stick','Write Happy Halloween.':'write','Put a paper hat in the cracker.':'crown_pink','Stick the paper.':'stick','Write Merry Christmas.':'write'},im=k=>IMG[k]||k;
const FON={mum:'#ffe0b0',dad:'#cfe6f5',sister:'#d5efd0',brother:'#fff0b3',grandma:'#d3ecec',grandad:'#f6dcc6',aunty:'#d9dcf7',uncle:'#fbd3d8',
 coat:'#d9f2f5',dress:'#fff0b0',jumper:'#ffe3ee',shoes:'#cdeeff',shorts:'#fff0b0',skirt:'#ffe0ec',trousers:'#ffe9cf','T-shirt':'#ffe3ee',gloves:'#cdeeff',hat:'#d3ecf8',scarf:'#ffe0c2',sunglasses:'#fff0b0',
 pumpkin:'#e2dcfa',witch:'#d9f2c9',ghost:'#cdbdf0',bat:'#fff0b0',cat:'#ffe0c2',spider:'#d9f2c9',costume:'#fff3dc',
 'Christmas cracker':'#d9f2f5','Christmas tree':'#ffe3ee',present:'#fff0b0',star:'#d3e0ff','Father Christmas':'#d9f2c9','tree house':'#d3f0ff',stairs:'#e6f3dc',boat:'#d3f0ff'};
const GENTE=['mum','dad','sister','brother','grandma','grandad','aunty','uncle'];
const HEX={red:'#e03a3a',blue:'#3e86de',green:'#46b25c',yellow:'#ffd032',pink:'#fa8cb8',purple:'#965cce'},COLS=Object.keys(HEX);
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x.toFixed(1),q.y.toFixed(1),q.w.toFixed(1),q.h.toFixed(1))};
const alSuelo=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return AR(k,x+(w-a*e)/2,y+h-b*e,a*e,b*e)};
const base=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fffaf0',NS+' class="fon"');
// our own drawings: the Christmas cracker (ARASAAC has none) and the tree house (two pictograms together). a: how far the two halves are
const mitad=(g)=>`<g transform="${g}">`+P('M100 62H150V138H100Z','#e03a3a')+P('M150 62L166 78V122L150 138Z','#ffd032')+P('M166 78L196 54V146L166 122Z','#46b25c')+P('M112 62V138M136 62V138','none','stroke="#ffd032" stroke-width="7"')+'</g>';
const crk=(a=0)=>mitad(`translate(${a} 0)`)+mitad(`translate(${200-a} 0) scale(-1 1)`)+(a?'':star(100,102,26));
// any word inside a rectangle of an SVG
const frag=(k,x,y,w,h=w)=>k==='Christmas cracker'?`<g transform="translate(${x} ${y+(h-w)/2}) scale(${w/200})">${crk()}</g>`:k==='tree house'?`<g transform="translate(${x} ${y}) scale(${Math.min(w,h)/200})">${AR('tree',0,14,200,186)}${AR('cabin',52,34,96,88)}${P('M88 122V190M112 122V190M88 138H112M88 154H112M88 170H112','none','stroke="#7a4320" stroke-width="5"')}</g>`:una1(im(k),x,y,w,h);

// ---------- people ----------
const cara=(k,x=0,y=0,w=200)=>AR(k,x,y,w);
const insig=(a,x=158,y=42,r=38)=>C(x,y,r,'#fff','stroke-width="5"')+frag(a,x-r*.7,y-r*.7,r*1.4);
const ret=k=>svg(base(k)+cara(k,10,16,180),'pic');
// a person in a place, seen through a window
const lugar=(p,l)=>svg(base(l)+frag(l,8,8,184)+C(142,144,50,'#fff','stroke-width="6"')+`<clipPath id="cl"><circle cx="142" cy="144" r="46"/></clipPath><g clip-path="url(#cl)">${R(90,90,110,110,0,FON[p],NS)}${cara(p,98,102,92)}</g>`,'pic');
const ventana=(l,p)=>svg(R(6,4,188,174,10,p?'#fff6d8':'#bcd3de','stroke="#7a4320" stroke-width="12"')+(p?frag(l,16,14,120,154):frag(l,40,30,120,120))+(p?C(148,116,40,FON[p],'stroke-width="5"')+`<clipPath id="cv"><circle cx="148" cy="116" r="37"/></clipPath><g clip-path="url(#cv)">${cara(p,112,82,72)}</g>`:'')+R(0,176,200,20,6,'#a85f2c'),'pic');

// ---------- weather, clothes ----------
const clima=(e,...t)=>svg(R(0,0,t.length>1?290:280,200,18,'#dff1fb',NS+' class="fon"')+una1(e,8,34,132)+(t.length>1?una1('s_'+t[0],156,8,120,88)+una1('s_'+t[1],156,104,120,88):una1('s_'+t[0],150,34,122,132)),'pic','0 0 280 200');
const juntos=(a,b)=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+una1('s_'+a,8,36,126,128)+P('M140 88V112M128 100H152','none','stroke-width="9"')+una1('s_'+b,152,36,120,128),'pic','0 0 280 200');
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);
const conx=(p,si,x,y,w)=>R(x,y,w,w,14,si?'#fff':'#e4e7ea','stroke-width="4"')+`<g ${si?'':'opacity=".6"'}>${frag(p,x+w*.1,y+w*.1,w*.8)}</g>`+(si?OK(x+w-8,y+10,w*.16):C(x+w-8,y+12,w*.2,'#fff','stroke="#c0341f" stroke-width="4"')+AR('no',x+w-8-w*.15,y+12-w*.15,w*.3));
// a child and what the child is wearing (tick) or is not wearing (cross)
const viste=(f,L)=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+AR(f,0,40,140,160,'xMidYMax meet')+(L.length>1?L.map(([p,s],i)=>conx(p,s,172,10+i*94,86)).join(''):conx(L[0][0],L[0][1],146,38,120)),'pic','0 0 280 200');
const razon=(w,y)=>svg(base(w)+frag(w,8,40,136,150)+insig(y,150,50,44),'pic');
// put on: the arrow goes to the child; take off: the arrow goes away
const pon=(f,w,on)=>svg(R(0,0,280,200,18,on?'#def5e2':'#ffe6df',NS+' class="fon"')+AR(f,0,48,120,152,'xMidYMax meet')+frag(w,164,on?70:84,108,108)+(on?P('M216 52Q168 -4 108 30','none','stroke="#1f8a4c" stroke-width="13"')+P('M130 6L98 36L138 50Z','#1f8a4c','stroke="#1f8a4c"'):P('M112 36Q168 -2 214 44','none','stroke="#d2401f" stroke-width="13"')+P('M190 44L222 74L236 34Z','#d2401f','stroke="#d2401f"')),'pic','0 0 280 200');
const maniqui=(k,a,b,c)=>svg(R(0,0,200,240,18,'#fff0dc',NS+' class="fon"')+(k?'':AR('hanger',40,60,120,90))+(k>1?una1('trousers_'+b,54,122,92,114):'')+(k>0?una1('tshirt_'+a,46,54,108,84):'')+(k>2?una1('hat_'+c,56,4,88,54):''),'pic','0 0 200 240');
const oso=(l,on)=>svg(R(0,0,200,200,18,'#dff1fb',NS)+(on?l==='chair'?una1('chair',30,8,140,186)+una1('teddy',62,30,82,92):una1('boxc',34,84,132,112)+una1('teddy',58,12,84,94):l==='box'?una1('box',32,62,136,132)+una1('teddy',56,16,84,96)+'<clipPath id="ob"><path d="'+(q=>{const X=x=>(q.x+x/350*q.w).toFixed(1),Y=y=>(q.y+y/358*q.h).toFixed(1);return 'M'+[[4,60],[185,105],[217,149],[261,96],[348,54],[304,110],[302,300],[217,357],[46,302],[39,108]].map(([x,y])=>X(x)+' '+Y(y)).join('L')+'Z'})(cabe('box',32,62,136,132))+'"/></clipPath><g clip-path="url(#ob)">'+una1('box',32,62,136,132)+'</g>':una1('teddy',50,34,100,110)+'<clipPath id="ob2"><path d="M0 118Q100 142 200 118V200H0Z"/></clipPath><g clip-path="url(#ob2)">'+una1('basket',24,36,152,158)+'</g>'),'pic');

// ---------- counting, silhouettes, the Christmas tree ----------
const monton=(w,k,o=[])=>{const L=[...Array(k).fill(w),...o],c=L.length<5?2:L.length<10?3:4,a=184/c,h=Math.ceil(L.length/c);return svg(R(0,0,200,200,18,'#e2f0fa',NS+' class="fon"')+L.map((q,i)=>frag(q,8+(i%c)*a+4,8+(184-h*a)/2+Math.floor(i/c)*a+4,a-8)).join(''),'pic')};
const NEG=`<defs><filter id="neg" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .06  0 0 0 0 .1  0 0 0 0 .2  0 0 0 1 0"/></filter></defs>`;
const puertaH=k=>svg(NEG+R(0,0,200,200,18,'#4b2f7a',NS)+R(34,10,132,190,8,'#ffcf6b','stroke="#2b1a4a" stroke-width="10"')+`<g filter="url(#neg)">${frag(k,46,44,108,140)}</g>`+R(18,190,164,10,3,'#a85f2c',NS)+una1('pumpkin',2,146,44),'pic');
const regalo=k=>svg(NEG+R(0,0,200,200,18,'#fff2bd',NS)+`<g filter="url(#neg)">${frag(k,44,4,112,112)}</g>`+una1('box',30,92,140,104)+`<text x="96" y="172" font-size="46" text-anchor="middle" fill="#fff" stroke="none" font-family="'Lilita One',Andika,sans-serif">?</text>`,'pic');
const abeto=(k,a,b,m)=>svg(R(0,0,200,220,18,'#dbeaff',NS+' class="fon"')+una1('fir',16,22,168,190)+(k>1?[[74,92],[108,116],[72,140],[116,72]].map(([x,y])=>una1('bell_'+b,x,y,28)).join(''):'')+(k>0?una1('star_'+a,72,2,56):'')+(k>2?Array.from({length:m},(_,i)=>una1('present',100+(i-(m-1)/2)*36-20,174,42)).join(''):''),'pic','0 0 200 220');
const petardo=(a,L=[])=>svg(R(0,0,360,200,18,'#d9f2f5',NS+' class="fon"')+`<g transform="translate(80 0)">${crk(a)}</g>`+L.map((w,i)=>frag(w,L.length>1?100+i*88:140,64,80)).join(''),'pic','0 0 360 200');

// ---------- any word of the term ----------
const foto=k=>GENTE.includes(k)?ret(k):k==='moon'?svg(R(0,0,200,200,18,'#000',NS)+una1('moon',0,0,200),'pic'):svg(base(k)+frag(k,14,14,172),'pic');
const dib=k=>/^\w+_\w+$/.test(k)&&PIC[k]?svg(base('')+una1(k,14,14,172),'pic'):foto(k);
const vacio=()=>svg(R(0,0,200,200,18,'#0d4350',NS)+`<text x="100" y="146" font-size="130" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Lilita One',Andika,sans-serif">?</text>`,'pic');
const tinto=(w,c)=>svg(base('')+una1(w+'_'+c,14,14,172),'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;

// ---------- Halloween night garden: things behind the plants. Every thing is a button ----------
const SITIO=[[11,36],[35,33],[59,36],[84,33],[19,65],[43,63],[67,66],[90,63],[10,95],[34,96],[59,95],[83,96]];
function rep5(n,f){return Array.from({length:n},(_,i)=>f(i)).join('')}
const tapaP=i=>['<img class="tp ma" alt="" src="'+PIC.bush+'">',svg(rep5(9,j=>P(`M${20+j*20} 200Q${10+j*20+(j%3)*8} ${110-(j%2)*40} ${28+j*18} ${70+(j%3)*26}Q${36+j*18} 130 ${40+j*18} 200Z`,j%2?'#2f6f5a':'#43876a','stroke-width="4"')),'tp hi','0 60 200 140',1),svg(P('M0 130H200M0 172H200','none','stroke="#5a3517" stroke-width="16"')+rep5(5,j=>P(`M${8+j*40} 200V104L${22+j*40} 84L${36+j*40} 104V200Z`,j%2?'#a4652f':'#b9773a','stroke-width="5"')),'tp va','0 60 200 140',1)][i%3];
const jardin=(L,d='h')=>`<div class="jardin"><svg class="cam" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="500" fill="#3b2a78"/><circle cx="650" cy="62" r="40" fill="#fff0b8"/><path d="M0 120Q200 40 420 110T800 80V500H0Z" fill="#4d5a9a"/><path d="M0 230Q260 160 520 230T800 200V500H0Z" fill="#44708f"/><path d="M0 370Q240 310 480 372T800 340V500H0Z" fill="#3b7a78"/><path d="M360 500Q420 380 330 300T470 110" fill="none" stroke="#c9b48a" stroke-width="26" opacity=".7"/></svg>${L.map((x,i)=>x?`<span class="sit" style="left:${SITIO[i][0]}%;top:${SITIO[i][1]}%">${x.ya?'':`<button class="hue" data-${d}="${i}" aria-label="Look here ${i+1}">${svg('<ellipse cx="100" cy="100" rx="98" ry="98" fill="#fff6d8" opacity=".55" stroke="none"/>'+una1(im(x.k),14,8,172),'')}</button>`}${tapaP(i*5+(i>>2))}</span>`:'').join('')}</div>`;

// ---------- teams: a microphone of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const micro=t=>`<g transform="rotate(24 100 100)">`+P('M78 92H122L114 186Q100 196 86 186Z',TEAM[t].c,'stroke="#fff" stroke-width="10"')+C(100,54,42,'#dfe8ee','stroke="#fff" stroke-width="10"')+P('M66 40Q100 58 134 40M62 60Q100 80 138 60M84 18Q76 54 86 92M116 18Q124 54 114 92','none','stroke="#7d93a3" stroke-width="5"')+R(70,84,60,20,8,TEAM[t].c,'stroke="#fff" stroke-width="7"')+star(100,136,17,t==='yellow'?INK:'#fff',NS)+'</g>';
const ficha=(t,cl='vag')=>svg(micro(t),cl);
const moneda=(cl='pic')=>svg(R(0,0,200,200,18,'#b3243c',NS)+R(20,36,160,116,16,'#0d3440','stroke="#fff" stroke-width="8"')+P('M64 176H136M100 152V176','none','stroke="#fff" stroke-width="10"')+star(100,98,40,'#ffd23f',NS),cl);
// the big stage. a = how many spotlights are on
const focos=(a,N=5)=>{const X=i=>40+i*(320/(N-1)),ok=a>=N;return svg(R(0,0,400,240,16,'#0a2d38',NS)+P('M0 0H70Q64 120 24 210H0ZM400 0H330Q336 120 376 210H400Z','#b3243c',NS)+P('M18 0Q22 120 8 208M44 0Q46 110 22 206M382 0Q378 120 392 208M356 0Q354 110 378 206','none','stroke="#7d1428" stroke-width="5"')
 +`<ellipse cx="200" cy="206" rx="180" ry="28" fill="#8a4b22" stroke="none"/><ellipse cx="200" cy="200" rx="172" ry="24" fill="#d98b45" stroke="none"/>`
 +rep5(N,i=>i<a?P(`M${X(i)-9} 34L${200+(i-(N-1)/2)*46-46} 204H${200+(i-(N-1)/2)*46+46}L${X(i)+9} 34Z`,['#ff9db0','#ffe58a','#9fe8c0','#ffc08a','#a9d4ff'][i],NS+' opacity=".5"'):'')
 +(ok?star(200,120,62)+C(182,112,6,INK,NS)+C(218,112,6,INK,NS)+P('M180 130Q200 150 220 130','none','stroke-width="6"'):AR('mic',172,120,56,76))
 +P('M0 14H400','none','stroke="#5b7b86" stroke-width="8"')+rep5(N,i=>`<g transform="translate(${X(i)} 20) rotate(${(X(i)-200)*.12})">${R(-15,-4,30,24,6,i<a?'#33424a':'#1c2a31','stroke-width="4"')}${P('M-17 20H17L12 32H-12Z',i<a?'#fff3b0':'#4a5a62','stroke-width="4"')}</g>`),'pic foc','0 0 400 240')};
