'use strict';
// ---------- words of the last week of the year, Happy Birthday! ----------
const WORDS=['cake','candles','card','party hat','present'],TODAS=['birthday',...WORDS]; // the words of the unit
const TOYS=['ball','car','doll','drum','puzzle','scooter','teddy','train'],FAM=['mum','dad','grandma','grandad']; // from Topics 1 and 3
const NUM='One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty Twenty-one Twenty-two Twenty-three Twenty-four Twenty-five Twenty-six Twenty-seven Twenty-eight Twenty-nine Thirty'.split(' ');
const UK=['We give cards.','We wear party hats.','We sing Happy Birthday.','We blow out the candles.','We play pass the parcel.']; // birthdays in the United Kingdom
const STEPS=['Cut the card.','Colour the cake.','Stick a star.','Write Happy Birthday.'],CAKE=['Sing Happy Birthday!','Make a wish!','Blow out the candles!','Eat the cake!'];
const TOP={word:'Birthday words',age:'How old are you?',num:'Numbers',card:'Birthday cards',steps:'Do it in order',pres:'Presents: size and colour',toy:'Toys',say:'What do we say?',uk:'Birthdays in the United Kingdom'};
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,pal=w=>n(cap(w)+'.'),num=k=>n(NUM[k-1]+'.');
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).map(x=>L.find(y=>String(y)===x)).filter(x=>x!==undefined&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const edad=(v,k)=>`${v}|I'm ${NUM[k-1].toLowerCase()}.`,OLD=n('How old are you?'),HB='Happy Birthday!',vz=()=>una(['f','m']);
const AGES=[1,2,3,4,5,6,7,8,9,10],cerca=(k,c)=>mez(AGES.filter(x=>x!==k&&Math.abs(x-k)<=3)).slice(0,c); // ages near k
const T=s=>s.slice(2); // the words of a sentence, without the voice
const plu=w=>w==='teddy'?'teddies':w+'s',gusto=(v,w)=>`${v}|I like ${plu(w)}.`,es=w=>n(`It's a ${w}.`),felc=w=>n(`Happy Birthday, ${cap(w)}!`);
// touch the cards in order
const enOrden=(L,top,id,th,side,intro,lema,fin,foto)=>({top,id,th,side,steps:[{todas:1,orden:1,say:[n(intro),...L.map(x=>x.say[0])],txt:intro,cols:L.length>3?2:L.length,cards:mez(L.map((x,i)=>({...x,ok:true,n:i})))}],lema,fin,foto});
const frases=L=>L.map(x=>({p:foto(x),t:x,say:[n(x)]}));
// the four moments when we say something
const DI={give:{q:'What do you say?',p:()=>foto('give'),ok:'Thank you!',z:["How old are you?","I'm six."]},king:{q:'What do you say?',p:()=>foto(una(['king','queen'])),ok:HB,z:['Thank you!',"I'm six."]},
 age:{q:'What do you say?',p:()=>foto('age'),ok:'How old are you?',z:['Thank you!',"I'm six."]},six:{pre:1,q:'What do you say?',p:()=>pastel(6),ok:"I'm six.",z:['Thank you!',HB]}};
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const J={
 // --- Cake Shop ---
 find(){const w=toca('find',WORDS);return {top:'word',id:w,th:w,side:()=>foto('cakeshop'),steps:[{say:[n(`Find the ${w}!`)],txt:`Find the ${w}!`,cols:3,cards:mez(TODAS).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 velas(){const v=vz(),k=toca('velas',AGES.slice(2));return {top:'age',id:k,th:'pastel',tipo:'velas',meta:k,side:()=>pic(NI[v]),say:[OLD,edad(v,k),n('Put the candles on the cake!')],eco:[edad(v,k)],txt:`I'm ${NUM[k-1].toLowerCase()}. Put the candles on the cake!`,lema:T(edad(v,k)),fin:[OLD,edad(v,k)],foto:()=>pastel(k)}},
 missing(){const w=toca('missing',TODAS),r=otros(TODAS,w,5),muro=mez([w,...r.slice(0,3)]);
  return {top:'word',id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the pictures!')],muro},steps:[{voz:1,say:[n("What's missing?")],txt:"What's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,...r.slice(3,5)]).map(x=>({t:cap(x)+'.',say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 age(){const v=vz(),k=toca('age',AGES);return {top:'age',id:k,th:'pastel',side:()=>pic(NI[v]),steps:[{say:[OLD,edad(v,k)],txt:`How old are you? ${T(edad(v,k))}`,cards:mez([k,...cerca(k,3)]).map(x=>({p:pastel(x),say:[edad(v,x)],ok:x===k}))}],lema:T(edad(v,k)),fin:[OLD,edad(v,k)],foto:()=>pastel(k)}},
 pares(){const L=mez(TODAS).slice(0,3);return {top:'word',id:L[0],th:L[0],tipo:'pares',L:mez([...L,...L]),side:()=>foto('cakeshop'),say:[n('Find the pairs!')],txt:'Find the pairs!',lema:L.map(cap).join(', ')+'!',fin:L.map(pal),foto:()=>pared(L)}},
 // the truth about the child who plays: every answer is right
 me(){const v=vz();return {top:'age',id:'me',th:'age',libre2:1,side:()=>foto('age'),steps:[{voz:1,say:[OLD,n('Tell us!')],txt:'How old are you? Tell us!',cards:[6,7,8].map(k=>({t:T(edad(v,k)),say:[edad(v,k)],ok:true,k}))}],foto:()=>pastel(Q.dicho.k)}},
 // --- Card Studio ---
 card(){const c=toca('card',COLS),e=una(COLS.filter(x=>x!==c)),c2=una(COLS.filter(x=>x!==c&&x!==e)),e2=una(COLS.filter(x=>![c,e,c2].includes(x))),d=(a,b)=>[n(`The card is ${a}.`),n(`The star is ${b}.`)];return {top:'card',id:c,th:'card',side:()=>foto('card'),steps:[{say:[n('Find the card!'),...d(c,e)],txt:`The card is ${c}. The star is ${e}.`,cards:mez([[c,e],[c,e2],[c2,e],[c2,e2]].map(([a,b],i)=>({p:tarjeta(a,b),say:d(a,b),ok:!i})))}],lema:`The card is ${c}. The star is ${e}.`,fin:d(c,e),foto:()=>tarjeta(c,e)}},
 quien(){const w=toca('quien',FAM),c=una(COLS);return {top:'card',id:w,th:'card',grande:1,side:()=>dentro(lin(cap(w)),c),steps:[{say:[n('Read the card! Who is it for?')],txt:'Who is it for?',cards:mez(FAM).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:`Happy Birthday, ${cap(w)}!`,fin:[felc(w)],foto:()=>junto([foto(w),dentro(lin(cap(w)),c)])}},
 pasos(){return enOrden(frases(STEPS),'steps','card','card',()=>foto('card'),"Let's make a card!",'A birthday card!',STEPS.map(n),()=>pared([...STEPS,'card']))},
 palabras(){const w=toca('palabras',FAM),c=una(COLS);return enOrden([{p:'',t:'Happy',say:[n('Happy.')]},{p:'',t:'Birthday,',say:[n('Birthday.')]},{p:'',t:cap(w)+'!',say:[pal(w)]}],'card',w,'card',()=>dentro(lin(cap(w)),c),'Put the words in order!',`Happy Birthday, ${cap(w)}!`,[felc(w)],()=>junto([foto(w),dentro(lin(cap(w)),c)]))},
 falta(){const w=toca('falta',FAM),c=una(COLS);return {top:'card',id:w,th:'card',grande:1,side:()=>dentro(['Happy','_______,',cap(w)+'!'],c),steps:[{voz:1,say:[n("What's the missing word?")],txt:'What’s the missing word?',cards:mez(['birthday',...otros(WORDS,'',2)]).map(x=>({t:cap(x),say:[pal(x)],ok:x==='birthday'}))}],lema:`Happy Birthday, ${cap(w)}!`,fin:[felc(w)],foto:()=>dentro(lin(cap(w)),c)}},
 felicita(){const w=toca('felicita',FAM);return dice('say',w,'king',junto([foto(w),foto('card')]),'What do you say?',`Happy Birthday, ${cap(w)}!`,[felc(w)])},
 // --- Present Shop ---
 regalo(){const c=toca('regalo',COLS),g=azar(2),[z]=otros(COLS,c,1),d=(a,b)=>[n(`It's a ${b?'big':'small'} present.`),n(`It's ${a}.`)];return {top:'pres',id:c,th:'present',side:()=>foto('giftshop'),steps:[{say:[n('Find the present!'),...d(c,g)],txt:`It's a ${g?'big':'small'} present. It's ${c}.`,cards:mez([[c,g],[c,1-g],[z,g],[z,1-g]].map(([a,b],i)=>({p:regalo(a,b),say:d(a,b),ok:!i})))}],lema:`It's a ${g?'big':'small'} present. It's ${c}.`,fin:d(c,g),foto:()=>regalo(c,g)}},
 sombra(){const w=toca('sombra',TOYS);return {top:'toy',id:w,th:w,grande:1,side:()=>sombra(w),steps:[{voz:1,say:[n("What's in the present?")],txt:"What's in the present?",cards:mez([w,...otros(TOYS,w,2)]).map(x=>({t:`It's a ${x}.`,say:[es(x)],ok:x===w}))}],lema:`It's a ${w}.`,fin:[es(w)],foto:()=>foto(w)}},
 gusto(){const v=vz(),w=toca('gusto',TOYS);return {top:'toy',id:w,th:w,side:()=>pic(NI[v]),steps:[{say:[gusto(v,w),n('Choose a present for your friend!')],txt:`I like ${plu(w)}.`,cards:mez([w,...otros(TOYS,w,3)]).map(x=>({p:foto(x),say:[es(x)],ok:x===w}))}],lema:`I like ${plu(w)}.`,fin:[es(w),`${v}|Thank you!`],foto:()=>junto([foto(w),pic(v==='f'?'thanksf':'thanksm')])}},
 cuantos(){const k=toca('cuantos',[3,4,5,6,7,8,9,10]);return {top:'num',id:k,th:'present',grande:1,side:()=>regalos(k),steps:[{say:[n('How many presents can you see?')],txt:'How many presents?',cards:mez([k,...cerca(k,2)]).map(x=>({p:'',t:`${x} · ${NUM[x-1]}`,say:[num(x)],ok:x===k}))}],lema:`${NUM[k-1]}!`,fin:[num(k)],foto:()=>regalos(k)}},
 que(){const id=toca('que',Object.keys(DI)),d=DI[id],v=vz(),p=d.p();return {top:'say',id,th:'give',grande:1,side:()=>p,steps:[{voz:1,say:[...(d.pre?[OLD]:[]),n(d.q)],txt:d.pre?'How old are you? What do you say?':d.q,cards:mez([d.ok,...d.z]).map(x=>({t:x,say:[`${v}|${x}`],ok:x===d.ok}))}],lema:d.ok,fin:[`${v}|${d.ok}`],foto:()=>p}},
 abrelo(){const w=toca('abrelo',TOYS);return dice('toy',w,w,sombra(w),"What's in the present?",`It's a ${w}.`,[es(w)])},
 // --- Birthday House ---
 uk(){const w=toca('uk',UK);return {top:'uk',id:w,th:w,side:()=>foto('uk'),steps:[{say:[n(w)],txt:w,cols:3,cards:mez(UK).map(x=>({p:foto(x),say:[n(x)],ok:x===w}))}],lema:w,fin:[n(w)],foto:()=>foto(w)}},
 parcel(){const L=[EDQ,...mez(PREG).slice(0,2)];return {top:'say',id:'parcel',th:'parcel',tipo:'parcel',L,side:()=>foto('We play pass the parcel.'),say:[n('Pass the parcel!')],txt:'Pass the parcel!',lema:'Pass the parcel!',fin:[n('We play pass the parcel.')],foto:()=>foto('We play pass the parcel.')}},
 ritual(){return enOrden(frases(CAKE),'steps','cake','cake',()=>foto('birthday'),'What do we do first?','Happy Birthday!',[...CAKE.map(n),n(HB)],()=>pared(CAKE))},
 sopla(){const v=vz(),k=toca('sopla',AGES.slice(2));return {top:'age',id:k,th:'pastel',tipo:'golpe',vel:k,side:()=>pic(NI[v]),say:[n('Blow out the candles!')],txt:'Blow out the candles!',steps:[{voz:1,say:[OLD],txt:'How old are you?',cards:mez([k,...cerca(k,2)]).map(x=>({t:T(edad(v,x)),say:[edad(v,x)],ok:x===k}))}],lema:T(edad(v,k)),fin:[OLD,edad(v,k)],foto:()=>amigo(v,k)}},
 freeze(){return {...dice('age','freeze','age',foto('age'),'How old are you?','I’m six. I’m seven.',[OLD,edad('f',6),edad('m',7)]),musica:1,luego:OLD,say:[n('Dance with the music!')],txt:'Dance with the music!'}}
};
// questions inside the parcel: the first one is from this unit, the others are from Topics 2 and 6
const si=['f|Yes, I am.',"m|No, I'm not."],sd=['f|Yes, I do.',"m|No, I don't."],EDQ={p:()=>foto('age'),q:'How old are you?',r:["f|I'm six.","m|I'm seven."]};
const PREG=[{p:()=>foto('happy'),q:'Are you happy?',r:si},{p:()=>foto('hungry'),q:'Are you hungry?',r:si},{p:()=>foto('excited'),q:'Are you excited?',r:si},{p:()=>foto('pizza'),q:'Do you like pizza?',r:sd},{p:()=>foto('sweets'),q:'Do you like sweets?',r:sd},{p:()=>foto('tag'),q:'Do you like tag?',r:sd}];
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>pic(una(['girl','boy','girl2','boy2'])),say:[n(q)],txt:q,lema:a,fin}}
// each place: first the words (tour), then the rounds in teaching order
const EST={
 shop:{n:'Cake Shop',k:'#b03a62',p:()=>foto('cakeshop'),tour:TODAS.map(w=>({p:foto(w),t:w,say:pal(w)})),j:['find','velas','missing','age','pares','me']},
 studio:{n:'Card Studio',k:'#7a4a1c',p:()=>foto('card'),tour:STEPS.map(w=>({p:foto(w),t:w,say:n(w)})),j:['card','quien','pasos','palabras','falta','felicita']},
 gifts:{n:'Present Shop',k:'#1f6f78',p:()=>foto('giftshop'),tour:TOYS.map(w=>({p:foto(w),t:w,say:es(w)})),j:['regalo','sombra','gusto','cuantos','que','abrelo']},
 house:{n:'Birthday House',k:'#5a3aa0',p:()=>foto('birthday'),intro2:n('This is a birthday in the United Kingdom!'),tour:UK.map(w=>({p:foto(w),t:w,say:n(w)})),j:['uk','parcel','ritual','sopla','freeze']}};
