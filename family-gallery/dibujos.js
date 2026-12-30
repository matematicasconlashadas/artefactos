'use strict';
// ---------- Pictures, 200 x 200. The words are ARASAAC pictograms (Sergio Palao, Gobierno de Aragón, CC BY-NC-SA), in pictos.js; frames and icons are drawn here ----------
const INK='#2b1838';
const svg=(s,cl='',vb='0 0 200 200')=>`<svg class="${cl}" viewBox="${vb}" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const cor=(x,y,k,f='#e8354f')=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 12C-6 -8 -34 -6 -30 16C-28 32 -8 40 0 52C8 40 28 32 30 16C34 -6 6 -8 0 12Z" fill="${f}" stroke-width="${5/k}"/>`;
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');
const friend=v=>pic(v==='f'?'girl':'boy');

// ---------- portraits ----------
const FON={mum:'#ffe0b0',dad:'#cfe6f5',sister:'#d5efd0',brother:'#fff0b3',grandma:'#d3ecec',grandad:'#f6dcc6',aunty:'#d9dcf7',uncle:'#fbd3d8'};
// eyes: x, y and width of the mask, as parts of the picture
const OJOS={mum:[.5,.38,.68],dad:[.49,.4,.68],sister:[.52,.52,.62],brother:[.49,.49,.68],grandma:[.5,.43,.5],grandad:[.49,.36,.56],aunty:[.48,.46,.5],uncle:[.49,.4,.68]};
const cara=(k,o={},x=0,y=0,w=200)=>{const [a,b,c]=OJOS[k];return AR(k,x,y,w)+(o.m?AR('antifaz_'+o.m,x+w*(a-c/2),y+w*b-w*c*.175,w*c,w*c*.35):'')};
const insig=a=>C(152,152,44,'#fff','stroke="#c98a1b" stroke-width="6"')+AR(a,122,122,60);
// a: chatty, funny...  m: colour of the mask  h: hearts
const ret=(k,o={})=>svg(R(0,0,200,200,4,FON[k],NS)+(o.a?cara(k,o,-10,24,176):cara(k,o,8,16,184))+(o.a?insig(o.a):'')+(o.h?cor(34,22,.7)+cor(168,18,.6)+cor(172,72,.4):''),'pic');
const ORO='<linearGradient id="oro" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe9a3"/><stop offset=".35" stop-color="#e0a52e"/><stop offset=".6" stop-color="#ffdf85"/><stop offset="1" stop-color="#a86a12"/></linearGradient>';
const enmarca=(s,c='url(#oro)',cl='pic')=>svg(`<defs>${ORO}</defs>`+R(-24,-24,248,248,10,c,'stroke="#5b3410" stroke-width="4"')+R(-8,-8,216,216,4,'#fff7e6','stroke="#8a5512" stroke-width="4"')+s+[[-16,-16],[216,-16],[-16,216],[216,216]].map(([x,y])=>C(x,y,6,'#fff0bb','stroke="#8a5512" stroke-width="3"')).join(''),cl,'-28 -28 256 256');
const dentro=s=>s.replace(/^<svg[^>]*>/,'').replace('</svg>','');
const marco=(k,o)=>enmarca(dentro(ret(k,o)));
const vacio=()=>enmarca(R(0,0,200,200,4,'#4a3358',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd977" stroke="none" font-family="Grandstander,Andika,sans-serif">?</text>`);
const pared=L=>`<div class="pared">${L.map(x=>x?marco(x):vacio()).join('')}</div>`;
// a family of 2 to 4 people in one picture
const grupo=L=>{const t=L.length,w=t<3?128:t<4?104:84;return svg(R(0,0,260,170,4,'#fdeccb',NS)+R(0,140,260,30,0,'#e9c793',NS)+L.map((k,i)=>AR(k,130+(i-(t-1)/2)*(260/t-(t<3?8:0))-w/2,168-w,w)).join(''),'pic','0 0 260 170')};
// family tree: the frames that are still empty, and the one to fill now
const LUG={grandma:[96,34],grandad:[204,34],aunty:[42,112],mum:[114,112],dad:[186,112],uncle:[258,112],sister:[100,192],brother:[200,192]};
const arbol=(faltan,ya)=>svg(P('M138 246Q144 200 140 150H160Q156 200 164 246Z','#8a5a34','stroke-width="4"')+[[60,110,58],[150,60,72],[240,110,58],[100,170,54],[200,170,54]].map(a=>C(a[0],a[1],a[2],'#5fae5c',NS)).join('')+P('M150 34V74M42 74H258M42 74V90M114 74V90M186 74V90M258 74V90M150 112V152M100 152H200M100 152V170M200 152V170','none','stroke="#fff3c9" stroke-width="5"')
 +Object.entries(LUG).map(([k,[x,y]])=>{const f=faltan.includes(k);return R(x-31,y-31,62,62,5,k===ya?'#ff5a5f':'#e0a52e','stroke="#5b3410" stroke-width="3"')+R(x-25,y-25,50,50,2,f?'#4a3358':FON[k],NS)+(f?`<text x="${x}" y="${y+13}" font-size="36" font-weight="800" text-anchor="middle" fill="#ffd977" stroke="none">?</text>`:AR(k,x-24,y-23,48))}).join(''),'pic','0 -14 300 264');

// ---------- Carnival ----------
const careta=(k,a,b,c)=>svg(AR(k?'mask_'+a:'mask_blank',2,24,196)+(k>1?AR('star_'+b,78,96,44):'')+(k>2?`<g transform="translate(212 24) scale(-1 1)">${AR('feather_'+c,0,0,104)}</g>`:''),'pic');

// ---------- teams: four animals that look after the gallery ----------
const TEAM={red:{n:'Red',sp:'fox',c:'#d62f45'},blue:{n:'Blue',sp:'bear',c:'#2766cf'},green:{n:'Green',sp:'frog',c:'#23803f'},yellow:{n:'Yellow',sp:'lion',c:'#ffc81f'}};
const guarda1=(t,cl='vag')=>enmarca(R(0,0,200,200,4,'#fff3d6',NS)+AR(TEAM[t].sp,14,24,172,160),TEAM[t].c,cl);
