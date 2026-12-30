'use strict';
// ---------- pixel art: cada letra es un color. C y D son el color del equipo (claro y oscuro) ----------
const PAL={K:'#1b1333',W:'#ffffff',S:'#ffcf9e',Y:'#ffd23f',R:'#ff3b5c',G:'#b9c3d6',B:'#1c3f8f',L:'#8fe3ff',P:'#8b3fd6',M:'#5a1fa0',N:'#5a3a1e'};
const HER=[
 {n:'Ninjas',d:['....KKKKKK....','..KKCCCCCCKK..','.KCCCCCCCCCCK.','.KCCCCCCCCCCK.','.KDSSSSSSSSDK.','.KDSKKSSKKSDK.','.KDSSSSSSSSDK.','.KCCCCCCCCCCK.','..KKCCCCCCKK..','...KDCCCCDK...','..KCKYYYYKCK..','..KSKCCCCKSK..','...KCCCCCCK...','...KCCKKCCK...','...KDDKKDDK...','...KKK..KKK...']},
 {n:'Robots',d:['......KK......','......KR......','..KKKKKKKKKK..','.KGGGGGGGGGGK.','.KGKKKKKKKKGK.','KKGKCKKKKCKGKK','KGGKCKKKKCKGGK','KKGKKKKKKKKGKK','.KGGGGGGGGGGK.','..KKKKKKKKKK..','.KGKCCCCCCKGK.','.KGKCYCCYCKGK.','.KKKCCCCCCKKK.','...KGGKKGGK...','...KGGKKGGK...','...KKK..KKK...']},
 {n:'Aliens',d:['.K..........K.','KCK........KCK','.KCK.KKKK.KCK.','..KKKCCCCKKK..','..KCCCCCCCCK..','.KCCWWCCWWCCK.','.KCCWKCCWKCCK.','.KCCWKCCWKCCK.','.KCCCCCCCCCCK.','.KCCKCCCCKCCK.','.KDCCKKKKCCDK.','..KDCCCCCCDK..','...KKDDDDKK...','...KCK..KCK...','..KCCK..KCCK..','..KKKK..KKKK..']},
 {n:'Magos',d:['.......KK.....','......KCCK....','.....KCCCK....','....KCCCCCK...','....KCYCCCCK..','..KKCCCCCCCKK.','.KDDDDDDDDDDDK','..KSSSSSSSSK..','..KSKSSSSKSK..','..KSSSSSSSSK..','..KWWSSSSWWK..','..KWWWWWWWWK..','.KCKWWWWWWKCK.','.KCCKWWWWKCCK.','.KCCCKWWKCCCK.','.KKKKKKKKKKKK.']},
 {n:'Astros',d:['...KKKKKKKK...','..KWWWWWWWWK..','.KWWKKKKKKWWK.','.KWKBBBBBBKWK.','.KWKBLLBBBKWK.','.KWKBLBBBBKWK.','.KWKBBBBBBKWK.','.KWWKKKKKKWWK.','..KWWWWWWWWK..','..KKCCCCCCKK..','.KWKCYCCRCKWK.','.KWKCCCCCCKWK.','.KCKWWWWWWKCK.','..KKWWKKWWKK..','...KCCKKCCK...','...KKK..KKK...']},
 {n:'Gatos',d:['..KK......KK..','.KCCK....KCCK.','.KCCCKKKKCCCK.','.KCCCCCCCCCCK.','KYKCCCCCCCCKYK','KYKWKCCCCWKKYK','KYKWKCCCCWKKYK','.KCCCCKKCCCCK.','.KCWCKCCKCWCK.','..KCCCCCCCCK..','...KKKKKKKK...','..KCKDDDDKCK..','..KCKDWWDKCK..','...KCCCCCCK...','...KCCKKCCK...','...KKK..KKK...']}];
