'use strict';
const KEY='fun-park-1',$=s=>document.querySelector(s),app=$('#app');
const nuevo=()=>({v:'ini',eq:2,tur:3,pal:0,son:1,est:null,i:0,cola:[],pts:[0,0,0,0],hechas:[],st:{},dif:[],uso:{},ult:{},hung:[],cs:null,meta:{}});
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
// the rail: one place for each turn; a picture comes after every round
const riel=()=>S.cola.map((_,i)=>{const h=S.hung[i];return h?`<i class="${i===S.hung.length-1?'nuevo':''}" style="--c:${TEAM[EQ[h.eq]].c}">${dib(h.k)}</i>`:i===S.hung.length&&Q&&!Q.fin2?`<i class="ya" style="--c:${TEAM[EQ[i%S.eq]].c}">${ficha(EQ[i%S.eq],'pic')}</i>`:'<i></i>'}).join('');
const marca=ya=>`<div class="cont">${eqs().map((t,i)=>`<span class="${i===ya?'ya':''}" style="--c:${TEAM[t].c};--f:${t==='yellow'?INK:'#fff'}">${t==='yellow'?est4:est3}${S.pts[i]}</span>`).join('')}</div>`;
const barra=(t,ya=-1,mas='')=>`<header id="bar"><h2>${t}</h2>${marca(ya)}${mas}<button data-a="map">${ico('mapa')}<span>Rides</span></button></header>`;
const estr=k=>`<div class="stars">${star3(k)}</div>`,star3=k=>[1,2,3].map(i=>svg(star(100,106,88,i<=k?'#ffd02e':'#ffffff55'))).join('');

