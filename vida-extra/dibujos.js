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
const espejo=a=>a.map(f=>f+[...f].reverse().join(''));
const JEFE=espejo(['..K.......','.KPK....KK','.KPPK.KKPP','..KPPKPPPP','..KPPPPPPP','.KPPPPPPPP','.KPPYYKPPP','KPPPYYYKPP','KPPPKKYYPP','KPPPPPPPPP','KMPPKKKKKK','KMPKWKWKWK','KMPKKKKKKK','KMPPKWKWKW','.KMPPKKKKK','..KMMPPPPP','...KKMMMMM','..KPPKKKKK','..KKKK....']);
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
const jefe=()=>img(spr('jefe',JEFE),'jefe');
const corazon=on=>on?img(spr('cor',COR)):img(spr('cor0',COR.map(f=>f.replace(/[RW]/g,'G'))));
const moneda=()=>img(spr('mon',MON),'mon');

// ---------- dibujos con contorno automático ----------
const K='#1b1333';
const px=(g,c,...r)=>{g.fillStyle=c;for(let i=0;i<r.length;i+=4)g.fillRect(r[i],r[i+1],r[i+2],r[i+3])};
const el=(g,c,cx,cy,rx,ry=rx)=>{g.fillStyle=c;for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/(rx+.3))**2+((y-cy)/(ry+.3))**2<=1)g.fillRect(x,y,1,1)};
function dib(id,w,h,fn){
 if(cache[id])return cache[id];const c=lienzo(w,h),g=c.getContext('2d');fn(g);
 const d=g.getImageData(0,0,w,h).data,op=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>0;g.fillStyle=K;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!op(x,y)&&(op(x-1,y)||op(x+1,y)||op(x,y-1)||op(x,y+1)))g.fillRect(x,y,1,1);
 return cache[id]=c.toDataURL()}
// Iconos de las seis barras, 16x16
const ICO={
 B:g=>{el(g,'#ff5f93',5,6,3.4);el(g,'#ff5f93',10,6,3.4);for(let j=0;j<6;j++)px(g,'#ff5f93',2+j,8+j,12-2*j,1);px(g,'#ffc2d6',4,4,2,2)},
 D:g=>{for(let j=0;j<13;j++){const w=j<7?6:6-Math.ceil((j-6)*.9);px(g,'#43b866',8-w,2+j,w,1);px(g,'#2c8a49',8,2+j,w,1)}px(g,'#fff',7,4,2,7,5,6,6,2)},
 M:g=>{for(let i=0;i<10;i++){px(g,i<5?'#ff5a3c':'#ffd23f',2+i,9-i+0,4,4)}px(g,'#ffc0b0',4,9,1,1,6,7,1,1)},
 H:g=>{el(g,'#ff9f1c',5.5,9,4,4.6);el(g,'#ff9f1c',9.5,9,4,4.6);px(g,'#ffe0a3',3,7,2,2);px(g,'#6b3d14',7,2,1,3);px(g,'#4cb84c',8,2,4,2)},
 G:g=>{px(g,'#2f3f7a',4,1,9,14);px(g,'#6fd0ff',5,3,7,9);px(g,'#fff',6,4,2,1,6,6,4,1);px(g,'#fff',8,13,1,1)},
 R:g=>{px(g,'#8f4fd0',2,5,12,9);px(g,'#6d35a8',2,11,12,3);px(g,'#8f4fd0',5,2,6,1,5,3,1,2,10,3,1,2);px(g,'#fff',7,6,2,7,5,8,6,2)}};