const BUG=['..K........K..','...K......K...','....KKKKKK....','..KKCCCCCCKK..','.KCCCCCCCCCCK.','.KCWWCCCCWWCK.','KCCWKCCCCKWCCK','KCCCCCCCCCCCCK','KCCKKKKKKKKCCK','KCCKWKWWKWKCCK','.KCCKKKKKKCCK.','.KDCCCCCCCCDK.','..KKDKDDKDKK..','...K.K..K.K...','..KK.K..K.KK..'];
const espejo=a=>a.map(f=>f+[...f].reverse().join(''));
const JEFE=espejo(['..K.......','.KPK....KK','.KPPK.KKPP','..KPPKPPPP','..KPPPPPPP','.KPPPPPPPP','.KPPYYKPPP','KPPPYYYKPP','KPPPKKYYPP','KPPPPPPPPP','KMPPKKKKKK','KMPKWKWKWK','KMPKKKKKKK','KMPPKWKWKW','.KMPPKKKKK','..KMMPPPPP','...KKMMMMM','..KPPKKKKK','..KKKK....']);
const COFRE=['.KKKKKKKKKK.','KNNNNNNNNNNK','KNYNNNNNNYNK','KNYNNNNNNYNK','KKKKKYYKKKKK','KNYNKYYKNYNK','KNYNNKKNNYNK','KNYNNNNNNYNK','KNYNNNNNNYNK','KKKKKKKKKKKK'];
const RAYO=['.....KKKK','....KYYK.','...KYYK..','..KYYKKK.','.KYYYYYK.','.KKKYYK..','...KYK...','..KYK....','..KK.....'];
const COR=['.KK.KK.','KRRKRRK','KRWRRRK','KRRRRRK','.KRRRK.','..KRK..','...K...'];
const MON=['..KKKK..','.KYYYYK.','KYYWYYYK','KYWYYNYK','KYWYYNYK','KYYNNYYK','.KYYYYK.','..KKKK..'];
const osc=h=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*.66).toString(16).padStart(2,'0')).join('');
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cache={};
function pinta(g,d,x,y,c){d.forEach((f,j)=>[...f].forEach((l,i)=>{if(l==='.')return;g.fillStyle=l==='C'?c:l==='D'?osc(c):PAL[l];g.fillRect(x+i,y+j,1,1)}))}
function spr(k,d,c='#888888'){const id=k+c;if(!cache[id]){const v=lienzo(d[0].length,d.length);pinta(v.getContext('2d'),d,0,0,c);cache[id]=v.toDataURL()}return cache[id]}
const img=(u,cl='')=>`<img class="px ${cl}" src="${u}" alt="">`;
const im=(u,x,y,w,h,x2='')=>`<image class="px" href="${u}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${x2}/>`;
const heroU=e=>spr('h'+e.av,HER[e.av].d,e.c);
const hero=(e,cl)=>img(heroU(e),cl);
const jefeU=()=>IMAGENES.glitch||spr('jefe',JEFE);
const jefe=()=>`<img class="${IMAGENES.glitch?'':'px '}jefe" src="${jefeU()}" alt="">`;
const corazon=on=>on?img(spr('cor',COR)):img(spr('cor0',COR.map(f=>f.replace(/[RW]/g,'G'))));
const moneda=()=>img(spr('mon',MON),'mon');

