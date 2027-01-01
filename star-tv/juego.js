'use strict';
const KEY='star-tv-1',$=s=>document.querySelector(s),app=$('#app');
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
 mapa:P('M60 40L100 72L140 40','none','stroke="currentColor" stroke-width="12"')+R(24,72,152,100,18,'#ffd02e','stroke="currentColor" stroke-width="12"'),
 lib:P('M100 50Q60 26 20 44V156Q60 140 100 162Q140 140 180 156V44Q140 26 100 50ZM100 50V162','none','stroke-width="13" stroke="currentColor"'),
 bar:P('M30 170H176M52 166V110M100 166V50M148 166V84','none','stroke-width="22" stroke="currentColor"')};
const ico=(k,c='i')=>svg(IC[k],c),est3=svg(star(100,106,90),'i'),est4=svg(star(100,106,90,'#fff'),'i');
// the rail: one place for each turn. In the live quiz it is a road to the big show: the microphone goes forward with every round, and the star is at the end
const riel=()=>S.est==='live'?ruta():S.cola.map((_,i)=>{const h=S.hung[i];return h?`<i class="${i===S.hung.length-1?'nuevo':''}" style="--c:${TEAM[EQ[h.eq]].c}">${dib(h.k)}</i>`:i===S.hung.length&&Q&&!Q.fin2?`<i class="ya" style="--c:${TEAM[EQ[i%S.eq]].c}">${ficha(EQ[i%S.eq],'pic')}</i>`:'<i></i>'}).join('');
const ruta=()=>{const N=S.cola.length,k=S.hung.length,x=i=>4+i/N*86;return `<div class="ruta"><u></u><u class="he" style="width:${x(k)-4}%"></u>${S.cola.map((_,i)=>i&&i!==k?`<s style="left:${x(i)}%;--c:${i<k?TEAM[EQ[S.hung[i-1].eq]].c:'#ffffff66'}"></s>`:'').join('')}<b style="left:${x(k)}%">${ficha(EQ[Math.min(Q?Q.eq:0,S.eq-1)],'')}</b><em>${svg(star(100,104,92),'')}</em></div>`};
const marca=ya=>`<div class="cont">${eqs().map((t,i)=>`<span class="${i===ya?'ya':''}" style="--c:${TEAM[t].c};--f:${t==='yellow'?INK:'#fff'}">${t==='yellow'?est4:est3}${S.pts[i]}</span>`).join('')}</div>`;
const barra=(t,ya=-1,mas='')=>`<header id="bar"><h2>${t}</h2>${marca(ya)}${mas}<button data-a="map">${ico('mapa')}<span>Programmes</span></button></header>`;
const estr=k=>`<div class="stars">${star3(k)}</div>`,star3=k=>[1,2,3].map(i=>svg(star(100,106,88,i<=k?'#ffd02e':'#ffffff55'))).join('');

