'use strict';
const KEY='happy-easter-1',$=s=>document.querySelector(s),app=$('#app');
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
 ini(){app.innerHTML=`<main id="ini"><h1>Happy Easter!</h1><div class="desfile">${['egg_pink','chick','cesta','easterbunny','diadema','egg_blue'].map(k=>dib(k)).join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a place!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie"><button class="go ${f?'':'late'}" data-a="fie">${svg(una1('basket',0,0,200),'i')}<span>Our Easter egg hunt</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${[5,6].includes(e.tour.length)?3:4}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`,q=s=>s.replace("'",'’'),f=t=>b(foto(t),t,n(t));
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Easter words',WORDS.map(w=>b(foto(w),w,pal(w))))}${z('What is it?',WORDS.map(w=>b(foto(w),q(T(es(w))),es(w))))}${z('Colours',COLS.map((c,i)=>{const w=VIVO[i%3];return b(tinto(w,c),q(T(unC(c,w))),unC(c,w))}))}${z('Eggs',[b(tam('green',1),'It’s a big egg.',n("It's a big egg.")),b(tam('green',0),'It’s a small egg.',n("It's a small egg.")),...COLS.map(c=>b(huevo(c),pide(c),n(pide(c))))])}${z('How many eggs?',AGES.map(k=>b(huevos(fila(k)),NUM[k-1],num(k))))}${z('Let’s make bunny ears!',[...STEPS.map(f),...COLS.map(c=>b(orejas(c),`The ears are ${c}.`,n(`The ears are ${c}.`)))])}${z('What do we say?',[b(foto('easterbunny'),HE,'f|'+HE),...FAM.map((w,i)=>b(dentro(lin(cap(w)),COLS[i]),`Happy Easter, ${cap(w)}!`,felc(w)))])}${z('Easter in the United Kingdom',UK.map(f))}${z('The Easter egg hunt',HUNT.map(f))}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). We changed the colours of some of them. The headband with ears, the garden and the scenes are our own drawings. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Play in a place first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}: ${x.split(':')[1].replace(/\.$/,'')}`:x))].join(' · ')}</p>`:''}<p class="nota"><button data-a="cero">New game (delete stars and results)</button></p></main>`},
fie(){cancion()}};
const tipoTop=x=>x.split(':')[2]||x.split(':')[0];
function pinta(v){if(v)S.v=v;Q=null;calla();escena(S.v==='est'||S.v==='tour'?S.est:S.v==='fie'?'play':'home');V[S.v]();guarda()}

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
 if(q.mira&&!q.visto){d.style.setProperty('--n',1);d.innerHTML=`<div class="full mira">${q.mira.html||pared(q.mira.muro)}<div class="btns"><button class="go" data-a="luces">Close your eyes!</button></div></div>`;di([...antes,...q.mira.say]);return}
 if(q.tipo==='busca'){d.style.setProperty('--n',1);d.innerHTML=jardin(q.L);di([...antes,...q.say]);return}
 if(q.tipo==='mete'){q.c=0;mesa();di([...antes,...q.say]);return}
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${flor2()}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.musica&&!q.visto?`<div class="pared baile">${foto('bunny')}${foto('hop')}</div><div class="btns" id="bt"><button class="go" data-a="musica">Music!</button></div>`:`${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div>`}</div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car${x.mar?' mar':''}" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';
  if(o.pond)d.className='pond';}
 const sale=[...pre,...o.say];if(o.voz||o.lee){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(q.mira&&!q.visto){di(q.mira.say,vel);return}if(await di(o.say,vel)&&(o.voz||o.lee)&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(o.orden){const hay=document.querySelectorAll('#der .si').length;if(c.n!==hay){q.mal++;uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>x.classList.toggle('pista',o.cards[j].n===hay));di([n('Try again!'),o.say[hay+1]]);return}b.insertAdjacentHTML('beforeend',`<em>${hay+1}</em>`)}
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;if(o.pond&&S.son)estalla();else bien();if(c.r)b.innerHTML=c.r;if(q.libre2){q.dicho=c;q.lema=c.t;q.fin=c.say}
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
// the egg hunt: touch the things behind the plants
async function halla(b,i){const q=Q,x=q.L[i];if(!q.libre||q.fin2||x.ya)return;
 if(!x.ok){q.mal++;uy();b.classList.add('mueve','mal');b.disabled=true;if(q.mal>=2)document.querySelectorAll('.hue').forEach(h=>h.classList.toggle('pista',!!q.L[+h.dataset.h].ok));di([dimeX(x.k),n('Try again!'),...q.say]);return}
 x.ya=1;q.hall.push(x.k);b.remove();bien();$('#izq .esc').innerHTML=q.side();
 if(q.hall.length<q.need){di([num(q.hall.length)]);return}
 q.libre=false;await di(q.need>1?[num(q.need)]:[]);await espera(400);if(q===Q)final(q)}
const dimeX=k=>TAM['egg_'+k]?esC(k):es(k);
// put as many eggs in the basket as the voice says
function mesa(){const q=Q,d=$('#der');d.style.setProperty('--n',1);d.innerHTML=`<div class="full vel"><button class="car pon" data-a="mas" aria-label="One more egg">${cesta(fila(q.c))}</button><div class="btns"><button class="go otra" data-a="menos" aria-label="One egg less" ${q.c?'':'disabled'}>−</button><strong>${q.c}</strong><button class="go otra" data-a="mas" aria-label="One more egg">+</button><button class="go ver" data-a="listo" ${q.c?'':'disabled'}>Ready!</button></div></div>`}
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
const estalla=()=>{try{const g=abreAc(),t=ac.currentTime;brilla();golpe(g,'caja',t,1.6);golpe(g,'bombo',t,.8)}catch(e){}};
// a short dance tune that stops suddenly
function baila(alFin,N=16){para();const g=abreAc(),b=.42,t=ac.currentTime+.1,c=cinta={g,fin:false},M=[60,64,67,72,71,67,64,67,65,69,72,69,67,64,62,60];for(let i=0;i<N;i++){const q=i%16;toca1(g,'guitar',M[q]+12,t+i*b,b*.8);golpe(g,q%2?'palma':'bombo',t+i*b,.8);golpe(g,'maraca',t+(i+.5)*b,.6);q%2||toca1(g,'bass',[48,48,48,48,53,53,43,48][q/2],t+i*b,b*1.6)}
 c.raf=setInterval(()=>{if(cinta===c&&ac.currentTime>t+N*b){clearInterval(c.raf);cinta=null;alFin()}},60)}

// ---------- our Easter egg hunt: make the headband, paint the eggs, look for them, count them and sing ----------
const PASOS=['orejas','huevos','caza','cuenta','canto'],PN=['Bunny ears','Eggs','Egg hunt','Count','Song'],MAXV=30;
const nuevoCs=()=>S.cs={fase:'orejas',d:{},w:0,op:null,hue:[],modo:null,jar:null,pide:null,hall:[],vis:[],tot:0,cobrado:0};
const nHue=()=>Math.max(3,S.eq),PAL=['Happy','Easter,','friends!'],PALV=['Happy.','Easter.','Friends.'];
const turno=()=>{const c=S.cs;return (c.fase==='orejas'?(c.d.c?c.d.e?2+c.w:1:0):c.fase==='huevos'?c.hue.length:c.fase==='caza'?c.hall.length:0)%S.eq};
const equipos=()=>{const N=eqs().map(t=>TEAM[t].n);return N.length<2?'From our class':'From the '+N.slice(0,-1).join(', ')+' and '+N[N.length-1]+' teams'};
const cuantosH=k=>S.cs.hall.filter(x=>x.k===k).length;
// Here we go round the mulberry bush (traditional, in the public domain): midi note, length in quavers, line, word
const VERSO=[{p:'hop',t:'the bunny hops',i:[4,5,5,6]},{p:'We look for the eggs.',t:'we find the eggs',i:[4,5,6,7]},{p:'We count the eggs.',t:'we count the eggs',i:[4,5,6,7]}];
const letra=v=>{const t=VERSO[v].t;return [`This is the way ${t},`,`${t}, ${t}.`,`This is the way ${t},`,'on Easter in the morning.']};
const melo=v=>{const I=VERSO[v].i,J=I.map(x=>x-4),k=J[3]+1,A=l=>[[65,1,l,0],[65,1,l,1],[65,1,l,2],[65,2,l,3],[65,1,l,I[0]],[69,2,l,I[1]],[72,1,l,I[2]],[69,1,l,I[3]],[65,1,l,I[3]]];
 return [...A(0),[65,1,1,J[0]],[67,2,1,J[1]],[67,1,1,J[2]],[67,2,1,J[3]],[67,1,1,k+J[0]],[64,2,1,k+J[1]],[67,1,1,k+J[2]],[64,1,1,k+J[3]],[60,2,1,k+J[3]],...A(2),[65,1,3,0],[67,2,3,1],[67,1,3,1],[60,2,3,2],[64,1,3,3],[65,3,3,4],[65,3,3,4]]};
const BAJO=[41,41,48,48,41,41,48,41];
function canta(cambio,alFin){para();const g=abreAc(),b=.26,c=cinta={g,fin:false},t0=ac.currentTime+.2,V=48*b,E=6*b;let v=-1;const M=[];for(let i=0;i<2;i++)golpe(g,i?'maraca':'bombo',t0+i*3*b,.7);
 const suena=k=>{let t=t0+E+k*(V+E);for(const [m,d,l,w] of melo(k)){toca1(g,'trumpet',m,t,d*b*.95,.9);toca1(g,'guitar',m+12,t,d*b,.6);M.push([t,k,l,w]);t+=d*b}
  for(let i=0;i<9;i++){const q=t0+E+k*(V+E)+i*E;if(i<8){toca1(g,'bass',BAJO[i],q,b*2.4);toca1(g,'maracas',BAJO[i]+19,q+3*b,b*2,.5)}golpe(g,'bombo',q,.6);golpe(g,'palma',q+3*b,.7);[2,5].forEach(j=>golpe(g,'maraca',q+j*b,.5))}};
 for(let k=0;k<3;k++)suena(k);const fin=t0+E+3*(V+E);
 c.raf=setInterval(()=>{if(cinta!==c)return;const a=ac.currentTime,q=Math.min(2,Math.max(0,Math.floor((a-t0-E*.4)/(V+E))));if(q!==v){v=q;cambio(v)}const k=M.reduce((p,x,i)=>x[0]<=a?i:p,-1),x=M[k];document.querySelectorAll('.kar span').forEach(e=>{const [l,w]=e.dataset.w.split('.').map(Number),y=x&&x[1]===v;e.classList.toggle('on',!!y&&x[2]===l&&x[3]===w);e.classList.toggle('ya',!!y&&(l<x[2]||l===x[2]&&w<x[3]))});if(a>fin){clearInterval(c.raf);cinta=null;alFin()}},40)}
const versoH=v=>letra(v).map((l,i)=>`<p>${l.split(' ').map((w,j)=>`<span data-w="${i}.${j}">${w}</span>`).join(' ')}</p>`).join('');
const cinta0=()=>{const c=S.cs;return svg(R(0,0,300,200,18,'#fff6dc',NS+' class="fon"')+g200(60,-8,180,c.d.c?diad(c.d.c,c.d.e):`<g opacity=".25">${diad('pink')}</g>`)+(c.w?R(8,150,284,44,12,'#fffdf6','stroke-width="4"')+TX(PAL.slice(0,c.w).join(' '),150,181,25):''),'pic gde','0 0 300 200')};
const cestasH=()=>`<div class="cestas">${eqs().map((e,i)=>`<div class="${i===turno()?'ya':''}" style="--c:${TEAM[e].c}">${cesta(S.cs.hall.filter(x=>x.eq===i).map(x=>x.k).slice(-10))}</div>`).join('')}</div>`;
function cancion(){const c=S.cs,ed=['orejas','huevos'].includes(c.fase)||c.fase==='caza'&&c.modo&&c.pide,pn=PASOS.indexOf(c.fase);app.innerHTML=barra('Our Easter egg hunt',ed?turno():-1)+`<main id="can" class="k-${c.fase}">${pn>=0?`<ol class="pasos">${PN.map((x,i)=>`<li class="${i<pn?'ok':i===pn?'ya':''}">${x}</li>`).join('')}</ol>`:''}</main>`;
 const m=$('#can'),t=EQ[turno()],N=S.eq>1?TEAM[t].n+' team, ':'',may=x=>N?x:cap(x),pon=h=>m.insertAdjacentHTML('beforeend',h),cab=(p,b='')=>`<div class="pide">${ed?ficha(t,''):''}<p id="dic">${p}</p>${b?`<b>${b}</b>`:''}</div>`;
 if(c.fase==='orejas'){const d=c.d;pon(cab(d.e?'Put the words in order!':N+may('choose a colour!'),d.e?'':d.c?'The star':'The ears')+`<div class="pla"><section class="hoja">${cinta0()}</section><section class="der2"><div class="ops" style="--n:${d.e?1:3}">${d.e?(c.op=c.op||mez([0,1,2])).map(i=>`<button class="car" data-s="pala:${i}" ${i<c.w?'disabled':''}><span>${PAL[i]}</span></button>`).join(''):COLS.filter(k=>k!==d.c).map(k=>`<button class="car" data-s="${d.c?'estre':'color'}:${k}">${d.c?svg(R(0,0,200,200,18,SUA[k],NS)+una1('star_'+k,24,24,152),'pic'):orejas(k)}<span>${k}</span></button>`).join('')}</div></section></div>`)}
 else if(c.fase==='huevos')pon(cab(N+may('paint your egg!'),`${c.hue.length+1} of ${nHue()}`)+`<div class="gra">${junto(Array.from({length:nHue()},(_,i)=>c.hue[i]?huevo(c.hue[i],c.d.e===c.hue[i]?null:c.d.e):svg(R(0,0,200,200,18,'#fffdf2',NS)+una1('plain',20,14,160,172),'pic')))}</div><div class="ops una" style="--n:6">${COLS.map(k=>`<button class="car" data-s="pinta:${k}">${huevo(k)}<span>${k}</span></button>`).join('')}</div>`);
 else if(c.fase==='caza'&&!c.modo)pon(cab('Look for the eggs!')+`<div class="ops" style="--n:2"><button class="car" data-s="modo:pan">${foto('garden')}<span>On the screen</span></button><button class="car" data-s="modo:aula">${foto('We hide the eggs.')}<span>In our classroom</span></button></div>`);
 else if(c.fase==='caza'&&c.modo==='aula'&&!c.pide)pon(cab('Hide the eggs in the classroom!')+`<div class="pista2">${foto('We hide the eggs.')}</div><div class="btns"><button class="go ver" data-s="empezar">We are ready!</button></div>`);
 else if(c.fase==='caza'&&c.modo==='aula')pon(cab(N+(N?'find':'Find')+pide(c.pide).slice(4),`${c.hall.length} in the baskets`)+`<div class="lado"><div class="pista2" style="flex:2 1 0">${huevo(c.pide)}</div>${cestasH()}</div><div class="btns"><button class="go ver" data-s="aqui" ${c.hall.length>=MAXV?'disabled':''}>We’ve got the egg!</button><button class="go otra" data-s="otroc">Another colour</button><button class="go otra" data-s="acuenta" ${c.hall.length?'':'disabled'}>Count the eggs</button></div>`);
 else if(c.fase==='caza')pon(cab(N+(N?'find':'Find')+pide(c.pide).slice(4),`${c.hall.length} of 12`)+`<div class="lado">${jardin(c.jar,'b')}${cestasH()}</div><div class="btns"><button class="go otra" data-s="oirp">Listen</button><button class="go otra" data-s="acuenta" ${c.hall.length?'':'disabled'}>Count the eggs</button></div>`);
 else if(c.fase==='cuenta')pon(cab(c.vis.length<6?'How many eggs?':c.tot?`${c.hall.length} eggs!`:'How many eggs? Let’s count!',c.vis.length<6?'Count, say it and touch.':'')+`<div class="graf seis">${COLS.map(k=>{const q=cuantosH(k);return `<div class="col"><div class="monton${q>6?' mu':''}">${Array.from({length:q},()=>svg(una1('egg_'+k,0,0,200))).join('')}</div><button class="car" data-s="cuenta:${k}" aria-label="${k} eggs">${c.vis.includes(k)?`<strong>${q}</strong>`:'<strong>?</strong>'}<span>${k}</span></button></div>`}).join('')}</div><div class="btns"><button class="go" data-s="total" ${c.vis.length<6?'disabled':''}>${c.tot?c.hall.length+' eggs':'All the eggs'}</button><button class="go ver" data-s="acanto">Sing</button></div>`);
 else if(c.fase==='canto')pon(cab('Let’s sing together!')+`<div class="cancion"><div class="gra" id="ges">${foto(VERSO[0].p)}</div><div class="hoja kar">${versoH(0)}</div></div><div class="btns" id="bt"><button class="go" data-s="canta">Music!</button><button class="go otra" data-s="dilo:0">The bunny hops</button><button class="go otra" data-s="dilo:1">We find the eggs</button><button class="go otra" data-s="dilo:2">We count the eggs</button><button class="go ver" data-s="fin">Finish</button></div>`);
 else pon(`<div class="conf">${Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;--c:${['#ff5a6e','#ffd34d','#3fc48a','#4aa8ff','#ff8f3f','#c77bff'][i%6]};animation-delay:${-(i*.73%7).toFixed(1)}s"></i>`).join('')}</div><div class="full bien">${estr(3)}<div class="pared">${cinta0()}${c.hue.map(k=>huevo(k,c.d.e===k?null:c.d.e)).join('')}</div><div class="lema">${c.hall.length} egg${c.hall.length===1?'':'s'}! Happy Easter, friends!</div><p class="firma">${equipos()}</p><div class="btns"><button class="go" data-s="vuelve">Sing again</button><button class="go otra" data-s="otrac">Another egg hunt</button><button class="go ver" data-s="nueva">New headband</button></div></div>`)}
const avC=()=>S.eq>1?[avisa(TEAM[EQ[turno()]].n)]:[];
const pideC=()=>{const c=S.cs;return {orejas:()=>[...(c.d.c?[]:[n("Let's make bunny ears!")]),...avC(),n(c.d.e?'Put the words in order!':'Choose a colour!')],huevos:()=>[...avC(),n('Paint your egg!')],
 caza:()=>!c.modo?[n('Look for the eggs!')]:!c.pide?[n('Hide the eggs in the classroom!')]:[...avC(),n(pide(c.pide))],cuenta:()=>[n("Let's count the eggs!"),n('How many eggs?')],canto:()=>[n("Let's sing together!")]}[c.fase]?.()||[]};
const va=(f,antes=[])=>{S.cs.fase=f;pinta('fie');di([...antes,...pideC()])};
// the next clue: a colour that is still in the garden, and not the same one twice
const clave=()=>{const c=S.cs,L=c.modo==='pan'?[...new Set(c.jar.filter(x=>x&&!x.ya).map(x=>x.k))]:COLS,M=L.filter(k=>k!==c.pide);c.pide=una(M.length?M:L)||null};
const nuevaCaza=()=>Object.assign(S.cs,{modo:null,jar:null,pide:null,hall:[],vis:[],tot:0});
async function cazaP(b,i){const c=S.cs,x=c.jar[i];if(!x||x.ya||c.ocupa)return;
 if(x.k!==c.pide){uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);c.mal=(c.mal||0)+1;if(c.mal>1)document.querySelectorAll('.hue').forEach(h=>h.classList.toggle('pista',c.jar[+h.dataset.b].k===c.pide));di([esC(x.k),n('Try again!'),n(pide(c.pide))]);return}
 x.ya=1;S.pts[turno()]+=c.mal?1:2;c.mal=0;c.hall.push({k:x.k,eq:turno()});bien();sigueC()}
const sigueC=()=>{const c=S.cs;if(c.modo==='pan'&&c.hall.length>=12){va('cuenta',[n('Fantastic!')]);return}clave();va('caza',[n(una(['Great!','Good job!','Well done!']))])};
async function musico(s,b){const c=S.cs,i=s.indexOf(':'),k=i<0?s:s.slice(0,i),x=s.slice(i+1),vivo=f=>S.cs===c&&S.v==='fie'&&c.fase===f;
 if(c.ocupa)return;
 if(k==='color'){c.d.c=x;bien();va('orejas',[n(`The ears are ${x}.`)])}
 else if(k==='estre'){c.d.e=x;bien();va('orejas',[n(`The star is ${x}.`)])}
 else if(k==='pala'){if(+x!==c.w){uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);di([n('Try again!'),n(PALV[c.w])]);return}
  S.pts[turno()]++;c.w++;bien();if(c.w<3){va('orejas',[n(PALV[c.w-1])]);return}c.ocupa=1;pinta('fie');await di([n(PALV[2]),n('Happy Easter, friends!')]);await espera(500);c.ocupa=0;if(vivo('orejas'))va('huevos')}
 else if(k==='pinta'){c.hue.push(x);bien();if(c.hue.length<nHue())va('huevos',[n(`The egg is ${x}.`)]);else{nuevaCaza();va('caza',[n(`The egg is ${x}.`)])}}
 else if(k==='modo'){c.modo=x;if(x==='pan'){c.jar=mez([...COLS,...COLS]).map(q=>({k:q}));clave()}va('caza')}
 else if(k==='empezar'){clave();va('caza')}
 else if(k==='aqui'){S.pts[turno()]+=2;c.hall.push({k:c.pide,eq:turno()});bien();sigueC()}
 else if(k==='otroc'){clave();pinta('fie');di([n(pide(c.pide))])}
 else if(k==='oirp')di([n(pide(c.pide))]);
 else if(k==='acuenta')va('cuenta');
 else if(k==='cuenta'){const q=cuantosH(x);if(!c.vis.includes(x)){c.vis.push(x);bien();pinta('fie')}di(q?[num(q),esC(x)]:[n(`How many ${x} eggs?`)])}
 else if(k==='total'){c.tot=1;bien();pinta('fie');di([num(c.hall.length),n('Fantastic!')])}
 else if(k==='acanto')va('canto');
 else if(k==='dilo'){para();$('#can').classList.remove('ritmo');$('#ges').innerHTML=foto(VERSO[x].p);$('.kar').innerHTML=versoH(+x);di([n(`This is the way ${VERSO[x].t}!`)])}
 else if(k==='canta'){if(cinta)return;calla();const p=$('.kar'),d=$('#dic');$('#can').classList.add('ritmo');canta(v=>{if(!p.isConnected)return;$('#ges').innerHTML=foto(VERSO[v].p);p.innerHTML=versoH(v)},()=>{if(!p.isConnected)return;$('#can').classList.remove('ritmo');d.textContent='Happy Easter!';aplauso();di([n('Happy Easter!')])})}
 else if(k==='fin'){c.fase='fin';if(!c.cobrado){c.cobrado=1;eqs().forEach((t,i)=>S.pts[i]+=3)}if(!S.hechas.includes('fie'))S.hechas.push('fie');pinta('fie');aplauso();brilla();di([n('What a fantastic egg hunt!'),n('Thank you, friends!'),n('Happy Easter, friends!')])}
 else if(k==='vuelve')va('canto');
 else if(k==='otrac'){nuevaCaza();va('caza')}
 else if(k==='nueva'){nuevoCs();va('orejas')}
 guarda()}
const reposo=()=>{if(S.cs)S.cs.ocupa=0};

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome!'),n("Let's get ready for the Easter egg hunt!"),n('Choose a place!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;reposo();pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'&&S.cs?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){if(!S.cs||S.cs.fase==='fin')nuevoCs();reposo();pinta('fie');di([n('Our Easter egg hunt!'),...pideC()])},
 musica(){const q=Q;if(q.visto||cinta)return;$('#bt').innerHTML='';calla();$('.baile').classList.add('ya');baila(async()=>{if(q!==Q)return;q.visto=1;q.txt='Freeze! '+T(q.luego);q.say=[q.luego];const d=$('#der');izq();d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`;await di([n('Freeze!'),q.luego])})},
 empieza(){empieza(S.est)},
 mas(){const q=Q;if(!q||q.fin2||q.tipo!=='mete'||q.c>9)return;q.c++;nota(420+q.c*30,0,.12);mesa();di([num(q.c)])},
 menos(){const q=Q;if(!q.c||q.fin2)return;q.c--;nota(300,0,.1);mesa()},
 async listo(){const q=Q;if(q.fin2||!q.c)return;if(q.c===q.meta){bien();final(q);return}q.mal++;uy();if(q.mal>1)izq(q.lema);di([num(q.c),n('Try again!'),...q.eco])},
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
 else if(d.h)halla(b,+d.h);
 else if(d.b)cazaP(b,+d.b);
 else if(d.s)musico(d.s,b);
 else if(d.di)di([d.di]);});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);reposo();if(S.v==='fie'&&!S.cs)S.v='map';pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length||s.cs)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
