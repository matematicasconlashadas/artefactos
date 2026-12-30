'use strict';
const KEY='hello-express-1',$=s=>document.querySelector(s),app=$('#app');
const nuevo=()=>({v:'ini',eq:2,tur:3,pal:0,son:1,est:null,i:0,cola:[],pts:[0,0,0,0],hechas:[],st:{},dif:[],uso:{},ult:{},arbol:[],crk:[]});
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
// Jingle Bells (James Pierpont, 1857, public domain)
const jingle=()=>{let t=0;[[330,1],[330,1],[330,2],[330,1],[330,1],[330,2],[330,1],[392,1],[262,1.5],[294,.5],[330,4]].forEach(([f,d])=>{nota(f*2,t,d*.24+.15,.08);t+=d*.24})};

// ---------- pieces ----------
const IC={oir:P('M40 78H70L112 40V160L70 122H40Z',INK)+P('M134 74Q152 100 134 126M156 54Q188 100 156 146','none','stroke-width="12"'),
 len:P('M44 132Q40 72 98 70Q152 70 154 132Z','#35a853')+C(170,104,20,'#8fd694')+C(176,98,4,INK)+P('M58 134V154M138 134V154','none','stroke-width="16"')+P('M72 132L86 74M124 132L112 74','none','stroke-width="5"'),
 mapa:P('M24 170H176M40 170V92L100 40L160 92V170M84 170V120H116V170','#ffd02e','stroke="#fff" stroke-width="12"'),
 lib:P('M100 50Q60 26 20 44V156Q60 140 100 162Q140 140 180 156V44Q140 26 100 50ZM100 50V162','none','stroke-width="13" stroke="currentColor"'),
 bar:P('M30 170H176M52 166V110M100 166V50M148 166V84','none','stroke-width="22" stroke="currentColor"')};
const ico=(k,c='i')=>svg(IC[k],c),est3=svg(star(100,106,90),'i'),est4=svg(star(100,106,90,'#fff'),'i');
const tren=(ya=-1)=>`<div class="tren">${eqs().map((t,i)=>vagon(t).replace('class="vag"',`class="vag${i===ya?' ya':''}"`)).reverse().join('')}${maquina()}</div>`;
const marca=ya=>`<div class="cont">${eqs().map((t,i)=>`<span class="${i===ya?'ya':''}" style="--c:${TEAM[t].c};--f:${t==='yellow'?INK:'#fff'}">${t==='yellow'?est4:est3}${S.pts[i]}</span>`).join('')}</div>`;
const barra=(t,ya=-1,mas='')=>`<header id="bar"><h2>${t}</h2>${marca(ya)}${mas}<button data-a="map">${ico('mapa')}<span>Stations</span></button></header>`;
const estr=k=>`<div class="stars">${star3(k)}</div>`,star3=k=>[1,2,3].map(i=>svg(star(100,106,88,i<=k?'#ffd02e':'#ffffff55'))).join('');

