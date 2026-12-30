'use strict';
{
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg'),KEY='vida-extra-1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL=['#c81d3a','#1c6dd0','#1b7f45','#7a3fb0'],Z=Object.keys(ZONAS);
const TOPE=10,SEGURO=6,INICIO=4; // altura máxima de una barra, altura que resiste un ataque y altura al empezar
let S={cfg:{n:4,av:[0,1,2,3],nom:[0,1,2,3].map(i=>HER[i].n),zs:[...Z],off:[],dias:5,reloj:0,piz:1,son:1},G:null};
const cfg=()=>S.cfg;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.cfg)S=s}catch(e){}
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const baraja=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mis=id=>MIS.find(m=>m.id===id),letra=i=>'ABC'[i];

// ---------- sonido ----------
let ac;
const nota=(f,t=0,d=.16,v=.06,tipo='square')=>{if(!cfg().son)return;try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d)}catch(e){}};
const son={ok:()=>[523,659,784].forEach((f,i)=>nota(f,i*.09)),mal:()=>{nota(220,0,.2);nota(174,.14,.28)},tec:()=>nota(700,0,.04,.03),jefe:()=>[196,185,175,165].forEach((f,i)=>nota(f,i*.13,.2,.05,'sawtooth')),fin:()=>[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,i*.14,.26))};

let scr='ini',M=null,mov=false,tick=null;
const eq=()=>S.G.eq,espera=ms=>new Promise(r=>setTimeout(r,quieto?Math.min(ms,500):ms));
const seg=(k,ops)=>`<div class="seg">${ops.map(([v,t])=>`<button type="button" id="o-${k}-${v}" data-set="${k}" data-v="${v}" aria-pressed="${cfg()[k]===v}">${t}</button>`).join('')}</div>`;
const entran=z=>MIS.filter(m=>m.z===z&&!cfg().off.includes(m.id));

// ---------- inicio ----------
function inicio(){
 scr='ini';clearInterval(tick);const c=cfg(),viva=S.G&&!S.G.fin,vale=c.zs.length>=3;
 app.innerHTML=`<main id="ini"><div class="pic">${portada()}<div><h1>Vida Extra</h1><p>Cuida de tu héroe, sube sus barras de salud y resiste a los jefes.</p></div></div>
 <form onsubmit="return false">
 <div class="row"><b>Equipos</b>${seg('n',[[2,'2'],[3,'3'],[4,'4']])}<span></span><div class="names">${COL.slice(0,c.n).map((k,i)=>`<div class="eqp"><button type="button" id="av${i}" data-av="${i}" aria-label="Cambiar el héroe del equipo ${i+1}">${hero({av:c.av[i],c:k})}</button><input id="nom${i}" data-nom="${i}" maxlength="16" value="${esc(c.nom[i])}" aria-label="Nombre del equipo ${i+1}"></div>`).join('')}</div><span></span><p class="note">Toca un héroe para cambiarlo.</p></div>
 <div class="row"><b>Temas</b><div class="seg">${Z.map(z=>`<button type="button" id="z-${z}" data-tema="${z}" aria-pressed="${c.zs.includes(z)}">${ico(z)}${ZONAS[z].n}</button>`).join('')}</div>${vale?'':'<span></span><p class="note" role="status"><b>Elige al menos tres temas.</b></p>'}</div>
 <div class="row"><b>Duración</b>${seg('dias',[3,4,5,7].map(d=>[d,`${d} días`]))}<span></span><p class="note">${c.dias*c.n} misiones en total: una por equipo y día.</p></div>
 <div class="row"><b>Reloj</b>${seg('reloj',[[0,'Sin reloj'],[60,'1 minuto'],[90,'1 min y medio']])}</div>
 <div class="row"><b>Pizarritas</b>${seg('piz',[[1,'Todos responden siempre'],[0,'Solo el equipo que juega']])}</div>
 <div class="acts"><button type="button" class="go" data-a="jugar" ${vale?'':'disabled'}>Empezar</button>${viva?'<button type="button" data-a="sigue">Continuar la partida</button>':''}<button type="button" data-a="como">Cómo se juega</button><button type="button" data-a="lista">Ver las misiones</button><button type="button" data-a="full">Pantalla completa</button></div>
 </form></main>`}
