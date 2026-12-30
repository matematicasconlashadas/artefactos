'use strict';
// ---------- Pictures, 200 x 200. The words are ARASAAC pictograms (Sergio Palao, Gobierno de Aragón, CC BY-NC-SA), in pictos.js; scenes, toys of the game and icons are drawn here ----------
const INK='#17324a';
const svg=(s,cl='',vb='0 0 200 200')=>`<svg class="${cl}" viewBox="${vb}" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
const star=(x,y,r,f='#ffd02e',e='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,e)};
const cor=(x,y,k,f='#e8354f')=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 12C-6 -8 -34 -6 -30 16C-28 32 -8 40 0 52C8 40 28 32 30 16C34 -6 6 -8 0 12Z" fill="${f}" stroke-width="${5/k}"/>`;
const AR=(k,x=0,y=0,w=200,h=w,al='xMidYMid meet')=>`<image href="${PIC[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al}"/>`;
const pic=k=>svg(AR(k),'pic');

// ---------- pets ----------
const IMG={'guinea pig':'guinea','play with':'play'},im=k=>IMG[k]||k;
const FON={bird:'#cdeeff',cat:'#ffe0c2',dog:'#d9f2c9',fish:'#bfe9f2','guinea pig':'#fff0b0',hamster:'#e2dcfa',lizard:'#ffe3ee',rabbit:'#c9efdf',perudog:'#ffe3a8'};
// a picture standing on the bottom of a box, and where it really is
const cabe=(k,x,y,w,h)=>{const [a,b]=TAM[k],e=Math.min(w/a,h/b);return {x:x+(w-a*e)/2,y:y+h-b*e,w:a*e,h:b*e}};
const rueda=(x,y,r)=>P(`M${x-r*.7} ${y+r*1.12}L${x} ${y}L${x+r*.7} ${y+r*1.12}Z`,'none','stroke="#7b5bd0" stroke-width="9"')+C(x,y,r,'#ffffffaa','stroke="#7b5bd0" stroke-width="10"')+[0,1,2,3].map(i=>{const a=i*Math.PI/4+.2;return P(`M${(x-r*Math.cos(a)).toFixed(1)} ${(y-r*Math.sin(a)).toFixed(1)}L${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}`,'none','stroke="#b9a5ee" stroke-width="4"')}).join('')+C(x,y,7,'#7b5bd0',NS);
// the pet: the hamster has its wheel, and the dog from Peru its tuft
const mas=(k,x=16,y=16,w=168,h=168)=>{if(k==='hamster'){const r=Math.min(w/2,h/2.16)*.94,a=x+w/2,b=y+h-r*1.14,q=cabe('hamster',a-r*.72,b-r*.3,r*1.44,r*1.16);return rueda(a,b,r)+AR('hamster',q.x,q.y,q.w,q.h)}
 const q=cabe(im(k),x,y,w,h),s=AR(im(k),q.x,q.y,q.w,q.h);if(k!=='perudog')return s;const X=q.x+q.w*.84,Y=q.y+q.h*.03,u=q.w/170;return s+P([[-9,-9],[-2,-14],[6,-13],[12,-8]].map(([a,b])=>`M${X} ${Y}q${a*u*.3} ${b*u} ${a*u} ${b*u*1.3}`).join(''),'none',`stroke="#d9822b" stroke-width="${4*u}"`)};
