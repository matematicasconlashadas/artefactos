'use strict';
const INK='#14274a';
const svg=(s,cl='',vb='0 0 200 200',ar='')=>`<svg class="${cl}" viewBox="${vb}"${ar&&' preserveAspectRatio="none"'} aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const letrero=(t,x,y,s,f=INK)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${f}" stroke="none" font-family="'Lilita One',Andika,sans-serif">${t}</text>`;
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');

// ---------- words: which pictogram, and the colour behind it ----------
const OBJ=['chair','computer','door','noticeboard','shelf','table','whiteboard','window'],LUG=['classroom','gym','library','school playground'];
const NI={f:'girl',m:'boy'};
const IMG={'school playground':'playground',feathers:'feather','Cut the mask.':'scissors','Colour the mask.':'colour','Stick the feathers.':'stick','Go to the parade!':'parade'},im=k=>IMG[k]||k;
const FON={chair:'#cfe6f5',computer:'#fff0b3',door:'#d5efd0',noticeboard:'#d3ecec',shelf:'#e2dcfa',table:'#ffd9e4',whiteboard:'#ffe0b0',window:'#d9f2c9',classroom:'#ffe9c4',gym:'#cfe6f5',library:'#e9dcfa',playground:'#d9f2c9','school playground':'#d9f2c9',
 book:'#d3ecec',ball:'#fff0b3',bag:'#ffe0c2',mask:'#fff0b0',parade:'#cfe6f5',feathers:'#ffd9e4',costume:'#d5efd0',music:'#fff3dc',dance:'#e2dcfa',nose:'#cfe6f5',eyes:'#ffe0b0',mouth:'#d5efd0',ears:'#e2dcfa'};
const HEX={red:'#e03a3a',blue:'#3e86de',green:'#46b25c',yellow:'#ffd032',pink:'#fa8cb8',purple:'#965cce'},COLS=Object.keys(HEX);
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+(h-b*e)/2,w:a*e,h:b*e}};
const una1=(k,x,y,w,h=w)=>{const q=cabe(k,x,y,w,h);return AR(k,q.x.toFixed(1),q.y.toFixed(1),q.w.toFixed(1),q.h.toFixed(1))};
const base=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#fff3dc',NS+' class="fon"');
const foto=k=>svg(base(k)+una1(im(k),16,16,168),'pic');
const dib=k=>/^mask_/.test(k)?svg(base('mask')+una1(k,14,10,172,180),'pic'):foto(k);
const vacio=()=>svg(R(0,0,200,200,18,'#12463c',NS)+letrero('?',100,146,130,'#ffd95e'),'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`,junto=L=>`<div class="pared">${L.join('')}</div>`;
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);

// ---------- what we have got and what we haven't got ----------
const conx=(p,si,x,y,w)=>R(x,y,w,w,14,si?'#fff':'#e4e7ea','stroke-width="4"')+`<g ${si?'':'opacity=".55"'}>${una1(im(p),x+w*.1,y+w*.1,w*.8)}</g>`+(si?OK(x+w-8,y+10,w*.16):C(x+w-8,y+12,w*.2,'#fff','stroke="#c0341f" stroke-width="4"')+AR('no',x+w-8-w*.14,y+12-w*.14,w*.28));
const tiene=L=>svg(R(0,0,280,170,18,'#dff1fb',NS+' class="fon"')+L.map(([p,s],i)=>conx(p,s,12+i*134,30,116)).join(''),'pic','0 0 280 170');
const uno=(p,s)=>svg(base(p)+conx(p,s,24,28,144),'pic');
// a place of the school with one thing on a card
const lugar=(p,w)=>svg(R(0,0,280,200,18,FON[p],NS+' class="fon"')+una1(im(p),w?8:40,w?14:8,w?168:200,w?172:184)+(w?R(180,62,94,94,14,'#fff','stroke-width="4"')+una1(im(w),188,70,78):''),'pic','0 0 280 200');
// the little ones at the door of a place
const visita=p=>svg(R(0,0,280,200,18,FON[p],NS+' class="fon"')+una1(im(p),112,8,160,150)+una1('little',6,72,118,122),'pic','0 0 280 200');
const nosotros=()=>svg(R(0,0,200,200,18,'#dff1fb',NS+' class="fon"')+una1('boy',4,26,98,112)+una1('girl',84,60,112,136),'pic');
const dentro=(s,i)=>svg(base(s?'classroom':'playground')+una1((s?'in':'out')+(i%2?'b':'g'),16,12,168,176),'pic');
const toco=w=>svg(base(w)+una1(im(w),14,10,146,146)+una1('hand',112,104,84,92),'pic');
const mano=(f,L)=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+AR(f,0,28,140,170,'xMidYMax meet')+L.map((w,i)=>R(154+(L.length>2?0:28),6+i*64,66,60,10,'#fff','stroke-width="4"')+una1(w,160+(L.length>2?0:28),11+i*64,54,50)).join(''),'pic','0 0 280 200');
const quiero=w=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+AR('boy',0,56,130,140,'xMidYMax meet')+P('M128 126L148 104V24Q148 10 162 10H258Q272 10 272 24V126Q272 140 258 140H162Q150 140 148 130Z','#fff','stroke-width="4"')+una1(w,158,18,84,112)+letrero('?',252,96,56,'#c23a1c'),'pic','0 0 280 200');
const junto2=(a,b)=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+una1(a,14,24,120,160)+una1(b,146,24,120,160),'pic','0 0 280 200');
const cartel=w=>svg(R(4,20,272,120,20,'#fff','stroke-width="8"')+C(26,40,7,'#e03a3a','stroke-width="3"')+C(254,40,7,'#e03a3a','stroke-width="3"')+`<text x="140" y="96" font-size="${Math.min(64,400/w.length)}" text-anchor="middle" fill="${INK}" stroke="none" font-weight="700" font-family="Andika,sans-serif">${w}</text>`,'pic','0 0 280 160');
const pais=k=>svg(base(k==='london'?'window':k==='korea'?'noticeboard':'table')+(k==='london'?una1('bigben',20,8,150,122)+una1('uk',58,130,84,62):k==='trinidad'?una1('steel',24,8,150,116)+una1('trinidad',58,130,84,62):una1('korea',22,30,156,140)),'pic');

