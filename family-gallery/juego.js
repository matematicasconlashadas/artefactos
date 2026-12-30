'use strict';
const KEY='family-gallery-1',$=s=>document.querySelector(s),app=$('#app');
const nuevo=()=>({v:'ini',eq:2,tur:3,pal:0,son:1,est:null,i:0,cola:[],pts:[0,0,0,0],hechas:[],st:{},dif:[],uso:{},ult:{},hung:[],gal:[],fi:null,fin:0});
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
const guardas=()=>`<div class="tren">${eqs().map(t=>guarda1(t)).join('')}</div>`;
// the rail: one frame for each turn; a picture is hung after every round
const riel=()=>S.cola.map((_,i)=>{const h=S.hung[i];return h?`<i class="${i===S.hung.length-1?'nuevo':''}" style="--c:${TEAM[EQ[h.eq]].c}">${dib(h.k)}</i>`:i===S.hung.length&&Q&&!Q.fin2?`<i class="ya" style="--c:${TEAM[EQ[i%S.eq]].c}">${svg(AR(TEAM[EQ[i%S.eq]].sp),'pic')}</i>`:'<i></i>'}).join('');
const marca=ya=>`<div class="cont">${eqs().map((t,i)=>`<span class="${i===ya?'ya':''}" style="--c:${TEAM[t].c};--f:${t==='yellow'?INK:'#fff'}">${t==='yellow'?est4:est3}${S.pts[i]}</span>`).join('')}</div>`;
const barra=(t,ya=-1,mas='')=>`<header id="bar"><h2>${t}</h2>${marca(ya)}${mas}<button data-a="map">${ico('mapa')}<span>Rooms</span></button></header>`;
const estr=k=>`<div class="stars">${star3(k)}</div>`,star3=k=>[1,2,3].map(i=>svg(star(100,106,88,i<=k?'#ffd02e':'#ffffff55'))).join('');

// ---------- screens ----------
const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const V={
 ini(){app.innerHTML=`<main id="ini"><h1>Family Gallery</h1><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Open the door!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div>${guardas()}</main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a room!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie">${f?guardas():'<button class="go" data-a="fie">Open our gallery!</button>'}</div></main>`},
 est(){ronda()},
 // the words of the room: every frame is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${e.tour.length>4?4:e.tour.length}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc ${x.mar?'mar':''}" data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`;
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Family',FAM.map(w=>b(ret(w),w,soy('n',w))))}${z('Chatty, funny, kind, quiet',PRO.map(w=>b(pic(w),w,n(cap(w)+'.'))))}${z('She’s… He’s…',PRO.map((w,i)=>b(ret(FAM[i],{a:w}),`${ES(FAM[i]).replace("'",'’')} ${w}.`,es('n',FAM[i],w))))}${z('I love my family',FAM.slice(4).map((w,i)=>b(ret(w,{h:1}),`I love my ${w}.`,(i%2?'m':'f')+`|I love my ${w}.`)))}${z('The sound in “mum”',UH.map(w=>b(dib(w),w,n(cap(w)+'.'))))}${z('Be kind!',Object.keys(KIN).map(w=>b(pic(w),KIN[w],n(KIN[w]))))}${z('Carnival',CAR.map(w=>b(pic(w),w,n(ese(w)))))}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). Some colours were changed, some people were cut out of bigger pictures, and the two children have a new smile. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Play in a room first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}: ${x.split(':')[1].replace(/\.$/,'')}`:x))].join(' · ')}</p>`:''}<p class="nota"><button data-a="cero">New visit (delete stars and results)</button></p></main>`},
 // the opening: every team makes a portrait with its label and tells the class about it
 fie(){const k=S.gal.length%S.eq,t=EQ[k],f=S.fi,p=f&&f.p,a=f&&f.a;
  if(S.fin){app.innerHTML=barra('The gallery is open!')+`<main id="abierta"><div class="muro" style="--n:${Math.min(4,S.gal.length)}">${S.gal.map(g=>`<figure style="--c:${TEAM[EQ[g.eq]].c}">${marco(g.p,{a:g.a})}<figcaption>This is my ${g.p}. ${ES(g.p).replace("'",'’')} ${g.a}.</figcaption></figure>`).join('')}</div><div class="btns"><div class="lema">${S.pts.slice(0,S.eq).reduce((x,y)=>x+y,0)} stars!</div>${S.gal.length<12?'<button class="go" data-a="mas">One more portrait</button>':''}<button data-a="res">Our learning</button></div></main>`;return}
  app.innerHTML=barra('Our portraits',k)+`<main id="fie"><div class="hacer">${p?marco(p,{a,h:!!a}):vacio()}<div class="lema">${p?`This is my ${p}. ${a?ES(p).replace("'",'’')+' '+a+'.':''}`:`${TEAM[t].n} team`}</div></div><section id="der" class="${p&&a?'uno':''}" style="--n:${p?a?1:2:4}">${!p?FAM.map(x=>`<button class="car mar" data-p="${x}">${ret(x)}<span>${x}</span></button>`).join(''):!a?PRO.map(x=>`<button class="car" data-q="${x}">${pic(x)}<span>${x}</span></button>`).join(''):`<div class="full"><div class="lema">Tell us about your portrait!</div><div class="btns"><div class="oir"><button data-a="modelo" aria-label="Listen">${ico('oir','')}</button></div><button class="go ver" data-a="aplauso">Clap, clap, clap!</button><button class="go otra" data-a="cambia">Change it</button></div></div>`}</section></main>`}};
