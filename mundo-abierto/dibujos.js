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
const estrella=cl=>img(dib('est',15,15,g=>{px(g,'#ffd23f',7,1,1,13,6,3,3,10,5,5,5,6,1,5,13,2,2,7,11,1,3,8,9,1,4,9,7,2,3,11,4,2,8,11,4,2,2,13,2,1,11,13,2,1);px(g,'#fff3b8',6,5,1,3)}),cl||'mon');
// ---------- iconos de los cinco tipos de lugar, 16x16 ----------
const ICO={
 M:g=>{for(let j=0;j<11;j++)px(g,j<4?'#fff':'#b87a42',7-Math.floor(j*.6),3+j,2+2*Math.floor(j*.6),1);px(g,'#fff',6,7,1,1,8,7,1,1);for(let j=0;j<7;j++)px(g,j<2?'#fff':'#8a5530',12-Math.floor(j*.5),7+j,1+2*Math.floor(j*.5),1);px(g,'#5fb85a',1,13,14,2)},
 I:g=>{px(g,'#2f8fd0',1,12,14,3);el(g,'#f0d877',8,12,5,1.6);px(g,'#8a5530',8,5,2,7,7,8,1,3);px(g,'#43b866',4,3,5,2,3,5,2,2,9,2,4,2,12,4,2,3,8,1,2,2);px(g,'#fff',2,14,3,1,10,14,3,1)},
 C:g=>{px(g,'#b87a42',1,6,6,9);px(g,'#8a5530',5,8,2,7);px(g,'#5fb85a',1,4,7,3);px(g,'#2f8fd0',7,10,8,5);px(g,'#fff',7,9,2,1,10,10,2,1,13,9,2,1,8,12,3,1,12,13,2,1)},
 R:g=>{px(g,'#5fb85a',2,2,12,12);px(g,'#4fb4f5',9,2,3,2,8,4,3,2,5,5,4,3,4,7,3,2,5,9,5,2,8,10,4,2,9,12,3,2);px(g,'#fff',10,2,1,1,6,6,2,1,7,10,2,1)},
 P:g=>{px(g,'#6b3d14',7,10,2,5);el(g,'#2f8f3f',7.5,7,5,4.4);el(g,'#5fc85a',6.5,5.6,3.2,2.6);px(g,'#ffd23f',10,8,2,2,5,9,1,1)}};
const ico=(z,cl='ico')=>img(dib('i'+z,16,16,ICO[z]),cl);
const portada=()=>`<svg viewBox="0 0 640 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><clipPath id="luz"><path d="M-60 330H250V390H330V470H420V560H560V620H700V960H-60Z"/></clipPath></defs>${im('espana-niebla.png',-560,120,1271,820)}${im('espana.png',-560,120,1271,820,'clip-path="url(#luz)"')}${im(spr('jefe',JEFE),390,300,190,190,'class="bota"')}${[[0,'#c81d3a',30],[1,'#1c6dd0',180],[3,'#7a3fb0',330],[5,'#1b7f45',480]].map(([a,c,x],i)=>im(spr('h'+a,HER[a].d,c),x,i%3?690:650,126,144)).join('')}</svg>`;