const ico=(z,cl='ico')=>img(dib('i'+z,16,16,ICO[z]),cl);
const estrella=cl=>img(dib('est',15,15,g=>{px(g,'#ffd23f',7,1,1,13,6,3,3,10,5,5,5,6,1,5,13,2,2,7,11,1,3,8,9,1,4,9,7,2,3,11,4,2,8,11,4,2,2,13,2,1,11,13,2,1);px(g,'#fff3b8',6,5,1,3)}),cl||'mon');
const ojos=(g,x1,x2,y,c='#fff')=>{for(const[x,s]of[[x1,1],[x2,-1]]){px(g,c,x,y,4,4);px(g,K,x+(s>0?2:0),y+1,2,2);px(g,K,x+(s>0?0:2),y-1,2,1,x+(s>0?2:0),y,2,1)}};
const boca=(g,x,y,w)=>{px(g,K,x,y,w,4);for(let i=0;i<w-1;i+=3)px(g,'#fff',x+i+1,y,1,1,x+i+1,y+3,1,1)};
// Jefes, 32x32
const JEF={
 gripon:g=>{for(let a=0;a<8;a++){const c=Math.cos(a*Math.PI/4),s=Math.sin(a*Math.PI/4);for(let r=9;r<14;r++)px(g,'#2c8a49',Math.round(15.5+c*r)-1,Math.round(15.5+s*r)-1,2,2);el(g,'#ff5a4d',15.5+c*13,15.5+s*13,1.6)}el(g,'#2c8a49',15.5,16.5,10);el(g,'#4fd06a',15,15.5,9.4);el(g,'#9bf0a4',10.5,10.5,2,1.4);ojos(g,9,18,12);boca(g,11,19,10)},
 llama:g=>{for(let a=0;a<12;a++){const c=Math.cos(a*Math.PI/6),s=Math.sin(a*Math.PI/6);for(let r=9;r<(a%2?13:15);r++)px(g,a%2?'#ff8a1f':'#ff5a1f',Math.round(15.5+c*r)-1,Math.round(15.5+s*r)-1,2,2)}el(g,'#ff8a1f',15.5,16,9.6);el(g,'#ffd23f',15,15.4,9);el(g,'#fff3b8',11,10.5,2.4,1.4);ojos(g,9,18,12);boca(g,11,19,10)},
 panta:g=>{px(g,'#2a2f5c',6,2,20,27);px(g,'#454c8c',6,2,18,2);px(g,'#23d5e8',8,5,16,20);px(g,'#0f8fa8',8,20,16,5);ojos(g,10,18,9);boca(g,11,16,10);px(g,'#fff',14,27,4,1);px(g,'#2a2f5c',3,14,3,2,2,16,2,4,26,14,3,2,28,16,2,4);px(g,'#ff3b5c',22,3,2,1)},
 nube:g=>{el(g,'#7a869c',9,17,6.5);el(g,'#7a869c',22,17,6.5);el(g,'#7a869c',15.5,12,8);px(g,'#7a869c',6,17,20,7);el(g,'#a9b6c9',15,10.5,6,5);el(g,'#a9b6c9',8,15,4.5,4);el(g,'#a9b6c9',21,15,5,4);px(g,'#a9b6c9',8,13,16,6);ojos(g,9,18,13);px(g,K,12,20,8,2);px(g,'#6fd0ff',8,26,2,4,15,27,2,4,22,26,2,4);px(g,'#ffd23f',19,24,3,2,18,26,3,2,19,28,1,2)},
 bulo:g=>{px(g,'#6b2f8f',9,3,14,7);px(g,'#ffd23f',9,8,14,2);px(g,'#6b2f8f',5,10,22,2);el(g,'#ffc9a3',15.5,17,8,6.5);ojos(g,9,18,13);for(let i=0;i<9;i++)px(g,'#ffc9a3',14+i,17+Math.floor(i/3),4,3);px(g,'#ff8f7a',22,19,3,3);px(g,K,10,21,8,2);px(g,'#6b2f8f',7,24,17,6);px(g,'#8b4fb8',7,24,8,6);px(g,'#4fd06a',2,22,4,7);px(g,'#fff',3,20,2,2,3,25,2,2)},
 platano:g=>{for(let j=0;j<13;j++){px(g,'#ffd23f',12-Math.floor(j*.1),2+j,8,1);}px(g,'#6b3d14',14,1,4,2);el(g,'#ffd23f',15.5,16,7.5,7);for(let j=0;j<9;j++){const w=Math.floor(j*1.25);px(g,'#ffd23f',9-w,19+j,6,2,17+w,19+j,6,2);px(g,'#d99a14',9-w,20+j,2,1,21+w,20+j,2,1)}px(g,'#fff3b8',12,5,2,8,12,21,8,6);ojos(g,10,18,12);boca(g,12,18,8)},
 nervio:g=>{for(const[x,y]of[[4,5],[8,1],[15,0],[22,1],[26,5],[2,12],[28,12]])for(let i=0;i<9;i++)px(g,'#5a3fa8',Math.round(x+(15.5-x)*i/9),Math.round(y+(16-y)*i/9),2,2);el(g,'#6a4bc4',15.5,17.5,9.5,9);el(g,'#9d83ee',15,16.5,8.8,8);el(g,'#cfc0ff',10.5,11.5,2.2,1.3);px(g,'#fff',8,13,6,6,17,13,6,6);px(g,K,10,15,2,2,19,15,2,2);px(g,K,10,22,2,1,12,21,2,1,14,22,2,1,16,21,2,1,18,22,2,1,20,21,1,1);px(g,'#6fd0ff',25,13,2,3)},
 glitch:g=>{}};