function dComo(){
 dlg.innerHTML=`<div class="in how"><h2>Cómo se juega</h2><ol>
 <li>Cada héroe tiene ${cfg().zs.length} barras de salud, una por tema. Todas empiezan en ${INICIO} de ${TOPE}.</li>
 <li>Cada día se anuncia un jefe y las barras que va a atacar esa noche. También se ve el de mañana, para que os preparéis.</li>
 <li>En su turno, el equipo elige una barra y juega una misión de ese tema. Si acierta a la primera, la barra sube 3. A la segunda, sube 1.</li>
 <li>Los demás responden en su pizarrita. Cada 2 aciertos suben 1 su barra más baja.</li>
 <li>Por la noche ataca el jefe. Una barra en ${SEGURO} o más resiste y gana una estrella. Si está por debajo, pierde 2.</li>
 <li>El último día llega el Glitch, que ataca las dos barras más bajas de cada equipo. No vale cuidar solo una cosa.</li>
 <li>Al final, cada barra en ${SEGURO} o más da otra estrella. Gana el equipo con más estrellas y nadie queda eliminado.</li></ol>
 <h3>Para cerrar en clase</h3><p>El juego muestra los aciertos por tema y las misiones para repasar. Pregunta: ¿qué jefe os costó más y qué hábito de verdad lo frena? Recuerda también que a veces enfermamos aunque nos cuidemos, y no es culpa de nadie.</p><p style="margin-top:16px"><button class="go" data-a="cierra">Entendido</button></p></div>`;dlg.showModal()}
function dLista(){
 dlg.innerHTML=`<div class="in lis"><h2>Las ${MIS.length} misiones y sus soluciones</h2><p class="note">Toca una misión para quitarla o volver a ponerla. Mejor revisarlas sin la clase delante.</p>${Z.map(z=>`<h3>${ico(z)} ${ZONAS[z].n}</h3>${MIS.filter(m=>m.z===z).map(m=>`<button type="button" data-mis="${m.id}" aria-pressed="${!cfg().off.includes(m.id)}"><span>${m.q}</span><small>${solucion(m)}.</small></button>`).join('')}`).join('')}<p><button class="go" data-a="cierra">Listo</button></p></div>`;dlg.showModal()}

// ---------- partida ----------
function nueva(){
 const c=cfg(),zs=Z.filter(z=>c.zs.includes(z)),val=baraja(JEFES.filter(j=>j.z.every(z=>zs.includes(z)))),resto=baraja(JEFES.filter(j=>!val.includes(j)&&j.z.some(z=>zs.includes(z)))),l=[...val,...resto];
 S.G={eq:COL.slice(0,c.n).map((k,i)=>({n:c.nom[i].trim()||HER[c.av[i]].n,c:k,av:c.av[i],b:Object.fromEntries(zs.map(z=>[z,INICIO])),est:0,mon:0})),zs,dias:c.dias,dia:1,turno:0,jefes:[...Array(c.dias-1)].map((_,i)=>l[i%l.length].id),usadas:[],log:[],noche:null,fin:0,prev:null};
 guarda();vBase()}