// ---------- mundos ----------
const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const px=(g,c,...r)=>{g.fillStyle=c;for(let i=0;i<r.length;i+=4)g.fillRect(r[i],r[i+1],r[i+2],r[i+3])};
const tri=(g,cx,y,h,a,b,p=1)=>{for(let j=0;j<h;j++){const w=Math.ceil((j+1)*p);px(g,a,cx-w,y+j,w,1);px(g,b,cx,y+j,w,1)}};
const K='#1b1333';
// Cada mundo: colores de suelo, adorno y monumento de 40x36 px con la base abajo
const MUN=[
 {n:'Pradera',s:['#63c74d','#57b944','#78d65c'],b:'#3fae49',a:g=>px(g,'#3a7d2c',2,5,4,1,'#fff'&&0,0,0,0)||px(g,'#ff3b5c',3,2,2,2)||px(g,'#ffd23f',3,3,1,1),
  d:g=>{px(g,K,7,17,26,19);px(g,'#f5dfb0',8,18,24,17);px(g,'#d9b878',22,18,10,17);tri(g,20,5,13,'#ff5a4d','#c9303f',1.35);px(g,'#5a3a1e',17,26,6,9);px(g,'#8fe3ff',11,22,4,4,26,22,4,4);px(g,K,32,2,1,16);px(g,'#ffd23f',33,2,6,4)}},
 {n:'Bosque',s:['#2f8f4e','#287f45','#38a05a'],b:'#1f9d6b',a:g=>{tri(g,4,0,6,'#1f6b3a','#154d2a',.7);px(g,'#5a3a1e',3,6,2,2)},
  d:g=>{for(const[x,y,h]of[[10,8,20],[30,10,18],[20,0,27]]){tri(g,x,y,h,'#2fa75a','#1a6b3a',.52);tri(g,x,y+3,6,'#6fdc7c','#3fae5a',.5);px(g,'#5a3a1e',x-2,y+h,4,36-y-h)}px(g,'#ffd23f',16,17,2,2,22,17,2,2)}},
 {n:'Cueva',s:['#6d6a86','#605d78','#7c7996'],b:'#ff6ad5',a:g=>{tri(g,4,1,4,'#7df9ff','#2ec4d6',.7);px(g,'#2ec4d6',2,5,5,2)},
  d:g=>{tri(g,20,4,32,'#8a87a6','#5b5874',.62);px(g,'#262038',12,22,16,14);px(g,'#262038',14,19,12,3);for(const[x,y,h]of[[7,22,13],[33,20,15],[20,24,11]]){tri(g,x,y,5,'#c9fbff','#4fd9ea',.7);px(g,'#7df9ff',x-3,y+5,3,h-5);px(g,'#22a8bd',x,y+5,3,h-5)}}},
 {n:'Desierto',s:['#f2c14e','#e6b23f','#fad06b'],b:'#ff8a3d',a:g=>px(g,'#2f9e44',3,0,2,8,0,3,2,3,1,5,2,1,6,1,2,3,5,3,2,1),
  d:g=>{tri(g,14,6,30,'#ffdf8a','#c98a2b',.47);tri(g,29,17,19,'#ffdf8a','#c98a2b',.55);px(g,'#a86c1c',3,34,22,1);for(let y=12;y<34;y+=5)px(g,'#e0ad4c',14-Math.floor((y-6)*.4),y,Math.floor((y-6)*.4),1);px(g,K,12,30,4,6)}},
 {n:'Nieve',s:['#e8f6ff','#d6ecfa','#ffffff'],b:'#4fa8ff',a:g=>{tri(g,4,0,6,'#ffffff','#9cc9e6',.7);px(g,'#5a3a1e',3,6,2,2)},
  d:g=>{tri(g,14,2,34,'#7fa3c4','#4b6d92',.42);tri(g,28,12,24,'#7fa3c4','#4b6d92',.48);tri(g,14,2,12,'#ffffff','#cfe6f7',.42);tri(g,28,12,8,'#ffffff','#cfe6f7',.48);px(g,'#ffffff',9,13,2,4,14,13,2,5,18,13,1,3)}},
 {n:'Volcán',s:['#4a3340','#3f2a37','#583d4b'],b:'#ff5a1f',a:g=>px(g,'#ff5a1f',1,4,6,3)||px(g,'#ffd23f',3,5,2,1),
  d:g=>{for(let j=0;j<26;j++){const w=5+Math.floor(j*.55);px(g,'#7a4a52',20-w,10+j,w,1);px(g,'#4d2c38',20,10+j,w,1)}px(g,'#ff5a1f',15,8,10,4,17,12,3,14,23,12,2,9);px(g,'#ffd23f',17,8,6,2,18,12,1,10);px(g,'#ff5a1f',12,2,3,3,24,0,3,3,28,5,2,2);px(g,'#ffd23f',19,2,3,4)}},
 {n:'Ciudad',s:['#3b3f73','#343867','#454a85'],b:'#23d5e8',a:g=>px(g,'#9aa0d0',3,2,1,6)||px(g,'#ffd23f',2,0,3,2),
  d:g=>{for(const[x,y,w,c,l]of[[2,12,10,'#23274f','#23d5e8'],[13,2,12,'#2d3163','#ff5fa8'],[26,9,12,'#23274f','#ffd23f']]){px(g,K,x-1,y-1,w+2,37-y);px(g,c,x,y,w,36-y);for(let j=y+3;j<33;j+=4)for(let i=x+2;i<x+w-2;i+=4)px(g,l,i,j,2,2)}px(g,'#ff3b5c',18,0,2,2)}},
 {n:'Castillo',s:['#5b2a6e','#4f2461','#6a337f'],b:'#c81d6b',a:g=>px(g,'#23e08a',1,3,3,1,3,4,4,1,2,6,3,1),
  d:g=>{px(g,K,3,6,34,30);px(g,'#7d6f96',4,16,32,20);px(g,'#5a4d73',24,16,12,20);px(g,'#8f81a8',4,7,8,29);px(g,'#5a4d73',28,7,8,29);px(g,K,4,6,2,3,8,6,2,3,28,6,2,3,32,6,2,3);for(let x=13;x<28;x+=4)px(g,'#7d6f96',x,13,2,3);px(g,K,15,24,10,12);px(g,'#23e08a',17,27,2,2,21,27,2,2);px(g,'#ff3b5c',7,12,2,4,31,12,2,4)}}];
