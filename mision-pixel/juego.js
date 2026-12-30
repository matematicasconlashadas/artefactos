'use strict';
{
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg'),KEY='mision-pixel-1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL=['#c81d3a','#1c6dd0','#1b7f45','#7a3fb0'];
const todas=op=>FASES[op].map((_,i)=>i+1);
const PRE={'Hasta 20':{'+':[1,2,3,4,5],'-':[1,2,3]},'Hasta 100':{'+':[6,7,8,9,10,11],'-':[4,5,6,7,8,9,10,11]},'Hasta 1000':{'+':[12,13,14,15,16],'-':[12,13,14,15,16,17]},'Todas':{'+':todas('+'),'-':todas('-')}};
let S={cfg:{modo:'ruta',n:4,av:[0,1,2,3],nom:[0,1,2,3].map(i=>HER[i].n),op:'+-',fs:PRE['Hasta 1000'],seg:3,reloj:0,piz:1,son:1,tipo:'ind',neq:4,min:8,largo:3},G:null};
const cfg=()=>S.cfg;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.cfg)S={...s,cfg:{...S.cfg,...s.cfg}};else{const v=JSON.parse(localStorage.getItem('ruta-ciguenas-1'));if(v&&v.cfg){const{nom,...o}=v.cfg;Object.assign(S.cfg,o)}}}catch(e){}
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- sonido ----------
let ac;
const nota=(f,t=0,d=.16,v=.06,tipo='square')=>{if(!cfg().son)return;try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d)}catch(e){}};
const son={ok:()=>[523,659,784].forEach((f,i)=>nota(f,i*.09)),mal:()=>{nota(220,0,.2);nota(174,.14,.28)},tec:()=>nota(700,0,.04,.03),paso:()=>{nota(660,0,.07,.05);nota(990,.07,.09,.05)},fin:()=>[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,i*.14,.26))};

// ---------- estado de pantalla (no se guarda) ----------
let scr='ini',R0=null,DT=null,DU=null,mov=false,tick=null;
const eq=()=>S.G.eq;
const fasesSel=()=>[...cfg().op].flatMap(op=>cfg().fs[op].map(f=>({op,f,k:f/FASES[op].length}))).sort((a,b)=>a.k-b.k);
const seg=(k,ops)=>`<div class="seg">${ops.map(([v,t])=>`<button type="button" id="o-${k}-${String(v).replace(/\W/g,m=>m.charCodeAt(0))}" data-set="${k}" data-v="${v}" aria-pressed="${String(cfg()[k])===String(v)}">${t}</button>`).join('')}</div>`;

