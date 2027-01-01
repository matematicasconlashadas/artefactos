'use strict';
// ---------- Year 2, Topic 3 (Our school tour) and Carnival ----------
const CAR=['mask','parade','feathers','costume','music','dance'],FACE=['nose','eyes','mouth','ears'];
const PORT=['book','ball','bag','computer','chair','table']; // things on the cards of the "Have you got…?" game
const KIN={help:'Help.',share:'Share.',kind:'Hug.',care:'Take care.'},MAL=['shout','argue','kick','fight'];
const SB=['book','bag','bird','boy'],SD=['drum','dog','dance','doll']; // the first sound of "ball" and the first sound of "door"
const ESCRIBE=['door','chair','table','shelf','window','gym','book','bag','mask','library'];
const PASO=['Cut the mask.','Colour the mask.','Stick the feathers.','Go to the parade!'];
const COREA={sweep:'They clean the classroom.',lunch:'They eat lunch at school.',read:'They read books.',play:'They play with a ball.'};
const PAIS={london:'London',trinidad:'Trinidad and Tobago',korea:'South Korea'};
const NUESTRO=['gym','library','school playground','computer','whiteboard','noticeboard'];
const TOP={obj:'Things in the classroom',got:'We’ve got… We haven’t got…',ask:'Have you got…?',place:'School places',inout:'Come inside! Go outside!',read:'Read and write words',snd:'The first sound in “ball”',kind:'Help your friends',kor:'Schools in South Korea',carn:'Carnival words',mask:'Describe a mask',world:'Carnival around the world',tour:'Be a guide'};
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,T=s=>s.slice(2);
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).map(x=>L.find(y=>String(y)===x)).filter(x=>x!==undefined&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const vz=()=>una(['f','m']),otra=v=>v==='f'?'m':'f';
const got=(v,w)=>`${v}|We've got ${w==='book'?'books':'a '+w}.`,no=(v,w)=>`${v}|We haven't got a ${w}.`,ask=(v,w)=>`${v}|Have you got a ${w}?`,SI=v=>v+'|Yes, I have!',NO=v=>v+"|No, I haven't!";
const es=(v,p)=>`${v}|This is the ${p}.`,entra1=(v,p)=>v+(p==='school playground'?'|Go outside!':'|Come inside!');
// the name of anything
const ese=w=>LUG.includes(w)?es('n',w):CAR.includes(w)||SD.includes(w)||w==='bird'||w==='boy'?n(cap(w)+'.'):n(`It's a ${w}.`);
const busca=w=>n(`Find the ${w}!`);
const parM=(a,b)=>{const [x,y]=COLS.indexOf(a)<COLS.indexOf(b)?[a,b]:[b,a];return n(`It's ${x} and ${y}.`)},plu=c=>n(`It's got ${c} feathers.`);
const palabra=(top,id,L,k,lado,di1=busca)=>{const w=toca(id,L),s=di1(w);return {top,id:w,th:w,side:lado,steps:[{say:[s],txt:T(s),cols:k>3?3:2,cards:mez([w,...otros(L,w,k)]).map(x=>({p:foto(x),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}};
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>pic(una(['girl','boy','girl2','boy2'])),say:[n(q)],txt:q,lema:a,fin}}
const baile=(top,id,th,p,q,a,fin)=>({...dice(top,id,th,p,q,a,fin),musica:1,luego:n(q),say:[n('Dance with the music!')],txt:'Dance with the music!'});
// touch the cards in the same order; z: cards that do not belong
const enOrden=(L,top,id,th,side,intro,lema,fin,foto,z=[])=>({top,id,th,side,steps:[{todas:1,orden:1,sec:1,say:[n(intro),...L.map(x=>x.say[0])],txt:intro,cols:L.length+z.length>4?3:2,cards:mez([...L.map((x,i)=>({...x,ok:true,n:i})),...z.map(x=>({...x,ok:false,n:-1}))])}],lema,fin,foto});
// what there is in each place of a real school
const HAY={classroom:[...OBJ,'book'],gym:['ball','door','window','noticeboard','chair'],library:['book','computer','chair','table','shelf','door'],'school playground':['ball','door','chair','table']};
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const J={
 // --- The classroom ---
 obj(){return palabra('obj','obj',OBJ,5,()=>pic('classroom'))},
 // touch three things in a big picture of the room
 toca3(){const w=toca('toca3',OBJ),L=mez([w,...otros(OBJ,w,2)]);return {top:'obj',id:w,th:w,tipo:'sala',lug:'classroom',L:OBJ,meta:L,side:()=>pic('hand'),say:L.map(x=>n(`Touch the ${x}!`)),txt:`Touch the ${L[0]}, the ${L[1]} and the ${L[2]}!`,lema:L.map(cap).join(', ')+'!',fin:L.map(ese),foto:()=>pared(L)}},
 falta(){const w=toca('falta',OBJ),r=otros(OBJ,w,6),muro=mez([w,...r.slice(0,3)]);return {top:'obj',id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the pictures!')],muro},steps:[{voz:1,say:[n("What's missing?")],txt:"What's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,...r.slice(3,5)]).map(x=>({t:T(ese(x)),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}},
 verdad(){const v=vz(),w=toca('verdad',OBJ),hay=azar(2),dice1=azar(2),L=mez([...(hay?[w]:[]),...otros(OBJ,w,4)]),ok=hay===dice1,s=(dice1?got:no)(v,w),f=(hay?got:no)(v,w),lu=una(['classroom','library']);
  return {top:'got',id:w,th:w,grande:1,side:()=>sala(lu,L),steps:[{say:[s,n('True or false?')],txt:`${T(s)} True or false?`,cols:1,cards:[{p:pic('yes'),t:'True!',say:[n('True!')],ok},{p:pic('no'),t:'False!',say:[n('False!')],ok:!ok}]}],lema:T(f),fin:[f],foto:()=>sala(lu,L)}},
 hay(){const v=vz(),w=toca('hay',OBJ),[z,y]=otros(OBJ,w,2);return {top:'got',id:w,th:w,side:()=>nosotros(),steps:[{say:[got(v,w),no(v,z)],txt:`We've got a ${w}. We haven't got a ${z}.`,cards:mez([[[w,1],[z,0]],[[w,0],[z,1]],[[y,1],[z,0]],[[w,1],[y,0]]].map((L,i)=>({p:tiene(L),say:L.map(([x,s])=>(s?got:no)(v,x)),ok:!i})))}],lema:`We've got a ${w}. We haven't got a ${z}.`,fin:[got(v,w),no(v,z)],foto:()=>tiene([[w,1],[z,0]])}},
 quees(){const w=toca('quees',OBJ);return dice('obj',w,w,foto(w),'What is it?',T(ese(w)),[ese(w)])},
 // --- The library ---
 etiqueta(){const w=toca('etiqueta',[...OBJ,'book','library','classroom']);return {top:'read',id:w,th:w,grande:1,side:()=>cartel(w),steps:[{say:[n('Read the word!'),n('Find the picture!')],txt:'Read the word! Find the picture!',cards:mez([w,...otros([...OBJ,'book','library','classroom'],w,3)]).map(x=>({p:foto(x),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}},
 pesca(){const L=mez(PORT).slice(0,3),v=vz();return {top:'ask',id:L[0],th:L[0],tipo:'pares',v,L:mez([...L,...L]),side:()=>pic('kids'),say:[n('Ask your friends! Find the pairs!')],txt:'Have you got a…? Find the pairs!',lema:`Have you got a ${L[0]}? Yes, I have!`,fin:[ask(v,L[0]),SI(otra(v))],foto:()=>pared(L)}},
 responde(){const v=vz(),w=toca('responde',PORT),s=azar(2),L=mez([...(s?[w]:[]),...otros(PORT,w,s?2:3)]);return {top:'ask',id:w,th:w,grande:1,side:()=>mano(NI[v],L),steps:[{voz:1,say:[ask(otra(v),w),n('What does your friend say?')],txt:`Have you got a ${w}?`,cards:mez([1,0]).map(x=>({t:x?'Yes, I have!':"No, I haven't!",say:[(x?SI:NO)(v)],ok:x===s}))}],lema:`Have you got a ${w}? ${s?'Yes, I have!':"No, I haven't!"}`,fin:[ask(otra(v),w),(s?SI:NO)(v)],foto:()=>mano(NI[v],L)}},
 letras(){const w=toca('letras',ESCRIBE);return {top:'read',id:w,th:w,tipo:'letras',w,pos:0,L:mez([...w]),side:()=>foto(w),say:[ese(w),n('Write the word!')],txt:'Write the word!',lema:cap(w)+'!',fin:[ese(w)],foto:()=>junto([foto(w),cartel(w)])}},
 pregunta(){const v=vz(),w=toca('pregunta',PORT);return {top:'ask',id:w,th:w,grande:1,side:()=>quiero(w),steps:[{voz:1,say:[n('Ask your friend!'),n('What do you say?')],txt:'Ask your friend! What do you say?',cards:mez([w,...otros(PORT,w,2)]).map(x=>({t:`Have you got a ${x}?`,say:[ask(v,x)],ok:x===w}))}],lema:`Have you got a ${w}?`,fin:[ask(v,w),SI(otra(v))],foto:()=>quiero(w)}},
 parada(){const v=vz(),p=toca('parada',LUG),w=una(HAY[p]),[z]=otros(LUG,p,1),[y]=otros(HAY[p].filter(x=>HAY[z].includes(x)),w,1);return {top:'place',id:p,th:p,side:()=>pic('guide'),steps:[{say:[es(v,p),got(v,w)],txt:`${T(es(v,p))} ${T(got(v,w))}`,cards:mez([[p,w],[p,y],[z,w],[z,y]].map(([a,b],i)=>({p:lugar(a,b),say:[es(v,a),got(v,b)],ok:!i})))}],lema:`${T(es(v,p))} ${T(got(v,w))}`,fin:[es(v,p),got(v,w)],foto:()=>lugar(p,w)}},
 // --- The gym ---
 pasa(){const L=mez(una([[0,1,1],[1,0,0],[1,0,1],[0,1,0]])),fr=x=>x?'Come inside!':'Go outside!';return {top:'inout',id:'inside',th:'inb',side:()=>pic('door'),steps:L.map((s,i)=>({say:['fmf'[i]+'|'+fr(s)],txt:fr(s),cards:[1,0].map(x=>({p:dentro(x,i),say:[`${'fmf'[i]}|${fr(x)}`],ok:x===s}))})),lema:'Come inside! Go outside!',fin:['f|Come inside!','m|Go outside!'],foto:()=>junto([dentro(1,0),dentro(0,1)])}},
 bota(){const L=mez([[una(SB),'ball'],[una(SD),'door'],...mez([...SB.map(x=>[x,'ball']),...SD.map(x=>[x,'door'])])].filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i)).slice(0,3);if(L.every(x=>x[1]===L[0][1]))L[0]=L[0][1]==='ball'?[una(SD),'door']:[una(SB),'ball'];
  return {top:'snd',id:'sound',th:'ball',side:k=>foto(L[Math.min(k,2)][0]),intro:[n('Listen to the first sound!')],steps:L.map(([w,s])=>({say:[n(cap(w)+'.'),n('Is it like ball, or like door?')],txt:`${cap(w)}. Is it like “ball”, or like “door”?`,cards:['ball','door'].map(x=>({p:foto(x),t:x,say:[n(cap(x)+'.')],ok:x===s}))})),lema:L.map(([w,s])=>`${w}, ${s}`).join(' · '),fin:L.flatMap(([w,s])=>[n(cap(w)+'.'),n(cap(s)+'.')]),foto:()=>pared(L.map(x=>x[0]))}},
 orden3(){const w=toca('orden3',OBJ),[z]=otros(OBJ,w,1);return enOrden([{p:dentro(1,1),say:[n('Come inside!')]},{p:toco(w),say:[n(`Touch the ${w}!`)]},{p:dentro(0,1),say:[n('Go outside!')]}],'inout',w,w,()=>pic('gym'),'Listen and touch in order!',`Come inside! Touch the ${w}! Go outside!`,[n('Come inside!'),n(`Touch the ${w}!`),n('Go outside!')],()=>junto([dentro(1,1),toco(w),dentro(0,1)]),[{p:toco(z),say:[n(`Touch the ${z}!`)]}])},
 tocaya(){const w=toca('tocaya',['chair','table','door','window','whiteboard','bag','book']);return {...baile('obj',w,w,foto(w),`Touch a ${w}!`,cap(w)+'!',[ese(w)]),haz:1}},
 digo(){const p=toca('digo',LUG),ok=T(entra1('f',p));return {top:'inout',id:p,th:p,grande:1,side:()=>visita(p),steps:[{voz:1,say:[n('The little ones are here!'),es('n',p),n('What do you say?')],txt:`${T(es('n',p))} What do you say?`,cards:mez([ok,ok==='Come inside!'?'Go outside!':'Come inside!',"No, I haven't!"]).map(x=>({t:x,say:['f|'+x],ok:x===ok}))}],lema:`${ok} ${T(es('f',p))}`,fin:['f|'+ok,es('f',p)],foto:()=>visita(p)}},
 // --- The school playground ---
 lugar(){return palabra('place','lugar',LUG,3,()=>pic('school'))},
 ruta(){const L=mez(LUG),q=L.slice(0,3),c=x=>({p:foto(x),say:[ese(x)]});return enOrden(q.map(c),'place',q[0],q[0],()=>pic('map'),'Follow the tour! Touch the places in order.',q.map(cap).join(', ')+'!',q.map(ese),()=>pared(q),[c(L[3])])},
 ayuda(){const s=toca('ayuda',['help','new']),ok=s==='help'?'Can I help?':'Hello! Come and play!';return {top:'kind',id:s,th:s==='help'?'help':'play',grande:1,side:()=>s==='help'?foto('sad'):junto2('door','inb'),steps:[{voz:1,say:[n(s==='help'?'Your friend is sad.':'A new friend is here!'),n('What do you say?')],txt:`${s==='help'?'Your friend is sad.':'A new friend is here!'} What do you say?`,cards:mez([ok,'Go outside!',"No, I haven't!"]).map(x=>({t:x,say:['f|'+x],ok:x===ok}))}],lema:ok,fin:['f|'+ok,...(s==='help'?['m|Yes, please!']:[])],foto:()=>pic(s==='help'?'help':'play')}},
 corea(){const K=Object.keys(COREA),A=mez(['sweep','lunch']),s=x=>n(COREA[x]);return {top:'kor',id:'korea',th:'korea',side:()=>foto('korea'),intro:[n('This is a school in South Korea.')],steps:A.map(w=>({say:[s(w)],txt:COREA[w],cards:mez(K).map(x=>({p:foto(x),say:[s(x)],ok:x===w}))})),lema:A.map(x=>COREA[x]).join(' '),fin:A.map(s),foto:()=>junto([foto('korea'),...A.map(foto)])}},
 kind(){const k=mez(Object.keys(KIN)).slice(0,3);return {top:'kind',id:'kind',th:k[0],side:()=>pic('up'),steps:[{todas:1,say:[n('Be kind!'),n('Touch the kind pictures.')],txt:'Be kind! Touch the kind pictures.',cols:3,cards:mez([...k,...mez(MAL).slice(0,3)]).map(x=>({p:foto(x),say:KIN[x]?[n(KIN[x])]:[n('No!')],ok:!!KIN[x]}))}],lema:'Be kind! '+k.map(x=>KIN[x]).join(' '),fin:[n('Be kind!'),...k.map(x=>n(KIN[x]))],foto:()=>pared(k)}},
 // the truth about the real school: both answers are right
 nuestro(){const v=vz(),w=toca('nuestro',NUESTRO);return {top:'got',id:w,th:w,libre2:1,side:()=>foto(w),steps:[{voz:1,say:[n('Think about our school. Tell us!')],txt:'Think about our school. Tell us!',cards:[{t:T(got(v,w)),say:[got(v,w)],ok:true,s:1},{t:T(no(v,w)),say:[no(v,w)],ok:true,s:0}]}],foto:()=>uno(w,Q.dicho.s)}},
 // --- Carnival Street ---
 carn(){return palabra('carn','carn',CAR,5,()=>pic('parade'),w=>n(cap(w)+'.'))},
 pasos(){return enOrden(PASO.map(x=>({p:foto(x),t:x,say:[n(x)]})),'carn','steps','mask',()=>careta(3,'red','yellow','blue'),"Let's make a Carnival mask!",'Happy Carnival!',PASO.map(n),()=>junto([...PASO.map(foto)]))},
 mascara(){const [a,b,c]=mez(COLS),[x,y,z]=mez(COLS.filter(q=>q!==a&&q!==b&&q!==c)),K=L=>mez(L.map((k,i)=>({p:pic(k),say:[],ok:!i})));return {top:'mask',id:a,th:'mask_'+a,side:k=>careta(k,a,b,c),intro:[n("Let's make a Carnival mask!")],steps:[
   {say:[n(`Paint the mask ${a}.`)],txt:`Paint the mask ${a}.`,cols:3,cards:mez([a,b,x]).map(q=>({p:pic('mask_'+q),say:[],ok:q===a}))},
   {say:[n(`Put a ${b} star on the mask.`)],txt:`Put a ${b} star on the mask.`,cols:3,cards:K(['star_'+b,'star_'+y,'feather_'+b])},
   {say:[n(`Put a ${c} feather on the mask.`)],txt:`Put a ${c} feather on the mask.`,cols:3,cards:K(['feather_'+c,'feather_'+z,'star_'+c])}],lema:`${T(parM(a,b))} ${T(plu(c))}`,fin:[parM(a,b),plu(c)],foto:()=>careta(3,a,b,c)}},
 describe(){const a=toca('describe',COLS),[b,c,x,y]=otros(COLS,a,4);return {top:'mask',id:a,th:'mask_'+a,side:()=>foto('costume'),steps:[{say:[parM(a,b),plu(c)],txt:`${T(parM(a,b))} ${T(plu(c))}`,cards:mez([[a,b,c],[a,b,y],[x,b,c],[x,b,y]].map(([p,q,r],i)=>({p:careta(3,p,q,r),say:[parM(p,q),plu(r)],ok:!i})))}],lema:`${T(parM(a,b))} ${T(plu(c))}`,fin:[parM(a,b),plu(c)],foto:()=>careta(3,a,b,c)}},
 mundo(){const L=mez(['london','trinidad']),s=x=>n(`This Carnival is in ${PAIS[x]}.`);return {top:'world',id:'world',th:'parade',side:()=>foto('parade'),steps:L.map(w=>({say:[s(w)],txt:T(s(w)),cols:3,cards:mez(Object.keys(PAIS)).map(x=>({p:pais(x),say:[n(PAIS[x]+'.')],ok:x===w}))})),lema:'London · Trinidad and Tobago',fin:L.map(s),foto:()=>junto(L.map(pais))}},
 desfile(){const L=mez(CAR),a=L.slice(0,3),c=x=>({p:foto(x),say:[ese(x)]});return enOrden(a.map(c),'carn',a[0],a[0],()=>pic('parade'),'Listen to the parade! Touch the pictures in order.',a.map(cap).join(', ')+'!',a.map(ese),()=>pared(a),L.slice(3).map(c))},
 cara(){const w=toca('cara',FACE);return {...baile('mask',w,w,foto(w),`Touch your ${w}!`,cap(w)+'!',[n(cap(w)+'.')]),haz:1}},
 // --- the school tour: all together, with the little ones ---
 visita(){const v=vz(),p=toca('visita',LUG),w=una(HAY[p].filter(x=>OBJ.includes(x))),[z,y]=otros(OBJ,w,2),ok=T(entra1(v,p));return {top:'tour',id:p,th:p,side:k=>k?lugar(p,k>2?w:''):visita(p),steps:[
   {voz:1,say:[n('The little ones are here!'),n('What do you say?')],txt:'The little ones are here! What do you say?',cards:mez([ok,ok==='Come inside!'?'Go outside!':'Come inside!']).map(x=>({t:x,say:[`${v}|${x}`],ok:x===ok}))},
   {voz:1,say:[n('Where are we?')],txt:'Where are we?',cards:mez([p,...otros(LUG,p,2)]).map(x=>({t:T(es(v,x)),say:[es(v,x)],ok:x===p}))},
   {say:[got(v,w),no(v,z)],txt:`We've got a ${w}. We haven't got a ${z}.`,cards:mez([[[w,1],[z,0]],[[w,0],[z,1]],[[y,1],[z,0]],[[w,1],[y,0]]].map((L,i)=>({p:tiene(L),say:L.map(([x,s])=>(s?got:no)(v,x)),ok:!i})))}],lema:`${ok} ${T(es(v,p))} We've got a ${w}.`,fin:[`${v}|${ok}`,es(v,p),got(v,w),no(v,z)],foto:()=>junto([lugar(p,w),tiene([[w,1],[z,0]])])}},
 mezcla(){const G=[OBJ,LUG,CAR],w=toca('mezcla',mez([...OBJ,...LUG,...CAR])),mio=G.find(g=>g.includes(w)),s=busca(w);return {top:mio===OBJ?'obj':mio===LUG?'place':'carn',id:w,th:w,side:()=>pic('little'),steps:[{say:CAR.includes(w)?[n(cap(w)+'.')]:[s],txt:CAR.includes(w)?cap(w)+'.':T(s),cols:3,cards:mez([w,...otros(mio,w,2),...G.filter(g=>g!==mio).flatMap(g=>mez(g).slice(0,g===OBJ?2:1)),...otros(mio,w,3).slice(2)]).filter((x,i,a)=>a.indexOf(x)===i).map(x=>({p:foto(x),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}}
};
// each place: first the words (tour), then the rounds in teaching order
const w1=w=>({p:foto(w),t:w,say:ese(w)});
const EST={
 class:{n:'The classroom',k:'#b5502a',p:()=>pic('classroom'),tour:OBJ.map(w1),j:['obj','toca3','falta','verdad','hay','quees']},
 lib:{n:'The library',k:'#7a3f9a',p:()=>pic('library'),tour:PORT.map(w=>({p:foto(w),t:`Have you got a ${w}?`,say:ask('f',w)})),j:['etiqueta','responde','pesca','letras','pregunta','parada']},
 gym:{n:'The gym',k:'#1f6d9c',p:()=>pic('gym'),tour:[{p:dentro(1,0),t:'Come inside!',say:'f|Come inside!'},{p:dentro(0,0),t:'Go outside!',say:'m|Go outside!'},w1('ball'),w1('door')],j:['pasa','bota','orden3','tocaya','digo']},
 play:{n:'The school playground',k:'#2b7d46',p:()=>pic('playground'),tour:LUG.map(w1),j:['lugar','ruta','ayuda','kind','corea','nuestro']},
 carn:{n:'Carnival Street',k:'#b02c6d',p:()=>careta(3,'purple','yellow','green'),tour:CAR.map(w1),j:['carn','mascara','describe','pasos','cara','mundo','desfile']},
 sea:{n:'The school tour',j:['visita','mezcla','hay','visita','describe','responde','visita','verdad']}};