MUN[0].a=g=>{px(g,'#3a9d3a',1,5,1,2,4,4,1,3,6,5,1,2);px(g,'#ff3b5c',3,1,3,3);px(g,'#ffd23f',4,2,1,1)};
const monU=i=>{if(!cache['m'+i]){const c=lienzo(40,36);MUN[i].d(c.getContext('2d'));cache['m'+i]=c.toDataURL()}return cache['m'+i]};
const TRUCOS=['','Para sumar 9, suma 10 y quita 1.','Busca amigos del 10: en 7 + 8 + 3, junta primero 7 y 3.','Para restar 9, quita 10 y devuelve 1.','Si 3 + 5 son 8, 30 + 50 son 80 y 300 + 500 son 800.','Restar también es buscar cuánto falta: de 58 a 60 van 2.','Para 400 − 198, quita 200 y devuelve 2: quedan 202.','El Glitch se ha reiniciado y los números vuelven a funcionar.'];

// ---------- mapa: 1600x700, un píxel = 4 unidades ----------
const V=[[130,290],[450,240],[770,290],[1090,240],[1430,320],[1180,575],[730,560],[240,585]];
const CT=[[285,360],[610,170],[930,380],[1290,160],[1610,600],[950,660],[490,470]];
const punto=(s,t)=>{const a=V[s],c=CT[s],b=V[s+1],k=1-t;return[0,1].map(i=>k*k*a[i]+2*k*t*c[i]+t*t*b[i])};
const sitio=(i,seg)=>i>=7*seg?V[7]:punto(Math.floor(i/seg),i%seg/seg);
const especial=(i,seg)=>i%seg!==1?'':['turbo','cofre',''][Math.floor(i/seg)%3];
let suelo='';
function terreno(){
 if(suelo)return suelo;const OX=200,OY=125,W=800,H=425,c=lienzo(W,H),g=c.getContext('2d'),r=azar(7),P=[];
 for(let s=0;s<7;s++)for(let t=0;t<1;t+=.02)P.push(punto(s,t).map(n=>n/4));
 const bio=(x,y)=>{let m=1e9,k=0;V.forEach((v,i)=>{const d=(x-v[0]/4)**2+((y-v[1]/4+12)*1.25)**2;if(d<m){m=d;k=i}});return k};
 for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const jx=Math.floor(x/8)*8,jy=Math.floor(y/8)*8,h=((jx*73+jy*151)%17)-8,k=bio(x-OX+h,y-OY+((jx*31+jy*57)%13)-6),q=r();px(g,MUN[k].s[q<.1?2:q<.28?1:0],x,y,2,2)}
 const libre=(x,y,d)=>P.every(p=>(p[0]-x)**2+(p[1]-y)**2>d*d)&&V.every(v=>Math.abs(v[0]/4-x)>27||y>v[1]/4+22||y<v[1]/4-46);
 const pts=[];for(let i=0;i<1500;i++){const x=r()*W-OX,y=r()*H-OY;if(libre(x,y,17)&&pts.every(p=>(p[0]-x)**2+(p[1]-y)**2>330))pts.push([x,y])}
 pts.sort((a,b)=>a[1]-b[1]).forEach(([x,y])=>{g.save();g.translate(Math.round(x+OX-4),Math.round(y+OY-4));g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,7,9,2);MUN[bio(x,y)].a(g);g.restore()});
 for(const[co,w,dy]of[['rgba(27,19,51,.45)',13,2],['#8a5a33',13,0],['#e8c98a',9,0]])for(const p of P)px(g,co,Math.round(p[0]+OX-w/2),Math.round(p[1]+OY-w/2+dy),w,w);
 return suelo=c.toDataURL()}