// ---------- screens ----------
const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const V={
 ini(){app.innerHTML=`<main id="ini"><h1>Hello Express</h1><div class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Turns for each team</b>${seg('tur',[[2,'2'],[3,'3'],[4,'4']])}<b>Words on the screen</b>${seg('pal',[[0,'After the answer'],[1,'Always']])}<b>Music and sounds</b>${seg('son',[[1,'On'],[0,'Off']])}<div class="fila"><button class="go" data-a="go">All aboard!</button>${av?'<button data-a="sigue">Keep playing</button>':''}<button data-a="dic">Picture words</button></div></div>${tren()}</main>`},
 map(){const f=Object.keys(EST).find(k=>!S.hechas.includes(k));app.innerHTML=`<header id="bar"><h2>Choose a station!</h2>${marca()}<button data-a="dic">${ico('lib')}<span>Picture words</span></button><button data-a="res">${ico('bar')}<span>Our learning</span></button><button data-a="ini">${ico('mapa')}<span>Start</span></button></header><main id="map">${Object.entries(EST).map(([k,e])=>`<button class="est ${k===f?'next':''}" style="--k:${e.k}" data-est="${k}">${e.p()}<b>${e.n}</b>${S.hechas.includes(k)?svg(C(100,100,90,'#fff')+star(100,106,74),'ok'):''}</button>`).join('')}<div class="pie">${f?'':'<button class="go" data-a="fie">Christmas party!</button>'}${tren()}</div></main>`},
 est(){ronda()},
 dic(){const b=(p,t,k)=>`<button data-di="${k}">${p}${t}</button>`,z=(t,L)=>`<h3>${t}</h3><div class="dic">${L.join('')}</div>`;
  app.innerHTML=barra('Picture words')+`<main id="pag">${z('Numbers',NUM.map((w,i)=>b(num(i+1),w,n(cap(w)+'.'))))}${z('Colours',COL.map(w=>b(globo(w,1),w,n(cap(w)+'.'))))}${z('Teacher says',Object.keys(ACT).map(w=>b(accion(w,'fox'),w,n(w))))}${z('Toys',TOY.map(w=>b(toy(w),w,n(`It's a ${w}.`))))}${z('Big, small, new, old',ADJ.map((a,i)=>b(toy(i<2?'ball':'car',a),`${an(a)} ${i<2?'ball':'car'}`,n(`It's ${an(a)} ${i<2?'ball':'car'}.`))))}${z('Feelings',[...EMO,...BOD].map((w,i)=>b(friend(AMI[i%5][1],w),`I’m ${w}.`,AMI[i%5][0]+`|I'm ${w}.`)))}${z('Stay calm',Object.keys(TRUC).map(w=>b(TRUC[w](),w,n(w))))}${z('Christmas',XMW.map(w=>b(nav(w),w,n(w==='Father Christmas'||w==='Christmas tree'?w+'.':cap(w)+'.'))))}<p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). Some colours were changed for this game. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 res(){const f=Object.entries(TOP).filter(([k])=>S.st[k]);
  app.innerHTML=barra('Our learning')+`<main id="pag">${f.length?`<h3>Right the first time</h3><div class="res">${f.map(([k,t])=>{const [a,b]=S.st[k];return `<div><span>${t}</span><span>${a} of ${b}</span><i style="--v:${a/b*100}%"></i></div>`}).join('')}</div>`:'<h3>Play a station first!</h3>'}${S.dif.length?`<h3>Let’s practise again</h3><p>${[...new Set(S.dif.map(x=>TOP[tipoTop(x)]?`${TOP[tipoTop(x)]}: ${x.split(':')[1].replace(/\.$/,'')}`:x))].join(' · ')}</p>`:''}<p class="nota"><button data-a="cero">New trip (delete stars and results)</button></p></main>`},
 fie(){const todo=S.crk.length>=S.eq;app.innerHTML=barra('Christmas party!')+`<main id="fie"><div class="nev">${Array.from({length:26},(_,i)=>`<i style="left:${i*3.9}%;animation-duration:${6+i%5*1.7}s;animation-delay:-${i*1.3}s"></i>`).join('')}</div>${arbol(S.arbol.length?S.arbol:[{w:'bell'},{w:'star'},{w:'present'}])}<div class="crk">${todo?`<div class="fin"><h2>Merry Christmas, everyone!</h2><div class="lema">${S.pts.slice(0,S.eq).reduce((a,b)=>a+b,0)} stars!</div>${tren()}<div class="btns"><button data-a="res">Our learning</button></div></div>`:eqs().map((t,i)=>`<button data-crk="${i}" style="--c:${TEAM[t].c};--f:${t==='yellow'?INK:'#fff'}" ${S.crk.includes(i)?'disabled':''}>${S.crk.includes(i)?mini3(t)+`<span>${S.pts[i]} stars!</span>`:cracker(t)+`<span>${TEAM[t].n} team</span>`}</button>`).join('')}</div></main>`}};
const tipoTop=x=>x.split(':')[2]||x.split(':')[0];
const cracker=t=>svg(P('M10 30L64 50V90L10 110L24 70ZM290 30L236 50V90L290 110L276 70Z','#ffd02e')+R(58,38,184,64,14,'#fff')+star(150,71,24)+P('M92 40V100M208 40V100','none',`stroke="${TEAM[t].c}" stroke-width="12"`),'','0 0 300 140');
const mini3=t=>svg(mini(TEAM[t].sp,22,26,.78)+P('M56 60L66 14L84 40L100 8L116 40L134 14L144 60Z','#ffd02e'),'');
function pinta(v){if(v)S.v=v;Q=null;calla();escena(S.v==='est'?S.est:S.v==='fie'?'xmas':'home');V[S.v]();guarda()}

