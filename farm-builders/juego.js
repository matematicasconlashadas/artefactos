'use strict';
const KEY='farm-builders-1',$=s=>document.querySelector(s),app=$('#app');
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
const calla=()=>{tk++;au.pause();clip.fin&&clip.fin()};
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
 ini(){app.innerHTML=`<main id="ini"><h1>Farm Builders!</h1><div class="desfile">${['cow','chicken','sheep','farmer','horse','duck','goat'].map(k=>dib(k)).join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a place!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie"><button class="go ${f?'':'late'}" data-a="fie">${svg(granero('#cf2f45'),'i')}<span>Our model farm</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${e.tour.length===8?4:e.tour.length===4?2:3}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}<span>${t}</span></button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`,q=s=>s.replace(/'/g,'’'),w=L=>L.map(x=>b(foto(x),x,pal(x))),f=(p,k)=>b(p,q(T(k)),k);
  const g=(w,k)=>granja({a:[[w,k]],n:[]});
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Farm animals',w(VOC))}${z('Food, grass, shelter, water',w(NEED))}${z('There’s… There are…',AN.flatMap((x,i)=>[f(g(x,1),hay(x,1)),f(g(x,2+i%5),hay(x,2+i%5))]))}${z('Is there any…?',NEED.flatMap(x=>[f(foto(x),any(x))]).concat([f(granja({a:[['cow',2]],n:['water']}),'f|Yes, there is.'),f(granja({a:[['cow',2]],n:[]}),"f|No, there isn't.")]))}${z('We need… for…',NEED.flatMap(x=>con(x).map(y=>f(nece(x,y),para(x,y)))))}${z('The sound in “chicken”',w(CH))}${z('I help at home',HOME.map(x=>f(foto(x),'m|'+CASA[x])))}${z('Scotland and Extremadura',[...PAIS.map(x=>b(foto(x),x,pal(x))),...['highland','kilt','bagpipes','pig','acorn','stork'].map(x=>f(foto(x),pal(x)))])}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). We changed some of them: the donkey is grey, the Highland cow is the ARASAAC cow with an orange coat, long hair and long horns, and the kilt is a skirt with a tartan pattern. The barns, the farms and the scenes are our own drawings. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Visit a place first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}: ${x.split(':')[1].replace(/\.$/,'')}`:x))].join(' · ')}</p>`:''}${S.meta&&Object.keys(S.meta).length?`<h3>What we think</h3><div class="res">${META.map((m,i)=>S.meta[i]?`<div><span>${meta(m[2])}</span><span>${CARAS[S.meta[i]-1][1]}</span></div>`:'').join('')}</div>`:''}<p class="nota"><button data-a="cero">New game (delete stars and results)</button></p></main>`},
fie(){maqueta()}};
const tipoTop=x=>x.split(':')[2]||x.split(':')[0];
function pinta(v){if(v)S.v=v;if(S.cs)S.cs.oc=0;Q=null;calla();escena(S.v==='est'||S.v==='tour'?S.est:S.v==='fie'?'play':'home');V[S.v]();guarda()}

// ---------- rounds ----------
function empieza(k){S.est=k;S.i=0;const total=S.eq*S.tur,j=EST[k].j;let L=[];while(L.length<total)L=L.concat(L.length?mez(j):j);
 // short trip: keep the order but choose different rounds
 if(total<j.length){const s=new Set(mez(j).slice(0,total));L=j.filter(x=>s.has(x))}
 S.cola=L.slice(0,total);S.hung=[];pinta('est')}
function entra(k){S.est=k;pinta('tour');di([n(EST[k].n+'!'),n('Touch the pictures!')])}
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
 if(q.tipo==='pon'){q.c=0;mesa();di([...antes,...q.say]);return}
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${flor2()}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car${x.mar?' mar':''}" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';
  }
 const sale=[...pre,...o.say];if(o.voz||o.lee){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(q.mira&&!q.visto){di(q.mira.say,vel);return}if(q.tipo==='clasi'){di([...q.say,pal(q.L[q.c][0])],vel);return}if(await di(o.say,vel)&&(o.voz||o.lee)&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(o.orden){const hay=document.querySelectorAll('#der .si').length;if(c.n!==hay){q.mal++;uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>x.classList.toggle('pista',o.cards[j].n===hay));di([n('Try again!'),o.say[hay+1]]);return}b.insertAdjacentHTML('beforeend',`<em>${hay+1}</em>`)}
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;bien();if(c.r)b.innerHTML=c.r;if(q.libre2){q.dicho=c;q.lema=c.t;q.fin=c.say}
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
// two boxes: every picture goes to its place
function cinta2(){const q=Q,d=$('#der'),x=q.L[q.c];d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full clasi"><div class="pared va2"><button class="car" data-a="cual" aria-label="Listen to the word">${foto(x[0])}</button></div><div class="cajas">${q.bins.map((b,i)=>`<button class="car caja" data-b="${i}"><span class="cab">${b.p}<b>${b.t}</b></span><span class="den">${q.sale.filter(y=>y[1]===i).map(y=>foto(y[0])).join('')}</span></button>`).join('')}</div></div>`}
async function guarda2(b,i){const q=Q;if(q.oc||q.fin2)return;const x=q.L[q.c];if(x[1]!==i){q.mal++;uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);if(q.mal>1)document.querySelector(`[data-b="${x[1]}"]`).classList.add('pista');di([n('Try again!'),pal(x[0])]);return}
 q.oc=1;bien();q.sale.push(x);if(++q.c<q.L.length){cinta2();q.oc=0;di([pal(q.L[q.c][0])]);return}q.c--;cinta2();$('.va2').style.visibility='hidden';await espera(500);if(q===Q)final(q)}
// put as many animals as the sentence says
function mesa(){const q=Q,d=$('#der');d.style.setProperty('--n',1);d.innerHTML=`<div class="full vel"><button class="car pon" data-a="mas" aria-label="One more animal">${q.dib(q.c)}</button><div class="btns"><button class="go otra" data-a="menos" aria-label="One animal less" ${q.c?'':'disabled'}>−</button><strong>${q.c}</strong><button class="go otra" data-a="mas" aria-label="One more animal">+</button><button class="go ver" data-a="listo" ${q.c?'':'disabled'}>Ready!</button></div></div>`}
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

// ---------- our model farm: every team builds a farm, then the farm fair (explain, ask, answer), then what the class thinks about its work ----------
const PASOS=['monta','feria','caras'],PN=['Build your farm','Farm fair','How did we do?'],CARAS=[['smile','Yes!'],['calm','A little'],['sad','Not yet']],MAXA=10,MINA=4;
const nuevoCs=()=>S.cs={fase:'monta',t:0,sub:0,gr:eqs().map(()=>({a:[],n:[]}))};
const mia=()=>S.cs.gr[S.cs.t],cuantos=g=>g.a.reduce((s,x)=>s+x[1],0),lista=g=>cuantos(g)>=MINA&&g.n.length===NEED.length;
const equipo=()=>EQ[S.cs.t],q2=s=>s.replace(/'/g,'’');
// what the team says about its farm: the biggest groups first, then what the animals need
const cuento=g=>{const A=[...g.a].sort((x,y)=>y[1]-x[1]),q=una(NEED.filter(q=>A.some(([w])=>vale(q,w)))),w=A.find(([w])=>vale(q,w))[0],o=una(NEED.filter(x=>x!==q));return [...A.slice(0,3).map(x=>hay(...x)),para(q,w),n(`There's ${o} for the animals.`)]};
// what the visitors ask: one thing that is on the farm and one that is not
const visita=()=>mez([[una(NEED),1],[una(['cheese','chocolate']),0]]);
const oirB=(k,l)=>`<div class="oir"><button data-s="${k}" aria-label="Listen">${ico('oir','')}</button><button data-s="${l}" aria-label="Listen slowly">${ico('len','')}</button></div>`;
const confeti=()=>`<div class="conf">${Array.from({length:30},(_,i)=>`<i style="left:${(i*37)%100}%;--c:${['#ffd34d','#8ecb5f','#e8604a','#4aa8ff','#fff3d0'][i%5]};animation-delay:${-(i*.73%7).toFixed(1)}s"></i>`).join('')}</div>`;
function maqueta(){const c=S.cs,f=c.fase,pn=PASOS.indexOf(f),g=mia();
 app.innerHTML=barra(f==='monta'?'Build your farm!':f==='feria'?'The farm fair':f==='caras'?'How did we do?':'Our model farms',f==='monta'||f==='feria'?c.t:-1)+`<main id="can" class="k-${f}">${pn>=0?`<ol class="pasos">${PN.map((x,i)=>`<li class="${i<pn?'ok':i===pn?'ya':''}">${x}</li>`).join('')}</ol>`:''}</main>`;
 const m=$('#can'),pon=h=>m.insertAdjacentHTML('beforeend',h);
 if(f==='monta'){const k=cuantos(g);
  pon(`<div class="obra"><div class="suelo" style="--c:${TEAM[equipo()].c}">${granja(g,1)}</div><div class="caja2"><div class="pide">${ficha(equipo(),'')}<div class="falta2"><span class="${k>=MINA?'ok':''}">Animals: ${k}${k>=MINA?' ✓':' of '+MINA}</span>${NEED.map(q=>`<span class="${g.n.includes(q)?'ok':''}">${q}${g.n.includes(q)?' ✓':''}</span>`).join('')}</div></div>
   <div class="pal an">${TODOS.map(w=>`<button class="car" data-s="a:${w}" aria-label="${w}">${foto(w)}</button>`).join('')}</div><div class="pal ne">${NEED.map(q=>`<button class="car${g.n.includes(q)?' si':''}" data-s="n:${q}" aria-label="${q}">${foto(q)}</button>`).join('')}</div></div></div>
   <div class="btns"><p id="dic">${c.dice?q2(T(c.dice)):'Touch the pictures to build. Touch the farm to take something out.'}</p><button class="go ver" data-s="lista" ${lista(g)?'':'disabled'}>Ready!</button></div>`)}
 else if(f==='feria'){c.txt=c.txt||cuento(g);c.pre=c.pre||visita();
  const L=c.sub===0?`<div class="tiras">${c.txt.map((t,i)=>`<button class="car" data-s="di:${i}">${ico('oir')}<span>${q2(T(t))}</span></button>`).join('')}</div>`:c.sub<3?(q=>`<div class="tiras pre"><p class="lema">${T(any(q))}</p>${oirB('oye','lento')}<div class="dosb">${[1,0].map(x=>`<button class="car" data-s="r:${x}"><span>${q2(dicho(x))}</span></button>`).join('')}</div></div>`)(c.pre[c.sub-1][0]):`<div class="tiras fel">${[['up','Thumbs up!'],['clap','Clap!'],['smile','Smile!']].map(([p,t])=>`<button class="car" data-s="ole:${t}">${pic(p)}<span>${t}</span></button>`).join('')}</div>`;
  pon(`<div class="pide">${ficha(equipo(),'')}<p>${['Tell us about your farm!','Visitors, ask! Farmers, answer!','Visitors, ask! Farmers, answer!',`Well done, ${TEAM[equipo()].n} team!`][c.sub]}</p></div><div class="obra fer"><div class="suelo" style="--c:${TEAM[equipo()].c}">${granja(g)}</div>${L}</div><div class="btns">${c.sub===0?'<button class="go" data-s="todo">Listen to everything</button><button class="go ver" data-s="pregunta">Questions!</button>':c.sub===3?`<button class="go ver" data-s="otra">${c.t+1<S.eq?'Next farm':'Next'}</button>`:''}</div>`)}
 else if(f==='caras')pon(`<div class="meta">${META.map(([,p,t],i)=>`<div class="fila2"><button class="fr" data-di="${n(t)}">${foto(p)}<span>${meta(t)}</span></button>${CARAS.map(([k,x],j)=>`<button class="cara c${j}" data-s="cara:${i}.${j+1}" aria-pressed="${S.meta[i]===j+1}">${pic(k)}<span>${x}</span></button>`).join('')}</div>`).join('')}</div><div class="btns"><button class="go ver" data-s="fin">Goodbye!</button></div>`);
 else pon(`${confeti()}<div class="todas" style="--n:${S.eq>1?2:1}">${c.gr.map((x,i)=>`<figure style="--c:${TEAM[EQ[i]].c}">${granja(x)}<figcaption>${ficha(EQ[i],'i')}${S.eq>1?TEAM[EQ[i]].n:'Our farm'}</figcaption></figure>`).join('')}</div><div class="lema">Farms are important. Thank you, farmers!</div><div class="btns"><button class="go" data-s="vuelve">See the fair again</button><button class="go ver" data-s="nueva">Build new farms</button></div>`)}
const meta=t=>({"I can say there's and there are.":'I can say There’s… There are…','I can say we need.':'I can say We need…'}[t]||t);
const pideC=()=>{const c=S.cs,v=S.eq>1?[avisa(TEAM[equipo()].n)]:[];return {monta:[...v,n('Build your farm!'),...(c.t?[]:[n('Your farm needs four animals, and food, grass, shelter and water.')])],feria:c.sub===0?[...v,n('Tell us about your farm!')]:c.sub<3?[any(c.pre[c.sub-1][0])]:[n('Well done!')],caras:[n('How did we do? Choose a face!')]}[c.fase]||[]};
const va=(f,antes=[])=>{S.cs.fase=f;pinta('fie');di([...antes,...pideC()])};
// take a piece out of the farm
function quita(d){const c=S.cs;if(S.v!=='fie'||c.fase!=='monta')return;const [k,x]=d.split(':'),g=mia();if(k==='n')g.n=g.n.filter(y=>y!==x);else{const e=g.a.find(y=>y[0]===x);if(!--e[1])g.a=g.a.filter(y=>y!==e);c.dice=e[1]?hay(...e):null}if(k==='n')c.dice=null;nota(300,0,.1);maqueta();guarda();if(c.dice)di([c.dice]);else calla()}
async function obra(s,b){const c=S.cs,i=s.indexOf(':'),k=i<0?s:s.slice(0,i),x=s.slice(i+1),g=mia();
 if(k==='a'){const e=g.a.find(y=>y[0]===x);if(cuantos(g)>=MAXA||e&&e[1]>5){uy();return}if(e)e[1]++;else g.a.push([x,1]);c.dice=hay(...(e||[x,1]));nota(520,0,.12);maqueta();di([c.dice])}
 else if(k==='n'){if(!g.n.includes(x)){g.n.push(x);nota(620,0,.12)}c.dice=hayN(x);maqueta();di([c.dice])}
 else if(k==='lista'){if(!lista(g))return;bien();c.dice=null;const v=[n('Your farm is ready!')];if(c.t+1<S.eq){c.t++;va('monta',v)}else{c.t=0;c.sub=0;c.txt=c.pre=null;va('feria',[...v,n('Welcome to the farm fair!')])}}
 else if(k==='di')di([c.txt[+x]]);
 else if(k==='todo')di(c.txt,1,i=>document.querySelectorAll('.tiras .car').forEach((z,j)=>z.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.tiras .voz').forEach(z=>z.classList.remove('voz')));
 else if(k==='pregunta'){c.sub=1;va('feria',[n('Ask a question!')])}
 else if(k==='oye'||k==='lento')di([any(c.pre[c.sub-1][0])],k==='oye'?1:.7);
 else if(k==='r'){if(c.oc||b.disabled)return;const [q,ok]=c.pre[c.sub-1],sub=c.sub,a=S.st.any=S.st.any||[0,0];
  if(+x!==ok){b.disabled=true;b.classList.add('no');uy();c.mal=1;di([n('Try again!'),any(q)]);return}
  c.oc=1;a[1]++;if(!c.mal)a[0]++;S.pts[c.t]+=c.mal?1:2;c.mal=0;bien();b.classList.add('si');$('.cont').outerHTML=marca(c.t);await di(['f|'+dicho(ok)]);await espera(500);c.oc=0;if(S.cs!==c||S.v!=='fie'||c.fase!=='feria'||c.sub!==sub)return;c.sub++;va('feria');if(c.sub===3){aplauso();brilla()}}
 else if(k==='ole'){b.classList.add('si');aplauso();di([n(x),n(una(['Good job!','Well done!']))])}
 else if(k==='otra'){c.sub=0;c.txt=c.pre=null;if(++c.t<S.eq)va('feria');else{c.t=0;va('caras')}}
 else if(k==='cara'){const [q,j]=x.split('.').map(Number);S.meta[q]=j;nota(380+(4-j)*90,0,.15);b.parentNode.querySelectorAll('.cara').forEach(z=>z.setAttribute('aria-pressed',z===b));di([n(META[q][2])])}
 else if(k==='fin'){c.fase='fin';if(!S.hechas.includes('fie'))S.hechas.push('fie');pinta('fie');aplauso();brilla();di([n('Farms are important. Thank you, farmers!'),n('Goodbye, farmers!')])}
 else if(k==='vuelve'){c.t=0;c.sub=0;c.txt=c.pre=null;va('feria')}
 else if(k==='nueva'){nuevoCs();va('monta')}
 guarda()}

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n("Welcome to our model farm!"),n('Choose a place!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'&&S.cs?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){if(!S.cs||S.cs.fase==='fin')nuevoCs();pinta('fie');di([n('Our model farm!'),...pideC()])},
 empieza(){empieza(S.est)},
 cual(){di([pal(Q.L[Q.c][0])])},
 mas(){const q=Q;if(!q||q.fin2||q.tipo!=='pon'||q.c>=q.max)return;q.c++;nota(420+q.c*30,0,.12);mesa();di([num(q.c)])},
 menos(){const q=Q;if(!q.c||q.fin2)return;q.c--;nota(300,0,.1);mesa()},
 async listo(){const q=Q;if(q.fin2||!q.c)return;if(q.c===q.meta){bien();final(q);return}q.mal++;uy();if(q.mal>1)izq(q.lema);di([num(q.c),n('Try again!'),...q.eco])},
 async luces(){const q=Q;if(q.visto)return;q.visto=true;calla();document.body.classList.add('apaga');nota(140,0,.3,.08,'sine');di([n('Close your eyes!')]);await espera(1700);if(q===Q)paso();document.body.classList.remove('apaga')},
 oir(){repite(1)},len(){repite(.7)},fin(){di(Q.fin)},finl(){di(Q.fin,.7)},next(){if(Q&&!Q.fin2)return;sigue()},
 pal(){S.pal=S.pal?0:1;$('[data-a=pal]').setAttribute('aria-pressed',!!S.pal);if(Q&&!Q.fin2&&orden())izq();guarda()},
 async check(){const q=Q;izq(q.lema);$('#bt').innerHTML='<button class="go ver" data-a="si">We said it!</button><button class="go otra" data-a="otra">One more time</button>';di(q.fin)},
 si(){const q=Q;if(q.fin2)return;bien();final(q,q.mal?2:3)},otra(){Q.mal++;di(Q.fin)}};
app.addEventListener('click',e=>{const z=e.target.closest('.pieza');if(z)return quita(z.dataset.q);const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.a)A[d.a]();else if(d.set){const [k,v]=d.set.split(':');S[k]=+v;V.ini();$(`[data-set="${d.set}"]`).focus()}
 else if(d.est)entra(d.est);
 else if(d.t){b.classList.remove('osc');nota(520+40*d.t,0,.15);di([EST[S.est].tour[d.t].say].flat());if(!$('.osc'))$('[data-a=empieza]').classList.add('late')}
 else if(d.c)elige(b,+d.c);else if(d.f)abre2(b,+d.f);
 else if(d.b)guarda2(b,+d.b);
 else if(d.s)obra(d.s,b);
 else if(d.di)di([d.di]);});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);if(S.v==='fie'&&!S.cs)S.v='map';pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length||s.cs)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
