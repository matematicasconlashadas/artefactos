// Fases de la suma (16) y de la resta (17). Cada fase tiene un generador (g) y una regla (ok) que la define.
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const D=n=>n>=10&&n<100, C=n=>n>=100&&n<1000, u=n=>n%10, dig=n=>n>=1&&n<=9;
const D0=n=>D(n)&&u(n)===0, D1=n=>D(n)&&u(n)!==0;            // decena completa / incompleta
const C0=n=>C(n)&&n%100===0, CD=n=>C(n)&&n%10===0&&n%100!==0, C1=n=>C(n)&&u(n)!==0;
const d=()=>R(1,9), dd=()=>R(1,9)*10, du=()=>R(1,9)*10+R(1,9), cc=()=>R(1,9)*100, cd=()=>R(1,9)*100+R(1,9)*10, cdu=()=>R(100,999);
const FASES={
'+':[
 {t:'Dos números de una cifra',ej:[5,4],g:()=>[R(2,10),R(2,10)],ok:(a,b,c)=>c===undefined&&a>0&&b>0&&a<=10&&b<=10},
 {t:'Tres números sin pasar de 10',ej:[2,3,1],g:()=>[d(),d(),d()],ok:(a,b,c)=>dig(a)&&dig(b)&&dig(c)&&a+b+c<=10},
 {t:'Tres números: paso de 10 al final',ej:[2,5,6],g:()=>[d(),d(),d()],ok:(a,b,c)=>dig(a)&&dig(b)&&dig(c)&&a+b<10&&a+b+c>10},
 {t:'Tres números: paso de 10 al principio',ej:[6,5,2],g:()=>[d(),d(),d()],ok:(a,b,c)=>dig(a)&&dig(b)&&dig(c)&&a+b>10&&a+b+c<20},
 {t:'Tres números: paso de 10 y de 20',ej:[7,8,9],g:()=>[d(),d(),d()],ok:(a,b,c)=>dig(a)&&dig(b)&&dig(c)&&a+b>10&&a+b+c>20},
 {t:'Decena completa más un dígito',ej:[20,1],g:()=>[dd(),d()],ok:(a,b,c)=>c===undefined&&D0(a)&&a>10&&dig(b)},
 {t:'Decenas completas',ej:[20,30],g:()=>[dd(),dd()],ok:(a,b,c)=>c===undefined&&D0(a)&&D0(b)&&!(a===10&&b===10)},
 {t:'Decena completa más decena incompleta',ej:[20,25],g:()=>[dd(),du()],ok:(a,b,c)=>c===undefined&&D0(a)&&D1(b)&&a+b<100},
 {t:'Decena incompleta más un dígito',ej:[25,3],g:()=>[du(),d()],ok:(a,b,c)=>c===undefined&&D1(a)&&dig(b)&&a+b<=100},
 {t:'Decenas incompletas sin pasar de decena',ej:[21,32],g:()=>[du(),du()],ok:(a,b,c)=>c===undefined&&D1(a)&&D1(b)&&u(a)+u(b)<10&&a+b<100},
 {t:'Decenas incompletas pasando de decena',ej:[28,23],g:()=>[du(),du()],ok:(a,b,c)=>c===undefined&&D1(a)&&D1(b)&&u(a)+u(b)>=10&&a+b<=100},
 {t:'Centenas, decenas y unidades',ej:[900,20,4],g:()=>[cc(),dd(),d()],ok:(a,b,c)=>C0(a)&&D0(b)&&dig(c)},
 {t:'Centena incompleta más unidades',ej:[325,2],g:()=>[cdu(),d()],ok:(a,b,c)=>c===undefined&&C1(a)&&dig(b)&&u(a)+b<10},
 {t:'Centena incompleta más decena completa',ej:[325,20],g:()=>[cdu(),dd()],ok:(a,b,c)=>c===undefined&&C1(a)&&D0(b)&&a+b<1000},
 {t:'Centena incompleta más decena incompleta',ej:[325,24],g:()=>[cdu(),du()],ok:(a,b,c)=>c===undefined&&C1(a)&&D1(b)&&a+b<1000},
 {t:'Centenas incompletas',ej:[325,652],g:()=>[cdu(),cdu()],ok:(a,b,c)=>c===undefined&&C1(a)&&C1(b)&&a+b<1000}],
'-':[
 {t:'Restas sin descomponer la decena',ej:[5,2],g:()=>[R(3,9),d()],ok:(a,b)=>dig(a)&&dig(b)&&a>b},
 {t:'Amigos del 10',ej:[10,4],g:()=>[10,d()],ok:(a,b)=>a===10&&dig(b)},
 {t:'La tabla de sumar al revés',ej:[14,6],g:()=>[R(11,18),R(2,9)],ok:(a,b)=>a>10&&a<=18&&dig(b)&&u(a)<b},
 {t:'Decena incompleta menos unidades',ej:[49,5],g:()=>[du(),d()],ok:(a,b)=>D1(a)&&dig(b)&&u(a)>b},
 {t:'Decena completa menos unidades',ej:[40,5],g:()=>[dd(),d()],ok:(a,b)=>D0(a)&&a>10&&dig(b)},
 {t:'Decena incompleta menos unidades, bajando de decena',ej:[31,4],g:()=>[du(),d()],ok:(a,b)=>D1(a)&&a>20&&dig(b)&&u(a)<b},
 {t:'Decenas completas',ej:[50,20],g:()=>[dd(),dd()],ok:(a,b)=>D0(a)&&D0(b)&&a>b},
 {t:'Decena incompleta menos decena completa',ej:[74,20],g:()=>[du(),dd()],ok:(a,b)=>D1(a)&&D0(b)&&a>b},
 {t:'Decenas incompletas con las mismas unidades',ej:[76,26],g:()=>{const x=R(1,9);return[R(2,9)*10+x,R(1,8)*10+x]},ok:(a,b)=>D1(a)&&D1(b)&&u(a)===u(b)&&a>b},
 {t:'Decenas incompletas sin descomponer',ej:[84,21],g:()=>[du(),du()],ok:(a,b)=>D1(a)&&D1(b)&&u(a)>u(b)&&a-b>10},
 {t:'Decenas incompletas descomponiendo',ej:[81,26],g:()=>[du(),du()],ok:(a,b)=>D1(a)&&D1(b)&&u(a)<u(b)&&a>b},
 {t:'Centenas completas',ej:[800,200],g:()=>[cc(),cc()],ok:(a,b)=>C0(a)&&C0(b)&&a>b},
 {t:'Centena incompleta menos centena completa',ej:[815,200],g:()=>[cdu(),cc()],ok:(a,b)=>C(a)&&!C0(a)&&C0(b)&&a>b},
 {t:'Centena completa menos centena con decenas',ej:[900,620],g:()=>[cc(),cd()],ok:(a,b)=>C0(a)&&CD(b)&&a>b},
 {t:'Centenas con decenas',ej:[950,620],g:()=>[cd(),cd()],ok:(a,b)=>CD(a)&&CD(b)&&a>b},
 {t:'Centena completa menos centena incompleta',ej:[800,258],g:()=>[cc(),cdu()],ok:(a,b)=>C0(a)&&C1(b)&&a>b},
 {t:'Centenas incompletas',ej:[978,654],g:()=>[cdu(),cdu()],ok:(a,b)=>C1(a)&&C1(b)&&a>b}]};