// ---------- screens ----------
const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const V={
 ini(){app.innerHTML=`<main id="ini"><h1>Fun Park!</h1><div class="desfile">${['big wheel','run','octopus','friends','seahorse','roller coaster'].map(k=>dib(k)).join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a ride!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie"><button class="go ${f?'':'late'}" data-a="fie">${ficha('red','i')}<span>Roller coaster</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${e.c}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`,q=s=>s.replace(/'/g,'’'),w=L=>L.map(x=>b(foto(x),x,pal(x))),f=(p,k)=>b(p,q(T(k)),k),vm=i=>i%2?'m':'f';
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Activities',w(ACT))}${z('Friends and family',w(GEN))}${z('Do you want to…?',[...ACT.map((x,i)=>f(quiere(vm(i),x,'?'),want(x))),f(quiere('f','run',1),'f|Yes, I do.'),f(quiere('m','run',0),"m|No, I don't.")])}${z('We want to…',[...ACT.map((x,i)=>f(dice1('friends',x,null),we(vm(i),x))),...PAR.slice(0,4).map((p,i)=>f(dos(...p),we(vm(i),y2(p))))])}${z('You can do it! Everybody plays!',[f(intenta('skip',0),'f|'+CAN),f(intenta('skip',1),'m|'+BRAVO),f(foto('together'),'f|'+US),f(foto('race'),n('Everybody plays!')),...IDEAS.map(x=>f(foto(x),n(x)))])}${z('Important people in South Africa',SUD.map(x=>f(foto(x),n(x))))}${z('Parts of the body',w(PART))}${z('Sea animals',w(ANI))}${z('It’s got… It hasn’t got…',ANI.flatMap(x=>{const p=SI[x].find(y=>y!=='eyes')||'eyes',o=NOT[x][0];return [f(junto([foto(x),foto(p)]),got(p)),f(junto([foto(x),sinP(o)]),nogot(o))]}))}${z('Has it got…?',[...PART.map(p=>f(foto(p),has(p))),f(vf(1),'m|Yes.'),f(vf(0),'m|No.')])}${z('Put the… on the…',[['eyes','head'],['nose','head'],['mouth','head'],['ears','head'],['teeth','head'],['fin','back'],['shell','back'],['tail','body']].map(([p,l])=>f(falta(p,l),put(p,l))))}${z('Rubbish and bins',[...w(RUB),...COLB.map(c=>f(foto(c),n(`The ${c} bin.`)))])}${z('Take care of the sea',Object.entries(GOOD).map(([k,t])=>f(foto(k),n(t))))}${z('The sound in “jump”',w(JJ))}${z('The sound in “teeth”',w(TH))}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain); we added a small ear to the sea lion. The park, the monster, the lucky wheel and the boats are our own drawings. Song: Row, Row, Row Your Boat, traditional. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Play on a ride first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}: ${x.split(':')[1].replace(/\.$/,'')}`:x))].join(' · ')}</p>`:''}${S.meta&&Object.keys(S.meta).length?`<h3>What we think</h3><div class="res">${META.map((m,i)=>S.meta[i]?`<div><span>${m[1].replace(/'/g,"’")}</span><span>${CARAS[S.meta[i]-1][1]}</span></div>`:'').join('')}</div>`:''}<p class="nota"><button data-a="cero">New game (delete stars and results)</button></p></main>`},
fie(){cancion()}};
const tipoTop=x=>x.split(':')[2]||x.split(':')[0];
function pinta(v){if(v)S.v=v;Q=null;Ob=null;calla();if(S.v!=='fie')pre=null;escena(S.v==='est'||S.v==='tour'?S.est:S.v==='fie'?(S.cs&&['fiesta','fin'].includes(S.cs.fase)?'river':'play'):'home');V[S.v]();guarda()}

// ---------- rounds ----------
function empieza(k){S.est=k;S.i=0;const total=S.eq*S.tur,j=EST[k].j;let L=[];while(L.length<total)L=L.concat(L.length?mez(j):j);
 // short trip: keep the order but choose different rounds
 if(total<j.length){const s=new Set(mez(j).slice(0,total));L=j.filter(x=>s.has(x))}
 S.cola=L.slice(0,total);S.hung=[];pinta('est')}
function entra(k){S.est=k;pinta('tour');di([n(EST[k].n+'!'),...(EST[k].intro2?[EST[k].intro2]:[]),n('Touch the pictures!')])}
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
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${flor2()}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.rueda&&!q.visto?`<div class="pared ruedaG">${ruleta(q.rueda)}</div><div class="btns" id="bt"><button class="go" data-a="gira">Spin the wheel!</button></div>`:q.musica&&!q.visto?`<div class="pared baile">${foto('dance')}${foto('dance')}</div><div class="btns" id="bt"><button class="go" data-a="musica">Music!</button></div>`:`${q.p}<div class="btns" id="bt">${q.hecho?'<button class="go ver" data-a="si">We did it!</button><button class="go otra" data-a="oir">One more time</button>':'<button class="go" data-a="check">Say it! Then listen</button>'}</div>`}</div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car${x.mar?' mar':''}" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';if(o.pond)d.className='pond';if(o.fijo){d.className='uno';d.style.setProperty('--n',1)}
  }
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
// put the pieces in their places
let Ob=null;
function obra(o){Ob=Object.assign(o,{i:0,sel:null,h:[],err:0,oc:0});pintaOb()}
function pintaOb(){const o=Ob,[p,l]=o.ord[o.i]||[];$(o.el).innerHTML=`<div class="caz"><div class="zon" style="--r:${o.r}">${o.fig(o.h)}${p?Object.entries(o.lug).map(([k,[x,y]])=>`<button class="lug ${o.sel?'abre':''} ${o.err>1&&k===l?'pista':''}" data-l="${k}" style="left:${x/3.2}%;top:${y/2.4}%">${k}</button>`).join(''):''}</div></div><div class="ban">${o.tray.map(k=>`<button class="car ${k===o.sel?'sel':''} ${o.err>1&&k===p&&!o.sel?'pista':''}" data-p="${k}" aria-label="Piece" ${o.h.some(x=>x[0]===k)||!p?'disabled':''}>${k==='arms'?suelta(k):foto(k)}</button>`).join('')}</div>`}
function coge(p){const o=Ob;if(!o||o.oc)return;o.sel=p;pintaOb();nota(520,0,.1);di([pal(p)])}
async function pone(l){const o=Ob;if(!o||o.oc)return;const [p,q]=o.ord[o.i];if(!o.sel){uy();$('.ban').classList.remove('mueve');void $('.ban').offsetWidth;$('.ban').classList.add('mueve');di([put(p,q)]);return}
 if(o.sel!==p||l!==q){o.err++;o.mal();uy();o.sel=o.sel===p?p:null;pintaOb();di([n('Try again!'),put(p,q)]);return}
 o.h.push([p,l]);o.i++;o.sel=null;o.err=0;bien();if(o.i<o.ord.length){pintaOb();o.txt&&o.txt(T(put(...o.ord[o.i])));di([una([n('Great!'),n('Good job!')]),put(...o.ord[o.i])]);return}
 o.oc=1;pintaOb();await espera(900);if(o===Ob)o.fin()}
