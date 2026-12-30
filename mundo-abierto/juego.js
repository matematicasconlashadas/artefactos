'use strict';
{
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg'),KEY='mundo-abierto-1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL=['#c81d3a','#1c6dd0','#1b7f45','#7a3fb0'],T=Object.keys(TIPOS),MAPAS={E:'España',X:'Extremadura'};
const W=558,H=360,SET=2,DEF=2; // tamaño del mapa, puntos por cada tipo de lugar al final y puntos por defender
let S={cfg:{n:4,av:[0,1,2,3],nom:[0,1,2,3].map(i=>HER[i].n),ts:[...T],off:[],ron:5,reloj:0,piz:1,son:1},G:null};
const cfg=()=>S.cfg;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.cfg)S=s}catch(e){}
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const baraja=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const lug=id=>LUG.find(l=>l.id===id),letra=i=>'ABC'[i];

// ---------- sonido ----------
let ac;
const nota=(f,t=0,d=.16,v=.06,tipo='square')=>{if(!cfg().son)return;try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d)}catch(e){}};
const son={ok:()=>[523,659,784].forEach((f,i)=>nota(f,i*.09)),mal:()=>{nota(220,0,.2);nota(174,.14,.28)},tec:()=>nota(700,0,.04,.03),jefe:()=>[196,185,175,165].forEach((f,i)=>nota(f,i*.13,.2,.05,'sawtooth')),fin:()=>[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,i*.14,.26))};

// ---------- mapa ----------
const xy=(m,[lo,la])=>m==='X'?[(lo+9)*96.21,(40.68-la)*124.14]:lo<-13?[398+(lo+18.5)*29.53,262+(29.75-la)*33.56]:[(lo+12.75)*32.07,(44.15-la)*41.86];
const FOTO={};for(const[k,u]of[['E1','espana.png'],['E0','espana-niebla.png'],['X1','extremadura.png'],['X0','extremadura-niebla.png']]){const i=new Image();i.src=u;FOTO[k]=i}
const listas=Promise.all(Object.values(FOTO).map(i=>i.decode().catch(()=>{})));
function traza(c,l,mas=0){ // dibuja la forma del lugar: línea gruesa, río o círculo
 c.lineCap=c.lineJoin='round';c.lineWidth=(l.r?17:l.w)+mas;
 const ls=l.r?RIOS[l.r]:[l.g.map(p=>xy(l.m,p))];
 for(const q of ls){c.beginPath();q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));if(q.length===1)c.lineTo(q[0][0]+.1,q[0][1]);c.stroke()}}
const capa=Object.assign(document.createElement('canvas'),{width:W,height:H});
function recorta(c,m,ls,mas=0){const g=capa.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.strokeStyle='#000';ls.forEach(l=>traza(g,l,mas));g.globalCompositeOperation='source-in';g.drawImage(FOTO[m+1],0,0,W,H);c.drawImage(capa,0,0)}
function pintaMapa(m,modo,ls){
 listas.then(()=>{const v=$('#lienzo');if(!v)return;const c=v.getContext('2d');c.imageSmoothingEnabled=false;
  if(modo==='niebla'){c.drawImage(FOTO[m+0],0,0,W,H);recorta(c,m,ls,14);return}
  c.drawImage(FOTO[m+1],0,0,W,H);
  if(modo==='foco'){c.fillStyle='rgba(27,19,51,.36)';c.fillRect(0,0,W,H);c.strokeStyle='#ffd23f';traza(c,ls[0],6);recorta(c,m,ls);
   if(ls[0].r){c.lineCap='round';for(const[k,w]of[['#fff',5],['#1c62c4',2.6]]){c.strokeStyle=k;c.lineWidth=w;for(const q of RIOS[ls[0].r]){c.beginPath();q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}}}}})}