const muchas=t=>{const n=fasesSel().length,m=Math.max(1,Math.floor(t/3));return n>m?`<p class="note">Has elegido ${n} fases. Con esta duración dará tiempo a trabajar bien unas ${m}, empezando por las más fáciles.</p>`:''};
function inicio(){
 scr='ini';clearInterval(tick);const c=cfg(),n=fasesSel().length,viva=S.G&&!S.G.fin;
 const pre=Object.keys(PRE).find(p=>[...c.op].every(o=>PRE[p][o].join()===c.fs[o].join()));
 app.innerHTML=`<main id="ini"><div class="pic">${portada()}<div><h1>Misión Píxel</h1><p>El Glitch ha roto los números del juego. Cruza ocho mundos calculando y llega a su castillo.</p></div></div>
 <form onsubmit="return false">
 ${TB.hay()?`<div class="acts entrar"><button type="button" class="go" data-t="codigo">Entrar con un código</button><span class="note">Para las tablets, cuando la pizarra ya ha abierto la sala.</span></div>`:''}
 <div class="row"><b>Juego</b>${seg('modo',[['ruta','Pizarra: por turnos'],['duelo','Pizarra: combate'],['clase','Pizarra y tablets'],['solo','Tablet sola']])}</div>
 ${c.modo==='clase'?`<div class="row"><b>Cómo juegan</b>${seg('tipo',[['ind','Cada uno por su cuenta'],['eqp','Equipos, una tablet por alumno'],['tab','Una tablet por equipo']])}</div>${c.tipo==='eqp'?`<div class="row"><b>Equipos</b>${seg('neq',[2,3,4,5,6].map(x=>[x,x]))}</div>`:''}`:c.modo==='solo'?'':`<div class="row"><b>Equipos</b><div>${seg('n',[[2,'2'],[3,'3'],[4,'4']])}</div><span></span><div class="names">${COL.slice(0,c.n).map((k,i)=>`<div class="eqp"><button type="button" id="av${i}" data-av="${i}" aria-label="Cambiar el héroe del equipo ${i+1}">${hero({av:c.av[i],c:k})}</button><input id="nom${i}" data-nom="${i}" maxlength="16" value="${esc(c.nom[i])}" aria-label="Nombre del equipo ${i+1}"></div>`).join('')}</div><span></span><p class="note">Toca un héroe para cambiarlo.</p></div>`}
 <div class="row"><b>Operación</b>${seg('op',[['+','Suma'],['-','Resta'],['+-','Las dos']])}</div>
 <div class="row"><b>Fases</b><div class="seg">${Object.keys(PRE).map((p,i)=>`<button type="button" id="pre${i}" data-pre="${p}" aria-pressed="${p===pre}">${p}</button>`).join('')}<button type="button" id="abrefases" data-a="fases" aria-pressed="${!pre}">Elegir una a una (${n})</button></div></div>
 ${c.modo==='ruta'?`<div class="row"><b>Duración</b>${seg('seg',[[2,'Corta'],[3,'Normal'],[4,'Larga']])}</div>
 <div class="row"><b>Reloj por reto</b>${seg('reloj',[[0,'Sin reloj'],[60,'1 minuto'],[90,'1 min y medio']])}</div>
 <div class="row"><b>Pizarritas</b>${seg('piz',[[1,'Todos calculan en cada turno'],[0,'Solo el equipo que juega']])}</div>`:c.modo==='clase'?`<div class="row"><b>Tiempo</b>${seg('min',[[5,'5 minutos'],[8,'8'],[12,'12'],[15,'15']])}</div>${TB.hay()?muchas(c.min*3):`<p class="note">${TB.web?'Falta conectar el juego con la base de datos. En cuanto esté, podrás abrir la sala desde aquí.':'Este modo solo funciona en la versión de la web, porque aquí las tablets no pueden conectarse.'}</p>`}`:c.modo==='solo'?`<div class="row"><b>Duración</b>${seg('largo',[[2,'Corta: 19 aciertos'],[3,'Normal: 26'],[4,'Larga: 33']])}</div>${muchas(7*c.largo+5)}`:`<p class="note">Dos equipos juegan a la vez, cada uno en su mitad de la pizarra. Cada cuenta acertada es un golpe y con 8 golpes se gana. Para ir ágiles, elige fases que ya dominen.</p>`}
 <div class="acts">${c.modo==='clase'?`<button type="button" class="go" data-t="abre" ${n&&TB.hay()?'':'disabled'}>Abrir la sala</button>${TB.pendiente()?'<button type="button" data-t="reanuda">Volver a la sala abierta</button>':''}`:c.modo==='solo'?`<button type="button" class="go" data-t="solo" ${n?'':'disabled'}>Jugar en esta tablet</button>${TB.web?`<button type="button" data-t="qrsolo" ${n?'':'disabled'}>QR para otras tablets</button>`:''}`:`<button type="button" class="go" data-a="jugar" ${n?'':'disabled'}>Empezar</button>`}${viva&&(c.modo==='ruta'||c.modo==='duelo')?'<button type="button" data-a="sigue">Continuar la partida</button>':''}<button type="button" data-a="como">Cómo se juega</button><button type="button" data-a="full">Pantalla completa</button></div>
 </form></main>`}

function dFases(){
 dlg.innerHTML=`<div class="in"><h2>Fases que entran en el juego</h2><p class="note">Toca una fase para ponerla o quitarla.</p><div class="fl">${['+','-'].map(op=>`<div><h3>${op==='+'?'Suma':'Resta'}</h3>${FASES[op].map((f,i)=>`<button type="button" data-f="${op}${i+1}" aria-pressed="${cfg().fs[op].includes(i+1)}"><b>${i+1}</b><span>${f.t}</span><em>${txt(op,f.ej)}</em></button>`).join('')}</div>`).join('')}</div><button class="go" data-a="cierra">Listo</button></div>`;
 if(!dlg.open)dlg.showModal()}
function dComo(){
 dlg.innerHTML=`<div class="in how"><h2>Cómo se juega</h2><h3 style="margin-top:14px">Aventura por turnos</h3><ol>
 <li>El equipo elige una de tres cuentas. Cuanto más avanzada es la fase, más casillas avanza: 1, 2 o 3.</li>
 <li>Una persona escribe el resultado en la pizarra. Se calcula de cabeza o en la pizarrita.</li>
 <li>Hay 3 vidas por reto. Con un fallo aparece una pista y el reto pasa a valer 1 casilla. Sin vidas, se ve un camino posible en la rejilla ABN.</li>
 <li>El resto calcula en su pizarrita. Los equipos que acierten ganan 1 moneda, y cada 3 monedas su héroe avanza 1 casilla.</li>
 <li>La casilla del rayo da turbo: 1 casilla más. En la del cofre hay que descubrir qué cuenta es de una fase: vale 2 casillas.</li>
 <li>El primer equipo que llega a un mundo desbloquea un truco de cálculo para toda la clase.</li>
 <li>Cuando un héroe llega al castillo, se termina la ronda para que todos jueguen los mismos turnos. Si empatan, ganan las monedas.</li></ol>
 <h3>Combate</h3><p>Dos equipos a la vez, con cuentas distintas de la misma fase. Cada acierto quita vida al rival. Gana quien dé antes 8 golpes.</p><h3 style="margin-top:14px">Pizarra y tablets</h3><p>La pizarra abre una sala con un QR y un código. Cada tablet entra con su número y resuelve cuentas a su ritmo. En la pizarra, los héroes avanzan en directo y la clase quita vida al Glitch. Una cuenta vale 10 puntos a la primera, más un extra por racha, y 5 a la segunda. Por equipos cuenta la media, así que pueden ser de distinto tamaño.</p><h3 style="margin-top:14px">Tablet sola</h3><p>Cada alumno cruza los ocho mundos con las fases elegidas. Si le cuesta una fase, vuelve a salir. Al final ve las que domina y las que debe repasar.</p><h3 style="margin-top:14px">Para cerrar</h3><p>Al final hay un resumen de aciertos por fase y equipo. Pregunta: ¿qué fase os ha costado más y qué camino usasteis?</p><p style="margin-top:16px"><button class="go" data-a="cierra">Entendido</button></p></div>`;dlg.showModal()}