const jefeDe=d=>d>=S.G.dias?GLITCH:JEFES.find(j=>j.id===S.G.jefes[d-1]);
const bajas=e=>[...S.G.zs].sort((a,b)=>e.b[a]-e.b[b]);
const ataca=(j,e)=>j===GLITCH?bajas(e).slice(0,2):j.z.filter(z=>S.G.zs.includes(z));
const sube=(e,z,k)=>{const a=e.b[z];e.b[z]=Math.min(TOPE,a+k);return e.b[z]-a};
const barra=(t,x='')=>`<header id="bar"><h2>${t}</h2>${x}<button data-a="son">${cfg().son?'Sonido: sí':'Sonido: no'}</button><button data-a="full">Pantalla completa</button><button data-a="menu">Salir</button></header>`;
const fondoDe=j=>`style="background-image:url(${lugar(j)})"`;
const celdas=(v,k,nu=0)=>`<div class="cel" style="--k:${k}" role="img" aria-label="${v} de ${TOPE}">${[...Array(TOPE)].map((_,i)=>`<i class="${i<v?(i>=v-nu?'on nu':'on'):''}"></i>`).join('')}</div>`;
function campo(){
 const G=S.G,j=jefeDe(G.dia),m=G.dia<G.dias&&jefeDe(G.dia+1);
 return`<section id="campo" ${fondoDe(j)}><div class="eqs" style="--n:${eq().length}">${eq().map((e,i)=>`<div class="eq ${i===G.turno?'ya':''}">${hero(e)}<div class="pan" style="--c:${e.c}"><b><span>${esc(e.n)}</span><span>${estrella()} ${e.est}${cfg().piz?` ${moneda()} ${e.mon}`:''}</span></b><div class="mini" style="--z:${G.zs.length}">${G.zs.map(z=>`<div><i style="--v:${e.b[z]};--k:${ZONAS[z].c}" title="${ZONAS[z].n}: ${e.b[z]}"></i>${ico(z)}</div>`).join('')}</div></div></div>`).join('')}</div>
 <div class="jf">${img(jefeU(j.id),'bota')}<div><b>Esta noche: ${j.n}</b>${j===GLITCH?'Ataca vuestras dos barras más bajas':'Ataca '+ataca(j).map(z=>`${ico(z)} ${ZONAS[z].n}`).join(' y ')}<small>${m?`Mañana: ${m.n}, ${m===GLITCH?'el jefe final':ataca(m).map(z=>ZONAS[z].n).join(' y ')}`:'¡Último día!'}</small></div></div></section>`}
function vBase(av){
 scr='base';clearInterval(tick);const G=S.G,e=eq()[G.turno],j=jefeDe(G.dia),hoy=ataca(j,e),ma=G.dia<G.dias?ataca(jefeDe(G.dia+1),e):[];
 app.innerHTML=barra(`Día ${G.dia} de ${G.dias}. Turno de <span class="tag" style="--c:${e.c}">${esc(e.n)}</span>`,G.prev&&!av?'<button data-a="deshacer">Deshacer turno</button>':'')+campo()+
 `<section id="menu">${av||`<p class="ask">${esc(e.n)}, ¿qué barra queréis subir? Con ${SEGURO} o más, resiste.</p><div class="zs" style="--z:${G.zs.length}">${G.zs.map(z=>`<button class="zc" data-zona="${z}" style="--k:${ZONAS[z].c}">${hoy.includes(z)?'<em>Esta noche</em>':ma.includes(z)&&G.dia+1<G.dias?'<em class="m">Mañana</em>':''}${ico(z)}<strong>${ZONAS[z].n}</strong><span>${ZONAS[z].d}</span>${celdas(e.b[z],ZONAS[z].c)}</button>`).join('')}</div>`}</section>`}
function elige(z){
 const G=S.G;G.prev=null;G.prev=JSON.stringify(G);
 let l=entran(z);if(!l.length)l=MIS.filter(m=>m.z===z);let q=l.filter(m=>!G.usadas.includes(m.id));if(!q.length){G.usadas=G.usadas.filter(id=>mis(id).z!==z);q=l}
 const m=q[Math.floor(Math.random()*q.length)];G.usadas.push(m.id);abre(m)}