const fondo=(k,W=200)=>R(0,0,W,200,18,FON[k]||'#e8f4e0',NS+' class="fon"')+`<ellipse cx="${W/2}" cy="182" rx="${W*.42}" ry="12" fill="#17324a" opacity=".1" stroke="none"/>`;
const pet=k=>svg(mas(k),'pic');
const foto=k=>svg(fondo(k)+mas(k,20,22,160,158),'pic');
// the same pet without empty space around it, and a happy pet
const justo=k=>k==='hamster'?svg(mas(k,0,0,200,200),'pic'):svg(AR(im(k),0,0,...TAM[im(k)]),'pic',`-4 -4 ${TAM[im(k)][0]+8} ${TAM[im(k)][1]+8}`);
const feliz=k=>svg(fondo(k)+mas(k,20,34,152,146)+cor(166,18,.95),'pic');
const vacio=()=>svg(R(0,0,200,200,18,'#1d5a78',NS)+`<text x="100" y="146" font-size="130" font-weight="800" text-anchor="middle" fill="#ffd95e" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic');
const pared=L=>`<div class="pared">${L.map(x=>x?foto(x):vacio()).join('')}</div>`;
const dib=w=>FON[w]?foto(w):pic(im(w));
const insig=(a,x=158,y=42,r=38)=>C(x,y,r,'#fff','stroke-width="5"')+AR(im(a),x-r*.72,y-r*.72,r*1.44);
// looking after a pet: food, foam, hearts or a ball, and the pictogram of the action
const burb=(L)=>L.map(([x,y,r])=>C(x,y,r,'#ffffffdd','stroke="#4fa9cf" stroke-width="3"')+C(x-r*.3,y-r*.3,r*.2,'#bfe9f7',NS)).join('');
const COSA={
 feed:()=>AR('bowl',104,138,88,50)+[[128,150],[140,146],[152,148],[164,146],[146,153],[158,154],[172,152],[134,155]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#8a4a24" stroke-width="2"/>`).join(''),
 wash:()=>burb([[34,176,18],[62,182,14],[88,172,17],[116,182,15],[142,174,18],[168,180,14],[30,60,10],[58,34,14],[20,104,8],[104,24,8]])+`<g transform="rotate(-14 96 58)">${AR('sponge',62,40,70,44)}</g>`,
 hug:()=>cor(38,34,1)+cor(84,18,.7)+cor(26,100,.6)+cor(172,112,.7)+cor(150,166,.45),
 'play with':()=>AR('ball',126,128,60,60)+P('M118 126Q96 104 74 112M192 116Q196 104 190 94','none','stroke="#e4573d" stroke-width="6"')};
