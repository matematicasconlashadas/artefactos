'use strict';
const KEY='monster-balloons-1',$=s=>document.querySelector(s),app=$('#app');
// options: eq teams, pal words in a game, bal balloons, tur 0 letter by letter / 1 word by word, pis clue, may capital letters, son sounds
// sel topics, fuera words that the teacher took out, lis own lists, dif words to practise, uso words already played, g the game
const nuevo=()=>({v:'ini',eq:2,pal:6,bal:8,tur:0,pis:'todo',may:0,son:1,sel:[],fuera:[],lis:[],dif:[],uso:[],g:null,ver:1,ed:0});
let S=nuevo();
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
try{window.claude?.hot?.snapshot?.(()=>S)}catch(e){}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';').replace(/&#39;/g,'’');
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)],mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const EQ=['Red','Blue','Green','Yellow'],CO=['#d92f45','#1f74d1','#23843f','#ffcb2e'],n=t=>'n|'+t;
const plano=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),letra=c=>/^[a-z]$/.test(plano(c));

// ---------- words ----------
const DIC={};TEMAS.forEach(t=>t.w.forEach(([w,p,k])=>DIC[w.toLowerCase()]??={w,p,k}));
// one word in each line; after "=" there can be a clue
const lee=t=>{const v=new Set();return t.split(/\n|,|;/).map(l=>{const [a,...b]=l.split('='),w=a.trim().replace(/\s+/g,' ').slice(0,28);return {w,c:b.join('=').trim().slice(0,90)}}).filter(x=>[...x.w].some(letra)&&!v.has(x.w.toLowerCase())&&v.add(x.w.toLowerCase())).map(x=>{const d=DIC[x.w.toLowerCase()];return {w:x.w,c:x.c,p:d?.p,k:d?.k}})};
const mias=l=>'mi'+l.id,temasT=()=>[...TEMAS,...S.lis.filter(l=>lee(l.t).length).map(l=>({id:mias(l),t:l.n||'My words',y:0,w:lee(l.t).map(x=>[x.w,x.p,x.k,x.c])}))];
// every word of the chosen topics, once
function todas(){const v={};temasT().filter(t=>S.sel.includes(t.id)).forEach(t=>t.w.forEach(([w,p,k,c])=>v[w.toLowerCase()]??={w,p,k,c}));return Object.values(v)}
const juega=()=>todas().filter(x=>!S.fuera.includes(x.w.toLowerCase()));
function mazo(){const L=mez(juega()),k=S.tur?Math.ceil(S.pal/S.eq)*S.eq:S.pal,y=x=>x.w.toLowerCase();
 const d=L.filter(x=>S.dif.includes(y(x))).slice(0,Math.ceil(k/2)),r=L.filter(x=>!d.includes(x)),a=r.filter(x=>!S.uso.includes(y(x))),b=r.filter(x=>S.uso.includes(y(x)));
 let M=[...d,...a,...b].slice(0,k);if(a.length<k-d.length)S.uso=S.uso.filter(w=>!L.some(x=>y(x)===w));S.uso.push(...M.map(y));return mez(M)}

// ---------- voice and sounds ----------
const au=new Audio();au.preservesPitch=true;let pack=null,tk=0;const urls={},espera=ms=>new Promise(r=>setTimeout(r,ms));
const carga=fetch('voces.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{ // the file can begin with an ID3 tag: the sentences start after it
 const h=new Uint8Array(b,0,10);pack=b.slice(h[0]===73&&h[1]===68&&h[2]===51?10+(h[6]<<21|h[7]<<14|h[8]<<7|h[9]):0)}).catch(()=>pack=null);
function clip(k,vel){return new Promise(async ok=>{await carga;const x=VOZ[k];
 if(pack&&x){urls[k]??=URL.createObjectURL(new Blob([pack.slice(x[0],x[0]+x[1])],{type:'audio/mpeg'}));au.onended=au.onerror=ok;clip.fin=ok;au.src=urls[k];au.playbackRate=vel;au.play().catch(ok);return}
 try{const u=new SpeechSynthesisUtterance(k.slice(2)),v=speechSynthesis.getVoices();u.lang='en-GB';u.voice=v.find(x=>x.lang==='en-GB')||v.find(x=>/^en/.test(x.lang))||null;u.rate=.85*vel;u.onend=u.onerror=ok;clip.fin=ok;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){ok()}setTimeout(ok,5000)})}
