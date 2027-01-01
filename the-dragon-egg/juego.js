'use strict';
const KEY='dragon-egg-1',$=s=>document.querySelector(s),app=$('#app');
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
// the rail: one place for each turn. On the flight it is a path in the sky: the dragon of the team goes forward with every round, and the egg is at the end
const riel=()=>S.est==='sea'?ruta():S.cola.map((_,i)=>{const h=S.hung[i];return h?`<i class="${i===S.hung.length-1?'nuevo':''}" style="--c:${TEAM[EQ[h.eq]].c}">${dib(h.k)}</i>`:i===S.hung.length&&Q&&!Q.fin2?`<i class="ya" style="--c:${TEAM[EQ[i%S.eq]].c}">${ficha(EQ[i%S.eq],'pic')}</i>`:'<i></i>'}).join('');
const ruta=()=>{const N=S.cola.length,k=S.hung.length,x=i=>4+i/N*86;return `<div class="ruta"><u></u><u class="he" style="width:${x(k)-4}%"></u>${S.cola.map((_,i)=>i&&i!==k?`<s style="left:${x(i)}%;--c:${i<k?TEAM[EQ[S.hung[i-1].eq]].c:'#ffffff66'}"></s>`:'').join('')}<b style="left:${x(k)}%">${ficha(EQ[Math.min(Q?Q.eq:0,S.eq-1)],'')}</b><em>${huevo([])}</em></div>`};
const marca=ya=>`<div class="cont">${eqs().map((t,i)=>`<span class="${i===ya?'ya':''}" style="--c:${TEAM[t].c};--f:${t==='yellow'?INK:'#fff'}">${t==='yellow'?est4:est3}${S.pts[i]}</span>`).join('')}</div>`;
const barra=(t,ya=-1,mas='')=>`<header id="bar"><h2>${t}</h2>${marca(ya)}${mas}<button data-a="map">${ico('mapa')}<span>Lands</span></button></header>`;
const estr=k=>`<div class="stars">${star3(k)}</div>`,star3=k=>[1,2,3].map(i=>svg(star(100,106,88,i<=k?'#ffd02e':'#ffffff55'))).join('');