const bloque=(x,y,z,a,b)=>`<rect x="${x-z}" y="${y-z+6}" width="${2*z}" height="${2*z}" fill="${K}"/><rect x="${x-z}" y="${y-z}" width="${2*z}" height="${2*z}" fill="${K}"/><rect x="${x-z+4}" y="${y-z+4}" width="${2*z-8}" height="${2*z-8}" fill="${b}"/><rect x="${x-z+4}" y="${y-z+4}" width="${2*z-12}" height="${2*z-12}" fill="${a}"/>`;
function mapa(seg,eqs){
 let p='';for(let i=1;i<7*seg;i++){if(i%seg===0)continue;const[x,y]=sitio(i,seg).map(Math.round),e=especial(i,seg);
  p+=e==='turbo'?bloque(x,y,27,'#23d5e8','#138fa0')+im(spr('ray',RAYO),x-18,y-18,36,36):e?bloque(x,y,29,'#ff9f43','#c4661a')+im(spr('cof',COFRE),x-20,y-17,40,34):bloque(x,y,17,'#fff','#c9c2e0')}
 const pu=MUN.map((m,i)=>{const[x,y]=V[i],w=m.n.length*15+30;return bloque(x,y,24,'#ffd23f','#d99a14')+im(monU(i),x-80,y-158,160,144)+(i===7?(IMAGENES.glitch?`<image href="${IMAGENES.glitch}" x="${x-150}" y="${y-124}" width="100" height="100"/>`:im(spr('jefe',JEFE),x-128,y-118,80,76)):'')+`<rect x="${x-w/2}" y="${y+36}" width="${w}" height="34" fill="${K}"/><text x="${x}" y="${y+61}" font-size="25" fill="${i===7?'#ffd23f':'#fff'}">${m.n}</text>`}).join('');
 return`<svg class="map" viewBox="0 0 1600 700" role="img" aria-label="Mapa de ocho mundos, de la Pradera al Castillo del Glitch">${im(terreno(),-800,-500,3200,1700)}${p}${pu}<g id="aves">${eqs.map((e,i)=>`<g id="ave${i}">${e.ch?im(heroU(e),-24,-54,48,54):im(heroU(e),-35,-80,70,80)}${e.lab?`<rect x="-17" y="${e.ch?-78:-108}" width="34" height="26" fill="${K}"/><text y="${e.ch?-58:-88}" font-size="22" fill="#fff">${e.lab}</text>`:''}</g>`).join('')}</g></svg>`}