const tipoTop=x=>x.split(':')[2]||x.split(':')[0];
function pinta(v){if(v)S.v=v;Q=null;calla();escena(S.v==='est'||S.v==='tour'?S.est:S.v==='fie'?'hall':'home');V[S.v]();guarda()}

// ---------- rounds ----------
function empieza(k){S.est=k;S.i=0;const total=S.eq*S.tur,j=EST[k].j;let L=[];while(L.length<total)L=L.concat(L.length?mez(j):j);
 // short trip: keep the order but choose different rounds
 if(total<j.length){const s=new Set(mez(j).slice(0,total));L=j.filter(x=>s.has(x))}
 S.cola=L.slice(0,total);S.hung=[];pinta('est')}
function entra(k){S.est=k;pinta('tour');di([EST[k].intro||n(EST[k].v||EST[k].n.replace('’',"'")+'!'),n('Touch the pictures!')])}
function ronda(){const eq=S.i%S.eq;Q=J[S.cola[S.i]]();Object.assign(Q,{eq,k:0,mal:0,errT:0});
 app.innerHTML=barra(EST[S.est].n,eq,`<button data-a="pal" aria-pressed="${!!S.pal}">Words</button>`)+`<main id="sta" class="w-${S.est}"><section id="izq"></section><section id="der"></section><div id="via"></div></main>`;
 mueve();paso(S.eq>1?[avisa(TEAM[EQ[eq]].n)]:[]).catch(()=>{})}