async function di(L,vel=1,cada){const t=++tk;au.pause();try{speechSynthesis.cancel()}catch(e){}clip.fin&&clip.fin();for(let i=0;i<L.length;i++){if(t!==tk)return false;cada&&cada(i);if(L[i])await clip(L[i],vel);if(t!==tk)return false;await espera(cada?60:160)}return t===tk}
const calla=()=>{tk++;au.pause();try{speechSynthesis.cancel()}catch(e){}clip.fin&&clip.fin()};
const voz=x=>x.k||n(x.w); // recorded sentence, or the voice of the device for the teacher's words
let avN=0;const avisa=t=>n([`${t} team, it's your turn!`,`Okay, ${t.toLowerCase()} team, your turn!`,`Come on, ${t.toLowerCase()} team!`][avN++%3]);
let ac;const nota=(f,t=0,d=.18,v=.07,w='triangle',f2)=>{if(!S.son)return;try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=w;o.frequency.setValueAtTime(f,a);f2&&o.frequency.exponentialRampToValueAtTime(f2,a+d);g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d)}catch(e){}};
const bien=k=>{for(let i=0;i<=k;i++)nota([523,659,784,988][i%4],i*.1,.2)},pum=()=>{nota(760,0,.09,.14,'square',120);nota(190,.03,.16,.1,'sine',70)},chof=()=>{nota(420,0,.5,.1,'sine',70);[0,1,2,3].forEach(i=>nota(240+i*70,.5+i*.13,.16,.08,'sine',420+i*60))},fanf=()=>[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,i*.12,.26)),vuela=()=>nota(300,0,.8,.06,'sine',1200);
const brilla=()=>{const l=$('#luz2');l.classList.remove('on');void l.offsetWidth;l.classList.add('on')};

// ---------- pieces ----------
const foto=(p,cl='')=>PIC[p]?`<img class="pic ${cl}" src="${PIC[p]}" alt="">`:`<span class="pic sin ${cl}">?</span>`;
const marca=(y=-1)=>`<div class="cont">${EQ.slice(0,S.eq).map((t,i)=>`<span class="${i===y?'ya':''}" style="--c:${CO[i]};--f:${i===3?'#1b2440':'#fff'}">${svg(star(i===3?'#fff':'#ffd23f'),'i')}${S.g?S.g.pts[i]:0}</span>`).join('')}</div>`;
const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const bot=(a,i,t,c='')=>`<button data-a="${a}" class="${c}">${i?ico(i):''}<span>${t}</span></button>`;
const verL=c=>S.may?c.toUpperCase():c; // letters in the boxes keep their capital (T-shirt); S.may writes everything in capitals
const cuenta=()=>juega().length,pl=(k,w)=>`${k} ${w}${k===1?'':'s'}`;