// ---------- escenas ----------
const fondo=(k,w=300,h=105,id='f')=>{const n=id+k+w;if(cache[n])return cache[n];const c=lienzo(w,h),g=c.getContext('2d'),r=azar(11+k),m=MUN[k],ho=Math.round(h*.7);
 px(g,m.b,0,0,w,h);g.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<9;i++){const x=Math.floor(r()*w),y=Math.floor(r()*ho*.5);g.fillRect(x,y,18,4);g.fillRect(x+4,y-3,9,3)}
 g.globalAlpha=.4;for(let i=0;i<w;i+=14){const a=10+Math.floor(r()*24);px(g,m.s[1],i,ho-a,14,a)}g.globalAlpha=1;
 px(g,m.s[0],0,ho,w,h-ho);for(let i=0;i<260;i++)px(g,m.s[1+(r()>.5)],Math.floor(r()*w/2)*2,ho+Math.floor(r()*(h-ho)/2)*2,2,2);px(g,m.s[2],0,ho,w,2);
 for(let i=0;i<7;i++){g.save();g.translate(Math.floor((i+r())*w/7),ho-6+Math.floor(r()*6));m.a(g);g.restore()}
 return cache[n]=c.toDataURL()};
const BC=['#ff5fa8','#ff9f43','#23d5e8','#8b3fd6','#ff3b5c','#ffd23f','#5ad66f','#23e08a'];
const escena=(e,k)=>`<svg class="esc" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${IMAGENES['mundo'+(k+1)]?`<image href="${IMAGENES['mundo'+(k+1)]}" x="-200" y="-430" width="1600" height="900"/>`:im(fondo(k),0,0,1200,420)}<g class="bota">${im(heroU(e),200,102,210,240)}</g><g class="bota b2">${im(spr('bug',BUG,BC[k]),770,117,210,225)}</g></svg>`;
const portada=()=>IMAGENES.portada?`<img class="foto" src="${IMAGENES.portada}" alt=""><svg viewBox="0 0 640 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${[[0,'#c81d3a',30],[1,'#1c6dd0',180],[3,'#7a3fb0',330],[5,'#1b7f45',480]].map(([a,c,x],i)=>im(spr('h'+a,HER[a].d,c),x,i%3?736:704,126,144)).join('')}</svg>`:`<svg viewBox="0 0 640 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${im(fondo(0,160,225,'p'),0,0,640,900)}${im(monU(7),180,330,320,288)}${im(spr('jefe',JEFE),220,190,240,228,'class="bota"')}${[[0,'#c81d3a',30],[1,'#1c6dd0',180],[3,'#7a3fb0',330],[5,'#1b7f45',480]].map(([a,c,x],i)=>im(spr('h'+a,HER[a].d,c),x,i%3?690:650,126,144)).join('')}</svg>`;
// Recta de saltos (esquema: los saltos pequeños se agrandan para poder leerlos)
function recta(op,ini,filas,resto){
 const col=op==='+'?'#1d8a3e':'#d6204a',tot=filas.reduce((a,f)=>a+f.p,0)+resto||1;
 const it=[...filas.map(f=>({w:f.p,l:(op==='+'?'+':'−')+f.p,v:f.ac})),...(resto?[{w:resto,l:'',v:'?',r:1}]:[])];
 const ws=it.map(i=>Math.max(i.w/tot,.13)),s=ws.reduce((a,b)=>a+b,0),X0=60,A=880;let x=op==='+'?X0:X0+A;
 let o=`<path d="M20 112H980" stroke="${K}" stroke-width="6"/>`;
 const m=(x,v,c)=>`<rect x="${x-10}" y="102" width="20" height="20" fill="${c}" stroke="${K}" stroke-width="4"/><text x="${x}" y="152" font-size="32" fill="${K}">${v}</text>`;
 let mk=m(x,ini,'#fff');
 it.forEach((i,k)=>{const n=x+(op==='+'?1:-1)*ws[k]/s*A,c=(x+n)/2,h=Math.min(88,34+Math.abs(n-x)*.24);
  o+=`<path d="M${x} 104Q${c} ${104-h*1.7} ${n} 104" fill="none" stroke="${i.r?'#9a93b5':col}" stroke-width="6" ${i.r?'stroke-dasharray="8 10"':''}/><text x="${c}" y="${90-h*.85}" font-size="30" fill="${col}">${i.l}</text>`;
  mk+=m(n,i.v,i.r?'#fff':'#ffd23f');x=n});
 return`<svg class="rec" viewBox="0 -18 1000 178" role="img" aria-label="Recta con los saltos">${o}${mk}</svg>`}