function nueva(){
 const c=cfg();S.G={eq:COL.slice(0,c.n).map((k,i)=>({n:c.nom[i].trim()||HER[c.av[i]].n,c:k,av:c.av[i],pos:0,ram:0,tot:0,gan:0})),turno:0,ronda:1,log:[],vis:[0],fin:0,cartas:null,modo:c.modo,seg:c.seg,par:0,prev:null};
 c.modo==='ruta'?(reparte(),vMapa()):duelo()}
function reparte(){
 const l=fasesSel(),k=Math.min(3,l.length),G=S.G;
 G.cartas=[...Array(k)].map((_,i)=>{const t=l.slice(Math.floor(i*l.length/k),Math.floor((i+1)*l.length/k)),x=t[Math.floor(Math.random()*t.length)];return{op:x.op,f:x.f,n:genera(x.op,x.f),v:k===1?2:i+1}});guarda()}

// ---------- mapa ----------
const barra=(t,x='')=>`<header id="bar"><h2>${t}</h2>${x}<button class="ghost" data-a="son">${cfg().son?'Sonido: sí':'Sonido: no'}</button><button class="ghost" data-a="full">Pantalla completa</button><button class="ghost" data-a="menu">Salir</button></header>`;
function vMapa(){
 scr='mapa';clearInterval(tick);const G=S.G,e=eq()[G.turno];
 app.innerHTML=barra(`Turno de <span class="tag" style="--c:${e.c}">${esc(e.n)}</span>`,`<span>Ronda ${G.ronda}</span>${G.prev?'<button class="ghost" data-a="deshacer">Deshacer turno</button>':''}<button class="ghost" data-a="pasa">Pasar turno</button>`)
 +`<div id="mapwrap">${mapa(G.seg,eq())}</div><section id="cards"><p class="ask">${esc(e.n)}, ¿qué cuenta os atrevéis a resolver?${cfg().piz?` <span style="font-weight:500">${eq().map(q=>`<span class="mo">${esc(q.n)} ${moneda()} ${q.ram}</span>`).join('')}</span>`:''}</p><div class="deck" style="--n:${G.cartas.length}">${G.cartas.map((c,i)=>`<button class="card" data-carta="${i}"><small>${c.op==='+'?'Suma':'Resta'}, fase ${c.f}</small><span class="ej">${txt(c.op,c.n)}</span><span class="nm">${fase(c.op,c.f).t}</span><span class="st"><b>${c.v}</b>${c.v>1?'casillas':'casilla'}</span></button>`).join('')}</div></section>`;
 coloca();const w=$('#mapwrap');w.scrollLeft=sitio(Math.min(e.pos,7*G.seg),G.seg)[0]/1600*w.scrollWidth-w.clientWidth/2}
const lugar=(i,p)=>{const[x,y]=sitio(Math.max(0,Math.min(p,7*S.G.seg)),S.G.seg),n=eq().length;return[x+(i-(n-1)/2)*44,y]};
const pon=(i,x,y)=>{const g=$('#ave'+i);if(g)g.setAttribute('transform',`translate(${x} ${y+8})`)};
const coloca=()=>eq().forEach((e,i)=>{const p=lugar(i,e.pos);pon(i,...p)});
function vuela(i,pasos){return new Promise(async ok=>{
 const G=S.G,e=eq()[i],meta=7*G.seg;$('#aves')?.append($('#ave'+i));
 for(let k=0;k<pasos&&e.pos<meta;k++){const a=lugar(i,e.pos);e.pos++;const b=lugar(i,e.pos);son.paso();
  if(quieto||!$('#ave'+i)){pon(i,...b);continue}
  await new Promise(f=>{const t0=performance.now(),dur=430;const fr=t=>{const q=Math.min(1,(t-t0)/dur);pon(i,a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*70);q<1?requestAnimationFrame(fr):f()};requestAnimationFrame(fr)})}
 ok()})}
