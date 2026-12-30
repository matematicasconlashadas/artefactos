'use strict';
// Modos con tablets: «Pizarra y tablets» (en directo, con Firebase) y «Tablet sola».
// juego.js llama a creaTabletas(h) con sus utilidades. Nada de esto guarda nombres: solo número, héroe, puntos y aciertos por fase.
function creaTabletas(h){
const {$,app,dlg,esc,son,hero,teclado,recta,tabla,pantalla,inicio,fasesSel,cfg}=h;
const COL6=['#c81d3a','#1c6dd0','#1b7f45','#7a3fb0','#b8500a','#0f7a86'];
const VALE1=10,VALE2=5; // puntos a la primera y a la segunda
const POR_MIN=3;       // aciertos por minuto con los que se llega al castillo
const LUZ=['#ffe27a','#9dffb0','#7fd4ff','#ffc36b','#c9f1ff','#ff8a3c','#ff6fd0','#b06bff'];
const web=/^https?:$/.test(location.protocol)&&!window.claude;
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const pon=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const seguro=n=>Number.isFinite(+n)?+n:0;

// ---------- fases en texto: s12.13r14 ----------
const aTexto=l=>['+','-'].map(o=>{const x=l.filter(f=>f.op===o).map(f=>f.f).sort((a,b)=>a-b);return x.length?(o==='+'?'s':'r')+x.join('.'):''}).join('');
const deTexto=t=>[...String(t).matchAll(/([sr])([\d.]+)/g)].flatMap(m=>{const op=m[1]==='s'?'+':'-',N=FASES[op].length;return[...new Set(m[2].split('.').map(Number))].filter(f=>Number.isInteger(f)&&f>=1&&f<=N).map(f=>({op,f,k:f/N}))}).sort((a,b)=>a.k-b.k);
const nomF=k=>(k[0]==='+'?'Suma ':'Resta ')+k.slice(1);

// ---------- resultados por fase: {'+12':[a la primera, intentadas]} ----------
const stTexto=st=>Object.entries(st).map(([k,[a,b]])=>`${k}:${a}/${b}`).join(',');
const stDe=t=>{const o={};for(const m of String(t||'').matchAll(/([+-]\d{1,2}):(\d{1,3})\/(\d{1,3})/g))if(FASES[m[1][0]][m[1].slice(1)-1])o[m[1]]=[+m[2],+m[3]];return o};
const nivel=([a,b])=>b>=3&&a/b>=.8?'si':b>=2&&a/b<.6?'no':'casi';
const grupos=st=>{const g={si:[],no:[],casi:[]};Object.keys(st).sort((x,y)=>x[0]===y[0]?x.slice(1)-y.slice(1):x[0]==='+'?-1:1).forEach(k=>g[nivel(st[k])].push(k));return g};

// ---------- fondo y piezas ----------
const urlMundo=k=>IMAGENES['mundo'+(k+1)]||fondo(k,300,170,'t');
const fondoT=k=>`<div class="bg${IMAGENES['mundo'+(k+1)]?' foto':''}" style="background-image:url(${urlMundo(k)});--luz:${LUZ[k]}" aria-hidden="true"></div>`;
const barra=(t,x='')=>`<header class="tbar"><h2>${t}</h2>${x}</header>`;
const bot=(a,t,c='')=>`<button type="button" class="${c}" data-t="${a}">${t}</button>`;
const comun=()=>bot('son',cfg().son?'Sonido: sí':'Sonido: no','ghost')+bot('full','Pantalla completa','ghost');
const reloj=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const panel=(t,x)=>{dlg.innerHTML=`<div class="in"><h2>${t}</h2>${x}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
const cierraD=()=>dlg.open&&dlg.close();
let vela=null;const despierta=async()=>{try{vela=await navigator.wakeLock?.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(H||J))despierta()});

// ---------- conexión ----------
const hay=()=>!!DIRECTO.url;
const url=p=>DIRECTO.url.replace(/\/+$/,'')+p+'.json'+(DIRECTO.ns?'?ns='+DIRECTO.ns:'');
async function pide(m,p,b){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);
 try{const r=await fetch(url(p),{method:m,signal:c.signal,cache:'no-store',body:b===undefined?undefined:JSON.stringify(b)});
  if(!r.ok){const e=new Error('http '+r.status);e.http=r.status;throw e}return await r.json()}
 finally{clearTimeout(t)}}
// Escucha una rama y entrega siempre el valor completo
function escucha(p,cb,estado){
 let es,d=null,viva=true,t;
 const pone=(path,v,mezcla)=>{const c=path.split('/').filter(Boolean);
  if(!c.length&&!mezcla){d=v;return}
  if(mezcla){for(const k in v)pone(path+'/'+k,v[k],false);return} // las claves de un patch pueden ser rutas (j/5)
  if(d===null||typeof d!=='object')d={};let o=d;
  for(const k of c.slice(0,-1)){if(o[k]===null||typeof o[k]!=='object')o[k]={};o=o[k]}
  const f=c[c.length-1];v===null?delete o[f]:o[f]=v};
 const abre=()=>{if(!viva)return;es=new EventSource(url(p));
  const ev=mz=>e=>{try{const x=JSON.parse(e.data);pone(x.path,x.data,mz)}catch(_){return}estado?.(true);cb(d)};
  es.addEventListener('put',ev(false));es.addEventListener('patch',ev(true));
  es.onerror=()=>{estado?.(false);if(es.readyState===2){clearTimeout(t);t=setTimeout(abre,3000)}}};
 abre();return()=>{viva=false;clearTimeout(t);es.close()}}
const enlace=q=>location.origin+location.pathname.replace(/index\.html$/,'')+'?'+q;
const qr=t=>{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;
 return`<svg class="qr" viewBox="-3 -3 ${n+6} ${n+6}" shape-rendering="crispEdges" role="img" aria-label="Código QR para entrar"><rect x="-3" y="-3" width="${n+6}" height="${n+6}" fill="#fff"/><path d="${d}" fill="#1b1333"/></svg>`};

// =====================================================================
// PIZARRA
// =====================================================================
let H=null; // {c,clave,n,meta,j,des,off,corta,conex}
const guardaH=()=>pon('mp-sala',H?{c:H.c,clave:H.clave,n:H.n}:null);
const ahora=()=>Date.now()+(H?H.off:0);
async function manda(cambio,extra={}){
 const g=H,n=Math.max(Date.now(),(g.n||0)+1),meta={...g.meta,...cambio,n,t:{'.sv':'timestamp'}};
 const r=await pide('PATCH','/',{['partidas/'+g.c+'/meta']:meta,['llaves/'+g.c]:g.clave+'-'+n,...extra});
 g.n=n;g.meta=r?.['partidas/'+g.c+'/meta']||r?.partidas?.[g.c]?.meta||{...meta,t:Date.now()};
 if(Number.isFinite(g.meta.t))g.off=g.meta.t-Date.now();guardaH()}
const aleat=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>'abcdefghijkmnpqrstuvwxyz23456789'[x%32]).join('');
async function abreSala(b){
 if(b){b.disabled=true;b.textContent='Abriendo la sala…'}
 try{
  let c;for(let i=0;i<6;i++){c=String(10000+crypto.getRandomValues(new Uint32Array(1))[0]%90000);const m=await pide('GET',`/partidas/${c}/meta`);if(!m||m.t<Date.now()-432e5)break}
  const clave=aleat(24);await pide('PUT','/claves/'+c,clave);
  H={c,clave,n:0,meta:{e:'sala',m:cfg().tipo,f:aTexto(fasesSel()),d:cfg().min,k:cfg().neq},j:{},off:0};
  await manda({},{['partidas/'+c+'/j']:null});conecta();vSala();despierta()
 }catch(e){H=null;inicio();avisaRed(e)}}
const avisaRed=e=>panel('No se ha podido abrir la sala',`<p style="margin:16px 0">${e&&e.http===401?'La base de datos ha rechazado la conexión. Revisa que las reglas de seguridad estén publicadas.':'No hay conexión con la base de datos. Comprueba internet y que la red del centro permita entrar en firebasedatabase.app.'}</p><p style="margin-bottom:16px">Mientras tanto podéis jugar por turnos en la pizarra o con cada tablet sola.</p>${bot('cierra','Entendido','go')}`);
function conecta(){
 H.corta?.();const g=H;let pend=0;
 g.corta=escucha('/partidas/'+g.c,d=>{if(H!==g)return;
  if(!d||!d.meta){H.corta();H=null;guardaH();inicio();return}
  const v=g.meta.e;g.j=d.j||{};if(!(d.meta.n<g.n))g.meta=d.meta;
  if(v!==g.meta.e)return vH();
  if(!pend)pend=setTimeout(()=>{pend=0;if(H===g)refresca()},250)},
  ok=>{const e=$('#red');if(e)e.hidden=ok})}
const listaH=()=>{ // Firebase puede devolver una lista si los números son seguidos
 const j=H.j||{};return Object.keys(j).filter(k=>j[k]&&/^\d{1,2}$/.test(k)).map(k=>{const x=j[k],a=Math.min(5,Math.max(0,seguro(x.a)|0)),e=Math.min((H.meta.k||6)-1,Math.max(0,seguro(x.e)|0));
  return{num:+k,av:a,e,c:H.meta.m==='eqp'?COL6[e]:COL6[k%6],p:seguro(x.p),h:seguro(x.h),st:stDe(x.r)}}).sort((a,b)=>a.num-b.num)};
const eti=(num,m,e)=>m==='tab'?'Equipo '+num:'N.º '+num+(m==='eqp'&&e>=0?', '+HER[e].n:'');
// Lo que avanza por el mapa: cada tablet o, por equipos, la media del equipo (así da igual cuántos sean)
function corredores(){
 const l=listaH();
 if(H.meta.m!=='eqp')return l.map(x=>({...x,id:'p'+x.num,n:eti(x.num,H.meta.m),lab:x.num}));
 return[...Array(H.meta.k)].map((_,i)=>{const g=l.filter(x=>x.e===i);return{id:'e'+i,av:i,c:COL6[i],n:HER[i].n,lab:'',cu:g.length,p:g.length?Math.round(g.reduce((a,x)=>a+x.p,0)/g.length):0,h:g.length?g.reduce((a,x)=>a+x.h,0)/g.length:0}}).filter(x=>x.cu)}
const META=()=>H.meta.d*POR_MIN;
const vida=()=>{const l=listaH(),tot=Math.max(1,l.length*META()*.8);return Math.max(0,Math.round(100-l.reduce((a,x)=>a+x.h,0)/tot*100))};
const vH=()=>({sala:vSala,juego:vPista,pausa:vPista,fin:vFinH}[H.meta.e]||vSala)();
const refresca=()=>H.meta.e==='sala'?listaSala():H.meta.e==='fin'?vFinH():mueve();
const red='<p id="red" class="red" role="status" hidden>Sin conexión. Reintentando…</p>';

function vSala(){
 pantalla('sala');clearInterval(tic);const m=H.meta,u=enlace('sala='+H.c),nf=deTexto(m.f).length;
 app.innerHTML=`<main class="tb sala">${fondoT(0)}${barra('Misión Píxel',comun()+bot('cierrasala','Cerrar la sala','ghost'))}
 <div class="dos"><section class="gl entra"><h1>Entrad con la tablet</h1>${qr(u)}<p>o escribid el código en<br><b>${esc(enlace('').replace(/^https?:\/\//,'').replace(/\/?\?$/,''))}</b></p><p class="cod" aria-label="Código de la partida">${H.c}</p></section>
 <section class="gl quienes"><h2 id="cuantos"></h2><p class="nota">${{ind:'Cada alumno por su cuenta',eqp:m.k+' equipos, cada alumno con su tablet',tab:'Una tablet por equipo'}[m.m]}. ${nf} ${nf===1?'fase':'fases'}, ${m.d} minutos.</p><div id="lista"></div><div class="pie">${bot('empieza','Empezar','go')}<span class="nota">Toca a alguien de la lista para sacarlo.</span></div></section></div>${red}</main>`;
 listaSala()}
function listaSala(){
 const l=listaH(),m=H.meta,c=$('#cuantos');if(!c)return;
 c.textContent=l.length?`${l.length} ${l.length===1?'tablet dentro':'tablets dentro'}`:'Esperando a las tablets…';
 const ch=x=>`<button type="button" class="chip" data-t="saca" data-n="${x.num}" style="--c:${x.c}">${hero(m.m==='eqp'?{av:x.e,c:x.c}:x)}<b>${x.num}</b></button>`;
 $('#lista').innerHTML=m.m==='eqp'?`<div class="cols">${[...Array(m.k)].map((_,i)=>`<div style="--c:${COL6[i]}"><h3>${HER[i].n}</h3><div class="chips">${l.filter(x=>x.e===i).map(ch).join('')}</div></div>`).join('')}</div>`:`<div class="chips">${l.map(ch).join('')}</div>`;
 const b=$('[data-t=empieza]');if(b)b.disabled=!l.length}

let tic=null,firma='';
const SEG=3,LARGO=7*SEG;
function vPista(){
 pantalla('pista');const m=H.meta;firma='';
 app.innerHTML=`<main class="tb pista">${barra(`<span class="cod2">${H.c}</span>`,`<b class="crono" id="crono" role="timer"></b>${bot('pausa',m.e==='pausa'?'Seguir':'Pausa')}${bot('acaba','Terminar')}${comun()}`)}
 <div class="campo"><div id="mapwrap"></div><aside class="gl rank"><h2>${m.m==='ind'?'Los 5 primeros':'Clasificación'}</h2><ol id="rank"></ol><p class="nota" id="nt"></p></aside></div>
 <footer class="gl jefazo">${IMAGENES.glitch?`<img src="${IMAGENES.glitch}" alt="">`:hero.jefe()}<div><p id="vt"></p><div class="vida"><i id="vi"></i></div></div></footer>${m.e==='pausa'?'<div class="velo"><p class="gl big">Partida en pausa</p></div>':''}${red}</main>`;
 mueve();clearInterval(tic);tic=setInterval(cuenta,250);cuenta()}
function cuenta(){
 if(!H)return clearInterval(tic);const m=H.meta,q=m.e==='pausa'?m.q:m.z-ahora(),c=$('#crono');if(c){c.textContent=reloj(q);c.classList.toggle('poco',q<30000)}
 if(m.e==='juego'&&q<=0&&!H.acabando){H.acabando=true;termina().finally(()=>{if(H)setTimeout(()=>{if(H)H.acabando=false},3000)})}}
function mueve(){
 const w=$('#mapwrap');if(!w)return;const r=corredores(),f=r.map(x=>x.id+x.av+x.c).join();
 if(f!==firma){firma=f;w.innerHTML=mapa(SEG,r.map(x=>({av:x.av,c:x.c,lab:x.lab,ch:H.meta.m!=='eqp'&&r.length>8})))}
 const n=META(),pos=r.map(x=>Math.min(LARGO,x.h/n*LARGO)),vistos={};
 r.forEach((x,i)=>{const p=Math.floor(pos[i]),[a,b]=sitio(p,SEG),k=vistos[p]=(vistos[p]??-1)+1,g=$('#ave'+i);
  if(g)g.style.transform=`translate(${a+[0,34,-34,68,-68][k%5]}px,${b+8-Math.floor(k/5)*30}px)`});
 const o=[...r].sort((a,b)=>b.p-a.p),mx=o[0]?.p||1;
 $('#rank').innerHTML=(H.meta.m==='ind'?o.slice(0,5):o).map(x=>`<li style="--c:${x.c};--w:${Math.max(4,x.p/mx*100)}%">${hero(x)}<span>${x.n}</span><b>${x.p}</b></li>`).join('');
 $('#nt').textContent=H.meta.m==='eqp'?'Puntos: media de cada equipo.':'';
 const v=vida();$('#vi').style.width=v+'%';$('#vt').textContent=v?`Vida del Glitch: ${v} %. Cada acierto de la clase le quita un poco.`:'¡La clase ha derrotado al Glitch! Seguid sumando puntos.'}
async function termina(){try{await manda({e:'fin',q:0});cierraD();vH()}catch(e){falloRed()}}
const falloRed=()=>{const e=$('#red');if(e)e.hidden=false};

function claseSt(l){const t={};l.forEach(x=>Object.entries(x.st).forEach(([k,[a,b]])=>{t[k]=t[k]||[0,0];t[k][0]+=a;t[k][1]+=b}));return t}
function vFinH(){
 const prim=!$('.finh');pantalla('finh');clearInterval(tic);const r=corredores().sort((a,b)=>b.p-a.p),v=vida(),t=claseSt(listaH()),g=grupos(t),mx=r[0]?.p||1;
 if(prim)son.fin();
 app.innerHTML=`<main class="tb finh">${fondoT(7)}${barra('Fin de la partida',comun())}
 <section class="gl"><h1>${!r.length?'Partida terminada':v?`Al Glitch le queda un ${v} % de vida`:'¡La clase ha derrotado al Glitch!'}</h1>
 <div class="pod">${r.slice(0,3).map(x=>`<div>${hero(x)}${x.n}<span style="--c:${x.c};height:${72+128*x.p/mx}px"><b>${x.p}</b>puntos</span></div>`).join('')}</div>
 ${H.meta.m==='eqp'&&r.length>3?`<p class="nota">${r.slice(3).map(x=>`${x.n}: ${x.p} puntos`).join('. ')}.</p>`:''}</section>
 <section class="gl"><h2>Las fases, entre toda la clase</h2>${cajas(g,t,'La clase domina','La clase debe repasar')}</section>
 <div class="pie">${bot('otra','Otra partida con las mismas tablets','go')}${bot('detalle','Resumen de cada tablet')}${bot('cierrasala','Cerrar la sala')}</div>${red}</main>`}
const cajas=(g,st,a='Las dominas',b='Para repasar')=>`<div class="cajas">${[['si',a],['no',b],['casi','En camino']].map(([k,t])=>g[k].length?`<div class="caja ${k}"><h3>${t}</h3><ul>${g[k].map(f=>`<li><b>${nomF(f)}</b>. ${FASES[f[0]][f.slice(1)-1].t} <em>${txt(f[0],FASES[f[0]][f.slice(1)-1].ej)}</em><span>${st[f][0]} de ${st[f][1]}</span></li>`).join('')}</ul></div>`:'').join('')||'<p>Todavía no hay cuentas resueltas.</p>'}</div>`;
function detalle(){
 const l=listaH(),m=H.meta.m;
 panel('Resumen de cada tablet',`<p class="note">Aparecen los números, así que mejor míralo sin proyectar. Se considera dominada una fase con al menos 3 cuentas y un 80 % resueltas a la primera.</p><div class="scroll"><table class="inf det"><thead><tr><th>${m==='tab'?'Equipo':'N.º'}</th>${m==='eqp'?'<th>Equipo</th>':''}<th>Puntos</th><th>Aciertos</th><th>Domina</th><th>Debe repasar</th><th>En camino</th></tr></thead><tbody>${l.map(x=>{const g=grupos(x.st);return`<tr><td>${x.num}</td>${m==='eqp'?`<td>${HER[x.e].n}</td>`:''}<td>${x.p}</td><td>${x.h}</td>${['si','no','casi'].map(k=>`<td>${g[k].map(nomF).join(', ')}</td>`).join('')}</tr>`}).join('')}</tbody></table></div><div class="acts" style="margin-top:16px">${bot('copiadet','Copiar la tabla','go')}${bot('cierra','Volver')}</div>`)}
const detTexto=()=>'Número\tEquipo\tPuntos\tAciertos\tDomina\tDebe repasar\tEn camino\n'+listaH().map(x=>{const g=grupos(x.st);return[x.num,H.meta.m==='eqp'?HER[x.e].n:'',x.p,x.h,...['si','no','casi'].map(k=>g[k].map(nomF).join(', '))].join('\t')}).join('\n');
async function cierraSala(){
 const g=H;try{await pide('PATCH','/',{['partidas/'+g.c+'/meta']:null,['partidas/'+g.c+'/j']:null,['llaves/'+g.c]:g.clave+'-x'})}catch(e){return falloRed()}
 finally{cierraD()}
 g.corta?.();if(H===g){H=null;guardaH();clearInterval(tic);inicio()}}
async function reanuda(){
 const s=lee('mp-sala');if(!s||!hay())return inicio();
 try{const d=await pide('GET','/partidas/'+s.c);if(!d?.meta)throw 0;H={...s,meta:d.meta,j:d.j||{},off:0};H.n=Math.max(s.n,d.meta.n);conecta();vH();despierta()}
 catch(e){if(e===0){pon('mp-sala',null);inicio()}else avisaRed(e)}}

// =====================================================================
// TABLET
// =====================================================================
let J=null,E=null; // J: quien juega. E: pantalla de entrada
const nueva=(o)=>({p:0,h:0,racha:0,st:{},q:null,ult:'',inp:'',err:0,est:'',msg:'',mundo:0,...o});
function entrada(cod='',x={}){
 pantalla('entra');J=null;E={cod,meta:null,j:{},num:0,a:0,e:-1,msg:'',...x};vEntra();if(/^\d{5}$/.test(cod)&&!E.solo)busca()}
async function busca(){
 E.msg='Buscando la partida…';vEntra();const e0=E;
 try{const d=await pide('GET','/partidas/'+E.cod);if(E!==e0)return;if(!d?.meta){E.msg='No encuentro esa partida. Mira otra vez el código de la pizarra.';E.meta=null;return vEntra()}
  E.meta=d.meta;E.j=d.j||{};E.msg=E.aviso||'';const s=lee('mp-tab');
  if(s&&s.c===E.cod&&E.j[s.num]){Object.assign(E,s);return entra(true)}
  vEntra()}
 catch(e){if(E===e0){E.msg='No hay conexión con la partida. Comprueba el wifi y vuelve a intentarlo.';vEntra()}}}
for(const k in IMAGENES)new Image().src=IMAGENES[k]; // precarga, para que los mundos no parpadeen al cambiar
function vEntra(){
 const m=E.meta?.m,listo=E.solo?1:E.num&&(m!=='eqp'||E.e>=0),nmax=m==='tab'?12:35;
 let c;
 if(E.solo)c=`<h1>Elige tu héroe</h1>${heroes()}<p class="nota">${E.fases.length} ${E.fases.length===1?'fase preparada':'fases preparadas'}.</p>${bot('juegasolo','Jugar','go')}`;
 else if(!E.meta)c=`<h1>Código de la partida</h1><p>Está en la pizarra.</p><p class="cod" aria-live="polite">${(E.cod+'·····').slice(0,5)}</p>${E.msg?`<p class="hint" role="status">${E.msg}</p>`:''}<div class="tecl">${teclado()}</div>`;
 else c=`${m==='eqp'?`<h2>¿De qué equipo eres?</h2><div class="heroes">${[...Array(E.meta.k)].map((_,i)=>`<button type="button" data-t="equipo" data-n="${i}" aria-pressed="${E.e===i}" style="--c:${COL6[i]}">${hero({av:i,c:COL6[i]})}<span>${HER[i].n}</span></button>`).join('')}</div>`:`<h2>${m==='tab'?'Elegid vuestro héroe':'Elige tu héroe'}</h2>${heroes()}`}
  <h2>${m==='tab'?'¿Qué equipo sois?':'¿Cuál es tu número de lista?'}</h2><div class="nums">${[...Array(nmax)].map((_,i)=>`<button type="button" data-t="num" data-n="${i+1}" class="${E.j[i+1]?'oc':''}" aria-pressed="${E.num===i+1}">${i+1}</button>`).join('')}</div>
  ${E.msg?`<p class="hint" role="status">${E.msg}</p>`:''}${bot('entra','Entrar','go')}`;
 app.innerHTML=`<main class="tb entrada">${fondoT(0)}${barra('Misión Píxel',bot('salir','Inicio','ghost'))}<section class="gl">${c}</section></main>`;
 const b=$('[data-t=entra]');if(b)b.disabled=!listo}
const heroes=()=>`<div class="heroes">${HER.map((x,i)=>`<button type="button" data-t="heroe" data-n="${i}" aria-pressed="${E.a===i}" style="--c:${COL6[i]}">${hero({av:i,c:COL6[E.num?E.num%6:i]})}<span>${x.n}</span></button>`).join('')}</div>`;
async function entra(mismo){
 const o=E,ya=o.j[o.num];
 if(ya&&!mismo)return panel(`${eti(o.num,o.meta.m)} ya está dentro`,`<p style="margin:16px 0">Si se ha cerrado el juego y ${o.meta.m==='tab'?'sois el mismo equipo':'eres tú'}, sigue desde donde ibas. Si no, elige otro número.</p>${bot('soyyo','Seguir desde donde iba','go')} ${bot('cierra','Elegir otro número')}`);
 cierraD();
 const m=o.meta,av=m.m==='eqp'?o.e:o.a,j=nueva({dir:1,c:o.cod,num:o.num,av:mismo&&ya&&m.m!=='eqp'?seguro(ya.a):av,e:mismo&&ya&&m.m==='eqp'?seguro(ya.e):o.e,meta:m,fases:deTexto(m.f),off:0});
 if(m.m==='eqp')j.av=j.e;
 if(mismo&&ya){j.p=seguro(ya.p);j.h=seguro(ya.h);j.st=stDe(ya.r)}
 j.col=m.m==='eqp'?COL6[j.e]:COL6[j.num%6];
 try{await pide('PUT',`/partidas/${j.c}/j/${j.num}`,ficha(j))}catch(e){o.msg='No se ha podido entrar. Inténtalo otra vez.';E=o;return vEntra()}
 J=j;E=null;pon('mp-tab',{c:j.c,num:j.num,a:j.av,e:j.e});despierta();
 let vez=0;J.corta=escucha(`/partidas/${j.c}/meta`,d=>{if(J!==j)return;const v=j.meta.e;
  if(!d){j.cerrada=true;j.corta();clearInterval(j.t);pon('mp-tab',null);cierraD();return j.h||Object.keys(j.st).length?vFinT():(J=null,inicio())}
  j.meta=d;if(d.e==='juego'&&vez&&Number.isFinite(d.t))j.off=d.t-Date.now();vez++;
  if(v==='fin'&&d.e==='sala'){Object.assign(j,nueva({}),{fases:deTexto(d.f)});envia(true)}
  if(vez===1||v!==d.e)vT()},ok=>{const e=$('#red');if(e)e.hidden=ok&&!j.sucio})}
const ficha=j=>({a:j.av,...(j.meta.m==='eqp'?{e:j.e}:{}),p:Math.min(20000,j.p),h:Math.min(1000,j.h),r:stTexto(j.st)});
// Envía el último estado. Si falla la red, se sigue jugando y se reintenta.
let enviando=false;
async function envia(todo){
 const j=J;if(!j?.dir)return;j.sucio=true;if(todo)j.todo=true;if(enviando)return;enviando=true;
 while(j===J&&j.sucio&&!j.cerrada){j.sucio=false;const f=ficha(j),t=j.todo;
  try{if(t){await pide('PUT',`/partidas/${j.c}/j/${j.num}`,f);j.todo=false}else await pide('PATCH',`/partidas/${j.c}/j/${j.num}`,{p:f.p,h:f.h,r:f.r});const e=$('#red');if(e)e.hidden=true;await new Promise(r=>setTimeout(r,700))}
  catch(e){j.sucio=true;const r=$('#red');if(r)r.hidden=false;
   if(e.http===401&&!t){try{if(await pide('GET',`/partidas/${j.c}/j/${j.num}`)===null&&!j.cerrada){echado(j);break}}catch(_){}}
   await new Promise(r=>setTimeout(r,2500))}}
 enviando=false;if(J&&J!==j&&J.sucio)envia()}
function echado(j){j.corta();clearInterval(j.t);pon('mp-tab',null);J=null;entrada(j.c,{aviso:'La pizarra ha liberado tu número. Elige otra vez para volver a entrar.'})}
const vT=()=>{clearInterval(J.t);if(J.meta.e==='juego'){if(!J.q)pregunta();else vJuega();J.t=setInterval(tiempoT,250)}else if(J.meta.e==='fin')vFinT();else vEspera()};
function vEspera(){
 pantalla('espera');const p=J.meta.e==='pausa';
 app.innerHTML=`<main class="tb espera">${fondoT(J.mundo)}${barra(eti(J.num,J.meta.m,J.e),bot('son',cfg().son?'Sonido: sí':'Sonido: no','ghost')+bot('full','Pantalla completa','ghost'))}<section class="gl">${hero({av:J.av,c:J.col},'gr bota')}<h1>${p?'Partida en pausa':J.meta.m==='tab'?'¡Ya estáis dentro!':'¡Ya estás dentro!'}</h1><p>${p?'Mira a la pizarra. Seguimos enseguida.':'La misión empieza cuando lo diga la pizarra.'}</p></section>${red}</main>`}
function tiempoT(){
 if(!J?.dir)return;const q=J.meta.z-(Date.now()+J.off),c=$('#crono');if(c)c.textContent=reloj(q);
 if(q<-25000&&J.meta.e==='juego'){J.meta={...J.meta,e:'fin'};vT()}}

// ---------- elegir la siguiente cuenta ----------
// Trabaja las tres primeras fases sin resolver, de más fácil a más difícil, alternándolas. Una fase queda resuelta al dominarla o tras 6 cuentas.
function elige(){
 const s=f=>J.st[f.op+f.f]||[0,0],viva=J.fases.filter(f=>{const x=s(f);return nivel(x)!=='si'&&x[1]<6}).slice(0,3);
 let l=viva.length?viva:J.fases;if(l.length>1)l=l.filter(f=>f.op+f.f!==J.ult);
 if(viva.length){const m=Math.min(...l.map(f=>s(f)[1]));l=l.filter(f=>s(f)[1]===m);return l[Math.floor(Math.random()*l.length)]}
 const w=l.map(f=>{const[a,b]=s(f);return 1.15-a/(b||1)});let r=Math.random()*w.reduce((a,b)=>a+b,0);return l.find((_,i)=>(r-=w[i])<=0)||l[0]}
const TOTAL=()=>7*J.largo+5; // en solitario: siete mundos y cinco golpes al Glitch
const mundoDe=()=>J.dir?Math.min(7,Math.floor(J.h/(J.meta.d*POR_MIN)*7)):Math.min(7,Math.floor(J.h/J.largo));
function pregunta(){
 const f=elige(),n=genera(f.op,f.f);J.ult=f.op+f.f;J.q={...f,n,res:calc(f.op,n)};J.inp='';J.err=0;J.est='';J.msg='';vJuega()}
function vJuega(){
 pantalla('juega');const q=J.q,F=fase(q.op,q.f),k=J.mundo=mundoDe(),yo={av:J.av,c:J.col};
 const av=J.dir?`<b class="crono" id="crono">${reloj(J.meta.z-(Date.now()+J.off))}</b>`:`<span class="nota">${MUN[k].n}</span>`;
 const ps=J.dir?Math.min(1,J.h/(J.meta.d*POR_MIN)):J.h/TOTAL();
 app.innerHTML=`<main class="tb juega" style="--c:${J.col}">${fondoT(k)}${barra(`${hero(yo)}<span>${J.dir?eti(J.num,J.meta.m,J.e):HER[J.av].n}</span>`,`<b class="pts">${J.p} puntos</b>${av}${J.dir?'':bot('dejar','Terminar','ghost')}${bot('son',cfg().son?'Sonido: sí':'Sonido: no','ghost')}`)}
 <div class="prog" role="progressbar" aria-label="Camino al castillo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(ps*100)}"><i style="width:${ps*100}%"></i></div>
 ${J.est==='ko'?`<div class="mesa sol"><section class="gl"><h2>Mira este camino</h2><p class="op">${txt(q.op,q.n)} = <i>${q.res}</i></p><div class="pasos">${tabla(q.op,q.n,camino(q.op,q.n))}<div>${recta(q.op,q.n[0],camino(q.op,q.n),0)}<div class="pie">${bot('sigue','Seguir','go')}</div></div></div></section></div>`
 :`<div class="mesa"><section class="gl reto"><p class="nota">${q.op==='+'?'Suma':'Resta'}, fase ${q.f}. ${F.t}</p><p class="op">${txt(q.op,q.n)}</p><p class="${J.msg?'hint':'nota'}" id="msg" role="status">${J.msg||(J.racha>1?`Racha de ${J.racha} aciertos a la primera`:`Vale ${VALE1} puntos a la primera`)}</p><div class="lucha">${hero(yo,'bota')}<span id="mal">${hero.mal(k)}</span></div></section>
 <section class="gl tec"><div class="ent" id="ent" aria-live="polite">${J.inp||'&nbsp;'}</div>${teclado()}</section></div>`}${J.dir?red:''}</main>`}
function tecla(k){
 if(E&&!E.solo&&!E.meta){if(k==='B')E.cod=E.cod.slice(0,-1);else if(k!=='E'&&E.cod.length<5)E.cod+=k;son.tec();E.msg='';if(E.cod.length===5&&k!=='B')return busca();return vEntra()}
 if(!J||!J.q||J.est||!$('#ent'))return;
 if(k==='B')J.inp=J.inp.slice(0,-1);else if(k!=='E'){if(J.inp.length<4)J.inp=J.inp==='0'?k:J.inp+k}else if(J.inp)return comprueba();
 son.tec();$('#ent').textContent=J.inp||'\u00a0'}
const anota=ok=>{const k=J.q.op+J.q.f,s=J.st[k]=J.st[k]||[0,0];s[1]++;if(ok)s[0]++};
function comprueba(){
 const q=J.q,v=+J.inp;
 if(v===q.res){const pri=!J.err,g=pri?VALE1+2*Math.min(5,J.racha):VALE2,antes=mundoDe();if(pri){anota(true);J.racha++}
  J.p+=g;J.h++;J.est='ok';son.ok();envia();
  $('#ent').textContent=q.res;$('#ent').classList.add('bien');const m=$('#msg');m.className='hint bien';m.textContent=`¡Bien! +${g} puntos`;$('#mal')?.classList.add('golpe');$('.pts').textContent=J.p+' puntos';
  const j=J;setTimeout(()=>{if(J!==j||j.est!=='ok')return;j.est='';const k=mundoDe();
   if(j.dir){if(j.meta.e==='juego')pregunta();else j.q=null;return}
   if(j.h>=TOTAL())return vFinT();
   if(k>antes)return vMundo(k);pregunta()},j.dir?650:800);return}
 J.err++;J.racha=0;son.mal();
 if(J.err===1){anota(false);J.inp='';J.msg=(q.n.length===2?h.pista(q.op,q.n[0],q.n[1],v):v>q.res?'Te has pasado. Junta primero los dos primeros números.':'Te has quedado corto. Junta primero los dos primeros números.').replace('Probad','Prueba').replace('Os habéis quedado cortos','Te has quedado corto');envia();vJuega();$('#ent').classList.add('shake');return}
 J.est='ko';envia();vJuega()}
function vMundo(k){
 J.mundo=k;pantalla('mundo');son.fin();
 app.innerHTML=`<main class="tb espera">${fondoT(k)}${barra(HER[J.av].n)}<section class="gl">${k===7?(IMAGENES.glitch?`<img class="gr" src="${IMAGENES.glitch}" alt="">`:hero.jefe()):hero.mundo(k)}<h1>${k===7?'El castillo del Glitch':MUN[k].n}</h1><p>${k===7?'Cinco aciertos más y lo reinicias.':`<b>Truco de cálculo:</b> ${TRUCOS[k]}`}</p>${bot('sigue','Seguir','go')}</section></main>`}
function vFinT(){
 pantalla('fint');clearInterval(J.t);J.q=null;const g=grupos(J.st),rep=[...g.no,...g.casi],gan=!J.dir&&J.h>=TOTAL();son.fin();
 app.innerHTML=`<main class="tb fint">${fondoT(7)}${barra(J.dir?eti(J.num,J.meta.m,J.e):HER[J.av].n)}<section class="gl cab">${gan&&IMAGENES.trofeo?`<img class="gr" src="${IMAGENES.trofeo}" alt="">`:hero({av:J.av,c:J.col},'gr bota')}<div><h1>${gan?'¡Has reiniciado al Glitch!':'Misión terminada'}</h1><p class="res"><b>${J.p}</b> puntos y <b>${J.h}</b> ${J.h===1?'acierto':'aciertos'}</p></div></section>
 <section class="gl"><h2>Tus fases</h2>${cajas(g,J.st)}</section>
 <div class="pie">${J.dir?(J.cerrada?bot('salir','Volver al inicio','go'):'<p class="gl nota">Si la pizarra abre otra partida, entrarás automáticamente.</p>'):`${rep.length?bot('repasa',g.no.length?'Repasar lo que me cuesta':'Seguir con las que están en camino','go'):''}${bot('otrasolo','Jugar otra vez',rep.length?'':'go')}${bot('salir','Volver al inicio')}`}</div>${J.dir?red:''}</main>`}
function solo(fases,av=0,largo=cfg().largo){J=nueva({fases,av,col:COL6[av],largo});E=null;despierta();pregunta()}

// ---------- acciones ----------
const A={
 cierra:cierraD,abre:abreSala,reanuda,
 son:b=>{cfg().son^=1;h.guarda();b.textContent=cfg().son?'Sonido: sí':'Sonido: no'},full:h.full,
 empieza:async b=>{b.disabled=true;try{await manda({e:'juego',z:Math.round(ahora()+H.meta.d*6e4),q:0});vH()}catch(e){b.disabled=false;falloRed()}},
 pausa:async b=>{b.disabled=true;const m=H.meta;try{m.e==='pausa'?await manda({e:'juego',z:Math.round(ahora()+m.q),q:0}):await manda({e:'pausa',q:Math.max(1000,Math.round(m.z-ahora()))});vH()}catch(e){b.disabled=false;falloRed()}},
 acaba:()=>panel('¿Terminar la partida?',`<p style="margin:16px 0">Todas las tablets verán su resumen.</p>${bot('siacaba','Terminar','go')} ${bot('cierra','Seguir jugando')}`),
 siacaba:termina,
 otra:async b=>{b.disabled=true;try{await manda({e:'sala',z:0,q:0},{['partidas/'+H.c+'/j']:null});vH()}catch(e){b.disabled=false;falloRed()}},
 saca:b=>panel(`¿Sacar al ${b.dataset.n} de la partida?`,`<p style="margin:16px 0">Podrá volver a entrar con el mismo código.</p><button type="button" class="go" data-t="sisaca" data-n="${b.dataset.n}">Sacar</button> ${bot('cierra','Dejarlo')}`),
 sisaca:async b=>{try{await manda({},{[`partidas/${H.c}/j/${b.dataset.n}`]:null})}catch(e){falloRed()}cierraD()},
 cierrasala:()=>panel('¿Cerrar la sala?',`<p style="margin:16px 0">Las tablets salen de la partida y se borran los resultados. Si quieres conservarlos, copia antes el resumen de cada tablet.</p>${bot('cierra','Volver','go')} ${bot('sicierra','Cerrar y borrar')}`),
 sicierra:cierraSala,detalle,
 copiadet:b=>(navigator.clipboard?navigator.clipboard.writeText(detTexto()):Promise.reject()).then(()=>b.textContent='Copiada: pégala en una hoja de cálculo',()=>b.textContent='No se ha podido copiar'),
 codigo:()=>entrada(),salir:()=>{J?.corta?.();clearInterval(J?.t);J=E=null;try{history.replaceState(null,'',location.pathname)}catch(e){}inicio()},
 heroe:b=>{E.a=+b.dataset.n;son.tec();vEntra()},equipo:b=>{E.e=+b.dataset.n;son.tec();vEntra()},num:b=>{E.num=+b.dataset.n;E.msg='';son.tec();const y=scrollY,s=$('.entrada').scrollTop;vEntra();$('.entrada').scrollTop=s;scrollTo(0,y)},
 entra:b=>{b.disabled=true;entra(false)},soyyo:()=>entra(true),
 solo:()=>{entrada('',{solo:1,fases:fasesSel(),largo:cfg().largo})},juegasolo:()=>solo(E.fases,E.a,E.largo),
 sigue:()=>pregunta(),
 dejar:()=>panel('¿Terminar ya?',`<p style="margin:16px 0">Verás el resumen de lo que has hecho hasta ahora.</p>${bot('sidejar','Ver mi resumen','go')} ${bot('cierra','Seguir jugando')}`),
 sidejar:()=>{cierraD();J.est='';vFinT()},
 repasa:()=>{const g=grupos(J.st),l=(g.no.length?g.no:g.casi).map(k=>({op:k[0],f:+k.slice(1),k:k.slice(1)/FASES[k[0]].length}));solo(l,J.av,2)},
 otrasolo:()=>solo(J.fases,J.av,J.largo),
 qrsolo:()=>{const u=enlace('solo='+aTexto(fasesSel())+'&largo='+cfg().largo);panel('Estas fases, en cada tablet',`<div class="qrs">${qr(u)}<div><p>Al escanearlo, la tablet abre el juego con las fases que has elegido. Cada alumno juega a su ritmo y al final ve su resumen.</p><p class="note" style="overflow-wrap:anywhere;margin:16px 0">${esc(u)}</p>${bot('copiaurl','Copiar el enlace')} ${bot('cierra','Listo','go')}</div></div>`);A._u=u},
 copiaurl:b=>(navigator.clipboard?navigator.clipboard.writeText(A._u):Promise.reject()).then(()=>b.textContent='Copiado',()=>b.textContent='No se ha podido copiar')};
return{
 click:b=>A[b.dataset.t]?.(b),tecla,web,hay,
 activa:()=>!!((J&&J.q)||(E&&!E.meta&&!E.solo)),
 pendiente:()=>hay()&&!!lee('mp-sala'),
 arranca(){ // enlaces de los QR
  const q=new URLSearchParams(location.search),s=q.get('sala'),o=q.get('solo');
  if(s!==null&&hay()){entrada(/^\d{5}$/.test(s)?s:'');return true}
  if(o){const f=deTexto(o);if(f.length){entrada('',{solo:1,fases:f,largo:[2,3,4].includes(+q.get('largo'))?+q.get('largo'):3});return true}}
  return false}}}