// ---------- screens ----------
const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const V={
 ini(){app.innerHTML=`<main id="ini"><h1>The Dragon Egg!</h1><div class="desfile">${[foto('school'),foto('computer'),careta(3,'purple','yellow','green'),huevo(['school','carn','farm','world'].slice(0,2)),foto('cow'),foto('feathers'),foto('sheep')].join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[1,'1'],[2,'2'],[3,'3']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const I=SITIOS,f=I.find(k=>!S.hechas.includes(k)),t=S.hechas.includes('sea');app.innerHTML=`<header id="bar"><h2>Choose a land!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${I.map(k=>{const e=EST[k];return `<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?`<span class="ok">${cristal(k)}</span>`:''}</button>`}).join('')}<div class="pie"><button class="go ${!f&&!t?'late':''}" data-a="viaje">${ficha('green','i')}<span>The dragon flight</span></button><button class="go cof ${t?'late':''}" data-a="fie">${huevo([]).replace('pic arca','i')}<span>The dragon egg</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${e.tour.length===6?3:4}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t.replace("'",'’')}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const q=s=>s.replace(/'/g,'’'),b=(p,t,k)=>`<button data-di="${k}">${p}${q(t)}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`,w=x=>b(foto(x),T(ese(x)),ese(x)),v=i=>i%2?'m':'f',f=(p,k)=>b(p,T(k),k),g=(x,k)=>granja({a:[[x,k]],n:[]});
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('The classroom',OBJ.map(w))}${z('Our school',LUG.map(w))}${z('More things',['book','ball','bag'].map(w))}${z('We’ve got… We haven’t got…',['computer','window','table','chair'].flatMap((x,i)=>[1,0].map(s=>f(uno(x,s),(s?got:no)(v(i),x)))))}${z('Have you got…?',PORT.map((x,i)=>f(quiero(x),ask(v(i),x))).concat([f(pic('yes'),SI('f')),f(pic('no'),NO('m'))]))}${z('What do we say?',[f(dentro(1,0),'f|Come inside!'),f(dentro(0,1),'m|Go outside!'),f(pic('play'),'f|Hello! Come and play!'),f(pic('help'),'f|Can I help?')])}${z('Carnival',CAR.map(w))}${z('Our masks',[[0,1,2],[2,3,4],[4,5,0],[1,3,5]].map(([i,j,k])=>b(careta(3,COLS[i],COLS[j],COLS[k]),T(parM(COLS[i],COLS[j]))+' '+T(plu(COLS[k])),parM(COLS[i],COLS[j])+'#'+plu(COLS[k]))))}${z('Your face',FACE.map(x=>f(foto(x),pal(x))))}${z('Let’s make a Carnival mask!',PASO.map(x=>f(foto(x),n(x))))}${z('Farm animals',VOC.map(w))}${z('Food, grass, shelter, water',NEED.map(w))}${z('There’s… There are…',AN.flatMap((x,i)=>[f(g(x,1),hay(x,1)),f(g(x,2+i%5),hay(x,2+i%5))]))}${z('Is there any…?',NEED.map(x=>f(foto(x),any(x))).concat([f(granja({a:[['cow',2]],n:['water']}),'f|Yes, there is.'),f(granja({a:[['cow',2]],n:[]}),"f|No, there isn't.")]))}${z('We need… for…',NEED.flatMap(x=>con(x).slice(0,4).map(y=>f(nece(x,y),hace(x,y)))))}${z('I help at home',HOME.map(x=>f(foto(x),'m|'+CASA[x])))}${z('The sounds in “ball” and “chicken”',['ball',...SB,'chicken',...SC1].map(x=>f(foto(x),pal(x))))}${z('Around the world',[...Object.keys(PAIS).map(x=>f(pais(x),n(PAIS[x]+'.'))),...['highland','kilt','bagpipes','pig','acorn','stork'].map(x=>f(foto(x),pal(x))),...['sweep','lunch'].map(x=>f(foto(x),n(COREA[x])))])}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). We changed some of them: the dragons of the teams and the masks have new colours, the donkey is grey, the Highland cow is the ARASAAC cow with an orange coat, long hair and long horns, and the kilt is a skirt with a tartan pattern. The egg, the crystals, the classroom, the farms and the scenes are our own drawings. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Play in a land first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}${/^(sound|steps|korea|countries|sort|groups|new|help|door|sad|ask)$/.test(x.split(':')[1])?'':': '+x.split(':')[1]}`:x))].join(' · ')}</p>`:''}<p class="nota"><button data-a="cero">New game (delete stars and results)</button></p></main>`},
fie(){final2()}};
const SITIOS=['school','carn','farm','world'];
const tipoTop=x=>x.split(':')[2]||x.split(':')[0];
function pinta(v){if(v)S.v=v;Q=null;calla();escena(S.v==='est'||S.v==='tour'?S.est:S.v==='fie'?S.cs&&(S.cs.fase!=='huevo'||S.cs.ab.length>3)?'fiesta':'cueva':'home');V[S.v]();guarda()}

// ---------- rounds ----------
function empieza(k){S.est=k;S.i=0;const total=k==='sea'?viaje():S.eq*S.tur,j=k==='sea'?mezclaViaje(total):EST[k].j;let L=[];while(L.length<total)L=L.concat(L.length?mez(j):j);
 // short trip: keep the order but choose different rounds
 if(k!=='sea'&&total<j.length){const s=new Set(mez(j).slice(0,total));L=j.filter(x=>s.has(x))}
 S.cola=L.slice(0,total);S.hung=[];pinta('est')}
// turns of the trip: the same for every team, and about eight in all
const viaje=()=>S.eq*Math.max(S.tur,[0,8,4,3,2][S.eq]);
// the flight mixes the four lands. Two of its rounds are of the kind that was difficult before
function mezclaViaje(total){const j=[...EST.sea.j],d=[...new Set(S.dif.map(x=>x.split(':')[0]))].filter(x=>J[x]&&!j.includes(x));mez(d).slice(0,2).forEach((x,i)=>j[i?7:4]=x);while(j.length<total)j.push(una(['cuento','mezcla','sonidos','isany','responde']));return j.slice(0,Math.max(total,j.length))}
function entra(k){S.est=k;pinta('tour');di([n(EST[k].n+'!'),n('Touch the pictures!')])}
function ronda(){const eq=S.i%S.eq;Q=J[S.cola[S.i]]();Object.assign(Q,{eq,k:0,mal:0,errT:0});
 app.innerHTML=barra(EST[S.est].n,eq,`<button data-a="pal" aria-pressed="${!!S.pal}">Words</button>`)+`<main id="sta" class="w-${S.est}"><section id="izq"></section><section id="der"></section><div id="via"></div></main>`;
 mueve();paso([...(S.est==='sea'&&!S.i?[n("Let's fly to the dragon egg!")]:[]),...(S.eq>1?[avisa(TEAM[EQ[eq]].n)]:[])]).catch(()=>{})}
function mueve(){const v=$('#via');if(v)v.innerHTML=riel()}
const orden=()=>Q.tipo?Q:Q.steps[Q.k];
function izq(txt){const o=orden();$('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="oir" aria-label="Listen">${ico('oir','')}</button><button data-a="len" aria-label="Listen slowly">${ico('len','')}</button></div>${S.pal||txt?`<p>${txt||o.txt.replace(/'/g,'’')}</p>`:''}</div><div class="esc">${Q.side(Q.k)}</div>`;$('#sta').classList.toggle('gr',!!Q.grande)}
async function paso(antes=[]){const q=Q,o=orden();izq();q.libre=true;const d=$('#der');d.className='';
 const pre=[...antes,...(q.k||!q.intro?[]:q.intro)];
 if(q.mira&&!q.visto){d.style.setProperty('--n',1);d.innerHTML=`<div class="full mira">${q.mira.html||pared(q.mira.muro)}<div class="btns"><button class="go" data-a="luces">Close your eyes!</button></div></div>`;di([...antes,...q.mira.say]);return}
 if(q.tipo==='sala'){q.hall=[];d.style.setProperty('--n',1);d.innerHTML=`<div class="full salon">${sala(q.lug,q.L,true)}</div>`;di([...antes,...q.say]);return}
 if(q.tipo==='clasi'){q.c=0;q.sale=[];cinta2();const p=pal(q.L[0][0]);di([...antes,...q.say,p]);return}
 if(q.tipo==='pon'){q.c=0;mesa();di([...antes,...q.say]);return}
 if(q.tipo==='letras'){d.style.setProperty('--n',1);teclas();di([...antes,...q.say]);return}
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${moneda()}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.musica&&!q.visto?`<div class="pared baile">${foto('dance')+foto('music')}</div><div class="btns" id="bt"><button class="go" data-a="musica">Music!</button></div>`:`${q.p}<div class="btns" id="bt"><button class="go" data-a="check">${q.haz?'Do it! Then listen':'Say it! Then listen'}</button></div>`}</div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';}
 const sale=[...pre,...o.say];if(o.voz||o.lee){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(q.tipo==='clasi'){di([...q.say,pal(q.L[q.c][0])],vel);return}if(q.mira&&!q.visto){di(q.mira.say,vel);return}if(await di(o.say,vel)&&(o.voz||o.lee)&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(o.orden){const hay=document.querySelectorAll('#der .si').length;if(c.n!==hay){q.mal++;uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>x.classList.toggle('pista',o.cards[j].n===hay));di([n('Try again!'),...(o.sec?o.say.slice(1):[o.say[hay+1]])]);return}b.insertAdjacentHTML('beforeend',`<em>${hay+1}</em>`)}
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;bien();if(c.r)b.innerHTML=c.r;if(q.libre2){q.dicho=c;q.lema=c.t;q.fin=c.say}
  if(o.todas&&o.cards.some((x,j)=>x.ok&&!document.querySelector(`[data-c="${j}"]`).disabled)){di(c.say);return}
  q.libre=false;document.querySelectorAll('.car').forEach(x=>{x.disabled=true;if(!x.classList.contains('si'))x.classList.add('no')});
  if(++q.k<q.steps.length){$('#izq .esc').innerHTML=q.side(q.k);await di([una([n('Great!'),n('Good job!')])]);await espera(300);if(q===Q){q.errT+=q.mal;q.mal=0;paso()}return}
  q.k--;$('#izq .esc').innerHTML=q.side(q.k+1);await espera(500);if(q!==Q)return;q.k++;final(q)}
 else{b.classList.add('no');b.disabled=true;q.mal++;uy();if(c.r)b.innerHTML=c.r;if(q.grande)$('#izq .esc').innerHTML=q.side(q.k);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>o.cards[j].ok&&!x.disabled&&x.classList.add('pista'));
  await di([...c.say,n('Try again!'),...o.say])}}