const estalla=()=>{try{const g=abreAc(),t=ac.currentTime,o=ac.createOscillator(),e=ac.createGain();brilla();o.type='sine';o.frequency.setValueAtTime(320,t);o.frequency.exponentialRampToValueAtTime(1300,t+.09);e.gain.setValueAtTime(.3,t);e.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(e).connect(g);o.start(t);o.stop(t+.15)}catch(e){}};
// the end of a round: stars, the sentence to say together, and the teacher decides when to go on
function final(q,k){const e=q.errT+q.mal,s=k||(e?e>1?1:2:3);S.pts[q.eq]+=s;
 for(const t of [q.top,q.tb])if(t){const a=S.st[t]=S.st[t]||[0,0];a[1]++;if(s===3)a[0]++}
 const id=S.cola[S.i]+':'+q.id+':'+q.top;S.dif=S.dif.filter(x=>x!==id);if(s<3)S.dif.push(id);q.ya&&q.ya();S.hung.push({eq:q.eq,k:q.th});S.i++;q.fin2=true;guarda();
 const foto=q.foto?q.foto():q.p||(q.steps&&!q.steps[0].todas&&!q.steps[0].voz&&!q.steps[0].cards[0].mar?q.steps[q.steps.length-1].cards.find(c=>c.ok).p:q.side(1));
 const m=$('.cont');if(m)m.outerHTML=marca(q.eq);mueve();
 $('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="fin" aria-label="Listen">${ico('oir','')}</button><button data-a="finl" aria-label="Listen slowly">${ico('len','')}</button></div><p>Say it together!</p></div><div class="esc">${ficha(EQ[q.eq],'pic')}</div>`;
 const d=$('#der');d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full bien">${estr(s)}${foto}<div class="lema">${q.lema.replace(/'/g,'’')}</div><button class="go ver" data-a="next">Next</button></div>`;
 di([una(['Well done!','Good job!','Great!','Fantastic!']).replace(/^/,'n|'),...q.fin])}
function sigue(){if(S.i<S.cola.length){ronda();return}const k=S.est;if(!S.hechas.includes(k))S.hechas.push(k);S.est=null;pinta('map');bien();di([n('Well done!'),n('Choose a ride!')])}

// ---------- instruments: made with the browser, no sound files ----------
let cinta=null; // what is playing now
const para=()=>{if(!cinta)return;const c=cinta;cinta=null;c.fin=true;cancelAnimationFrame(c.raf);clearInterval(c.raf);try{c.g.gain.setTargetAtTime(0,ac.currentTime,.05);setTimeout(()=>c.g.disconnect(),400)}catch(e){}c.para&&c.para()};
const hz=m=>440*2**((m-69)/12);let ruido;
function toca1(g,ins,m,t,d,v=1){const o=ac.createOscillator(),e=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';o.frequency.value=hz(m);let pico=.2,cae=d;
 if(ins==='guitar'){o.type='sawtooth';f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(500,t+.4);pico=.24;cae=Math.max(d,.5)}
 else if(ins==='trumpet'){o.type='sawtooth';f.frequency.setValueAtTime(600,t);f.frequency.linearRampToValueAtTime(2200,t+.06);pico=.12}
 else if(ins==='bass'){o.type='triangle';f.frequency.value=500;pico=.3}
 else if(ins==='maracas'){o.type='sine';f.frequency.value=4000;pico=.12}
 else{o.type='triangle';f.frequency.value=3000;pico=.26;cae=Math.max(d*.8,.35)}
 e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(pico*v,t+(ins==='trumpet'?.04:.01));if(ins==='trumpet'||ins==='maracas'){e.gain.setValueAtTime(pico*v,t+Math.max(.05,cae-.07));e.gain.linearRampToValueAtTime(.0001,t+cae)}else e.gain.exponentialRampToValueAtTime(.0008,t+cae);
 o.connect(f).connect(e).connect(g);o.start(t);o.stop(t+cae+.05)}
function golpe(g,k,t,v=1){if(k==='bombo'){const o=ac.createOscillator(),e=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(48,t+.14);e.gain.setValueAtTime(.5*v,t);e.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(e).connect(g);o.start(t);o.stop(t+.26);return}
 if(!ruido){ruido=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);const x=ruido.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),e=ac.createGain(),[q,h,d,p]={maraca:['highpass',6000,.06,.14],caja:['bandpass',1800,.14,.3],palma:['bandpass',1300,.1,.4]}[k];f.type=q;f.frequency.value=h;e.gain.setValueAtTime(p*v,t);e.gain.exponentialRampToValueAtTime(.001,t+d);s.buffer=ruido;s.connect(f).connect(e).connect(g);s.start(t);s.stop(t+d+.02)}
