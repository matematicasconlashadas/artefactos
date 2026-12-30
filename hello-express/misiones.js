'use strict';
// ---------- words of the first term ----------
const NUM='one two three four five six seven eight nine ten'.split(' ');
const COL='red blue yellow green pink orange purple brown black white'.split(' ');
const TOY='ball car doll drum puzzle scooter teddy train'.split(' ');
const ADJ=['big','small','new','old'],OPP={big:'small',small:'big',new:'old',old:'new'};
const EMO='angry calm confused excited happy sad tired worried'.split(' '),BOD='cold hot hungry thirsty'.split(' ');
const XMW=['Christmas tree','star','bell','present','stocking','reindeer','Father Christmas'];
const TOP={hello:'Hello! What’s your name?',teacher:'Teacher says',num:'Numbers 1 to 10',col:'Colours',toy:'Toys',adj:'Big, small, new, old',borrow:'Can I borrow…?',t:'Words like teddy',old:'Toys from old things',emo:'Feelings',not:'I’m… I’m not…',are:'Are you…?',k:'Words like cold',calm:'Stay calm',can:'Canada',xmas:'Christmas'};
const cap=w=>w[0].toUpperCase()+w.slice(1),an=w=>('aeiou'.includes(w[0])?'an ':'a ')+w,n=t=>'n|'+t;
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).filter(x=>L.includes(x)&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const AMI=[['f','rabbit'],['m','fox'],['m','bear'],['f','lion'],['m','frog']];
const nom=w=>w==='Christmas tree'?'a Christmas tree':w==='Father Christmas'?w:an(w);
const pal=w=>n(cap(w)+'.');
const cartas=a=>mez(a);
// a round: top, id (word to repeat), steps[{say,txt,cards,done}], side(step), lema, fin
const J={
 // --- Hello Town ---
 hello(){const [v,s]=una(AMI.slice(0,2)),q=toca('hello',['name','how','bye']);
  const M={name:["What's your name?",["I'm Lucy.",'f|'],["It's a car.",'n|'],["It's red.",'n|']],how:['How are you?',["I'm happy.",'m|'],["It's number two.",'n|'],["It's blue.",'n|']],bye:['Goodbye!',['Goodbye!','f|'],["It's a ball.",'n|'],["It's green.",'n|']]}[q];
  return {top:'hello',id:q,side:()=>friend(s),steps:[{say:[v+'|'+M[0]],txt:M[0],voz:1,cards:cartas(M.slice(1).map((o,i)=>({p:boca(),t:o[0],say:[o[1]+o[0]],ok:!i})))}],lema:M[1][0],fin:[M[1][1]+M[1][0]]}},
 teacher(){const L=Object.keys(ACT),w=toca('teacher',L),s=una(['fox','rabbit','lion']);
  return {top:'teacher',id:w,side:()=>pic('teacher'),steps:[{say:[n('Teacher says...'),n(w)],txt:w,cards:cartas([w,...otros(L,w,3)].map(a=>({p:accion(a,s),say:[n(a)],ok:a===w})))}],lema:w,fin:[n(w)]}},
 num(){const w=toca('num',NUM);return {top:'num',id:w,side:()=>pic('count'),steps:[{say:[n(`Find number ${w}.`)],txt:`Find number ${w}.`,cols:3,cards:cartas([w,...otros(NUM,w,5)].map(x=>({p:num(NUM.indexOf(x)+1),say:[n(`It's number ${x}.`)],ok:x===w})))}],lema:`It’s number ${w}.`,fin:[n(`It's number ${w}.`)]}},
 count(){const w=toca('count',NUM.slice(1));return {top:'num',id:w,tipo:'count',meta:NUM.indexOf(w)+1,it:()=>toy('ball'),side:()=>vagoneta(0),puesto:vagoneta,say:[n(`Put ${w} balls on the train.`)],txt:`Put ${w} balls on the train.`,lema:`${cap(w)} balls!`,fin:[n(cap(w)+'.')],foto:()=>vagoneta(NUM.indexOf(w)+1)}},
 col(){const w=toca('col',COL);return {top:'col',id:w,side:k=>globo(w,k>0),steps:[{say:[n(`Paint it ${w}.`)],txt:`Paint it ${w}.`,cols:3,cards:cartas([w,...otros(COL,w,5)].map(c=>({p:pote(c),say:[n(`It's ${c}.`)],ok:c===w})))}],lema:`It’s ${w}!`,fin:[n(`It's ${w}.`)]}},
 dicol(){const w=toca('dicol',COL);return dice('col',w,globo(w,1),'What colour is it?',`It's ${w}.`)},
 // --- Toy Library ---
 toy(){const w=toca('toy',TOY);return {top:'toy',id:w,side:()=>pic('toys'),steps:[{say:[n(`It's a ${w}.`)],txt:`It’s a ${w}.`,cols:3,cards:cartas([w,...otros(TOY,w,5)].map(t=>({p:toy(t),say:[n(`It's a ${t}.`)],ok:t===w})))}],lema:`It’s a ${w}.`,fin:[n(`It's a ${w}.`)]}},
 adj(){const a=toca('adj',ADJ),[t,u]=mez(TOY);return {top:'adj',id:a,side:()=>pic('toys'),steps:[{say:[n(`It's ${an(a)} ${t}.`)],txt:`It’s ${an(a)} ${t}.`,cards:cuatro(t,u,a,(x,y)=>[n(`It's ${an(y)} ${x}.`)])}],lema:`It’s ${an(a)} ${t}.`,fin:[n(`It's ${an(a)} ${t}.`)]}},
 borrow(){const [v,s]=una(AMI),w=toca('borrow',TOY),q=`Can I borrow a ${w}, please?`;return {top:'borrow',id:w,side:k=>k?svg(AR('excited',-4,10,140)+AR(w,106,96,94),'pic'):friend(s),steps:[{say:[v+'|'+q],txt:q,cols:3,cards:cartas([w,...otros(TOY,w,5)].map(t=>({p:toy(t),say:[n(`It's a ${t}.`)],ok:t===w})))}],lema:'Yes! Share your toys!',fin:[n('Yes!'),v+'|Thank you!',n('Share your toys!')]}},
 borrow2(){const [v,s]=una(AMI),a=toca('borrow2',ADJ),[t,u]=mez(TOY),q=`Can I borrow ${an(a)} ${t}, please?`;return {top:'borrow',id:a,side:k=>friend(s,k?'excited':'happy'),steps:[{say:[v+'|'+q],txt:q,cards:cuatro(t,u,a,(x,y)=>[n(`It's ${an(y)} ${x}.`)])}],lema:'Yes! — Thank you!',fin:[n('Yes!'),v+'|Thank you!']}},
 t(){return son('t','teddy',['train','ten','two'],['ball','car','doll','drum','sad','happy'],()=>toy('teddy'))},
 old(){const D=[['Take the old bottle.','bottle',['banana','sock']],['Take the four wheels.','wheels',['sock','bottle']],['Take the string.','string',['banana','wheels']]];
  return {top:'old',id:'toy',side:k=>reci.made(k),intro:[n("Let's make a toy with old things!")],steps:D.map(d=>({say:[n(d[0])],txt:d[0],cols:3,cards:cartas([d[1],...d[2]].map(x=>({p:reci[x](),say:[],ok:x===d[1]})))})),lema:'It’s a car! It’s a new toy from old things!',fin:[n("It's a car! It's a new toy from old things!")],foto:()=>reci.made(3)}},
 ditoy(){const w=toca('ditoy',TOY),a=una(ADJ);return dice('toy',w,toy(w,a),'What is it?',`It's ${an(a)} ${w}.`)},
 // --- Calm Corner ---
 emo(){const [v,s]=una(AMI),w=toca('emo',EMO);return caras('emo',w,s,EMO,3,[v+`|I'm ${w}.`],`I’m ${w}.`)},
 not(){const [v,s]=una(AMI),L=[...EMO,...BOD],w=toca('not',L),x=una(L.filter(y=>y!==w&&!(['calm','happy'].includes(y)&&['calm','happy'].includes(w))));
  return {top:'not',id:w,side:()=>friend(s,'quiet'),steps:[{say:[v+`|I'm not ${x}.`,v+`|I'm ${w}.`],txt:`I’m not ${x}. I’m ${w}.`,cols:3,cards:cartas([w,x,otros(L,w,9).find(y=>y!==x&&y!=='calm')].map(e=>({p:friend(s,e),say:[v+`|I'm ${e}.`],ok:e===w})))}],lema:`I’m not ${x}. I’m ${w}.`,fin:[v+`|I'm not ${x}.`,v+`|I'm ${w}.`]}},
 are(){const [v,s]=una(AMI),L=[...BOD,...BOD,'tired','sad'],w=toca('are',[...new Set(L)]),si=Math.random()<.5,x=si?w:una(BOD.filter(y=>y!==w));
  return {top:'are',id:w,side:()=>friend(s,x),steps:[{say:[n(`Are you ${w}?`)],txt:`Are you ${w}?`,cards:[{p:siNo(1),t:'Yes, I am.',say:[v+'|Yes, I am.'],ok:si},{p:siNo(0),t:'No, I’m not.',say:[v+"|No, I'm not."],ok:!si}]}],lema:si?`Yes, I am. I’m ${w}.`:`No, I’m not. I’m ${x}.`,fin:[v+(si?'|Yes, I am.':"|No, I'm not."),v+`|I'm ${x}.`]}},
 k(){return son('k','cold',['calm','cat','car','confused'],['ball','doll','teddy','happy','sad','train','hot'],()=>friend('bear','cold'))},
 calm(){const [v,s]=una(AMI),e=una(['angry','worried']),L=Object.keys(TRUC),w=toca('calm',L);
  return {top:'calm',id:w,side:k=>friend(s,k?'calm':e),intro:[v+`|I'm ${e}.`,n('Stay calm!')],steps:[{say:[n(w)],txt:'Stay calm! '+w,cards:cartas(L.map(x=>({p:TRUC[x](),say:[n(x)],ok:x===w})))}],aire:1,lema:'I’m calm.',fin:[v+"|I'm calm."],foto:()=>friend(s,'calm')}},
 can(){const L=Object.keys(CAN).slice(0,3),w=toca('can',L);return {top:'can',id:w,side:()=>pic('canada'),intro:[n("Let's go to Canada!")],steps:[{say:[n(w)],txt:w,cards:cartas([...L,'beach'].map(x=>({p:CAN[x](),say:x==='beach'?[]:[n(x)],ok:x===w})))}],lema:'It’s fun in Canada!',fin:[n(w),n("It's fun in Canada!")]}},
 diemo(){const [v,s]=una(AMI),w=toca('diemo',[...EMO,...BOD]);return dice('emo',w,friend(s,w),'How are you?',`I'm ${w}.`,v)},
 // --- Christmas Town ---
 xmas(){const w=toca('xmas',XMW),t=w==='Father Christmas'?`Find ${w}.`:`Find the ${w}.`;return {top:'xmas',id:w,side:()=>friend('fox','excited'),steps:[{say:[n(t)],txt:t,cols:3,cards:cartas([w,...otros(XMW,w,5)].map(x=>({p:nav(x),say:[n(`It's ${nom(x)}.`)],ok:x===w})))}],lema:`It’s ${nom(w)}.`,fin:[n(`It's ${nom(w)}.`)]}},
 deco(){const C6=['red','blue','yellow','green','pink','purple'],w=una(['star','bell','stocking']),z=una(['star','bell','stocking'].filter(x=>x!==w)),c=toca('deco',C6),d=una(C6.filter(x=>x!==c)),t=`Put a ${c} ${w} on the tree.`;
  return {top:'xmas',tb:'col',id:c,side:()=>arbol(S.arbol),steps:[{say:[n(t)],txt:t,cards:cartas([[w,c],[w,d],[z,c],[z,d]].map(([x,y],i)=>({p:nav(x,y),say:[],ok:!i})))}],ya:()=>S.arbol.push({w,c}),lema:`A ${c} ${w}!`,fin:[n('Great!')],foto:()=>arbol(S.arbol)}},
 deco2(){const w=una(['star','bell','stocking']),z=una(['star','bell','stocking'].filter(x=>x!==w)),a=toca('deco2',['big','small']),t=`Put a ${a} ${w} on the tree.`;
  return {top:'xmas',tb:'adj',id:a,side:()=>arbol(S.arbol),steps:[{say:[n(t)],txt:t,cards:cartas([[w,a],[w,OPP[a]],[z,a],[z,OPP[a]]].map(([x,y],i)=>({p:navT(x,y),say:[],ok:!i})))}],ya:()=>S.arbol.push({w,k:a==='big'?.2:.1}),lema:`A ${a} ${w}!`,fin:[n('Great!')],foto:()=>arbol(S.arbol)}},
 deco3(){const w=toca('deco3',NUM.slice(1)),o=una(['star','bell']),k=NUM.indexOf(w)+1;return {top:'xmas',tb:'num',id:w,tipo:'count',meta:k,it:()=>nav(o),side:()=>arbol([]),puesto:x=>arbol(Array(x).fill({w:o,k:.15})),say:[n(`Put ${w} ${o}s on the tree.`)],txt:`Put ${w} ${o}s on the tree.`,ya:()=>{for(let i=0;i<Math.min(k,4);i++)S.arbol.push({w:o,k:.11})},lema:`${cap(w)} ${o}s!`,fin:[n(cap(w)+'.')],foto:()=>arbol(Array(k).fill({w:o,k:.15}))}},
 card(){return {top:'xmas',id:'card',side:k=>tarjeta(k),intro:[n("Let's make a Christmas card!")],steps:[
   {say:[n('Colour the tree green.')],txt:'Colour the tree green.',cols:3,cards:cartas(['green',...otros(['red','blue','yellow','pink','purple'],'',2)].map(c=>({p:lapiz(c),say:[n(`It's ${c}.`)],ok:c==='green'})))},
   {say:[n('Stick a yellow star.')],txt:'Stick a yellow star.',cols:3,cards:cartas([['star','yellow'],['star','blue'],['bell','yellow']].map(([x,c],i)=>({p:nav(x,c),say:[],ok:!i})))},
   {say:[n('Write Merry Christmas.')],txt:'Write Merry Christmas!',cols:3,cards:cartas([['Merry|Christmas!','Merry Christmas!'],['Goodbye!','Goodbye!'],['Hello!','Hello!']].map(([x,y],i)=>({p:rotulo(x),say:[n(y)],ok:!i})))}],lema:'Merry Christmas!',fin:[n('Merry Christmas!')],foto:()=>tarjeta(3)}},
 dixmas(){const w=toca('dixmas',XMW);return dice('xmas',w,nav(w),'What is it?',`It's ${nom(w)}.`)}
};
function dice(top,id,p,q,a,v='n'){return {top,id,tipo:'dice',p,side:()=>friend(una(['fox','rabbit','frog','lion','bear'])),say:[n(q)],txt:q,lema:a.replace("'",'’'),fin:[v+'|'+a]}}
function cuatro(t,u,a,say){return cartas([[t,a],[t,OPP[a]],[u,a],[u,OPP[a]]].map(([x,y],i)=>({p:toy(x,y),say:say(x,y),ok:!i})))}
function caras(top,w,s,L,k,say,lema){const c=['calm','happy'];return {top,id:w,side:()=>friend(s,'quiet'),steps:[{say,txt:lema,cards:cartas([w,...otros(L.filter(x=>!(c.includes(w)&&c.includes(x))),w,k)].map(e=>({p:friend(s,e),say:[say[0].slice(0,2)+`I'm ${e}.`],ok:e===w})))}],lema,fin:say}}
function dib(w){return TOY.includes(w)?toy(w):w==='cat'?gato():NUM.includes(w)?num(NUM.indexOf(w)+1):friend('rabbit',w)}
function son(top,m,si,no,side){const a=mez(si).slice(0,3),q=`Listen! What starts like ${m}?`;return {top,id:m,side,steps:[{say:[n(q),n(cap(m)+'.')],txt:`What starts like ${m}?`,cols:3,todas:1,cards:cartas([...a.map(w=>({p:dib(w),say:[pal(w)],ok:true})),...mez(no).slice(0,3).map(w=>({p:dib(w),say:[pal(w)],ok:false}))])}],lema:[m,...a].join(', '),fin:[m,...a].map(pal)}}
// each station: the rounds in teaching order
const EST={
 hello:{n:'Hello Town',k:'#1769a6',v:'Hello Town!',p:()=>friend('rabbit'),j:['hello','teacher','num','count','col','dicol']},
 toys:{n:'Toy Library',k:'#b93c22',v:'The Toy Library!',p:()=>toy('teddy'),j:['toy','adj','borrow','t','borrow2','old','ditoy']},
 calm:{n:'Calm Corner',k:'#176c6a',v:'The Calm Corner!',p:()=>pic('calmboy'),j:['emo','not','are','k','calm','can','diemo']},
 xmas:{n:'Christmas Town',k:'#26357e',v:'Christmas Town!',p:()=>nav('Christmas tree'),j:['xmas','deco','deco2','deco3','card','dixmas']}};