// ---------- screens ----------
const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const V={
 ini(){app.innerHTML=`<main id="ini"><h1><em>On air</em>Star TV!</h1><div class="desfile">${[foto('windy'),foto('scarf'),ventana('kitchen','grandma'),foto('pumpkin'),foto('Christmas tree')].join('')}</div><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">Let’s go!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div></main>`},
 map(){const I=ISLAS,f=I.find(k=>!S.hechas.includes(k)),t=S.hechas.includes('live');app.innerHTML=`<header id="bar"><h2>Choose a programme!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${I.map(k=>{const e=EST[k];return `<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}"><span class="puerta">${e.p()}</span><b>${e.s}</b>${S.hechas.includes(k)?`<span class="ok">${svg(star(100,106,92),'pic')}</span>`:''}</button>`}).join('')}<div class="pie"><button class="go ${!f&&!t?'late':''}" data-a="viaje">${svg(una1('camera',0,0,200),'i')}<span>The live quiz</span></button><button class="go cof ${t?'late':''}" data-a="fie">${svg(una1('spot',0,0,200),'i')}<span>The big live show</span></button></div></main>`},
 est(){ronda()},
 // the words of the room: every picture is dark until somebody touches it
 tour(){const e=EST[S.est];app.innerHTML=barra(e.n)+`<main id="tour" style="--n:${[5,6].includes(e.tour.length)?3:4};--h:${e.tour.length>8?3:2}"><section id="der">${e.tour.map((x,i)=>`<button class="car osc " data-t="${i}" aria-label="Picture ${i+1}">${x.p}<span>${x.t}</span></button>`).join('')}</section><div class="btns"><button class="go ver" data-a="empieza">Play!</button></div></main>`},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`,q=s=>s.replace("'",'’'),f=t=>b(foto(t),t,n(t));
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('The weather',[...WEA.map(w=>b(foto(w),q(T(hace(w))),hace(w))),...DOS.map(d=>b(juntos(...d),q(T(hace2(d))),hace2(d)))])}${z('Seasons',SEAS.map(w=>b(foto(w),q(T(hace(w))),hace(w))))}${z('Simon says…',BOD.map(w=>b(foto(w),`Touch your ${w}!`,n(`Touch your ${w}!`))))}${z('Clothes',CLO.map(w=>b(foto(w),q(T(ese(w))),ese(w))))}${z('I’m wearing… I’m not wearing…',CLO.slice(0,4).flatMap((w,i)=>[1,0].map(s=>{const v=i%2?'m':'f',k=(s?llevo:nollevo)(v,w);return b(viste(NINO[v][0],[[w,s]]),q(T(k)),k)})))}${z('…because it’s cold',Object.keys(WHY).map((w,i)=>{const k=porq(i%2?'m':'f',w);return b(razon(w,WHY[w]==='sunny'?'sun':WHY[w]),q(T(k)),k)}))}${z('Put on… Take off…',CLO.slice(8).flatMap(w=>[b(pon('girl',w,1),T(ponte(w)),ponte(w)),b(pon('boy',w,0),T(quita(w)),quita(w))]))}${z('Home',HOM.map(w=>b(foto(w),q(T(ese(w))),ese(w))))}${z('She’s in the… He’s on the…',SITIOS.map((l,i)=>{const p=FAM[i%8],k=esta(i%2?'m':'f',p,l);return b(lugar(p,l),q(T(k)),k)}))}${z('Halloween',HAL.map(w=>b(foto(w),q(T(ese(w))),ese(w))))}${z('Let’s make a Halloween surprise!',PASOH.map(f))}${z('Christmas',XMA.map(w=>b(foto(w),q(T(ese(w))),ese(w))))}${z('Let’s make a Christmas cracker!',PASOX.map(f))}${z('What do we say?',[b(foto('welcome'),'Welcome!','f|Welcome!'),b(foto('door'),'Trick or treat!','f|Trick or treat!'),b(foto('pumpkin'),'Happy Halloween!','m|Happy Halloween!'),b(foto('Father Christmas'),'Merry Christmas!','m|Merry Christmas!')])}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). We changed the colours of some of them, and put some of them together. The Christmas cracker, the microphones of the teams and the scenes are our own drawings. Song: “We Wish You a Merry Christmas”, traditional. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Play a programme first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}${/^(sound|fiesta|sami|kerala|reuse|suitcase|welcome|trick|carol|surprise|kind|\d)$/.test(x.split(':')[1])?'':': '+x.split(':')[1]}`:x))].join(' · ')}</p>`:''}<p class="nota"><button data-a="cero">New game (delete stars and results)</button></p></main>`},
fie(){gala()}};
const ISLAS=['weather','fashion','windows','halloween','xmas'];
const tipoTop=x=>x.split(':')[2]||x.split(':')[0];
function pinta(v){if(v)S.v=v;Q=null;calla();escena(S.v==='est'||S.v==='tour'?S.est:S.v==='fie'?'show':'home');V[S.v]();guarda()}

// ---------- rounds ----------
function empieza(k){S.est=k;S.i=0;const total=k==='live'?viaje():S.eq*S.tur,j=k==='live'?mezclaViaje(total):EST[k].j;let L=[];while(L.length<total)L=L.concat(L.length?mez(j):j);
 // short trip: keep the order but choose different rounds
 if(k!=='live'&&total<j.length){const s=new Set(mez(j).slice(0,total));L=j.filter(x=>s.has(x))}
 S.cola=L.slice(0,total);S.hung=[];pinta('est')}