function abre(m){
 M={id:m.id,z:m.z,err:0,fin:'',msg:'',man:{},t:cfg().reloj};
 if(m.t==='dec')M.or=baraja([0,1,2]),M.mal=[];
 if(m.t==='cla')M.or=baraja(m.i.map((_,i)=>i)),M.s={},M.bien={};
 if(m.t==='ord'){do M.or=baraja(m.p.map((_,i)=>i));while(M.or.every((x,i)=>x===i));M.s=[]}
 if(m.t==='plato'){const g=k=>baraja(Object.keys(COMIDA).filter(a=>COMIDA[a][1]===k));M.or=baraja([...g('v').slice(0,3),...g('p').slice(0,2),...g('c').slice(0,1),'agua',...g('f').slice(0,1),...g('x').slice(0,4)]);M.s=Array(6).fill('');M.p=0}
 vMis();clearInterval(tick);
 if(M.t)tick=setInterval(()=>{if(!M||M.fin)return clearInterval(tick);if(dlg.open)return;M.t--;const r=$('#rel');if(r)r.textContent=M.t+' s';if(M.t<=0){M.msg='Se ha acabado el tiempo.';acaba(false)}},1000)}

// ---------- mision ----------
const VISTA={
 dec:(m,f)=>`<div class="dec">${M.or.map((o,i)=>{const[t,w]=m.o[o],mal=M.mal.includes(o);return`<button id="op${i}" data-op="${o}" class="${f&&!o?'si':mal?'no':''}" ${f||mal?'disabled':''}><b>${letra(i)}</b>${t}${f||mal?`<small>${w}</small>`:''}</button>`}).join('')}</div>`,
 cla:(m,f)=>`<div class="cla">${M.or.map(i=>{const[t,k,w]=m.i[i],b=M.bien[i];return`<div class="it ${f||b?'si':''}"><span>${t}</span>${f||b?`<span class="rs">${m.c[k]}</span>`:`<div class="bs">${m.c.map((c,x)=>`<button id="c${i}-${x}" data-it="${i}" data-c="${x}" aria-pressed="${M.s[i]===x}">${c}</button>`).join('')}</div>`}${f?`<small>${w}</small>`:''}</div>`}).join('')}</div>`,
 ord:(m,f)=>f?`<div class="ord uno">${m.p.map((p,i)=>`<div class="si"><b>${i+1}</b>${p}</div>`).join('')}</div>`:`<div class="ord">${M.or.map(i=>{const k=M.s.indexOf(i);return`<button id="p${i}" data-paso="${i}" class="${k>=0?'on':''}"><b>${k>=0?k+1:''}</b>${m.p[i]}</button>`}).join('')}</div>`,
 plato:(m,f)=>{const hu=(i)=>{const a=M.s[i],[,n,s]=PARTES[i];return`<button id="h${i}" data-hueco="${i}" class="${!f&&M.p===i?'sel':''}" ${f?'disabled':''} aria-label="${n}${a?': '+COMIDA[a][0]:''}">${a?ali(a)+COMIDA[a][0]:`<b>${n}</b>${s?`<small>${s}</small>`:''}`}</button>`};
  return`<div class="coc"><div class="mesa"><div class="pl">${[0,2,1,3].map(hu).join('')}</div><div class="ex">${hu(4)}${hu(5)}</div></div>${f?'<div><p class="hint">Media comida de verduras, un cuarto de proteínas y un cuarto de cereal integral. Con agua y fruta de postre.</p></div>':`<div class="band">${M.or.map(a=>`<button id="a-${a}" data-ali="${a}" ${M.s.includes(a)?'disabled':''}>${ali(a)}${COMIDA[a][0]}</button>`).join('')}</div>`}</div>`}};
