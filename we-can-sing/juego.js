'use strict';
const KEY='we-can-sing-1',$=s=>document.querySelector(s),app=$('#app');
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
 ini(){app.innerHTML=`<main id="ini"><h1>We Can Sing!</h1><div class="desfile">${['sing','dance','ride a bike','juggler','draw','clap'].map(k=>dib(k)).join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a place!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie"><button class="go ${f?'':'late'}" data-a="fie">${svg(AR('mic'),'i')}<span>Our class song</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${e.tour.length>4?4:e.tour.length}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`,q=s=>s.replace("'",'’');
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Actions',ACT.map(w=>b(foto(w),w,pal(w))))}${z('The audience',AUD.map(w=>b(foto(w),w,pal(w))))}${z('I can… I can’t…',ACT.map((w,i)=>{const [f,v]=AMI[i%4],k=(i%3?can:no)(v,w);return b(puede(f,[[w,i%3?1:0]]),q(T(k)),k)}))}${z('We can…',PAR.slice(0,6).map((p,i)=>{const k=we(i%2?'m':'f',y2(p));return b(dos(...p),T(k),k)}))}${z('Let’s…',PAR.slice(4).map((p,i)=>{const k=lets(i%2?'m':'f',y2(p));return b(dos(...p),q(T(k)),k)}).concat(b(pic('idea'),'Great idea!','f|Great idea!')))}${z('The sound in “dance”',['dance',...SD].map(w=>b(dib(w),w,pal(w))))}${z('Help your friends!',[b(pic('help'),'Can I help?','f|Can I help?'),b(pic('up'),'Yes, please!','m|Yes, please!'),b(pic('share'),'Share.',n('Share.')),b(pic('care'),'Take care.',n('Take care.'))])}${z('Street artists in London',[b(londres(),'London',n('This is London.')),...LON.map(k=>b(calle(k),`They can ${k}!`,they(k)))])}${z('Our song',INS.map(k=>b(pic(k),k,pal(k))))}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). The scenes are our own drawings. Tune: London Bridge, traditional. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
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
const orden=()=>Q.tipo?Q:Q.steps[Q.k];
function izq(txt){const o=orden();$('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="oir" aria-label="Listen">${ico('oir','')}</button><button data-a="len" aria-label="Listen slowly">${ico('len','')}</button></div>${S.pal||txt?`<p>${txt||o.txt.replace(/'/g,'’')}</p>`:''}</div><div class="esc">${Q.side(Q.k)}</div>`;$('#sta').classList.toggle('gr',!!Q.grande)}
async function paso(antes=[]){const q=Q,o=orden();izq();q.libre=true;const d=$('#der');d.className='';
 const pre=[...antes,...(q.k||!q.intro?[]:q.intro)];
 if(q.mira&&!q.visto){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${pared(q.mira.muro)}<div class="btns"><button class="go" data-a="luces">Close your eyes!</button></div></div>`;di([...antes,...q.mira.say]);return}
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${svg(corchea(94,102,1.7,'#fff'),'pic')}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.musica&&!q.visto?`<div class="pared baile">${foto('dance')}${foto('dance')}</div><div class="btns" id="bt"><button class="go" data-a="musica">Music!</button></div>`:`${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div>`}</div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car${x.mar?' mar':''}" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';
  if(o.pond)d.className='pond';}
 const sale=[...pre,...o.say];if(o.voz||o.lee){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(q.mira&&!q.visto){di(q.mira.say,vel);return}if(await di(o.say,vel)&&(o.voz||o.lee)&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;if(o.pond&&S.son)tamtam();else bien();if(c.r)b.innerHTML=c.r;if(q.libre2){q.dicho=c;q.lema=c.t;q.fin=c.say}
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
 else{q.n++;await espera(500);if(q!==Q)return;[x,y].forEach(k=>{B(k).classList.add('tapa');B(k).innerHTML=`<span class="dor">${svg(corchea(94,102,1.7,'#fff'),'pic')}</span>`})}
 q.libre=true}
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
const tamtam=()=>{try{const g=abreAc(),t=ac.currentTime;brilla();[0,.16,.32].forEach(x=>{golpe(g,'bombo',t+x);golpe(g,'caja',t+x,.7)})}catch(e){}};
const CAJA={drum:'caja',guitar:'palma',trumpet:'caja',maracas:'maraca'};
// one verse or chorus of 32 beats; ti = when it starts, b = seconds in a beat
function parte(g,ins,ti,b){let q=0;MEL.forEach(([N,D])=>N.forEach((m,i)=>{toca1(g,ins,m+(ins==='guitar'?0:12),ti+q*b,D[i]*b*.92);q+=D[i]}));
 BAJO.forEach((m,i)=>{for(const k of [0,2])toca1(g,'bass',m-(k?5:0),ti+(i*4+k)*b,b*.9);for(let k=0;k<4;k++){golpe(g,k%2?CAJA[ins]:'bombo',ti+(i*4+k)*b,.8);golpe(g,'maraca',ti+(i*4+k+.5)*b,ins==='maracas'?1.6:.5)}})}
// a short dance tune that stops suddenly
function baila(alFin){para();const g=abreAc(),b=.42,t=ac.currentTime+.1,c=cinta={g,fin:false};[60,64,67,72,71,67,64,67,65,69,72,69,67,64,62,60].forEach((m,i)=>{toca1(g,'guitar',m+12,t+i*b,b*.8);golpe(g,i%2?'palma':'bombo',t+i*b,.8);golpe(g,'maraca',t+(i+.5)*b,.6);i%2||toca1(g,'bass',[48,48,48,48,53,53,43,48][i/2],t+i*b,b*1.6)});
 c.raf=setInterval(()=>{if(cinta===c&&ac.currentTime>t+16*b){clearInterval(c.raf);cinta=null;alFin()}},60)}

// ---------- our class song: every team writes a verse, and then everybody sings ----------
const versos=()=>S.eq===1?3:S.eq===2?4:S.eq;
const nuevoCs=()=>S.cs={v:[],a:null,fase:'act',cobrado:0},turno=()=>S.cs.v.length%S.eq;
const equipos=()=>{const N=eqs().map(t=>TEAM[t].n);return N.length<2?'Song by our class':'Song by the '+N.slice(0,-1).join(', ')+' and '+N[N.length-1]+' teams'};
function cancion(){const c=S.cs,ed=c.fase==='act'||c.fase==='inst';app.innerHTML=barra('Our class song',ed?turno():-1)+`<main id="can" class="k-${c.fase}"></main>`;const m=$('#can'),t=EQ[turno()],N=S.eq>1?TEAM[t].n+' team, c':'C';
 if(c.fase==='act'){const u=c.v.map(x=>x.a);m.innerHTML=`<div class="pide">${ficha(t,'')}<p>${N}hoose an action!</p><b>Verse ${c.v.length+1} of ${versos()}</b></div><div class="ops" style="--n:4">${ACT.map(a=>`<button class="car" data-s="a:${a}" ${u.includes(a)?'disabled':''}>${foto(a)}<span>I can ${a}!</span></button>`).join('')}</div>`}
 else if(c.fase==='inst')m.innerHTML=`<div class="pide">${foto(c.a)}<p>${N}hoose an instrument!</p><b>I can ${c.a}!</b></div><div class="ops" style="--n:4">${INS.map(a=>`<button class="car" data-s="i:${a}">${dib(a)}<span>${a}</span></button>`).join('')}</div>`;
 else if(c.fase==='letra')m.innerHTML=`<div class="hoja"><ol>${c.v.map((x,i)=>`<li data-l="${i}" style="--c:${TEAM[EQ[x.eq]].c}">${foto(x.a)}<span>${T(verso('f',x.a))}</span>${pic(x.i)}</li>`).join('')}<li class="coro" data-l="c">${foto('sing')}${foto('dance')}${foto('clap')}<span>We can sing, we can dance, we can clap together!</span></li></ol><p>${equipos()}</p></div><div class="btns"><button class="go otra" data-s="oye">Listen</button><button class="go" data-s="canta">Sing!</button><span class="seg"><button data-s="len:1" aria-pressed="${!!S.len}">Slow</button><button data-s="len:0" aria-pressed="${!S.len}">Fast</button></span></div>`;
 else if(c.fase==='canta')m.innerHTML=`<div id="kar"><div id="vis"></div><p id="lin"></p><p id="sig"></p></div><div id="banda">${eqs().map((x,i)=>`<i data-m="${i}">${ficha(x,'')}</i>`).join('')}</div><div class="btns"><button class="go otra" data-s="alto">Stop</button></div>`;
 else m.innerHTML=`<div class="full bien">${estr(3)}<div class="pared">${c.v.map(x=>foto(x.a)).join('')}${foto('clap')}</div><div class="lema">We can sing!</div><p class="firma">${equipos()}</p><div class="btns"><button class="go" data-s="canta">Sing again</button><button class="go ver" data-s="nueva">New song</button></div></div>`}
const pideC=()=>{const c=S.cs;return c.fase==='act'?[...(S.eq>1?[avisa(TEAM[EQ[turno()]].n)]:[]),n('Choose an action!')]:c.fase==='inst'?[can(turno()%2?'m':'f',c.a),n('Choose an instrument!')]:c.fase==='letra'?[n('Listen to our song!')]:[]};
async function leeLetra(){const c=S.cs,L=c.v.flatMap((x,i)=>[[i,verso(i%2?'m':'f',x.a)],...(i===c.v.length-1?[['c',coro('f')]]:[])]),q=k=>document.querySelectorAll('[data-l]').forEach(x=>x.classList.toggle('voz',x.dataset.l===String(k)));if(await di(L.map(x=>x[1]),1,i=>q(L[i][0])))q(null);else q(null)}
// karaoke: the words light up with the tune
function karaoke(){const c=S.cs,g=abreAc(),b=S.len?.72:.52,ti=ac.currentTime+.2+4*b,m=cinta={g,fin:false},P=c.v.flatMap(x=>[{eq:x.eq,i:x.i,L:ESTR(x.a),d:[x.a]},{eq:-1,i:x.i,L:CORO,d:['sing','dance','clap']}]);
 for(let k=0;k<4;k++)golpe(g,'palma',ti-(4-k)*b,.9);
 const ini=[],LB=[0,8,12,16,24];P.forEach((p,s)=>p.L.forEach((w,l)=>ini.push({s,l,t:(s*32+LB[l])*b})));let hecho=-1,ln=-9,sy=-1,bt=-1;
 const sil=(w,j)=>`<span data-y="${j}">${w.replace('·','').replace("'",'’')}</span>${w.endsWith('·')?'':' '}`,txt=L=>L.join(' ').replace(/· /g,'');
 const paso=()=>{if(m.fin)return;const now=ac.currentTime-ti;m.raf=requestAnimationFrame(paso);
  if(hecho<P.length-1&&now>(hecho+1)*32*b-.6){hecho++;parte(g,P[hecho].i,ti+hecho*32*b,b)}
  if(now>P.length*32*b+.4){para();finC();return}
  const be=Math.floor(now/b);if(be!==bt){bt=be;const eq=P[Math.max(0,Math.floor(be/32))]?.eq;document.querySelectorAll('#banda i').forEach((x,i)=>{x.classList.toggle('sube',(eq===-1||eq===i)&&be%2===0);x.classList.toggle('ya',eq===-1||eq===i)});if(be<0)$('#lin').innerHTML=`<span class="on">${be+5}</span>`}
  let k=-1;while(k+1<ini.length&&ini[k+1].t<=now)k++;
  if(k!==ln&&(k>=0||ln===-9)){ln=k;sy=-1;const a=ini[Math.max(0,k)],p=P[a.s],z=ini[Math.max(0,k)+1];if(k>=0)$('#lin').innerHTML=p.L[a.l].map(sil).join('');$('#sig').textContent=k<0?txt(p.L[0]).replace("'",'’'):z?txt(P[z.s].L[z.l]).replace("'",'’'):'';
   const vs=p.eq<0&&a.l===4?p.d:p.eq<0?(a.l===1||a.l===2?['clap']:['sing','dance']):a.l===4?['watch','listen']:p.d;const h=vs.map(foto).join('');if(m.h!==h){m.h=h;$('#vis').innerHTML=h}$('#kar').style.setProperty('--c',p.eq<0?'#ffd23f':TEAM[EQ[p.eq]].c)}
  if(k>=0){const a=ini[k],D=MEL[a.l][1];let q=(now-a.t)/b,j=0;while(j<D.length-1&&q>=D[j]){q-=D[j];j++}if(j!==sy){sy=j;document.querySelectorAll('#lin span').forEach((x,i)=>{x.classList.toggle('on',i===j);x.classList.toggle('ya',i<j)})}}};paso()}
async function empiezaC(){const c=S.cs;c.fase='canta';pinta('fie');const t=tk;await di([n('Welcome to our concert!'),n("Let's sing together!")]);if(S.v==='fie'&&S.cs===c&&c.fase==='canta'&&!cinta&&$('#lin'))karaoke()}
function finC(){const c=S.cs;c.fase='fin';if(!c.cobrado){c.cobrado=1;eqs().forEach((t,i)=>S.pts[i]+=3)}if(!S.hechas.includes('fie'))S.hechas.push('fie');pinta('fie');aplauso();brilla();di([n('Fantastic!'),n('We can sing!')])}
function musico(b){const c=S.cs,i=b.indexOf(':'),k=i<0?b:b.slice(0,i),x=b.slice(i+1);
 if(k==='a'){c.a=x;c.fase='inst';bien();pinta('fie');di(pideC())}
 else if(k==='i'){c.v.push({eq:turno(),a:c.a,i:x});c.a=null;c.fase=c.v.length>=versos()?'letra':'act';pinta('fie');const g=abreAc();[60,64,67,72].forEach((m,j)=>{toca1(g,x,m+(x==='guitar'?0:12),ac.currentTime+.05+j*.16,.2);golpe(g,CAJA[x],ac.currentTime+.05+j*.16)});setTimeout(()=>S.v==='fie'&&di([pal(x),...pideC()]),900)}
 else if(k==='oye')leeLetra();
 else if(k==='canta')empiezaC();
 else if(k==='len'){S.len=+x;document.querySelectorAll('[data-s^="len"]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.s===b));guarda()}
 else if(k==='alto'){c.fase='letra';pinta('fie')}
 else if(k==='nueva'){nuevoCs();pinta('fie');di(pideC())}}
// after a reload the concert waits on the song sheet
const reposo=()=>{if(S.cs&&S.cs.fase==='canta')S.cs.fase='letra'};

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome!'),n('We can sing!'),n('Choose a place!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;reposo();pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'&&S.cs?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){if(!S.cs||S.cs.fase==='fin')nuevoCs();reposo();pinta('fie');di([n('Our class song!'),...pideC()])},
 musica(){const q=Q;if(q.visto||cinta)return;$('#bt').innerHTML='';calla();$('.baile').classList.add('ya');baila(async()=>{if(q!==Q)return;q.visto=1;q.txt='Freeze! Act it out!';const d=$('#der');izq();d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`;await di([n('Freeze!'),n('Act it out!')])})},
 empieza(){empieza(S.est)},
 async luces(){const q=Q;if(q.visto)return;q.visto=true;calla();document.body.classList.add('apaga');nota(140,0,.3,.08,'sine');di([n('Close your eyes!')]);await espera(1700);if(q===Q)paso();document.body.classList.remove('apaga')},
 oir(){repite(1)},len(){repite(.7)},fin(){di(Q.fin)},finl(){di(Q.fin,.7)},next(){if(Q&&!Q.fin2)return;sigue()},
 pal(){S.pal=S.pal?0:1;$('[data-a=pal]').setAttribute('aria-pressed',!!S.pal);if(Q&&!Q.fin2&&orden())izq();guarda()},
 async check(){const q=Q;izq(q.lema);$('#bt').innerHTML='<button class="go ver" data-a="si">We said it!</button><button class="go otra" data-a="otra">One more time</button>';di(q.fin)},
 si(){const q=Q;if(q.fin2)return;bien();final(q,q.mal?2:3)},otra(){Q.mal++;di(Q.fin)}};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.a)A[d.a]();else if(d.set){const [k,v]=d.set.split(':');S[k]=+v;V.ini();$(`[data-set="${d.set}"]`).focus()}
 else if(d.est)entra(d.est);
 else if(d.t){b.classList.remove('osc');nota(520+40*d.t,0,.15);di([EST[S.est].tour[d.t].say]);if(!$('.osc'))$('[data-a=empieza]').classList.add('late')}
 else if(d.c)elige(b,+d.c);else if(d.f)abre2(b,+d.f);
 else if(d.s)musico(d.s);
 else if(d.di)di([d.di]);});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);reposo();if(S.v==='fie'&&!S.cs)S.v='map';pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length||s.cs)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
