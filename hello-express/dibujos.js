'use strict';
// ---------- Pictures, 200 x 200. The words are ARASAAC pictograms; the train and the icons are drawn here ----------
const INK='#2a2150';
const HEX={red:'#e63946',blue:'#2f6fe0',yellow:'#ffd02e',green:'#35a853',pink:'#ff8fbd',orange:'#ff8a1f',purple:'#8a4bd0',brown:'#8a5a34',black:'#2b2b33',white:'#ffffff'};
const svg=(s,cl='',vb='0 0 200 200')=>`<svg class="${cl}" viewBox="${vb}" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const G=(s,x=0,y=0,k=1,r=0)=>`<g transform="translate(${x} ${y}) scale(${k}) rotate(${r})">${s}</g>`;
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const txt=(t,x,y,s,f=INK)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${f}" stroke="none" font-family="'Baloo 2',Andika,sans-serif">${t}</text>`;

// ---------- toys ----------
// pictograms: ARASAAC (Sergio Palao, Gobierno de Aragón, CC BY-NC-SA), in pictos.js, made with generar-pictos.py
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');
const TOYART=Object.fromEntries('ball car doll drum puzzle scooter teddy train'.split(' ').map(t=>[t,()=>AR(t)])),TOYC={};
const LOCO=c=>R(26,48,60,76,8,c)+R(38,60,36,30,4,'#c9efff')+P('M18 48H94','none','stroke-width="14"')+R(86,82,82,46,14,c)+P('M132 82V46H156V82Z','#3a3550')+P('M126 44H162','none','stroke-width="12"')+C(104,74,9,'#ffd02e')+R(18,124,158,16,5,'#3a3550')+C(50,150,21,'#ffd02e')+C(100,152,17,'#ffd02e')+C(144,152,17,'#ffd02e')+C(50,150,5,INK)+C(100,152,4,INK)+C(144,152,4,INK)+P('M176 140L192 158H172Z','#ffd02e');
// adj: big, small, new, old
function toy(t,adj,c){c=c||TOYC[t];
 if(adj==='small')return svg(P('M14 190H186','none','stroke-width="5" opacity=".25"')+G(TOYART[t](c),60,108,.41),'pic');
 if(adj==='big')return svg(P('M14 190H186','none','stroke-width="5" opacity=".25"')+G(TOYART[t](c),-2,-6,1.03),'pic');
 if(adj==='new')return svg(G(TOYART[t](c),16,24,.86)+[[26,40,15],[178,30,18],[182,166,13],[18,170,11]].map(a=>P(`M${a[0]} ${a[1]-a[2]}Q${a[0]+2} ${a[1]-2} ${a[0]+a[2]} ${a[1]}Q${a[0]+2} ${a[1]+2} ${a[0]} ${a[1]+a[2]}Q${a[0]-2} ${a[1]+2} ${a[0]-a[2]} ${a[1]}Q${a[0]-2} ${a[1]-2} ${a[0]} ${a[1]-a[2]}Z`,'#ffd02e','stroke-width="4"')).join('')+P('M100 26L70 8V44ZM100 26L130 8V44Z','#ff5f8f')+C(100,26,8,'#ff5f8f'),'pic');
 if(adj==='old'){const w=(x,y,r)=>G(R(-19,-15,38,30,4,'#e6c98f','stroke-dasharray="7 6" stroke-width="4"'),x,y,1,r);
  return svg(G(AR(t+'_old'),16,20,.86)+P('M8 8L58 8M8 8L8 58M8 8L44 44M30 8Q28 28 8 30M50 8Q46 44 8 50','none','stroke="#8d88a3" stroke-width="4"')+C(168,42,12,'#d8d2c4','stroke="#8d88a3" stroke-width="4"')+C(184,58,7,'#d8d2c4','stroke="#8d88a3" stroke-width="4"')+C(26,182,8,'#d8d2c4','stroke="#8d88a3" stroke-width="4"'),'pic')}
 return svg(TOYART[t](c),'pic')}

// ---------- people ----------
const NENA=['rabbit','lion'];
// a boy or a girl (the voice decides), or somebody with a feeling
const friend=(sp,st)=>pic(st||(NENA.includes(sp)?'girl':'boy'));
const mascota=sp=>svg(star(26,40,17)+star(176,34,20)+AR(sp,22,40,156,150),'pic');
const mini=(sp,x,y,k)=>G(AR(sp,-10,20,220,150,'xMidYMax meet'),x,y,k);
// "Teacher says"
const ACT={'Sit down.':'sit','Stand up.':'stand','Listen.':'listen','Look.':'look','Be quiet.':'silence','Line up.':'line'};
const accion=a=>pic(ACT[a]);