function mueve(){const v=$('#via');if(v)v.innerHTML=riel()}
const orden=()=>Q.tipo?Q:Q.steps[Q.k];
function izq(txt){const o=orden();$('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="oir" aria-label="Listen">${ico('oir','')}</button><button data-a="len" aria-label="Listen slowly">${ico('len','')}</button></div>${S.pal||txt?`<p>${txt||o.txt.replace(/'/g,'’')}</p>`:''}</div><div class="esc">${Q.side(Q.k)}</div>`}
async function paso(antes=[]){const q=Q,o=orden();izq();q.libre=true;const d=$('#der');d.className='';
 const pre=[...antes,...(q.k||!q.intro?[]:q.intro)];
 if(q.mira&&!q.visto){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${pared(q.mira.muro)}<div class="btns"><button class="go" data-a="luces">Lights out!</button></div></div>`;di([...antes,...q.mira.say]);return}
 if(q.tipo==='thumb'){d.style.setProperty('--n',1);q.j=0;pulgar()} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car${x.mar?' mar':''}" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';
  if(o.luz){d.className='linterna';d.insertAdjacentHTML('beforeend','<div id="osc"></div>');const r=d.querySelector('.car').getBoundingClientRect();d.style.setProperty('--r',Math.max(80,Math.min(r.width,r.height)*.72)+'px');luzA(d.clientWidth/2,d.clientHeight-8)}}
 const sale=[...pre,...o.say];if(o.voz){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(q.mira&&!q.visto){di(q.mira.say,vel);return}if(q.tipo==='thumb'){di([o.say[0],o.say[1],n(cap(q.L[q.j])+'.')],vel);return}if(await di(o.say,vel)&&o.voz&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;bien();$('#osc')?.remove();
  if(o.todas&&o.cards.some((x,j)=>x.ok&&!document.querySelector(`[data-c="${j}"]`).disabled)){di(c.say);return}
  q.libre=false;document.querySelectorAll('.car').forEach(x=>{x.disabled=true;if(!x.classList.contains('si'))x.classList.add('no')});
  if(++q.k<q.steps.length){$('#izq .esc').innerHTML=q.side(q.k);await di([una([n('Great!'),n('Good job!')])]);await espera(300);if(q===Q){q.errT+=q.mal;q.mal=0;paso()}return}
  q.k--;$('#izq .esc').innerHTML=q.side(q.k+1);await espera(500);if(q!==Q)return;q.k++;final(q)}
 else{b.classList.add('no');b.disabled=true;q.mal++;uy();if(q.mal>=2&&o.luz){const x=document.querySelector(`[data-c="${o.cards.findIndex(z=>z.ok)}"]`);luzEn(x)}if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>o.cards[j].ok&&!x.disabled&&x.classList.add('pista'));
  await di([...c.say,n('Try again!'),...o.say])}}
// thumbs up or down: one word at a time
function pulgar(){const q=Q,w=q.L[q.j];$('#der').innerHTML=`<div class="full"><div class="puntos">${q.L.map((_,i)=>`<i class="${i<q.j?'si':i===q.j?'ya':''}"></i>`).join('')}</div><div class="palabra">${dib(w)}<div class="lema">${w}</div></div><div class="btns"><button class="car pul" data-u="1" aria-label="Thumbs up">${pic('up')}</button><button class="car pul" data-u="0" aria-label="Thumbs down">${pic('down')}</button></div></div>`}
async function vota(b,u){const q=Q;if(!q.libre)return;const w=q.L[q.j],ok=UH.includes(w)===!!u;
 if(!ok){q.mal++;uy();b.classList.add('no');b.disabled=true;await di([n('Try again!'),n('Mum.'),n(cap(w)+'.')]);return}
 q.libre=false;b.classList.add('si');bien();await di([n(cap(w)+'.')]);await espera(500);if(q!==Q||q.fin2)return;if(++q.j<q.L.length){q.libre=true;pulgar();di([n(cap(q.L[q.j])+'.')])}else final(q)}
// the torch: the light goes where the finger goes; touch a picture that is already in the light to choose it
let lx=0,ly=0,enLuz=null,x0=0,y0=0,arr=false;
function luzA(x,y){lx=x;ly=y;const d=$('#der');d.style.setProperty('--x',x+'px');d.style.setProperty('--y',y+'px')}
const luzEn=b=>{const r=b.getBoundingClientRect(),d=$('#der').getBoundingClientRect();luzA(r.left+r.width/2-d.left,r.top+r.height/2-d.top)};
const bajoLuz=()=>{const d=$('#der').getBoundingClientRect();return [...document.querySelectorAll('.car')].find(b=>{const r=b.getBoundingClientRect(),x=lx+d.left,y=ly+d.top;return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom})||null};
const alDedo=e=>{const d=$('#der').getBoundingClientRect();luzA(e.clientX-d.left,e.clientY-d.top)};
app.addEventListener('pointerdown',e=>{if(!$('#osc')||!e.target.closest('#der'))return;enLuz=bajoLuz();x0=e.clientX;y0=e.clientY;arr=false;alDedo(e)});
addEventListener('pointermove',e=>{if(!$('#osc')||(e.pointerType!=='mouse'&&!e.buttons))return;const d=$('#der').getBoundingClientRect();if(e.clientX<d.left||e.clientX>d.right||e.clientY<d.top||e.clientY>d.bottom)return;if(e.buttons&&Math.hypot(e.clientX-x0,e.clientY-y0)>24)arr=true;alDedo(e)});
app.addEventListener('focusin',e=>{if($('#osc')&&e.target.matches('.car:focus-visible'))luzEn(e.target)});
// the end of a round: stars, the sentence to say together, and the teacher decides when to go on
function final(q,k){const e=q.errT+q.mal,s=k||(e?e>1?1:2:3);S.pts[q.eq]+=s;
 for(const t of [q.top,q.tb])if(t){const a=S.st[t]=S.st[t]||[0,0];a[1]++;if(s===3)a[0]++}
 const id=S.cola[S.i]+':'+q.id+':'+q.top;S.dif=S.dif.filter(x=>x!==id);if(s<3)S.dif.push(id);q.ya&&q.ya();S.hung.push({eq:q.eq,k:q.th});S.i++;q.fin2=true;guarda();
 const foto=q.foto?q.foto():q.p||(q.steps&&!q.steps[0].todas&&!q.steps[0].voz&&!q.steps[0].cards[0].mar?q.steps[q.steps.length-1].cards.find(c=>c.ok).p:q.side(1));
 const m=$('.cont');if(m)m.outerHTML=marca(q.eq);mueve();
 $('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="fin" aria-label="Listen">${ico('oir','')}</button><button data-a="finl" aria-label="Listen slowly">${ico('len','')}</button></div><p>Say it together!</p></div><div class="esc">${guarda1(EQ[q.eq],'pic')}</div>`;
 const d=$('#der');d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full bien">${estr(s)}${foto}<div class="lema">${q.lema.replace(/'/g,'’')}</div><button class="go ver" data-a="next">Next</button></div>`;
 di([una(['Well done!','Good job!','Great!','Fantastic!']).replace(/^/,'n|'),...q.fin])}
function sigue(){if(S.i<S.cola.length){ronda();return}const k=S.est;if(!S.hechas.includes(k))S.hechas.push(k);S.est=null;pinta('map');bien();di([n('Well done!'),n(S.hechas.length===4?'The lights are on!':'Choose a room!')])}

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome to the Family Gallery!'),n('Choose a room!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){pinta('fie');fanfarria();S.fin?di([n('The gallery is open!')]):S.fi?0:turno([n('Welcome to our gallery!')])},
 mas(){S.fin=0;S.fi=null;pinta('fie');turno()},cambia(){S.fi=null;pinta('fie');di([n('Choose a person.')])},
 modelo(){const {p,a}=S.fi;di([soy('n',p),es('n',p,a),(S.gal.length%2?'m':'f')+`|I love my ${p}.`])},
 aplauso(){const k=S.gal.length%S.eq;S.gal.push({...S.fi,eq:k});S.fi=null;brilla();aplauso();if(S.gal.length>=S.eq){S.fin=1;pinta('fie');espera(1500).then(()=>{if(S.fin&&S.v==='fie'){fanfarria();di([n('The gallery is open!'),n('Every family is special!')])}})}else{pinta('fie');espera(1600).then(()=>S.v==='fie'&&!S.fi&&turno())}},
 empieza(){empieza(S.est)},
 async luces(){const q=Q;if(q.visto)return;q.visto=true;calla();document.body.classList.add('apaga');nota(140,0,.3,.08,'sine');di([n('Lights out!')]);await espera(1300);if(q===Q)paso();document.body.classList.remove('apaga')},
 oir(){repite(1)},len(){repite(.7)},fin(){di(Q.fin)},finl(){di(Q.fin,.7)},next(){if(Q&&!Q.fin2)return;sigue()},
 pal(){S.pal=S.pal?0:1;$('[data-a=pal]').setAttribute('aria-pressed',!!S.pal);if(Q&&!Q.fin2&&orden())izq();guarda()},
 async check(){const q=Q;izq(q.lema);$('#bt').innerHTML='<button class="go ver" data-a="si">We said it!</button><button class="go otra" data-a="otra">One more time</button>';di(q.fin)},
 si(){const q=Q;if(q.fin2)return;bien();final(q,q.mal?2:3)},otra(){Q.mal++;di(Q.fin)}};
const turno=(L=[])=>di([...L,...(S.eq>1?[avisa(TEAM[EQ[S.gal.length%S.eq]].n)]:[]),n('Choose a person.')]);
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.a)A[d.a]();else if(d.set){const [k,v]=d.set.split(':');S[k]=+v;V.ini();$(`[data-set="${d.set}"]`).focus()}
 else if(d.est)entra(d.est);
 else if(d.t){b.classList.remove('osc');nota(520+40*d.t,0,.15);di([EST[S.est].tour[d.t].say]);if(!$('.osc'))$('[data-a=empieza]').classList.add('late')}
 else if(d.c){if($('#osc')&&e.detail&&(arr||enLuz!==b))return;elige(b,+d.c)}else if(d.u)vota(b,+d.u);
 else if(d.p){S.fi={p:d.p};pinta('fie');di([soy('n',d.p),n('Choose a word.')])}else if(d.q){S.fi={...S.fi,a:d.q};pinta('fie');di([es('n',S.fi.p,d.q),n('Tell us about your portrait!')])}
 else if(d.di)di([d.di]);});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