const listo=m=>m.t==='cla'?m.i.every((_,i)=>M.bien[i]||M.s[i]!==undefined):m.t==='ord'?M.s.length===m.p.length:M.s.every(Boolean);
const guia={dec:'Escribid la letra en la pizarrita.',cla:'Tocad una respuesta en cada línea.',ord:'Tocad los pasos en orden.',plato:'Tocad un alimento y va al hueco azul.'};
const gana=()=>M.fin==='ok'?(M.err?1:3):0;
function vMis(){
 scr='mis';const m=mis(M.id),e=eq()[S.G.turno],zo=ZONAS[m.z],f=!!M.fin;
 const top=barra(`<span class="tag" style="--c:${e.c}">${esc(e.n)}</span> ${zo.n}`,M.t&&!f?`<b id="rel" style="font-size:30px">${M.t} s</b>`:'');
 if(!f){app.innerHTML=top+`<main id="mis" style="--k:${zo.c}"><div class="preg">${hero(e)}<h2>${m.q}</h2><div class="vale">sube<b>+${M.err?1:3}</b></div></div>${M.msg?`<p class="hint" role="status">${M.msg}</p>`:''}${VISTA[m.t](m)}<div class="pie"><span class="note">${guia[m.t]}</span>${m.t==='dec'?'':`${m.t==='ord'&&M.s.length||m.t==='plato'&&M.s.some(Boolean)?'<button data-a="limpia">Vaciar</button>':''}<button class="go" data-a="prueba" ${listo(m)?'':'disabled'}>Comprobar</button>`}</div></main>`;return}
 const g=gana(),otros=eq().map((q,i)=>[q,i]).filter(([,i])=>i!==S.G.turno);
 app.innerHTML=top+`<main id="mis" style="--k:${zo.c}"><p class="big" role="status">${g===3?'¡A la primera!':g?'¡Conseguido!':'Así se resuelve'}</p>${M.msg&&!g?`<p class="hint">${M.msg}</p>`:''}<div class="fin"><div><p style="font-weight:700;font-size:clamp(18px,1.5vw,27px);margin-bottom:12px">${m.q}</p>${VISTA[m.t](m,1)}${m.x?`<p class="hint" style="margin-top:12px">${m.x}</p>`:''}</div>
 <div class="lado">${cfg().piz?`<h3>¿Qué otros equipos lo tenían bien?</h3><div class="quien">${otros.map(([q,i])=>`<button id="q${i}" data-man="${i}" style="--c:${q.c}" aria-pressed="${!!M.man[i]}">${hero(q)}${esc(q.n)}</button>`).join('')}</div>`:''}<button class="go" data-a="sale">${g?`Subir ${zo.n} +${g}`:'Seguir'}</button></div></div></main>`}
function acaba(ok){clearInterval(tick);M.fin=ok?'ok':'ko';
 if(!ok&&mis(M.id).t==='plato')M.s=M.s.map((a,i)=>a&&COMIDA[a][1]===PARTES[i][0]?a:'').map((a,i,l)=>a||(l[i]=Object.keys(COMIDA).find(k=>COMIDA[k][1]===PARTES[i][0]&&!l.includes(k))));
 ok?son.ok():son.mal();S.G.log.push({t:S.G.turno,m:M.id,ok:ok&&!M.err?1:0});vMis();$('#mis').scrollTop=0}
function falla(msg){M.err++;M.msg=msg;if(M.err>=2)return acaba(false);son.mal();vMis();$('.hint')?.classList.add('shake')}
function decide(o){if(!o)return acaba(true);M.mal.push(o);falla('Esa no es la mejor opción. Leed por qué y probad otra vez.')}
function prueba(){
 const m=mis(M.id);if(!listo(m))return;
 if(m.t==='cla'){let n=0;m.i.forEach((x,i)=>{if(M.bien[i])return;if(M.s[i]===x[1])M.bien[i]=1;else{n++;delete M.s[i]}});return n?falla(M.err?'':`Casi. ${n===1?'Falta una':'Faltan '+n} por colocar bien.`):acaba(true)}
 if(m.t==='ord'){let k=0;while(k<m.p.length&&M.s[k]===k)k++;if(k===m.p.length)return acaba(true);M.s=M.s.slice(0,k);return falla(M.err?'':k?`Los ${k===1?'primeros pasos empiezan bien: el 1 está en su sitio':k+' primeros están en su sitio'}. Seguid desde ahí.`:'El primer paso es otro. ¿Qué haríais antes que nada?')}
 const mal=[];M.s.forEach((a,i)=>{const[n,g,w]=COMIDA[a],p=PARTES[i];if(g!==p[0]){mal.push(w||`${n} ${GRUPO[g]}. Buscad otro hueco.`);M.s[i]=''}});
 if(!mal.length)return acaba(true);M.p=M.s.indexOf('');falla([...new Set(mal)].slice(0,2).join(' '))}