const aviso=t=>{const c=$('#cards');if(c)c.innerHTML=`<p class="ask" style="font-size:clamp(24px,2.6vw,42px);padding:26px 0">${t}</p>`};
const espera=ms=>new Promise(r=>setTimeout(r,ms));

async function trasReto(gana,ayudan){
 const G=S.G,i=G.turno,e=eq()[i];mov=true;vMapa();
 const viejo=e.pos;let lupa=false;
 if(gana){aviso(`<span class="tag" style="--c:${e.c}">${esc(e.n)}</span> avanza ${gana} ${gana>1?'casillas':'casilla'}`);await vuela(i,gana);
  const s=e.pos<7*G.seg&&especial(e.pos,G.seg);
  if(s==='turbo'){aviso('¡Turbo! Una casilla más');await espera(700);await vuela(i,1)}
  else lupa=s==='cofre'}
 else{aviso(`${esc(e.n)} guarda la partida aquí. ¡A la próxima!`);await espera(900)}
 for(const j of ayudan){const q=eq()[j];q.ram++;q.tot++;if(q.ram>=3){q.ram=0;aviso(`<span class="tag" style="--c:${q.c}">${esc(q.n)}</span> junta 3 monedas y avanza 1 casilla`);await vuela(j,1);await espera(500)}}
 mov=false;
 const p=Math.floor(e.pos/G.seg);
 if(e.pos>viejo&&p>Math.floor(viejo/G.seg)&&!G.vis.includes(p)){G.vis.push(p);await pueblo(p,e)}
 lupa?detective():finTurno()}
const pueblo=(p,e)=>new Promise(ok=>{const q=MUN[p];son.ok();
 dlg.innerHTML=`<div class="in pueblo">${p===7?jefe():img(monU(p),"mun")}<p>${esc(e.n)} ${p===7?'llega al castillo del':'desbloquea un mundo'}</p><h2 class="big">${p===7?"Glitch":q.n}</h2><p style="font-size:24px;margin:8px 0 18px">${p===7?"":"<b>Truco de cálculo:</b> "}${TRUCOS[p]}</p><button class="go" data-a="cierra">Seguir</button></div>`;
 dlg.addEventListener('close',()=>ok(),{once:true});dlg.showModal()});
function finTurno(){
 const G=S.G;G.turno++;
 if(G.turno>=eq().length){G.turno=0;G.ronda++;if(eq().some(e=>e.pos>=7*G.seg))return final()}
 reparte();vMapa()}

// ---------- reto ----------
function reto(c){
 const G=S.G;G.prev=null;G.prev=JSON.stringify(G);
 R0={...c,res:calc(c.op,c.n),err:0,inp:'',msg:'',fin:'',man:{},t:cfg().reloj};
 vReto();
 clearInterval(tick);if(R0.t)tick=setInterval(()=>{if(!R0||R0.fin)return clearInterval(tick);R0.t--;const r=$('#rel');if(r)r.textContent=R0.t+' s';if(R0.t<=0){R0.msg='Se ha acabado el tiempo.';acaba(false)}},1000)}
const cab=op=>op==='+'?['Paso','Acumulo','Me queda por pasar']:['Quito','Me queda','Falta por quitar'];
function tabla(op,n,filas){
 return`<table class="rej"><thead><tr>${cab(op).map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody><tr><td></td><td>${n[0]}</td><td>${n.slice(1).join(' + ')}</td></tr>${filas.map(f=>`<tr><td>${f.p}</td><td>${f.ac}</td><td>${f.q}</td></tr>`).join('')}</tbody></table>`}
