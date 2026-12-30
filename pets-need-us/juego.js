'use strict';
const KEY='pets-need-us-1',$=s=>document.querySelector(s),app=$('#app');
const nuevo=()=>({v:'ini',eq:2,tur:3,pal:0,son:1,est:null,i:0,cola:[],pts:[0,0,0,0],hechas:[],st:{},dif:[],uso:{},ult:{},hung:[],jb:null});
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
const calla=()=>{tk++;au.pause();clip.fin&&clip.fin()};
let ac;const nota=(f,t=0,d=.18,v=.07,w='triangle')=>{if(!S.son)return;try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d)}catch(e){}};
const bien=()=>(brilla(),[523,659,784].forEach((f,i)=>nota(f,i*.09))),uy=()=>nota(196,0,.25,.05,'sine');
// a small tune for the opening, and the visitors clapping
const fanfarria=()=>[[392,0],[523,.16],[659,.32],[784,.48],[659,.72],[784,.88]].forEach(([f,t],i)=>nota(f,t,i>4?.7:.2,.08));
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
 ini(){app.innerHTML=`<main id="ini"><h1>Pets Need Us!</h1><div class="desfile">${['bird','cat','dog','rabbit','hamster','lizard','guinea pig','fish'].map(pet).join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a place!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie"><button class="go ${f?'':'late'}" data-a="fie">${svg(AR('dice'),'i')}<span>Our pet care game</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${e.tour.length>4?4:e.tour.length}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`;
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Pets',PETS.map(w=>b(foto(w),w,n(ese(w)))))}${z('I’ve got a… I haven’t got a…',PETS.map((w,i)=>{const [f,v]=AMI[i%4],k=(i%3?got:no)(v,w);return b(tiene(f,[[w,i%3?1:0]]),T(k).replace("'",'’'),k)}))}${z('Feed, wash, hug, play with',ACT.map(w=>b(pic(im(w)),w,n(cap(w)+'.'))))}${z('I look after my pet',PETS.flatMap((p,i)=>BIEN[p].map(a=>b(cuida(p,a),`I ${a} my ${p}.`,yo(i%2?'m':'f',a,p)))))}${z('The sound in “fish”',['fish',...IH].map(w=>b(dib(w),w,n(cap(w)+'.'))))}${z('Can I help?',[b(pic('help'),'Can I help?','f|Can I help?'),b(pic('up'),'Yes, please!','m|Yes, please!'),b(pic('kind'),'Be kind to animals!',n('Be kind to animals!'))])}${z('Pets in Peru',EST.peru.tour.map(x=>b(x.p,x.t,x.say)))}${z('Our game',[b(pic('roll'),'Roll the dice!',n('Roll the dice!')),b(pic('move'),'Move!',n('Move!')),b(pic('wait'),'Miss a turn!',n('Miss a turn!'))])}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). ARASAAC has one picture for hamster and guinea pig: here the hamster is smaller, golden and has a wheel. The dog from Peru is a dog with new colours. The scenes and the board are our own drawings. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Play in a place first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}: ${x.split(':')[1].replace(/\.$/,'')}`:x))].join(' · ')}</p>`:''}<p class="nota"><button data-a="cero">New game (delete stars and results)</button></p></main>`},
fie(){tablero()}};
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
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${svg(huella(100,104,1.6,'#fff'),'pic')}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car${x.mar?' mar':''}" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';
  if(o.pond)d.className='pond';}
 const sale=[...pre,...o.say];if(o.voz||o.lee){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(q.mira&&!q.visto){di(q.mira.say,vel);return}if(await di(o.say,vel)&&(o.voz||o.lee)&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;bien();if(c.r)b.innerHTML=c.r;if(q.libre2){q.dicho=c;q.lema=c.t;q.fin=c.say}
  if(o.todas&&o.cards.some((x,j)=>x.ok&&!document.querySelector(`[data-c="${j}"]`).disabled)){di(c.say);return}
  q.libre=false;document.querySelectorAll('.car').forEach(x=>{x.disabled=true;if(!x.classList.contains('si'))x.classList.add('no')});
  if(++q.k<q.steps.length){$('#izq .esc').innerHTML=q.side(q.k);await di([una([n('Great!'),n('Good job!')])]);await espera(300);if(q===Q){q.errT+=q.mal;q.mal=0;paso()}return}
  q.k--;$('#izq .esc').innerHTML=q.side(q.k+1);await espera(500);if(q!==Q)return;q.k++;final(q)}
 else{b.classList.add('no');b.disabled=true;q.mal++;uy();if(c.r)b.innerHTML=c.r;if(q.grande)$('#izq .esc').innerHTML=q.side(q.k);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>o.cards[j].ok&&!x.disabled&&x.classList.add('pista'));
  await di([...c.say,n('Try again!'),...o.say])}}
