'use strict';
const KEY='save-the-sea-1',$=s=>document.querySelector(s),app=$('#app');
const nuevo=()=>({v:'ini',eq:2,tur:3,pal:0,son:1,est:null,i:0,cola:[],pts:[0,0,0,0],hechas:[],st:{},dif:[],uso:{},ult:{},hung:[],cs:null,len:0});
let S=nuevo(),Q=null,av=null;
const EQ=['red','blue','green','yellow'],eqs=()=>EQ.slice(0,S.eq);
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
try{window.claude?.hot?.snapshot?.(()=>S)}catch(e){}

// whose turn it is: three ways to say it, never the same one twice in a row
let avN=-1;const avisa=t=>{const c=t.toLowerCase();avN=(avN+1+Math.floor(Math.random()*(avN<0?3:2)))%3;return n([`${t} team, it's your turn!`,`Okay, ${c} team, your turn!`,`Come on, ${c} team!`][avN])};
// ---------- voice ----------
const au=new Audio();au.preservesPitch=true;let pack=null,tk=0;const urls={};
const carga=fetch('voces.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{ // the file can begin with an ID3 tag (content credentials): the sentences start after it
 const h=new Uint8Array(b,0,10),t=h[0]===73&&h[1]===68&&h[2]===51?10+(h[6]<<21|h[7]<<14|h[8]<<7|h[9]):0;pack=b.slice(t)}).catch(()=>pack=null);
const espera=ms=>new Promise(r=>setTimeout(r,ms));
function clip(k,vel){return new Promise(async ok=>{await carga;const x=VOZ[k];
 if(pack&&x){urls[k]=urls[k]||URL.createObjectURL(new Blob([pack.slice(x[0],x[0]+x[1])],{type:'audio/mpeg'}));au.onended=au.onerror=ok;clip.fin=ok;au.src=urls[k];au.playbackRate=vel;au.play().catch(ok);return}
 try{const u=new SpeechSynthesisUtterance(k.slice(2));u.lang='en-GB';u.rate=.85*vel;u.onend=u.onerror=ok;clip.fin=ok;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){ok()}setTimeout(ok,6000)})}
// say several sentences; a new call stops the one before
async function di(L,vel=1,cada){const t=++tk;au.pause();clip.fin&&clip.fin();for(let i=0;i<L.length;i++){if(t!==tk)return false;cada&&cada(i);if(L[i])await clip(L[i],vel);if(t!==tk)return false;await espera(160)}return t===tk}
const calla=()=>{tk++;para();au.pause();clip.fin&&clip.fin()};
let ac;const nota=(f,t=0,d=.18,v=.07,w='triangle')=>{if(!S.son)return;try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d)}catch(e){}};
const bien=()=>(brilla(),[523,659,784].forEach((f,i)=>nota(f,i*.09))),uy=()=>nota(196,0,.25,.05,'sine');
// the audience clapping
const aplauso=()=>{if(!S.son)return;try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();const d=2.2,b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let k=0;k<170;k++){const a=Math.floor(Math.random()*(x.length-900));for(let i=0;i<900;i++)x[a+i]+=(Math.random()*2-1)*Math.exp(-i/170)*.22}const o=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.7;g.gain.setValueAtTime(.55,ac.currentTime);g.gain.linearRampToValueAtTime(.001,ac.currentTime+d);o.buffer=b;o.connect(f).connect(g).connect(ac.destination);o.start()}catch(e){}};

// ---------- pieces ----------
const IC={oir:P('M40 78H70L112 40V160L70 122H40Z',INK)+P('M134 74Q152 100 134 126M156 54Q188 100 156 146','none','stroke-width="12"'),
 len:P('M44 132Q40 72 98 70Q152 70 154 132Z','#35a853')+C(170,104,20,'#8fd694')+C(176,98,4,INK)+P('M58 134V154M138 134V154','none','stroke-width="16"')+P('M72 132L86 74M124 132L112 74','none','stroke-width="5"'),
 mapa:P('M24 170H176M40 170V92L100 40L160 92V170M84 170V120H116V170','#ffd02e','stroke="#fff" stroke-width="12"'),
 lib:P('M100 50Q60 26 20 44V156Q60 140 100 162Q140 140 180 156V44Q140 26 100 50ZM100 50V162','none','stroke-width="13" stroke="currentColor"'),
 bar:P('M30 170H176M52 166V110M100 166V50M148 166V84','none','stroke-width="22" stroke="currentColor"')};