// "Have you got…?": the first card asks, the second card answers. Same picture: yes; another picture: no
async function abre2(b,i){const q=Q;if(!q.libre||q.ab.includes(i)||q.ok.includes(i))return;q.ab.push(i);b.classList.remove('tapa');b.innerHTML=foto(q.L[i]);nota(520,0,.12);
 if(q.ab.length<2){di([ask(q.v,q.L[i])]);return}
 q.libre=false;const [x,y]=q.ab,igual=q.L[x]===q.L[y],B=k=>document.querySelector(`[data-f="${k}"]`),o=otra(q.v);await di(igual?[SI(o)]:[NO(o),ese(q.L[i])]);if(q!==Q)return;q.ab=[];
 if(igual){q.ok.push(x,y);[x,y].forEach(k=>{B(k).classList.add('si');B(k).disabled=true});bien();if(q.ok.length===6){q.mal=q.n>6?2:q.n>3?1:0;await espera(500);if(q===Q&&!q.fin2)final(q);return}}
 else{q.n++;await espera(400);if(q!==Q)return;[x,y].forEach(k=>{B(k).classList.add('tapa');B(k).innerHTML=`<span class="dor">${moneda()}</span>`})}
 q.libre=true}
// the big picture of a room: touch the things in the order of the sentence
async function halla(b,k){const q=Q;if(!q.libre||q.fin2||q.hall.includes(k))return;const m=q.meta[q.hall.length];
 if(k!==m){q.mal++;uy();b.classList.remove('mal');void b.getBoundingClientRect();b.classList.add('mal');if(q.mal>=2)document.querySelectorAll('.toc').forEach(x=>x.classList.toggle('pista',x.dataset.o===m));di([ese(k),n('Try again!'),n(`Touch the ${m}!`)]);return}
 q.hall.push(k);b.classList.remove('pista');b.classList.add('si');bien();if(q.hall.length<q.meta.length){di([ese(k)]);return}
 q.libre=false;await di([ese(k)]);await espera(300);if(q===Q)final(q)}