async function trasMision(){
 const G=S.G,e=eq()[G.turno],z=M.z,g=gana(),zo=ZONAS[z],man=Object.keys(M.man).filter(k=>M.man[k]).map(Number);M=null;
 const s=g?sube(e,z,g):0,ex=[];
 for(const i of man){const q=eq()[i];q.mon++;if(q.mon>=2){q.mon=0;const b=bajas(q)[0];sube(q,b,1);ex.push(`<span class="tag" style="--c:${q.c}">${esc(q.n)}</span> junta 2 monedas y sube 1 en ${ZONAS[b].n}`)}}
 mov=true;const cartel=(t,x='')=>`<p class="ask" style="font-size:clamp(24px,2.4vw,42px);padding-top:14px">${t}</p><div style="max-width:700px;margin:auto;padding-bottom:20px">${x}</div>`;
 vBase(cartel(g?s?`${ico(z)} ${zo.n} sube ${s}`:`${ico(z)} ${zo.n} ya está al máximo`:`${esc(e.n)}, esta la tenéis para la próxima`,celdas(e.b[z],'#7fe0c0',s)));await espera(1900);
 if(ex.length){son.ok();vBase(cartel(ex.join('<br>')));await espera(2000)}
 mov=false;G.turno++;
 if(G.turno>=eq().length){G.turno=0;noche()}else{guarda();vBase()}}

// ---------- ataque ----------
function noche(){
 const G=S.G,j=jefeDe(G.dia);
 G.prev=null;G.noche=eq().map(e=>ataca(j,e).map(z=>{const a=e.b[z],ok=a>=SEGURO;e.b[z]=ok?a:Math.max(0,a-2);if(ok)e.est++;return{z,a,ok}}));
 guarda();vNoche(!quieto)}
async function vNoche(anima){
 scr='noche';const G=S.G,j=jefeDe(G.dia);
 app.innerHTML=barra(`Noche del día ${G.dia}: ataca ${j.n}`)+`<main id="noche" ${fondoDe(j)}><div class="jf">${img(jefeU(j.id))}<div><b>${j.n}</b><small>${j.x}</small></div></div><div class="res">${eq().map((e,i)=>`<div class="re" style="--c:${e.c}">${hero(e)}<span>${esc(e.n)}<br>${estrella()} ${e.est}</span>${G.noche[i].map(r=>`<p>${ico(r.z)}${ZONAS[r.z].n}: ${r.a}<span class="${r.ok?'r1':'r0'} ${anima?'oc':''}">${r.ok?`${estrella()} Resiste`:r.a?`No resiste: −${Math.min(2,r.a)}`:'No resiste'}</span></p>`).join('')}</div>`).join('')}<p style="text-align:right"><button class="go" data-a="amanece">${G.dia>=G.dias?'Ver el final':'Empezar el día '+(G.dia+1)}</button></p></div></main>`;
 if(!anima)return;mov=true;son.jefe();await espera(900);
 for(const s of document.querySelectorAll('#noche .oc')){s.classList.remove('oc');s.classList.contains('r1')?nota(784,0,.12):nota(196,0,.2);await espera(330)}
 mov=false}
function amanece(){const G=S.G;if(!G.noche)return;G.noche=null;if(G.dia>=G.dias)return final();G.dia++;guarda();vBase()}