// ---------- screens ----------
const V={
 ini(){app.innerHTML=`<main id="ini"><div class="tit"><h1>Monster Balloons!</h1><p>Guess the letters. Save the monsters!</p></div><div class="desfile">${[1,0,4,2,3].map((m,i)=>`<i style="--d:${-i*.7}s">${svg(`<g transform="translate(-8 0)">${globo(206,-170,i,MANO[0],MANO[1]).replace('class="gl"','')}${globo(112,-236,i+2,MANO[0],MANO[1]).replace('class="gl"','')}${mons(m,'ei')}</g>`,'','-140 -310 410 450')}</i>`).join('')}</div>
  <section class="set"><b>Teams</b>${seg('eq',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}<b>Words in a game</b>${seg('pal',[[4,'4'],[6,'6'],[8,'8'],[12,'12']])}<b>Turns</b>${seg('tur',[[0,'One letter each'],[1,'One word each']])}<b>Balloons</b>${seg('bal',[[6,'6'],[8,'8'],[10,'10']])}<b>Clue</b>${seg('pis',[['todo','Picture and voice'],['dib','Picture'],['voz','Voice']])}<b>Letters</b>${seg('may',[[0,'abc'],[1,'ABC']])}</section>
  <div class="btns">${S.g&&S.g.fase==='jue'?bot('sigue','','Keep playing'):''}<button class="go" data-a="tem">Choose the topics</button>${bot('son','oir',S.son?'Sounds on':'Sounds off')}</div><p class="cred">Pictograms: author Sergio Palao, origin ARASAAC (arasaac.org), licence CC BY-NC-SA, property of Gobierno de Aragón (Spain). The Christmas cracker, the monsters and the scenes are our own drawings. Voices: computer voices made with Chatterbox by Resemble AI (MIT) from recordings of English speakers in the VCTK Corpus, University of Edinburgh (CC BY 4.0).</p></main>`},
 // topics: one or more, from the two years and from the teacher's lists
 tem(){const y=S.ver,L=temasT().filter(t=>t.y===y),k=cuenta(),card=t=>`<button class="tema" data-t="${t.id}" aria-pressed="${S.sel.includes(t.id)}"><span class="marco">${foto((t.w.find(x=>x[1]&&x[1]===({y2t6:'octopus'})[t.id])||t.w.find(x=>x[1])||[])[1])}</span><b>${esc(t.t)}</b><small>${t.d&&t.d!==t.t?esc(t.d)+' · ':''}${pl(t.w.length,'word')}</small><i>${ico('ok','')}</i></button>`,en=i=>temasT().filter(t=>t.y===i&&S.sel.includes(t.id)).length;
  app.innerHTML=`<header id="bar"><h2>Choose the topics</h2><div class="seg tabs">${[[1,'Year 1'],[2,'Year 2'],[0,'My words']].map(([i,t])=>`<button data-y="${i}" aria-pressed="${y===i}">${t}${en(i)?`<em>${en(i)}</em>`:''}</button>`).join('')}</div>${bot('ini','casa','Start')}</header>
  <main id="tem">${y?[1,2,3].map(q=>{const Q=L.filter(t=>t.q===q);return `<section><h3>Term ${q}<button data-q="${y}:${q}">${Q.every(t=>S.sel.includes(t.id))?'Take out this term':'Choose this term'}</button></h3><div class="temas" style="--k:${Math.max(4,Q.length)}">${Q.map(card).join('')}</div></section>`}).join(''):`<section><h3>My lists<button data-a="lisN">New list</button></h3><div class="temas">${L.map(card).join('')}</div>${S.lis.length?`<h3>Change a list</h3><div class="btns iz">${S.lis.map((l,i)=>`<button data-ed="${i}">${esc(l.n||'My words')}</button>`).join('')}</div>`:'<p class="vac">Write your own words here. They are saved in this browser.</p>'}</section>`}</main>
  <footer id="pie"><p>${S.sel.length?`<b>${pl(S.sel.length,'topic')}</b>, ${pl(k,'word')}`:'Touch one or more topics'}</p>${S.sel.length?bot('nada','no','Clear'):''}<button data-a="pal" ${S.sel.length?'':'disabled'}>See the words</button><button class="go" data-a="jugar" ${k?'':'disabled'}>Play!</button></footer>`},
 // the words of the chosen topics: touch one to take it out
 pal(){const L=todas();app.innerHTML=`<header id="bar"><h2>The words</h2>${bot('todasP','ok','All')}${bot('tem','tem','Topics')}</header><main id="pag"><p>Touch a word to take it out of the game or to put it back.</p><div class="dic">${L.map(x=>`<button data-p="${esc(x.w.toLowerCase())}" aria-pressed="${!S.fuera.includes(x.w.toLowerCase())}">${foto(x.p)}<span>${esc(x.w)}</span></button>`).join('')}</div></main><footer id="pie"><p id="cu"></p><button class="go" data-a="jugar">Play!</button></footer>`;pieP()},
 mis(){const l=S.lis[S.ed];if(!l)return pinta('tem');app.innerHTML=`<header id="bar"><h2>My words</h2>${bot('lisB','no','Delete this list')}${bot('lisF','ok','Done')}</header><main id="mis"><section><label for="ln">Name of the list</label><input id="ln" maxlength="40" value="${esc(l.n)}" placeholder="My words" autocomplete="off"><label for="lt">One word in each line</label><textarea id="lt" spellcheck="false" placeholder="apple&#10;elephant = It is a big grey animal&#10;ice cream">${esc(l.t)}</textarea><p>You can write a clue after the sign =</p></section><section><h3 id="lc"></h3><div class="dic" id="lp"></div></section></main>`;prev()},
 jue(){ronda()},fin(){fiesta()}};