const abreAc=()=>{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();const g=ac.createGain();g.gain.value=.9;g.connect(ac.destination);return g};
// a short dance tune that stops suddenly
function baila(alFin,N=16){para();const g=abreAc(),b=.42,t=ac.currentTime+.1,c=cinta={g,fin:false},M=[60,64,67,72,71,67,64,67,65,69,72,69,67,64,62,60];for(let i=0;i<N;i++){const q=i%16;toca1(g,'guitar',M[q]+12,t+i*b,b*.8);golpe(g,q%2?'palma':'bombo',t+i*b,.8);golpe(g,'maraca',t+(i+.5)*b,.6);q%2||toca1(g,'bass',[48,48,48,48,53,53,43,48][q/2],t+i*b,b*1.6)}
 c.raf=setInterval(()=>{if(cinta===c&&ac.currentTime>t+N*b){clearInterval(c.raf);cinta=null;alFin()}},60)}

// ---------- the roller coaster: quick questions from all the term, then the boats, the song, the fireworks and what the class thinks about its work ----------
const PASOS=['vuelo','fiesta','caras'],PN=['Roller coaster','Boats and fireworks','How did we do?'],PARADAS=12,CARAS=[['happy','Yes!'],['calm','A little'],['sad','Not yet']];
const nuevoCs=()=>S.cs={fase:'vuelo',i:0,cobrado:0};
const todos=i=>i%4===3; // every fourth stop is for everybody
const turno=()=>{const c=S.cs;return (c.i-Math.floor(c.i/4))%S.eq}; // the stop for everybody does not use a turn
// Row, Row, Row Your Boat (United States, 19th century; in the public domain): midi note, eighths, word
const LETRA=['Row, row, row your boat,','Gently down the stream.','Merrily, merrily, merrily, merrily,','Life is but a dream!'],MEL=[[[60,3,0],[60,3,1],[60,2,2],[62,1,3],[64,6,4]],[[64,2,0],[62,1,0],[64,2,1],[65,1,2],[67,6,3]],[72,67,64,60].flatMap((m,w)=>[[m,1,w],[m,1,w],[m,1,w]]),[[67,2,0],[65,1,1],[64,2,2],[62,1,3],[60,6,4]]],BAJO=[48,48,48,55,48,48,43,48];
function canta(alFin){para();const g=abreAc(),b=.27,c=cinta={g,fin:false},t0=ac.currentTime+.2,M=[];let t=t0+b*6;[0,3].forEach(i=>golpe(g,'bombo',t0+i*b,.8));[1,2,4,5].forEach(i=>golpe(g,'maraca',t0+i*b,.6));const ini=t;
 for(let v=0;v<2;v++)MEL.forEach((L,l)=>L.forEach(([m,d,w])=>{toca1(g,'trumpet',m,t,d*b*.95,.9);toca1(g,'guitar',m+12,t,d*b,.6);M.push([t,l,w]);t+=d*b}));const fin=t;
 for(let i=0;ini+i*6*b<fin-.1;i++){const u=ini+i*6*b,q=BAJO[i%8];toca1(g,'bass',q,u,b*2.6);toca1(g,'bass',q,u+3*b,b*2.4,.7);golpe(g,'bombo',u,.6);[2,3,5].forEach(k=>golpe(g,'maraca',u+k*b,.6))}
 c.raf=setInterval(()=>{if(cinta!==c)return;const a=ac.currentTime,k=M.findLastIndex?M.findLastIndex(x=>x[0]<=a):M.reduce((p,x,i)=>x[0]<=a?i:p,-1);document.querySelectorAll('.kar span').forEach(e=>{const [l,w]=e.dataset.w.split('.').map(Number);e.classList.toggle('on',k>=0&&M[k][1]===l&&M[k][2]===w);e.classList.toggle('ya',k>=0&&(l<M[k][1]||l===M[k][1]&&w<M[k][2]))});if(a>fin+.2){clearInterval(c.raf);cinta=null;alFin()}},40)}