const pos=l=>{const[x,y]=xy(l.m,l.p);return`left:${(x/W*100).toFixed(2)}%;top:${(y/H*100).toFixed(2)}%`};
const mapa=(m,dentro,cl='')=>`<div class="mapa ${cl}"><canvas id="lienzo" width="${W}" height="${H}" role="img" aria-label="Mapa físico de ${MAPAS[m]}"></canvas>${dentro}</div>`;
const leyenda=`<div class="ley"><b>Altitud</b>${[['#7d4a6b','Más de 1.500 m'],['#b87a42','600 a 1.500 m'],['#f0d877','200 a 600 m'],['#5fb85a','0 a 200 m']].map(([c,t])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;

let scr='ini',M=null,vista='E',tick=null;
const eq=()=>S.G.eq;
const seg=(k,ops)=>`<div class="seg">${ops.map(([v,t])=>`<button type="button" id="o-${k}-${v}" data-set="${k}" data-v="${v}" aria-pressed="${cfg()[k]===v}">${t}</button>`).join('')}</div>`;
const juegan=()=>LUG.filter(l=>cfg().ts.includes(l.k)&&!cfg().off.includes(l.id));

// ---------- inicio ----------
function inicio(){
 scr='ini';clearInterval(tick);const c=cfg(),viva=S.G&&!S.G.fin,hay=juegan().length,pide=c.ron*c.n,vale=c.ts.length>=2&&hay>=pide;
 app.innerHTML=`<main id="ini"><div class="pic">${portada()}<div><h1>Mundo Abierto</h1><p>El Glitch ha cubierto el mapa de niebla. Explorad, poned banderas y recuperadlo.</p></div></div>
 <form onsubmit="return false">
 <div class="row"><b>Equipos</b>${seg('n',[[2,'2'],[3,'3'],[4,'4']])}<span></span><div class="names">${COL.slice(0,c.n).map((k,i)=>`<div class="eqp"><button type="button" id="av${i}" data-av="${i}" aria-label="Cambiar el héroe del equipo ${i+1}">${hero({av:c.av[i],c:k})}</button><input id="nom${i}" data-nom="${i}" maxlength="16" value="${esc(c.nom[i])}" aria-label="Nombre del equipo ${i+1}"></div>`).join('')}</div><span></span><p class="note">Toca un héroe para cambiarlo.</p></div>
 <div class="row"><b>Lugares</b><div class="seg">${T.map(z=>`<button type="button" id="z-${z}" data-tema="${z}" aria-pressed="${c.ts.includes(z)}">${ico(z)}${TIPOS[z].n}</button>`).join('')}</div>${vale?'':`<span></span><p class="note" role="status"><b>${c.ts.length<2?'Elige al menos dos tipos de lugar.':`Hacen falta ${pide} lugares y hay ${hay}. Añade tipos o quita rondas.`}</b></p>`}</div>
 <div class="row"><b>Duración</b>${seg('ron',[3,4,5,6].map(d=>[d,`${d} rondas`]))}<span></span><p class="note">${pide} lugares por explorar: uno por equipo y ronda.</p></div>
 <div class="row"><b>Reloj</b>${seg('reloj',[[0,'Sin reloj'],[60,'1 minuto'],[90,'1 min y medio']])}</div>
 <div class="row"><b>Pizarritas</b>${seg('piz',[[1,'Todos responden siempre'],[0,'Solo el equipo que juega']])}</div>
 <div class="acts"><button type="button" class="go" data-a="jugar" ${vale?'':'disabled'}>Empezar</button>${viva?'<button type="button" data-a="sigue">Continuar la partida</button>':''}<button type="button" data-a="como">Cómo se juega</button><button type="button" data-a="lista">Ver los retos</button><button type="button" data-a="full">Pantalla completa</button></div>
 </form></main>`}
function dComo(){
 dlg.innerHTML=`<div class="in how"><h2>Cómo se juega</h2><ol>
 <li>Hay dos mapas, España y Extremadura. En su turno, el equipo elige una señal del mapa.</li>
 <li>Primero dice cómo se llama el lugar que brilla: 1 punto. Después resuelve su reto: 2 puntos a la primera y 1 a la segunda.</li>
 <li>Si supera el reto, pone su bandera y se levanta la niebla. Si no, el lugar sigue libre para cualquiera.</li>
 <li>Los demás responden en su pizarrita. Cada 2 aciertos dan 1 punto.</li>
 <li>El Glitch ataca a mitad de partida y al final: borra los nombres del mapa y cada equipo debe encontrar uno de sus lugares. Si acierta, gana ${DEF} puntos. Si falla, pierde esa bandera, pero no los puntos.</li>
 <li>Al final, cada tipo de lugar distinto con bandera da ${SET} puntos más. Compensa explorar de todo.</li></ol>
 <h3>Para cerrar en clase</h3><p>El juego muestra los aciertos por tipo de lugar y los retos para repasar. Pregunta: ¿qué une las montañas, los ríos y las costas que habéis visitado? ¿Qué norma pondríais para cuidar uno de esos paisajes?</p><p class="note" style="margin-top:14px">Mapas hechos con datos de Natural Earth y Terrain Tiles (Mapzen: SRTM, EU-DEM y ETOPO1).</p><p style="margin-top:16px"><button class="go" data-a="cierra">Entendido</button></p></div>`;dlg.showModal()}
function dLista(){
 dlg.innerHTML=`<div class="in lis"><h2>Los ${LUG.length} lugares, sus retos y sus soluciones</h2><p class="note">Toca un lugar para quitarlo o volver a ponerlo. Mejor revisarlos sin la clase delante.</p>${T.map(z=>`<h3>${ico(z)} ${TIPOS[z].n}</h3>${LUG.filter(l=>l.k===z).map(l=>`<button type="button" data-lug="${l.id}" aria-pressed="${!cfg().off.includes(l.id)}"><span><b>${l.n}${l.m==='X'?' (Extremadura)':''}.</b> ${l.q}</span><small>${solucion(l)}.</small></button>`).join('')}`).join('')}<p><button class="go" data-a="cierra">Listo</button></p></div>`;dlg.showModal()}

// ---------- partida ----------
function nueva(){
 const c=cfg();S.G={eq:COL.slice(0,c.n).map((k,i)=>({n:c.nom[i].trim()||HER[c.av[i]].n,c:k,av:c.av[i],pt:0,mon:0})),ts:T.filter(t=>c.ts.includes(t)),ids:juegan().map(l=>l.id),ron:c.ron,r:1,turno:0,due:{},log:[],atq:null,fin:0,prev:null,aviso:''};
 vista='E';guarda();vBase()}
const libres=()=>S.G.ids.filter(id=>S.G.due[id]===undefined);
const suyos=i=>Object.keys(S.G.due).filter(id=>S.G.due[id]===i);
const tipos=i=>S.G.ts.filter(t=>suyos(i).some(id=>lug(id).k===t));
const ataques=()=>S.G.ron<4?[S.G.ron]:[Math.floor(S.G.ron/2),S.G.ron];
const barra=(t,x='')=>`<header id="bar"><h2>${t}</h2>${x}<button data-a="son">${cfg().son?'Sonido: sí':'Sonido: no'}</button><button data-a="full">Pantalla completa</button><button data-a="menu">Salir</button></header>`;
const pts=n=>n===1?'1 punto':n+' puntos';
function lateral(act){
 const G=S.G,p=ataques().find(r=>r>=G.r);
 return`<aside id="lat">${eq().map((e,i)=>`<div class="pan ${i===act?'ya':''}" style="--c:${e.c}">${hero(e)}<div><b>${esc(e.n)}</b><p><strong>${e.pt}</strong> ${e.pt===1?'punto':'puntos'}${cfg().piz&&e.mon?` ${moneda()}`:''}</p></div><div class="kin">${G.ts.map(t=>ico(t,tipos(i).includes(t)?'ico':'ico no0')).join('')}</div></div>`).join('')}
 <div class="gl">${jefe()}<p>${G.atq?'<b>¡El Glitch ataca!</b>Ha borrado los nombres del mapa.':p===G.r?'<b>El Glitch ataca al acabar esta ronda.</b>Recordad dónde están vuestras banderas.':`<b>El Glitch ataca al acabar la ronda ${p}.</b>Recordad dónde están vuestras banderas.`}</p></div></aside>`}
function vBase(){
 scr='base';clearInterval(tick);const G=S.G,e=eq()[G.turno],de=Object.keys(G.due).map(lug).filter(l=>l.m===vista),li=libres().map(lug).filter(l=>l.m===vista);
 app.innerHTML=barra(`Ronda ${G.r} de ${G.ron}. Turno de <span class="tag" style="--c:${e.c}">${esc(e.n)}</span>`,`${Object.keys(MAPAS).map(k=>`<button class="mp" data-mapa="${k}" aria-pressed="${vista===k}">${MAPAS[k]}</button>`).join('')}${G.prev?'<button data-a="deshacer">Deshacer turno</button>':''}`)+
 `<main id="base"><div class="zona">${mapa(vista,leyenda+li.map(l=>`<button class="se" data-ir="${l.id}" style="${pos(l)};--k:${TIPOS[l.k].c}" aria-label="Explorar un lugar de tipo ${TIPOS[l.k].n}">${ico(l.k)}</button>`).join('')+de.map(l=>`<div class="ban ${xy(l.m,l.p)[0]>500?'der':''}" style="${pos(l)};--c:${eq()[G.due[l.id]].c}">${ico(l.k)}<span>${l.n}</span></div>`).join(''))}
 <p class="ask" role="status">${G.aviso||`${esc(e.n)}, ¿qué lugar queréis explorar?`}</p></div>${lateral(G.turno)}</main>`;
 pintaMapa(vista,'niebla',de)}
function ir(id){
 const G=S.G,l=lug(id);G.aviso='';G.prev=null;G.prev=JSON.stringify(G);
 const cerca=l.no?baraja(l.no).slice(0,2):baraja(LUG.filter(x=>x.k===l.k&&x.m===l.m&&x!==l)).slice(0,2).map(x=>x.n);
 M={id,fase:'nom',nom:baraja([l.n,...cerca]),nok:0,err:0,fin:'',msg:'',man:{},t:cfg().reloj};
 if(l.t==='dec')M.or=baraja([0,1,2]),M.mal=[];
 if(l.t==='cla')M.or=baraja(l.i.map((_,i)=>i)),M.s={},M.bien={};
 if(l.t==='ord'){do M.or=baraja(l.pasos.map((_,i)=>i));while(M.or.every((x,i)=>x===i));M.s=[]}
 son.tec();vMis()}
function reloj(){clearInterval(tick);if(M.t)tick=setInterval(()=>{if(!M||M.fin)return clearInterval(tick);if(dlg.open)return;M.t--;const r=$('#rel');if(r)r.textContent=M.t+' s';if(M.t<=0){M.msg='Se ha acabado el tiempo.';acaba(false)}},1000)}

// ---------- reto ----------
const VISTA={
 dec:(m,f)=>`<div class="dec">${M.or.map((o,i)=>{const[t,w]=m.o[o],mal=M.mal.includes(o);return`<button id="op${i}" data-op="${o}" class="${f&&!o?'si':mal?'no':''}" ${f||mal?'disabled':''}><b>${letra(i)}</b>${t}${f||mal?`<small>${w}</small>`:''}</button>`}).join('')}</div>`,
 cla:(m,f)=>`<div class="cla">${M.or.map(i=>{const[t,k,w]=m.i[i],b=M.bien[i];return`<div class="it ${f||b?'si':''}"><span>${t}</span>${f||b?`<span class="rs">${m.c[k]}</span>`:`<div class="bs">${m.c.map((c,x)=>`<button id="c${i}-${x}" data-it="${i}" data-c="${x}" aria-pressed="${M.s[i]===x}">${c}</button>`).join('')}</div>`}${f?`<small>${w}</small>`:''}</div>`}).join('')}</div>`,
 ord:(m,f)=>f?`<div class="ord uno">${m.pasos.map((p,i)=>`<div class="si"><b>${i+1}</b>${p}</div>`).join('')}</div>`:`<div class="ord">${M.or.map(i=>{const k=M.s.indexOf(i);return`<button id="p${i}" data-paso="${i}" class="${k>=0?'on':''}"><b>${k>=0?k+1:''}</b>${m.pasos[i]}</button>`}).join('')}</div>`};
const listo=m=>m.t==='cla'?m.i.every((_,i)=>M.bien[i]||M.s[i]!==undefined):M.s.length===m.pasos.length;
const guia={dec:'Los demás, escribid la letra en la pizarrita.',cla:'Tocad una respuesta en cada línea.',ord:'Tocad los pasos en orden.'};
const gana=()=>M.fin==='ok'?(M.err?1:2):0;
function vMis(){
 scr='mis';const m=lug(M.id),e=eq()[S.G.turno],ti=TIPOS[m.k],f=!!M.fin,nom=M.fase==='nom',g=gana(),otros=eq().map((q,i)=>[q,i]).filter(([,i])=>i!==S.G.turno);
 const izq=`<div class="izq">${mapa(m.m,`<span class="pin" style="${pos(m)}"></span>`)}${nom?'':`<p class="lugar">${ico(m.k)} ${m.n}</p>`}${f?`${cfg().piz?`<h3>¿Qué otros equipos lo tenían bien?</h3><div class="quien">${otros.map(([q,i])=>`<button id="q${i}" data-man="${i}" style="--c:${q.c}" aria-pressed="${!!M.man[i]}">${hero(q)}${esc(q.n)}</button>`).join('')}</div>`:''}`:''}</div>`;
 const vale=(t,n)=>`<div class="vale">${t}<b>+${n}</b></div>`;
 const der=nom?`<div class="preg"><h2>${ti.q}</h2>${vale('nombre',1)}</div><div class="dec">${M.nom.map((n,i)=>`<button id="n${i}" data-nombre="${i}"><b>${letra(i)}</b>${n}</button>`).join('')}</div><div class="pie"><span class="note">${cfg().piz?'Los demás, escribid también el nombre.':''}</span><button data-a="otro">Elegir otro lugar</button></div>`
 :f?`<p class="big" role="status">${g===2?'¡A la primera!':g?'¡Conseguido!':'Así se resuelve'}</p>${M.msg&&!g?`<p class="hint">${M.msg}</p>`:''}<p class="rep0">${m.q}</p>${VISTA[m.t](m,1)}${m.x?`<p class="hint">${m.x}</p>`:''}<div class="pie"><button class="go" data-a="sale">${g?`Poner la bandera +${g}`:'Seguir'}</button></div>`
 :`<div class="preg"><h2>${m.q}</h2>${vale('reto',M.err?1:2)}</div>${M.msg?`<p class="hint" role="status">${M.msg}</p>`:''}${VISTA[m.t](m)}<div class="pie"><span class="note">${m.t==='dec'&&!cfg().piz?'Tocad la mejor respuesta.':guia[m.t]}</span>${m.t==='dec'?'':`${m.t==='ord'&&M.s.length?'<button data-a="limpia">Vaciar</button>':''}<button class="go" data-a="prueba" ${listo(m)?'':'disabled'}>Comprobar</button>`}</div>`;
 app.innerHTML=barra(`<span class="tag" style="--c:${e.c}">${esc(e.n)}</span> ${nom?ti.n:m.n}`,M.t&&!f&&!nom?`<b id="rel" style="font-size:30px">${M.t} s</b>`:'')+`<main id="mis" class="${f?'fin1':''} ${!nom&&m.t==='cla'?'anc':''}" style="--k:${ti.c}">${izq}<div class="der">${der}</div></main>`;
 pintaMapa(m.m,'foco',[m])}
function nombra(i){
 const m=lug(M.id);M.nok=M.nom[i]===m.n?1:0;M.fase='reto';
 if(M.nok){eq()[S.G.turno].pt++;son.ok()}else son.mal();
 const es=/^(los|las)/.test(art(m.n))?'Son':'Es';M.msg=M.nok?`¡Sí! ${es} ${art(m.n)}. Ya tenéis 1 punto.`:`${es} ${art(m.n)}. Aún podéis conseguir la bandera con el reto.`;vMis();reloj()}
const ART={la:/^(Meseta|Cordillera|Depresión|Costa|Punta|Sierra|Garganta)/,los:/^(Montes|Pirineos|Sistemas|Arribes|Picos)/,las:/^(Rías|Villuercas|Vegas)/,el:/^(Sistema |Río|Cabo|Golfo|Mar|Delta|Alto|Embalse|Tajo)/};
const art=n=>{for(const a in ART)if(ART[a].test(n))return`${a} <b>${a==='el'||a==='la'||a==='los'?n.replace(/^(Río|Cabo|Golfo|Costa|Punta|Montes|Embalse|Delta|Garganta|Cordillera|Depresión|Sierra (?=de))/,x=>x.toLowerCase()):n}</b>`;return`<b>${n}</b>`};
function acaba(ok){clearInterval(tick);M.fin=ok?'ok':'ko';ok?son.ok():son.mal();S.G.log.push({t:S.G.turno,m:M.id,n:M.nok,ok:ok&&!M.err?1:0});vMis();$('#mis').scrollTop=0}
function falla(msg){M.err++;M.msg=msg;if(M.err>=2)return acaba(false);son.mal();vMis();$('.hint')?.classList.add('shake')}
function decide(o){if(!o)return acaba(true);M.mal.push(o);falla('Esa no es. Leed por qué y probad otra vez.')}
function prueba(){
 const m=lug(M.id);if(!listo(m))return;
 if(m.t==='cla'){let n=0;m.i.forEach((x,i)=>{if(M.bien[i])return;if(M.s[i]===x[1])M.bien[i]=1;else{n++;delete M.s[i]}});return n?falla(M.err?'':`Casi. ${n===1?'Falta una':'Faltan '+n} por colocar bien.`):acaba(true)}
 let k=0;while(k<m.pasos.length&&M.s[k]===k)k++;if(k===m.pasos.length)return acaba(true);M.s=M.s.slice(0,k);falla(M.err?'':k?`${k===1?'El primero está':'Los '+k+' primeros están'} en su sitio. Seguid desde ahí.`:'El primero es otro. Pensadlo de nuevo.')}
// Pizarritas: cada dos aciertos, un punto
function monedas(man){const l=[];for(const i of Object.keys(man).filter(k=>man[k]).map(Number)){const q=eq()[i];q.mon++;if(q.mon>=2){q.mon=0;q.pt++;l.push(esc(q.n))}}return l.length?` ${l.join(' y ')} ${l.length>1?'suman':'suma'} 1 punto por ${l.length>1?'sus':'su'} pizarrita${l.length>1?'s':''}.`:''}
function trasReto(){
 const G=S.G,e=eq()[G.turno],m=lug(M.id),g=gana(),man=M.man;M=null;vista=m.m;
 if(g){e.pt+=g;G.due[m.id]=G.turno}
 G.aviso=(g?`Bandera de ${esc(e.n)} en ${art(m.n)}.`:`${art(m.n).replace(/^./,x=>x.toUpperCase())} sigue${/^(los|las)/.test(art(m.n))?'n':''} en la niebla.`)+monedas(man);
 G.turno++;
 if(G.turno>=eq().length||!libres().length){G.turno=0;if(ataques().includes(G.r)||!libres().length){G.prev=null;return ataca()}G.r++}
 G.aviso+=` Turno de ${esc(eq()[G.turno].n)}.`;guarda();vBase()}

// ---------- ataque del Glitch ----------
function ataca(){S.G.aviso='';S.G.atq={i:0};prepara();son.jefe();guarda();vAtaque()}
function prepara(){
 const G=S.G,a=G.atq,ya=(G.vis=G.vis||[]),mios=suyos(a.i),nue=mios.filter(x=>!ya.includes(x)),de=nue.length?nue:mios.length?mios:G.ids;
 const id=baraja(de)[0],m=lug(id);ya.push(id);
 const res=baraja(G.ids.filter(x=>x!==id&&lug(x).m===m.m)),ig=res.filter(x=>lug(x).k===m.k),ot=res.filter(x=>lug(x).k!==m.k);
 Object.assign(a,{id,mia:mios.length>0,ops:baraja([id,...ig.slice(0,5),...ot].slice(0,8)),x:'',man:{}})}
function vAtaque(){
 scr='atq';clearInterval(tick);const G=S.G,a=G.atq,e=eq()[a.i],m=lug(a.id),ok=a.x===a.id,otros=eq().map((q,i)=>[q,i]).filter(([,i])=>i!==a.i);
 const num=a.ops.indexOf(a.id)+1,ult=a.i>=eq().length-1;
 app.innerHTML=barra(`Ataque del Glitch. Defiende <span class="tag" style="--c:${e.c}">${esc(e.n)}</span>`)+`<main id="base" class="atq ${a.x?"visto":""}"><div class="zona">${mapa(m.m,a.ops.map((id,i)=>`<button class="se nu ${a.x?(id===a.id?'bien':id===a.x?'mal':'ap'):''}" data-num="${id}" ${a.x?'disabled':''} style="${pos(lug(id))}" aria-label="Número ${i+1}">${i+1}</button>`).join('')+(a.x?`<div class="ban solo ${xy(m.m,m.p)[0]>500?'der':''}" style="${pos(m)};--c:${ok&&a.mia?e.c:'#1b1333'}"><span>${m.n}</span></div>`:''))}
 <p class="ask" role="status">${a.x?(ok?`¡Defendido! ${esc(e.n)} gana ${pts(DEF)}.`:`Era el número ${num}. ${a.mia?'La niebla vuelve a cubrir ese lugar.':'No perdéis nada.'}`):`Tocad en el mapa: <b>${m.n}</b>`}</p></div>
 <aside id="lat"><div class="gl gr">${jefe()}<p><b>¡El Glitch ha borrado los nombres!</b>${a.mia?`${esc(e.n)} tiene una bandera en este lugar. Si no lo encuentra, la pierde.`:`${esc(e.n)} no tiene banderas: puede ganar ${DEF} puntos sin arriesgar nada.`}</p></div>
 ${a.x?`${cfg().piz&&otros.length?`<h3>¿Quién más lo tenía bien?</h3><div class="quien">${otros.map(([q,i])=>`<button id="q${i}" data-man="${i}" style="--c:${q.c}" aria-pressed="${!!a.man[i]}">${hero(q)}${esc(q.n)}</button>`).join('')}</div>`:''}<button class="go" data-a="sigueAtq">${!ult?'Siguiente equipo':G.r>=G.ron||!libres().length?'Ver el final':'Empezar la ronda '+(G.r+1)}</button>`:cfg().piz?'<p class="hint">Los demás, escribid el número en la pizarrita antes de que respondan.</p>':''}</aside></main>`;
 pintaMapa(m.m,a.x?'foco':'todo',[m])}
function defiende(id){const G=S.G,a=G.atq,e=eq()[a.i];a.x=id;if(id===a.id){e.pt+=DEF;son.ok()}else{if(a.mia)delete G.due[a.id];son.mal()}guarda();vAtaque()}
function sigueAtq(){const G=S.G,a=G.atq;monedas(a.man);if(a.i<eq().length-1){a.i++;prepara();son.jefe();guarda();return vAtaque()}
 G.atq=null;if(G.r>=G.ron||!libres().length)return final();G.r++;guarda();vBase()}

// ---------- final ----------
function final(){const G=S.G;if(!G.fin){G.fin=1;G.prev=G.atq=null;eq().forEach((e,i)=>{e.set=tipos(i).length;e.ban=suyos(i).length;e.tot=e.pt+e.set*SET})}guarda();son.fin();vFin()}
const igual=(a,b)=>a.tot===b.tot&&a.ban===b.ban;
const filas=()=>S.G.ts.map(z=>({z,c:eq().map((_,t)=>{const l=S.G.log.filter(x=>x.t===t&&lug(x.m).k===z);return[l.filter(x=>x.n).length,l.filter(x=>x.ok).length,l.length]})})).filter(f=>f.c.some(x=>x[2]));
function vFin(){
 scr='fin';clearInterval(tick);const G=S.G,o=[...eq()].sort((a,b)=>b.tot-a.tot||b.ban-a.ban),g=o.filter(e=>igual(e,o[0])),mx=o[0].tot||1,f=filas(),rep=[...new Set(G.log.filter(l=>!l.ok||!l.n).map(l=>l.m))].map(lug),n=Object.keys(G.due).length;
 app.innerHTML=barra('Fin de la partida')+`<main id="fin"><h2 class="big" style="text-align:center">${g.length>1?'¡Empate entre '+g.map(e=>esc(e.n)).join(' y ')+'!':'¡Gana el equipo '+esc(o[0].n)+'!'}</h2>
 <div class="pod">${o.map(e=>`<div>${hero(e)}${esc(e.n)}<span style="--c:${e.c};min-height:${100+90*e.tot/mx}px"><b>${e.tot}</b>${e.tot===1?'punto':'puntos'}<br>${e.set*SET} por tipos distintos</span></div>`).join('')}</div>
 <p style="text-align:center;font-weight:700;font-size:clamp(20px,1.6vw,28px)">Entre todos habéis recuperado ${n===1?'1 lugar':n+' lugares'} del mapa.</p><p class="note" style="text-align:center">Si hay empate a puntos, gana quien tenga más banderas.</p>
 <h3>Vuestra norma para cuidar el paisaje</h3><p style="font-size:clamp(19px,1.5vw,26px)">Cada equipo elige uno de los lugares que ha visitado y propone una norma para protegerlo.</p>
 ${f.length?`<h3>Aciertos por tipo de lugar</h3><p class="note">Nombres bien puestos en el mapa y retos resueltos a la primera.</p><div class="scroll"><table class="inf"><thead><tr><th>Tipo</th>${eq().map(e=>`<th>${esc(e.n)}</th>`).join('')}</tr></thead><tbody>${f.map(r=>`<tr><td>${ico(r.z)} <b>${TIPOS[r.z].n}</b></td>${r.c.map(([a,b,c])=>`<td>${c?`Nombre <b>${a}</b> de ${c}, reto <b>${b}</b> de ${c}`:''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
 ${rep.length?`<h3>Lugares para repasar</h3><div class="rep">${rep.map(m=>`<p><b>${m.n}. ${m.q}</b>${solucion(m)}.</p>`).join('')}</div>`:''}
 <div class="acts" style="margin-top:22px"><button class="go" data-a="jugar">Jugar otra vez</button><button data-a="inicio">Cambiar opciones</button>${f.length?'<button data-a="copia">Copiar el resumen</button>':''}</div></main>`}
const resumen=()=>`Tipo\t${eq().map(e=>e.n).join('\t')}\n`+filas().map(r=>`${TIPOS[r.z].n}\t${r.c.map(([a,b,c])=>c?`nombre ${a} de ${c}, reto ${b} de ${c}`:'').join('\t')}`).join('\n');

// ---------- acciones ----------
const vuelve=()=>S.G.atq?vAtaque():vBase();
const atras=()=>{S.G=JSON.parse(S.G.prev);M=null};
const A={
 jugar:nueva,sigue:vuelve,inicio,como:dComo,lista:dLista,cierra:()=>dlg.close(),prueba,sale:trasReto,sigueAtq,
 otro:()=>{atras();vBase()},limpia:()=>{M.s=[];vMis()},
 full:()=>{try{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p&&p.catch(()=>{})}catch(e){}},
 son:b=>{cfg().son^=1;guarda();b.textContent=cfg().son?'Sonido: sí':'Sonido: no'},
 menu:()=>{if(S.G?.fin)return inicio();dlg.innerHTML=`<div class="in"><h2>¿Salir de la partida?</h2><p style="margin:10px 0 18px">Si sales, puedes continuarla después desde la pantalla de inicio.</p><button class="go" data-a="cierra">Seguir jugando</button> <button data-a="sal">Salir</button> <button data-a="termina">Terminar y ver el resumen</button></div>`;dlg.showModal()},
 sal:()=>{dlg.close();clearInterval(tick);if(scr==='mis')atras();guarda();inicio()},
 termina:()=>{dlg.close();clearInterval(tick);M=null;final()},
 deshacer:()=>{atras();guarda();vBase()},
 copia:b=>{(navigator.clipboard?navigator.clipboard.writeText(resumen()):Promise.reject()).then(()=>b.textContent='Copiado',()=>b.textContent='No se ha podido copiar')}};
const repinta=(b,f,sel)=>{const y=$(sel)?.scrollTop;f();if($(sel))$(sel).scrollTop=y;b.id&&document.getElementById(b.id)?.focus({preventScroll:true})};
let ult=-1e4; // un doble toque no debe caer en el botón que aparece debajo
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b||b.disabled)return;const s=b.dataset;
 if(s.ir||s.nombre||s.op||s.num||s.a){const t=performance.now();if(ev.detail&&t-ult<400)return;ult=t}
 const c=cfg();
 if(s.set){c[s.set]=+s.v;guarda();repinta(b,inicio,'#ini form')}
 else if(s.av){const i=+s.av,a=c.av[i];let n=a;do n=(n+1)%HER.length;while(c.av.some((x,j)=>j<c.n&&j!==i&&x===n));c.av[i]=n;if(c.nom[i]===HER[a].n||!c.nom[i].trim())c.nom[i]=HER[n].n;son.tec();guarda();repinta(b,inicio,'#ini form')}
 else if(s.tema){c.ts=c.ts.includes(s.tema)?c.ts.filter(z=>z!==s.tema):[...c.ts,s.tema];guarda();repinta(b,inicio,'#ini form')}
 else if(s.lug){c.off=c.off.includes(s.lug)?c.off.filter(x=>x!==s.lug):[...c.off,s.lug];b.setAttribute('aria-pressed',!c.off.includes(s.lug));guarda()}
 else if(s.mapa){vista=s.mapa;son.tec();vBase()}
 else if(s.ir)ir(s.ir)
 else if(s.nombre)nombra(+s.nombre)
 else if(s.op)decide(+s.op)
 else if(s.num)defiende(s.num)
 else if(s.it){M.s[s.it]=+s.c;son.tec();repinta(b,vMis,'#mis')}
 else if(s.paso){const p=+s.paso,k=M.s.indexOf(p);k>=0?M.s=M.s.slice(0,k):M.s.push(p);son.tec();repinta(b,vMis,'#mis')}
 else if(s.man){const o=scr==='atq'?S.G.atq:M;o.man[s.man]=!o.man[s.man];b.setAttribute('aria-pressed',o.man[s.man]);son.tec();guardaAtq()}
 else if(s.a)A[s.a]?.(b)});
const guardaAtq=()=>{if(scr==='atq')guarda()};
dlg.addEventListener('close',()=>{if(scr==='ini')inicio()});
document.addEventListener('input',e=>{const i=e.target.dataset.nom;if(i!==undefined){cfg().nom[i]=e.target.value;guarda()}});

const hot=window.claude?.hot;
hot?.snapshot?.(()=>({S:scr==='mis'&&S.G?.prev?{...S,G:JSON.parse(S.G.prev)}:S,en:scr!=='ini'}));
const arranca=x=>{if(x?.S?.cfg)S=x.S;x?.en&&S.G?(S.G.fin?vFin():vuelve()):inicio()};
hot?.ready?hot.ready(arranca):arranca(hot?.data??{});
}