const jefeU=id=>id==='glitch'?spr('jefe',JEFE):dib('j'+id,32,33,JEF[id]);
// Alimentos, 20x18
const ALI={
 ensalada:g=>{el(g,'#4cb84c',6,7,3.6);el(g,'#7ed957',10,5.5,3.6);el(g,'#4cb84c',14,7,3.6);el(g,'#ff4d4d',8,8,1.6);el(g,'#ff4d4d',13,8.5,1.6);for(let j=0;j<7;j++)px(g,j?'#e8eef7':'#fff',2+Math.floor(j*j*.16),9+j,16-2*Math.floor(j*j*.16),1)},
 brocoli:g=>{px(g,'#8fd16a',8,9,4,7);px(g,'#6cb14c',11,9,1,7);el(g,'#2f8f3f',5.5,7,3.4);el(g,'#2f8f3f',14,7,3.4);el(g,'#3fae49',9.7,5,4.2);px(g,'#7ed957',8,3,2,1,4,6,2,1,13,6,2,1)},
 zanahoria:g=>{for(let j=0;j<11;j++){const w=Math.max(1,4-Math.floor(j*.38));px(g,'#ff8a1f',10-w,6+j,w*2,1);px(g,'#d96a0c',10+w-1,6+j,1,1)}px(g,'#4cb84c',9,1,2,5,6,2,2,4,12,2,2,4);px(g,'#d96a0c',7,9,2,1,10,12,2,1)},
 tomate:g=>{el(g,'#e8352b',9.5,10,6.6,5.8);el(g,'#ff7a6b',7,7.5,1.8,1.2);px(g,'#3a9d3a',9,2,2,3,6,4,8,1,7,5,2,1,11,5,2,1)},
 calabacin:g=>{for(let i=0;i<13;i++)px(g,'#3f9a45',3+i,12-Math.floor(i*.6),4,5);for(let i=1;i<12;i+=2)px(g,'#8fd16a',4+i,13-Math.floor(i*.6),1,2);px(g,'#c9e8a0',16,3,2,3)},
 lentejas:g=>{for(let j=0;j<7;j++)px(g,j?'#3a7fd0':'#7fb2ee',2+Math.floor(j*j*.16),10+j,16-2*Math.floor(j*j*.16),1);el(g,'#8a4f24',9.5,8.5,6.5,2.4);px(g,'#c98a4a',6,7,2,1,10,8,2,1,13,7,2,1,8,9,2,1);px(g,'#ff8a1f',11,6,2,1)},
 pescado:g=>{el(g,'#5aa9e6',8.5,9,6.2,4);px(g,'#3a7fb8',14,6,2,6,16,4,2,3,16,11,2,3);px(g,'#bfe3ff',4,11,8,1);px(g,'#fff',4,7,2,2);px(g,K,4,8,1,1);px(g,'#3a7fb8',8,7,1,3,10,7,1,3,8,4,4,1)},
 huevo:g=>{el(g,'#ffffff',9.5,9,7.5,5.5);el(g,'#ffffff',6,11.5,4,3);el(g,'#ffb01f',10,8.5,3);px(g,'#ffe08a',9,7,2,1)},
 pollo:g=>{el(g,'#c9782e',8,7,5.6,4.8);el(g,'#e89a4c',7,6,3.6,2.8);px(g,'#fff4e0',12,11,3,3,14,13,3,2,13,14,2,2)},
 pan:g=>{el(g,'#a8652a',9.5,9,7.6,4.6);el(g,'#c98344',9,8,6.4,3.2);px(g,'#f0c98a',5,7,2,2,9,6,2,2,13,7,2,2);px(g,'#6b3d14',7,10,1,1,11,10,1,1)},
 arroz:g=>{el(g,'#e9d3a4',9.5,8,5.8,4);px(g,'#b88f4e',6,7,2,1,10,5,2,1,12,8,2,1,8,9,2,1);for(let j=0;j<6;j++)px(g,j?'#d9543a':'#f58a72',2+Math.floor(j*j*.2),10+j,16-2*Math.floor(j*j*.2),1)},
 pasta:g=>{for(const[x,y]of[[2,4],[9,2],[5,9],[12,8],[3,14],[11,13]])for(let i=0;i<6;i++)px(g,i%2?'#a86a2c':'#d99a4e',x+i,y+(i%2),1,3)},
 agua:g=>{for(let j=0;j<14;j++){const i=Math.floor(j/7);px(g,j<3?'#eaf7ff':'#7fd0ff',5+i,2+j,10-2*i,1)}px(g,'#ffffff',6,3,1,10);px(g,'#3fa4e0',13,5,1,9)},
 manzana:g=>{el(g,'#e8352b',7,10,4.4,5);el(g,'#e8352b',12,10,4.4,5);el(g,'#ff8a7a',5.5,8,1.4,1.6);px(g,'#6b3d14',9,2,1,4);px(g,'#4cb84c',10,2,4,2)},
 naranja:g=>{el(g,'#ff9f1c',9.5,9.5,6.4);el(g,'#ffd08a',7,6.5,1.8,1.3);px(g,'#4cb84c',9,1,5,2);px(g,'#d9780c',12,12,1,1,9,14,1,1,14,9,1,1)},
 refresco:g=>{px(g,'#d9263c',5,3,10,13);px(g,'#c9d2e0',6,2,8,1,6,16,8,1);px(g,'#ff7a8a',6,3,2,13);px(g,'#fff',5,8,10,3)},
 bollo:g=>{el(g,'#d9a05a',9.5,10,7,5);el(g,'#5a2f16',9.5,7.5,6,3);px(g,'#ff8fc0',6,6,1,2);px(g,'#fff',9,5,2,1,12,7,2,1);px(g,'#ffd23f',7,8,2,1)},
 salchicha:g=>{for(let i=0;i<12;i++){px(g,'#c94a35',3+i,5+Math.floor(Math.sin(i/3.8)*3)-1,3,4);px(g,'#a5341f',3+i,11+Math.floor(Math.sin(i/3.8)*3)-1,3,4)}px(g,'#ff9a85',6,5,3,1,6,11,3,1)},
 patatas:g=>{px(g,'#ffb01f',5,3,10,13);px(g,'#e08a0c',13,3,2,13);px(g,'#fff',5,2,10,1,5,16,10,1);el(g,'#d9263c',10,9,3.2);px(g,'#ffe08a',9,8,3,2)},
 zumo:g=>{px(g,'#ff9f1c',5,5,9,11);px(g,'#ffd08a',5,5,2,11);px(g,'#fff',7,9,6,4);px(g,'#ff9f1c',9,10,2,2);px(g,'#4fa8ff',11,1,1,4,12,1,3,1)}};