const cuida=(p,a,mal)=>svg(fondo(p)+mas(p,12,46,150,128)+(mal?'':COSA[a]())+insig(a),'pic'+(mal?' mal':''));
// hidden pets
const mata=(x,y,k,a,b)=>[[-70,10,34],[-34,-8,38],[4,-14,40],[42,-6,38],[74,12,34]].map(([i,j,r])=>C(x+i*k,y+j*k,r*k,a,NS)).join('')+R(x-100*k,y+8*k,200*k,60*k,0,a,NS)+[[-60,20],[-20,4],[24,10],[60,26]].map(([i,j])=>P(`M${x+i*k} ${y+j*k}q${8*k} ${-14*k} ${18*k} 0`,'none',`stroke="${b}" stroke-width="4"`)).join('');
const escondido=k=>svg(R(0,0,200,200,18,FON[k],NS)+(k==='hamster'?mas(k,24,14,152,136):(q=>mas(k,24,94+q.h*.5-136,152,136))(cabe(im(k),24,0,152,136)))+(k==='fish'?P('M-6 118Q18 100 42 118T92 118T142 118T206 118V206H-6Z','#3fa9cfdd','stroke="#fff" stroke-width="5"'):mata(100,142,1,'#4fa653','#2f7d3b')),'pic rec');
const caja=(p,k)=>{const q=cabe(p==='hamster'?'box':im(p),40,0,120,96),h=p==='hamster'?110:q.h,v=Math.min(.95,.46+.2*k),b=96+h*(1-v);return svg(`<clipPath id="cb"><path d="M0 -60H200V112H0Z"/></clipPath><g clip-path="url(#cb)">${mas(p,30,b-110,140,110)}</g>`+AR('box',34,64,132,136)+`<text x="96" y="168" font-size="56" font-weight="800" text-anchor="middle" fill="#fff" stroke="none" font-family="'Baloo 2',Andika,sans-serif">?</text>`,'pic','0 -34 200 236')};
// friends with their pets: [pet, yes or no]
const OK=(x,y,r)=>C(x,y,r,'#1f8a4c','stroke="#fff" stroke-width="4"')+P(`M${x-r*.45} ${y}L${x-r*.1} ${y+r*.38}L${x+r*.5} ${y-r*.36}`,'none',`stroke="#fff" stroke-width="${r*.26}"`);
const conx=(p,si,x,y,w)=>R(x,y,w,w,14,si?'#fff':'#e4e7ea','stroke-width="4"')+`<g ${si?'':'opacity=".6"'}>${mas(p,x+w*.1,y+w*.1,w*.8,w*.8)}</g>`+(si?OK(x+w-8,y+10,w*.16):C(x+w-8,y+12,w*.22,'#fff','stroke="#c0341f" stroke-width="4"')+AR('no',x+w-8-w*.17,y+12-w*.17,w*.34));
const tiene=(f,L)=>svg(R(0,0,280,200,18,'#dff1fb',NS+' class="fon"')+(f?AR(f,0,40,140,160,'xMidYMax meet'):'')+(L.length>1?L.map(([p,s],i)=>conx(p,s,170,8+i*96,88)).join(''):conx(L[0][0],L[0][1],142,34,126)),'pic','0 0 280 200');
// a fish of the pond that carries a word
const PEZ=['#ff8a4c','#ffc93c','#ff7da8','#8f7bea','#56c17a','#4c9df0'];
const pez=(w,i)=>svg(P('M176 100L226 56Q216 100 226 144Z',PEZ[i%6])+P('M96 32Q124 -2 154 28Z',PEZ[i%6])+`<ellipse cx="104" cy="100" rx="98" ry="74" fill="${PEZ[i%6]}"/>`+C(34,80,9,'#fff','stroke-width="4"')+C(32,80,3,INK,NS)+C(112,100,60,'#fff','stroke-width="4"')+(FON[w]?mas(w,72,60,80,78):AR(im(w),70,58,84)),'pic','0 0 232 184');
// friend from Peru
const peru=f=>svg(AR('peru',96,-14,110)+AR(f,0,30,150,170,'xMidYMax meet'),'pic');

// ---------- teams: a paw of each colour ----------
const TEAM={red:{n:'Red',c:'#cf2f45'},blue:{n:'Blue',c:'#2766cf'},green:{n:'Green',c:'#1f7f45'},yellow:{n:'Yellow',c:'#ffc81f'}};
const huella=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${f}" stroke="none"><path d="M0 -4C22 -4 40 20 36 38C32 54 14 48 0 48C-14 48 -32 54 -36 38C-40 20 -22 -4 0 -4Z"/><ellipse cx="-38" cy="-8" rx="12" ry="17" transform="rotate(-24 -38 -8)"/><ellipse cx="-14" cy="-30" rx="12" ry="18" transform="rotate(-6 -14 -30)"/><ellipse cx="14" cy="-30" rx="12" ry="18" transform="rotate(6 14 -30)"/><ellipse cx="38" cy="-8" rx="12" ry="17" transform="rotate(24 38 -8)"/></g>`;
const ficha=(t,cl='vag')=>svg(C(100,104,88,'#0003',NS)+C(100,96,88,TEAM[t].c,'stroke="#fff" stroke-width="12"')+huella(100,98,1.15,t==='yellow'?INK:'#fff'),cl);
// the dice
const PIPS={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};
const dado=n=>svg(R(22,28,156,156,34,'#0003',NS)+R(22,18,156,156,34,'#fff','stroke-width="8"')+PIPS[n].map(([x,y])=>C(56+x*44,52+y*44,15,n===1?'#cf2f45':INK,NS)).join(''),'dado');