// ---------- final ----------
function final(){const G=S.G;if(!G.fin){G.fin=1;G.prev=G.noche=null;eq().forEach(e=>{e.eqb=G.zs.filter(z=>e.b[z]>=SEGURO).length;e.est+=e.eqb;e.sum=G.zs.reduce((a,z)=>a+e.b[z],0)})}guarda();son.fin();vFin()}
const igual=(a,b)=>a.est===b.est&&a.sum===b.sum;
const filas=()=>S.G.zs.map(z=>({z,c:eq().map((_,t)=>{const l=S.G.log.filter(x=>x.t===t&&mis(x.m).z===z);return[l.filter(x=>x.ok).length,l.length]})})).filter(f=>f.c.some(x=>x[1]));
function vFin(){
 scr='fin';const o=[...eq()].sort((a,b)=>b.est-a.est||b.sum-a.sum),g=o.filter(e=>igual(e,o[0])),mx=o[0].est||1,f=filas(),rep=[...new Set(S.G.log.filter(l=>!l.ok).map(l=>l.m))].map(mis);
 app.innerHTML=barra('Fin de la partida')+`<main id="fin"><h2 class="big" style="text-align:center">${g.length>1?'¡Empate entre '+g.map(e=>esc(e.n)).join(' y ')+'!':'¡Gana el equipo '+esc(o[0].n)+'!'}</h2>
 <div class="pod">${o.map(e=>`<div>${hero(e)}${esc(e.n)}<span style="--c:${e.c};min-height:${100+90*e.est/mx}px"><b>${e.est}</b>${e.est===1?'estrella':'estrellas'}<br>${e.eqb} por barras altas</span></div>`).join('')}</div><p class="note" style="text-align:center">Si hay empate a estrellas, gana quien tenga más salud sumando todas sus barras.</p>
 <h3>Vuestro reto de verdad</h3><p style="font-size:clamp(19px,1.5vw,26px)">Cada equipo elige un hábito que va a cuidar esta semana y dice en voz alta cuándo lo hará.</p>
 ${f.length?`<h3>Aciertos a la primera por tema</h3><div class="scroll"><table class="inf"><thead><tr><th>Tema</th>${eq().map(e=>`<th>${esc(e.n)}</th>`).join('')}</tr></thead><tbody>${f.map(r=>`<tr><td>${ico(r.z)} <b>${ZONAS[r.z].n}</b>. ${ZONAS[r.z].d}</td>${r.c.map(([a,b])=>`<td>${b?`<b>${a}</b> de ${b}`:''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
 ${rep.length?`<h3>Misiones para repasar</h3><div class="rep">${rep.map(m=>`<p><b>${m.q}</b>${solucion(m)}.</p>`).join('')}</div>`:''}
 <div class="acts" style="margin-top:22px"><button class="go" data-a="jugar">Jugar otra vez</button><button data-a="inicio">Cambiar opciones</button>${f.length?'<button data-a="copia">Copiar el resumen</button>':''}</div></main>`}
const resumen=()=>`Tema\t${eq().map(e=>e.n).join('\t')}\n`+filas().map(r=>`${ZONAS[r.z].n}\t${r.c.map(([a,b])=>b?`${a} de ${b}`:'').join('\t')}`).join('\n');

// ---------- acciones ----------
const vuelve=()=>S.G.noche?vNoche():vBase();
const A={
 jugar:nueva,sigue:vuelve,inicio,como:dComo,lista:dLista,cierra:()=>dlg.close(),prueba,sale:trasMision,amanece,
 limpia:()=>{const m=mis(M.id);M.s=m.t==='ord'?[]:Array(6).fill('');M.p=0;vMis()},
 full:()=>{try{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p&&p.catch(()=>{})}catch(e){}},
 son:b=>{cfg().son^=1;guarda();b.textContent=cfg().son?'Sonido: sí':'Sonido: no'},
 menu:()=>{if(S.G?.fin)return inicio();dlg.innerHTML=`<div class="in"><h2>¿Salir de la partida?</h2><p style="margin:10px 0 18px">Si sales, puedes continuarla después desde la pantalla de inicio.</p><button class="go" data-a="cierra">Seguir jugando</button> <button data-a="sal">Salir</button> <button data-a="termina">Terminar y ver el resumen</button></div>`;dlg.showModal()},
 sal:()=>{dlg.close();if(scr==='mis')S.G=JSON.parse(S.G.prev);M=null;guarda();inicio()},
 termina:()=>{dlg.close();clearInterval(tick);M=null;final()},
 deshacer:()=>{S.G=JSON.parse(S.G.prev);guarda();vBase()},
 copia:b=>{(navigator.clipboard?navigator.clipboard.writeText(resumen()):Promise.reject()).then(()=>b.textContent='Copiado',()=>b.textContent='No se ha podido copiar')}};
const repinta=(b,f,sel)=>{const y=$(sel)?.scrollTop;f();if($(sel))$(sel).scrollTop=y;b.id&&document.getElementById(b.id)?.focus({preventScroll:true})};
let ult=-1e4; // un doble toque no debe caer en el botón que aparece debajo
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b||b.disabled||mov&&!dlg.open)return;const s=b.dataset;
 if(s.zona||s.op||s.a){const t=performance.now();if(ev.detail&&t-ult<400)return;ult=t}
 const c=cfg();
 if(s.set){c[s.set]=+s.v;guarda();repinta(b,inicio,'#ini form')}
 else if(s.av){const i=+s.av,a=c.av[i];let n=a;do n=(n+1)%HER.length;while(c.av.some((x,j)=>j<c.n&&j!==i&&x===n));c.av[i]=n;if(c.nom[i]===HER[a].n||!c.nom[i].trim())c.nom[i]=HER[n].n;son.tec();guarda();repinta(b,inicio,'#ini form')}
 else if(s.tema){c.zs=c.zs.includes(s.tema)?c.zs.filter(z=>z!==s.tema):[...c.zs,s.tema];guarda();repinta(b,inicio,'#ini form')}
 else if(s.mis){c.off=c.off.includes(s.mis)?c.off.filter(x=>x!==s.mis):[...c.off,s.mis];b.setAttribute('aria-pressed',!c.off.includes(s.mis));guarda()}
 else if(s.zona)elige(s.zona)
 else if(s.op)decide(+s.op)
 else if(s.it){M.s[s.it]=+s.c;son.tec();repinta(b,vMis,'#mis')}
 else if(s.paso){const p=+s.paso,k=M.s.indexOf(p);k>=0?M.s=M.s.slice(0,k):M.s.push(p);son.tec();repinta(b,vMis,'#mis')}
 else if(s.hueco){const h=+s.hueco;if(M.s[h])M.s[h]='';M.p=h;son.tec();repinta(b,vMis,'#mis')}
 else if(s.ali){M.s[M.p]=s.ali;const l=M.s.indexOf('');if(l>=0)M.p=l;son.tec();repinta(b,vMis,'#mis')}
 else if(s.man){M.man[s.man]=!M.man[s.man];b.setAttribute('aria-pressed',M.man[s.man]);son.tec()}
 else if(s.a)A[s.a]?.(b)});
document.addEventListener('input',e=>{const i=e.target.dataset.nom;if(i!==undefined){cfg().nom[i]=e.target.value;guarda()}});

const hot=window.claude?.hot;
hot?.snapshot?.(()=>({S:scr==='mis'&&S.G?.prev?{...S,G:JSON.parse(S.G.prev)}:S,en:scr!=='ini'}));
const arranca=x=>{if(x?.S?.cfg)S=x.S;x?.en&&S.G?(S.G.fin?vFin():vuelve()):inicio()};
hot?.ready?hot.ready(arranca):arranca(hot?.data??{});
}
