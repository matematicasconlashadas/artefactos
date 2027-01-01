'use strict';
const KEY='lets-party-1',$=s=>document.querySelector(s),app=$('#app');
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
 ini(){app.innerHTML=`<main id="ini"><h1>Let’s Party!</h1><div class="desfile">${['apples','statues','pizza','party','tag','sweets'].map(k=>dib(k)).join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a place!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie"><button class="go ${f?'':'late'}" data-a="fie">${svg(AR('cake'),'i')}<span>Our class party</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${e.tour.length>4?4:e.tour.length}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`,q=s=>s.replace("'",'’');
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Food',FOOD.map(w=>b(foto(w),w,pal(w))))}${z('Party games',GAME.map(w=>b(foto(w),w,pal(w))))}${z('I like… I don’t like…',FOOD.map((w,i)=>{const v=i%2?'m':'f',k=gus(v,w,(i+(i>3))%3);return b(gusta(v,w,(i+(i>3))%3),q(T(k)),k)}))}${z('Do you like…?',[...TODO.map((w,i)=>b(pide(i%2?'m':'f',w),`Do you like ${w}?`,doyou(w))),b(pic('likef'),'Yes, I do.','f|Yes, I do.'),b(pic('dislikem'),'No, I don’t.',"m|No, I don't.")])}${z('The sound in “apples”',SAE.map(w=>b(dib(w),w,pal(w))))}${Object.entries(RULES).map(([k,r])=>z('How to play: '+k,r.map(x=>b(foto(x),q(x),n(x))))).join('')}${z('Games around the world',WORLD.map(w=>b(`<div class="pared">${foto(w)}${mundo(DE[w])}</div>`,`This game is from ${DE[w]}.`,desde(DE[w]))))}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). The scenes are our own drawings. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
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
function entra(k){S.est=k;pinta('tour');di([EST[k].intro||n(EST[k].n.replace(/!?$/,'!')),n('Touch the pictures!')])}
function ronda(){const eq=S.i%S.eq;Q=J[S.cola[S.i]]();Object.assign(Q,{eq,k:0,mal:0,errT:0});
 app.innerHTML=barra(EST[S.est].n,eq,`<button data-a="pal" aria-pressed="${!!S.pal}">Words</button>`)+`<main id="sta" class="w-${S.est}"><section id="izq"></section><section id="der"></section><div id="via"></div></main>`;
 mueve();paso(S.eq>1?[avisa(TEAM[EQ[eq]].n)]:[]).catch(()=>{})}
function mueve(){const v=$('#via');if(v)v.innerHTML=riel()}
const orden=()=>Q.tipo&&!(Q.tipo==='golpe'&&Q.roto)?Q:Q.steps[Q.k];
function izq(txt){const o=orden();$('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="oir" aria-label="Listen">${ico('oir','')}</button><button data-a="len" aria-label="Listen slowly">${ico('len','')}</button></div>${S.pal||txt?`<p>${txt||o.txt.replace(/'/g,'’')}</p>`:''}</div><div class="esc">${Q.side(Q.k)}</div>`;$('#sta').classList.toggle('gr',!!Q.grande)}
async function paso(antes=[]){const q=Q,o=orden();izq();q.libre=true;const d=$('#der');d.className='';
 const pre=[...antes,...(q.k||!q.intro?[]:q.intro)];
 if(q.mira&&!q.visto){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${pared(q.mira.muro)}<div class="btns"><button class="go" data-a="luces">Close your eyes!</button></div></div>`;di([...antes,...q.mira.say]);return}
 if(q.tipo==='parcel'){capa();di([...antes,...q.say]);return}
 if(q.tipo==='golpe'&&!q.roto){q.g=0;d.style.setProperty('--n',1);d.innerHTML=`<button class="car pin" data-g="1" aria-label="Hit the piñata">${foto('the piñata')}<span></span></button>`;di([...antes,...q.say]);return}
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${flor2()}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.musica&&!q.visto?`<div class="pared baile">${foto('dance')}${foto('dance')}</div><div class="btns" id="bt"><button class="go" data-a="musica">Music!</button></div>`:`${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div>`}</div>`}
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
async function contesta(s){const q=Q;if(q.dice)return;q.dice=1;bien();await di([resp(una(['f','m']),s)]);q.dice=0;if(q!==Q||q.fin2)return;if(++q.c<3){q.txt='Pass the parcel!';q.say=[n('Pass the parcel!')];izq();capa();di(q.say)}else final(q,3)}
// pass the parcel: the music stops, the team opens one layer and answers
function capa(){const q=Q,d=$('#der');q.c=q.c||0;d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full"><div class="pared pasa">${paquete(q.c)}</div><div class="btns" id="bt"><button class="go" data-a="pasa">Music!</button></div></div>`}
// hit the piñata five times, and count
async function golpea(b){const q=Q;if(q.roto)return;q.g++;b.classList.remove('mueve');void b.offsetWidth;b.classList.add('mueve');b.querySelector('span').textContent=q.g;estalla();if(q.g<5){di([num(q.g)]);return}q.roto=1;await di([num(5),n('Great!')]);if(q===Q)paso()}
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

// ---------- our class party: ask, make the menu, write the list, choose the games, invite and play ----------
const PASOS=['votos','menu','lista','juegos','carta','fiesta'],PN=['Ask','Menu','List','Games','Invitation','Party'],MAXV=30;
const nuevoCs=()=>S.cs={fase:'votos',v:{},menu:[],l:0,mal:0,jue:[],cobrado:0};
const votos=k=>S.cs.v[k]||0,hayMenu=()=>{const c=FOOD.filter(votos),t=c.filter(x=>TREAT.includes(x)).length;return c.length-t+Math.min(t,1)>=4};
const turno=()=>{const c=S.cs;return (c.fase==='menu'?c.menu.length:c.fase==='lista'?c.l:c.jue.length)%S.eq},nJue=()=>Math.max(2,S.eq);
const equipos=()=>{const N=eqs().map(t=>TEAM[t].n);return N.length<2?'From our class':'From the '+N.slice(0,-1).join(', ')+' and '+N[N.length-1]+' teams'};
const col=k=>{const c=votos(k);return `<div class="col" data-k="${k}"><button class="torre" data-s="mas:${k}" aria-label="One more: ${k}"><i>${Array.from({length:MAXV},(_,i)=>`<b class="${i<c?'on':''}"></b>`).join('')}</i></button><div class="cu"><button data-s="menos:${k}" aria-label="One less: ${k}">−</button><strong>${c}</strong></div><button class="car" data-s="preg:${k}">${foto(k)}<span>${k}</span></button></div>`};
const hojaL=()=>{const c=S.cs;return `<ol class="lis">${c.menu.map((k,i)=>`<li class="${i<c.l?'ok':i===c.l?'ya':''}">${foto(k)}<span>${k}</span><b>${i<c.l?votos(k):'…'}</b></li>`).join('')}</ol>`};
function cancion(){const c=S.cs,ed=['menu','lista','juegos'].includes(c.fase),pn=PASOS.indexOf(c.fase);app.innerHTML=barra('Our class party',ed?turno():-1)+`<main id="can" class="k-${c.fase}">${pn>=0&&c.fase!=='fiesta'?`<ol class="pasos">${PN.map((x,i)=>`<li class="${i<pn?'ok':i===pn?'ya':''}">${x}</li>`).join('')}</ol>`:''}</main>`;
 const m=$('#can'),t=EQ[turno()],N=S.eq>1?TEAM[t].n+' team, c':'C',pon=h=>m.insertAdjacentHTML('beforeend',h),cab=(p,b='')=>`<div class="pide">${ed?ficha(t,''):''}<p>${p}</p>${b?`<b>${b}</b>`:''}</div>`;
 if(c.fase==='votos')pon(cab('Do you like…?','Hands up! Touch and count.')+`<div class="graf">${FOOD.map(col).join('')}</div><div class="btns"><button class="go otra" data-s="ejemplo">Example class</button><button class="go ver" data-s="amenu" ${hayMenu()?'':'disabled'}>Make the menu</button></div>`);
 else if(c.fase==='menu'){const tr=c.menu.some(x=>TREAT.includes(x));pon(cab(N+'hoose a food!',`${c.menu.length+1} of 4`)+`<div class="ops" style="--n:4">${FOOD.map(k=>`<button class="car ${tr&&TREAT.includes(k)?'no':''}" data-s="come:${k}" ${c.menu.includes(k)||!votos(k)?'disabled':''}>${foto(k)}<span>${k}</span><em>${votos(k)}</em></button>`).join('')}</div>`)}
 else if(c.fase==='lista'){const k=c.menu[c.l],v=votos(k);pon(cab('How many do we need?')+`<div class="pla"><section class="hoja">${hojaL()}</section><section class="der2"><div class="pared">${caras(v)}${foto(k)}</div><div class="ops" style="--n:3">${(c.op=c.op&&c.opk===k?c.op:mez(cuantos(v,k,Math.max(1,Math.min(5,Math.round(v/3))),0)),c.opk=k,c.op).map((x,i)=>`<button class="car" data-s="cuanto:${i}"><span>${x.t}</span></button>`).join('')}</div></section></div>`)}
 else if(c.fase==='juegos')pon(cab(N+'hoose a game!',`${c.jue.length+1} of ${nJue()}`)+`<div class="ops" style="--n:3">${Object.keys(RULES).map(k=>`<button class="car" data-s="juego:${k}" ${c.jue.includes(k)?'disabled':''}>${foto(k)}<span>${k}</span></button>`).join('')}</div>`);
 else if(c.fase==='carta')pon(`<section class="hoja carta"><h3>Come to our party!</h3><div class="dosc"><div><h4>Food</h4><ul>${c.menu.map(k=>`<li>${foto(k)}<span>${k}</span></li>`).join('')}</ul></div><div><h4>Games</h4><ul>${c.jue.map(k=>`<li>${foto(k)}<span>${k}</span></li>`).join('')}</ul></div></div><p>${equipos()}</p></section><div class="btns"><button class="go otra" data-s="oye">Listen</button><button class="go" data-s="abre">Start the party!</button></div>`);
 else if(c.fase==='fiesta')pon(`<div class="conf">${Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;--c:${['#ff5a6e','#ffd34d','#3fc48a','#4aa8ff','#ff8f3f','#c77bff'][i%6]};animation-delay:${-(i*.73%7).toFixed(1)}s"></i>`).join('')}</div><div class="pide"><p id="dic">The party is ready!</p></div><div class="ops juegosF" style="--n:${c.jue.length}">${c.jue.map(k=>`<button class="car" data-s="reglas:${k}">${foto(k)}<span>${k}</span></button>`).join('')}</div><div class="mesaF">${c.menu.map(foto).join('')}</div><div class="btns" id="bt"><button class="go" data-s="musica">Music!</button><button class="go ver" data-s="fin">The end</button></div>`);
 else pon(`<div class="full bien">${estr(3)}<div class="pared">${foto('party')}${c.menu.map(foto).join('')}</div><div class="lema">Thank you, friends!</div><p class="firma">${equipos()}</p><div class="btns"><button class="go" data-s="vuelve">Back to the party</button><button class="go ver" data-s="nueva">New party</button></div></div>`)}
const pideC=()=>{const c=S.cs,av=S.eq>1?[avisa(TEAM[EQ[turno()]].n)]:[];return {votos:[n('Ask your friends! Touch the food and count.')],menu:[...(c.menu.length?[]:[n("Let's make a menu!")]),...av,n('Choose a food!')],lista:[...(c.l?[]:[n("Let's write the shopping list!")]),...av,pal(c.menu[c.l]||'apples'),n('How many do we need?')],juegos:[...av,n('Choose a game!')],carta:[n('Come to our party!')],fiesta:[n('The party is ready!'),n("Let's play!")]}[c.fase]||[]};
const va=(f,antes=[])=>{S.cs.fase=f;pinta('fie');di([...antes,...pideC()])};
const cambia=k=>{const e=$(`.col[data-k="${k}"]`),c=votos(k);e.querySelectorAll('.torre b').forEach((b,i)=>b.classList.toggle('on',i<c));e.querySelector('strong').textContent=c;$('[data-s=amenu]').disabled=!hayMenu();guarda()};
async function reglas(k){const d=$('#dic'),q=S.cs;if(cinta)para();for(const x of [pal(k),...RULES[k].map(n)]){if(S.cs!==q||S.v!=='fie'||!d.isConnected)return;d.innerHTML=T(x).replace("'",'’');if(!await di([x]))return}if(d.isConnected){d.textContent='Let’s play!';di([n("Let's play!")])}}
async function musico(s,b){const c=S.cs,i=s.indexOf(':'),k=i<0?s:s.slice(0,i),x=s.slice(i+1);
 if(k==='preg')di([doyou(x)]);
 else if(k==='mas'){if(votos(x)>=MAXV)return;c.v[x]=votos(x)+1;cambia(x);nota(420+votos(x)*16,0,.12);di([num(votos(x))])}
 else if(k==='menos'){if(!votos(x))return;c.v[x]--;cambia(x);nota(300,0,.1)}
 else if(k==='ejemplo'){FOOD.forEach(f=>{c.v[f]=4+azar(17);cambia(f)});bien()}
 else if(k==='amenu'){c.menu=[];c.l=0;c.jue=[];va('menu')}
 else if(k==='come'){if(TREAT.includes(x)&&c.menu.some(y=>TREAT.includes(y))){uy();di([n('One treat is enough! Choose a healthy food.')]);return}
  c.menu.push(x);bien();if(c.menu.length<4)va('menu',[pal(x)]);else{c.l=0;va('lista',[pal(x)])}}
 else if(k==='cuanto'){if(c.ocupa)return;const o=c.op[+x];if(!o.ok){b.classList.add('no');b.disabled=true;uy();di([...o.say,n('Try again!')]);return}
  c.ocupa=1;b.classList.add('si');bien();S.pts[turno()]++;await di([num(votos(c.menu[c.l])),...o.say]);c.ocupa=0;if(S.cs!==c||S.v!=='fie'||c.fase!=='lista')return;c.l++;if(c.l<4)va('lista');else va('juegos')}
 else if(k==='juego'){c.jue.push(x);bien();va(c.jue.length<nJue()?'juegos':'carta',[pal(x)])}
 else if(k==='oye')di([n('Come to our party!'),...c.menu.map(pal),...c.jue.map(pal)]);
 else if(k==='abre'){va('fiesta');brilla();aplauso()}
 else if(k==='reglas')reglas(x);
 // music for statues or musical chairs: nobody knows when it stops
 else if(k==='musica'){if(cinta)return;calla();const d=$('#dic');d.textContent='Dance!';b.disabled=true;$('#can').classList.add('ritmo');baila(()=>{if(!d.isConnected)return;$('#can').classList.remove('ritmo');b.disabled=false;d.textContent='Freeze!';di([n('Freeze!')])},16+azar(28))}
 else if(k==='fin'){c.fase='fin';if(!c.cobrado){c.cobrado=1;eqs().forEach((t,i)=>S.pts[i]+=3)}if(!S.hechas.includes('fie'))S.hechas.push('fie');pinta('fie');aplauso();brilla();di([n('Fantastic!'),n('Thank you, friends!')])}
 else if(k==='vuelve')va('fiesta');
 else if(k==='nueva'){nuevoCs();va('votos')}
 guarda()}
const reposo=()=>{if(S.cs)S.cs.ocupa=0};

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome!'),n("Let's have a party!"),n('Choose a place!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;reposo();pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'&&S.cs?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){if(!S.cs||S.cs.fase==='fin')nuevoCs();reposo();pinta('fie');di([n('Our class party!'),...pideC()])},
 musica(){const q=Q;if(q.visto||cinta)return;$('#bt').innerHTML='';calla();$('.baile').classList.add('ya');baila(async()=>{if(q!==Q)return;q.visto=1;q.txt='Freeze! '+T(q.luego);q.say=[q.luego];const d=$('#der');izq();d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`;await di([n('Freeze!'),q.luego])})},
 empieza(){empieza(S.est)},
 async pasa(){const q=Q,d=$('.pasa');if(cinta)return;$('#bt').innerHTML='';calla();d.classList.add('va');baila(async()=>{if(q!==Q)return;d.classList.remove('va');$('#bt').innerHTML='<button class="go ver" data-a="abre">Open the parcel!</button>';di([n('Stop the music!'),n('Open the parcel!')])},8+azar(10))},
 async abre(){const q=Q,x=q.L[q.c];q.txt=`Do you like ${x}?`;q.say=[doyou(x)];izq();bien();$('#der').innerHTML=`<div class="full">${foto(x)}<div class="btns" id="bt"><button class="go ver" data-a="yes">Yes, I do.</button><button class="go" data-a="nop">No, I don’t.</button></div></div>`;di(q.say)},
 yes(){contesta(1)},nop(){contesta(0)},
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
 else if(d.g)golpea(b);
 else if(d.s)musico(d.s,b);
 else if(d.di)di([d.di]);});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);reposo();if(S.v==='fie'&&!S.cs)S.v='map';pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length||s.cs)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
