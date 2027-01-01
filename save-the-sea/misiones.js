'use strict';
// ---------- words of Topic 6, Our sea animal sculpture (2nd year) ----------
const PART=['ears','eyes','fin','mouth','nose','shell','tail','teeth'],ANI4=['octopus','seagull','seahorse','seal'],MEX=['turtle','sea lion','fish'],ANI=[...ANI4,...MEX];
// what each animal has got and hasn't got: only what is true and can be seen in the picture. A part that is in no list is never asked
const SI={octopus:['eyes'],seagull:['eyes','tail'],seahorse:['eyes','mouth','fin','tail'],seal:['eyes','nose','tail'],turtle:['shell','eyes'],'sea lion':['ears','eyes','nose'],fish:['eyes','mouth','fin','tail']};
const NOT={octopus:['ears','shell','tail','fin','nose'],seagull:['fin','shell','teeth'],seahorse:['ears','shell'],seal:['ears','shell'],turtle:['ears','teeth'],'sea lion':['shell'],fish:['ears','shell']};
// where the parts are in the pictogram: x and y from 0 to 1
const ZON={seal:{eyes:[.78,.11],nose:[.93,.17],tail:[.09,.5]},seahorse:{eyes:[.66,.16],mouth:[.93,.28],fin:[.09,.54],tail:[.5,.87]},fish:{eyes:[.85,.36],mouth:[.96,.6],fin:[.56,.13],tail:[.07,.5]},turtle:{shell:[.4,.32],eyes:[.89,.67]}};
const TH=['teeth','mouth','three','thank you','thumb','bath'],NOTH=['tail','nose','fin','seal','octopus','ears']; // the sound in "teeth", and words without it
// rubbish and the bin where it goes: yellow (plastic, cans and cartons), blue (paper and card), green (glass)
const BIN={'plastic bottle':0,can:0,carton:0,box:1,newspaper:1,'paper bag':1,'glass bottle':2,jar:2},RUB=Object.keys(BIN),COLB=['yellow','blue','green'];
const LUG=['head','back','body'];
const GOOD={bin:'Put rubbish in the bin!',recycle:'Recycle your rubbish!',reuse:'Use it again!',cloth:'Take a cloth bag!',clean:'Clean the beach!'},BAD={sucio:'There is rubbish in the sea!',playa:'There is rubbish on the beach!',oil:'The water is dirty!'};
const TOP={parte:'Parts of the body',ani:'Sea animals',th:'The sound in “teeth”',got:'It’s got…',hasnt:'It hasn’t got…',ask:'Has it got…?',put:'Put the… on the…',rec:'Recycling',mar:'Take care of the sea',mex:'The coast of Mexico'};
const NUM='One Two Three Four Five Six Seven Eight Nine Ten'.split(' ');
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,pal=w=>n(cap(w)+'.'),num=k=>n(NUM[k-1]+'.');
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).filter(x=>L.includes(x)&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const a_=p=>['ears','eyes','teeth','arms'].includes(p)?p:'a '+p,got=p=>n(`It's got ${a_(p)}.`),nogot=p=>n(`It hasn't got ${a_(p)}.`),has=p=>`f|Has it got ${a_(p)}?`,sino=s=>s?'m|Yes.':'m|No.',put=(p,l)=>n(`Put the ${p} on the ${l}!`),its=w=>n(`It's ${w==='octopus'?'an':'a'} ${w}.`);
const T=s=>s.slice(2),dic2=(p,s)=>s?got(p):nogot(p); // the words of a sentence, without the voice
const sabe=(w,p)=>SI[w].includes(p)?1:NOT[w].includes(p)?0:-1; // 1 yes, 0 no, -1 not sure: don't ask
// animals that make one of the clues false, so that only one picture is right
const choca=(w,C)=>ANI.filter(x=>x!==w&&C.some(([p,s])=>sabe(x,p)===1-s));
function pistas(L){for(;;){const w=una(L),C=[[una(SI[w]),1],[una(NOT[w]),0]],z=choca(w,C);if(z.length>2)return {w,C,z:mez(z)}}}
const animales=(w,z,k=3)=>mez([w,...z.slice(0,k)]).map(x=>({p:foto(x),say:[its(x)],ok:x===w}));
const clasi=(top,id,th,intro,bins,L,lema)=>({top,id,th,tipo:'clasi',bins,L:mez(L),side:()=>pic('diver'),say:[intro],txt:T(intro),lema,fin:bins.flatMap((b,i)=>[b.say,...L.filter(x=>x[1]===i).slice(0,2).map(x=>pal(x[0]))]),foto:()=>`<div class="dosM" style="--n:${bins.length}">${bins.map((b,i)=>`<div><b>${b.t}</b>${pared(L.filter(x=>x[1]===i).map(x=>x[0]))}</div>`).join('')}</div>`});
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>pic(una(['girl','boy','girl2','boy2'])),say:[n(q)],txt:q,lema:a,fin}}
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const busca=(top,tipo,L,k)=>{const w=toca(tipo,L);return {top,id:w,th:w,side:()=>pic('diver'),steps:[{say:[n(`Find the ${w}!`)],txt:`Find the ${w}!`,cols:k>4?3:2,cards:mez([w,...otros(L,w,k-1)]).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}};
const J={
 // --- Coral Reef ---
 parte(){return busca('parte','parte',PART,6)},
 animal(){return busca('ani','animal',ANI4,4)},
 zona(){const w=toca('zona',Object.keys(ZON)),K=Object.keys(ZON[w]),p=una(K);return {top:'parte',id:w,th:p,side:()=>pic('diver'),steps:[{zona:w,say:[n(`Touch the ${p}!`)],txt:`Touch the ${p}!`,cards:K.map(x=>({z:ZON[w][x],say:[pal(x)],ok:x===p}))}],lema:cap(p)+'!',fin:[pal(p),got(p)],foto:()=>`<div class="pared">${foto(w)}${foto(p)}</div>`}},
 pop(){const si=['teeth',...mez(TH.slice(1)).slice(0,2)],z=mez(NOTH).slice(0,3);return {top:'th',id:'teeth',th:'teeth',side:()=>foto('teeth'),steps:[{todas:1,lee:1,pond:1,say:[n('Pop the bubbles! Find the words with the sound in teeth.')],txt:'Pop the bubbles! Find the words with the sound in “teeth”.',cols:3,cards:mez([...si,...z]).map((x,i)=>({p:burbuja(x),r:foto(x),say:[pal(x)],ok:si.includes(x)}))}],lema:si.join(', '),fin:si.map(pal),foto:()=>pared(si)}},
 sombra(){const w=toca('sombra',ANI4);return {top:'ani',id:w,th:w,grande:1,side:()=>Q.fin2?foto(w):negra(w),steps:[{voz:1,say:[n('What is it?')],txt:'What is it?',cards:mez([w,...otros(ANI4,w,2)]).map(x=>({t:T(its(x)),say:[its(x)],ok:x===w}))}],lema:T(its(w)),fin:[its(w)],foto:()=>foto(w)}},
 missing(){const L=[...PART,...ANI4],w=toca('missing',L),r=otros(L,w,6),muro=mez([w,...r.slice(0,4)]);
  return {top:PART.includes(w)?'parte':'ani',id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the pictures!')],muro},steps:[{voz:1,say:[n("What's missing?")],txt:"What's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,...r.slice(4,6)]).map(x=>({t:cap(x)+'.',say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 pares(){const L=[...mez(ANI4).slice(0,2),una(PART)];return {top:'ani',id:L[0],th:L[0],tipo:'pares',L:mez([...L,...L]),side:()=>pic('diver'),say:[n('Find the pairs!')],txt:'Find the pairs!',lema:L.map(cap).join(', ')+'!',fin:L.map(pal),foto:()=>pared(L)}},
 // --- Deep Sea ---
 got(){const p=toca('got',['shell','fin','nose','ears','tail']),w=una(ANI.filter(x=>sabe(x,p)===1)),z=mez(ANI.filter(x=>sabe(x,p)===0));return {top:'got',id:p,th:p,side:()=>foto('guess'),steps:[{say:[got(p),n('Find the picture!')],txt:T(got(p)),cards:mez([w,...z.slice(0,3)]).map(x=>({p:foto(x),say:[dic2(p,x===w)],ok:x===w}))}],lema:T(got(p)),fin:[got(p),its(w)],foto:()=>`<div class="pared">${foto(w)}${foto(p)}</div>`}},
 hasnt(){const p=toca('hasnt',['tail','fin','ears','shell']),w=una(ANI.filter(x=>sabe(x,p)===0)),z=mez(ANI.filter(x=>sabe(x,p)===1));return {top:'hasnt',id:p,th:p,side:()=>foto('guess'),steps:[{say:[nogot(p),n('Find the picture!')],txt:T(nogot(p)),cards:mez([w,...z.slice(0,3)]).map(x=>({p:foto(x),say:[dic2(p,x!==w)],ok:x===w}))}],lema:T(nogot(p)),fin:[nogot(p),its(w)],foto:()=>`<div class="pared">${foto(w)}${sinP(p)}</div>`}},
 tf(){const w=toca('tf',ANI),s=azar(2),p=una(s?SI[w]:NOT[w]),d=azar(2),v=d===s;return {top:d?'got':'hasnt',id:w,th:w,grande:1,side:()=>foto(w),steps:[{say:[dic2(p,d),n('True or false?')],txt:T(dic2(p,d)),cards:[1,0].map(x=>({p:vf(x),t:x?'True!':'False!',say:[n(x?'True!':'False!')],ok:!!x===v}))}],lema:T(dic2(p,s)),fin:[dic2(p,s)],foto:()=>`<div class="pared">${foto(w)}${s?foto(p):sinP(p)}</div>`}},
 ask(){const w=toca('ask',ANI),s=azar(2),p=una(s?SI[w]:NOT[w]);return {top:'ask',id:w,th:w,grande:1,side:()=>foto(w),steps:[{say:[has(p)],txt:T(has(p)),cards:[1,0].map(x=>({p:vf(x),t:x?'Yes.':'No.',say:[sino(x)],ok:x===s}))}],lema:`${T(has(p))} ${T(sino(s))}`,fin:[has(p),sino(s)],foto:()=>`<div class="pared">${foto(w)}${s?foto(p):sinP(p)}</div>`}},
 who(){const {w,C,z}=pistas(ANI),D=C.flatMap(([p,s])=>[has(p),sino(s)]);return {top:'ask',id:w,th:'guess',side:()=>`<div class="pilas">${C.map(([p,s])=>s?foto(p):sinP(p)).join('')}</div>`,steps:[{say:[n('Guess who!'),...D],txt:C.map(([p,s])=>`${T(has(p))} ${T(sino(s))}`).join(' '),cols:z.length>4?3:2,cards:animales(w,z,z.length>4?5:3)}],lema:T(its(w)),fin:[...D,its(w)],foto:()=>foto(w)}},
 frase(){const w=toca('frase',ANI),s=azar(2),p=una(s?SI[w]:NOT[w]),K=[dic2(p,s),dic2(p,1-s)],r=PART.filter(x=>x!==p&&sabe(w,x)>=0),q=una(r);K.push(dic2(q,1-sabe(w,q)));return {top:s?'got':'hasnt',id:w,th:w,grande:1,side:()=>foto(w),steps:[{voz:1,say:[n('What do you say?')],txt:'What do you say?',cards:mez(K.map((k,i)=>({t:T(k),say:[k],ok:!i})))}],lema:T(K[0]),fin:[K[0]],foto:()=>foto(w)}},
 dilo(){const w=toca('dilo',ANI),p=una(SI[w].filter(x=>x!=='eyes').concat(SI[w].length<2?'eyes':[])),q=una(NOT[w]);return dice('got',w,w,`<div class="pared">${foto(w)}${foto(p)}${sinP(q)}</div>`,'What do you say?',`${T(got(p))} ${T(nogot(q))}`,[got(p),nogot(q)])},
 // --- Monster Beach ---
 searub(){const A=mez(ANI4).slice(0,3),B=mez(RUB).slice(0,3);return clasi('rec','sea','rubbish',n('Sea animal or rubbish?'),[{t:'Sea animals',p:foto('sea'),say:n('Sea animals!')},{t:'Rubbish',p:foto('rubbish'),say:n('Rubbish!')}],[...A.map(x=>[x,0]),...B.map(x=>[x,1])],'Sea animals and rubbish!')},
 bins(){const L=[0,1,2].flatMap(i=>mez(RUB.filter(x=>BIN[x]===i)).slice(0,2)).map(x=>[x,BIN[x]]);return clasi('rec','bins','recycle',n('Where does it go?'),COLB.map(c=>({t:cap(c),p:foto(c),say:n(`The ${c} bin.`)})),L,'Recycle your rubbish!')},
 monstruo(){const ps=mez(PART).slice(0,4),ls=mez(LUG),k=S.eq*S.tur>9?2:3,O=ls.slice(0,k).map((l,i)=>[ps[i],l]);return {top:'put',id:ps[0],th:'monster',tipo:'obra',O,tray:mez(ps),side:()=>pic('monster'),say:[n("Let's build a monster!")],txt:T(put(...O[0])),lema:'Look! A monster!',fin:O.map(x=>put(...x)),foto:()=>`<div class="pared solo">${monstruo(O)}</div>`}},
 pesca(){const B=mez(RUB).slice(0,3),A=mez(ANI).slice(0,3);return {top:'mar',id:B[0],th:B[0],side:()=>foto('sucio'),steps:[{todas:1,pond:1,mudo:1,say:[n('There is rubbish in the sea!'),n('Take the rubbish!')],txt:'Take the rubbish!',cols:3,cards:mez([...B,...A]).map(x=>({p:flota(x),r:RUB.includes(x)?foto(x):null,say:RUB.includes(x)?[pal(x)]:[its(x)],ok:B.includes(x)}))}],lema:B.map(cap).join(', ')+'.',fin:B.map(pal),foto:()=>pared(B)}},
 instr(){const p=toca('instr',PART),l=una(LUG),q=una(otros(PART,p,3)),m=una(LUG.filter(x=>x!==l)),K=[put(p,l),put(p,m),put(q,l)];return {top:'put',id:p,th:p,grande:1,side:()=>falta(p,l),steps:[{voz:1,say:[n('What do you say?')],txt:'What do you say?',cards:mez(K.map((k,i)=>({t:T(k),say:[k],ok:!i})))}],lema:T(K[0]),fin:[K[0]],foto:()=>`<div class="pared solo">${monstruo([[p,l]])}</div>`}},
 cuerpo(){const L=mez(['ears','eyes','mouth','nose','teeth']).slice(0,3),F=L.map(x=>n(`Touch your ${x}!`));return {...dice('parte',L[0],L[0],pared(L),'Listen and do it!',L.map(cap).join(', ')+'!',F),hecho:1,say:[n('Listen and do it!'),...F],txt:F.map(T).join(' ')}},
 // --- The coast of Mexico ---
 mexa(){const w=toca('mexa',MEX);return {top:'mex',id:w,th:w,side:()=>foto('mexico'),steps:[{say:[n('This is Mexico!'),n(`Find the ${w}!`)],txt:`This is Mexico! Find the ${w}!`,cards:mez([...MEX,una(ANI4)]).map(x=>({p:foto(x),say:[its(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[its(w)],foto:()=>`<div class="pared">${foto(w)}${foto('mexico')}</div>`}},
 orejas(){const s=azar(2),w=s?'sea lion':'seal';return {top:'mex',id:w,th:w,side:()=>s?foto('ears'):sinP('ears'),steps:[{say:[dic2('ears',s),n('What is it?')],txt:`${T(dic2('ears',s))} What is it?`,cards:mez(['seal','sea lion']).map(x=>({p:foto(x),t:cap(x)+'.',say:[its(x)],ok:x===w}))}],lema:T(its(w)),fin:[dic2('ears',s),its(w)],foto:()=>`<div class="pared">${foto(w)}${s?foto('ears'):sinP('ears')}</div>`}},
 mexgot(){const {w,C,z}=pistas(MEX),D=C.map(x=>dic2(...x));return {top:'mex',id:w,th:w,side:()=>foto('mexico'),steps:[{say:[...D,n('Find the picture!')],txt:D.map(T).join(' '),cards:animales(w,z)}],lema:D.map(T).join(' '),fin:[...D,its(w)],foto:()=>`<div class="pared">${foto(w)}${C.map(([p,s])=>s?foto(p):sinP(p)).join('')}</div>`}},
 carta(){const {w,C,z}=pistas(MEX),D=C.map(x=>dic2(...x));return {top:'mex',id:w,th:'postcard',grande:1,side:()=>postal(D.map(T)),steps:[{say:[n('Hello from Mexico!'),n('Look at my photo.'),...D,n('What is it?')],txt:'What is it?',cards:animales(w,z)}],lema:T(its(w)),fin:[...D,its(w)],foto:()=>foto(w)}},
 cuenta(){const w=toca('cuenta',MEX),k=3+azar(5),z=una(otros(MEX,w,2)),f=w==='fish'?w:w+'s';return {top:'mex',id:w,th:w,grande:1,side:()=>banco(w,k,z,2+azar(2)),steps:[{fijo:1,say:[n(`How many ${f}?`)],txt:`How many ${f}?`,cards:mez([k,k-1,k+1]).map(x=>({p:'',t:`${x} · ${NUM[x-1]}`,say:[num(x)],ok:x===k}))}],lema:`${NUM[k-1]}!`,fin:[num(k)],foto:()=>pared(Array(1).fill(w))}},
 ayuda(){const A=mez(Object.keys(GOOD)).slice(0,3),B=Object.keys(BAD);return {top:'mar',id:'sea',th:'clean',side:()=>foto('sea'),steps:[{todas:1,say:[n('What can we do for the sea?')],txt:'What can we do for the sea?',cols:3,cards:mez([...A,...B]).map(x=>({p:foto(x),say:[n(GOOD[x]||BAD[x])],ok:A.includes(x)}))}],lema:'I take care of the sea.',fin:A.map(x=>n(GOOD[x])),foto:()=>pared(A)}}
};
// each place: first the words (tour), then the rounds in teaching order
const frT=(w,p,s)=>({p:`<div class="pared">${foto(w)}${s?foto(p):sinP(p)}</div>`,t:T(dic2(p,s)).replace("'",'’'),say:dic2(p,s)});
const EST={
 reef:{n:'Coral Reef',k:'#c2416b',c:6,p:()=>foto('seahorse'),tour:[...PART,...ANI4].map(w=>({p:foto(w),t:w,say:pal(w)})),j:['parte','animal','zona','pop','sombra','missing','pares']},
 deep:{n:'Deep Sea',k:'#2c4fa8',c:2,p:()=>foto('octopus'),tour:[frT('turtle','shell',1),frT('octopus','tail',0),frT('fish','fin',1),frT('seal','ears',0)],j:['got','hasnt','tf','ask','who','frase','dilo']},
 beach:{n:'Monster Beach',k:'#a85a12',c:4,p:()=>foto('monster'),tour:RUB.map(w=>({p:foto(w),t:w,say:pal(w)})),j:['searub','bins','monstruo','pesca','instr','cuerpo']},
 mexico:{n:'The coast of Mexico',k:'#0f7a6c',c:3,p:()=>foto('turtle'),tour:MEX.map(w=>({p:foto(w),t:w,say:[pal(w)]})),j:['mexa','orejas','mexgot','carta','cuenta','ayuda']}};
// ---------- our sculptures ----------
const MAT={bottles:'plastic bottle',boxes:'box',cartons:'carton',cans:'can'};
const ESC={octopus:[['eyes','head'],['mouth','head'],['arms','body']],seagull:[['eyes','head'],['mouth','head'],['tail','body']],seahorse:[['eyes','head'],['fin','back'],['tail','body']],seal:[['eyes','head'],['nose','head'],['tail','body']],turtle:[['shell','back'],['eyes','head'],['mouth','head']],fish:[['eyes','head'],['fin','back'],['tail','body']]};
const SINE={octopus:['tail','ears'],seagull:['fin','shell'],seahorse:['ears','shell'],seal:['ears','shell'],turtle:['ears','teeth'],fish:['ears','shell']};
const PREG=['tail','fin','shell','nose','ears'];