const pieP=()=>{const k=cuenta();$('#cu').innerHTML=`<b>${pl(k,'word')}</b> in the game`;$('#pie .go').disabled=!k};
const prev=()=>{const L=lee(S.lis[S.ed].t);$('#lc').textContent=pl(L.length,'word');$('#lp').innerHTML=L.map(x=>`<div>${foto(x.p)}<span>${esc(x.w)}</span>${x.c?`<small>${esc(x.c)}</small>`:''}</div>`).join('')+(L.some(x=>!x.k)?'<p>A word without a picture uses the voice of this computer. Write a clue to help the children.</p>':'')};
function escena(k){const b=$('#bg');if(b.dataset.k===k)return;b.dataset.k=k;b.innerHTML=`<div class="capa">${svg(SC[k](),'','0 0 1600 900').replace('aria-hidden','preserveAspectRatio="xMidYMax slice" aria-hidden')}</div>`}
function pinta(v){if(v)S.v=v;calla();escena(S.v==='fin'?'fiesta':'home');V[S.v]();guarda()}

// ---------- the round ----------
function empieza(){const M=mazo();if(!M.length)return;S.g={maz:M,i:0,di:[],fal:0,eq:0,pts:[0,0,0,0],res:[],mon:mez(MO.map((_,i)=>i)),fase:'jue',bal:S.bal,fin:null};pinta('jue')}
const X=()=>S.g.maz[S.g.i],MI=i=>S.g.mon[i%MO.length],quedan=()=>S.g.bal-S.g.fal,ve=c=>!letra(c)||S.g.di.includes(plano(c)),hecha=()=>[...X().w].every(ve);
const hum=()=>S.g.fin?(S.g.fin==='si'?'ei':'ja'):quedan()<=S.g.bal/3?'uy':'ok';
// lines of the word, so that the boxes are as big as possible
function lineas(w){const L=[[]];let k=0;for(const p of w.split(' ')){if(k&&k+p.length>10){L.push([]);k=0}L[L.length-1].push(p);k+=p.length+1}return L}
function cajas(){const w=X().w,L=lineas(w),f=S.g.fin,m=Math.max(5,...L.map(l=>l.join(' ').length));return `<div class="cajas" style="--m:${m};--l:${L.length}" aria-label="Word">${L.map(l=>`<div>${l.map(p=>`<span>${[...p].map(c=>letra(c)?`<i class="${ve(c)?'on':f?'on fal':''}">${ve(c)||f?esc(verL(c)):''}</i>`:`<i class="sig">${esc(c)}</i>`).join('')}</span>`).join('')}</div>`).join('')}</div>`}
const conV=()=>S.pis!=='dib'||S.g.fin,conD=()=>S.pis!=='voz'||S.g.fin;
function pista(){const x=X();return `${conD()&&(x.p||!x.c)?foto(x.p):x.c?`<p class="cl">${esc(x.c)}</p>`:'<span class="pic sin">?</span>'}<div class="oir">${conV()?`<button data-a="oir" aria-label="Listen">${ico('oir','')}</button><button data-a="len" aria-label="Listen slowly">${ico('len','')}</button>`:''}</div>${conD()&&x.p&&x.c?`<p class="cl peq">${esc(x.c)}</p>`:''}`}
function ronda(){const g=S.g;if(!g)return pinta('ini');if(g.fase==='fin')return pinta('fin');
 app.innerHTML=`<header id="bar"><h2>Monster Balloons!</h2>${marca(S.eq>1?g.eq:-1)}${bot('tem','tem','Topics')}${bot('ini','casa','Start')}</header>
 <main id="jue"><section id="izq">${escenaM(MI(g.i),g.bal,quedan(),hum())}<div id="via">${g.maz.map((_,i)=>{const r=g.res[i];return `<i class="${r?'':i===g.i?'ya':'es'}">${r?carita(MI(i),r.ok?'ei':'ja')+(r.ok?'':'<u></u>'):i===g.i?carita(MI(i)):''}</i>`}).join('')}</div></section>
 <section id="der"><div id="arr"><div class="pista">${pista()}</div><div class="pala">${cajas()}</div></div><div id="aba"></div></section></main>`;
 if(g.fin){$('#vuelo').classList.add(g.fin==='si'?'gana':'cae');cierre()}else{teclado();const a=g.di.length||g.fal?[]:[...(g.i?[]:[n("Let's save the monsters!")]),...(S.eq>1?[avisa(EQ[g.eq])]:[n('Pick a letter!')]),...(conV()?[voz(X())]:[])];di(a)}}