// letters: put them in order to write the word
function teclas(){const q=Q;$('#der').innerHTML=`<div class="full"><div class="hueco">${[...q.w].map((c,i)=>`<i class="${i<q.pos?'si':i===q.pos?'ya':''}">${i<q.pos?c:''}</i>`).join('')}</div><div class="letras">${q.L.map((c,i)=>`<button class="car" data-l="${i}" ${(q.us||[]).includes(i)?'disabled':''}><span>${c}</span></button>`).join('')}</div></div>`}
async function escribe(b,i){const q=Q;if(!q.libre||q.fin2)return;
 if(q.L[i]!==q.w[q.pos]){q.mal++;uy();b.classList.remove('mueve');void b.offsetWidth;b.classList.add('mueve');if(q.mal>=2)document.querySelectorAll('[data-l]').forEach(x=>x.classList.toggle('pista',!x.disabled&&q.L[+x.dataset.l]===q.w[q.pos]));return}
 q.us=[...(q.us||[]),i];q.pos++;nota(440+40*q.pos,0,.15);teclas();if(q.pos<q.w.length)return;q.libre=false;bien();await espera(600);if(q===Q)final(q)}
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
 const foto=q.foto?q.foto():q.p||(q.steps&&!q.steps[0].todas&&!q.steps[0].voz?q.steps[q.steps.length-1].cards.find(c=>c.ok).p:q.side(1));
 const m=$('.cont');if(m)m.outerHTML=marca(q.eq);mueve();
 $('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="fin" aria-label="Listen">${ico('oir','')}</button><button data-a="finl" aria-label="Listen slowly">${ico('len','')}</button></div><p>Say it together!</p></div><div class="esc">${ficha(EQ[q.eq],'pic')}</div>`;
 const d=$('#der');d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full bien">${estr(s)}${foto}<div class="lema">${q.lema.replace(/'/g,'’')}</div><button class="go ver" data-a="next">Next</button></div>`;
 di([una(['Well done!','Good job!','Great!','Fantastic!']).replace(/^/,'n|'),...q.fin])}