// ---------- numbers, colours, talk ----------
const num=n=>pic('n'+n);
const pote=c=>pic('c_'+c);
const globo=(c,on)=>pic(on?'balloon_'+c:'balloon');
const boca=()=>svg(P('M26 36H174Q188 36 188 50V122Q188 136 174 136H96L60 172V136H26Q12 136 12 122V50Q12 36 26 36Z','#fff')+P('M44 68H156M44 96H118','none','stroke="#a79fc7" stroke-width="10"'),'pic');
const siNo=ok=>pic(ok?'yes':'no');
const gato=()=>pic('cat');

// ---------- a toy from old things ----------
const reci={bottle:()=>pic('bottle'),wheels:()=>svg([[4,4],[102,4],[4,102],[102,102]].map(a=>AR('wheel',a[0],a[1],94)).join(''),'pic'),string:()=>pic('string'),banana:()=>pic('banana'),sock:()=>pic('sock'),
 made:n=>svg(P('M10 178H190','none','stroke-width="5" opacity=".3"')+(n>0?`<g transform="rotate(90 100 100)">${AR('bottle',6,-4,190)}</g>`:R(14,74,172,50,20,'none','stroke-dasharray="12 11"'))+(n>1?AR('wheel',28,112,64)+AR('wheel',112,112,64):'')+(n>2?P('M190 100Q206 70 184 56T170 20','none','stroke="#5b9bd5"'):''),'pic')};

// ---------- Canada and staying calm ----------
const CAN={"Let's skate on the ice!":()=>pic('skate'),"Let's go in a canoe!":()=>pic('canoe'),"Let's walk in the mountains!":()=>pic('walk'),beach:()=>pic('beach')};
const TRUC={'Breathe.':()=>pic('breathe'),'Drink water.':()=>pic('drink'),'Hug a cushion.':()=>pic('cushion'),'Count to ten.':()=>pic('count')};

// ---------- Christmas ----------
const XM={'Christmas tree':()=>AR('xtree'),star:c=>AR(c?'star_'+c:'star'),bell:c=>AR(c?'bell_'+c:'bell'),present:()=>AR('present'),stocking:c=>AR(c?'stocking_'+c:'stocking'),'Father Christmas':()=>AR('santa'),reindeer:()=>AR('reindeer')};
const nav=(w,c)=>svg(XM[w](c),'pic');
const navT=(w,adj)=>svg(P('M14 194H186','none','stroke-width="5" opacity=".25"')+(adj==='big'?XM[w]():G(XM[w](),60,112,.42)),'pic');
const SPOT=[[100,72],[82,104],[122,106],[100,132],[62,140],[140,140],[76,168],[124,168],[46,178],[156,178],[100,162],[104,102],[86,144],[118,146],[62,172],[142,172]];
const arbol=(L,cl='pic')=>svg(AR('fir',14,18,172,194,'none')+AR('star',80,-6,40)+L.slice(-16).map((o,i)=>{const k=(o.k||.13)*1.25;return G(XM[o.w](o.c),100+(SPOT[i][0]-100)*.8-k*100,SPOT[i][1]-k*100,k)}).join(''),cl,'0 -8 200 222');
const tarjeta=n=>svg(R(22,6,156,188,8,'#fff')+AR(n>0?'fir':'fir_blank',48,30,104,100)+(n>1?AR('star',82,8,36):'')+(n>2?txt('Merry',100,158,24,'#e63946')+txt('Christmas!',100,183,24,'#e63946'):P('M52 158H148M62 178H138','none','stroke="#cfcbe0" stroke-width="5"')),'pic');
const lapiz=pote;
const rotulo=(t,s=30)=>svg(R(12,56,176,88,14,'#fff6de')+t.split('|').map((l,i,a)=>txt(l,100,a.length>1?94+i*32:112,s,'#e63946')).join(''),'pic');

// ---------- train ----------
const TEAM={red:{n:'Red',sp:'fox',c:'#e63946'},blue:{n:'Blue',sp:'bear',c:'#2f6fe0'},green:{n:'Green',sp:'frog',c:'#2f9a4c'},yellow:{n:'Yellow',sp:'lion',c:'#ffc81f'}};
const maquina=()=>svg(P('M150 18Q136 8 146 0M168 14Q176 2 166 -8','none','stroke="#fff" stroke-width="9"')+G(LOCO('#ff5a3c'),0,10,1),'loc','0 -12 200 196');
// an open wagon with n balls in it (two rows of five)
const vagoneta=n=>svg(Array.from({length:n},(_,i)=>AR('ball',12+i%5*34,(i>4?10:42),42)).join('')+P('M8 80H192L182 150H18Z','#2f6fe0')+P('M8 80H192','none','stroke-width="14"')+C(56,156,18,'#fff')+C(144,156,18,'#fff')+C(56,156,5,INK)+C(144,156,5,INK),'pic','0 0 200 180');
const vagon=(t,st)=>svg(mini(TEAM[t].sp,38,-4,.62)+P('M12 92H188L178 150H22Z',TEAM[t].c)+P('M12 92H188','none','stroke-width="14"')+C(56,156,18,'#fff')+C(144,156,18,'#fff')+C(56,156,5,INK)+C(144,156,5,INK),'vag','0 -12 200 196');