function teclado(){const g=S.g,w=plano(X().w);$('#aba').innerHTML=`<p class="turno" style="--c:${S.eq>1?CO[g.eq]:'#0d5069'};--f:${S.eq>1&&g.eq===3?'#1b2440':'#fff'}">${S.eq>1?EQ[g.eq]+' team, pick a letter!':'Pick a letter!'}</p><div class="tecl">${[...'abcdefghijklmnopqrstuvwxyz'].map(c=>{const d=g.di.includes(c);return `<button data-l="${c}" ${d?'disabled':''} class="${d?w.includes(c)?'si':'no':''}">${S.may?c.toUpperCase():c}</button>`}).join('')}<button class="ayu" data-a="ayuda" ${quedan()<2?'disabled':''} aria-label="Help: one letter for one balloon">${ico('ayu','')}</button></div>`}
function pop(){const g=S.g,k=quedan();g.fal++;const e=$(`.gl[data-g="${k-1}"]`);if(e){e.classList.add('pop');setTimeout(()=>e.remove(),420)}pum();const v=$('#vuelo');if(v)v.style.setProperty('--b',(g.fal/g.bal*46).toFixed(0)+'px');cara()}
const cara=()=>{const m=$('#mon');if(m)m.innerHTML=mons(MI(S.g.i),hum())};
let quieto=0;
function prueba(c){const g=S.g;if(S.v!=='jue'||!g||g.fin||quieto||g.di.includes(c))return;g.di.push(c);const k=[...X().w].filter(x=>plano(x)===c).length;
 if(k){g.pts[g.eq]+=k;brilla()}else pop();
 $('.pala').innerHTML=cajas();document.querySelectorAll('.cajas i.on').forEach(e=>plano(e.textContent)===c&&e.classList.add('nu'));
 const fin=hecha()?'si':quedan()<1?'no':null;if(fin==='si')g.pts[g.eq]+=2;
 const h=[n('Letter '+c.toUpperCase())];if(fin){acaba(fin,h);return}
 if(k)bien(Math.min(k,3));if(S.eq>1&&!S.tur)g.eq=(g.eq+1)%S.eq;$('.cont').outerHTML=marca(S.eq>1?g.eq:-1);teclado();guarda();di(h)}
