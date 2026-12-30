'use strict';
// ---------- words of Topic 5, Our class song ----------
const ACT=['catch','climb','dance','draw','ride a bike','sing','swim','throw'],AUD=['clap','listen','smile','watch'],TODO=[...ACT,...AUD];
// two things to do together: every pair is recorded with "We can" and "Let's"
const PAR=[['sing','dance'],['sing','clap'],['dance','clap'],['watch','listen'],['listen','clap'],['smile','clap'],['throw','catch'],['swim','climb'],['draw','sing'],['watch','smile']];
const SD='draw dad drum dog doll'.split(' '),NOSD='cat car train sing climb swim'.split(' '); // the sound in "dance", and words without it
const AMI=[['girl','f'],['boy','m'],['girl2','f'],['boy2','m']];
const MALP=['shout','talk','sleep','phone','fight','run'],BUENO={help:'Help.',share:'Share.',care:'Take care.'},MALO=['push','fight','shout'];
const TOP={act:'Action words',d:'The sound in “dance”',can:'I can…',cant:'I can’t…',help:'Help your friends!',aud:'Clap, listen, smile, watch',we:'We can…',good:'Good audience',lets:'Let’s…',idea:'Great idea!',lon:'Street artists in London'};
const cap=w=>w[0].toUpperCase()+w.slice(1),n=t=>'n|'+t,pal=w=>n(cap(w)+'.');
const azar=k=>Math.floor(Math.random()*k),una=a=>a[azar(a.length)];
const mez=a=>{a=[...a];for(let i=a.length;i>1;){const j=azar(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const otros=(L,w,k)=>mez(L.filter(x=>x!==w)).slice(0,k);
// next word of a list: every word once before repeating, and words that were difficult come back
function toca(tipo,L){const d=S.dif.filter(x=>x.startsWith(tipo+':')).map(x=>x.split(':')[1]).filter(x=>L.includes(x)&&x!==S.ult[tipo]);
 let w;if(d.length&&Math.random()<.5)w=una(d);else{let u=S.uso[tipo]||[];let r=L.filter(x=>!u.includes(x));if(!r.length){u=[];r=L.filter(x=>x!==S.ult[tipo])}w=una(r);S.uso[tipo]=[...u,w]}S.ult[tipo]=w;return w}
const can=(v,a)=>`${v}|I can ${a}.`,no=(v,a)=>`${v}|I can't ${a}.`,aun=(v,a)=>`${v}|I can't ${a} yet!`,we=(v,a)=>`${v}|We can ${a}.`,lets=(v,a)=>`${v}|Let's ${a}!`,y2=p=>p.join(' and '),vz=()=>una(['f','m']);
const T=s=>s.slice(2); // the words of a sentence, without the voice
const tocaPar=(tipo,L=PAR)=>{const k=toca(tipo,L.map(y2));return L.find(p=>y2(p)===k)};
// three other pairs: two that share an action with the pair, when there are any
const otrosPar=(p,k)=>{const r=mez(PAR.filter(x=>x!==p)),c=r.filter(x=>x.some(a=>p.includes(a)));return [...c.slice(0,2),...r.filter(x=>!c.slice(0,2).includes(x))].slice(0,k)};
const LON=Object.keys(GENTE),they=k=>n(`They can ${k}!`);
// a round: top, id (word to repeat), th (picture for the rail), steps[{say,txt,cards}], side(step), lema, fin, foto
const J={
 // --- Action Studio ---
 find(){const w=toca('find',ACT);return {top:'act',id:w,th:w,side:()=>pic('mic'),steps:[{say:[n(`Can you ${w}?`),n('Find the picture!')],txt:`Can you ${w}? Find the picture!`,cols:3,cards:mez([w,...otros(ACT,w,5)]).map(x=>({p:foto(x),say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 telon(){const w=toca('telon',ACT);return {top:'act',id:w,th:w,grande:1,side:()=>telon(w,Q?Q.mal:0),steps:[{voz:1,say:[n('What can you see?')],txt:'What can you see?',cards:mez([w,...otros(ACT,w,2)]).map(x=>({t:cap(x)+'.',say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 freeze(){const w=toca('freeze',ACT);return {...dice('act',w,w,foto(w),'Act it out!',cap(w)+'!',[pal(w)]),musica:1,say:[n('Dance with the music!')],txt:'Dance with the music!'}},
 drums(){const si=mez(SD).slice(0,3),z=mez(NOSD).slice(0,3);return {top:'d',id:'dance',th:'dance',side:()=>foto('dance'),steps:[{todas:1,lee:1,pond:1,say:[n('Play the drums! Find the words with the sound in dance.'),pal('dance')],txt:'Play the drums! Find the words with the sound in “dance”.',cols:3,cards:mez([...si,...z]).map((x,i)=>({p:tambor(x,i),say:[pal(x)],ok:si.includes(x)}))}],lema:['dance',...si].join(', '),fin:['dance',...si].map(pal),foto:()=>`<div class="pared">${si.map(dib).join('')}</div>`}},
 pares(){const L=mez(ACT).slice(0,3);return {top:'act',id:L[0],th:L[0],tipo:'pares',L:mez([...L,...L]),side:()=>pic('mic'),say:[n('Find the pairs!')],txt:'Find the pairs!',lema:L.map(cap).join(', ')+'!',fin:L.map(pal),foto:()=>pared(L)}},
 missing(){const w=toca('missing',ACT),r=otros(ACT,w,7),muro=mez([w,...r.slice(0,4)]);
  return {top:'act',id:w,th:w,side:()=>vacio(),mira:{say:[n('Look at the pictures!')],muro},steps:[{voz:1,say:[n("What's missing?")],txt:"What's missing?",arriba:pared(muro.map(x=>x===w?null:x)),cards:mez([w,...r.slice(4,6)]).map(x=>({t:cap(x)+'.',say:[pal(x)],ok:x===w}))}],lema:cap(w)+'!',fin:[pal(w)],foto:()=>foto(w)}},
 // --- Can-do Park ---
 can(){const [f,v]=una(AMI),w=toca('can',ACT);return {top:'can',id:w,th:w,side:()=>pic(f),steps:[{say:[can(v,w)],txt:`I can ${w}.`,cards:mez([w,...otros(ACT,w,3)]).map(x=>({p:puede(f,[[x,1]]),say:[can(v,x)],ok:x===w}))}],lema:`I can ${w}.`,fin:[can(v,w)],foto:()=>puede(f,[[w,1]])}},
 cant(){const [f,v]=una(AMI),w=toca('cant',ACT),[z]=otros(ACT,w,1);return {top:'cant',id:w,th:w,side:()=>pic(f),steps:[{say:[no(v,w)],txt:`I can't ${w}.`,cards:mez([[w,0],[w,1],[z,0],[z,1]]).map(([x,s])=>({p:puede(f,[[x,s]]),say:[(s?can:no)(v,x)],ok:x===w&&!s}))}],lema:`I can't ${w}.`,fin:[no(v,w)],foto:()=>puede(f,[[w,0]])}},
 whosay(){const [f,v]=una(AMI),w=toca('whosay',ACT),s=azar(2),[z]=otros(ACT,w,1),K=[(s?can:no)(v,w),(s?no:can)(v,w),(s?can:no)(v,z)];return {top:s?'can':'cant',id:w,th:w,grande:1,side:()=>puede(f,[[w,s]]),steps:[{voz:1,say:[n('What does your friend say?')],txt:'What does your friend say?',cards:mez(K.map((k,i)=>({t:T(k),say:[k],ok:!i})))}],lema:T(K[0]),fin:[K[0]],foto:()=>puede(f,[[w,s]])}},
 both(){const [f,v]=una(AMI),w=toca('both',ACT),[z,y]=otros(ACT,w,2);return {top:'cant',id:w,th:w,side:()=>pic(f),steps:[{say:[can(v,w),no(v,z)],txt:`I can ${w}. I can't ${z}.`,cards:mez([[[w,1],[z,0]],[[w,0],[z,1]],[[y,1],[z,0]],[[w,1],[y,0]]].map((L,i)=>({p:puede(f,L),say:L.map(([x,s])=>(s?can:no)(v,x)),ok:!i})))}],lema:`I can ${w}. I can't ${z}.`,fin:[can(v,w),no(v,z)],foto:()=>puede(f,[[w,1],[z,0]])}},
 // the truth about the child who plays: both answers are right
 me(){const v=vz(),w=toca('me',ACT);return {top:'can',id:w,th:w,libre2:1,side:()=>foto(w),steps:[{voz:1,say:[n(`Can you ${w}?`),n('Tell us!')],txt:`Can you ${w}? Tell us!`,cards:[{t:`I can ${w}!`,say:[can(v,w)],ok:true,s:1},{t:`I can't ${w}… yet!`,say:[aun(v,w)],ok:true,s:0}]}],foto:()=>puede('',[[w,Q.dicho.s]]).replace('viewBox="0 0 280 200"','viewBox="108 0 190 200"')}},
 help(){const w=toca('help',['climb','draw','ride a bike','swim','catch','throw']),[a,b]=mez(AMI.filter(x=>x[1]==='m')).slice(0,1).concat(mez(AMI.filter(x=>x[1]==='f')).slice(0,1)),[z]=otros(ACT,w,1);return {top:'help',id:w,th:'help',grande:1,side:k=>k?pic('up'):amigos(a[0],b[0],w),steps:[
   {voz:1,say:[aun('m',w),n('What do you say?')],txt:`I can't ${w}… yet! What do you say?`,cards:mez([{t:'Can I help?',say:['f|Can I help?'],ok:true},{t:`I can ${z}.`,say:[can('f',z)],ok:false},{t:`I can't ${z}.`,say:[no('f',z)],ok:false}])},
   {todas:1,say:[n('Help your friends!'),n('Touch the friends who help.')],txt:'Touch the friends who help.',cols:3,cards:mez([...Object.keys(BUENO).map(x=>({p:dib(x),say:[n(BUENO[x])],ok:true})),...MALO.map(x=>({p:dib(x),say:[n('No!')],ok:false}))])}],lema:'Can I help?',fin:['f|Can I help?','m|Yes, please!',n('Help your friends!')],foto:()=>`<div class="pared">${Object.keys(BUENO).map(dib).join('')}</div>`}},
 dican(){const [f,v]=una(AMI),w=toca('dican',ACT),s=azar(2),k=(s?can:no)(v,w);return dice(s?'can':'cant',w,w,puede(f,[[w,s]]),'What does your friend say?',T(k),[k])},
 // --- Star Theatre ---
 aud(){const w=toca('aud',AUD),v=vz();return {top:'aud',id:w,th:w,side:()=>pic('audience'),steps:[{say:[we(v,w)],txt:`We can ${w}.`,cards:mez(AUD).map(x=>({p:foto(x),say:[we(v,x)],ok:x===w}))}],lema:`We can ${w}.`,fin:[we(v,w)],foto:()=>foto(w)}},
 good(){const M=mez(MALP).slice(0,2);return {top:'good',id:'audience',th:'audience',side:()=>pic('audience'),steps:[{todas:1,say:[n('Be a good audience!'),n('Touch the good audience.')],txt:'Be a good audience! Touch the good audience.',cols:3,cards:mez([...AUD.map(x=>({p:foto(x),say:[pal(x)],ok:true})),...M.map(x=>({p:dib(x),say:[n('No!')],ok:false}))])}],lema:'Clap, listen, smile, watch!',fin:[n('Be a good audience!'),...AUD.map(pal)],foto:()=>pared(AUD)}},
 wecan(){const p=tocaPar('wecan'),v=vz();return {top:'we',id:y2(p),th:p[0],side:()=>pic('stage'),steps:[{say:[we(v,y2(p))],txt:`We can ${y2(p)}.`,cards:mez([p,...otrosPar(p,3)]).map(x=>({p:dos(...x),say:[we(v,y2(x))],ok:x===p}))}],lema:`We can ${y2(p)}.`,fin:[we(v,y2(p))],foto:()=>dos(...p)}},
 saywe(){const p=tocaPar('saywe'),v=vz();return {top:'we',id:y2(p),th:p[1],grande:1,side:()=>dos(...p),steps:[{voz:1,say:[n('What do you say?')],txt:'What do you say?',cards:mez([p,...otrosPar(p,2)]).map(x=>({t:`We can ${y2(x)}.`,say:[we(v,y2(x))],ok:x===p}))}],lema:`We can ${y2(p)}.`,fin:[we(v,y2(p))],foto:()=>dos(...p)}},
 talent(){const a=toca('talent',ACT),b=toca('talentb',AUD),v=vz();return {...dice('we',a,a,talento(a,b),'Act it out!',`We can ${a}. We can ${b}.`,[we('f',a),we('m',b)]),say:[n('Talent show!'),n('Show time for your team!'),pal(a),n('Now, the audience!'),pal(b)],txt:`Talent show! Your team: ${a}! The audience: ${b}!`}},
 // --- London Street ---
 lon(){const k=toca('lon',LON);return {top:'lon',id:k,th:'bigben',side:()=>londres(),steps:[{say:[n('Look at the street show!'),they(k)],txt:`They can ${k}!`,cards:mez(LON).map(x=>({p:calle(x),say:[they(x)],ok:x===k}))}],lema:`They can ${k}!`,fin:[they(k)],foto:()=>calle(k)}},
 lets(){const p=tocaPar('lets'),v=vz();return {top:'lets',id:y2(p),th:p[0],side:()=>pic(v==='f'?'girl':'boy'),steps:[{say:[lets(v,y2(p))],txt:`Let's ${y2(p)}!`,cards:mez([p,...otrosPar(p,3)]).map(x=>({p:dos(...x),say:[lets(v,y2(x))],ok:x===p}))}],lema:`Let's ${y2(p)}!`,fin:[lets(v,y2(p)),`${v==='f'?'m':'f'}|Great idea!`],foto:()=>dos(...p)}},
 idea(){const w=toca('idea',TODO),[z,y]=otros(ACT,w,2);return {top:'idea',id:w,th:'idea',grande:1,side:()=>amigos('boy','girl',w),steps:[{voz:1,say:[lets('m',w),n('What do you say?')],txt:`Let's ${w}! What do you say?`,cards:mez([{t:'Great idea!',say:['f|Great idea!'],ok:true},{t:`They can ${una(LON)}!`,ok:false},{t:'Can I help?',say:['f|Can I help?'],ok:false}].map(c=>c.say?c:{...c,say:[n(c.t)]}))}],lema:'Great idea!',fin:[lets('m',w),'f|Great idea!'],foto:()=>amigos('boy','girl',w)}},
 saythey(){const k=toca('saythey',LON);return {top:'lon',id:k,th:'bigben',grande:1,side:()=>calle(k),steps:[{voz:1,say:[n('What can they do?')],txt:'What can they do?',cards:mez([k,...otros(LON,k,2)]).map(x=>({t:`They can ${x}!`,say:[they(x)],ok:x===k}))}],lema:`They can ${k}!`,fin:[they(k)],foto:()=>calle(k)}},
 // the team has the idea, and everybody does it: every answer is right
 propose(){const v=vz(),L=mez(TODO).slice(0,6);return {top:'lets',id:'idea',th:'idea',libre2:1,side:()=>pic('idea'),steps:[{say:[n('Choose an action!')],txt:"Choose an action! Let's…",cols:3,cards:L.map(x=>({p:foto(x),t:`Let's ${x}!`,w:x,say:[lets(v,x),`${v==='f'?'m':'f'}|Great idea!`],ok:true}))}],foto:()=>foto(Q.dicho.w)}},
 dilets(){const p=tocaPar('dilets'),v=vz();return dice('lets',y2(p),p[0],dos(...p),'What do you say?',`Let's ${y2(p)}!`,[lets(v,y2(p)),`${v==='f'?'m':'f'}|Great idea!`])}
};
function dice(top,id,th,p,q,a,fin){return {top,id,th,tipo:'dice',p,side:()=>pic(una(['girl','boy','girl2','boy2'])),say:[n(q)],txt:q,lema:a,fin}}
// each place: first the words (tour), then the rounds in teaching order
const EST={
 studio:{n:'Action Studio',k:'#a8385c',p:()=>foto('dance'),tour:ACT.map(w=>({p:foto(w),t:w,say:pal(w)})),j:['find','telon','drums','freeze','missing','pares']},
 park:{n:'Can-do Park',k:'#1f7a45',p:()=>puede('girl',[['climb',1]]),tour:['swim','draw','climb','ride a bike'].map((w,i)=>({p:puede(AMI[i][0],[[w,i<2?1:0]]),t:(i<2?'I can ':'I can’t ')+w+'.',say:(i<2?can:no)(AMI[i][1],w)})),j:['can','cant','whosay','me','both','help','dican']},
 theatre:{n:'Star Theatre',k:'#6a3fa8',p:()=>foto('clap'),tour:AUD.map((w,i)=>({p:foto(w),t:w,say:pal(w)})),j:['aud','good','wecan','saywe','talent']},
 london:{n:'London Street',k:'#1f5f9e',p:()=>londres(),tour:[{p:londres(),t:'London',say:n('This is London.')},...['sing','dance','throw and catch'].map(k=>({p:calle(k),t:`They can ${k}!`,say:they(k)}))],j:['lon','lets','idea','saythey','propose','dilets']}};
// ---------- our class song: an old London tune (London Bridge, traditional), with words by the class ----------
const INS=['drum','guitar','trumpet','maracas'];
// each line: [notes, beats]; "·" at the end of a piece = the word goes on
const MEL=[[[67,69,67,65,64,65,67],[1.5,.5,1,1,1,1,2]],[[62,64,65],[1,1,2]],[[64,65,67],[1,1,2]],[[67,69,67,65,64,65,67],[1.5,.5,1,1,1,1,2]],[[62,67,64,60],[2,1,2,3]]];
const BAJO=[48,48,43,48,48,48,43,48]; // one chord for every four beats
const ESTR=a=>{const b=a==='ride a bike',l=b?'I can ride, ride, ride a bike!':`I can ${a}, ${a}, ${a}, ${a}, ${a}!`,c=b?'ride a bike,':`I can ${a},`;return [l,c,c,l,'Watch and lis· ten!'].map(x=>x.split(' '))};
const CORO=['We can sing and we can dance,','we can clap,','we can clap,','We can sing and we can dance,','all to· geth· er!'].map(x=>x.split(' '));
const verso=(v,a)=>a==='ride a bike'?'f|I can ride, ride, ride a bike!':`${v}|I can ${a}, ${a}, ${a}!`,coro=v=>`${v}|We can sing, we can dance, we can clap together!`;