// turns of the trip: the same for every team, and about eight in all
const viaje=()=>S.eq*Math.max(S.tur,[0,8,4,3,2][S.eq]);
// the quiz mixes the five programmes. Two of its rounds are of the kind that was difficult in the programmes
function mezclaViaje(total){const j=[...EST.live.j],d=[...new Set(S.dif.map(x=>x.split(':')[0]))].filter(x=>J[x]&&!j.includes(x));mez(d).slice(0,2).forEach((x,i)=>j[i?7:4]=x);while(j.length<total)j.push(una(['noticia','parte','mezcla','fiesta','porque']));return j.slice(0,Math.max(total,j.length))}
function entra(k){S.est=k;pinta('tour');di([n(EST[k].n+'!'),n('Touch the pictures!')])}
function ronda(){const eq=S.i%S.eq;Q=J[S.cola[S.i]]();Object.assign(Q,{eq,k:0,mal:0,errT:0});
 app.innerHTML=barra(EST[S.est].n,eq,`<button data-a="pal" aria-pressed="${!!S.pal}">Words</button>`)+`<main id="sta" class="w-${S.est}"><section id="izq"></section><section id="der"></section><div id="via"></div></main>`;
 mueve();paso([...(S.est==='live'&&!S.i?[n("We're on air!")]:[]),...(S.eq>1?[avisa(TEAM[EQ[eq]].n)]:[])]).catch(()=>{})}
