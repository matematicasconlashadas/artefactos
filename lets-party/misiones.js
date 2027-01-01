'use strict';
// ---------- words of Topic 6, Our class party ----------
const FOOD=['apples','carrots','cheese','crisps','milk','oranges','pizza','sweets'],GAME=['hide and seek','musical chairs','statues','tag'],TODO=[...GAME,...FOOD];
const TREAT=['crisps','sweets']; // one is enough in the menu
const SAE=['apples','carrots','tag','cat','hat','hand','bag','dad'],NOSAE=['cheese','milk','pizza','sweets','crisps']; // the sound in "apples", and words without it
const NUM='One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty Twenty-one Twenty-two Twenty-three Twenty-four Twenty-five Twenty-six Twenty-seven Twenty-eight Twenty-nine Thirty'.split(' ');
// games from other countries, and the rules of each game in order
const DE={'pass the parcel':'the United Kingdom','the piñata':'Mexico','pin the tail on the donkey':'the United States'},WORLD=Object.keys(DE);
const RULES={'hide and seek':['Close your eyes!','Count to ten!','Find your friends!'],'musical chairs':['Dance!','Stop the music!','Sit down!'],statues:['Dance!','Stop the music!',"Don't move!"],tag:['Run!','Touch a friend!',"Now it's your turn!"],'pass the parcel':['Sit in a circle!','Pass the parcel!','Open the parcel!'],'the piñata':['Close your eyes!','Hit the piñata!','Share the sweets!']};
const TOP={food:'Food words',list:'The shopping list',ae:'The sound in “apples”',many:'How many?',like:'I like…',dont:'I don’t like…',news:'Try new things',game:'Party games',ask:'Do you like…?',rules:'Rules of the games',world:'Games around the world'};
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,pal=w=>n(cap(w)+'.'),num=k=>n(NUM[k-1]+'.');
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).filter(x=>L.includes(x)&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const like=(v,a)=>`${v}|I like ${a}.`,no=(v,a)=>`${v}|I don't like ${a}.`,gus=(v,a,s)=>(s?like:no)(v,a),doyou=a=>n(`Do you like ${a}?`),resp=(v,s)=>s?`${v}|Yes, I do.`:`${v}|No, I don't.`,vz=()=>una(['f','m']);
const T=s=>s.slice(2); // the words of a sentence, without the voice
const desde=c=>n(`This game is from ${c}.`);
// touch the rules in order
const enOrden=(k,top)=>{const r=RULES[k];return {top,id:k,th:k,side:()=>foto(k),steps:[{todas:1,orden:1,say:[n('Put the rules in order!'),...r.map(n)],txt:'Put the rules in order!',cards:mez(r.map((x,i)=>({p:foto(x),t:x,say:[n(x)],ok:true,n:i})))}],lema:cap(k)+'!',fin:[pal(k),...r.map(n)],foto:()=>pared(r)}};
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const J={
 // --- Party Shop ---
 find(){const w=toca('find',FOOD);return {top:'food',id:w,th:w,side:()=>foto('basket'),steps:[{say:[n(`Find the ${w}!`)],txt:`Find the ${w}!`,cols:3,cards:mez([w,...otros(FOOD,w,5)]).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 lista(){const w=toca('lista',FOOD),L=[w,...otros(FOOD,w,2)],z=mez(FOOD.filter(x=>!L.includes(x))).slice(0,3);return {top:'list',id:w,th:'basket',grande:1,side:()=>papel(L),steps:[{todas:1,say:[n('For our party, we need:'),...L.map(pal)],txt:'For our party, we need…',cols:3,cards:mez([...L,...z]).map(x=>({p:foto(x),say:[pal(x)],ok:L.includes(x)}))}],lema:L.map(cap).join(', ')+'!',fin:[n('For our party, we need:'),...L.map(pal)],foto:()=>pared(L)}},
 pop(){const si=['apples',...mez(SAE.slice(1)).slice(0,2)],z=mez(NOSAE).slice(0,3);return {top:'ae',id:'apples',th:'apples',side:()=>foto('apples'),steps:[{todas:1,lee:1,pond:1,say:[n('Pop the balloons! Find the words with the sound in apples.')],txt:'Pop the balloons! Find the words with the sound in “apples”.',cols:3,cards:mez([...si,...z]).map((x,i)=>({p:globo(x,i),r:foto(x),say:[pal(x)],ok:si.includes(x)}))}],lema:si.join(', '),fin:si.map(pal),foto:()=>pared(si)}},
 missing(){const w=toca('missing',FOOD),r=otros(FOOD,w,6),muro=mez([w,...r.slice(0,4)]);
  return {top:'food',id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the pictures!')],muro},steps:[{voz:1,say:[n("What's missing?")],txt:"What's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,...r.slice(4,6)]).map(x=>({t:cap(x)+'.',say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 pares(){const L=mez(FOOD).slice(0,3);return {top:'food',id:L[0],th:L[0],tipo:'pares',L:mez([...L,...L]),side:()=>foto('basket'),say:[n('Find the pairs!')],txt:'Find the pairs!',lema:L.map(cap).join(', ')+'!',fin:L.map(pal),foto:()=>pared(L)}},
 many(){const w=toca('many',FOOD),k=3+azar(6);return {top:'many',id:w,th:w,grande:1,side:()=>caras(k),steps:[{say:[pal(w),n('How many do we need?')],txt:`${cap(w)}: how many do we need?`,cards:cuantos(k,w,2)}],lema:`${NUM[k-1]}!`,fin:[num(k),n('Good! No food waste!')],foto:()=>`<div class="pared">${caras(k)}${platos(k,w)}</div>`}},
 // --- Taste Kitchen ---
 like(){const v=vz(),w=toca('like',FOOD);return {top:'like',id:w,th:w,side:()=>pic(NI[v]),steps:[{say:[like(v,w)],txt:`I like ${w}.`,cards:mez([w,...otros(FOOD,w,3)]).map(x=>({p:gusta(v,x,1),say:[like(v,x)],ok:x===w}))}],lema:`I like ${w}.`,fin:[like(v,w)],foto:()=>gusta(v,w,1)}},
 dont(){const v=vz(),w=toca('dont',FOOD),[z]=otros(FOOD,w,1);return {top:'dont',id:w,th:w,side:()=>pic(NI[v]),steps:[{say:[no(v,w)],txt:`I don't like ${w}.`,cards:mez([[w,0],[w,1],[z,0],[z,1]]).map(([x,s])=>({p:gusta(v,x,s),say:[gus(v,x,s)],ok:x===w&&!s}))}],lema:`I don't like ${w}.`,fin:[no(v,w)],foto:()=>gusta(v,w,0)}},
 whosay(){const v=vz(),w=toca('whosay',FOOD),s=azar(2),[z]=otros(FOOD,w,1),K=[gus(v,w,s),gus(v,w,!s),gus(v,z,s)];return {top:s?'like':'dont',id:w,th:w,grande:1,side:()=>gusta(v,w,s),steps:[{voz:1,say:[n('What does your friend say?')],txt:'What does your friend say?',cards:mez(K.map((k,i)=>({t:T(k),say:[k],ok:!i})))}],lema:T(K[0]),fin:[K[0]],foto:()=>gusta(v,w,s)}},
 both(){const v=vz(),w=toca('both',FOOD),[z,y]=otros(FOOD,w,2);return {top:'dont',id:w,th:w,side:()=>pic(NI[v]),steps:[{say:[like(v,w),no(v,z)],txt:`I like ${w}. I don't like ${z}.`,cards:mez([[[w,1],[z,0]],[[w,0],[z,1]],[[y,1],[z,0]],[[w,1],[y,0]]].map((L,i)=>({p:dosGustos(v,L),say:L.map(([x,s])=>gus(v,x,s)),ok:!i})))}],lema:`I like ${w}. I don't like ${z}.`,fin:[like(v,w),no(v,z)],foto:()=>dosGustos(v,[[w,1],[z,0]])}},
 // the truth about the child who plays: both answers are right
 me(){const v=vz(),w=toca('me',FOOD);return {top:'like',id:w,th:w,libre2:1,side:()=>foto(w),steps:[{voz:1,say:[doyou(w),n('Tell us!')],txt:`Do you like ${w}? Tell us!`,cards:[{t:`I like ${w}.`,say:[like(v,w)],ok:true,s:1},{t:`I don't like ${w}.`,say:[no(v,w)],ok:true,s:0}]}],foto:()=>gusta(v,w,Q.dicho.s)}},
 // the team chooses something to try: every answer is right
 probar(){const L=mez(FOOD).slice(0,6);return {top:'news',id:'new',th:'eatm',libre2:1,side:()=>foto(una(['eatm','eatf'])),steps:[{say:[n('Try new things!'),n('Choose a new food!')],txt:'Try new things! Choose a new food!',cols:3,cards:L.map(x=>({p:foto(x),t:`Let's try ${x}!`,w:x,say:[n(`Let's try ${x}!`)],ok:true}))}],foto:()=>foto(Q.dicho.w)}},
 dilike(){const v=vz(),w=toca('dilike',FOOD),s=azar(2),k=gus(v,w,s);return dice(s?'like':'dont',w,w,gusta(v,w,s),'What does your friend say?',T(k),[k])},
 // --- Games Garden ---
 game(){const w=toca('game',GAME);return {top:'game',id:w,th:w,side:()=>foto('party'),steps:[{say:[n('Find the game!'),pal(w)],txt:`Find the game! ${cap(w)}!`,cards:mez(GAME).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 freeze(){const w=una(TODO);return {...dice('ask',w,'statues',foto(w),`Do you like ${w}?`,'Yes, I do. No, I don’t.',[doyou(w),resp('f',1),resp('m',0)]),musica:1,luego:doyou(w),say:[n('Dance with the music!')],txt:'Dance with the music!'}},
 ask(){const v=vz(),w=toca('ask',TODO),s=azar(2);return {top:'ask',id:w,th:w,grande:1,side:()=>gusta(v,w,s),steps:[{voz:1,say:[doyou(w),n('What does your friend say?')],txt:`Do you like ${w}?`,cards:mez([1,0]).map(x=>({t:T(resp(v,x)),say:[resp(v,x)],ok:x===s}))}],lema:T(resp(v,s)),fin:[doyou(w),resp(v,s)],foto:()=>gusta(v,w,s)}},
 oye(){const v=vz(),w=toca('oye',GAME),s=azar(2),[z]=otros(GAME,w,1);return {top:'ask',id:w,th:w,side:()=>pic(NI[v]),steps:[{say:[doyou(w),resp(v,s)],txt:`Do you like ${w}? ${T(resp(v,s))}`,cards:mez([[w,s],[w,1-s],[z,s],[z,1-s]]).map(([x,q])=>({p:gusta(v,x,q),say:[gus(v,x,q)],ok:x===w&&q===s}))}],lema:`Do you like ${w}? ${T(resp(v,s))}`,fin:[doyou(w),resp(v,s)],foto:()=>gusta(v,w,s)}},
 rules(){return enOrden(toca('rules',GAME),'rules')},
 whatgame(){const w=toca('whatgame',GAME);return {top:'rules',id:w,th:w,side:()=>vacio(),steps:[{say:[...RULES[w].map(n),n('What game is it?')],txt:RULES[w].join(' '),cards:mez(GAME).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[...RULES[w].map(n),pal(w)],foto:()=>foto(w)}},
 // which question? the answer is in the picture
 quest(){const v=vz(),w=toca('quest',TODO),z=otros(TODO,w,2);return {top:'ask',id:w,th:w,grande:1,side:()=>pide(v,w),steps:[{voz:1,say:[n('What do you say?')],txt:'What do you say?',cards:mez([w,...z]).map(x=>({t:`Do you like ${x}?`,say:[doyou(x)],ok:x===w}))}],lema:`Do you like ${w}?`,fin:[doyou(w),resp(v,1)],foto:()=>pide(v,w)}},
 // --- World Party ---
 wgame(){const w=toca('wgame',WORLD),c=DE[w];return {top:'world',id:w,th:w,side:()=>mundo(c),steps:[{say:[desde(c),n('Find the game!')],txt:`This game is from ${c}. Find the game!`,cards:mez(WORLD).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w),desde(c)],foto:()=>`<div class="pared">${foto(w)}${mundo(c)}</div>`}},
 parcel(){const L=mez(FOOD).slice(0,2);return {top:'ask',id:L[0],th:'parcel',tipo:'parcel',L:[...L,una(GAME)],side:()=>foto('pass the parcel'),say:[n('Pass the parcel!')],txt:'Pass the parcel!',lema:'Pass the parcel!',fin:[pal('pass the parcel'),desde('the United Kingdom')],foto:()=>`<div class="pared">${foto('pass the parcel')}${mundo('the United Kingdom')}</div>`}},
 wfrom(){const w=toca('wfrom',WORLD),C=Object.values(DE);return {top:'world',id:w,th:'world',grande:1,side:()=>foto(w),steps:[{say:[pal(w),n('Where is this game from?')],txt:'Where is this game from?',cards:mez(C).map(c=>({p:mundo(c),t:cap(c),say:[desde(c)],ok:c===DE[w]}))}],lema:`This game is from ${DE[w]}.`,fin:[pal(w),desde(DE[w])],foto:()=>`<div class="pared">${foto(w)}${mundo(DE[w])}</div>`}},
 wrules(){return enOrden(toca('wrules',WORLD.slice(0,2)),'rules')},
 pinata(){const w=toca('pinata',FOOD);return {top:'food',id:w,th:'the piñata',tipo:'golpe',side:()=>mundo('Mexico'),say:[n('Hit the piñata!')],txt:'Hit the piñata!',steps:[{say:[n(`Find the ${w}!`)],txt:`Find the ${w}!`,cols:3,cards:mez([w,...otros(FOOD,w,5)]).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w),pal('the piñata'),desde('Mexico')],foto:()=>`<div class="pared">${foto(w)}${foto('the piñata')}</div>`}}
};
// three amounts: too little, right, too much
function cuantos(k,w,d,p=1){d=Math.min(d,k-1)||1;return (k+d>30?[k-2*d,k-d,k]:k>1?[k-d,k,k+d]:[k,k+1,k+2]).map(x=>({p:p?platos(x,w):'',t:p?NUM[x-1]:`${x} · ${NUM[x-1]}`,x,say:x===k?[n('Good! No food waste!')]:[num(x),n(x>k?"That's too much food!":'We need more food!')],ok:x===k}))}
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>pic(una(['girl','boy','girl2','boy2'])),say:[n(q)],txt:q,lema:a,fin}}
// each place: first the words (tour), then the rounds in teaching order
const EST={
 shop:{n:'Party Shop',k:'#b0402c',p:()=>foto('shop'),tour:FOOD.map(w=>({p:foto(w),t:w,say:pal(w)})),j:['find','lista','pop','missing','many','pares']},
 kitchen:{n:'Taste Kitchen',k:'#a8385c',p:()=>gusta('f','pizza',1),tour:[['f','apples',1],['m','oranges',1],['f','cheese',0],['m','carrots',0]].map(([v,w,s])=>({p:gusta(v,w,s),t:T(gus(v,w,s)).replace("'",'’'),say:gus(v,w,s)})),j:['like','dont','whosay','me','both','probar','dilike']},
 garden:{n:'Games Garden',k:'#1f7a45',p:()=>foto('tag'),tour:GAME.map(w=>({p:foto(w),t:w,say:pal(w)})),j:['game','ask','rules','oye','freeze','quest','whatgame']},
 world:{n:'World Party',k:'#1f5f9e',p:()=>mundo(),tour:WORLD.map(w=>({p:`<div class="pared">${foto(w)}${mundo(DE[w])}</div>`,t:cap(w),say:[pal(w),desde(DE[w])]})),j:['wgame','parcel','wfrom','pinata','wrules']}};