const teclado=(q='')=>`<div class="kp">${[7,8,9,4,5,6,1,2,3].map(k=>`<button data-k="${k}" ${q}>${k}</button>`).join('')}<button class="del" data-k="B" ${q} aria-label="Borrar">⌫</button><button data-k="0" ${q}>0</button><button class="ok" data-k="E" ${q}>OK</button></div>`;
function vReto(){
 scr='reto';const r=R0,e=eq()[S.G.turno],F=fase(r.op,r.f),otros=eq().map((q,i)=>[q,i]).filter(([,i])=>i!==S.G.turno);
 const top=barra(`<span class="tag" style="--c:${e.c}">${esc(e.n)}</span>`,r.t&&!r.fin?`<b id="rel" style="font-size:30px">${r.t} s</b>`:'');
 if(r.fin){const filas=camino(r.op,r.n),bien=r.fin==='ok',v=bien?(r.err?1:r.v):0;
  app.innerHTML=top+`<main id="reto" style="--c:${e.c}"><div class="izq"><p class="big" role="status">${bien?(r.err?'¡Conseguido!':'¡Golpe perfecto!'):'Mirad este camino'}</p>${r.msg&&!bien?`<p class="hint">${r.msg}</p>`:''}<p class="op">${txt(r.op,r.n)} = <i>${r.res}</i></p><p class="fase">Un camino posible en la rejilla</p>${tabla(r.op,r.n,filas)}${recta(r.op,r.n[0],filas,0)}</div>
  <div class="der">${cfg().piz?`<h3>¿Qué otros equipos lo tenían bien en su pizarrita?</h3><div class="quien">${otros.map(([q,i])=>`<button data-man="${i}" style="--c:${q.c}" aria-pressed="${!!r.man[i]}">${hero(q)}${esc(q.n)}</button>`).join('')}</div>`:''}<button class="go" data-a="sale">${v?`Avanzar ${v} ${v>1?'casillas':'casilla'}`:'Seguir'}</button></div></main>`;return}
 app.innerHTML=top+`<main id="reto" style="--c:${e.c}"><div class="izq"><p class="fase">${r.op==='+'?'Suma':'Resta'}, fase ${r.f}. ${F.t}</p><p class="op">${txt(r.op,r.n)}</p>
 <div class="pl" aria-label="Quedan ${3-r.err} vidas">${[0,1,2].map(i=>corazon(i<3-r.err)).join('')}<span style="margin-left:8px">Vale ${r.err?1:r.v} ${!r.err&&r.v>1?'casillas':'casilla'}</span></div>
 ${r.msg?`<p class="hint" role="status">${r.msg}</p>`:''}
 ${escena(e,Math.min(7,Math.floor(e.pos/S.G.seg)))}</div>
 <div class="der">${r.inp?`<div class="ent">${r.inp}</div>`:'<div class="ent q">Escribid el resultado</div>'}${teclado()}</div></main>`}
function acaba(ok){clearInterval(tick);R0.fin=ok?'ok':'ko';ok?son.ok():son.mal();S.G.log.push({t:S.G.turno,op:R0.op,f:R0.f,ok:ok?1:0,e:R0.err});vReto()}
function falla(m){R0.err++;R0.inp='';R0.msg=m;if(R0.err>=3)return acaba(false);son.mal();vReto();$('.der .ent')?.classList.add('shake')}
function tecla(k){
 const r=R0;if(!r||r.fin)return;
 if(k==='B'){r.inp=r.inp.slice(0,-1);son.tec();return vReto()}
 if(k!=='E'){if(r.inp.length<4)r.inp=r.inp==='0'?k:r.inp+k;son.tec();return vReto()}
 if(!r.inp)return;const v=+r.inp;
 if(v===r.res)return acaba(true);
 falla(r.n.length===2?pista(r.op,r.n[0],r.n[1],v):(v>r.res?'Os habéis pasado.':'Os habéis quedado cortos.')+' Juntad primero los dos primeros números.')}

// ---------- detective ----------
function detective(){
 const l=fasesSel(),x=l[Math.floor(Math.random()*l.length)],F=fase(x.op,x.f),op=[{n:genera(x.op,x.f),f:x.f,ok:1}];let g=0;
 const N=FASES[x.op].length;
 while(op.length<4&&g++<900){const f=Math.max(1,Math.min(N,x.f+Math.floor(Math.random()*9)-4));if(op.some(o=>o.f===f))continue;const n=genera(x.op,f);if(!F.ok(...n))op.push({n,f,ok:0})}
 DT={...x,op4:op.sort(()=>Math.random()-.5),el:-1};vDet()}
function vDet(){
 scr='det';const q=DT,e=eq()[S.G.turno],h=q.el>=0,ok=h&&q.op4[q.el].ok;
 app.innerHTML=barra(`<span class="tag" style="--c:${e.c}">${esc(e.n)}</span> abre un cofre`)+`<main id="reto" style="grid-template-columns:minmax(0,1fr)"><div class="izq"><p class="big">${h?(ok?'¡Buen ojo!':'La buena era '+txt(q.op,q.op4.find(o=>o.ok).n)):`¿Cuál es de la fase ${q.f} de la ${q.op==='+'?'suma':'resta'}?`}</p><p class="hint">Fase ${q.f}: ${fase(q.op,q.f).t}</p><div class="opts">${q.op4.map((o,i)=>`<button data-det="${i}" class="${h?(o.ok?'si':i===q.el?'no':''):''}" ${h?'disabled style="opacity:1"':''}>${txt(q.op,o.n)}${h?`<small>Fase ${o.f}: ${fase(q.op,o.f).t}</small>`:''}</button>`).join('')}</div>${h?`<p style="text-align:center"><button class="go" data-a="saledet">${ok?'Avanzar 2 casillas':'Seguir'}</button></p>`:''}</div></main>`}
async function saleDet(){
 const G=S.G,e=eq()[G.turno],ok=DT.op4[DT.el].ok,v0=e.pos;vMapa();if(ok){mov=true;aviso(`${esc(e.n)} avanza 2 casillas`);await vuela(G.turno,2);mov=false;
  const p=Math.floor(e.pos/G.seg);if(p>Math.floor(v0/G.seg)&&!G.vis.includes(p)){G.vis.push(p);await pueblo(p,e)}}
 finTurno()}