const ali=(k,cl='ali')=>img(dib('a'+k,20,18,ALI[k]),cl);
// ---------- lugares: 320x130, cielo con franjas, fondo y suelo ----------
const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const mez=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
function lugar(j){
 const id='l'+j.id;if(cache[id])return cache[id];const W=320,H=130,ho=96,c=lienzo(W,H),g=c.getContext('2d'),r=azar(91);
 for(let y=0;y<ho;y+=4)px(g,mez(j.c,j.l==='glitch'||j.l==='cuarto'?'#1b1333':'#ffffff',(j.l==='glitch'||j.l==='cuarto'?1-y/ho:y/ho)*.6),0,y,W,4);
 const nubes=()=>{for(let i=0;i<7;i++){const x=Math.floor(r()*W),y=8+Math.floor(r()*26);px(g,'rgba(255,255,255,.75)',x,y,26,5,x+5,y-4,13,4)}};
 const arbol=(x,y,s=1)=>{px(g,'#6b3d14',x-1,y-10*s,3,10*s);el(g,'#2f8f3f',x,y-15*s,7*s);el(g,'#4cb84c',x-1,y-17*s,5*s,4*s)};
 if(j.l==='cole'){nubes();el(g,mez(j.c,'#2f8f4e',.45),40,ho+8,60,26);el(g,mez(j.c,'#2f8f4e',.45),270,ho+8,80,30);
  px(g,'#c9654a',92,40,136,56);px(g,'#e0795a',92,40,136,6);px(g,'#f5dfb0',92,66,136,3);px(g,'#e0795a',140,24,40,16);px(g,'#fff',152,27,14,12);px(g,K,158,29,2,5,158,33,5,1);
  for(let x=99;x<222;x+=16)if(x<145||x>164)for(const y of[50,74])px(g,'#fff',x,y,11,11),px(g,'#8fd8f5',x+1,y+1,9,9),px(g,'#fff',x+5,y,1,11);px(g,'#5a3a1e',150,72,20,24);px(g,'#8a5a33',152,74,7,22,161,74,7,22);
  px(g,'#7ec46a',0,ho,W,H-ho);px(g,'#d9b98a',0,ho+8,W,16);for(const x of[20,60,250,296])arbol(x,ho+2)}
 else if(j.l==='parque'){nubes();el(g,mez(j.c,'#3a9d5a',.4),70,ho+14,110,46);el(g,mez(j.c,'#3a9d5a',.6),250,ho+16,120,38);px(g,'#6cc45a',0,ho,W,H-ho);px(g,'#7fd66c',0,ho,W,3);px(g,'#e8cf9a',0,ho+14,W,9);for(const x of[14,48,92,150,206,262,304])arbol(x,ho+3,x%4?1:1.3);px(g,'#8a5a33',116,ho-5,20,2,116,ho-9,20,2,118,ho-3,2,6,132,ho-3,2,6)}
 else if(j.l==='ciudad'){nubes();for(let x=0,i=0;x<W;i++){const w=20+Math.floor(r()*18),h=30+Math.floor(r()*42),c2=['#6a7aa8','#8a6fa0','#5a90a0','#b0707a'][i%4];px(g,c2,x,ho-h,w,h);px(g,mez(c2,'#1b1333',.25),x+w-4,ho-h,4,h);for(let y=ho-h+5;y<ho-5;y+=9)for(let q=x+4;q<x+w-7;q+=7)px(g,r()>.4?'#ffe9a0':'#cfe6f7',q,y,4,5);x+=w+1}px(g,'#9aa3b5',0,ho,W,H-ho);px(g,'#c3cad8',0,ho,W,7);for(let x=6;x<W;x+=30)px(g,'#fff',x,ho+18,16,3)}
 else if(j.l==='cuarto'){px(g,'#4a4590',0,0,W,ho);for(let x=0;x<W;x+=16)px(g,'#544f9e',x,0,8,ho);px(g,'#1b1333',120,14,70,46);px(g,'#263a78',123,17,64,40);el(g,'#fff3b8',172,28,6);for(let i=0;i<12;i++)px(g,'#fff',126+Math.floor(r()*56),19+Math.floor(r()*34),1,1);px(g,'#fff',154,17,2,40,123,36,64,2);px(g,'#8a5a33',0,ho,W,H-ho);for(let y=ho+5;y<H;y+=8)px(g,'#754a28',0,y,W,1);px(g,'#6b3d14',14,62,4,40,88,74,4,28);px(g,'#e0457b',18,80,70,16);px(g,'#fff',20,74,18,8);px(g,'#6b3d14',226,48,70,48);px(g,'#4a2a10',230,52,62,18,230,74,62,18);for(let x=232,i=0;x<288;x+=5,i++)px(g,['#ff5a4d','#ffd23f','#4fd06a','#4fa8ff'][i%4],x,56+i%3,4,14-i%3,x,78+i%2,4,14-i%2);px(g,'#7d6fd0',110,ho+12,90,14)}
 else{for(let i=0;i<60;i++)px(g,['#23e08a','#ff3b8d','#23d5e8'][i%3],Math.floor(r()*W),Math.floor(r()*ho),2+Math.floor(r()*14),1);for(let x=0;x<W;x+=22){const h=18+Math.floor(r()*36);px(g,'#3a1550',x,ho-h,20,h);px(g,'#23e08a',x+5,ho-h+6,3,3,x+12,ho-h+6,3,3)}px(g,'#2b0f3d',0,ho,W,H-ho);for(let x=0;x<W;x+=12)px(g,'#a03fc0',x,ho,8,1,x+4,ho+10,8,1,x,ho+22,8,1)}
 return cache[id]=c.toDataURL()}
const portada=()=>`<svg viewBox="0 0 640 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${im(lugar(JEFES[1]),-840,0,2216,900)}${im(jefeU('gripon'),225,300,200,206,'class="bota"')}${im(jefeU('panta'),20,360,160,165,'class="bota b2"')}${im(jefeU('platano'),462,360,160,165,'class="bota b2"')}${[[0,'#c81d3a',30],[1,'#1c6dd0',180],[3,'#7a3fb0',330],[5,'#1b7f45',480]].map(([a,c,x],i)=>im(spr('h'+a,HER[a].d,c),x,i%3?690:650,126,144)).join('')}</svg>`;
