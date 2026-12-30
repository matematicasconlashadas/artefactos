'use strict';
// ---------- words of Topic 4, Our pet care game ----------
const PETS=['bird','cat','dog','fish','guinea pig','hamster','lizard','rabbit'],ACT=['feed','wash','hug','play with'];
// what is good for each pet: nobody baths a hamster or hugs a fish
const BIEN={bird:['feed','wash','play with'],cat:ACT,dog:ACT,fish:['feed','play with'],'guinea pig':ACT,hamster:['feed','hug','play with'],lizard:['feed','wash','play with'],rabbit:ACT};
const FULL=PETS.filter(p=>BIEN[p].length===4),con=a=>PETS.filter(p=>BIEN[p].includes(a)),MAL=['shout','hit','kick'];
const IH='lizard rabbit sister six pink kick'.split(' '),NOIH='cat dog bird car drum sad train'.split(' '); // the sound in "fish", and words without it
const AMI=[['girl','f'],['boy','m'],['girl2','f'],['boy2','m']],PER=[['girlp','f'],['boyp','m']];
const TOP={pet:'Pet words',ih:'The sound in “fish”',got:'I’ve got a…',havent:'I haven’t got a…',act:'Feed, wash, hug, play with',my:'I wash my…',help:'Can I help?',kind:'Be kind to animals!',peru:'Pets in Peru'};
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,ese=w=>`It's a ${w}.`;
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).filter(x=>L.includes(x)&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const got=(v,p)=>`${v}|I've got a ${p}.`,no=(v,p)=>`${v}|I haven't got a ${p}.`,yo=(v,a,p)=>`${v}|I ${a} my ${p}.`,vz=()=>una(['f','m']);
const T=s=>s.slice(2); // the words of a sentence, without the voice
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const J={
 // --- Pet Park ---
 find(){const w=toca('find',PETS);return {top:'pet',id:w,th:w,side:()=>pic('pets'),steps:[{say:[n(`Find the ${w}!`)],txt:`Find the ${w}!`,cols:3,cards:mez([w,...otros(PETS,w,5)]).map(x=>({p:escondido(x),r:foto(x),say:[n(ese(x))],ok:x===w}))}],lema:ese(w),fin:[n(ese(w))],foto:()=>foto(w)}},
 box(){const w=toca('box',PETS);return {top:'pet',id:w,th:w,grande:1,side:()=>caja(w,Q?Q.mal:0),steps:[{voz:1,say:[n("Who's in the box?")],txt:"Who's in the box?",cards:mez([w,...otros(PETS,w,2)]).map(x=>({t:ese(x),say:[n(ese(x))],ok:x===w}))}],lema:ese(w),fin:[n(ese(w))],foto:()=>foto(w)}},
 pares(){const L=mez(PETS).slice(0,3);return {top:'pet',id:L[0],th:L[0],tipo:'pares',L:mez([...L,...L]),side:()=>pic('pets'),say:[n('Find the pairs!')],txt:'Find the pairs!',lema:L.map(cap).join(', ')+'!',fin:L.map(x=>n(ese(x))),foto:()=>pared(L)}},
 missing(){const w=toca('missing',PETS),r=otros(PETS,w,7),muro=mez([w,...r.slice(0,4)]);
  return {top:'pet',id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the pets!')],muro},steps:[{voz:1,say:[n("Who's missing?")],txt:"Who's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,...r.slice(4,6)]).map(x=>({t:ese(x),say:[n(ese(x))],ok:x===w}))}],lema:ese(w),fin:[n(ese(w))],foto:()=>foto(w)}},
 pond(){const si=mez(IH).slice(0,3),z=mez(NOIH).slice(0,3);return {top:'ih',id:'fish',th:'fish',side:()=>foto('fish'),steps:[{todas:1,lee:1,pond:1,say:[n("Let's go fishing! Catch the words with the sound in fish."),n('Fish.')],txt:'Catch the words with the sound in “fish”.',cols:3,cards:mez([...si,...z]).map((x,i)=>({p:pez(x,i),say:[n(cap(x)+'.')],ok:si.includes(x)}))}],lema:['fish',...si].join(', '),fin:['fish',...si].map(x=>n(cap(x)+'.')),foto:()=>`<div class="pared">${si.map(dib).join('')}</div>`}},
 dibox(){const w=toca('dibox',PETS);return dice('pet',w,w,foto(w),'What pet is it?',ese(w),[n(ese(w))])},
 // --- Friends Street ---
 got(){const [f,v]=una(AMI),w=toca('got',PETS);return {top:'got',id:w,th:w,side:()=>pic(f),steps:[{say:[got(v,w)],txt:`I've got a ${w}.`,cards:mez([w,...otros(PETS,w,3)]).map(x=>({p:tiene(f,[[x,1]]),say:[got(v,x)],ok:x===w}))}],lema:`I've got a ${w}.`,fin:[got(v,w)],foto:()=>tiene(f,[[w,1]])}},
 havent(){const [f,v]=una(AMI),w=toca('havent',PETS),[z]=otros(PETS,w,1);return {top:'havent',id:w,th:w,side:()=>pic(f),steps:[{say:[no(v,w)],txt:`I haven't got a ${w}.`,cards:mez([[w,0],[w,1],[z,0],[z,1]]).map(([x,s])=>({p:tiene(f,[[x,s]]),say:[(s?got:no)(v,x)],ok:x===w&&!s}))}],lema:`I haven't got a ${w}.`,fin:[no(v,w)],foto:()=>tiene(f,[[w,0]])}},
 both(){const [f,v]=una(AMI),w=toca('both',PETS),[z,y]=otros(PETS,w,2);return {top:'havent',id:w,th:w,side:()=>pic(f),steps:[{say:[got(v,w),no(v,z)],txt:`I've got a ${w}. I haven't got a ${z}.`,cards:mez([[[w,1],[z,0]],[[w,0],[z,1]],[[y,1],[z,0]],[[w,1],[y,0]]].map((L,i)=>({p:tiene(f,L),say:L.map(([x,s])=>(s?got:no)(v,x)),ok:!i})))}],lema:`I've got a ${w}. I haven't got a ${z}.`,fin:[got(v,w),no(v,z)],foto:()=>tiene(f,[[w,1],[z,0]])}},
 whosay(){const [f,v]=una(AMI),w=toca('whosay',PETS),s=azar(2),[z]=otros(PETS,w,1),K=[(s?got:no)(v,w),(s?no:got)(v,w),(s?got:no)(v,z)];return {top:s?'got':'havent',id:w,th:w,grande:1,side:()=>tiene(f,[[w,s]]),steps:[{voz:1,say:[n('What does your friend say?')],txt:'What does your friend say?',cards:mez(K.map((k,i)=>({t:T(k),say:[k],ok:!i})))}],lema:T(K[0]),fin:[K[0]],foto:()=>tiene(f,[[w,s]])}},
 // the truth about the child who plays: both answers are right
 me(){const v=vz(),w=toca('me',PETS);return {top:'got',id:w,th:w,libre2:1,side:()=>foto(w),steps:[{voz:1,say:[n('Have you got this pet? Tell us!')],txt:'Have you got this pet? Tell us!',cards:[{t:`I've got a ${w}.`,say:[got(v,w)],ok:true,s:1},{t:`I haven't got a ${w}.`,say:[no(v,w)],ok:true,s:0}]}],foto:()=>tiene('',[[w,Q.dicho.s]]).replace('viewBox="0 0 280 200"','viewBox="110 0 190 200"')}},
 dicot(){const [f,v]=una(AMI),w=toca('dicot',PETS),s=azar(2),k=(s?got:no)(v,w);return dice(s?'got':'havent',w,w,tiene(f,[[w,s]]),'What does your friend say?',T(k),[k])},
 // --- Care Corner ---
 care1(){const v=vz(),p=una(FULL),a=toca('care1',ACT);return {top:'act',id:a,th:p,side:()=>foto(p),steps:[{say:[yo(v,a,p)],txt:`I ${a} my ${p}.`,cards:mez(ACT).map(x=>({p:cuida(p,x),say:[yo(v,x,p)],ok:x===a}))}],lema:`I ${a} my ${p}.`,fin:[yo(v,a,p)],foto:()=>cuida(p,a)}},
 care2(){const v=vz(),a=una(ACT),p=toca('care2',con(a)),[b]=otros(BIEN[p],a,1),z=otros(con(a),p,1)[0],y=otros(con(b),p,1)[0];return {top:'my',id:p,th:p,side:()=>pic(im(a)),steps:[{say:[yo(v,a,p)],txt:`I ${a} my ${p}.`,cards:mez([[p,a],[p,b],[z,a],[y,b]].map(([x,q],i)=>({p:cuida(x,q),say:[yo(v,q,x)],ok:!i})))}],lema:`I ${a} my ${p}.`,fin:[yo(v,a,p)],foto:()=>cuida(p,a)}},
 routine(){const v=vz(),p=toca('routine',FULL);return {top:'act',id:p,th:p,grande:1,side:k=>k?cuida(p,ACT[k-1]):foto(p),intro:[n(`Let's look after the ${p}!`)],steps:ACT.map((a,i)=>({say:[yo(v,a,p)],txt:`I ${a} my ${p}.`,hecho:i,cards:mez(ACT).map(x=>({p:pic(im(x)),say:[n(cap(x)+'.')],ok:x===a}))})),lema:'Well done! Happy pet!',lema2:1,fin:ACT.map(a=>yo(v,a,p)),foto:()=>`<div class="pared">${ACT.map(a=>cuida(p,a)).join('')}</div>`}},
 saycare(){const v=vz(),p=toca('saycare',PETS),a=una(BIEN[p]),[b]=otros(BIEN[p],a,1),z=otros(con(a),p,1)[0],K=[yo(v,a,p),yo(v,b,p),yo(v,a,z)];return {top:'my',id:p,th:p,grande:1,side:()=>cuida(p,a),steps:[{voz:1,say:[n('What does your friend say?')],txt:'What does your friend say?',cards:mez(K.map((k,i)=>({t:T(k),say:[k],ok:!i})))}],lema:T(K[0]),fin:[K[0]],foto:()=>cuida(p,a)}},
 help(){const p=toca('help',PETS),a=una(BIEN[p]),[b]=otros(BIEN[p],a,1),z=otros(con(a),p,1)[0],y=otros(con(b),p,1)[0],o=una(PETS),L=mez(FULL).slice(0,2);
  return {top:'help',id:p,th:p,side:k=>k>1?cuida(p,a):k?pic('boy'):svg(fondo('cat',280)+AR('boy',70,4,140,130)+mas(L[0],0,96,120,88)+mas(L[1],160,96,120,88)+burb([[30,176,16],[62,184,13],[100,178,15],[186,182,14],[218,176,16],[250,184,13]]),'pic','0 0 280 200'),steps:[
   {voz:1,say:['m|I wash my pets!',n('Your friend is busy.'),n('What do you say?')],txt:'What do you say?',cards:mez([{t:'Can I help?',say:['f|Can I help?'],ok:true},{t:`I've got a ${o}.`,say:[got('f',o)],ok:false},{t:`I haven't got a ${o}.`,say:[no('f',o)],ok:false}])},
   {say:['m|Yes, please!',`m|${cap(a)} my ${p}.`],txt:`Yes, please! ${cap(a)} my ${p}.`,cards:mez([[p,a],[p,b],[z,a],[y,b]].map(([x,q],i)=>({p:cuida(x,q),say:[`m|${cap(q)} my ${x}.`],ok:!i})))}],lema:'Can I help?',fin:['f|Can I help?','m|Yes, please!'],foto:()=>cuida(p,a)}},
 mime(){const a=toca('mime',ACT);return dice('act',a,'play',pic(im(a)),'Act it out!',cap(a)+'!',[n(cap(a)+'.')])},
 dicare(){const v=vz(),p=toca('dicare',PETS),a=una(BIEN[p]);return dice('my',p,p,cuida(p,a),'Say it!',`I ${a} my ${p}.`,[yo(v,a,p)])},
 // --- Hello, Peru! ---
 perro(){const D='perudog';return {top:'peru',id:'dog from Peru',th:D,side:()=>pic('peru'),steps:[{say:[n('Find the dog from Peru!')],txt:'Find the dog from Peru!',cards:mez([D,'dog',...otros(['cat','rabbit','guinea pig','lizard'],'',2)]).map(x=>({p:foto(x),say:[x===D?n('This dog is from Peru.'):n(ese(x))],ok:x===D}))}],lema:'This dog is from Peru.',fin:[n('This dog is from Peru. It has got no hair!')],foto:()=>foto(D)}},
 peru1(){const [f,v]=una(PER),w=toca('peru1',['guinea pig','dog','cat','bird','rabbit']),[z,y]=otros(PETS,w,2);return {top:'peru',id:w,th:w,side:()=>peru(f),steps:[{say:[`${v}|Hello! I'm from Peru.`,got(v,w),no(v,z)],txt:`I've got a ${w}. I haven't got a ${z}.`,cards:mez([[[w,1],[z,0]],[[w,0],[z,1]],[[y,1],[z,0]],[[w,1],[y,0]]].map((L,i)=>({p:tiene(f,L),say:L.map(([x,s])=>(s?got:no)(v,x)),ok:!i})))}],lema:`I've got a ${w}. I haven't got a ${z}.`,fin:[got(v,w),no(v,z)],foto:()=>tiene(f,[[w,1],[z,0]])}},
 kind(){const L=mez(FULL),A=mez(ACT),M=mez(MAL);return {top:'kind',id:'kind',th:L[0],side:()=>pic('up'),steps:[{todas:1,say:[n('Be kind to animals!'),n('Touch the kind pictures.')],txt:'Be kind to animals! Touch the kind pictures.',cols:3,cards:mez([...[0,1,2].map(i=>({p:cuida(L[i],A[i]),say:[n(cap(A[i])+'.')],ok:true})),...M.map((m,i)=>({p:cuida(L[(i+3)%4],m,1),say:[n('No!')],ok:false}))])}],lema:'Be kind to animals!',fin:[n('Be kind to animals!'),una(['f','m'])+"|I'm kind to animals."],foto:()=>`<div class="pared">${[0,1,2].map(i=>cuida(L[i],A[i])).join('')}</div>`}},
 peru2(){const [f,v]=una(PER),p=toca('peru2',['guinea pig','dog','cat','rabbit']),a=una(ACT),z=otros(FULL,p,3);return {top:'peru',id:p,th:p,side:k=>k>1?cuida(p,a):peru(f),steps:[
   {say:[`${v}|Hello! I'm from Peru.`,got(v,p)],txt:`I've got a ${p}.`,cards:mez([p,...z]).map(x=>({p:foto(x),say:[got(v,x)],ok:x===p}))},
   {say:[yo(v,a,p)],txt:`I ${a} my ${p}.`,cards:mez(ACT).map(x=>({p:cuida(p,x),say:[yo(v,x,p)],ok:x===a}))}],lema:`I've got a ${p}. I ${a} my ${p}.`,fin:[got(v,p),yo(v,a,p),n('Pets are special everywhere!')],foto:()=>cuida(p,a)}},
 diperu(){const [f,v]=una(PER),p=toca('diperu',['guinea pig','dog','cat','rabbit','bird']);return dice('peru',p,p,tiene(f,[[p,1]]),'What does your friend say?',`I've got a ${p}.`,[got(v,p)])}
};
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>pic(una(['girl','boy','girl2','boy2'])),say:[n(q)],txt:q,lema:a,fin}}
// each place: first the words (tour), then the rounds in teaching order
const EST={
 park:{n:'Pet Park',k:'#1f7a45',p:()=>foto('dog'),tour:PETS.map(w=>({p:foto(w),t:w,say:n(ese(w))})),j:['find','box','pond','missing','pares','dibox']},
 friends:{n:'Friends Street',k:'#a8385c',p:()=>tiene('girl',[['cat',1]]),tour:['dog','fish','cat','hamster'].map((w,i)=>({p:tiene(AMI[i][0],[[w,i<2?1:0]]),t:(i<2?'I’ve got a ':'I haven’t got a ')+w+'.',say:(i<2?got:no)(AMI[i][1],w)})),j:['got','havent','whosay','both','me','dicot']},
 care:{n:'Care Corner',k:'#0f6e80',p:()=>cuida('rabbit','wash'),tour:ACT.map(w=>({p:pic(im(w)),t:w,say:n(cap(w)+'.')})),j:['care1','care2','routine','saycare','help','mime','dicare']},
 peru:{n:'Hello, Peru!',k:'#8a3a1c',p:()=>pic('peru'),tour:[['peru','Peru','This is Peru.'],['machu','the mountains','Look at the mountains!'],['guinea pig','a pet in Peru','Guinea pigs are pets in Peru.'],['perudog','a dog from Peru','This dog is from Peru. It has got no hair!']].map(([k,t,s])=>({p:dib(k),t,say:n(s)})),j:['perro','peru1','kind','peru2','diperu']}};
// ---------- the board: 20 squares in a ring ----------
const TAB=['start','dog','feed','rabbit','wash','help','bird','play with','cat','hug','again','fish','feed','hamster','wash','miss','lizard','hug','guinea pig','play with'];