const fase=(op,f)=>FASES[op][f-1];
let ult='';
function genera(op,f){let n;do n=fase(op,f).g();while(!fase(op,f).ok(...n)||n.join()===ult);ult=n.join();return n}
const calc=(op,n)=>op==='+'?n.reduce((a,b)=>a+b):n[0]-n[1];
const txt=(op,n)=>n.join(op==='+'?' + ':' − ');
// Un camino posible en la rejilla: centenas, decenas y unidades, parando en la decena o centena si se rebasa.
function camino(op,n){
 let ac=n[0],pend=n.slice(1);const filas=[];
 while(pend.length){
  const q=pend[0],o=q>=100?100:q>=10?10:1;let p=Math.floor(q/o)*o;const b=o*10;
  const hueco=op==='+'?(b-ac%b)%b:ac%b;
  if(o<100&&hueco>0&&p>hueco){const h=Math.floor(hueco/o)*o;if(h>0)p=h}
  ac+=op==='+'?p:-p;pend[0]-=p;if(!pend[0])pend.shift();
  filas.push({p,ac,q:pend.join(' + ')||'0'})}
 return filas}
// Pista a partir del error concreto
function pista(op,ini,p,val){
 const bien=op==='+'?ini+p:ini-p,dif=val-bien,mas=dif>0;
 if(op==='-'&&val===ini+p)return 'Eso es sumar. Aquí toca quitar.';
 if(op==='+'&&val===ini-p)return 'Eso es restar. Aquí toca añadir.';
 if(op==='-'&&ini>=10&&p<100){const al=Math.abs(u(ini)-u(p)),de=(Math.floor(ini/10)-Math.floor(p/10))*10;
  if(u(ini)<u(p)&&val===de+al)return `Ojo con las unidades: a ${u(ini)} no le puedes quitar ${u(p)} sin abrir una decena.`}
 if(Math.abs(dif)===100)return `Casi. Mira las centenas: te ${mas?'sobra':'falta'} una.`;
 if(Math.abs(dif)===10)return `Casi. Mira las decenas: te ${mas?'sobra':'falta'} una.`;
 if(Math.abs(dif)<=2)return `Muy cerca. Repasa las unidades: te ${mas?'pasas':'quedas corto'} por poco.`;
 return mas?'Te has pasado. Probad con saltos más pequeños.':'Os habéis quedado cortos. Probad con saltos más pequeños.'}
if(typeof module!=='undefined')module.exports={FASES,genera,calc,camino,pista,fase};