const equipos=()=>{const N=eqs().map(t=>TEAM[t].n);return N.length<2?'From our class':'From the '+N.slice(0,-1).join(', ')+' and '+N[N.length-1]+' teams'};
// the track: 12 stops with hills
const PX=i=>90+i*(1620/PARADAS),PY=i=>84+34*Math.sin(i*1.3+2.2)+12*Math.sin(i*2.5),ANG=i=>Math.atan2(PY(i+.05)-PY(i-.05),PX(i+.05)-PX(i-.05))*57.3,VA=i=>`translate(${PX(i).toFixed(1)}px,${PY(i).toFixed(1)}px) rotate(${ANG(i).toFixed(1)}deg)`;
const ruta=i=>{const N=PARADAS*8,d=h=>Array.from({length:N+1},(_,q)=>(q?'L':'M')+PX(q/8).toFixed(1)+' '+(PY(q/8)+h).toFixed(1)).join('');
 return svg(Array.from({length:PARADAS*2+1},(_,q)=>P(`M${PX(q/2).toFixed(1)} ${PY(q/2).toFixed(1)}V178`,'none','stroke="#ffffff55" stroke-width="4"')).join('')+P(d(0),'none','stroke="#2a1246" stroke-width="16"')+P(d(0),'none','stroke="#ff5f8a" stroke-width="9"')+P(d(-5),'none','stroke="#fff" stroke-width="2.5"')
  +Array.from({length:PARADAS},(_,q)=>q?C(PX(q).toFixed(1),PY(q).toFixed(1),14,q<i?'#ffd23f':todos(q)?'#c77bff':'#3a1a5e','stroke="#fff" stroke-width="4"')+(todos(q)&&q>=i?star(PX(q),PY(q)+1,9,'#fff',NS):''):'').join('')
  +P(`M${PX(PARADAS)+8} ${PY(PARADAS)}V${PY(PARADAS)-62}`,'none','stroke="#fff" stroke-width="6"')+[0,1,2,3,4,5,6,7].map(k=>R(PX(PARADAS)+11+(k%4)*12,PY(PARADAS)-62+(k>3?16:0)+(k%2?0:0),12,16,0,(k+(k>3))%2?'#fff':INK,NS)).join('')
  +`<g class="vuela" style="transform:${VA(i)}"><g transform="scale(.5) translate(-100 -184)">${vagon(TEAM[EQ[Math.min(turno(),S.eq-1)]].c)}</g></g>`,'ruta','0 -36 1800 216')};
// the next question: first the kinds that were difficult
function sale(){const c=S.cs;if(todos(c.i)){c.q=null;c.w=toca('r_todos',MUEVE);return}
 const k=RONDA[(c.i-Math.floor(c.i/4))%RONDA.length],dif=[...new Set(S.dif.map(x=>x.split(':')[2]))].filter(x=>RAPIDA[x]);const t=dif.length&&Math.random()<.4?una(dif):k;c.q=1;pre={t,...RAPIDA[t]()};pre.L=mez(pre.L);pre.mal=0}