// ---------- duelo ----------
const META=8;
function duelo(){
 const G=S.G,n=eq().length,pares=[];
 for(let k=1;k<n;k++)for(let i=0;i+k<n;i++)pares.push([i,i+k]);
 const l=fasesSel();DU={q:pares[G.par%pares.length],np:pares.length,pt:[0,0],inp:['',''],lk:[0,0],sec:[...Array(META)].map(()=>l[Math.floor(Math.random()*l.length)]),cu:[],gana:-1,on:false};
 DU.sec.sort((a,b)=>a.k-b.k);DU.cu=[0,1].map(()=>DU.sec.map(s=>genera(s.op,s.f)));DU.fa=[0,0];guarda();vDuelo()}
const pista2=g=>`<svg viewBox="0 0 1200 210" style="overflow:visible">${IMAGENES.mundo7?'':[-1200,0,1200].map(x=>im(fondo(6,300,53,'d'),x,0,1201,212)).join('')}${DU.q.map((t,i)=>{const v=META-DU.pt[1-i],x=i?690:40;return`<rect x="${x-6}" y="14" width="482" height="42" fill="#1b1333"/>${[...Array(META)].map((_,k)=>`<rect x="${x+(i?META-1-k:k)*59}" y="20" width="55" height="30" fill="${k<v?(v<3?'#ff3b5c':'#5ad66f'):'#4a4170'}"/>`).join('')}<g class="${g===1-i?'golpe':'bota'}">${im(heroU(eq()[t]),i?770:310,68,122,140)}</g>`}).join('')}${g>=0?`<path d="M600 90l14 34l36-6l-24 28l24 28l-36-6l-14 34l-14-34l-36 6l24-28l-24-28l36 6Z" fill="#ffd23f" stroke="#1b1333" stroke-width="6"/>`:''}</svg>`;
const lado=i=>{const t=eq()[DU.q[i]],s=DU.sec[DU.pt[i]];return s&&DU.on?`<h3>${esc(t.n)}: ${DU.pt[i]} de ${META} golpes</h3><p class="op">${txt(s.op,DU.cu[i][DU.pt[i]])}</p><div class="ent">${DU.inp[i]||'&nbsp;'}</div>${teclado(`data-l="${i}"`)}`:`<h3>${esc(t.n)}</h3>${hero(t,'gr')}`};
function vDuelo(){
 scr='duelo';app.innerHTML=barra(`<span class="tag" style="--c:${eq()[DU.q[0]].c}">${esc(eq()[DU.q[0]].n)}</span> contra <span class="tag" style="--c:${eq()[DU.q[1]].c}">${esc(eq()[DU.q[1]].n)}</span>`,DU.on?'':'<button data-a="yaduelo" style="background:#f6c453;color:#1c2b2a;font-size:24px;padding:4px 30px">¡Ya!</button>')
 +`<div id="pist"${IMAGENES.mundo7?` style="background:url(${IMAGENES.mundo7}) center 78%/cover"`:''}>${pista2()}</div><main id="duo">${[0,1].map(i=>`<section id="lado${i}" style="--c:${eq()[DU.q[i]].c}">${lado(i)}</section>`).join('')}</main>`}
function teclaD(i,k){
 const u2=DU;if(!u2||!u2.on||u2.gana>=0||Date.now()<u2.lk[i])return;const ent=()=>$(`#lado${i} .ent`);
 if(k==='B')u2.inp[i]=u2.inp[i].slice(0,-1);
 else if(k!=='E'){if(u2.inp[i].length<4)u2.inp[i]+=k}
 else if(u2.inp[i]){const s=u2.sec[u2.pt[i]],bien=+u2.inp[i]===calc(s.op,u2.cu[i][u2.pt[i]]);u2.inp[i]='';
  if(bien){S.G.log.push({t:u2.q[i],op:s.op,f:s.f,ok:1,e:u2.fa[i]});u2.fa[i]=0;u2.pt[i]++;son.ok();$('#pist').innerHTML=pista2(i);
   if(u2.pt[i]>=META)return finDuelo(i);$('#lado'+i).innerHTML=lado(i);return}
  if(!u2.fa[i])S.G.log.push({t:u2.q[i],op:s.op,f:s.f,ok:0,e:1});u2.fa[i]++;son.mal();u2.lk[i]=Date.now()+900;ent().innerHTML='Otra vez';ent().classList.add('shake','bad');setTimeout(()=>{const e=ent();if(e&&DU===u2){e.classList.remove('shake','bad');e.innerHTML=u2.inp[i]||'&nbsp;'}},900);return}
 ent().innerHTML=u2.inp[i]||'&nbsp;'}