// ---------- a room with things in it. With tap = true every thing can be touched ----------
const SITIO={window:[8,20,86,78],whiteboard:[108,14,112,84],noticeboard:[234,10,84,58],shelf:[232,72,88,42],door:[328,48,72,148],chair:[14,128,68,104],table:[92,146,138,90],computer:[120,86,86,70]};
const PARED={classroom:['#fde8c0','#e0b070','#c98e4e'],library:['#eadcf5','#b88a5e','#96693f'],gym:['#cfe6f5','#e3a765','#c78746']};
const sala=(p,L,tap,hechos=[])=>{const [a,b,c]=PARED[p]||PARED.classroom;return svg(`<clipPath id="sl"><rect width="408" height="250" rx="18"/></clipPath><g clip-path="url(#sl)">`+R(0,0,408,250,0,a,NS)+P('M0 192H408V250H0Z',b,NS)+P('M0 192H408','none',`stroke="${c}" stroke-width="8"`)+P('M60 196L30 250M160 196L146 250M260 196L272 250M350 196L380 250','none',`stroke="${c}" stroke-width="3" opacity=".5"`)+'</g>'
 +['window','whiteboard','noticeboard','shelf','door','chair','table','computer'].filter(k=>L.includes(k)).map(k=>{const [x,y,w,h]=SITIO[k],pie=k==='computer'&&!L.includes('table')?R(116,154,92,84,6,'#9fb4c8','stroke-width="4"')+P('M116 194H208M152 174H172M152 214H172','none','stroke-width="4"'):'',q=pie+una1(k,x,y,w,h);return tap?`<g class="toc ${hechos.includes(k)?'si':''}" data-o="${k}" role="button" tabindex="0" aria-label="Thing">${q}${R(x-2,y-2,w+4,h+4,12,'#ffffff00','class="mar" stroke="none"')}</g>`:q}).join(''),'pic sala','0 0 408 250')};

// ---------- Carnival: a mask with a star and two feathers ----------
const careta=(k,a,b,c)=>svg(base('mask')+(k>2?`<g transform="translate(200 2) scale(-1 1)">${AR('feather_'+c,8,0,92)}</g>`+AR('feather_'+c,8,2,92):'')+AR(k?'mask_'+a:'mask_blank',12,30,176)+(k>1?AR('star_'+b,72,82,56):''),'pic');

// ---------- the map of the school (own drawing): four corners that get a colour when a team says its words ----------
const ZONA=[[14,14],[206,14],[14,150],[206,150]],TINTA=['#ffe0b0','#d5efd0','#cfe6f5','#ffd9e4'],DEZ=['classroom','school playground','ball','mask'];
const mapa=ab=>svg(P('M4 8L104 2L200 10L298 2L396 8V280L298 274L200 284L104 274L4 280Z','#fffaf0')+DEZ.map((k,i)=>{const [x,y]=ZONA[i],o=ab.includes(SELLO[i]);return R(x,y,180,122,14,o?TINTA[i]:'#e9e4d6','stroke-width="4"')+`<g ${o?'':'opacity=".22"'}>${una1(im(k),x+30,y+8,120,106)}</g>`+(o?OK(x+158,y+22,16):letrero('?',x+90,y+86,72,'#5f6b7a'))}).join('')+P('M104 2V274M200 10V284M298 2V274','none','stroke-width="2" opacity=".25"')+P('M194 76H206M194 212H206M104 136V150M296 136V150','none','stroke="#c23a1c" stroke-width="8"'),'pic arca','0 0 400 286');

// ---------- teams: a school bag of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const mochila=t=>P('M72 40Q72 12 100 12T128 40','none','stroke="#fff" stroke-width="22"')+P('M72 40Q72 12 100 12T128 40','none',`stroke="${TEAM[t].c}" stroke-width="12"`)+R(22,96,36,72,16,TEAM[t].c,'stroke="#fff" stroke-width="9"')+R(142,96,36,72,16,TEAM[t].c,'stroke="#fff" stroke-width="9"')+P('M38 186V84Q38 36 100 36T162 84V186Q162 192 154 192H46Q38 192 38 186Z',TEAM[t].c,'stroke="#fff" stroke-width="9"')+star(100,84,24,t==='yellow'?INK:'#fff',NS)+R(58,122,84,54,14,'#ffffff40','stroke="#fff" stroke-width="7"')+P('M58 140H142','none','stroke="#fff" stroke-width="7"');
const ficha=(t,cl='vag')=>svg(mochila(t),cl);
const moneda=(cl='pic')=>svg(R(0,0,200,200,18,'#12463c',NS)+R(18,18,164,164,14,'none','stroke="#ffffff55" stroke-width="5"')+letrero('?',100,146,130,'#ffd95e'),cl);