// ---------- rounds ----------
function empieza(k){S.est=k;S.i=0;const total=S.eq*S.tur,j=EST[k].j;let L=[];while(L.length<total)L=L.concat(L.length?mez(j):j);
 // short trip: keep the order but choose different rounds
 if(total<j.length){const s=new Set(mez(j).slice(0,total));L=j.filter(x=>s.has(x))}
 S.cola=L.slice(0,total);pinta('est')}
function ronda(){const eq=S.i%S.eq;Q=J[S.cola[S.i]]();Object.assign(Q,{eq,k:0,mal:0,errT:0});
 app.innerHTML=barra(EST[S.est].n,eq,`<button data-a="pal" aria-pressed="${!!S.pal}">Words</button>`)+`<main id="sta" class="w-${S.est}"><section id="izq"></section><section id="der"></section><div id="via">${tren(eq)}</div></main>`;
 {const t=$('#via .tren');t.style.transition='none';mueve();t.offsetWidth;t.style.transition=''}paso(S.eq>1?[avisa(TEAM[EQ[eq]].n)]:[]).catch(()=>{})}
function mueve(){const t=$('#via .tren'),v=$('#via');if(!t)return;const f=S.i/S.cola.length;t.style.left=Math.max(0,(v.clientWidth-t.offsetWidth-10)*f)+'px'}
addEventListener('resize',()=>S.v==='est'&&mueve());
const orden=()=>Q.tipo?Q:Q.steps[Q.k];
function izq(txt){const o=orden();$('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="oir" aria-label="Listen">${ico('oir','')}</button><button data-a="len" aria-label="Listen slowly">${ico('len','')}</button></div>${S.pal||txt?`<p>${txt||o.txt.replace(/'/g,'’')}</p>`:''}</div><div class="esc">${Q.side(Q.k)}</div>`}
async function paso(antes=[]){const q=Q,o=orden();izq();q.libre=true;const d=$('#der');d.className='';
 const pre=[...antes,...(q.k||!q.intro?[]:q.intro)];
 if(q.tipo==='count'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full"><div class="monton">${Array.from({length:10},(_,i)=>`<button data-m="${i}" aria-pressed="false" aria-label="${i+1}">${q.it()}</button>`).join('')}</div><button class="go ver" data-a="cuenta">Ready!</button></div>`;q.on=[]}
 else if(q.tipo==='dice'){d.style.setProperty('--n',1);d.innerHTML=`<div class="full">${q.p}<div class="btns" id="bt"><button class="go" data-a="check">Say it! Then listen</button></div></div>`}
 else{const c=o.cards;d.style.setProperty('--n',o.cols||(c.length===2||c.length===4?2:c.length));if(o.voz)d.className='uno',d.style.setProperty('--n',1);
  d.innerHTML=c.map((x,i)=>`<button class="car" data-c="${i}" ${x.t?'':'aria-label="Picture '+(i+1)+'"'}>${o.voz?'':x.p}${x.t?`<span>${x.t.replace("'",'’')}</span>`:''}</button>`).join('')}
 const sale=[...pre,...o.say];if(o.voz){if(await di(sale)&&q===Q)await opciones(o)}else di(sale)}
const opciones=o=>di(o.cards.map(c=>c.say[0]),1,i=>document.querySelectorAll('.car').forEach((b,j)=>b.classList.toggle('voz',i===j))).then(()=>document.querySelectorAll('.car').forEach(b=>b.classList.remove('voz')));
async function repite(vel){const o=orden(),q=Q;if(await di(o.say,vel)&&o.voz&&q===Q)opciones(o)}
async function elige(b,i){const q=Q,o=orden(),c=o.cards[i];if(!q.libre||b.disabled)return;
 if(c.ok){b.classList.remove('pista');b.classList.add('si');b.disabled=true;bien();
  if(o.todas&&o.cards.some((x,j)=>x.ok&&!document.querySelector(`[data-c="${j}"]`).disabled)){di(c.say);return}
  q.libre=false;document.querySelectorAll('.car').forEach(x=>{x.disabled=true;if(!x.classList.contains('si'))x.classList.add('no')});
  if(++q.k<q.steps.length){$('#izq .esc').innerHTML=q.side(q.k);await di([una([n('Great!'),n('Good job!')])]);await espera(300);if(q===Q){q.errT+=q.mal;q.mal=0;paso()}return}
  q.k--;$('#izq .esc').innerHTML=q.side(q.k+1);await espera(500);if(q!==Q)return;q.k++;q.aire?aire(q):final(q)}
 else{b.classList.add('no');b.disabled=true;q.mal++;uy();if(q.mal>=2)document.querySelectorAll('.car').forEach((x,j)=>o.cards[j].ok&&!x.disabled&&x.classList.add('pista'));
  await di([...c.say,n('Try again!'),...o.say])}}
function monta(b,i){const q=Q;if(!q.libre)return;const e=q.on.indexOf(i);e<0?q.on.push(i):q.on.splice(e,1);
 document.querySelectorAll('[data-m]').forEach(x=>{const p=q.on.indexOf(+x.dataset.m);x.setAttribute('aria-pressed',p>=0);x.querySelector('em')?.remove();if(p>=0&&q.mal)x.insertAdjacentHTML('beforeend',`<em>${p+1}</em>`)});
 $('#izq .esc').innerHTML=q.puesto(q.on.length);nota(330+q.on.length*40,0,.12);if(e<0)di([n(cap(NUM[q.on.length-1])+'.')])}
function cuenta(){const q=Q;if(!q.libre)return;if(q.on.length===q.meta){q.libre=false;bien();final(q)}else{q.mal++;uy();if(q.on.length){const L=q.on;q.on=[];const u=L.pop();q.on=L;q.on.push(u);document.querySelectorAll('[data-m]').forEach(x=>{const p=q.on.indexOf(+x.dataset.m);if(p>=0&&!x.querySelector('em'))x.insertAdjacentHTML('beforeend',`<em>${p+1}</em>`)})}di([n('Try again!'),...q.say])}}
async function aire(q){const d=$('#der');d.className='';d.style.setProperty('--n',1);d.innerHTML='<div class="full"><div class="aire"><div class="t"></div></div></div>';izq('Breathe with me!');$('#izq .esc').innerHTML=q.side(1);
 await di([n('Breathe with me!')]);for(let i=0;i<3;i++)for(const [c,t] of [['in','Breathe in…'],['','Breathe out…']]){if(q!==Q)return;const a=$('.aire');a.className='aire '+c;$('.aire .t').textContent=t;di([n(t.replace('…','...'))]);await espera(4200)}
 if(q===Q)final(q)}
// the end of a round: stars, the sentence to say together, and the teacher decides when to go on
function final(q,k){const e=q.errT+q.mal,s=k||(e?e>1?1:2:3);S.pts[q.eq]+=s;
 for(const t of [q.top,q.tb])if(t){const a=S.st[t]=S.st[t]||[0,0];a[1]++;if(s===3)a[0]++}
 const id=S.cola[S.i]+':'+q.id+':'+q.top;S.dif=S.dif.filter(x=>x!==id);if(s<3)S.dif.push(id);q.ya&&q.ya();S.i++;q.fin2=true;guarda();
 const foto=q.foto?q.foto():q.p||(q.steps&&!q.steps[0].todas&&!q.steps[0].voz?q.steps[q.steps.length-1].cards.find(c=>c.ok).p:q.side(1));
 const m=$('.cont');if(m)m.outerHTML=marca(q.eq);mueve();
 $('#izq').innerHTML=`<div class="dice"><div class="oir"><button data-a="fin" aria-label="Listen">${ico('oir','')}</button><button data-a="finl" aria-label="Listen slowly">${ico('len','')}</button></div><p>Say it together!</p></div><div class="esc">${mascota(TEAM[EQ[q.eq]].sp)}</div>`;
 const d=$('#der');d.className='';d.style.setProperty('--n',1);d.innerHTML=`<div class="full bien">${estr(s)}${foto}<div class="lema">${q.lema.replace(/'/g,'’')}</div><button class="go ver" data-a="next">Next</button></div>`;
 di([una(['Well done!','Good job!','Great!','Fantastic!']).replace(/^/,'n|'),...q.fin])}
function sigue(){if(S.i<S.cola.length){ronda();return}const k=S.est;if(!S.hechas.includes(k))S.hechas.push(k);S.est=null;pinta('map');bien();di([n('Well done!'),n(S.hechas.length===4?'What a fantastic trip!':'Choose a station!')])}

// ---------- touch ----------
const A={go(){if(S.i&&S.v==='ini'&&av)av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('map');di([n('Welcome to the Hello Express!'),n('Choose a station!')])},
 sigue(){const c={pal:S.pal,son:S.son};S=Object.assign(av,c);av=null;pinta(S.v==='est'&&S.i<S.cola.length?'est':'map')},
 map(){if(S.v==='dic'&&S.dic==='ini')return pinta('ini');pinta('map')},ini(){av=JSON.parse(JSON.stringify(S));pinta('ini')},dic(){S.dic=S.v;pinta('dic')},res(){pinta('res')},cero(){av=null;const c={eq:S.eq,tur:S.tur,pal:S.pal,son:S.son};S=Object.assign(nuevo(),c);pinta('ini')},
 fie(){S.crk=[];pinta('fie');jingle();di([n('Pull the cracker! One, two, three!')])},
 oir(){repite(1)},len(){repite(.7)},fin(){di(Q.fin)},finl(){di(Q.fin,.7)},cuenta,next(){if(Q&&!Q.fin2)return;sigue()},
 pal(){S.pal=S.pal?0:1;$('[data-a=pal]').setAttribute('aria-pressed',!!S.pal);if(Q&&!Q.fin2&&orden()){izq();if(Q.on)$('#izq .esc').innerHTML=Q.puesto(Q.on.length)}guarda()},
 async check(){const q=Q;izq(q.lema);$('#bt').innerHTML='<button class="go ver" data-a="si">We said it!</button><button class="go otra" data-a="otra">One more time</button>';di(q.fin)},
 si(){const q=Q;if(q.fin2)return;bien();final(q,q.mal?2:3)},otra(){Q.mal++;di(Q.fin)}};
// the bells and balls can also be dragged to the tree or the wagon
let arr=null,sinClic=0;const suelta=()=>{arr?.g?.remove();arr=null};
app.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-m]');suelta();if(b&&b.getAttribute('aria-pressed')==='false')arr={b,x:e.clientX,y:e.clientY,id:e.pointerId}});
addEventListener('pointermove',e=>{if(!arr||e.pointerId!==arr.id)return;if(!arr.g){if(Math.hypot(e.clientX-arr.x,e.clientY-arr.y)<16)return;const g=arr.g=document.createElement('div');g.className='vuela';g.innerHTML=arr.b.querySelector('.pic').outerHTML;document.body.append(g)}arr.g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
addEventListener('pointerup',e=>{if(!arr||e.pointerId!==arr.id)return;const {b,g}=arr;suelta();if(!g)return;sinClic=Date.now()+400;if(b.isConnected&&!b.contains(document.elementFromPoint(e.clientX,e.clientY)))monta(b,+b.dataset.m)});
addEventListener('pointercancel',suelta);
app.addEventListener('click',e=>{if(Date.now()<sinClic)return;const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.a)A[d.a]();else if(d.set){const [k,v]=d.set.split(':');S[k]=+v;V.ini();$(`[data-set="${d.set}"]`).focus()}
 else if(d.est){const k=d.est;empieza(k)}else if(d.c)elige(b,+d.c);else if(d.m)monta(b,+d.m);else if(d.di)di([d.di]);
 else if(d.crk){const i=+d.crk;S.crk.push(i);nota(90,0,.2,.2,'sawtooth');bien();V.fie();guarda();if(S.crk.length>=S.eq){jingle();espera(300).then(()=>di([n('Merry Christmas, everyone!')]))}else di([n('Great!')])}});

// ---------- start: keep a trip that was not finished ----------
const abre=d=>{let s=d&&d.pts?d:null;if(s){S=Object.assign(nuevo(),s);pinta(S.v==='est'&&S.i>=S.cola.length?'map':S.v);return}
 try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&s.pts&&(s.i||s.hechas.length)){av=Object.assign(nuevo(),s);Object.assign(S,{eq:s.eq,tur:s.tur,pal:s.pal,son:s.son})}
 escena('home');V.ini()};
const hot=window.claude?.hot;hot?.ready?hot.ready(abre):abre(hot?.data);