const ico=(k,c='i')=>svg(IC[k],c),est3=svg(star(100,106,90),'i'),est4=svg(star(100,106,90,'#fff'),'i');
const guardas=()=>`<div class="tren">${eqs().map(t=>ficha(t)).join('')}</div>`;
// the rail: one place for each turn; a pet comes after every round
const riel=()=>S.cola.map((_,i)=>{const h=S.hung[i];return h?`<i class="${i===S.hung.length-1?'nuevo':''}" style="--c:${TEAM[EQ[h.eq]].c}">${dib(h.k)}</i>`:i===S.hung.length&&Q&&!Q.fin2?`<i class="ya" style="--c:${TEAM[EQ[i%S.eq]].c}">${ficha(EQ[i%S.eq],'pic')}</i>`:'<i></i>'}).join('');
const marca=ya=>`<div class="cont">${eqs().map((t,i)=>`<span class="${i===ya?'ya':''}" style="--c:${TEAM[t].c};--f:${t==='yellow'?INK:'#fff'}">${t==='yellow'?est4:est3}${S.pts[i]}</span>`).join('')}</div>`;
const barra=(t,ya=-1,mas='')=>`<header id="bar"><h2>${t}</h2>${marca(ya)}${mas}<button data-a="map">${ico('mapa')}<span>Places</span></button></header>`;
const estr=k=>`<div class="stars">${star3(k)}</div>`,star3=k=>[1,2,3].map(i=>svg(star(100,106,88,i<=k?'#ffd02e':'#ffffff55'))).join('');