// pairs: two cards at a time; the name is heard every time a card opens
async function abre2(b,i){const q=Q;if(!q.libre||q.ab.includes(i)||q.ok.includes(i))return;q.ab.push(i);b.classList.remove('tapa');b.innerHTML=foto(q.L[i]);nota(520,0,.12);
 if(q.ab.length<2){di([n(ese(q.L[i]))]);return}
 q.libre=false;const [x,y]=q.ab,igual=q.L[x]===q.L[y],B=k=>document.querySelector(`[data-f="${k}"]`);await di([n(ese(q.L[i]))]);if(q!==Q)return;q.ab=[];
 if(igual){q.ok.push(x,y);[x,y].forEach(k=>{B(k).classList.add('si');B(k).disabled=true});bien();await di([n("It's a pair!")]);if(q!==Q)return;if(q.ok.length===6){q.mal=q.n>6?2:q.n>3?1:0;await espera(300);if(q===Q&&!q.fin2)final(q);return}}
 else{q.n++;await espera(500);if(q!==Q)return;[x,y].forEach(k=>{B(k).classList.add('tapa');B(k).innerHTML=`<span class="dor">${svg(huella(100,104,1.6,'#fff'),'pic')}</span>`})}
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

// ---------- the board game: all the teams look after the eight pets ----------
const nuevoJb=()=>S.jb={pos:[0,0,0,0],amor:{},t:0,fase:'tira',num:0,p:null,a:null},faltan=()=>PETS.filter(p=>!S.jb.amor[p]);
// square i of the ring in a board of W x H
const xy=(i,W,H)=>i<W?[i,0]:i<W+H-1?[W-1,i-W+1]:i<2*W+H-2?[2*W+H-3-i,H-1]:[0,2*W+2*H-4-i];
const lug=i=>{const [a,b]=xy(i,7,5),[c,d]=xy(i,5,7);return `--c:${a+1};--r:${b+1};--pc:${c+1};--pr:${d+1}`};
const ESPE={start:['Start','roll'],help:['Can I help?','help'],again:['Roll again!','dice'],miss:['Miss a turn!','wait']};
const casilla=(k,i)=>{const e=ESPE[k],m=PETS.includes(k),h=m&&S.jb.amor[k];return `<div class="cas ${e?'esp '+k:m?'mas':'acc'} ${h?'feliz':''}" data-k="${i}" style="${lug(i)}">${e?pic(e[1]):m?justo(k):pic(im(k))}<b>${e?e[0]:k}</b>${h?svg(cor(100,60,2.6),'cora'):''}</div>`};
function tablero(){const j=S.jb;app.innerHTML=barra('Our pet care game',j.fase==='fin'?-1:j.t)+`<main id="tab">${TAB.map(casilla).join('')}${eqs().map((t,i)=>`<div class="peon p${i} ${i===j.t?'ya':''}" style="${lug(j.pos[i])}">${ficha(t,'')}</div>`).join('')}<section id="cen"></section></main>`;centro()}
const corazones=()=>`<div class="cors" aria-label="${8-faltan().length} of 8 pets are happy">${PETS.map((p,i)=>svg(cor(100,56,2.7,i<8-faltan().length?'#e8354f':'#ffffff66'),'')).join('')}</div>`;
function centro(){const j=S.jb,c=$('#cen'),eq=TEAM[EQ[j.t]].n,q=j.fase,L=t=>`<div class="lema">${t}</div>`;c.className='f-'+q;
 if(q==='tira')c.innerHTML=`${corazones()}<button class="tira" data-b="tira" aria-label="Roll the dice!">${dado(j.num||5)}</button><button class="go" data-b="tira">${j.otra?'Roll again!':S.eq>1?eq+' team, roll the dice!':'Roll the dice!'}</button>`;
 else if(q==='mueve')c.innerHTML=`${corazones()}<div class="tira gira">${dado(j.num)}</div>${L('Move!')}`;
 else if(q==='pet'){const F=faltan(),o=j.a?con(j.a):PETS,f=F.filter(p=>o.includes(p)),z=f.length?f:o;c.style.setProperty('--n',z.length>4?4:z.length);c.innerHTML=`<p>${j.ayuda?'Can I help? ':''}${j.a?cap(j.a)+'… Choose a pet!':'Choose a pet!'}</p><div class="ops">${z.map(p=>`<button class="car" data-b="p:${p}">${foto(p)}<span>${p}</span></button>`).join('')}</div>`}
 else if(q==='act'){const o=BIEN[j.p];c.style.setProperty('--n',o.length);c.innerHTML=`<p>It’s a ${j.p}. Choose an action!</p><div class="ops">${o.map(a=>`<button class="car" data-b="a:${a}">${pic(im(a))}<span>${a}</span></button>`).join('')}</div>`}
 else if(q==='di')c.innerHTML=`${cuida(j.p,j.a)}<div class="lado">${S.pal?L(`I ${j.a} my ${j.p}.`):''}<div class="btns"><button class="go" data-b="oye">Say it! Then listen</button></div></div>`;
 else if(q==='dicho')c.innerHTML=`${cuida(j.p,j.a)}<div class="lado">${L(`I ${j.a} my ${j.p}.`)}<div class="btns"><button class="go ver" data-b="si">We said it!</button><button class="go otra" data-b="otra">One more time</button></div></div>`;
 else if(q==='miss')c.innerHTML=`${pic('wait')}${L('Miss a turn!')}<button class="go ver" data-b="pasa">Next</button>`;
 else if(q==='fin')c.innerHTML=`<div class="fila8">${PETS.map(p=>`<div>${feliz(p)}</div>`).join('')}</div>${L('All the pets are happy!')}<div class="btns"><button class="go" data-a="otrojb">Play again</button></div>`}
const pide=()=>{const j=S.jb;return j.fase==='tira'?[...(S.eq>1&&!j.otra?[avisa(TEAM[EQ[j.t]].n)]:[]),n(j.otra?'Roll again!':'Roll the dice!')]:j.fase==='pet'?[...(j.ayuda?['f|Can I help?']:[]),...(j.a?[n(cap(j.a)+'.')]:[]),n('Choose a pet!')]:j.fase==='act'?[n(ese(j.p)),n('Choose an action!')]:j.fase==='di'?[n('Say it!')]:j.fase==='miss'?[n('Miss a turn!')]:[]};
const NUM=['','One!','Two!','Three!','Four!','Five!','Six!'];
// the end of the move is saved first, so that a reload in the middle of the way loses nothing
function llega(){const j=S.jb,k=TAB[j.pos[j.t]];j.p=j.a=null;j.ayuda=0;j.otra=0;if(PETS.includes(k)){j.p=k;j.fase='act'}else if(ACT.includes(k)){j.a=k;j.fase='pet'}else if(k==='help'||k==='start'){j.ayuda=k==='help'?1:0;j.fase='pet'}else if(k==='again'){j.otra=1;j.fase='tira'}else j.fase='miss'}
async function tirar(){const j=S.jb;if(j.fase!=='tira')return;const de=j.pos[j.t],m=1+azar(6),t=j.t;j.pos[t]=(de+m)%20;j.num=m;llega();guarda();const fase=j.fase;j.fase='mueve';centro();
 const vivo=()=>S.jb===j&&S.v==='fie'&&$('#tab');for(let i=0;i<8;i++){nota(240+azar(200),0,.05,.05);const d=$('.gira');if(d)d.innerHTML=dado(i<7?1+azar(6):m);await espera(90)}
 if(vivo()){await di([n(NUM[m]),n('Move!')])}
 for(let i=1;i<=m&&vivo();i++){const p=$('.p'+t);p.style.cssText=lug((de+i)%20);p.classList.remove('salta');void p.offsetWidth;p.classList.add('salta');nota(392+i*40,0,.14);await espera(380)}
 if(j.fase!=='mueve')return;j.fase=fase;if(!vivo())return;brillaCas();centro();guarda();di(pide())}
const brillaCas=()=>{document.querySelectorAll('.cas.aqui').forEach(x=>x.classList.remove('aqui'));$(`[data-k="${S.jb.pos[S.jb.t]}"]`)?.classList.add('aqui')};
const sigueT=()=>{const j=S.jb;j.t=(j.t+1)%S.eq;j.fase='tira';j.p=j.a=null;j.ayuda=j.otra=0;pinta('fie');di(pide())};
async function juega(b){const j=S.jb,[k,x]=b.split(':');if(k==='tira')return tirar();
 if(k==='p'||k==='a'){j[k]=x;if(!j.a){j.fase='act';centro();guarda();di(pide());return}j.fase='di';centro();guarda();di(pide());return}
 if(k==='oye'){j.fase='dicho';j.v=vz();centro();guarda();di([yo(j.v,j.a,j.p)]);return}
 if(k==='otra'){di([yo(j.v||'f',j.a,j.p)]);return}
 if(k==='pasa')return sigueT();
 if(k==='si'&&j.fase==='dicho'){j.amor[j.p]=(j.amor[j.p]||0)+1;S.pts[j.t]++;bien();aplauso();
  if(!faltan().length){j.fase='fin';if(!S.hechas.includes('fie'))S.hechas.push('fie');pinta('fie');fanfarria();di([n('Well done!'),n('All the pets are happy!'),n('Pets are special everywhere!')]);return}sigueT()}}

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome!'),n('Pets need us!'),n('Choose a place!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;if(S.jb&&S.jb.fase==='mueve')llega();pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){if(!S.jb||S.jb.fase==='fin')nuevoJb();if(S.jb.fase==='mueve')llega();pinta('fie');di([n('Our pet care game!'),n('Look after the pets together!'),...pide()])},
 otrojb(){nuevoJb();pinta('fie');di(pide())},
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
 else if(d.b)juega(d.b);
 else if(d.di)di([d.di]);});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);if(S.jb&&S.jb.fase==='mueve')llega();if(S.v==='fie'&&!S.jb)S.v='map';pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length||s.jb)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
