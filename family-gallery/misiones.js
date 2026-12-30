'use strict';
// ---------- words of Topic 3, Our family gallery ----------
const FAM='mum dad sister brother grandma grandad aunty uncle'.split(' ');
const PRO='chatty funny kind quiet'.split(' ');
const CAR='mask drum guitar trumpet maracas costume feather'.split(' ');
const C6='red blue yellow green pink purple'.split(' ');
const KIN={help:'Help.',share:'Share.',kind:'Hug.',care:'Take care.'},MAL=['shout','argue','kick','fight'];
const UH='mum brother uncle funny drum puzzle hungry'.split(' '),NOUH='dad sister grandad kind quiet chatty ball train sad car teddy'.split(' '); // the sound in "mum", and words without it
const FEM=['mum','sister','grandma','aunty'],ES=p=>FEM.includes(p)?"She's":"He's";
const TOP={fam:'Family words',my:'This is my…',love:'I love my…',adj:'Chatty, funny, kind, quiet',she:'She’s… He’s…',label:'Make the label',u:'The sound in “mum”',tree:'Family tree',kind:'Be kind!',all:'All families',carn:'Carnival words',col:'Carnival colours'};
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,ese=w=>w==='maracas'?"It's maracas.":`It's a ${w}.`;
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).filter(x=>L.includes(x)&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const vz=()=>una(['f','m']); // the child who speaks
const soy=(v,w)=>`${v}|This is my ${w}.`,es=(v,p,a)=>`${v}|${ES(p)} ${a}.`;
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const J={
 // --- Portrait Hall ---
 torch(){const v=vz(),w=toca('torch',FAM);return {top:'fam',id:w,th:w,side:()=>pic('torch'),steps:[{luz:1,say:[n('Move the torch!'),`${v}|Find my ${w}.`],txt:`Find my ${w}.`,cols:3,cards:mez([w,...otros(FAM,w,5)]).map(x=>({p:ret(x),mar:1,say:[soy(v,x)],ok:x===w}))}],lema:`This is my ${w}.`,fin:[soy(v,w)],foto:()=>marco(w)}},
 missing(){const w=toca('missing',FAM),r=otros(FAM,w,7),muro=mez([w,...r.slice(0,4)]);
  return {top:'fam',id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the family!')],muro},steps:[{voz:1,say:[n("Who's missing?")],txt:"Who's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,...r.slice(4,6)]).map(x=>({t:`This is my ${x}.`,say:[soy('n',x)],ok:x===w}))}],lema:`This is my ${w}.`,fin:[soy('n',w)],foto:()=>marco(w)}},
 who(){const v=vz(),w=toca('who',FAM);return {top:'my',id:w,th:w,side:()=>marco(w),steps:[{voz:1,say:[n('Who is this?')],txt:'Who is this?',cards:mez([w,...otros(FAM,w,2)]).map(x=>({t:`This is my ${x}.`,say:[soy(v,x)],ok:x===w}))}],lema:`This is my ${w}.`,fin:[soy(v,w)],foto:()=>marco(w)}},
 love(){const v=vz(),w=toca('love',FAM);return {top:'love',id:w,th:w,side:()=>pic('love'),steps:[{say:[`${v}|I love my ${w}.`],txt:`I love my ${w}.`,cols:3,cards:mez([w,...otros(FAM,w,5)]).map(x=>({p:ret(x),mar:1,say:[soy(v,x)],ok:x===w}))}],lema:`I love my ${w}.`,fin:[`${v}|I love my ${w}.`],foto:()=>marco(w,{h:1})}},
 diwho(){const v=vz(),w=toca('diwho',FAM);return dice('my',w,w,marco(w),'Who is this?',`This is my ${w}.`,[soy(v,w)])},
 // --- Who's Who Room ---
 adj(){const v=vz(),a=toca('adj',PRO),p=una(FAM);return {top:'adj',id:a,th:p,side:()=>marco(p),steps:[{say:[soy(v,p),es(v,p,a)],txt:`${ES(p)} ${a}.`,cards:mez(PRO).map(x=>({p:pic(x),say:[es('n',p,x)],ok:x===a}))}],lema:`${ES(p)} ${a}.`,fin:[es(v,p,a)],foto:()=>marco(p,{a})}},
 heshe(){const a=toca('heshe',PRO),p=una(FAM),q=una(FEM.includes(p)?FAM.filter(x=>!FEM.includes(x)):FEM),b=una(PRO.filter(x=>x!==a));return {top:'she',id:a,th:p,side:()=>marco(p,{a}),steps:[{voz:1,say:[n('Who is this?'),soy('n',p)],txt:`This is my ${p}.`,cards:mez([[p,a,1],[q,a],[p,b]]).map(([x,y,ok])=>({t:`${ES(x)} ${y}.`,say:[es('n',x,y)],ok:!!ok}))}],lema:`${ES(p)} ${a}.`,fin:[es('n',p,a)],foto:()=>marco(p,{a})}},
 guess(){const v=vz(),a=toca('guess',PRO),b=una(PRO.filter(x=>x!==a)),f=mez(FEM),m=mez(FAM.filter(x=>!FEM.includes(x))),[g,h]=Math.random()<.5?[f,m]:[m,f];
  return {top:'she',id:a,th:g[0],side:()=>vacio(),steps:[{say:[es(v,g[0],a),n('Who is it?')],txt:`${ES(g[0])} ${a}. Who is it?`,cards:mez([[g[0],a,1],[g[1],b],[h[0],a],[h[1],b]]).map(([x,y,ok])=>({p:ret(x,{a:y}),mar:1,say:[es('n',x,y)],ok:!!ok}))}],lema:`This is my ${g[0]}. ${ES(g[0])} ${a}.`,fin:[soy(v,g[0]),es(v,g[0],a)],foto:()=>marco(g[0],{a})}},
 label(){const v=vz(),a=toca('label',PRO),p=una(FAM);return {top:'label',id:a,th:p,side:k=>k?marco(p,k>1?{a}:{}):vacio(),intro:[n('Make the label.')],steps:[
   {say:[soy(v,p)],txt:`This is my ${p}.`,cards:mez([p,...otros(FAM,p,3)]).map(x=>({p:ret(x),mar:1,say:[soy(v,x)],ok:x===p}))},
   {say:[es(v,p,a)],txt:`${ES(p)} ${a}.`,cards:mez(PRO).map(x=>({p:pic(x),say:[es('n',p,x)],ok:x===a}))}],lema:`This is my ${p}. ${ES(p)} ${a}.`,fin:[soy(v,p),es(v,p,a)],foto:()=>marco(p,{a})}},
 act(){const a=toca('act',PRO);return dice('adj',a,a,pic(a),'Act it out!',cap(a)+'!',[n(cap(a)+'.')])},
 diadj(){const v=vz(),a=toca('diadj',PRO),p=una(FAM);return dice('she',a,p,marco(p,{a}),'Who is this?',`This is my ${p}. ${ES(p)} ${a}.`,[soy(v,p),es(v,p,a)])},
 // --- Kind Garden ---
 thumb(){const si=mez(UH).slice(0,3),no=mez(NOUH).slice(0,2),L=mez([...si,...no]);return {top:'u',id:'mum',th:'up',tipo:'thumb',L,side:()=>marco('mum'),say:[n('Listen! Can you hear the sound in mum?'),n('Mum.'),n('Thumbs up or thumbs down?')],txt:'Can you hear the sound in “mum”?',lema:['mum',...si.filter(x=>x!=='mum')].join(', '),fin:['mum',...si.filter(x=>x!=='mum')].map(x=>n(cap(x)+'.')),foto:()=>`<div class="pared">${si.map(dib).join('')}</div>`}},
 tree(){const v=vz(),h=mez(FAM).slice(0,3);return {top:'tree',id:'tree',th:h[0],side:k=>arbol(h.slice(k),h[k]),intro:[n('This is my family tree.')],steps:h.map(w=>({say:[soy(v,w)],txt:`This is my ${w}.`,cols:3,cards:mez([w,...otros(FAM,w,2)]).map(x=>({p:ret(x),mar:1,say:[soy(v,x)],ok:x===w}))})),lema:'This is my family tree.',fin:[n('This is my family tree.'),n('Every family is special!')],foto:()=>arbol([])}},
 kind(){const k=mez(Object.keys(KIN)).slice(0,3);return {top:'kind',id:'kind',th:k[0],side:()=>pic('up'),steps:[{todas:1,say:[n('Be kind!'),n('Touch the kind pictures.')],txt:'Be kind! Touch the kind pictures.',cols:3,cards:mez([...k,...mez(MAL).slice(0,3)]).map(x=>({p:pic(x),say:KIN[x]?[n(KIN[x])]:[n('No!')],ok:!!KIN[x]}))}],lema:'Be kind! '+k.map(x=>KIN[x]).join(' '),fin:[n('Be kind!'),...k.map(x=>n(KIN[x]))],foto:()=>`<div class="pared">${k.map(pic).join('')}</div>`}},
 kind2(){const w=toca('kind2',Object.keys(KIN));return {top:'kind',id:w,th:w,side:()=>pic('up'),steps:[{say:[n('Be kind!'),n(KIN[w])],txt:`Be kind! ${KIN[w]}`,cards:mez(Object.keys(KIN)).map(x=>({p:pic(x),say:[n(KIN[x])],ok:x===w}))}],lema:`Be kind! ${KIN[w]}`,fin:[n('Be kind!'),n(KIN[w])]}},
 fam(){const v=vz(),t=una([2,3,3,4]),L=mez(FAM),a=L.slice(0,t),z=L.slice(t),cam=(i,x)=>a.map((y,j)=>j===i?x:y),di=a.map((x,i)=>`${v}|${i&&i===t-1?'And my':'My'} ${x}.`);
  return {top:'all',id:'family',th:a[0],side:()=>friend(v),steps:[{say:[n('This is my family.'),...di],txt:'This is my family: '+a.map((x,i)=>(i===t-1?'and ':'')+'my '+x).join(', ').replace(/, and/,' and')+'.',cards:mez([a,cam(0,z[0]),cam(t-1,z[1]),cam(1,z[2])].map((x,i)=>({p:grupo(x),mar:1,say:[],ok:!i})))}],lema:'Every family is special!',fin:[...di,n('Every family is special!')]}},
 // --- Carnival Street ---
 carn(){const w=toca('carn',CAR);return {top:'carn',id:w,th:w,side:()=>pic('parade'),steps:[{say:[n(`Find the ${w}.`)],txt:`Find the ${w}.`,cols:3,cards:mez([w,...otros(CAR,w,5)]).map(x=>({p:pic(x),say:[n(ese(x))],ok:x===w}))}],lema:ese(w),fin:[n(ese(w))]}},
 paint(){const [a,b,c]=mez(C6),[x,y,z]=mez(C6.filter(q=>q!==a&&q!==b&&q!==c)),K=(L)=>mez(L.map((k,i)=>({p:pic(k),say:[],ok:!i})));return {top:'col',id:a,th:'mask_'+a,side:k=>careta(k,a,b,c),intro:[n("Let's make a Carnival mask!")],steps:[
   {say:[n(`Paint the mask ${a}.`)],txt:`Paint the mask ${a}.`,cols:3,cards:mez([a,b,x]).map(q=>({p:pic('mask_'+q),say:[n(`It's ${q}.`)],ok:q===a}))},
   {say:[n(`Put a ${b} star on the mask.`)],txt:`Put a ${b} star on the mask.`,cols:3,cards:K(['star_'+b,'star_'+y,'feather_'+b])},
   {say:[n(`Put a ${c} feather on the mask.`)],txt:`Put a ${c} feather on the mask.`,cols:3,cards:K(['feather_'+c,'feather_'+z,'star_'+c])}],lema:'Happy Carnival!',fin:[n('Happy Carnival!')],foto:()=>careta(3,a,b,c)}},
 masked(){const v=vz(),w=toca('masked',FAM),c=una(C6);return {top:'my',id:w,th:w,side:()=>marco(w,{m:c}),steps:[{voz:1,say:[n('Who is behind the mask?')],txt:'Who is behind the mask?',cards:mez([w,...otros(FAM,w,2)]).map(x=>({t:`This is my ${x}.`,say:[soy(v,x)],ok:x===w}))}],lema:`This is my ${w}.`,fin:[soy(v,w)],foto:()=>marco(w)}},
 carncol(){const c=toca('carncol',C6),[d,e]=otros(C6,c,2);return {top:'col',id:c,th:'mask_'+c,side:()=>pic('costume'),steps:[{say:[n(`Find the ${c} mask.`)],txt:`Find the ${c} mask.`,cols:3,cards:mez(['mask_'+c,'mask_'+d,'mask_'+e,'star_'+c,'feather_'+c,'feather_'+d]).map(x=>({p:pic(x),say:[n(`It's ${x.split('_')[1]}.`)],ok:x==='mask_'+c}))}],lema:`It’s a ${c} mask.`,fin:[n("It's a mask."),n(`It's ${c}.`)]}},
 dicar(){const w=toca('dicar',CAR);return dice('carn',w,w,pic(w),'What is it?',ese(w),[n(ese(w))])}
};
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>friend(vz()),say:[n(q)],txt:q,lema:a,fin}}
const dib=w=>FAM.includes(w)?ret(w):pic(w);
// each room: first the words (tour), then the rounds in teaching order
const EST={
 hall:{n:'Portrait Hall',k:'#93243c',p:()=>ret('grandma'),tour:FAM.map(w=>({p:ret(w),mar:1,t:w,say:soy('n',w)})),j:['torch','missing','who','torch','love','diwho']},
 who:{n:'Who’s Who Room',k:'#0f5f69',p:()=>pic('funny'),tour:PRO.map(w=>({p:pic(w),t:w,say:n(cap(w)+'.')})),j:['adj','act','heshe','label','guess','diadj']},
 garden:{n:'Kind Garden',k:'#2a6636',p:()=>pic('kind'),tour:Object.keys(KIN).map(w=>({p:pic(w),t:KIN[w].slice(0,-1).toLowerCase(),say:n(KIN[w])})),j:['kind2','tree','thumb','kind','fam','thumb']},
 carn:{n:'Carnival Street',k:'#6b2a8a',p:()=>pic('mask'),intro:n("Let's go to Carnival in Latin America!"),tour:CAR.map(w=>({p:pic(w),t:w,say:n(ese(w))})),j:['carn','carncol','masked','paint','dicar']}};