function sigue(){if(S.i<S.cola.length){ronda();return}const k=S.est;if(k==='sea'){if(!S.hechas.includes(k))S.hechas.push(k);S.est=null;nuevoCs();pinta('fie');aplauso();di([n('Well done!'),n('The dragon egg!'),...pideC()]);return}
 const ya=S.hechas.includes(k);if(!ya)S.hechas.push(k);S.est=null;pinta('map');bien();di([n('Well done!'),...(ya?[]:[n("You've got a crystal!")]),SITIOS.every(x=>S.hechas.includes(x))?n("Let's fly to the dragon egg!"):n('Choose a land!')])}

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

// ---------- the dragon egg: say words to light the four crystals; the baby dragon is born and every team tells it about its world ----------
const SELLO=['school','carn','farm','world'],LOCK={school:{t:'School words',d:'Say three school words!',L:[...OBJ,...LUG]},carn:{t:'Carnival words',d:'Say three Carnival words!',L:CAR},farm:{t:'Farm animals',d:'Say three farm animals!',L:AN},world:{t:'Things for the animals',d:'Say three things for the animals!',L:NEED}},DEZ={school:'school',carn:'mask',farm:'cow',world:'water'};
const PASOS=['huevo','carta','fin'],PN=['Wake up the dragon','Make your card','Our world'];
const nuevoCs=()=>S.cs={fase:'huevo',ab:[],q:null,ay:0,eq:0,d:{},cartas:[]};
const turno=()=>{const c=S.cs;return c.fase==='carta'?c.eq:c.ab.length%S.eq};
const vozE=i=>i%2?'m':'f';
const CARETAS=[['red','yellow','blue'],['blue','pink','green'],['green','yellow','red'],['yellow','purple','pink'],['pink','blue','yellow'],['purple','green','red']];
// the sentences of a card: null = not chosen yet
const dicen=(d,i)=>{const v=vozE(i),m=CARETAS[d.m];return [d.p&&[es(v,d.p)],d.o&&[got(v,d.o)],d.k&&[hay(d.w,d.k)],d.q&&[hace(d.q,d.w)],m&&[parM(m[0],m[1]),plu(m[2])]]};
const HUECO=d=>['This is the ____.','We’ve got a ____.',d.w?`There are ____ ${pl(d.w)}.`:'There are ____ ____.',d.w?`We need ____ for the ${pl(d.w)}.`:'We need ____ for the ____.','It’s ____ and ____. It’s got ____ feathers.'];
const li=x=>x.map(T).join(' ').replace(/'/g,'’');
// the card of a team: pictures and sentences; what is not chosen yet is a gap
const tarjeta=(d,i,mini)=>{const L=dicen(d,i),k=L.findIndex(x=>!x),m=CARETAS[d.m];return `<div class="tarj ${mini?'mini':''}" style="--c:${TEAM[EQ[i]].c}"><div class="fos cua">${d.p?lugar(d.p,d.o||''):vacio()}${d.w?granja({a:[[d.w,d.k||1]],n:d.q?[d.q]:[]}):vacio()}${m?careta(3,...m):vacio()}${ficha(EQ[i],'pic')}</div><ul>${L.map((x,j)=>`<li class="${x?'':'hue0'} ${j===k?'ya':''}">${x?li(x):HUECO(d)[j]}</li>`).join('')}</ul></div>`};
const FASE=d=>!d.p?['p','Choose a place!',LUG,2,foto]:!d.o?['o','What have you got at school?',HAY[d.p].filter(x=>OBJ.includes(x)),0,foto]:!d.w?['w','Choose an animal!',AN,4,foto]:!d.k?['k','How many animals?',[2,3,4,5,6],3,k=>granja({a:[[d.w,k]],n:[]})]:!d.q?['q','What do they need?',NEED.filter(x=>vale(x,d.w)),2,foto]:d.m===undefined?['m','Choose a mask!',CARETAS.map((_,i)=>i),3,i=>careta(3,...CARETAS[i])]:null;
function final2(){const c=S.cs,ed=c.fase!=='fin',pn=PASOS.indexOf(c.fase);app.innerHTML=barra(ed?'The dragon egg':'Hello, baby dragon!',ed?turno():-1)+`<main id="can" class="k-${c.fase}"><ol class="pasos">${PN.map((x,i)=>`<li class="${i<pn?'ok':i===pn?'ya':''}">${x}</li>`).join('')}</ol></main>`;
 const m=$('#can'),t=EQ[turno()],N=S.eq>1?TEAM[t].n+' team, ':'',may=x=>(N?N+x[0].toLowerCase()+x.slice(1):x).replace(/'/g,'’'),pon=h=>m.insertAdjacentHTML('beforeend',h),cab=(p,b='')=>`<div class="pide">${ed?ficha(t,''):''}<p>${p}</p>${b?`<b>${b}</b>`:''}</div>`;
 if(c.fase==='huevo'&&c.ab.length>3)pon(`<div class="pide"><p>The egg is open! Hello, baby dragon!</p></div><div class="abre">${huevo(c.ab)}</div><div class="btns"><button class="go ver late" data-s="cartas">Make your dragon card</button></div>`);
 else if(c.fase==='huevo'&&!c.q)pon(cab(may('Choose a crystal!'),`${c.ab.length} of 4`)+`<div class="pla cie"><section class="arcaS">${huevo(c.ab)}</section><div class="ops" style="--n:2">${SELLO.map(k=>`<button class="car lk" data-s="lock:${k}" ${c.ab.includes(k)?'disabled':''}>${c.ab.includes(k)?cristal(k):foto(DEZ[k])}<span>${LOCK[k].t}</span></button>`).join('')}</div></div>`);
 else if(c.fase==='huevo')pon(cab(may(LOCK[c.q].d))+`<div class="${c.ay?'ops ayu':'abre'}" style="--n:4">${c.ay?LOCK[c.q].L.map(w=>`<button class="car" data-di="${ese(w)}" aria-label="Picture">${foto(w)}</button>`).join(''):cristal(c.q)}</div><div class="btns"><button class="go ver" data-s="dicho">We said them!</button><button class="go otra" data-s="ayuda">${c.ay?'Close the pictures':'Help! Show the pictures'}</button><button class="go otra" data-s="oye">Listen</button></div>`);
 else if(c.fase==='carta'){const F=FASE(c.d);pon(cab(F?may(F[1]):may('Tell the baby dragon about your world!'),F?`${Object.keys(c.d).length+1} of 6`:'')+(F?`<div class="pla car5"><section class="hoja">${tarjeta(c.d,c.eq)}</section><div class="ops" style="--n:${F[3]||(F[2].length>4?3:2)}">${F[2].map(x=>`<button class="car" data-s="pon:${x}" ${F[0]==='m'?'aria-label="Mask"':''}>${F[4](x)}${F[0]==='m'?'':`<span>${F[0]==='k'?NUM[x-1].toLowerCase():x}</span>`}</button>`).join('')}</div></div>`:`<section class="hoja lleva">${tarjeta(c.d,c.eq)}</section><div class="btns"><button class="go ver" data-s="contado">We said it!</button><button class="go otra" data-s="lee">Listen</button><button class="go otra" data-s="borra">Change the card</button></div>`))}
 else pon(`<div class="conf">${Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;--c:${['#ff5a6e','#ffd34d','#3fc48a','#4aa8ff','#ff8f3f','#c77bff'][i%6]};animation-delay:${-(i*.73%7).toFixed(1)}s"></i>`).join('')}</div><div class="teso">${svg(una1('dragon_purple',0,0,200),'pic')}<h3>Thank you, friends!</h3></div><div class="gal g${c.cartas.length}">${c.cartas.map((x,i)=>`<button class="tb" data-s="lee:${i}" aria-label="Listen to card ${i+1}">${tarjeta(x.d,x.eq,1)}</button>`).join('')}</div><div class="btns"><button class="go ver" data-a="map">Back to the lands</button><button class="go otra" data-s="otras">New cards</button></div>`)}
const pideC=()=>{const c=S.cs,av=S.eq>1&&c.fase!=='fin'?[avisa(TEAM[EQ[turno()]].n)]:[];return c.fase==='huevo'?c.ab.length>3?[n('The egg is open! Hello, baby dragon!')]:c.q?[n(LOCK[c.q].d)]:[...(c.ab.length?[]:[n("Let's wake up the baby dragon!")]),...av]:c.fase==='carta'?FASE(c.d)?[...(c.d.p?[]:av),n(FASE(c.d)[1])]:[n('Tell the baby dragon about your world!')]:[]};
const va=(f,antes=[])=>{S.cs.fase=f;pinta('fie');di([...antes,...pideC()])};
const relato=(d,i)=>dicen(d,i).filter(Boolean).flat();
function llave(s){const c=S.cs,i=s.indexOf(':'),k=i<0?s:s.slice(0,i),x=i<0?'':s.slice(i+1);
 if(k==='lock'){c.q=x;c.ay=0;va('huevo')}
 else if(k==='ayuda'){c.ay=c.ay?0:1;c.con=1;va('huevo')}
 else if(k==='oye')di(pideC());
 // three stars for the words without help, two with the pictures
 else if(k==='dicho'){S.pts[turno()]+=c.con?2:3;c.ab.push(c.q);c.q=null;c.ay=c.con=0;bien();if(c.ab.length>3){aplauso();brilla()}va('huevo',[n(una(['Great!','Good job!','Fantastic!']))])}
 else if(k==='cartas'){c.eq=0;c.d={};va('carta',[n('Make your dragon card!')])}
 else if(k==='pon'){const F=FASE(c.d);if(!F)return;c.d[F[0]]=F[0]==='k'||F[0]==='m'?+x:x;bien();va('carta',F[0]==='w'?[pal(x)]:dicen(c.d,c.eq).filter(Boolean).pop())}
 else if(k==='lee')di(x===''?relato(c.d,c.eq):relato(c.cartas[+x].d,c.cartas[+x].eq));
 else if(k==='borra'){c.d={};va('carta')}
 else if(k==='contado'){S.pts[c.eq]+=3;c.cartas.push({d:c.d,eq:c.eq});c.d={};c.eq++;bien();
  if(c.eq<S.eq)va('carta',[n('Fantastic!')]);else{c.eq=0;if(!S.hechas.includes('fie'))S.hechas.push('fie');c.fase='fin';pinta('fie');aplauso();brilla();di([n('Thank you, friends!'),n('Goodbye! See you soon!')])}}
 else if(k==='otras'){c.cartas=[];c.eq=0;c.d={};va('carta',[n('Make your dragon card!')])}
 guarda()}
const reposo=()=>{};

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome!'),n('Look! A dragon egg! It needs four crystals.'),n("Let's find the crystals!"),n('Choose a land!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;reposo();pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'&&S.cs?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 viaje(){empieza('sea')},
 fie(){if(!S.cs||S.cs.fase==='fin')nuevoCs();reposo();pinta('fie');di([n('The dragon egg!'),...pideC()])},
 musica(){const q=Q;if(q.visto||cinta)return;$('#bt').innerHTML='';calla();$('.baile').classList.add('ya');baila(async()=>{if(q!==Q)return;q.visto=1;q.txt='Freeze! '+T(q.luego);q.say=[q.luego];const d=$('#der');izq();d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">${q.haz?'Do it! Then listen':'Say it! Then listen'}</button></div></div>`;await di([n('Freeze!'),q.luego])})},
 empieza(){empieza(S.est)},
 async luces(){const q=Q;if(q.visto)return;q.visto=true;calla();document.body.classList.add('apaga');nota(140,0,.3,.08,'sine');di([n('Close your eyes!')]);await espera(1700);if(q===Q)paso();document.body.classList.remove('apaga')},
 oir(){repite(1)},len(){repite(.7)},fin(){di(Q.fin)},finl(){di(Q.fin,.7)},next(){if(Q&&!Q.fin2)return;sigue()},
 pal(){S.pal=S.pal?0:1;$('[data-a=pal]').setAttribute('aria-pressed',!!S.pal);if(Q&&!Q.fin2&&orden())izq();guarda()},
 mas(){const q=Q;if(!q||q.fin2||q.tipo!=='pon'||q.c>=q.max)return;q.c++;nota(420+q.c*30,0,.12);mesa();di([num(q.c)])},
 menos(){const q=Q;if(!q.c||q.fin2)return;q.c--;nota(300,0,.1);mesa()},
 async listo(){const q=Q;if(q.fin2||!q.c)return;if(q.c===q.meta){bien();final(q);return}q.mal++;uy();if(q.mal>1)izq(q.lema);di([num(q.c),n('Try again!'),...q.eco])},
 cual(){di([pal(Q.L[Q.c][0])])},
 async check(){const q=Q;izq(q.lema);$('#bt').innerHTML=`<button class="go ver" data-a="si">${q.haz?'We did it!':'We said it!'}</button><button class="go otra" data-a="otra">One more time</button>`;di(q.fin)},
 si(){const q=Q;if(q.fin2)return;bien();final(q,q.mal?2:3)},otra(){Q.mal++;di(Q.fin)}};
app.addEventListener('click',e=>{const b=e.target.closest('button,[data-o]');if(!b)return;const d=b.dataset;
 if(d.a)A[d.a]();else if(d.set){const [k,v]=d.set.split(':');S[k]=+v;V.ini();$(`[data-set="${d.set}"]`).focus()}
 else if(d.est)entra(d.est);
 else if(d.t){b.classList.remove('osc');nota(520+40*d.t,0,.15);di([EST[S.est].tour[d.t].say].flat());if(!$('.osc'))$('[data-a=empieza]').classList.add('late')}
 else if(d.c)elige(b,+d.c);else if(d.f)abre2(b,+d.f);
 else if(d.b)guarda2(b,+d.b);else if(d.o)halla(b,d.o);else if(d.l)escribe(b,+d.l);
 else if(d.s)llave(d.s,b);
 else if(d.di)di(d.di.split('#'));});
app.addEventListener('keydown',e=>{const b=e.target.closest('[data-o]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();halla(b,b.dataset.o)}});

// ---------- start: keep a game that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);reposo();if(S.v==='fie'&&!S.cs)S.v='map';pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length||s.cs)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
