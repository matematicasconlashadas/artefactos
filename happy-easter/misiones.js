'use strict';
// ---------- words of the last week before the Easter holidays, Happy Easter! ----------
const WORDS=['egg','bunny','basket','chick','chocolate'],CES=['egg','bunny','chick','chocolate'],VIVO=['bunny','egg','chick']; // the words of the unit
const FAM=['mum','dad','grandma','grandad']; // from Topic 3
const NUM='One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty Twenty-one Twenty-two Twenty-three Twenty-four Twenty-five Twenty-six Twenty-seven Twenty-eight Twenty-nine Thirty'.split(' ');
const UK=['We hide the eggs.','We look for the eggs.','We wear bunny ears.','We eat chocolate eggs.','We say Happy Easter.']; // Easter in the United Kingdom
const STEPS=['Cut the ears.','Colour the ears.','Stick the ears.','Write Happy Easter.'],HUNT=['We hide the eggs.','We look for the eggs.','We count the eggs.','We eat the chocolate.'];
const TOP={word:'Easter words',col:'Easter words and colours',num:'Numbers',egg:'Describe the egg',read:'Read and write',steps:'Do it in order',say:'What do we say?',hunt:'Find the eggs',uk:'Easter in the United Kingdom'};
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,pal=w=>n(cap(w)+'.'),num=k=>n(NUM[k-1]+'.');
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).map(x=>L.find(y=>String(y)===x)).filter(x=>x!==undefined&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const HE='Happy Easter!',vz=()=>una(['f','m']);
const AGES=[1,2,3,4,5,6,7,8,9,10],cerca=(k,c)=>mez(AGES.filter(x=>x!==k&&Math.abs(x-k)<=3)).slice(0,c); // numbers near k
const T=s=>s.slice(2); // the words of a sentence, without the voice
const es=w=>n(w==='egg'?"It's an egg.":w==='chocolate'?"It's chocolate.":`It's a ${w}.`),esC=c=>n(`It's ${c}.`),felc=w=>n(`Happy Easter, ${cap(w)}!`),unC=(c,w)=>n(`It's a ${c} ${w}.`);
const NN=['','a','two','three'],pide=(c,k=1)=>`Find ${NN[k]} ${c} egg${k>1?'s':''}!`;
// touch the cards in order
const enOrden=(L,top,id,th,side,intro,lema,fin,foto)=>({top,id,th,side,steps:[{todas:1,orden:1,say:[n(intro),...L.map(x=>x.say[0])],txt:intro,cols:L.length>3?2:L.length,cards:mez(L.map((x,i)=>({...x,ok:true,n:i})))}],lema,fin,foto});
const frases=L=>L.map(x=>({p:foto(x),t:x,say:[n(x)]}));
// the three celebrations of the year
const DI={easter:{p:'easterbunny',ok:HE},birthday:{p:'birthday',ok:'Happy Birthday!'},xmas:{p:'xtree',ok:'Merry Christmas!'}};
// things behind the plants: L = list of names, need = the names to find
const huerto=(id,top,th,meta,resto,say,fin,lema)=>({top,id,th,tipo:'busca',hall:[],need:meta.length,L:(()=>{const L=mez([...meta.map(k=>({k,ok:true})),...resto.map(k=>({k}))]),q=Array(12).fill(null);mez([...q.keys()]).slice(0,L.length).forEach((s,i)=>q[s]=L[i]);return q})(),side:()=>cesta(Q?Q.hall:[]),say:[n(say)],txt:say,lema,fin,foto:()=>cesta(meta)});
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const J={
 // --- Bunny Garden ---
 find(){const w=toca('find',WORDS);return {top:'word',id:w,th:w,side:()=>foto('easterbunny'),steps:[{say:[n(`Find the ${w}!`)],txt:`Find the ${w}!`,cols:3,cards:mez(WORDS).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 sorpresa(){const w=toca('sorpresa',CES);return {top:'word',id:w,th:w,grande:1,side:()=>sombra(w),steps:[{voz:1,say:[n("What's in the basket?")],txt:"What's in the basket?",cards:mez([w,...otros(CES,w,2)]).map(x=>({t:T(es(x)),say:[es(x)],ok:x===w}))}],lema:T(es(w)),fin:[es(w)],foto:()=>foto(w)}},
 missing(){const w=toca('missing',WORDS),r=otros(WORDS,w,4),muro=mez([w,...r.slice(0,3)]);
  return {top:'word',id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the pictures!')],muro},steps:[{voz:1,say:[n("What's missing?")],txt:"What's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,r[3],r[0]]).map(x=>({t:cap(x)+'.',say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 color(){const w=una(VIVO),c=toca('color',COLS),[z]=otros(COLS,c,1),[y]=otros(VIVO,w,1);return {top:'col',id:c,th:w,side:()=>foto('garden'),steps:[{say:[n('Listen and find!'),unC(c,w)],txt:T(unC(c,w)),cards:mez([[c,w],[z,w],[c,y],[z,y]].map(([a,b],i)=>({p:tinto(b,a),say:[unC(a,b)],ok:!i})))}],lema:T(unC(c,w)),fin:[unC(c,w)],foto:()=>tinto(w,c)}},
 pares(){const L=mez(WORDS).slice(0,3);return {top:'word',id:L[0],th:L[0],tipo:'pares',L:mez([...L,...L]),side:()=>foto('easterbunny'),say:[n('Find the pairs!')],txt:'Find the pairs!',lema:L.map(cap).join(', ')+'!',fin:L.map(pal),foto:()=>pared(L)}},
 salta(){return {...dice('say','salta','easterbunny',foto('easterbunny'),'What do we say?',HE,['f|'+HE,'m|'+HE]),musica:1,luego:n('What do we say?'),say:[n('Hop with the music!')],txt:'Hop with the music!'}},
 // --- Egg Studio ---
 huevo(){const c=toca('huevo',COLS),e=una(COLS.filter(x=>x!==c)),c2=una(COLS.filter(x=>x!==c&&x!==e)),e2=una(COLS.filter(x=>![c,e,c2].includes(x))),d=(a,b)=>[n(`The egg is ${a}.`),n(`The star is ${b}.`)];return {top:'egg',id:c,th:'egg_'+c,side:()=>foto('colour'),steps:[{say:[n('Find the egg!'),...d(c,e)],txt:`The egg is ${c}. The star is ${e}.`,cards:mez([[c,e],[c,e2],[c2,e],[c2,e2]].map(([a,b],i)=>({p:huevo(a,b),say:d(a,b),ok:!i})))}],lema:`The egg is ${c}. The star is ${e}.`,fin:d(c,e),foto:()=>huevo(c,e)}},
 grande(){const c=toca('grande',COLS),g=azar(2),[z]=otros(COLS,c,1),d=(a,b)=>[n(`It's a ${b?'big':'small'} egg.`),esC(a)];return {top:'egg',id:c,th:'egg_'+c,side:()=>foto('egg'),steps:[{say:[n('Find the egg!'),...d(c,g)],txt:`It's a ${g?'big':'small'} egg. It's ${c}.`,cards:mez([[c,g],[c,1-g],[z,g],[z,1-g]].map(([a,b],i)=>({p:tam(a,b),say:d(a,b),ok:!i})))}],lema:`It's a ${g?'big':'small'} egg. It's ${c}.`,fin:d(c,g),foto:()=>tam(c,g)}},
 // how many eggs of one colour, among eggs of other colours
 cuantos(){const c=toca('cuantos',COLS),k=2+azar(5),r=otros(COLS,c,2),L=mez([...Array(k).fill(c),...Array(2+azar(2)).fill(r[0]),...Array(1+azar(3)).fill(r[1])]),q=`How many ${c} eggs?`;return {top:'num',id:c,th:'egg_'+c,grande:1,side:()=>huevos(L),steps:[{say:[n(q)],txt:q,cards:mez([k,...cerca(k,2)]).map(x=>({p:'',t:`${x} · ${NUM[x-1]}`,say:[num(x)],ok:x===k}))}],lema:`${NUM[k-1]}!`,fin:[num(k)],foto:()=>huevos(Array(k).fill(c))}},
 mete(){const k=toca('mete',AGES.slice(2)),t=`Put ${NUM[k-1].toLowerCase()} eggs in the basket!`;return {top:'num',id:k,th:'cesta',tipo:'mete',meta:k,side:()=>foto('basket'),say:[n(t)],eco:[n(t)],txt:t,lema:`${NUM[k-1]}!`,fin:[num(k)],foto:()=>cesta(fila(k))}},
 serie(){const [a,b,c]=mez(COLS),L=una([[a,b,a,b,a,b],[a,a,b,a,a,b],[a,b,c,a,b,c],[a,b,b,a,b,b]]),w=L[5];return {top:'egg',id:w,th:'egg_'+w,side:()=>vacio(),steps:[{say:[n("What's next?")],txt:"What's next?",arriba:junto([...L.slice(0,5).map(x=>huevo(x)),vacio()]),cols:3,cards:mez([w,...otros([a,b,c],w,2)]).map(x=>({p:huevo(x),say:[esC(x)],ok:x===w}))}],lema:T(esC(w)),fin:[esC(w)],foto:()=>junto(L.map(x=>huevo(x)))}},
 // the egg that each child wants: every answer is right
 mio(){const v=vz();return {top:'egg',id:'mio',th:'egg_pink',libre2:1,side:()=>pic(NI[v]),steps:[{say:[n('What colour is your egg?'),n('Tell us!')],txt:'What colour is your egg? Tell us!',cols:3,cards:COLS.map(k=>({p:huevo(k),t:`My egg is ${k}.`,say:[`${v}|My egg is ${k}.`],ok:true,k}))}],foto:()=>huevo(Q.dicho.k)}},
 // --- Craft Corner ---
 oye(){const w=toca('oye',STEPS);return {top:'steps',id:w,th:w,side:()=>orejas('pink'),steps:[{say:[n(w)],txt:w,cards:mez(STEPS).map(x=>({p:foto(x),say:[n(x)],ok:x===w}))}],lema:w,fin:[n(w)],foto:()=>foto(w)}},
 pasos(){return enOrden(frases(STEPS),'steps','diadema','diadema',()=>orejas('pink','yellow'),"Let's make bunny ears!",'Bunny ears!',STEPS.map(n),()=>junto([...STEPS.map(foto),orejas('pink','yellow')]))},
 orejas(){const c=toca('orejas',COLS),e=una(COLS.filter(x=>x!==c)),e2=una(COLS.filter(x=>x!==c&&x!==e)),[c2]=otros(COLS.filter(x=>x!==e&&x!==e2),c,1),N=mez(['boy','boy2','girlh','girl2h']),d=(a,b)=>[n(`The ears are ${a}.`),n(`The star is ${b}.`)];return {top:'read',id:c,th:'diadema',side:()=>foto('We wear bunny ears.'),steps:[{say:[n('Listen and find!'),...d(c,e)],txt:`The ears are ${c}. The star is ${e}.`,cards:mez([[c,e],[c,e2],[c2,e],[c2,e2]].map(([a,b],i)=>({p:amigo(N[i],a,b),say:d(a,b),ok:!i})))}],lema:`The ears are ${c}. The star is ${e}.`,fin:d(c,e),foto:()=>amigo(N[0],c,e)}},
 palabras(){const w=toca('palabras',FAM),c=una(COLS);return enOrden([{p:'',t:'Happy',say:[n('Happy.')]},{p:'',t:'Easter,',say:[n('Easter.')]},{p:'',t:cap(w)+'!',say:[pal(w)]}],'read',w,w,()=>dentro(lin(cap(w)),c),'Put the words in order!',`Happy Easter, ${cap(w)}!`,[felc(w)],()=>junto([foto(w),dentro(lin(cap(w)),c)]))},
 falta(){const w=toca('falta',FAM),c=una(COLS);return {top:'read',id:w,th:w,grande:1,side:()=>dentro(['Happy','_______,',cap(w)+'!'],c),steps:[{voz:1,say:[n("What's the missing word?")],txt:'What’s the missing word?',cards:mez(['easter',...otros(WORDS,'',2)]).map(x=>({t:cap(x),say:[pal(x)],ok:x==='easter'}))}],lema:`Happy Easter, ${cap(w)}!`,fin:[felc(w)],foto:()=>dentro(lin(cap(w)),c)}},
 que(){const id=toca('que',Object.keys(DI)),d=DI[id],v=vz();return {top:'say',id,th:d.p,grande:1,side:()=>foto(d.p),steps:[{voz:1,say:[n('What do we say?')],txt:'What do we say?',cards:mez(Object.values(DI)).map(x=>({t:x.ok,say:[`${v}|${x.ok}`],ok:x===d}))}],lema:d.ok,fin:[`${v}|${d.ok}`],foto:()=>foto(d.p)}},
 // --- Egg Hunt Park ---
 busca(){const c=toca('busca',COLS),r=otros(COLS,c,5);return huerto(c,'hunt','egg_'+c,[c],[...r,...r.slice(0,2)],pide(c),[n(`It's a ${c} egg.`)],`It's a ${c} egg!`)},
 busca3(){const c=toca('busca3',COLS),k=2+azar(2),r=otros(COLS,c,4);return huerto(c,'hunt','egg_'+c,Array(k).fill(c),[...r,...r.slice(0,3)],pide(c,k),[num(k),esC(c)],`${NUM[k-1]} ${c} eggs!`)},
 bicho(){const w=toca('bicho',['chick','bunny','basket']);return huerto(w,'hunt',w,[w],[...otros(['chick','bunny','basket'],w,2),...mez(COLS).slice(0,4)],`Find a ${w}!`,[es(w)],T(es(w)))},
 // the eggs hide: remember the place
 donde(){const L=mez(COLS).slice(0,4),w=una(L),q=`Where is the ${w} egg?`;return {top:'hunt',id:w,th:'egg_'+w,side:()=>Q&&Q.visto?huevo(w):foto('We look for the eggs.'),mira:{say:[n('Look at the pictures!')],html:junto(L.map(mata))},steps:[{say:[n(q)],txt:q,cols:4,cards:L.map(x=>({p:mata(),r:mata(x),say:[esC(x)],ok:x===w}))}],lema:T(esC(w)),fin:[esC(w)],foto:()=>huevo(w)}},
 uk(){const w=toca('uk',UK);return {top:'uk',id:w,th:w,side:()=>foto('uk'),steps:[{say:[n(w)],txt:w,cols:3,cards:mez(UK).map(x=>({p:foto(x),say:[n(x)],ok:x===w}))}],lema:w,fin:[n(w)],foto:()=>foto(w)}},
 orden(){return enOrden(frases(HUNT),'steps','caza','We look for the eggs.',()=>foto('easterbunny'),'What do we do first?','An Easter egg hunt!',HUNT.map(n),()=>pared(HUNT))}
};
const fila=k=>Array.from({length:k},(_,i)=>COLS[i%6]);
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>pic(una(['girl','boy','girl2','boy2'])),say:[n(q)],txt:q,lema:a,fin}}
// each place: first the words (tour), then the rounds in teaching order
const EST={
 garden:{n:'Bunny Garden',k:'#2f7a46',p:()=>foto('bunny'),tour:WORDS.map(w=>({p:foto(w),t:w,say:pal(w)})),j:['find','sorpresa','missing','color','pares','salta']},
 studio:{n:'Egg Studio',k:'#a8482a',p:()=>huevo('pink','yellow'),tour:COLS.map(c=>({p:huevo(c),t:c,say:unC(c,'egg')})),j:['huevo','cuantos','mete','grande','serie','mio']},
 craft:{n:'Craft Corner',k:'#8a3f7c',p:()=>orejas('pink','yellow'),tour:STEPS.map(w=>({p:foto(w),t:w,say:n(w)})),j:['oye','pasos','orejas','palabras','falta','que']},
 park:{n:'Egg Hunt Park',k:'#1f6f86',p:()=>foto('We look for the eggs.'),intro2:n('This is Easter in the United Kingdom!'),tour:UK.map(w=>({p:foto(w),t:w,say:n(w)})),j:['uk','busca','busca3','bicho','donde','orden']}};