function mueve(){const v=$('#via');if(v)v.innerHTML=riel()}
const orden=()=>Q.tipo?Q:Q.steps[Q.k];
function izq(txt){const o=orden();$('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="oir" aria-label="Listen">${ico('oir','')}</button><button data-a="len" aria-label="Listen slowly">${ico('len','')}</button></div>${S.pal||txt?`<p>${txt||o.txt.replace(/'/g,'’')}</p>`:''}</div><div class="esc">${Q.side(Q.k)}</div>`;$('#sta').classList.toggle('gr',!!Q.grande)}
async function paso(antes=[]){const q=Q,o=orden();izq();q.libre=true;const d=$('#der');d.className='';
 const pre=[...antes,...(q.k||!q.intro?[]:q.intro)];
 if(q.mira&&!q.visto){d.style.setProperty('--n',1);d.innerHTML=`<div class="full mira">${q.mira.html||pared(q.mira.muro)}<div class="btns"><button class="go" data-a="luces">Close your eyes!</button></div></div>`;di([...antes,...q.mira.say]);return}
 if(q.tipo==='busca'){d.style.setProperty('--n',1);d.innerHTML=jardin(q.L);di([...antes,...q.say]);return}
 if(q.tipo==='pares'){d.style.setProperty('--n',3);q.ab=[];q.ok=[];q.n=0;d.innerHTML=q.L.map((x,i)=>`<button class="car tapa" data-f="${i}" aria-label="Picture ${i+1}"><span class="dor">${moneda()}</span></button>`).join('')} else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.musica&&!q.visto?`<div class="pared baile">${pic('dance')+foto('pumpkin')}</div><div class="btns" id="bt"><button class="go" data-a="musica">Music!</button></div>`:q.canta&&!q.visto?`${karaoke()}<div class="btns" id="bt"><button class="go" data-a="canta">Music!</button><button class="go otra" data-a="tras">Next</button></div>`:q.tira&&!q.visto?`<div class="petar">${petardo(0)}</div><div class="btns" id="bt"><button class="go" data-a="tira">Pull!</button></div>`:dilo0(q)}</div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=(o.arriba||'')+c.map((x,i)=>`<button class="car${x.mar?' mar':''}" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('');if(o.arriba)d.className='uno muro3';
  if(o.pond)d.className='pond';}
 const sale=[...pre,...o.say];if(o.voz||o.lee){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const dilo0=q=>`${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div>`,dilo=q=>`<div class="full">${dilo0(q)}</div>`;
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(q.mira&&!q.visto){di(q.mira.say,vel);return}if(await di(o.say,vel)&&(o.voz||o.lee)&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(o.orden){const hay=document.querySelectorAll('#der .si').length;if(c.n!==hay){q.mal++;uy();b.classList.add('mueve');setTimeout(()=>b.classList.remove('mueve'),600);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>x.classList.toggle('pista',o.cards[j].n===hay));di([n('Try again!'),...(o.sec?o.say.slice(1):[o.say[hay+1]])]);return}b.insertAdjacentHTML('beforeend',`<em>${hay+1}</em>`)}
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;if(o.pond&&S.son)estalla();else bien();if(c.r)b.innerHTML=c.r;if(q.libre2){q.dicho=c;q.lema=c.t;q.fin=c.say}
  if(o.todas&&o.cards.some((x,j)=>x.ok&&!document.querySelector(`[data-c="${j}"]`).disabled)){di(c.say);return}
  q.libre=false;document.querySelectorAll('.car').forEach(x=>{x.disabled=true;if(!x.classList.contains('si'))x.classList.add('no')});
  if(++q.k<q.steps.length){$('#izq .esc').innerHTML=q.side(q.k);await di([una([n('Great!'),n('Good job!')])]);await espera(300);if(q===Q){q.errT+=q.mal;q.mal=0;paso()}return}
  q.k--;$('#izq .esc').innerHTML=q.side(q.k+1);await espera(500);if(q!==Q)return;q.k++;final(q)}
 else{b.classList.add('no');b.disabled=true;q.mal++;uy();if(c.r)b.innerHTML=c.r;if(q.grande)$('#izq .esc').innerHTML=q.side(q.k);if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>o.cards[j].ok&&!x.disabled&&x.classList.add('pista'));
  await di([...c.say,n('Try again!'),...o.say])}}
// pairs: two cards at a time; the name is heard every time a card opens
async function abre2(b,i){const q=Q;if(!q.libre||q.ab.includes(i)||q.ok.includes(i))return;q.ab.push(i);b.classList.remove('tapa');b.innerHTML=foto(q.L[i]);nota(520,0,.12);
 if(q.ab.length<2){di([ese(q.L[i])]);return}
 q.libre=false;const [x,y]=q.ab,igual=q.L[x]===q.L[y],B=k=>document.querySelector(`[data-f="${k}"]`);await di([ese(q.L[i])]);if(q!==Q)return;q.ab=[];
 if(igual){q.ok.push(x,y);[x,y].forEach(k=>{B(k).classList.add('si');B(k).disabled=true});bien();await di([n("It's a pair!")]);if(q!==Q)return;if(q.ok.length===6){q.mal=q.n>6?2:q.n>3?1:0;await espera(300);if(q===Q&&!q.fin2)final(q);return}}
 else{q.n++;await espera(500);if(q!==Q)return;[x,y].forEach(k=>{B(k).classList.add('tapa');B(k).innerHTML=`<span class="dor">${moneda()}</span>`})}
 q.libre=true}
// the Halloween garden: touch the things behind the plants
async function halla(b,i){const q=Q,x=q.L[i];if(!q.libre||q.fin2||x.ya)return;
 if(!x.ok){q.mal++;uy();b.classList.add('mueve','mal');b.disabled=true;if(q.mal>=2)document.querySelectorAll('.hue').forEach(h=>h.classList.toggle('pista',!!q.L[+h.dataset.h].ok));di([ese(x.k),n('Try again!'),...q.say]);return}
 x.ya=1;q.hall.push(x.k);b.remove();bien();$('#izq .esc').innerHTML=q.side();
 if(q.hall.length<q.need){di([num(q.hall.length)]);return}
 q.libre=false;await di(q.need>1?[num(q.need)]:[]);await espera(400);if(q===Q)final(q)}
// the end of a round: stars, the sentence to say together, and the teacher decides when to go on
function final(q,k){const e=q.errT+q.mal,s=k||(e?e>1?1:2:3);S.pts[q.eq]+=s;
 for(const t of [q.top,q.tb])if(t){const a=S.st[t]=S.st[t]||[0,0];a[1]++;if(s===3)a[0]++}
 const id=S.cola[S.i]+':'+q.id+':'+q.top;S.dif=S.dif.filter(x=>x!==id);if(s<3)S.dif.push(id);q.ya&&q.ya();S.hung.push({eq:q.eq,k:q.th});S.i++;q.fin2=true;guarda();
 const foto=q.foto?q.foto():q.p||(q.steps&&!q.steps[0].todas&&!q.steps[0].voz&&!q.steps[0].cards[0].mar?q.steps[q.steps.length-1].cards.find(c=>c.ok).p:q.side(1));
 const m=$('.cont');if(m)m.outerHTML=marca(q.eq);mueve();
 $('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="fin" aria-label="Listen">${ico('oir','')}</button><button data-a="finl" aria-label="Listen slowly">${ico('len','')}</button></div><p>Say it together!</p></div><div class="esc">${ficha(EQ[q.eq],'pic')}</div>`;
 const d=$('#der');d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full bien">${estr(s)}${foto}<div class="lema">${q.lema.replace(/'/g,'’')}</div><button class="go ver" data-a="next">Next</button></div>`;
 di([una(['Well done!','Good job!','Great!','Fantastic!']).replace(/^/,'n|'),...q.fin])}
function sigue(){if(S.i<S.cola.length){ronda();return}const k=S.est;if(k==='live'){if(!S.hechas.includes(k))S.hechas.push(k);S.est=null;nuevoCs();pinta('fie');aplauso();di([n('Well done!'),n('The big live show!'),...pideC()]);return}
 const ya=S.hechas.includes(k);if(!ya)S.hechas.push(k);S.est=null;pinta('map');bien();di([n('Well done!'),...(ya?[]:[n("You've got a star!")]),ISLAS.every(x=>S.hechas.includes(x))?n("Let's go to the live quiz!"):n('Choose a programme!')])}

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

// ---------- the Christmas song (traditional), without a voice: the words light up when it is time to sing them ----------
const LETRA=['We wish you a Merry Christmas,','We wish you a Merry Christmas,','We wish you a Merry Christmas','and a Happy New Year!'];
// midi note, beats, line, word
const MEL=[[62,1,0,0],[67,1,0,1],[67,.5,0,2],[69,.5,0,3],[67,.5,0,4],[66,.5,0,4],[64,1,0,5],[64,1,0,5],[64,1,1,0],[69,1,1,1],[69,.5,1,2],[71,.5,1,3],[69,.5,1,4],[67,.5,1,4],[66,1,1,5],[62,1,1,5],[62,1,2,0],[71,1,2,1],[71,.5,2,2],[72,.5,2,3],[71,.5,2,4],[69,.5,2,4],[67,1,2,5],[64,1,2,5],[62,.5,3,0],[62,.5,3,1],[64,1,3,2],[69,1,3,2],[66,1,3,3],[67,2,3,4]],BAJO=[43,48,45,50,47,40,45,43];
const karaoke=()=>`<div class="hoja kar">${LETRA.map((l,i)=>`<p>${l.split(' ').map((w,j)=>`<span data-w="${i}.${j}">${w}</span>`).join(' ')}</p>`).join('')}</div>`;
function canta(alFin,veces=2){para();const g=abreAc(),b=.5,c=cinta={g,fin:false},M=[];let t=ac.currentTime+.2;for(let q=0;q<veces;q++){let u=t;MEL.forEach(([m,d,l,w])=>{toca1(g,'piano',m+12,u,d*b);M.push([u,l,w]);u+=d*b});BAJO.forEach((m,i)=>{const a=t+(1+i*3)*b;toca1(g,'bass',m,a,b*1.4);for(const k of [1,2])if(a+k*b<u)toca1(g,'maracas',m+24,a+k*b,b*.5,.6)});t=u+b*.5}
 const marcaW=k=>document.querySelectorAll('.kar span').forEach(e=>{const [l,w]=e.dataset.w.split('.').map(Number);e.classList.toggle('on',k>=0&&M[k][1]===l&&M[k][2]===w);e.classList.toggle('ya',k>=0&&(l<M[k][1]||l===M[k][1]&&w<M[k][2]))});
 c.para=()=>marcaW(-1);c.raf=setInterval(()=>{if(cinta!==c)return;const a=ac.currentTime;let k=-1;M.forEach((x,i)=>{if(x[0]<=a)k=i});marcaW(k);if(a>t){clearInterval(c.raf);cinta=null;marcaW(-1);alFin()}},50)}

// ---------- the big live show: say words to turn on the spotlights, make a TV report with sentences of the whole term, and present it ----------
const LUZ={weather:{t:'weather',L:[...WEA,...SEAS]},fashion:{t:'clothes',L:CLO},windows:{t:'home',L:HOM},halloween:{t:'Halloween',L:HAL},xmas:{t:'Christmas',L:XMA}},NL=ISLAS.length,PASOS=['luces','carta','fin'],PN=['Turn on the lights','Make your TV report','Our show'];
const nuevoCs=()=>S.cs={fase:'luces',ab:[],q:null,ay:0,eq:0,d:{},cartas:[],cobrado:0};
const turno=()=>{const c=S.cs;return c.fase==='carta'?c.eq:c.ab.length%S.eq};
const vozE=i=>i%2?'m':'f',dicen=(d,i)=>{const v=vozE(i);return [d.e&&hace(d.e,v),d.t&&hace(d.t,v),d.r&&(WHY[d.r]?porq(v,d.r):llevo(v,d.r)),d.f&&soy(v,d.f),d.l&&esta(v,d.f,d.l),d.h&&`${v}|${d.h}`]};
// clothes that are good for the season and the weather
const buena=d=>d.e==='winter'||d.e!=='summer'&&d.t!=='sunny'?['coat','jumper','gloves','scarf']:['shorts','T-shirt','dress',d.t==='sunny'?'sunglasses':'hat'];
const HUECO=['It’s ____.','It’s ____.','I’m wearing ____.','This is my ____.','She’s / He’s ____.','Happy… / Merry…'];
// the report of a team is a television screen: pictures at the left and sentences at the right; what is not chosen yet is a gap
const tarjeta=(d,i,mini)=>{const L=dicen(d,i),k=L.findIndex(x=>!x),v=vozE(i);return `<div class="tarj ${mini?'mini':''}" style="--c:${TEAM[EQ[i]].c}"><div class="fos">${[d.t?clima(d.e,d.t):d.e?foto(d.e):vacio(),d.r?viste(NINO[v][i>1?1:0],[[d.r,1]]):vacio(),d.l?lugar(d.f,d.l):d.f?ret(d.f):vacio(),d.h?foto(PARTY[d.h]):vacio()].join('')}</div><ul>${L.map((x,j)=>`<li class="${x?'':'hue0'} ${j===k?'ya':''}">${x?T(x).replace(/'/g,'’'):j===4&&d.f?el(d.f)+'’s ____.':HUECO[j]}</li>`).join('')}</ul></div>`};
const PARTY={'Happy Halloween!':'pumpkin','Merry Christmas!':'Christmas tree'};
const FASE=d=>!d.e?['e','Choose a season!',SEAS,2,foto]:!d.t?['t','Choose the weather!',WEA,2,foto]:!d.r?['r','Choose your clothes!',buena(d),2,foto]:!d.f?['f','Choose a person.',FAM,4,foto]:!d.l?['l','Choose a place!',SITIOS,4,x=>lugar(d.f,x)]:!d.h?['h','Choose a party!',Object.keys(PARTY),2,x=>foto(PARTY[x])]:null;
function gala(){const c=S.cs,ed=c.fase==='luces'||c.fase==='carta',pn=PASOS.indexOf(c.fase);app.innerHTML=barra('The big live show',ed?turno():-1)+`<main id="can" class="k-${c.fase}"><ol class="pasos">${PN.map((x,i)=>`<li class="${i<pn?'ok':i===pn?'ya':''}">${x}</li>`).join('')}</ol></main>`;
 const m=$('#can'),t=EQ[turno()],N=S.eq>1?TEAM[t].n+' team, ':'',may=x=>N?N+x[0].toLowerCase()+x.slice(1):x,pon=h=>m.insertAdjacentHTML('beforeend',h),cab=(p,b='')=>`<div class="pide">${ed?ficha(t,''):''}<p>${p}</p>${b?`<b>${b}</b>`:''}</div>`;
 if(c.fase==='luces'&&c.ab.length>=NL)pon(cab('The lights are on!')+`<div class="abre">${focos(NL)}</div><div class="btns"><button class="go ver late" data-s="cartas">Make your TV report</button></div>`);
 else if(c.fase==='luces'&&!c.q)pon(cab(may('Turn on a light!'),`${c.ab.length} of ${NL}`)+`<div class="pla cie"><section class="arcaS">${focos(c.ab.length)}</section><div class="ops" style="--n:3">${ISLAS.map(k=>`<button class="car lk" data-s="luz:${k}" ${c.ab.includes(k)?'disabled':''}>${EST[k].p()}<span>${EST[k].s}</span></button>`).join('')}</div></div>`);
 else if(c.fase==='luces')pon(cab(may(`Say three ${LUZ[c.q].t} words!`))+`<div class="${c.ay?'ops ayu':'abre'}" style="--n:4">${c.ay?LUZ[c.q].L.map(w=>`<button class="car" data-di="${ese(w)}" aria-label="Picture">${foto(w)}</button>`).join(''):svg(R(0,0,200,200,18,'#0d4350',NS)+una1('spot',16,16,168),'pic')}</div><div class="btns"><button class="go ver" data-s="dicho">We said them!</button><button class="go otra" data-s="ayuda">${c.ay?'Close the pictures':'Help! Show the pictures'}</button><button class="go otra" data-s="oye">Listen</button></div>`);
 else if(c.fase==='carta'){const F=FASE(c.d);pon(cab(F?may(F[1]):may('Tell us your report!'),F?`${Object.keys(c.d).length+1} of 6`:'<i class="aire">On air</i>')+(F?`<div class="pla car5"><section class="hoja">${tarjeta(c.d,c.eq)}</section><div class="ops o${F[2].length}" style="--n:${F[3]}">${F[2].map(x=>`<button class="car" data-s="pon:${x}">${F[4](x)}<span>${x}</span></button>`).join('')}</div></div>`:`<section class="hoja lleva">${tarjeta(c.d,c.eq)}</section><div class="btns"><button class="go ver" data-s="contado">We said it!</button><button class="go otra" data-s="lee">Listen</button><button class="go otra" data-s="borra">Change the report</button></div>`))}
 else if(c.fase==='canto')pon(cab('Let’s sing together!')+karaoke()+`<div class="btns" id="bt"><button class="go" data-s="canta">Music!</button><button class="go otra" data-s="vuelve">Back to our show</button></div>`);
 else pon(`<div class="conf">${Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;--c:${['#ff5a6e','#ffd34d','#3fc48a','#4aa8ff','#ff8f3f','#c77bff'][i%6]};animation-delay:${-(i*.73%7).toFixed(1)}s"></i>`).join('')}</div><div class="teso">${svg(star(100,106,92),'pic')}<h3>What a great show!</h3></div><div class="gal g${c.cartas.length}">${c.cartas.map((x,i)=>`<button class="tb" data-s="lee:${i}" aria-label="Listen to report ${i+1}">${tarjeta(x.d,x.eq,1)}</button>`).join('')}</div><div class="btns"><button class="go" data-s="acanto">Sing a Christmas song</button><button class="go ver" data-a="map">Back to the programmes</button><button class="go otra" data-s="otras">New reports</button></div>`)}
const pideC=()=>{const c=S.cs,av=S.eq>1&&c.fase!=='fin'?[avisa(TEAM[EQ[turno()]].n)]:[];return c.fase==='luces'?c.ab.length>=NL?[n('The lights are on!')]:c.q?[n(`Say three ${LUZ[c.q].t} words!`)]:[...(c.ab.length?[]:[n('Turn on the lights!')]),...av]:c.fase==='carta'?FASE(c.d)?[...(c.d.e?[]:av),n(FASE(c.d)[1])]:[n("We're on air!"),n('Tell us your report!')]:[]};
const va=(f,antes=[])=>{S.cs.fase=f;pinta('fie');di([...antes,...pideC()])};
function llave(s){const c=S.cs,i=s.indexOf(':'),k=i<0?s:s.slice(0,i),x=i<0?'':s.slice(i+1);
 if(k==='luz'){c.q=x;c.ay=0;va('luces')}
 else if(k==='ayuda'){c.ay=c.ay?0:1;c.con=1;va('luces')}
 else if(k==='oye')di(pideC());
 // three stars for the words without help, two with the pictures
 else if(k==='dicho'){S.pts[turno()]+=c.con?2:3;c.ab.push(c.q);c.q=null;c.ay=c.con=0;bien();if(c.ab.length>=NL)aplauso();va('luces',[n(una(['Great!','Good job!','Fantastic!']))])}
 else if(k==='cartas'){c.eq=0;c.d={};va('carta',[n('Make your TV report!')])}
 else if(k==='pon'){const F=FASE(c.d);if(!F)return;c.d[F[0]]=x;bien();const L=dicen(c.d,c.eq);va('carta',[L.filter(Boolean).pop()])}
 else if(k==='lee')di(dicen(x===''?c.d:c.cartas[+x].d,x===''?c.eq:c.cartas[+x].eq));
 else if(k==='borra'){c.d={};va('carta')}
 else if(k==='contado'){S.pts[c.eq]+=3;c.cartas.push({d:c.d,eq:c.eq});c.d={};c.eq++;bien();
  if(c.eq<S.eq)va('carta',[n('Fantastic!')]);else{c.eq=0;if(!S.hechas.includes('fie'))S.hechas.push('fie');c.fase='fin';pinta('fie');aplauso();brilla();di([n('What a great show!'),n('Goodbye! See you soon!')])}}
 else if(k==='acanto'){c.fase='canto';pinta('fie');di([n('Sing with the music!')])}
 else if(k==='canta'){if(cinta)return;calla();canta(()=>{aplauso();di([n('Merry Christmas!')])})}
 else if(k==='vuelve'){c.fase='fin';pinta('fie')}
 else if(k==='otras'){c.cartas=[];c.eq=0;c.d={};va('carta',[n('Make your TV report!')])}
 guarda()}
const reposo=()=>{};

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome to Star TV!'),n('Hello again!'),n('Choose a programme!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;reposo();pinta(S.v==='est'&&S.i<S.cola.length?'est':S.v==='fie'&&S.cs?'fie':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 viaje(){empieza('live')},
 fie(){if(!S.cs||['fin','canto'].includes(S.cs.fase))nuevoCs();reposo();pinta('fie');di([n('The big live show!'),...pideC()])},
 musica(){const q=Q;if(q.visto||cinta)return;$('#bt').innerHTML='';calla();$('.baile').classList.add('ya');baila(async()=>{if(q!==Q)return;q.visto=1;q.txt='Freeze! '+T(q.luego);q.say=[q.luego];izq();$('#der').innerHTML=dilo(q);await di([n('Freeze!'),q.luego])})},
 // the song of the round: play it, or go on without it
 canta(){const q=Q;if(q.visto||cinta)return;calla();$('[data-a=canta]').disabled=true;canta(()=>{if(q===Q){aplauso();A.tras()}})},
 async tras(){const q=Q;if(q.visto)return;calla();q.visto=1;q.txt=T(q.luego);q.say=[q.luego];izq();$('#der').innerHTML=dilo(q);await di([q.luego])},
 // the cracker opens without a bang: some children do not like loud noises
 async tira(){const q=Q;if(q.visto)return;q.visto=1;$('#bt').innerHTML='';calla();const p=$('.petar');p.classList.add('ya');await di([n('Pull the cracker! One, two, three!')]);if(q!==Q)return;p.classList.remove('ya');p.innerHTML=q.p;bien();q.txt=T(q.luego);q.say=[q.luego];await espera(700);if(q!==Q)return;izq();$('#der').innerHTML=dilo(q);di([q.luego])},
 empieza(){empieza(S.est)},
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
 else if(d.s)llave(d.s,b);
 else if(d.di)di([d.di]);});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);reposo();if(S.v==='fie'&&!S.cs)S.v='map';pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length||s.cs)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