function finDuelo(i){
 const G=S.G,t=eq()[DU.q[i]];DU.gana=i;t.gan++;G.par++;guarda();son.fin();const mas=G.par<DU.np;
 dlg.innerHTML=`<div class="in pueblo">${hero(t,'mun')}<h2 class="big">¡Gana ${esc(t.n)}!</h2><p style="font-size:24px;margin:8px 0 18px">${DU.pt[0]} a ${DU.pt[1]}. Combates ganados: ${eq().map(e=>`${esc(e.n)} ${e.gan}`).join(', ')}</p><button class="go" data-a="${mas?'otroduelo':'findd'}">${mas?'Siguiente combate':'Ver el final'}</button> ${mas?'<button data-a="findd">Terminar</button>':'<button data-a="otroduelo">Otro combate</button>'}</div>`;
 dlg.showModal()}

// ---------- final ----------
function final(){
 scr='fin';const G=S.G;G.fin=1;G.prev=null;guarda();son.fin();vFin()}
const orden=()=>eq().map((e,i)=>({...e,i})).sort((a,b)=>S.G.modo==='duelo'?b.gan-a.gan:b.pos-a.pos||b.tot-a.tot);
const igual=(a,b)=>S.G.modo==='duelo'?a.gan===b.gan:a.pos===b.pos&&a.tot===b.tot;
function filasInf(){const m={};S.G.log.forEach(l=>{const k=l.op+l.f;(m[k]=m[k]||{op:l.op,f:l.f,c:eq().map(()=>[0,0])}).c[l.t][1]++;if(l.ok&&!l.e)m[k].c[l.t][0]++});return Object.values(m).sort((a,b)=>a.op===b.op?a.f-b.f:a.op==='+'?-1:1)}
function vFin(){
 scr='fin';const o=orden(),gan=o.filter(e=>igual(e,o[0])),f=filasInf(),mx=o[0].pos||1,du2=S.G.modo==='duelo';
 app.innerHTML=barra('Fin de la partida')+`<main id="fin"><h2 class="big" style="text-align:center">${gan.length>1?'¡Empate entre '+gan.map(e=>esc(e.n)).join(' y ')+'!':'¡Gana el equipo '+esc(o[0].n)+'!'}</h2>
 <div class="pod">${o.map(e=>`<div>${hero(e)}${esc(e.n)}<span style="--c:${e.c};height:${70+130*(du2?e.gan/(o[0].gan||1):e.pos/mx)}px"><b>${du2?e.gan:e.pos}</b>${du2?'combates':`casillas, ${e.tot} monedas`}</span></div>`).join('')}</div>
 ${f.length?`<h3 style="margin-bottom:4px">Aciertos a la primera por fase</h3><p class="note" style="margin-bottom:10px">Cuentas resueltas sin fallos ni pistas, de todas las intentadas. Úsalo para decidir qué fase repasar.</p><div class="scroll"><table class="inf"><thead><tr><th>Fase</th>${eq().map(e=>`<th>${esc(e.n)}</th>`).join('')}</tr></thead><tbody>${f.map(r=>`<tr><td><b>${r.op==='+'?'Suma':'Resta'} ${r.f}</b>. ${fase(r.op,r.f).t}</td>${r.c.map(([a,b])=>`<td>${b?`<b>${a}</b> de ${b}`:''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
 <div class="acts" style="margin-top:22px"><button class="go" data-a="jugar">Jugar otra vez</button><button data-a="inicio">Cambiar opciones</button>${f.length?'<button data-a="copia" id="copia">Copiar el resumen</button>':''}</div></main>`}
const resumen=()=>`Fase\t${eq().map(e=>e.n).join('\t')}\n`+filasInf().map(r=>`${r.op==='+'?'Suma':'Resta'} ${r.f}. ${fase(r.op,r.f).t}\t${r.c.map(([a,b])=>b?`${a} de ${b}`:'').join('\t')}`).join('\n');

// ---------- acciones ----------
const vuelve=()=>{const G=S.G;G.modo==='duelo'?duelo():(G.cartas||reparte(),vMapa())};
const A={
 jugar:nueva,sigue:vuelve,inicio,fases:dFases,como:dComo,cierra:()=>dlg.close(),
 full:()=>{try{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p&&p.catch(()=>{})}catch(e){}},
 son:b=>{cfg().son^=1;guarda();b.textContent=cfg().son?'Sonido: sí':'Sonido: no'},
 menu:()=>{if(S.G?.fin)return inicio();dlg.innerHTML=`<div class="in"><h2>¿Salir de la partida?</h2><p style="margin:10px 0 18px">Si sales, puedes continuarla después desde la pantalla de inicio.</p><button class="go" data-a="cierra">Seguir jugando</button> <button data-a="sal">Salir</button> <button data-a="termina">Terminar y ver el resumen</button></div>`;dlg.showModal()},
 sal:()=>{dlg.close();if(scr==='reto')S.G=JSON.parse(S.G.prev);R0=null;guarda();inicio()},
 termina:()=>{dlg.close();clearInterval(tick);R0=null;final()},
 deshacer:()=>{S.G=JSON.parse(S.G.prev);guarda();vMapa()},
 pasa:()=>{S.G.prev=null;S.G.prev=JSON.stringify(S.G);finTurno()},
 sale:()=>{const r=R0;R0=null;trasReto(r.fin==='ok'?(r.err?1:r.v):0,Object.keys(r.man).filter(k=>r.man[k]).map(Number))},
 saledet:saleDet,yaduelo:()=>{DU.on=true;vDuelo()},otroduelo:()=>{dlg.close();duelo()},findd:()=>{dlg.close();final()},
 copia:b=>{(navigator.clipboard?navigator.clipboard.writeText(resumen()):Promise.reject()).then(()=>b.textContent='Copiado',()=>b.textContent='No se ha podido copiar')}};
const foco=id=>id&&document.getElementById(id)?.focus({preventScroll:true});
const TB=creaTabletas({$,app,dlg,esc,son,hero:Object.assign((e,cl)=>hero(e,cl),{jefe,mundo:k=>img(monU(k),'mun'),mal:k=>k===7?(IMAGENES.glitch?`<img src="${IMAGENES.glitch}" alt="">`:jefe()):img(spr('bug',BUG,BC[k]),'bota b2')}),teclado,recta,tabla,pista,fasesSel,cfg,guarda,full:A.full,inicio:()=>inicio(),pantalla:x=>{scr=x;clearInterval(tick)}});
let tk=-1e4; // al soltar una tecla que cambia la pantalla, el clic no debe caer en el botón nuevo
function pulsa(ev){
 if(ev.detail&&performance.now()-tk<450)return;
 const b=ev.target.closest('button');if(!b||b.disabled||mov&&!dlg.open)return;const s=b.dataset;
 if(s.k!==undefined)return; // las teclas van por pointerdown
 if(s.set){const v=s.v;cfg()[s.set]=/^\d+$/.test(v)?+v:v;guarda();const y=$('#ini form').scrollTop;inicio();$('#ini form').scrollTop=y;foco(b.id)}
 else if(s.av){const c=cfg(),i=+s.av,a=c.av[i];let n=a;do n=(n+1)%HER.length;while(c.av.some((x,j)=>j<c.n&&j!==i&&x===n));c.av[i]=n;if(c.nom[i]===HER[a].n||!c.nom[i].trim())c.nom[i]=HER[n].n;son.tec();guarda();const y=$('#ini form').scrollTop;inicio();$('#ini form').scrollTop=y;foco(b.id)}
 else if(s.pre){[...'+-'].forEach(o=>cfg().fs[o]=[...PRE[s.pre][o]]);guarda();inicio();foco(b.id)}
 else if(s.f){const op=s.f[0],n=+s.f.slice(1),l=cfg().fs[op],i=l.indexOf(n);cfg().fs={...cfg().fs,[op]:(i<0?[...l,n]:l.filter(x=>x!==n)).sort((a,b)=>a-b)};b.setAttribute('aria-pressed',i<0);guarda()}
 else if(s.carta)reto(S.G.cartas[s.carta])
 else if(s.man){R0.man[s.man]=!R0.man[s.man];b.setAttribute('aria-pressed',R0.man[s.man]);son.tec()}
 else if(s.det){DT.el=+s.det;const ok=DT.op4[DT.el].ok;ok?son.ok():son.mal();vDet()}
 else if(s.t)TB.click(b);
 else if(s.a)A[s.a]?.(b)}
document.addEventListener('click',pulsa);
const kd=b=>b.dataset.l!==undefined?teclaD(+b.dataset.l,b.dataset.k):TB.activa()?TB.tecla(b.dataset.k):tecla(b.dataset.k);
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(b){tk=performance.now();kd(b)}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b&&e.detail===0)kd(b)}); // teclado y accesibilidad
document.addEventListener('keydown',e=>{const tb=TB.activa();if(dlg.open||!tb&&(scr!=='reto'||!R0||R0.fin))return;
 const k=/^\d$/.test(e.key)?e.key:e.key==='Backspace'?'B':e.key==='Enter'&&!e.target.closest('button')?'E':'';if(k){e.preventDefault();tb?TB.tecla(k):tecla(k)}});
document.addEventListener('input',e=>{const i=e.target.dataset.nom;if(i!==undefined){cfg().nom[i]=e.target.value;guarda()}});
dlg.addEventListener('close',()=>{if(scr==='ini')inicio()});
dlg.addEventListener('cancel',e=>{if(scr==='duelo'&&DU.gana>=0)e.preventDefault()});

const hot=window.claude?.hot;
hot?.snapshot?.(()=>({S:scr==='reto'&&S.G?.prev?{...S,G:JSON.parse(S.G.prev)}:S,en:['mapa','reto','det','duelo','fin'].includes(scr)}));
const arranca=x=>{if(x?.S?.cfg)S={...x.S,cfg:{...S.cfg,...x.S.cfg}};if(TB.arranca())return;x?.en&&S.G?(S.G.fin?vFin():vuelve()):inicio()};
hot?.ready?hot.ready(arranca):arranca(hot?.data??{});
}