let pre=null; // the question on the screen (made again after a reload)
function cancion(){const c=S.cs,v=c.fase==='vuelo';if(v&&!todos(c.i)&&!pre||v&&todos(c.i)&&!c.w)sale();const pn=PASOS.indexOf(c.fase);
 app.innerHTML=barra(v?'Roller coaster':c.fase==='fiesta'?'Boats and fireworks':c.fase==='caras'?'How did we do?':'Goodbye!',v&&!todos(c.i)?turno():-1)+`<main id="can" class="k-${c.fase}">${pn>=0?`<ol class="pasos">${PN.map((x,i)=>`<li class="${i<pn?'ok':i===pn?'ya':''}">${x}</li>`).join('')}</ol>`:''}</main>`;
 const m=$('#can'),pon=h=>m.insertAdjacentHTML('beforeend',h),cab=(p,b='')=>`<div class="pide">${p}${b}</div>`,oir='<div class="oir"><button data-s="oye" aria-label="Listen">'+ico('oir','')+'</button><button data-s="lento" aria-label="Listen slowly">'+ico('len','')+'</button></div>';
 if(v){pon(`<div class="mapaR">${ruta(c.i)}</div>`);
  if(todos(c.i))pon(cab(`<p>Everybody! ${T(todoS(c.w)).replace(/'/g,'’')}</p>`)+`<div class="ops" style="--n:1"><div class="car todos">${foto(c.w)}</div></div><div class="btns"><button class="go ver" data-s="hecho">We did it!</button></div>`);
  else pon(cab(ficha(EQ[turno()],'')+oir,`<p id="tx">${S.pal?txt():''}</p>`)+`<div class="ops tres3" style="--n:3">${pre.L.map((x,i)=>`<button class="car" data-s="r:${i}" aria-label="Picture ${i+1}">${pre.p(x)}</button>`).join('')}</div>`)}
 else if(c.fase==='fiesta')pon(cab(`<p id="dic">Let’s sing together!</p>`)+`<div class="cancion"><div class="gra">${rio(eqs())}</div><div class="hoja kar">${LETRA.map((l,i)=>`<button data-di="${n(l)}">${l.split(' ').map((w,j)=>`<span data-w="${i}.${j}">${w}</span>`).join(' ')}</button>`).join('')}</div></div><div class="btns" id="bt"><button class="go" data-s="canta">Music!</button><button class="go otra" data-s="fuegos">Fireworks!</button><button class="go ver" data-s="acaras">Next</button></div>`);
 else if(c.fase==='caras')pon(`<div class="meta">${META.map(([p,t],i)=>`<div class="fila2"><button class="fr" data-di="${n(t)}">${foto(p)}<span>${t.replace(/'/g,'’')}</span></button>${CARAS.map(([k,x],j)=>`<button class="cara c${j}" data-s="cara:${i}.${j+1}" aria-pressed="${S.meta[i]===j+1}">${pic(k)}<span>${x}</span></button>`).join('')}</div>`).join('')}</div><div class="btns"><button class="go ver" data-s="fin">Goodbye!</button></div>`);
 else pon(`<div class="conf">${Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;--c:${['#ff5a6e','#ffd34d','#3fc48a','#4aa8ff','#ff8f3f','#c77bff'][i%6]};animation-delay:${-(i*.73%7).toFixed(1)}s"></i>`).join('')}</div><div class="full bien">${estr(3)}<div class="pared">${['run','friends','play football','octopus','turtle','roller coaster','summer'].map(k=>`<figure>${foto(k)}</figure>`).join('')}</div><div class="lema">What a fantastic year! Have a nice summer!</div><p class="firma">${equipos()}</p><div class="btns"><button class="go" data-s="vuelve">Sing again</button><button class="go ver" data-s="nueva">Ride again</button></div></div>`)}
const txt=()=>pre.say.map(T).join(' ').replace(/'/g,'’');
const pideC=()=>{const c=S.cs;return {vuelo:todos(c.i)?[n("Everybody, let's play!"),todoS(c.w)]:[...(S.eq>1?[avisa(TEAM[EQ[turno()]].n)]:[]),...(pre?pre.say:[])],fiesta:[n("Let's sing together!")],caras:[n('How did we do? Choose a face!')]}[c.fase]||[]};
const va=(f,antes=[])=>{S.cs.fase=f;pinta('fie');di([...antes,...pideC()])};
// one more stop: the car moves along the track, and then the next question
async function avanza(){const c=S.cs,v=$('.vuela');c.ocupa=1;c.i++;c.q=null;c.w=null;pre=null;guarda();if(v){const K=Array.from({length:9},(_,q)=>({transform:VA(c.i-1+q/8)}));v.style.transform=VA(c.i);suave||v.animate(K,{duration:1000,easing:'ease-in-out'})}motor();
 await espera(1100);if(S.cs!==c)return;c.ocupa=0;if(S.v!=='fie'||c.fase!=='vuelo')return;
 if(c.i<PARADAS){va('vuelo');return}
 if(!c.cobrado){c.cobrado=1;eqs().forEach((t,i)=>S.pts[i]+=3)}va('fiesta');aplauso();brilla()}
async function musico(s,b){const c=S.cs,i=s.indexOf(':'),k=i<0?s:s.slice(0,i),x=s.slice(i+1),vivo=f=>S.cs===c&&S.v==='fie'&&c.fase===f;
 if(k==='oye'||k==='lento'){if(pre)di(pre.say,k==='oye'?1:.7)}
 else if(k==='r'){const q=pre;if(c.ocupa||!q||b.disabled)return;const y=q.L[+x];
  if(y!==q.ok){q.mal++;b.disabled=true;b.classList.add('no');uy();if(q.mal>1)document.querySelectorAll('.tres3 .car').forEach((z,j)=>q.L[j]===q.ok&&z.classList.add('pista'));di([...q.d(y),n('Try again!'),...q.say]);return}
  c.ocupa=1;bien();b.classList.remove('pista');b.classList.add('si');document.querySelectorAll('.tres3 .car').forEach(z=>z===b||z.classList.add('no'));$('#tx').textContent=q.d(y).map(T).join(' ').replace(/'/g,'’');
  S.pts[turno()]+=q.mal?1:2;const a=S.st[q.t]=S.st[q.t]||[0,0];a[1]++;if(!q.mal)a[0]++;$('.cont').outerHTML=marca(turno());
  await di([n(una(['Well done!','Good job!','Great!','Fantastic!'])),...q.d(y)]);c.ocupa=0;if(vivo('vuelo')&&pre===q)avanza()}
 else if(k==='hecho'){if(c.ocupa)return;bien();avanza()}
 else if(k==='canta'){if(cinta||c.ocupa)return;calla();const p=$('.kar'),d=$('#dic');d.textContent='Row, row, row your boat!';$('#can').classList.add('ritmo');canta(()=>{if(!p.isConnected)return;$('#can').classList.remove('ritmo');d.textContent='Fantastic!';p.querySelectorAll('span').forEach(x=>x.className='');aplauso();di([n('Fantastic!')])})}
 // three, two, one: the class counts and the fireworks start
 else if(k==='fuegos'){if(c.ocupa)return;c.ocupa=1;calla();const d=$('#dic');$('#can').classList.remove('ritmo');for(const [w,z] of [['Three!',3],['Two!',2],['One!',1]]){d.textContent=z;if(!await di([n(w)])||!vivo('fiesta')||!d.isConnected){c.ocupa=0;return}}
  c.ocupa=0;d.textContent='Look at the fireworks!';fuegos();di([n('Look at the fireworks!')])}
 else if(k==='acaras')va('caras');
 else if(k==='cara'){const [q,j]=x.split('.').map(Number);S.meta[q]=j;nota(380+(4-j)*90,0,.15);b.parentNode.querySelectorAll('.cara').forEach(z=>z.setAttribute('aria-pressed',z===b));di([n(META[q][1])])}
 else if(k==='fin'){c.fase='fin';if(!S.hechas.includes('fie'))S.hechas.push('fie');pinta('fie');fuegos();aplauso();di([n('What a fantastic year!'),n('Have a nice summer!')])}
 else if(k==='vuelve'){va('fiesta')}
 else if(k==='nueva'){nuevoCs();pre=null;va('vuelo')}
 guarda()}
// the fireworks: light, colour and sound
function fuegos(){document.querySelectorAll('.fuegos').forEach(x=>x.remove());const K=['#ff5a6e','#ffd34d','#3fe08a','#5ab8ff','#ff9d4f','#d58bff'],e=document.createElement('div');e.className='fuegos';e.innerHTML=Array.from({length:9},(_,i)=>`<svg viewBox="-100 -100 200 200" style="left:${8+(i*37)%84}%;top:${10+(i*23)%46}%;--z:${22+(i*13)%18}vh;animation-delay:${(i*.42).toFixed(2)}s">${Array.from({length:14},(_,q)=>{const a=q*Math.PI/7,x=Math.cos(a),y=Math.sin(a);return `<path d="M${(x*24).toFixed(1)} ${(y*24).toFixed(1)}L${(x*78).toFixed(1)} ${(y*78).toFixed(1)}" stroke="${K[(i+q%2)%6]}" stroke-width="5" stroke-linecap="round"/><circle cx="${(x*92).toFixed(1)}" cy="${(y*92).toFixed(1)}" r="4" fill="#fff"/>`}).join('')}</svg>`).join('');$('#can').append(e);setTimeout(()=>e.remove(),6500);
 brilla();if(!S.son)return;try{const g=abreAc(),t=ac.currentTime;g.gain.value=.5;for(let i=0;i<9;i++){golpe(g,'bombo',t+.2+i*.42,1.2);golpe(g,'caja',t+.24+i*.42,.9);[0,1,2].forEach(q=>golpe(g,'maraca',t+.4+i*.42+q*.07,.7))}}catch(x){}}
// the wheels of the roller coaster
const motor=()=>{if(!S.son)return;try{const g=abreAc(),t=ac.currentTime,b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(i/x.length*3.14);const o=ac.createBufferSource(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(180,t);f.frequency.linearRampToValueAtTime(900,t+.6);f.frequency.linearRampToValueAtTime(200,t+1);g.gain.value=.4;o.buffer=b;o.connect(f).connect(g);o.start(t)}catch(e){}};
const reposo=()=>{if(S.cs)S.cs.ocupa=0};

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n("Welcome to our fun park!"),n('Choose a ride!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;reposo();pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'&&S.cs?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){if(!S.cs||S.cs.fase==='fin'){nuevoCs();pre=null};reposo();pinta('fie');di([n("Let's ride the roller coaster!"),...pideC()])},
 musica(){const q=Q;if(q.visto||cinta)return;$('#bt').innerHTML='';calla();$('.baile').classList.add('ya');baila(async()=>{if(q!==Q)return;q.visto=1;q.txt='Freeze! '+T(q.luego);q.say=[q.luego];const d=$('#der');izq();d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`;await di([n('Freeze!'),q.luego])})},
 empieza(){empieza(S.est)},
 async gira(){const q=Q,g=$('.ruedaG .gira');if(q.visto||q.va||!g)return;q.va=1;$('#bt').innerHTML='';calla();const fin=-60*q.ri;g.style.transform=`rotate(${fin+1440}deg)`;for(let i=0;i<20;i++)nota(500+(i%2)*90,.12*i*(1+i*.028),.06,.05);await espera(suave?500:3900);if(q!==Q||!g.isConnected)return;bien();await espera(700);if(q!==Q)return;
  q.visto=1;q.txt=T(q.luego);q.say=[q.luego];izq();$('#der').innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`;di(q.say)},
 cual(){di([pal(Q.L[Q.c][0])])},
 async luces(){const q=Q;if(q.visto)return;q.visto=true;calla();document.body.classList.add('apaga');nota(140,0,.3,.08,'sine');di([n('Close your eyes!')]);await espera(1700);if(q===Q)paso();document.body.classList.remove('apaga')},
 oir(){repite(1)},len(){repite(.7)},fin(){di(Q.fin)},finl(){di(Q.fin,.7)},next(){if(Q&&!Q.fin2)return;sigue()},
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