function ayuda(){const g=S.g;if(g.fin||quieto||quedan()<2)return;const c=plano([...X().w].find(x=>!ve(x)));pop();g.di.push(c);$('.pala').innerHTML=cajas();document.querySelectorAll('.cajas i.on').forEach(e=>plano(e.textContent)===c&&e.classList.add('nu'));const h=[n("Here's a letter!"),n('Letter '+c.toUpperCase())];if(hecha()){acaba('si',h);return}teclado();guarda();di(h)}
// the end of a word. The jelly is fun: nobody gets hurt and the word comes back another day
async function acaba(f,h){const g=S.g,w=X().w.toLowerCase();g.fin=f;quieto=1;g.res.push({w:X().w,ok:f==='si',fal:g.fal});S.dif=S.dif.filter(x=>x!==w);if(f==='no'||g.fal>g.bal/2)S.dif.push(w);
 $('.cont').outerHTML=marca(-1);$('#aba').innerHTML='';guarda();await Promise.race([di(h),espera(1500)]);if(S.g!==g||S.v!=='jue'){quieto=0;return}
 cara();if(f==='si'){fanf();brilla();lluvia();$('#vuelo').classList.add('gana')}else{$('#vuelo').classList.add('cae');setTimeout(()=>{chof();$('#gotas')?.classList.add('on')},430);await espera(500)}
 $('.pala').innerHTML=cajas();$('.pista').innerHTML=pista();quieto=0;cierre();di([n(f==='si'?una(['Well done!','Great!','Fantastic!','Good job!']):'Splash! The monster loves jelly!'),...(f==='si'?[n('You saved the monster!')]:[]),n('Say the word together!'),voz(X())])}
function cierre(){const g=S.g,m=MO[MI(g.i)][0],u=g.i===g.maz.length-1;$('#aba').innerHTML=`<div class="cie"><h3>${g.fin==='si'?`You saved ${m}!`:`Splash! ${m} loves jelly!`}</h3><p>Say the word together!</p><div class="btns"><button data-a="deletrea">Spell it!</button><button class="go" data-a="next">${u?'Monster party!':'Next word'}</button></div></div>`}
async function deletrea(){const L=[...document.querySelectorAll('.cajas i:not(.sig)')],q=()=>L.forEach(e=>e.classList.remove('dice'));await di([...L.map(e=>n('Letter '+plano(e.textContent).toUpperCase())),voz(X())],1,i=>{q();L[i]&&L[i].classList.add('dice')});q()}
async function sigue(){const g=S.g;if(!g||!g.fin||quieto)return;quieto=1;calla();if(g.fin==='si'){vuela();$('#vuelo').classList.add('sube');await espera(850)}quieto=0;if(S.g!==g||S.v!=='jue')return;
 if(g.i<g.maz.length-1){g.i++;g.di=[];g.fal=0;g.fin=null;g.eq=g.i%S.eq;pinta('jue')}else{g.fase='fin';pinta('fin')}}
const lluvia=()=>{const d=document.createElement('div');d.className='conf';d.innerHTML=Array.from({length:44},(_,i)=>`<i style="left:${azar(100)}%;--c:${BC[i%6][1]};animation-delay:${(Math.random()*.8).toFixed(2)}s;animation-duration:${(2+Math.random()*1.6).toFixed(2)}s"></i>`).join('');document.body.append(d);setTimeout(()=>d.remove(),4600)};

// ---------- the party ----------
function fiesta(){const g=S.g;if(!g)return pinta('ini');const k=g.res.filter(r=>r.ok).length;
 app.innerHTML=`<header id="bar"><h2>Monster party!</h2>${marca()}${bot('ini','casa','Start')}</header><main id="fie"><p class="lema">${k===g.res.length?'You saved all the monsters!':`You saved ${pl(k,'monster')}!${k<g.res.length?' The others are in the jelly.':''}`}</p><div class="pan" style="--n:${g.res.length>8?6:g.res.length>4?Math.ceil(g.res.length/2):g.res.length}">${g.res.map((r,i)=>`<button data-r="${i}" style="--d:${-i*.3}s" class="${r.ok?'':'gel'}"><span class="mo">${carita(MI(i),r.ok?'ei':'ja')}</span><b>${esc(S.may?r.w.toUpperCase():r.w)}</b></button>`).join('')}</div><div class="btns">${g.res.some(r=>!r.ok)?'<button data-a="otraV">Try the jelly words again</button>':''}<button data-a="tem">Change the topics</button><button class="go" data-a="jugar">Play again!</button></div></main>`;
 lluvia();fanf();di([n("It's a monster party!")])}