// ---------- screens ----------
const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const V={
 ini(){app.innerHTML=`<main id="ini"><h1>Save the Sea!</h1><div class="desfile">${['octopus','seagull','turtle','seal','seahorse','fish'].map(k=>dib(k)).join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a place!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie"><button class="go ${f?'':'late'}" data-a="fie">${svg(AR('sculpt'),'i')}<span>Our sea animal sculptures</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${e.c}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`,q=s=>s.replace(/'/g,'’'),w1=w=>b(foto(w),w,pal(w));
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Parts of the body',PART.map(w1))}${z('Sea animals',ANI.map(w1))}${z('It’s got… It hasn’t got…',ANI.flatMap(w=>{const s=SI[w].find(x=>x!=='eyes')||'eyes',o=NOT[w][0];return [b(`<div class="pared">${foto(w)}${foto(s)}</div>`,q(T(got(s))),got(s)),b(`<div class="pared">${foto(w)}${sinP(o)}</div>`,q(T(nogot(o))),nogot(o))]}))}${z('Has it got…?',[...PART.map(p=>b(foto(p),T(has(p)),has(p))),b(vf(1),'Yes.','m|Yes.'),b(vf(0),'No.','m|No.')])}${z('Put the… on the…',[['eyes','head'],['nose','head'],['mouth','head'],['ears','head'],['teeth','head'],['fin','back'],['shell','back'],['tail','body']].map(([p,l])=>b(monstruo([[p,l]]).replace('esc3','esc3 pic'),T(put(p,l)),put(p,l))))}${z('The sound in “teeth”',TH.map(w1))}${z('Rubbish and bins',[...RUB.map(w1),...COLB.map(c=>b(foto(c),`The ${c} bin.`,n(`The ${c} bin.`)))])}${z('Take care of the sea',Object.entries(GOOD).map(([k,t])=>b(foto(k),t,n(t))))}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain); we added a small ear to the sea lion. The scenes, the monster and the sculptures are our own drawings. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Play in a place first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}: ${x.split(':')[1].replace(/\.$/,'')}`:x))].join(' · ')}</p>`:''}<p class="nota"><button data-a="cero">New game (delete stars and results)</button></p></main>`},
fie(){taller()}};
const tipoTop=x=>x.split(':')[2]||x.split(':')[0];
function pinta(v){if(v)S.v=v;Q=null;calla();escena(S.v==='est'||S.v==='tour'?S.est:S.v==='fie'?'play':'home');V[S.v]();guarda()}

// ---------- rounds ----------
function empieza(k){S.est=k;S.i=0;const total=S.eq*S.tur,j=EST[k].j;let L=[];while(L.length<total)L=L.concat(L.length?mez(j):j);
 // short trip: keep the order but choose different rounds
 if(total<j.length){const s=new Set(mez(j).slice(0,total));L=j.filter(x=>s.has(x))}
 S.cola=L.slice(0,total);S.hung=[];pinta('est')}
function entra(k){S.est=k;pinta('tour');di([EST[k].intro||n(EST[k].n.replace(/!?$/,'!')),n('Touch the pictures!')])}
function ronda(){const eq=S.i%S.eq;Q=J[S.cola[S.i]]();Object.assign(Q,{eq,k:0,mal:0,errT:0});
 app.innerHTML=barra(EST[S.est].n,eq,`<button data-a="pal" aria-pressed="${!!S.pal}">Words</button>`)+`<main id="sta" class="w-${S.est}"><section id="izq"></section><section id="der"></section><div id="via"></div></main>`;
 mueve();paso(S.eq>1?[avisa(TEAM[EQ[eq]].n)]:[]).catch(()=>{})}
function mueve(){const v=$('#via');if(v)v.innerHTML=riel()}
const orden=()=>Q.tipo?Q:Q.steps[Q.k];
function izq(txt){const o=orden();$('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="oir" aria-label="Listen">${ico('oir','')}</button><button data-a="len" aria-label="Listen slowly">${ico('len','')}</button></div>${S.pal||txt?`<p>${txt||o.txt.replace(/'/g,'’')}</p>`:''}</div><div class="esc">${Q.side(Q.k)}</div>`;$('#sta').classList.toggle('gr',!!Q.grande)}
async function paso(antes=[]){const q=Q,o=orden();izq();q.libre=true;const d=$('#der');d.className='';
 const pre=[...antes,...(q.k||!q.intro?[]:q.intro)];
 if(q.mira&&!q.visto){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${pared(q.mira.muro)}<div class="btns"><button class="go" data-a="luces">Close your eyes!</button></div></div>`;di([...antes,...q.mira.say]);return}
 if(q.tipo==='clasi'){q.c=0;q.sale=[];cinta2();const p=pal(q.L[0][0]);di([...antes,...q.say,p]);return}
 if(q.tipo==='obra'){d.style.setProperty('--n',1);d.innerHTML='<div class="full" id="ob"></div>';obra({el:'#ob',fig:h=>monstruo(h),lug:LM,r:320/240,ord:q.O,tray:q.tray,mal:()=>{q.mal++},txt:t=>{q.txt=t;izq()},fin(){if(q===Q)final(q)}});di([...antes,...q.say,put(...q.O[0])]);return}
 if(o.zona){d.style.setProperty('--n',1);const [w,h]=TAM[o.zona];d.innerHTML=`<div class="full"><div class="caz"><div class="zon" style="--r:${w/h}">${svg(AR(o.zona,0,0,w,h),'',`0 0 ${w} ${h}`)}${o.cards.map((x,i)=>`<button class="car z" data-c="${i}" aria-label="Place ${i+1}" style="left:${x.z[0]*100}%;top:${x.z[1]*100}%"></button>`).join('')}</div></div></div>`;di([...pre,...o.say]);return}
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${flor2()}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt">${q.hecho?'<button class="go ver" data-a="si">We did it!</button><button class="go otra" data-a="oir">One more time</button>':'<button class="go" data-a="check">Say it! Then listen</button>'}</div></div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car${x.mar?' mar':''}" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';
  if(o.pond)d.className='pond';if(o.fijo){d.className='uno';d.style.setProperty('--n',1)}}
 const sale=[...pre,...o.say];if(o.voz||o.lee){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(q.mira&&!q.visto){di(q.mira.say,vel);return}if(q.tipo==='clasi'){di([...q.say,pal(q.L[q.c][0])],vel);return}if(q.tipo==='obra'){di([put(...Ob.ord[Ob.i])],vel);return}if(await di(o.say,vel)&&(o.voz||o.lee)&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(o.orden){const hay=document.querySelectorAll('#der .si').length;if(c.n!==hay){q.mal++;uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>x.classList.toggle('pista',o.cards[j].n===hay));di([n('Try again!'),o.say[hay+1]]);return}b.insertAdjacentHTML('beforeend',`<em>${hay+1}</em>`)}
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;if(o.pond&&S.son)estalla();else bien();if(c.r)b.innerHTML=c.r;if(o.mudo)b.classList.add('sale');if(q.libre2){q.dicho=c;q.lema=c.t;q.fin=c.say}
  if(o.todas&&o.cards.some((x,j)=>x.ok&&!document.querySelector(`[data-c="${j}"]`).disabled)){di(c.say);return}
  q.libre=false;document.querySelectorAll('.car').forEach(x=>{x.disabled=true;if(!x.classList.contains('si'))x.classList.add('no')});
  if(++q.k<q.steps.length){$('#izq .esc').innerHTML=q.side(q.k);await di([una([n('Great!'),n('Good job!')])]);await espera(300);if(q===Q){q.errT+=q.mal;q.mal=0;paso()}return}
  q.k--;$('#izq .esc').innerHTML=q.side(q.k+1);await espera(500);if(q!==Q)return;q.k++;final(q)}
 else{b.classList.add('no');b.disabled=true;q.mal++;uy();if(c.r)b.innerHTML=c.r;if(q.grande)$('#izq .esc').innerHTML=q.side(q.k);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>o.cards[j].ok&&!x.disabled&&x.classList.add('pista'));
  await di([...c.say,n('Try again!'),...o.say])}}
// pairs: two cards at a time; the name is heard every time a card opens
async function abre2(b,i){const q=Q;if(!q.libre||q.ab.includes(i)||q.ok.includes(i))return;q.ab.push(i);b.classList.remove('tapa');b.innerHTML=foto(q.L[i]);nota(520,0,.12);
 if(q.ab.length<2){di([pal(q.L[i])]);return}
 q.libre=false;const [x,y]=q.ab,igual=q.L[x]===q.L[y],B=k=>document.querySelector(`[data-f="${k}"]`);await di([pal(q.L[i])]);if(q!==Q)return;q.ab=[];
 if(igual){q.ok.push(x,y);[x,y].forEach(k=>{B(k).classList.add('si');B(k).disabled=true});bien();await di([n("It's a pair!")]);if(q!==Q)return;if(q.ok.length===6){q.mal=q.n>6?2:q.n>3?1:0;await espera(300);if(q===Q&&!q.fin2)final(q);return}}
 else{q.n++;await espera(500);if(q!==Q)return;[x,y].forEach(k=>{B(k).classList.add('tapa');B(k).innerHTML=`<span class="dor">${flor2()}</span>`})}
 q.libre=true}
// sort: every picture goes to its place
function cinta2(){const q=Q,d=$('#der'),x=q.L[q.c];d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full clasi"><div class="pared va2"><button class="car" data-a="cual" aria-label="Listen to the word">${foto(x[0])}</button></div><div class="cajas" style="--n:${q.bins.length}">${q.bins.map((b,i)=>`<button class="car caja" data-b="${i}"><span class="cab">${b.p}<b>${b.t}</b></span><span class="den">${q.sale.filter(y=>y[1]===i).map(y=>foto(y[0])).join('')}</span></button>`).join('')}</div></div>`}
async function guarda2(b,i){const q=Q;if(q.oc||q.fin2)return;const x=q.L[q.c];if(x[1]!==i){q.mal++;uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);if(q.mal>1)document.querySelector(`[data-b="${x[1]}"]`).classList.add('pista');di([n('Try again!'),pal(x[0])]);return}
 q.oc=1;bien();q.sale.push(x);if(++q.c<q.L.length){cinta2();q.oc=0;di([pal(q.L[q.c][0])]);return}q.c--;cinta2();$('.va2').style.visibility='hidden';await espera(500);if(q===Q)final(q)}
// ---------- put the pieces: first a piece, then the place where it goes ----------
let Ob=null;
function obra(o){Ob=Object.assign(o,{i:0,sel:null,h:[],err:0,oc:0});pintaOb()}
function pintaOb(){const o=Ob,[p,l]=o.ord[o.i]||[];$(o.el).innerHTML=`<div class="caz"><div class="zon" style="--r:${o.r}">${o.fig(o.h)}${p?Object.entries(o.lug).map(([k,[x,y]])=>`<button class="lug ${o.sel?'abre':''} ${o.err>1&&k===l?'pista':''}" data-l="${k}" style="left:${x/3.2}%;top:${y/2.4}%">${k}</button>`).join(''):''}</div></div><div class="ban">${o.tray.map(k=>`<button class="car ${k===o.sel?'sel':''} ${o.err>1&&k===p&&!o.sel?'pista':''}" data-p="${k}" aria-label="Piece" ${o.h.some(x=>x[0]===k)||!p?'disabled':''}>${k==='arms'?suelta(k):foto(k)}</button>`).join('')}</div>`}
function coge(p){const o=Ob;if(!o||o.oc)return;o.sel=p;pintaOb();nota(520,0,.1);di([pal(p)])}
async function pone(l){const o=Ob;if(!o||o.oc)return;const [p,q]=o.ord[o.i];if(!o.sel){uy();$('.ban').classList.remove('mueve');void $('.ban').offsetWidth;$('.ban').classList.add('mueve');di([put(p,q)]);return}
 if(o.sel!==p||l!==q){o.err++;o.mal();uy();o.sel=o.sel===p?p:null;pintaOb();di([n('Try again!'),put(p,q)]);return}
 o.h.push([p,l]);o.i++;o.sel=null;o.err=0;bien();if(o.i<o.ord.length){pintaOb();o.txt&&o.txt(T(put(...o.ord[o.i])));di([una([n('Great!'),n('Good job!')]),put(...o.ord[o.i])]);return}
 o.oc=1;pintaOb();await espera(900);if(o===Ob)o.fin()}
// the end of a round: stars, the sentence to say together, and the teacher decides when to go on
function final(q,k){const e=q.errT+q.mal,s=k||(e?e>1?1:2:3);S.pts[q.eq]+=s;
 for(const t of [q.top,q.tb])if(t){const a=S.st[t]=S.st[t]||[0,0];a[1]++;if(s===3)a[0]++}
 const id=S.cola[S.i]+':'+q.id+':'+q.top;S.dif=S.dif.filter(x=>x!==id);if(s<3)S.dif.push(id);q.ya&&q.ya();S.hung.push({eq:q.eq,k:q.th});S.i++;q.fin2=true;guarda();
 const foto=q.foto?q.foto():q.p||(q.steps&&!q.steps[0].todas&&!q.steps[0].voz&&!q.steps[0].cards[0].mar?q.steps[q.steps.length-1].cards.find(c=>c.ok).p:q.side(1));
 const m=$('.cont');if(m)m.outerHTML=marca(q.eq);mueve();
 $('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="fin" aria-label="Listen">${ico('oir','')}</button><button data-a="finl" aria-label="Listen slowly">${ico('len','')}</button></div><p>Say it together!</p></div><div class="esc">${ficha(EQ[q.eq],'pic')}</div>`;
 const d=$('#der');d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full bien">${estr(s)}${foto}<div class="lema">${q.lema.replace(/'/g,'’')}</div><button class="go ver" data-a="next">Next</button></div>`;
 di([una(['Well done!','Good job!','Great!','Fantastic!']).replace(/^/,'n|'),...q.fin])}
function sigue(){if(S.i<S.cola.length){ronda();return}const k=S.est;if(!S.hechas.includes(k))S.hechas.push(k);S.est=null;pinta('map');bien();di([n('Well done!'),n('Choose a place!')])}


// ---------- sounds made with the browser ----------
let ruido;const para=()=>{};
function golpe(g,k,t,v=1){if(k==='bombo'){const o=ac.createOscillator(),e=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(48,t+.14);e.gain.setValueAtTime(.5*v,t);e.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(e).connect(g);o.start(t);o.stop(t+.26)}}
const abreAc=()=>{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();const g=ac.createGain();g.gain.value=.9;g.connect(ac.destination);return g};
// a bubble that pops
const estalla=()=>{try{const g=abreAc(),t=ac.currentTime,o=ac.createOscillator(),e=ac.createGain();brilla();o.type='sine';o.frequency.setValueAtTime(320,t);o.frequency.exponentialRampToValueAtTime(1300,t+.09);e.gain.setValueAtTime(.3,t);e.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(e).connect(g);o.start(t);o.stop(t+.15)}catch(e){}};

// ---------- our sculptures: choose an animal and the rubbish, build it, talk about it, choose a message, and open the exhibition ----------
const PASOS=['animal','mat','monta','frase','mensaje'],PN=['Animal','Rubbish','Build','Talk','Message','Exhibition'],MATD={bottles:'Let’s use bottles!',boxes:'Let’s use boxes!',cartons:'Let’s use cartons!',cans:'Let’s use cans!'};
const cuantas=()=>Math.max(2,S.eq),nuevoCs=()=>S.cs={fase:'animal',e:[],c:{},cara:{},cobrado:0};
const turno=()=>S.cs.e.length%S.eq,otroEq=()=>(turno()+1)%S.eq;
const partes=w=>ESC[w].map(x=>x[0]);
const obraDe=(e,x='')=>escultura(e.w,e.m,ESC[e.w],x);
const dichos=e=>[n(`This is our ${e.w}.`),...partes(e.w).map(got),nogot(e.no)];
const peana=(e,i,cl='')=>`<button class="car peana ${cl}" data-s="ver:${i}" style="--c:${TEAM[EQ[e.eq]].c}">${obraDe(e)}<span>Our ${e.w}</span></button>`;
function taller(){const c=S.cs,pn=PASOS.indexOf(c.fase),ed=pn>=0,t=EQ[turno()],N=S.eq>1?TEAM[t].n+' team, ':'';
 app.innerHTML=barra('Our sea animal sculptures',ed?turno():-1)+`<main id="can" class="k-${c.fase}">${ed||c.fase==='expo'?`<ol class="pasos">${PN.map((x,i)=>`<li class="${c.fase==='expo'?i<5?'ok':'ya':i<pn?'ok':i===pn?'ya':''}">${x}</li>`).join('')}</ol>`:''}</main>`;
 const m=$('#can'),pon=h=>m.insertAdjacentHTML('beforeend',h),cab=(p,b='')=>`<div class="pide">${ed?ficha(t,''):''}<p id="dic">${p}</p>${b?`<b>${b}</b>`:''}<button class="son" data-s="oye" aria-label="Listen">${ico('oir','')}</button></div>`,may=s=>N?N+s:cap(s);
 if(c.fase==='animal')pon(cab(may('choose an animal!'),`Sculpture ${c.e.length+1} of ${cuantas()}`)+`<div class="ops" style="--n:3">${Object.keys(ESC).map(k=>`<button class="car" data-s="animal:${k}" ${c.e.some(x=>x.w===k)?'disabled':''}>${foto(k)}<span>${k}</span></button>`).join('')}</div>`);
 else if(c.fase==='mat')pon(cab(N?N+'what can we use?':'What can we use?')+`<div class="pla2"><section class="vit">${escultura(c.c.w,'bottles',[]).replace('esc3','esc3 gris')}</section><div class="ops" style="--n:2">${Object.keys(MAT).map(k=>`<button class="car" data-s="mat:${k}">${foto(MAT[k])}<span>${k}</span></button>`).join('')}</div></div>`);
 else if(c.fase==='monta'){const O=ESC[c.c.w];pon(cab(T(put(...O[0])),S.eq>1?`${TEAM[EQ[otroEq()]].n} team, say it!`:'Say it and build!')+'<div class="full" id="ob"></div>');
  obra({el:'#ob',fig:h=>escultura(c.c.w,c.c.m,h),lug:CU[c.c.w].l,r:320/240,ord:O,tray:c.c.tray=c.c.tray||mez([...partes(c.c.w),una(PART.filter(x=>!partes(c.c.w).includes(x)))]),mal(){c.c.mal=(c.c.mal||0)+1},txt(x){const d=$('#dic');if(d)d.textContent=x},
   fin(){if(S.cs!==c||S.v!=='fie'||c.fase!=='monta')return;S.pts[turno()]+=c.c.mal?2:3;va('frase',[n('Look at our sculpture!')])}})}
 else if(c.fase==='frase'){const w=c.c.w;c.c.op=c.c.op||mez([SINE[w][0],...mez(partes(w)).slice(0,2)]);pon(cab('Tell us about your sculpture!')+`<div class="pla2"><section class="vit">${escultura(w,c.c.m,ESC[w])}</section><section class="der2"><div class="yata">${partes(w).map(p=>`<button class="car" data-di="${got(p)}">${T(got(p)).replace("'",'’')}</button>`).join('')}</div><div class="ops" style="--n:1">${c.c.op.map(p=>`<button class="car" data-s="no:${p}"><span>${T(nogot(p)).replace("'",'’')}</span></button>`).join('')}</div></section></div>`)}
 else if(c.fase==='mensaje')pon(cab(may('choose a message for the sea!'))+`<div class="ops" style="--n:3">${Object.entries(GOOD).map(([k,t])=>`<button class="car" data-s="men:${k}">${foto(k)}<span>${t}</span></button>`).join('')}</div>`);
 else if(c.fase==='expo')pon(cab(c.ad?'Has it got…? Guess the sculpture!':'Save the sea! Touch a sculpture.')+`<div class="sala" style="--n:${c.e.length}">${c.e.map((e,i)=>peana(e,i)).join('')}</div>${c.ad?`<div class="preg">${PREG.map(p=>`<button class="car" data-s="has:${p}">${c.ad.r[p]===undefined?foto(p):c.ad.r[p]?foto(p):sinP(p)}<span>${T(has(p))}</span></button>`).join('')}</div>`:'<div class="cartel" id="car"></div>'}<div class="btns">${c.ad?'<button class="go otra" data-s="noad">Back</button>':'<button class="go" data-s="ad">Guess the sculpture!</button><button class="go ver" data-s="caras">The end</button>'}</div>`);
 else if(c.fase==='caras')pon(cab('How did we do?')+`<div class="fras">${YO.map((t,i)=>`<div class="car fr"><button class="son" data-di="${n(t)}" aria-label="Listen">${ico('oir','')}</button><span>${t.replace(/'/g,'’')}</span>${['happy','calm','sad'].map((k,j)=>`<button class="cara" data-s="cara:${i}${j}" aria-label="${['Very good','Good','We need more practice'][j]}" aria-pressed="${c.cara[i]===j}">${svg(AR(k),'pic')}</button>`).join('')}</div>`).join('')}</div><div class="btns"><button class="go ver" data-s="fin">Goodbye!</button></div>`);
 else pon(`<div class="full bien">${estr(3)}<div class="sala fin2" style="--n:${c.e.length}">${c.e.map((e,i)=>peana(e,i)).join('')}</div><div class="lema">Have a nice summer!</div><div class="btns"><button class="go" data-s="vuelve">Back to the exhibition</button><button class="go ver" data-s="nueva">New sculptures</button></div></div>`)}
const YO=['I can say sea animals.',"I can say: It's got a tail.",'I can say: Put the eyes on the head.','I take care of the sea.'];
const pideC=()=>{const c=S.cs,av=S.eq>1?[avisa(TEAM[EQ[turno()]].n)]:[];return {animal:[...(c.e.length?[]:[n("Let's make sea animal sculptures!")]),...av,n('Choose an animal!')],mat:[n('What can we use?')],monta:[c.c.w?put(...ESC[c.c.w][Ob&&Ob.i<3?Ob.i:0]):n('Try again!')],frase:[n('Tell us about your sculpture!')],mensaje:[n('Choose a message for the sea!')],expo:c.ad?[n('Guess the sculpture!'),n('Ask a question!')]:[n('Welcome to our exhibition!'),n('Touch a sculpture!')],caras:[n('How did we do? Choose a face!')]}[c.fase]||[]};
const va=(f,antes=[])=>{S.cs.fase=f;Ob=null;pinta('fie');di([...antes,...pideC()])};
async function presenta(i,b){const c=S.cs,e=c.e[i],car=$('#car'),L=[...dichos(e),n(GOOD[e.men])];document.querySelectorAll('.peana').forEach(x=>x.classList.toggle('sel',x===b));
 if(car)car.innerHTML=`${svg(AR(e.men),'pic')}<p>${L.map((x,k)=>`<span data-k="${k}">${T(x).replace(/'/g,'’')}</span>`).join(' ')}</p>`;
 if(await di(L,1,k=>car&&car.querySelectorAll('span').forEach((s,j)=>s.classList.toggle('ya',j===k)))&&car)car.querySelectorAll('span').forEach(s=>s.classList.remove('ya'))}
async function musico(s,b){const c=S.cs,i=s.indexOf(':'),k=i<0?s:s.slice(0,i),x=s.slice(i+1);
 if(k==='oye')di(pideC());
 else if(k==='animal'){c.c={w:x,eq:turno()};bien();va('mat',[its(x)])}
 else if(k==='mat'){c.c.m=x;bien();va('monta',[n(`Let's use ${x}!`)])}
 else if(k==='no'){if(c.oc)return;if(partes(c.c.w).includes(x)){b.classList.add('no');b.disabled=true;uy();c.c.mf=1;di([nogot(x),n('Try again!')]);return}
  c.oc=1;b.classList.add('si');bien();S.pts[turno()]+=c.c.mf?1:2;c.c.no=x;await di([n(`This is our ${c.c.w}.`),...partes(c.c.w).map(got),nogot(x)]);c.oc=0;if(S.cs===c&&S.v==='fie'&&c.fase==='frase')va('mensaje')}
 else if(k==='men'){const e={w:c.c.w,m:c.c.m,no:c.c.no,men:x,eq:c.c.eq};c.e.push(e);c.c={};bien();va(c.e.length<cuantas()?'animal':'expo',[n(GOOD[x])]);if(c.fase==='expo')aplauso()}
 else if(k==='ver'){const j=+x;if(c.fase!=='expo'){di([n(`This is our ${c.e[j].w}.`)]);return}
  if(!c.ad){presenta(j,b);return}
  if(c.ad.oc)return;if(j===c.ad.i){c.ad.oc=1;b.classList.add('si');bien();aplauso();await di([n('Yes!'),its(c.e[j].w)]);if(S.cs===c&&c.ad&&S.v==='fie'){c.ad=null;va('expo')}}else{b.classList.add('no');b.disabled=true;uy();di([its(c.e[j].w),n('No!'),n('Try again!')])}}
 else if(k==='ad'){let j=azar(c.e.length);if(c.e.length>1&&j===c.ult)j=(j+1)%c.e.length;c.ult=j;c.ad={i:j,r:{}};va('expo')}
 else if(k==='noad'){c.ad=null;va('expo')}
 else if(k==='has'){const v=partes(c.e[c.ad.i].w).includes(x);c.ad.r[x]=v;b.querySelector('.pic').outerHTML=v?foto(x):sinP(x);b.classList.add(v?'si':'nop');nota(v?660:260,0,.2);di([has(x),sino(v)])}
 else if(k==='caras')va('caras');
 else if(k==='cara'){c.cara[x[0]]=+x[1];b.parentNode.querySelectorAll('.cara').forEach(q=>q.setAttribute('aria-pressed',q===b));nota(660-120*x[1],0,.15);di([n(YO[x[0]])])}
 else if(k==='fin'){c.fase='fin';if(!c.cobrado){c.cobrado=1;eqs().forEach((t,q)=>S.pts[q]+=3)}if(!S.hechas.includes('fie'))S.hechas.push('fie');pinta('fie');aplauso();brilla();di([n('Fantastic!'),n('Thank you, friends!'),n('Have a nice summer!')])}
 else if(k==='vuelve')va('expo');
 else if(k==='nueva'){nuevoCs();va('animal')}
 guarda()}
const reposo=()=>{if(S.cs){S.cs.oc=0;if(S.cs.ad)S.cs.ad.oc=0;if(S.cs.fase==='monta')S.cs.c.mal=0}};


// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome!'),n("Let's save the sea!"),n('Choose a place!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;reposo();pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'&&S.cs?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){if(!S.cs||S.cs.fase==='fin')nuevoCs();reposo();pinta('fie');di([n('Our sculptures!'),...pideC()])},
 empieza(){empieza(S.est)},
 async luces(){const q=Q;if(q.visto)return;q.visto=true;calla();document.body.classList.add('apaga');nota(140,0,.3,.08,'sine');di([n('Close your eyes!')]);await espera(1700);if(q===Q)paso();document.body.classList.remove('apaga')},
 cual(){di([pal(Q.L[Q.c][0])])},oir(){repite(1)},len(){repite(.7)},fin(){di(Q.fin)},finl(){di(Q.fin,.7)},next(){if(Q&&!Q.fin2)return;sigue()},
 pal(){S.pal=S.pal?0:1;$('[data-a=pal]').setAttribute('aria-pressed',!!S.pal);if(Q&&!Q.fin2&&orden())izq();guarda()},
 async check(){const q=Q;izq(q.lema);$('#bt').innerHTML='<button class="go ver" data-a="si">We said it!</button><button class="go otra" data-a="otra">One more time</button>';di(q.fin)},
 si(){const q=Q;if(q.fin2)return;bien();final(q,q.mal?2:3)},otra(){Q.mal++;di(Q.fin)}};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.a)A[d.a]();else if(d.set){const [k,v]=d.set.split(':');S[k]=+v;V.ini();$(`[data-set="${d.set}"]`).focus()}
 else if(d.est)entra(d.est);
 else if(d.t){b.classList.remove('osc');nota(520+40*d.t,0,.15);di([EST[S.est].tour[d.t].say].flat());if(!$('.osc'))$('[data-a=empieza]').classList.add('late')}
 else if(d.c)elige(b,+d.c);else if(d.f)abre2(b,+d.f);
 else if(d.b)guarda2(b,+d.b);else if(d.p)coge(d.p);else if(d.l)pone(d.l);
 else if(d.s)musico(d.s,b);
 else if(d.di)di([d.di]);});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);reposo();if(S.v==='fie'&&!S.cs)S.v='map';pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length||s.cs)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);