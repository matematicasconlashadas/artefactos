'use strict';
// ---------- words of the second term: Topic 3 (family and Carnival), Topic 4 (pets) and Happy Easter! ----------
const FAM=GENTE,PRO=['chatty','funny','kind','quiet'],CAR=['mask','drum','guitar','trumpet','maracas','costume','feather'],PETS=MASC,ACT=['feed','wash','hug','play with'],PAS=['egg','bunny','basket','chick','chocolate'];
// what is good for each pet: nobody baths a hamster or hugs a fish
const BIEN={bird:['feed','wash','play with'],cat:ACT,dog:ACT,fish:['feed','play with'],'guinea pig':ACT,hamster:['feed','hug','play with'],lizard:['feed','wash','play with'],rabbit:ACT};
const FULL=PETS.filter(p=>BIEN[p].length===4),con=a=>PETS.filter(p=>BIEN[p].includes(a));
const KIN={help:'Help.',share:'Share.',kind:'Hug.',care:'Take care.'},MAL=['shout','argue','kick','fight'];
const UH=['brother','funny','drum','puzzle','hungry','bunny'],IH=['lizard','sister','six','pink','kick','chick']; // the sound in "mum" and the sound in "fish"
const STEPS=['Cut the ears.','Colour the ears.','Stick the ears.','Write Happy Easter.'];
const NUM='One Two Three Four Five Six Seven Eight Nine Ten'.split(' ');
const TOP={fam:'Family words',adj:'She’s kind. He’s funny.',kind:'Be kind!',carn:'Carnival words',col:'Carnival colours',pet:'Pet words',have:'I’ve got… I haven’t got…',care:'Look after pets',egg:'Easter words and colours',num:'How many eggs?',steps:'Bunny ears in order',mix:'All the words together',cel:'Carnival or Easter?',snd:'The sounds in “mum” and “fish”',story:'Listen to a friend'};
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,T=s=>s.slice(2);
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).map(x=>L.find(y=>String(y)===x)).filter(x=>x!==undefined&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const vz=()=>una(['f','m']);
const FEM=['mum','sister','grandma','aunty'],ES=p=>FEM.includes(p)?"She's":"He's";
const soy=(v,w)=>`${v}|This is my ${w}.`,es=(v,p,a)=>`${v}|${ES(p)} ${a}.`,amo=(v,w)=>`${v}|I love my ${w}.`;
const got=(v,p)=>`${v}|I've got a ${p}.`,no=(v,p)=>`${v}|I haven't got a ${p}.`,yo=(v,a,p)=>`${v}|I ${a} my ${p}.`;
// the name of anything: "This is my mum.", "It's a drum.", "It's maracas."
const ese=w=>FAM.includes(w)?soy('n',w):n(w==='maracas'?"It's maracas.":w==='chocolate'?"It's chocolate.":w==='egg'?"It's an egg.":`It's a ${w}.`);
const busca=w=>FAM.includes(w)?`${vz()}|Find my ${w}.`:n(`Find the ${w}${CAR.includes(w)?'.':'!'}`);
const colX=(c,w)=>n(`It's a ${c} ${w}.`),esC=c=>n(`It's ${c}.`),num=k=>n(NUM[k-1]+'.');
const NN=['','a','two','three'],pide=(c,k=1)=>`Find ${NN[k]} ${c} egg${k>1?'s':''}!`;
const AMI={f:['girl','girl2'],m:['boy','boy2']};
const palabra=(top,id,L,k,lado)=>{const w=toca(id,L),s=busca(w);return {top,id:w,th:w,side:lado,steps:[{say:[s],txt:T(s),cols:3,cards:mez([w,...otros(L,w,k)]).map(x=>({p:foto(x),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}};
const falta=(top,id,L)=>{const w=toca(id,L),r=otros(L,w,6),muro=mez([w,...r.slice(0,3)]);return {top,id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the pictures!')],muro},steps:[{voz:1,say:[n("What's missing?")],txt:"What's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,...r.slice(3,5)]).map(x=>({t:T(ese(x)),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}};
const huerto=(id,top,th,meta,resto,say,fin,lema)=>({top,id,th,tipo:'busca',hall:[],need:meta.length,L:(()=>{const L=mez([...meta.map(k=>({k,ok:true})),...resto.map(k=>({k}))]),q=Array(12).fill(null);mez([...q.keys()]).slice(0,L.length).forEach((s,i)=>q[s]=L[i]);return q})(),side:()=>cesta(Q?Q.hall:[]),say:[n(say)],txt:say,lema,fin,foto:()=>cesta(meta)});
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>pic(una(['girl','boy','girl2','boy2'])),say:[n(q)],txt:q,lema:a,fin}}
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const J={
 // --- Family Island ---
 fam(){return palabra('fam','fam',FAM,5,()=>pic('family'))},
 famfalta(){return falta('fam','famfalta',FAM)},
 adj(){const v=vz(),a=toca('adj',PRO),p=una(FAM);return {top:'adj',id:a,th:p,side:()=>ret(p),steps:[{say:[soy(v,p),es(v,p,a)],txt:`${ES(p)} ${a}.`,cards:mez(PRO).map(x=>({p:foto(x),say:[es('n',p,x)],ok:x===a}))}],lema:`${ES(p)} ${a}.`,fin:[es(v,p,a)],foto:()=>ret(p,{a})}},
 // she or he, and the adjective: both parts have to be right
 quien(){const v=vz(),a=toca('quien',PRO),b=una(PRO.filter(x=>x!==a)),f=mez(FEM),m=mez(FAM.filter(x=>!FEM.includes(x))),[g,h]=Math.random()<.5?[f,m]:[m,f];
  return {top:'adj',id:a,th:g[0],side:()=>vacio(),steps:[{say:[es(v,g[0],a),n('Who is it?')],txt:`${ES(g[0])} ${a}. Who is it?`,cards:mez([[g[0],a,1],[g[1],b],[h[0],a],[h[1],b]]).map(([x,y,ok])=>({p:ret(x,{a:y}),say:[es('n',x,y)],ok:!!ok}))}],lema:`This is my ${g[0]}. ${ES(g[0])} ${a}.`,fin:[soy(v,g[0]),es(v,g[0],a)],foto:()=>ret(g[0],{a})}},
 kind(){const k=mez(Object.keys(KIN)).slice(0,3);return {top:'kind',id:'kind',th:k[0],side:()=>pic('up'),steps:[{todas:1,say:[n('Be kind!'),n('Touch the kind pictures.')],txt:'Be kind! Touch the kind pictures.',cols:3,cards:mez([...k,...mez(MAL).slice(0,3)]).map(x=>({p:foto(x),say:KIN[x]?[n(KIN[x])]:[n('No!')],ok:!!KIN[x]}))}],lema:'Be kind! '+k.map(x=>KIN[x]).join(' '),fin:[n('Be kind!'),...k.map(x=>n(KIN[x]))],foto:()=>pared(k)}},
 dime(){const v=vz(),a=toca('dime',PRO),p=una(FAM);return dice('adj',a,p,ret(p,{a}),'Who is this?',`This is my ${p}. ${ES(p)} ${a}.`,[soy(v,p),es(v,p,a)])},
 // --- Carnival Island ---
 carn(){return palabra('carn','carn',CAR,5,()=>pic('parade'))},
 mascara(){const [a,b,c]=mez(COLS),[x,y,z]=mez(COLS.filter(q=>q!==a&&q!==b&&q!==c)),K=L=>mez(L.map((k,i)=>({p:pic(k),say:[],ok:!i})));return {top:'col',id:a,th:'mask_'+a,side:k=>careta(k,a,b,c),intro:[n("Let's make a Carnival mask!")],steps:[
   {say:[n(`Paint the mask ${a}.`)],txt:`Paint the mask ${a}.`,cols:3,cards:mez([a,b,x]).map(q=>({p:pic('mask_'+q),say:[esC(q)],ok:q===a}))},
   {say:[n(`Put a ${b} star on the mask.`)],txt:`Put a ${b} star on the mask.`,cols:3,cards:K(['star_'+b,'star_'+y,'feather_'+b])},
   {say:[n(`Put a ${c} feather on the mask.`)],txt:`Put a ${c} feather on the mask.`,cols:3,cards:K(['feather_'+c,'feather_'+z,'star_'+c])}],lema:'Happy Carnival!',fin:[n('Happy Carnival!')],foto:()=>careta(3,a,b,c)}},
 antifaz(){const v=vz(),w=toca('antifaz',FAM),c=una(COLS);return {top:'fam',id:w,th:w,side:()=>ret(w,{m:c}),steps:[{voz:1,say:[n('Who is behind the mask?')],txt:'Who is behind the mask?',cards:mez([w,...otros(FAM,w,2)]).map(x=>({t:T(soy(v,x)),say:[soy(v,x)],ok:x===w}))}],lema:T(soy(v,w)),fin:[soy(v,w)],foto:()=>ret(w)}},
 // the parade: listen to three things and touch them in the same order
 desfile(){const L=mez(CAR),a=L.slice(0,3);return {top:'carn',id:a[0],th:a[0],side:()=>pic('parade'),steps:[{todas:1,orden:1,sec:1,say:[n('Listen to the parade! Touch the pictures in order.'),...a.map(ese)],txt:'Touch the pictures in order.',cols:3,cards:mez(L.slice(0,6).map((x,i)=>({p:foto(x),say:[ese(x)],ok:i<3,n:i})))}],lema:a.map(cap).join(', ')+'!',fin:a.map(ese),foto:()=>pared(a)}},
 baile(){const w=toca('baile',CAR);return {...dice('carn',w,w,foto(w),'What is it?',T(ese(w)),[ese(w)]),musica:1,luego:n('What is it?'),say:[n('Dance with the music!')],txt:'Dance with the music!'}},
 // --- Pet Island ---
 caja(){const w=toca('caja',PETS);return {top:'pet',id:w,th:w,grande:1,side:()=>caja(w,Q?Q.mal:0),steps:[{voz:1,say:[n("Who's in the box?")],txt:"Who's in the box?",cards:mez([w,...otros(PETS,w,2)]).map(x=>({t:T(ese(x)),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}},
 pares(){const L=mez(PETS).slice(0,3);return {top:'pet',id:L[0],th:L[0],tipo:'pares',L:mez([...L,...L]),side:()=>pic('pets'),say:[n('Find the pairs!')],txt:'Find the pairs!',lema:L.map(cap).join(', ')+'!',fin:L.map(ese),foto:()=>pared(L)}},
 tengo(){const v=vz(),f=una(AMI[v]),w=toca('tengo',PETS),[z,y]=otros(PETS,w,2);return {top:'have',id:w,th:w,side:()=>pic(f),steps:[{say:[got(v,w),no(v,z)],txt:`I've got a ${w}. I haven't got a ${z}.`,cards:mez([[[w,1],[z,0]],[[w,0],[z,1]],[[y,1],[z,0]],[[w,1],[y,0]]].map((L,i)=>({p:tiene(f,L),say:L.map(([x,s])=>(s?got:no)(v,x)),ok:!i})))}],lema:`I've got a ${w}. I haven't got a ${z}.`,fin:[got(v,w),no(v,z)],foto:()=>tiene(f,[[w,1],[z,0]])}},
 cuido(){const v=vz(),a=una(ACT),p=toca('cuido',con(a)),[b]=otros(BIEN[p],a,1),z=otros(con(a),p,1)[0],y=otros(con(b),p,1)[0];return {top:'care',id:p,th:p,side:()=>foto(a),steps:[{say:[yo(v,a,p)],txt:T(yo(v,a,p)),cards:mez([[p,a],[p,b],[z,a],[y,b]].map(([x,q],i)=>({p:cuida(x,q),say:[yo(v,q,x)],ok:!i})))}],lema:T(yo(v,a,p)),fin:[yo(v,a,p)],foto:()=>cuida(p,a)}},
 ayuda(){const p=toca('ayuda',PETS),a=una(BIEN[p]),[b]=otros(BIEN[p],a,1),z=otros(con(a),p,1)[0],y=otros(con(b),p,1)[0],[o,u]=mez(PETS);
  return {top:'care',id:p,th:p,side:k=>k>1?cuida(p,a):pic('boy'),steps:[
   {voz:1,say:['m|I wash my pets!',n('Your friend is busy.'),n('What do you say?')],txt:'Your friend is busy. What do you say?',cards:mez([{t:'Can I help?',say:['f|Can I help?'],ok:true},{t:T(got('f',o)),say:[got('f',o)]},{t:T(no('f',u)),say:[no('f',u)]}])},
   {say:['m|Yes, please!',`m|${cap(a)} my ${p}.`],txt:`Yes, please! ${cap(a)} my ${p}.`,cards:mez([[p,a],[p,b],[z,a],[y,b]].map(([x,q],i)=>({p:cuida(x,q),say:[`m|${cap(q)} my ${x}.`],ok:!i})))}],lema:'Can I help?',fin:['f|Can I help?','m|Yes, please!'],foto:()=>cuida(p,a)}},
 // the truth about the child who plays: both answers are right
 yo(){const v=vz(),w=toca('yo',PETS);return {top:'have',id:w,th:w,libre2:1,side:()=>foto(w),steps:[{voz:1,say:[n('Have you got this pet? Tell us!')],txt:'Have you got this pet? Tell us!',cards:[{t:T(got(v,w)),say:[got(v,w)],ok:true,s:1},{t:T(no(v,w)),say:[no(v,w)],ok:true,s:0}]}],foto:()=>tiene('',[[w,Q.dicho.s]]).replace('viewBox="0 0 280 200"','viewBox="110 0 190 200"')}},
 // --- Bunny Island ---
 cesto(){const w=toca('cesto',['egg','bunny','chick','chocolate']);return {top:'egg',id:w,th:w,grande:1,side:()=>sombra(w),steps:[{voz:1,say:[n("What's in the basket?")],txt:"What's in the basket?",cards:mez([w,...otros(['egg','bunny','chick','chocolate'],w,2)]).map(x=>({t:T(ese(x)),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}},
 color(){const V=['bunny','egg','chick'],w=una(V),c=toca('color',COLS),[z]=otros(COLS,c,1),[y]=otros(V,w,1);return {top:'egg',id:c,th:w,side:()=>pic('easterbunny'),steps:[{say:[n('Listen and find!'),colX(c,w)],txt:T(colX(c,w)),cards:mez([[c,w],[z,w],[c,y],[z,y]].map(([a,b],i)=>({p:tinto(b,a),say:[colX(a,b)],ok:!i})))}],lema:T(colX(c,w)),fin:[colX(c,w)],foto:()=>tinto(w,c)}},
 huevos3(){const c=toca('huevos3',COLS),k=2+azar(2),r=otros(COLS,c,4);return huerto(c,'egg','egg_'+c,Array(k).fill(c),[...r,...r.slice(0,3)],pide(c,k),[num(k),esC(c)],`${NUM[k-1]} ${c} eggs!`)},
 cuantos(){const c=toca('cuantos',COLS),k=2+azar(5),r=otros(COLS,c,2),L=mez([...Array(k).fill(c),...Array(2+azar(2)).fill(r[0]),...Array(1+azar(3)).fill(r[1])]),q=`How many ${c} eggs?`,o=mez([1,2,3,4,5,6,7,8].filter(x=>x!==k&&Math.abs(x-k)<=2)).slice(0,2);return {top:'num',id:c,th:'egg_'+c,grande:1,side:()=>huevos(L),steps:[{say:[n(q)],txt:q,cards:mez([k,...o]).map(x=>({p:'',t:`${x} · ${NUM[x-1]}`,say:[num(x)],ok:x===k}))}],lema:`${NUM[k-1]}!`,fin:[num(k)],foto:()=>huevos(Array(k).fill(c))}},
 orejas(){return {top:'steps',id:'diadema',th:'diadema',side:()=>orejas('pink','yellow'),steps:[{todas:1,orden:1,say:[n("Let's make bunny ears!"),...STEPS.map(n)],txt:"Let's make bunny ears!",cols:2,cards:mez(STEPS.map((x,i)=>({p:foto(x),t:x,say:[n(x)],ok:true,n:i})))}],lema:'Bunny ears!',fin:STEPS.map(n),foto:()=>junto([...STEPS.map(foto),orejas('pink','yellow')])}},
 salta(){return {...dice('cel','easter','easterbunny',foto('easterbunny'),'What do we say?','Happy Easter!',['f|Happy Easter!','m|Happy Easter!']),musica:1,luego:n('What do we say?'),say:[n('Hop with the music!')],txt:'Hop with the music!'}},
 // --- the trip to the treasure: the four islands together ---
 mezcla(){const w=toca('mezcla',mez([...FAM,...CAR,...PETS,...PAS])),G=[FAM,CAR,PETS,PAS].filter(g=>!g.includes(w)),mal=x=>w==='bunny'&&x==='rabbit'||w==='rabbit'&&x==='bunny',mio=[FAM,CAR,PETS,PAS].find(g=>g.includes(w)),s=busca(w);
  let L=[w,...otros(mio,w,2),...G.map(g=>una(g.filter(x=>!mal(x))))];if(L.includes('bunny')&&L.includes('rabbit')&&w!=='bunny'&&w!=='rabbit')L[L.indexOf('rabbit')]=['cat','dog','fish'].find(x=>!L.includes(x));
  return {top:'mix',id:w,th:w,side:()=>pic('sailboat'),steps:[{say:[s],txt:T(s),cols:3,cards:mez(L).map(x=>({p:foto(x),say:[ese(x)],ok:x===w}))}],lema:T(ese(w)),fin:[ese(w)],foto:()=>foto(w)}},
 fiesta(){const A=mez(CAR).slice(0,2),B=mez(PAS).slice(0,2),L=mez([[A[0],0],[B[0],1],una([[A[1],0],[B[1],1]])]);return {top:'cel',id:'fiesta',th:L[0][0],side:k=>foto(L[Math.min(k,2)][0]),steps:L.map(([w,e])=>({say:[ese(w),n('Carnival or Easter?')],txt:`${T(ese(w))} Carnival or Easter?`,cards:[{p:svg(R(0,0,200,200,18,'#e2dcfa',NS)+una1('parade',10,10,180),'pic'),t:'Carnival',say:[n('Carnival.')],ok:!e},{p:foto('easterbunny'),t:'Easter',say:[n('Easter.')],ok:!!e}]})),lema:'Happy Carnival! Happy Easter!',fin:[n('Happy Carnival!'),n('Happy Easter!')],foto:()=>pared(L.map(x=>x[0]))}},
 sonido(){const L=mez([[una(UH),'mum'],[una(IH),'fish'],...mez([...UH.map(x=>[x,'mum']),...IH.map(x=>[x,'fish'])])]).filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i).slice(0,3);return {top:'snd',id:'sound',th:L[0][0],side:k=>foto(L[Math.min(k,2)][0]),intro:[n('Listen to the sounds!')],steps:L.map(([w,s])=>({say:[n(cap(w)+'.'),n('Is it like mum, or like fish?')],txt:`${cap(w)}. Is it like “mum”, or like “fish”?`,cards:['mum','fish'].map(x=>({p:foto(x),t:x,say:[n(cap(x)+'.')],ok:x===s}))})),lema:L.map(([w,s])=>`${w}, ${s}`).join(' · '),fin:L.flatMap(([w,s])=>[n(cap(w)+'.'),n(cap(s)+'.')]),foto:()=>pared(L.map(x=>x[0]))}},
 amigo(){const v=vz(),f=toca('amigo',FAM),p=una(PETS),[g]=otros(FAM,f,1),[q]=otros(PETS,p,1);return {top:'story',id:f,th:p,side:()=>pic(una(AMI[v])),steps:[{say:[amo(v,f),got(v,p)],txt:`I love my ${f}. I've got a ${p}.`,cards:mez([[f,p],[f,q],[g,p],[g,q]].map(([a,b],i)=>({p:pareja(a,b),say:[amo(v,a),got(v,b)],ok:!i})))}],lema:`I love my ${f}. I've got a ${p}.`,fin:[amo(v,f),got(v,p)],foto:()=>pareja(f,p)}},
 // a story in two parts: the person, and then the pet
 cuento(){const v=vz(),p=toca('cuento',PETS),a=una(BIEN[p]),f=una(FAM),h=una(PRO),[g]=otros(FAM.filter(x=>FEM.includes(x)===FEM.includes(f)),f,1),[k]=otros(PRO,h,1),[b]=otros(BIEN[p],a,1),z=otros(con(a),p,1)[0],y=otros(con(b),p,1)[0];
  return {top:'story',id:p,th:f,side:i=>i>1?cuida(p,a):i?ret(f,{a:h}):pic(una(AMI[v])),steps:[
   {say:[soy(v,f),es(v,f,h)],txt:`This is my ${f}. ${ES(f)} ${h}.`,cards:mez([[f,h],[f,k],[g,h],[g,k]].map(([x,q],i)=>({p:ret(x,{a:q}),say:[soy(v,x),es(v,x,q)],ok:!i})))},
   {say:[got(v,p),yo(v,a,p)],txt:`I've got a ${p}. I ${a} my ${p}.`,cards:mez([[p,a],[p,b],[z,a],[y,b]].map(([x,q],i)=>({p:cuida(x,q),say:[yo(v,q,x)],ok:!i})))}],lema:`${ES(f)} ${h}. I ${a} my ${p}.`,fin:[soy(v,f),es(v,f,h),got(v,p),yo(v,a,p)],foto:()=>junto([ret(f,{a:h}),cuida(p,a)])}},
 decimos(){const D=[['easterbunny','Happy Easter!'],['parade','Happy Carnival!'],['birthday','Happy Birthday!']],d=toca('decimos',[0,1]),v=vz(),P0=k=>k==='parade'?svg(R(0,0,200,200,18,'#e2dcfa',NS)+una1('parade',10,10,180),'pic'):foto(k);return {top:'cel',id:d,th:D[d][0],grande:1,side:()=>P0(D[d][0]),steps:[{voz:1,say:[n('What do we say?')],txt:'What do we say?',cards:mez(D).map(x=>({t:x[1],say:[`${v}|${x[1]}`],ok:x===D[d]}))}],lema:D[d][1],fin:[`${v}|${D[d][1]}`],foto:()=>P0(D[d][0])}}
};
// each island: first the words (tour), then the rounds in teaching order
const EST={
 family:{n:'Family Island',k:'#a8452a',p:()=>ret('grandma'),tour:FAM.map(w=>({p:foto(w),t:w,say:soy('n',w)})),j:['fam','adj','famfalta','quien','kind','dime']},
 carn:{n:'Carnival Island',k:'#6b2f96',p:()=>dib('mask_pink'),tour:CAR.map(w=>({p:foto(w),t:w,say:ese(w)})),j:['carn','mascara','antifaz','desfile','baile']},
 pets:{n:'Pet Island',k:'#1b6e48',p:()=>foto('dog'),tour:PETS.map(w=>({p:foto(w),t:w,say:ese(w)})),j:['caja','tengo','cuido','pares','ayuda','yo']},
 easter:{n:'Bunny Island',k:'#a8386a',p:()=>huevo('blue','yellow'),tour:PAS.map(w=>({p:foto(w),t:w,say:ese(w)})),j:['cesto','color','huevos3','cuantos','orejas','salta']},
 sea:{n:'The treasure trip',j:['mezcla','fiesta','amigo','sonido','mezcla','cuento','decimos','mezcla']}};