// ---------- touch, keys and light ----------
const A={ini:()=>pinta('ini'),tem:()=>pinta('tem'),pal:()=>pinta('pal'),jugar:empieza,sigue:()=>pinta('jue'),son(){S.son=S.son?0:1;V.ini();guarda()},nada(){S.sel=[];pinta('tem')},todasP(){const t=todas().map(x=>x.w.toLowerCase());S.fuera=S.fuera.filter(w=>!t.includes(w));pinta('pal')},
 lisN(){S.lis.push({id:Date.now().toString(36),n:'',t:''});S.ed=S.lis.length-1;pinta('mis')},lisF(){const l=S.lis[S.ed];if(!lee(l.t).length){S.lis.splice(S.ed,1);S.sel=S.sel.filter(x=>x!==mias(l))}else if(!S.sel.includes(mias(l)))S.sel.push(mias(l));S.ver=0;pinta('tem')},
 lisB(b){if(!b.dataset.s){b.dataset.s=1;b.querySelector('span').textContent='Touch again to delete';return}const [l]=S.lis.splice(S.ed,1);S.sel=S.sel.filter(x=>x!==mias(l));S.ver=0;pinta('tem')},
 oir:()=>di([voz(X())]),len:()=>di([voz(X())],.72),ayuda,deletrea,next:sigue,
 otraV(){const g=S.g,M=g.maz.filter((_,i)=>!g.res[i].ok);S.g={...g,maz:mez(M),i:0,di:[],fal:0,eq:0,res:[],mon:mez(g.mon),fase:'jue',bal:S.bal,fin:null};pinta('jue')}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.l)prueba(d.l);else if(d.a)A[d.a](b);
 else if(d.set){const [k,v]=d.set.split(':'),o=S[k];S[k]=typeof o==='number'?+v:v;if(k==='eq'&&o!==S.eq&&S.g)S.g=null;nota(620,0,.08,.04);V.ini();guarda()}
 else if(d.t){S.sel=S.sel.includes(d.t)?S.sel.filter(x=>x!==d.t):[...S.sel,d.t];nota(620,0,.08,.04);otra('tem')}
 else if(d.q){const [y,q]=d.q.split(':').map(Number),I=TEMAS.filter(t=>t.y===y&&t.q===q).map(t=>t.id),t=I.every(i=>S.sel.includes(i));S.sel=t?S.sel.filter(i=>!I.includes(i)):[...new Set([...S.sel,...I])];otra('tem')}
 else if(d.y){S.ver=+d.y;pinta('tem')}
 else if(d.p){const w=d.p.replace(/’/g,"'"),f=S.fuera.includes(w);S.fuera=f?S.fuera.filter(x=>x!==w):[...S.fuera,w];b.setAttribute('aria-pressed',f);pieP();guarda()}
 else if(d.ed){S.ed=+d.ed;pinta('mis')}
 else if(d.r){const x=S.g.maz[+d.r];di([voz(x)])}});
const otra=v=>{const y=$('main').scrollTop;V[v]();$('main').scrollTop=y;guarda()};
document.addEventListener('input',e=>{const l=S.lis[S.ed];if(e.target.id==='ln')l.n=e.target.value;else if(e.target.id==='lt'){l.t=e.target.value;prev()}guarda()});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName)||S.v!=='jue')return;if(/^[a-z]$/i.test(e.key))prueba(e.key.toLowerCase());else if(e.key==='Enter'&&S.g?.fin&&e.target.tagName!=='BUTTON')sigue()});
let raf;document.addEventListener('pointermove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;$('#luz').style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;const b=$('#bg').style;b.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));b.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3))})});
// start: after an update the page comes back where it was; on a new visit, at the start
function abre(d){try{const o=JSON.parse(localStorage.getItem(KEY));if(o)S={...nuevo(),...o}}catch(e){}if(d&&d.v)S={...nuevo(),...d};else S.v='ini';const T=temasT().map(t=>t.id);S.sel=S.sel.filter(i=>T.includes(i));pinta()}
window.claude?.hot?.ready?window.claude.hot.ready(abre):abre(window.claude?.hot?.data);
