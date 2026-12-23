import * as X from "./practice.js";
import * as P from "./placement.js";
import { ask, getKey, setKey, errorText, MODEL } from "./claude.js";
import * as cloud from "./cloud.js";
import { initDecor, celebrate as burst, decorateTabs } from "./decor.js";
import { ICONS, STICKERS } from "./icons.js";
import * as M from "./motion.js";
import { initLeaves } from "./leaves.js";
import { FACTS } from "./lang/facts.js";
import * as AU from "./audio.js";
import * as AN from "./anim.js";
function celebrate(t,n){burst(t,n);if(t&&t.getBoundingClientRect)M.flyToXP(t,STICKERS.star);}

// Idioma del curso: ?lang=fr en la dirección o el último elegido (por defecto, "+LANG.lower+").
var LANGS=[{code:"en",name:"Inglés"},{code:"fr",name:"Francés"},{code:"fe",name:"French (in English)",ui:"en"}];
var LANG_CODE=(function(){var ok=function(c){return LANGS.some(function(l){return l.code===c;});};
  try{var q=new URLSearchParams(location.search).get("lang");if(ok(q)){localStorage.setItem("learningall:lang",q);return q;}
  var v=localStorage.getItem("learningall:lang");if(ok(v))return v;}catch(e){}return "en";})();
const L=await import("./lang/"+LANG_CODE+".js");
var COURSE=LANGS.filter(function(l){return l.code===LANG_CODE;})[0],UI_LOCALE=COURSE.ui||"es";
if(COURSE.ui){const I=await import("./i18n.js"),D=await import("./i18n-"+COURSE.ui+".js");I.startUI(COURSE.ui,D.EN);}
var READINGS=L.READINGS||[],CHUNKS=L.CHUNKS||[],PHASES=L.PHASES,BANK=L.BANK,G=L.G,V=L.V,V2=L.V2,TR=L.TR,CATS=L.CATS,PROMPTS=L.PROMPTS,SCENES=L.SCENES,LANG=L.LANG;
await AU.loadAudio(LANG.speech);
X.setLang(LANG_CODE);
function switchLang(code){if(code===LANG_CODE)return;try{localStorage.setItem("learningall:lang",code);}catch(e){}
  var u=new URL(location.href);u.searchParams.delete("lang");u.hash="";location.replace(u.toString());}
var LS=LANG_CODE==="en"?"rutab2:v1":"rutab2:"+LANG_CODE+":v1";
var S={xp:0,days:[],plan:{},level:null,grammar:{},cards:{},cat:"Todas",onboarded:false,startWeek:1,test:null,mode:"estandar",minutes:0,review:[],history:[],myCards:[],cardDir:"en-es"};
// El curso de inglés pasó de 16 a 24 unidades (fase A1–A2 al principio del plan): mueve el
// progreso guardado con la numeración antigua para que cada tarea siga en su unidad.
function migratePlan(o){
  if(!o||!LANG.planV||(o.planV||1)>=LANG.planV)return o;
  if(LANG_CODE==="en"){
    var plan={};for(var k in (o.plan||{})){var m=/^(\d+)-(\d+)$/.exec(k);plan[m?(Number(m[1])+2)+"-"+m[2]:k]=o.plan[k];}o.plan=plan;
    if(o.openWeek){var mo=/^(\d+)-(\d+)$/.exec(o.openWeek);if(mo)o.openWeek=(Number(mo[1])+2)+"-"+mo[2];}
    if(o.onboarded&&o.startWeek)o.startWeek+=8;
    if(o.prompt!=null)o.prompt+=3;
  }
  o.planV=LANG.planV;return o;
}
try{var raw=localStorage.getItem(LS);if(raw){var o0=JSON.parse(raw),v0=o0.planV,o=migratePlan(o0);if(o.planV!==v0)localStorage.setItem(LS,JSON.stringify(o));for(var k in o)S[k]=o[k];if(o.onboarded===undefined&&(o.level||o.xp>0))S.onboarded=true;}}catch(e){}
if(LANG.planV)S.planV=LANG.planV;
function save(){S.updatedAt=Date.now();try{localStorage.setItem(LS,JSON.stringify(S));}catch(e){}queueSync();if(typeof renderSession==="function")renderSession();}
function $(id){return document.getElementById(id);}
function el(tag,attrs,kids){var n=document.createElement(tag);if(attrs)for(var a in attrs){if(a==="text")n.textContent=attrs[a];else if(a==="cls")n.className=attrs[a];else if(a.slice(0,2)==="on")n.addEventListener(a.slice(2),attrs[a]);else n.setAttribute(a,attrs[a]);}(kids||[]).forEach(function(c){if(c!=null)n.appendChild(typeof c==="string"?document.createTextNode(c):c);});return n;}
/* ---------- Textos largos plegados tras un icono de librito con lápiz ---------- */
var foldSeq=0;
function foldAfter(anchor,target,label){
  if(!anchor||!target||!anchor.parentNode)return;
  var id=target.id||("fold-"+(++foldSeq));target.id=id;
  target.classList.add("more-body");target.hidden=true;
  var b=el("button",{cls:"more-btn",type:"button","aria-expanded":"false","aria-controls":id,"aria-label":label||"Leer explicación",title:label||"Leer explicación"});
  b.innerHTML=ICONS.book;
  b.addEventListener("click",function(){var open=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(open));target.hidden=!open;});
  var row=el("div",{cls:"headrow"});anchor.parentNode.insertBefore(row,anchor);row.appendChild(anchor);row.appendChild(b);
}
function foldStatic(){
  document.querySelectorAll(".intro, header .top > div > p, .foldable").forEach(function(t){foldAfter(t.previousElementSibling,t,t.classList.contains("foldable")?"Ver consejos":"Leer explicación");});
}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function addXP(n){S.xp+=n;var t=today();if(S.days.indexOf(t)<0){S.days.push(t);if(S.days.length>400)S.days.shift();}save();renderStats();}
function streak(){var c=0,d=new Date();function k(){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}if(S.days.indexOf(k())<0)d.setDate(d.getDate()-1);while(S.days.indexOf(k())>=0){c++;d.setDate(d.getDate()-1);}return c;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* ---------- Speech ---------- */
// Voces: el navegador trae varias; elegimos la más natural del idioma del curso (o la que el estudiante fije en Ajustes).
var NOVELTY=/^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|eddy|flo|fred|good news|grandma|grandpa|hysterical|jester|junior|kathy|organ|pipe organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)\b/i;
function langVoices(){
  var vs=[];try{vs=speechSynthesis.getVoices()||[];}catch(e){}
  var base=LANG.speech.slice(0,2).toLowerCase();
  return vs.filter(function(v){return v.lang&&v.lang.replace("_","-").toLowerCase().indexOf(base)===0&&!NOVELTY.test(v.name);});
}
function voiceScore(v){
  var n=v.name,sc=0;
  if(/natural|neural/i.test(n))sc+=60;
  if(/enhanced|premium|mejorad|amélior/i.test(n))sc+=45;
  if(/online/i.test(n))sc+=30;
  if(/google/i.test(n))sc+=25;
  if(/siri|samantha|ava|allison|evan|zoe|nicky|daniel|amélie|amelie|audrey|thomas|aurélie/i.test(n))sc+=10;
  if(/compact|espeak|eloquence/i.test(n))sc-=40;
  if(v.lang.replace("_","-").toLowerCase()===LANG.speech.toLowerCase())sc+=15;
  return sc;
}
function rankedVoices(){return langVoices().sort(function(a,b){return voiceScore(b)-voiceScore(a);});}
function bestVoice(){
  var vs=rankedVoices();
  if(S.voice&&S.voice!=="device"){for(var i=0;i<vs.length;i++)if(vs[i].voiceURI===S.voice)return vs[i];}
  return vs[0]||null;
}
try{speechSynthesis.getVoices();}catch(e){}
// Voz: grabación natural si existe (S.voice vacío = recomendado); si no, la mejor voz del dispositivo.
function useRecorded(){return !S.voice;}
function speak(text,rate){speakSeq([text],rate);}
function speakSeq(texts,rate){
  var list=texts.filter(Boolean);
  if(useRecorded()&&list.length&&list.every(AU.hasAudio)){
    try{speechSynthesis.cancel();}catch(e){}
    AU.playRecorded(list,(rate||.95)<.8?0.75:1,function(rest){speakDevice(rest.join(" "),rate);});
    return;
  }
  speakDevice(list.join(" "),rate);
}
function speakDevice(text,rate){
  AU.stopAudio();
  try{var u=new SpeechSynthesisUtterance(text);var v=bestVoice();if(v){u.voice=v;u.lang=v.lang;}else u.lang=LANG.speech;u.rate=rate||.95;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}
}

/* ---------- Plan ---------- */
function weekKey(p,w){return p+"-"+w;}
function keyOfWeek(n){return Math.floor((n-1)/4)+"-"+((n-1)%4);}
function weekInfo(n){return PHASES[Math.floor((n-1)/4)].weeks[(n-1)%4];}
function weekOfTopic(g){var r=null;PHASES.forEach(function(ph,pi){ph.weeks.forEach(function(w,wi){if(r==null&&(w.g===g||(w.x||[]).indexOf(g)>=0))r=pi*4+wi+1;});});return r;}
function startWeek(){return S.startWeek||1;}
var INT_EXTRA=["Repaso de errores todos los días (pestaña Práctica)","Dictado: 15 min al día","Escribe 10 frases propias con la estructura de la unidad","Listening o lectura fuera del sitio: 1 h al día (regístrala en el plan)"];
var ROUTINES={
  estandar:[["10 min","Repaso de errores y tarjetas"],["10 min","Gramática de la unidad y frases escritas"],["10 min","Dictado"],["15 min","Escribir o conversar"]],
  intensivo:[["20 min","Repaso de errores y tarjetas"],["30 min","Gramática + frases escritas"],["20 min","Dictado"],["30 min","Listening fuera del sitio"],["30 min","Lectura en "+LANG.lower+""],["20 min","Escribir o conversar con el tutor"]]
};
function modeKey(){return S.mode==="intensivo"?"intensivo":"estandar";}
function unitTasks(w){return modeKey()==="intensivo"?w.tasks.concat(INT_EXTRA):w.tasks;}
function renderRoutine(){
  var r=$("routine");if(!r)return;r.innerHTML="";
  ROUTINES[modeKey()].forEach(function(x){r.appendChild(el("div",{},[el("b",{text:x[0]}),el("span",{text:x[1]})]));});
}
function modeSeg(onPick){
  var seg=el("div",{cls:"seg",role:"group","aria-label":"Ritmo de estudio"});
  ["estandar","intensivo"].forEach(function(k){seg.appendChild(el("button",{type:"button","aria-pressed":String(modeKey()===k),onclick:function(){S.mode=k;save();track("mode",{mode:k});onPick&&onPick(k);}},[el("b",{text:X.MODES[k].name}),el("span",{text:X.MODES[k].daily})]));});
  return seg;
}
function fmtWeeks(w){if(w<=8)return "~"+w+(w===1?" semana":" semanas");var m=Math.round(w/4.3);return "~"+m+" meses";}
function renderHours(){
  var b=$("hourspanel");if(!b)return;b.innerHTML="";
  var mode=modeKey(),th=currentTheta(),total=(S.minutes||0)/60,since=Math.max(0,((S.minutes||0)-(S.minutesAtTest||0))/60);
  var head=el("h3",{text:"Tu ritmo y el tiempo real"});
  var expl=el("p",{text:"Subir un nivel del MCER suele llevar entre 150 y 250 horas de práctica real (estimaciones habituales; depende de cada persona y de cuánto "+LANG.lower+" oyes y lees fuera del curso). El modo intensivo no reduce esas horas: las concentra en menos semanas. Lo que haces aquí se registra solo; lo que hagas fuera, añádelo con los botones."});
  var kids=[head,expl,modeSeg(function(){renderPlan();renderStats();})];
  var stats=el("div",{cls:"scores"});
  stats.appendChild(el("div",{},[el("span",{cls:"label",text:"Horas registradas"}),el("b",{text:total.toFixed(1)+" h"})]));
  if(th!=null){
    var h=X.hoursToNext(th);
    if(h.to){
      var left=Math.max(0,Math.round(h.hours-since));
      stats.appendChild(el("div",{},[el("span",{cls:"label",text:"Para llegar a "+h.to}),el("b",{text:"~"+left+" h"})]));
      stats.appendChild(el("div",{},[el("span",{cls:"label",text:"A ritmo "+X.MODES[mode].name.toLowerCase()}),el("b",{text:fmtWeeks(X.weeksNeeded(h.hours,mode,since))})]));
    }else stats.appendChild(el("div",{},[el("span",{cls:"label",text:"Nivel"}),el("b",{text:"C2: mantenimiento"})]));
  }else stats.appendChild(el("div",{},[el("span",{cls:"label",text:"Siguiente nivel"}),el("b",{text:"Haz el test"})]));
  kids.push(stats);
  var logRow=el("div",{cls:"row"},[el("span",{cls:"note",text:"Estudié fuera del sitio:"})]);
  [[15,"+15 min"],[30,"+30 min"],[60,"+1 h"]].forEach(function(x){logRow.appendChild(el("button",{cls:"btn ghost",type:"button",text:x[1],onclick:function(){logMin(x[0]);addXP(Math.round(x[0]/5));track("hours_logged",{min:x[0]});renderHours();}}));});
  kids.push(logRow);
  var panel=el("div",{cls:"panel",style:"display:grid;gap:12px"},kids);b.appendChild(panel);foldAfter(head,expl,"Por qué estas horas");
}
function renderStartBanner(){
  var b=$("startbanner");b.innerHTML="";var sw=startWeek(),w=weekInfo(sw);
  var txt=S.test?"Nivel "+S.level+". ":"";
  var todo=[];
  var due=dueCount();if(due)todo.push(el("a",{href:"#practica",text:"Tienes "+due+" frases para repasar hoy →",onclick:function(){S.pmode="repaso";save();}}));
  if(S.lastCheck==null||X.dayNumber()-S.lastCheck>=7)todo.push(el("a",{href:"#practica",text:"Toca el control semanal →",onclick:function(){S.pmode="control";save();}}));
  b.appendChild(el("div",{cls:"panel startcard"},[
    el("div",{style:"display:grid;gap:4px;min-width:0"},[el("span",{cls:"label",text:"Tu punto de partida"}),el("h3",{text:"Unidad "+sw+" · "+w.t}),el("p",{cls:"note",text:txt+(sw>1?"Las unidades anteriores quedan como repaso opcional.":"Recorres el plan completo desde el principio.")})].concat(todo)),
    el("a",{cls:"btn ghost",href:"#test",text:S.test?"Repetir el test":"Hacer el test"})
  ]));
}
function renderPlan(){
  renderStartBanner();renderExam();renderHours();renderRoutine();
  var box=$("phases");box.innerHTML="";var sw=startWeek(),weak=(S.test&&S.test.weak)||[];
  PHASES.forEach(function(ph,pi){
    var sec=el("div",{cls:"phase"},[el("div",{cls:"phase-head"},[el("h3",{text:ph.name}),el("span",{cls:"label",text:ph.range+" · "+(modeKey()==="intensivo"?"2 unidades por semana":"1 unidad por semana")})])]);
    ph.weeks.forEach(function(w,wi){
      var n=pi*4+wi+1,key=weekKey(pi,wi),done=S.plan[key]||[];
      var tasks=unitTasks(w),count=tasks.filter(function(_,ti){return !!done[ti];}).length;
      var d=el("details",{cls:"week"+(n<sw?" before":"")+(n===sw?" here":"")});
      if(S.openWeek===key||(!S.openWeek&&n===sw))d.open=true;
      d.addEventListener("toggle",function(){if(d.open){S.openWeek=key;save();}});
      var meter=el("span",{cls:"meter"},[el("i",{style:"width:"+(count/tasks.length*100)+"%"})]);
      var tag=null;
      if(n===sw)tag=el("span",{cls:"chip",text:"Empiezas aquí"});
      else if(n<sw&&weak.indexOf(w.g)>=0)tag=el("span",{cls:"chip b2",text:"Repasa este tema"});
      else if(n<sw)tag=el("span",{cls:"chip muted",text:"Repaso opcional"});
      d.appendChild(el("summary",{},[el("span",{cls:"wk",text:"U"+String(n).padStart(2,"0")}),el("span",{cls:"wtitle"},[document.createTextNode(w.t+" "),tag]),meter,el("span",{cls:"note",text:count+"/"+tasks.length})]));
      var ul=el("ul");
      tasks.forEach(function(t,ti){
        var cb=el("input",{type:"checkbox",id:"t"+key+"-"+ti});cb.checked=!!done[ti];
        cb.addEventListener("change",function(){var arr=S.plan[key]||[];arr[ti]=cb.checked;S.plan[key]=arr;if(cb.checked){addXP(15);celebrate(cb.closest("label")||cb,5);}save();track("task",{unit:n,task:t.slice(0,80),done:cb.checked});renderPlan();renderStats();});
        ul.appendChild(el("li",{cls:(done[ti]?"done":"")+(ti>=w.tasks.length?" extra":"")},[el("label",{for:"t"+key+"-"+ti},[cb,el("span",{text:t})])]));
      });
      ul.appendChild(el("li",{},[el("a",{href:"#gramatica",text:"Abrir el tema de gramática →",onclick:function(){S.gsel=w.g;save();}})]));
      (w.x||[]).forEach(function(xg){if(!G[xg])return;var sc=S.grammar[xg];ul.appendChild(el("li",{cls:"xtopic"},[el("a",{href:"#gramatica",text:"Tema extra: "+G[xg].t+(sc!=null?" ("+sc+"/4)":"")+" →",onclick:function(){S.gsel=xg;save();}})]));});
      d.appendChild(ul);sec.appendChild(d);
    });
    box.appendChild(sec);
  });
}
function planPct(){var tot=0,dn=0,sw=startWeek();PHASES.forEach(function(ph,pi){ph.weeks.forEach(function(w,wi){if(pi*4+wi+1<sw)return;var t=unitTasks(w),d=S.plan[weekKey(pi,wi)]||[];tot+=t.length;t.forEach(function(_,ti){if(d[ti])dn++;});});});return tot?Math.round(dn/tot*100):0;}

/* ---------- Header ---------- */
var LEVELS=["A1","A2","B1","B2","C1","C2"];
function renderStats(){
  $("xp").textContent=S.xp;$("streak").textContent=streak()+"d";$("planpct").textContent=planPct()+"%";$("hours").textContent=((S.minutes||0)/60).toFixed(1)+"h";
  var th=currentTheta(),nx=th!=null?X.hoursToNext(th):null;$("metatxt").textContent=nx&&nx.to?"Meta: llegar a "+nx.to:nx?"Nivel máximo":"Meta: tu siguiente nivel";
  var r=$("ruler");r.innerHTML="";
  LEVELS.forEach(function(l){var c=[];if(nx&&nx.to===l)c.push("target");if(S.level&&S.level.indexOf(l)===0)c.push("now");r.appendChild(el("div",{cls:c.join(" "),text:l}));});
  $("nowtxt").textContent=S.level?"Tu nivel estimado: "+S.level+(S.test?" (seguridad "+S.test.confidence+"%)":""):"Haz el test para estimar tu nivel";
}

/* ---------- Placement test (adaptive) ---------- */
function gapText(s,nw){var parts=s.split("___");var n=el("p",{cls:"qtext"});parts.forEach(function(p,i){n.appendChild(document.createTextNode(p));var c=Array.isArray(nw)?(nw[i]||1):(nw||1);if(i<parts.length-1)for(var k=0;k<c;k++){if(k)n.appendChild(document.createTextNode(" "));n.appendChild(el("span",{cls:"gap",text:"____"}));}});return n;}
var SELF=[
  ["Casi no hablo "+LANG.lower+"","Conozco palabras sueltas y frases muy básicas.",-2],
  ["Me defiendo en lo básico","Presentarme, pedir en un restaurante, hablar de mi rutina.",-1],
  ["Mantengo conversaciones sencillas","Hablo de experiencias y planes, aunque con errores.",0],
  ["Hablo con bastante soltura","Sigo series y reuniones, y doy mi opinión con argumentos.",1],
  ["Lo uso con facilidad","Trabajo o estudio en "+LANG.lower+" sin grandes dificultades.",2],
  ["Casi como un nativo","Entiendo prácticamente todo y me expreso con matices.",3]
];
var T={phase:"intro",asked:[],prior:{mean:0,sd:1.25},cur:-1,opts:null,est:{theta:0,sd:1.25},result:null};
function startTest(){T={phase:"self",asked:[],prior:{mean:0,sd:1.25},cur:-1,opts:null,est:{theta:0,sd:1.25},result:null};if(location.hash!=="#test")location.hash="#test";else renderTestView();}
function nextQuestion(){
  T.cur=P.nextItem(BANK,T.asked,T.est.theta);
  if(T.cur<0){finishTest();return;}
  T.opts=shuffle(BANK[T.cur].opts.map(function(o,i){return{o:o,ok:i===0};}));
  T.phase="q";renderTestView();
}
function answer(result){
  T.asked.push({idx:T.cur,result:result});logMin(0.5);
  T.est=P.estimate(T.asked.map(function(a){return{b:BANK[a.idx].b,result:a.result};}),T.prior.mean,T.prior.sd);
  if(P.shouldStop(T.asked.length,T.est.sd))finishTest();else nextQuestion();
}
function finishTest(){
  var r=P.summarize(BANK,T.asked,T.prior);r.date=today();
  T.result=r;T.phase="done";
  r.day=X.dayNumber();S.history=S.history||[];S.history.push({day:r.day,theta:r.theta,level:r.level,kind:"test"});S.minutesAtTest=S.minutes||0;S.lastCheck=r.day;
  track("test",{level:r.level,n:r.n,correct:r.correct,confidence:r.confidence});
  S.test=r;S.level=r.level;S.lastAnswers=T.asked.map(function(a){return{idx:a.idx,result:a.result,picked:a.picked||null};});
  addXP(r.correct*5);save();renderStats();renderTestView();window.scrollTo(0,0);
}
function chooseStart(week){
  track("start",{unit:week,mode:modeKey()});
  S.startWeek=week;S.onboarded=true;S.openWeek=keyOfWeek(week);save();
  renderPlan();renderStats();location.hash="#plan";
}
function renderTestView(){
  var box=$("testbox");box.innerHTML="";
  if(T.phase==="intro"){
    var kids=[el("h2",{text:"Test de nivel adaptativo"}),el("p",{cls:"intro",text:"Las preguntas se adaptan a ti: si aciertas, la siguiente es más difícil; si fallas, más fácil. Así encontramos tu nivel real (de A1 a C2) con entre 10 y 20 preguntas, unos 8 minutos."})];
    if(S.test)kids.push(el("p",{cls:"note",text:"Tu último resultado: "+S.test.level+" (seguridad "+S.test.confidence+"%, "+S.test.n+" preguntas)."}));
    kids.push(el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:S.test?"Repetir el test":"Empezar el test",onclick:startTest})].concat(S.test?[el("button",{cls:"btn ghost",type:"button",text:"Ver mi último resultado",onclick:function(){T.result=S.test;T.phase="done";T.asked=(S.lastAnswers||[]);renderTestView();}})]:[])));
    var introPanel=el("div",{cls:"panel",style:"display:grid;gap:12px"},kids);box.appendChild(introPanel);foldAfter(kids[0],kids[1]);return;
  }
  if(T.phase==="self"){
    var list=el("div",{cls:"selflist"});
    SELF.forEach(function(s){list.appendChild(el("button",{cls:"selfopt",type:"button",onclick:function(){T.prior={mean:s[2],sd:1.25};T.est={theta:s[2],sd:1.25};nextQuestion();}},[el("b",{text:s[0]}),el("span",{text:s[1]})]));});
    box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:14px"},[el("span",{cls:"label",text:"Antes de empezar"}),el("h2",{text:"¿Cómo describirías tu "+LANG.lower+" hoy?"}),el("p",{cls:"note",text:"Solo sirve para elegir la primera pregunta. Tus respuestas deciden el resultado."}),list]));return;
  }
  if(T.phase==="q"){
    var it=BANK[T.cur],n=T.asked.length+1;
    var pct=Math.min(100,Math.round(Math.max(n/P.MAX_ITEMS,n>=P.MIN_ITEMS?(1.25-T.est.sd)/(1.25-P.TARGET_SD):0)*100));
    box.appendChild(questionCard(it,T.opts,n,pct,answerPick,function(){answer("dontknow");}));
    return;
  }
  if(T.phase==="done")renderResult(box,T.result);
}
function questionCard(it,optsArr,n,pct,onPick,onDK,prefix){
  var opts=el("div",{cls:"opts big"});
  optsArr.forEach(function(op){opts.appendChild(el("button",{cls:"opt",type:"button",text:op.o,onclick:function(){onPick(op);}}));});
  var noBtn=el("button",{cls:"btn ghost",type:"button",text:"No lo sé",onclick:onDK});
  var hint=el("p",{cls:"note",text:"Mejor «No lo sé» que adivinar: no se cuenta como posible acierto por azar y el resultado será más preciso."});
  var card=el("div",{cls:"panel qcard"},[
    el("div",{cls:"row",style:"justify-content:space-between"},[el("span",{cls:"label",text:(prefix||"Pregunta ")+n}),el("span",{cls:"chip",text:P.SKILL_NAMES[it.skill]})]),
    el("div",{cls:"progress"},[el("i",{style:"width:"+pct+"%"})]),
    it.text?el("blockquote",{cls:"reading",text:it.text}):null,
    gapText(it.q),opts,el("div",{cls:"row"},[noBtn]),hint
  ]);
  foldAfter(noBtn,hint,"¿Por qué «No lo sé»?");
  setTimeout(function(){var f=opts.querySelector("button");if(f)f.focus({preventScroll:true});},0);
  return card;
}
function answerPick(op){T.asked.push({idx:T.cur,result:op.ok?"ok":"wrong",picked:op.o});logMin(0.5);T.est=P.estimate(T.asked.map(function(a){return{b:BANK[a.idx].b,result:a.result};}),T.prior.mean,T.prior.sd);if(P.shouldStop(T.asked.length,T.est.sd))finishTest();else nextQuestion();}
function scaleBar(theta){
  var wrap=el("div",{cls:"scale"});
  ["A1","A2","B1","B2","C1","C2"].forEach(function(l){wrap.appendChild(el("span",{text:l}));});
  var x=Math.max(0,Math.min(100,(theta+3.125)/7.5*100));
  wrap.appendChild(el("i",{cls:"pin",style:"left:"+x+"%"}));
  return wrap;
}
function renderResult(box,r){
  var sw=LANG.startUnit?(LANG.startUnit[r.level]||1):r.startWeek,w=weekInfo(sw);
  var bigL=el("b",{cls:"bigLevel",text:r.level}),lvlP=el("p",{text:levelText(r.level)});
  var head=el("div",{cls:"panel result-head"},[
    el("span",{cls:"label",text:"Tu nivel estimado"}),
    el("div",{cls:"row",style:"align-items:center;gap:14px"},[bigL,el("span",{cls:"note",text:"Seguridad de la estimación: "+r.confidence+"% · "+r.n+" preguntas"})]),
    scaleBar(r.theta),
    lvlP
  ]);
  box.appendChild(head);foldAfter(bigL,lvlP,"Qué significa tu nivel");
  // choice
  var choice=el("div",{cls:"choices"});
  if(sw>1){
    choice.appendChild(el("button",{cls:"choice primary",type:"button",onclick:function(){chooseStart(sw);}},[el("span",{cls:"label",text:"Recomendado"}),el("b",{text:"Empezar en mi nivel"}),el("span",{text:"Unidad "+sw+": "+w.t+". Las unidades anteriores quedan como repaso opcional."})]));
    choice.appendChild(el("button",{cls:"choice",type:"button",onclick:function(){chooseStart(1);}},[el("span",{cls:"label",text:"Desde cero"}),el("b",{text:"Empezar desde la unidad 1"}),el("span",{text:"Recorre el plan completo. Útil si quieres afianzar la base."})]));
  }else{
    choice.appendChild(el("button",{cls:"choice primary",type:"button",onclick:function(){chooseStart(1);}},[el("span",{cls:"label",text:"Recomendado"}),el("b",{text:"Empezar en la unidad 1"}),el("span",{text:""+LANG.startText+""})]));
  }
  var paceNote=el("p",{cls:"note"}),paceBox=el("div");
  function pace(){var h=X.hoursToNext(r.theta);paceNote.textContent=h.to?"Para llegar a "+h.to+" te faltan unas "+h.hours+" h de práctica: "+fmtWeeks(X.weeksNeeded(h.hours,modeKey()))+" a ritmo "+X.MODES[modeKey()].name.toLowerCase()+".":"Ya estás en C2: usa el plan para mantener y pulir.";}
  function drawSeg(){paceBox.innerHTML="";paceBox.appendChild(modeSeg(drawSeg));pace();}
  drawSeg();
  box.appendChild(el("div",{style:"display:grid;gap:10px"},[el("h3",{text:"¿A qué ritmo?"}),paceBox,paceNote,el("h3",{text:"¿Por dónde quieres empezar?"}),choice]));
  // skills
  var sk=el("div",{cls:"skills"});
  Object.keys(r.skills).forEach(function(k){var s=r.skills[k];sk.appendChild(el("div",{},[el("span",{cls:"label",text:P.SKILL_NAMES[k]}),el("b",{text:s.level}),el("span",{cls:"note",text:s.ok+"/"+s.n+" correctas"})]));});
  var details=el("div",{cls:"panel",style:"display:grid;gap:12px"},[el("h3",{text:"Por destrezas (aproximado)"}),sk]);
  if(r.weak&&r.weak.length){
    var ul=el("ul",{cls:"weak"});
    r.weak.forEach(function(g){var wk=weekOfTopic(g);ul.appendChild(el("li",{},[el("a",{href:"#gramatica",text:G[g].t,onclick:function(){S.gsel=g;save();}}),el("span",{cls:"note",text:wk?" · unidad "+wk:""})]));});
    details.appendChild(el("h3",{text:"Temas que conviene reforzar"}));
    details.appendChild(el("p",{cls:"note",text:"Fallaste preguntas de estos temas que, por tu nivel, deberías dominar."}));
    details.appendChild(ul);
  }
  if(r.surprises>=2)details.appendChild(el("p",{cls:"trap",text:"Algunas respuestas no encajan con tu nivel (aciertos muy difíciles o fallos muy fáciles). Puede que adivinaras o te despistaras. Si quieres más precisión, repite el test con calma."}));
  box.appendChild(details);
  // review
  if(T.asked&&T.asked.length){
    var rev=el("details",{cls:"panel review"},[el("summary",{text:"Revisar mis respuestas"})]);
    T.asked.forEach(function(a,i){var it=BANK[a.idx];var mark=a.result==="ok"?"✓":a.result==="dontknow"?"—":"✗";
      rev.appendChild(el("div",{cls:"err"},[el("span",{},[el("b",{text:(i+1)+". "}),document.createTextNode(it.q.replace("___","____"))]),
        el("span",{cls:"note"},[document.createTextNode(mark+" "+(a.result==="dontknow"?"No lo sé":a.picked||"")+" · correcta: "),el("ins",{text:it.opts[0]}),document.createTextNode(" · nivel "+it.lvl)])]));});
    box.appendChild(rev);
  }
  box.appendChild(el("details",{cls:"panel review"},[el("summary",{text:"¿Cómo se calcula el nivel?"}),
    el("p",{cls:"note",text:"No contamos aciertos sin más. Cada pregunta tiene una dificultad asignada según el MCER (A1 a C2). Tu nivel se estima con un modelo de respuesta al ítem: acertar una pregunta difícil sube más la estimación que acertar una fácil, fallar una fácil la baja más, y se descuenta la probabilidad de acertar por azar (1 de 4). «No lo sé» cuenta como fallo sin azar, por eso es más preciso que adivinar. Cada pregunta se elige para aportar la máxima información según tus respuestas anteriores, alternando gramática, vocabulario y lectura. El test termina cuando la estimación es suficientemente precisa. La seguridad indica la probabilidad de que tu nivel real sea el mostrado."})]));
}
function levelText(l){return (LANG.levelText&&LANG.levelText[l])||"";}



/* ---------- Tiempo de estudio y cola de errores ---------- */
function logMin(m){S.minutes=Math.round(((S.minutes||0)+m)*10)/10;}
function mistake(item){S.review=S.review||[];X.addMistake(S.review,item,X.dayNumber());save();renderBadge();}
function unMistake(key){S.review=(S.review||[]).filter(function(q){return q.key!==key;});save();renderBadge();}
function dueCount(){return X.dueItems(S.review||[],X.dayNumber()).length;}
function renderBadge(){var a=document.querySelector('#tabs a[href="#practica"]');if(!a)return;var n=dueCount();a.textContent=n?"Práctica ("+n+")":"Práctica";decorateTabs();}
function currentTheta(){var h=S.history||[];if(h.length)return h[h.length-1].theta;return S.test?S.test.theta:null;}

/* ---------- Escribir frases completas ---------- */
function diffView(expected,answer){
  var d=X.compareWords(expected,answer),p=el("p",{cls:"diff"});
  d.tokens.forEach(function(t){p.appendChild(el(t.s==="ok"?"span":t.s==="missing"?"ins":"del",{text:t.w,title:t.s==="missing"?"Faltaba":t.s==="extra"?"Sobraba":""}));p.appendChild(document.createTextNode(" "));});
  return p;
}
var TR_SCHEMA={type:"object",additionalProperties:false,required:["correcta","explicacion"],properties:{correcta:{type:"boolean"},explicacion:{type:"string"}}};
/**
 * Tarea de producción: el estudiante escribe la frase completa.
 * opts: {prompt, accepted[], placeholder, allowOverride, allowClaude, onDone(ok), onChange(ok)}
 */
function writeTask(opts){
  var wrap=el("div",{cls:"wtask"});
  var inp=el("input",{type:"text",cls:"winput",placeholder:opts.placeholder||"Escribe la frase en "+LANG.lower+"…",autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-label":opts.placeholder||"Tu respuesta en "+LANG.lower+""});
  var btn=el("button",{cls:"btn",type:"button",text:"Comprobar"});
  var out=el("div",{cls:"wout"}),done=false,retry=false;
  function check(){
    var a=inp.value.trim();if(!a||done)return;done=true;inp.disabled=true;btn.disabled=true;out.innerHTML="";
    if(X.isAccepted(a,opts.accepted)){
      out.appendChild(el("p",{cls:"verdict ok",text:"¡Correcto!"}));celebrate(btn);
      if(retry){out.appendChild(el("p",{cls:"note",text:"¡Bien! Esta frase volverá en tu repaso para que se te quede."}));return;}
      var ah=X.accentHint(a,opts.accepted);if(ah)out.appendChild(el("p",{cls:"note",text:"Ojo con las tildes: "+ah}));
      var alt=opts.accepted.filter(function(x){return !X.isAccepted(a,[x]);})[0];if(alt)out.appendChild(el("p",{cls:"note",text:"Otra forma de decirlo: "+alt}));
      opts.onDone&&opts.onDone(true);return;
    }
    var best=X.closest(a,opts.accepted);
    out.appendChild(el("p",{cls:"verdict bad",text:"Casi. La frase correcta:"}));
    out.appendChild(el("p",{cls:"model",text:best}));
    out.appendChild(el("span",{cls:"label",text:"Tu frase comparada · verde: faltaba · tachado: sobraba"}));
    out.appendChild(diffView(best,a));
    var row=el("div",{cls:"row"});
    row.appendChild(el("button",{cls:"btn",type:"button",text:"Reintentar",onclick:function(){retry=true;done=false;out.innerHTML="";inp.disabled=false;btn.disabled=false;inp.value="";inp.focus({preventScroll:true});}}));
    if(!retry&&opts.allowOverride!==false)row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Mi frase también es correcta",onclick:function(){row.remove();out.appendChild(el("p",{cls:"note",text:"Anotada como correcta."}));opts.onChange&&opts.onChange(true);}}));
    if(!retry&&opts.allowClaude&&getKey())row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Que la revise Claude",onclick:function(ev){
      ev.currentTarget.disabled=true;var msg=el("p",{cls:"note",text:"Revisando…"});out.appendChild(msg);
      ask({messages:[{role:"user",content:"Un estudiante "+(LANG.learner||"hispanohablante")+" de "+LANG.lower+" debía traducir: «"+opts.prompt+"».\nRespuesta modelo: \""+opts.accepted[0]+"\"\nEl estudiante escribió: \""+a+"\"\n¿Es la frase del estudiante correcta y natural en "+LANG.lower+" con ese significado, aunque no sea idéntica a la modelo? Explica en "+(LANG.explainIn||"español")+" en una o dos frases."}],effort:"low",schema:TR_SCHEMA})
      .then(function(raw){var r=JSON.parse(raw);msg.textContent=(r.correcta?"Claude: es correcta. ":"Claude: no es correcta. ")+r.explicacion;if(r.correcta){row.remove();opts.onChange&&opts.onChange(true);}})
      .catch(function(e){msg.textContent=errorText(e&&e.code);});
    }}));
    out.appendChild(row);
    if(!retry)opts.onDone&&opts.onDone(false);
  }
  btn.addEventListener("click",check);
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();check();}});
  wrap.appendChild(el("div",{cls:"composer"},[inp,btn]));wrap.appendChild(out);
  wrap.focusInput=function(){inp.focus({preventScroll:true});};
  return wrap;
}

/* ---------- Dictado ---------- */
var ORDER=["A1","A2","B1","B2","C1","C2"];
function buildDict(){
  var out=[];
  TR.forEach(function(list,i){list.forEach(function(t,j){out.push({id:"tr:"+i+":"+j,text:t.en[0],lvl:G[i].l});});});
  G.forEach(function(g,i){g.ex.forEach(function(e,j){if(/→|"/.test(e))return;var s=e.replace(/\s*\(.*?\)\s*/g," ").trim();out.push({id:"ex:"+i+":"+j,text:s,lvl:g.l});});});
  V2.forEach(function(v,i){if(/^\p{Lu}.*[.!?]$/u.test(v[3]))out.push({id:"v2:"+i,text:v[3],lvl:v[0].slice(0,2)});});
  V.forEach(function(v,i){if(/^\p{Lu}.*[.!?]$/u.test(v[3]))out.push({id:"v:"+i,text:v[3],lvl:LANG.vocabLevel||"B1"});});
  return out;
}
var DICT=buildDict(),DICT_BY={};DICT.forEach(function(d){DICT_BY[d.id]=d;});
var dictCur=null;
function pickDict(){
  var base=S.dictLevel&&S.dictLevel!=="auto"?S.dictLevel:(S.level?S.level.slice(0,2):"B1");
  var bi=ORDER.indexOf(base);
  var pool=DICT.filter(function(d){var k=ORDER.indexOf(d.lvl);return S.dictLevel&&S.dictLevel!=="auto"?d.lvl===base:Math.abs(k-bi)<=1;});
  if(!pool.length)pool=DICT;
  var c;do{c=pool[Math.floor(Math.random()*pool.length)];}while(pool.length>1&&dictCur&&c.id===dictCur.id);
  dictCur=c;
}
function audioButtons(text){
  return el("div",{cls:"row"},[
    el("button",{cls:"btn",type:"button",text:"▶ Escuchar",onclick:function(){speak(text,0.95);}}),
    el("button",{cls:"btn ghost",type:"button",text:"Más lento",onclick:function(){speak(text,0.65);}})
  ]);
}
function renderDictation(box){
  if(!("speechSynthesis" in window)){box.appendChild(el("p",{cls:"trap",text:"Tu navegador no puede leer en voz alta. Prueba con Chrome, Edge o Safari actualizados."}));return;}
  if(!dictCur)pickDict();
  var item=dictCur;
  var sel=el("select",{id:"dictlevel","aria-label":"Nivel del dictado",style:"width:auto"});
  [["auto","Mi nivel"],["A2","A2"],["B1","B1"],["B2","B2"],["C1","C1"]].forEach(function(o){var op=el("option",{value:o[0],text:o[1]});if((S.dictLevel||"auto")===o[0])op.selected=true;sel.appendChild(op);});
  sel.addEventListener("change",function(){S.dictLevel=sel.value;save();dictCur=null;rePractice();});
  var hint=el("p",{cls:"hint",text:"Escucha las veces que necesites y escribe exactamente lo que oyes, con todas las palabras. Entrena el oído y la ortografía a la vez; si fallas, la frase vuelve en tu repaso."});
  var head=el("h3",{text:"Dictado"});
  var dictOnDone=function(ok){logMin(1);S.dictDone=(S.dictDone||0)+1;track("dictation",{ok:ok,level:item.lvl});if(ok){addXP(8);}else{mistake({key:"d:"+item.id,kind:"d",ref:item.id});addXP(0);}};
  var tapMode=fmtFor(item.id,2)===1&&tokens(item.text).length<=12;
  var task=tapMode?orderTask({target:item.text,onDone:dictOnDone}):writeTask({accepted:[item.text],placeholder:"Escribe lo que oyes…",allowOverride:false,onDone:dictOnDone});
  var panel=el("div",{cls:"panel",style:"display:grid;gap:12px"},[
    el("div",{cls:"row",style:"justify-content:space-between"},[head,el("label",{cls:"row note"},[document.createTextNode("Nivel "),sel])]),
    hint,
    el("span",{cls:"chip",text:"Frase de nivel "+item.lvl+(tapMode?" · ordena lo que oyes":"")}),
    audioButtons(item.text),
    task,
    el("div",{cls:"row"},[el("button",{cls:"btn ghost",type:"button",text:"Otra frase",onclick:function(){pickDict();rePractice();}}),el("span",{cls:"note",text:(S.dictDone||0)+" dictados hechos"})])
  ]);
  box.appendChild(panel);foldAfter(head,hint,"Cómo funciona el dictado");
}

/* ---------- Repaso de errores ---------- */
var RV={list:null,i:0,ok:0};
/* ---------- Ejercicios de tocar: elegir, ordenar, unir parejas, escuchar y elegir ---------- */
// Elegir entre opciones. Si fallas, se tacha y vuelves a elegir; onDone(acertó a la primera).
function choiceTask(opts){
  var wrap=el("div",{cls:"wtask"}),list=el("div",{cls:"opts big chooser"}),why=el("p",{cls:"why",hidden:""}),tries=0,over=false;
  shuffle(opts.options.map(function(o,k){return{o:o,ok:k===0};})).forEach(function(o){
    var b=el("button",{cls:"opt",type:"button",text:o.o});
    b.addEventListener("click",function(){
      if(over)return;tries++;
      if(opts.onPick)opts.onPick(o.o);
      if(!o.ok){b.classList.add("wrong");b.disabled=true;why.textContent=opts.wrongMsg||"Casi. Vuelve a elegir.";why.hidden=false;return;}
      over=true;b.classList.add("right");why.hidden=true;
      Array.prototype.forEach.call(list.children,function(x){x.disabled=true;});
      if(tries===1)celebrate(b);
      if(opts.after)wrap.appendChild(opts.after());
      opts.onDone&&opts.onDone(tries===1);
    });
    list.appendChild(b);
  });
  wrap.appendChild(list);wrap.appendChild(why);
  wrap.focusInput=function(){};
  return wrap;
}
function tokens(s){return s.trim().split(/\s+/);}
// Ordenar una frase tocando las palabras.
function orderTask(opts){
  var target=opts.target,words=tokens(target),wrap=el("div",{cls:"wtask"});
  var line=el("div",{cls:"oline","aria-label":"Tu frase"}),bank=el("div",{cls:"obank"}),out=el("div",{cls:"wout"});
  var check=el("button",{cls:"btn",type:"button",text:"Comprobar",disabled:""}),retry=false,over=false;
  function build(){
    line.innerHTML="";bank.innerHTML="";check.disabled=true;out.innerHTML="";
    var order=shuffle(words.map(function(w,i){return{w:w,i:i};}));
    if(words.length>1&&order.every(function(x,k){return x.i===k;}))order.reverse();
    order.forEach(function(x){
      var t=el("button",{cls:"tile",type:"button",text:x.w});
      t.addEventListener("click",function(){if(over)return;(t.parentNode===bank?line:bank).appendChild(t);check.disabled=bank.children.length>0;});
      bank.appendChild(t);
    });
  }
  check.addEventListener("click",function(){
    if(over)return;over=true;check.disabled=true;
    var got=Array.prototype.map.call(line.children,function(t){return t.textContent;}).join(" ");
    var ok=X.isAccepted(got,[target].concat(opts.accepted||[]));
    out.innerHTML="";
    if(ok){line.classList.add("good");out.appendChild(el("p",{cls:"verdict ok",text:"¡Correcto!"}));celebrate(check);if(opts.speak)speakSeq([target]);if(retry)out.appendChild(el("p",{cls:"note",text:"¡Bien! Esta frase volverá en tu repaso para que se te quede."}));else opts.onDone&&opts.onDone(true);return;}
    line.classList.add("badline");
    out.appendChild(el("p",{cls:"verdict bad",text:"Casi. La frase correcta:"}));
    out.appendChild(el("p",{cls:"model",text:target}));
    var row=el("div",{cls:"row"});
    row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Reintentar",onclick:function(){retry=true;over=false;line.classList.remove("badline");build();}}));
    out.appendChild(row);
    if(!retry)opts.onDone&&opts.onDone(false);
  });
  build();
  wrap.appendChild(line);wrap.appendChild(bank);wrap.appendChild(el("div",{cls:"row"},[check]));wrap.appendChild(out);
  wrap.focusInput=function(){};
  return wrap;
}
// Unir parejas: palabra en el idioma ↔ significado.
function matchTask(opts){
  var pairs=opts.pairs,wrap=el("div",{cls:"wtask"}),grid=el("div",{cls:"mgrid"}),L=el("div",{cls:"mcol"}),R=el("div",{cls:"mcol"});
  var sel=null,left=pairs.length,miss=0,info=el("p",{cls:"note",text:opts.hint||"Toca una palabra y luego su significado."});
  function pick(b){
    if(b.disabled)return;
    if(!sel||sel.dataset.side===b.dataset.side){if(sel)sel.classList.remove("sel");sel=b;b.classList.add("sel");if(b.dataset.side==="a"&&opts.speak)speakSeq([b.textContent]);return;}
    var a=sel;sel.classList.remove("sel");sel=null;
    if(a.dataset.k===b.dataset.k){
      [a,b].forEach(function(x){x.classList.add("right");x.disabled=true;});left--;
      if(!left){info.textContent=miss?"¡Hecho! Con "+miss+(miss===1?" fallo.":" fallos."):"¡Perfecto, sin fallos!";celebrate(b);opts.onDone&&opts.onDone(miss);}
    }else{
      miss++;[a,b].forEach(function(x){x.classList.add("wrong");setTimeout(function(){x.classList.remove("wrong");},500);});
    }
  }
  shuffle(pairs.map(function(p,k){return{t:p[0],k:k};})).forEach(function(x){var b=el("button",{cls:"opt mopt",type:"button",text:x.t});b.dataset.k=x.k;b.dataset.side="a";b.addEventListener("click",function(){pick(b);});L.appendChild(b);});
  shuffle(pairs.map(function(p,k){return{t:p[1],k:k};})).forEach(function(x){var b=el("button",{cls:"opt mopt",type:"button",text:x.t});b.dataset.k=x.k;b.dataset.side="b";b.addEventListener("click",function(){pick(b);});R.appendChild(b);});
  grid.appendChild(L);grid.appendChild(R);wrap.appendChild(info);wrap.appendChild(grid);
  wrap.focusInput=function(){};
  return wrap;
}
// Formato que toca hoy para un elemento: alterna escribir y tocar para que no sea siempre lo mismo.
function fmtFor(key,n){var h=0,s=String(key)+":"+X.dayNumber();for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%n;}
function otherMeanings(v,n){
  var lv=cardLevel(v),pool=deck().filter(function(c){return c.es&&c.es!==v.es&&c.en!==v.en;});
  var same=pool.filter(function(c){return cardLevel(c)===lv;});
  return shuffle(same.length>=n?same:pool).slice(0,n);
}
function otherSentences(d,n){
  var pool=DICT.filter(function(x){return x.text!==d.text&&x.lvl===d.lvl;});if(pool.length<n)pool=DICT.filter(function(x){return x.text!==d.text;});
  return shuffle(pool).slice(0,n).map(function(x){return x.text;});
}
var GAME_KINDS=["parejas","ordena","significado","escucha"];
var GM=null;
// Juego: 5 rondas variadas con tus palabras y frases.
function newGame(){
  var lv=String(S.level||"A2").slice(0,2),seen=deck().filter(function(c){return S.cards[c.key]&&c.es&&c.en.length<28&&c.es.length<34;});
  var pool=seen.length>=8?seen:deck().filter(function(c){return cardLevel(c)===lv&&c.en.length<28&&c.es.length<34;});
  var trs=[];TR.forEach(function(l,i){if(Math.abs(ORDER.indexOf(G[i].l)-ORDER.indexOf(lv))<=1)l.forEach(function(t){var n=tokens(t.en[0]).length;if(n>=3&&n<=10)trs.push(t);});});
  if(!trs.length)TR.forEach(function(l){l.forEach(function(t){trs.push(t);});});
  var dict=DICT.filter(function(d){var n=tokens(d.text).length;return n>=4&&n<=12&&Math.abs(ORDER.indexOf(d.lvl)-ORDER.indexOf(lv))<=1;});
  var rounds=["parejas","ordena","significado","escucha","ordena"];
  // Una de cada tres partidas (desde A2) cambia la última ronda por la de frases naturales.
  if(CHUNKS.length&&ORDER.indexOf(lv)>=1&&(S.gameDone||0)%3===0)rounds[4]="natural";
  GM={i:0,ok:0,rounds:rounds.map(function(k){
    if(k==="parejas")return{k:k,pairs:shuffle(pool).slice(0,5).map(function(c){return[c.en,c.es];})};
    if(k==="natural")return{k:k,pairs:shuffle(CHUNKS.slice()).slice(0,4).map(function(c){return[c[0],c[1]];})};
    if(k==="ordena"){var t=trs[Math.floor(Math.random()*trs.length)];return{k:k,es:t.es,en:t.en};}
    if(k==="significado"){var v=pool[Math.floor(Math.random()*pool.length)];return{k:k,v:v,opts:[v.es].concat(otherMeanings(v,3).map(function(c){return c.es;}))};}
    var d=dict[Math.floor(Math.random()*dict.length)]||DICT[0];return{k:k,d:d,opts:[d.text].concat(otherSentences(d,2))};
  })};
}
var GAME_TITLE={parejas:"Une las parejas",ordena:"Ordena la frase",significado:"¿Qué significa?",escucha:"Escucha y elige",natural:"Suena más natural"};
function renderGame(box){
  if(!GM)newGame();
  var panel=el("div",{cls:"panel qcard game"});box.appendChild(panel);
  if(GM.i>=GM.rounds.length){
    var gbig=el("div",{cls:"big anim-big",text:GM.ok>=4?"🏆":GM.ok>=2?"⭐":"💪"});panel.appendChild(gbig);
    if(GM.ok>=4){AN.play(gbig,"trofeo",{loop:false,still:0.9});if(!GM.party){GM.party=true;AN.confetti();}}
    panel.appendChild(el("h3",{text:"¡Juego terminado!"}));
    panel.appendChild(el("p",{text:GM.ok+"/"+GM.rounds.length+" rondas perfectas."}));
    panel.appendChild(el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:"Jugar otra vez",onclick:function(){newGame();rePractice();}})]));
    return;
  }
  var r=GM.rounds[GM.i],next=el("button",{cls:"btn",type:"button",text:GM.i+1<GM.rounds.length?"Siguiente →":"Ver resultado",hidden:""});
  panel.appendChild(el("div",{cls:"row",style:"justify-content:space-between"},[el("span",{cls:"label",text:"Ronda "+(GM.i+1)+" de "+GM.rounds.length}),el("span",{cls:"chip",text:GAME_TITLE[r.k]})]));
  function fin(perfect){if(perfect){GM.ok++;addXP(5);}else addXP(1);logMin(0.5);next.hidden=false;
    if(GM.i+1>=GM.rounds.length){S.gameDone=(S.gameDone||0)+1;track("game",{ok:GM.ok});save();}}
  if(r.k==="parejas"){panel.appendChild(el("h3",{text:"Une cada palabra con su significado"}));panel.appendChild(matchTask({pairs:r.pairs,speak:true,onDone:function(m){fin(m===0);}}));}
  else if(r.k==="natural"){panel.appendChild(el("h3",{text:"Une cada frase natural con su forma sencilla"}));panel.appendChild(matchTask({pairs:r.pairs,speak:true,hint:"Las dos formas son correctas. La de la izquierda suena más natural en una charla informal.",onDone:function(m){fin(m===0);}}));}
  else if(r.k==="ordena"){panel.appendChild(el("p",{cls:"qtext es",text:r.es}));panel.appendChild(orderTask({target:r.en[0],accepted:r.en.slice(1),speak:true,onDone:fin}));}
  else if(r.k==="significado"){
    panel.appendChild(el("div",{cls:"tword",text:r.v.en}));
    panel.appendChild(el("div",{cls:"row"},[el("button",{cls:"btn ghost",type:"button",text:"🔊 Escuchar",onclick:function(){speakSeq([r.v.en]);}})]));
    panel.appendChild(choiceTask({options:r.opts,onDone:fin,after:function(){return r.v.eg?el("p",{cls:"teg",text:r.v.eg}):el("span");}}));
  }else{
    panel.appendChild(el("p",{cls:"note",text:"Pulsa escuchar y toca la frase que oíste."}));
    panel.appendChild(audioButtons(r.d.text));
    panel.appendChild(choiceTask({options:r.opts,onDone:fin}));
  }
  next.addEventListener("click",function(){GM.i++;rePractice();});
  panel.appendChild(el("div",{cls:"row"},[next]));
}

function renderReview(box){
  var today=X.dayNumber();
  if(!RV.list){RV.list=X.dueItems(S.review||[],today).slice(0,20).map(function(q){return q.key;});RV.i=0;RV.ok=0;}
  if(!RV.list.length){
    var upcoming=(S.review||[]).filter(function(q){return q.due>today;});
    var nextDue=upcoming.length?Math.min.apply(null,upcoming.map(function(q){return q.due;}))-today:null;
    var h=el("h3",{text:"Nada que repasar hoy"}),p=el("p",{text:"Cada vez que fallas una pregunta, una frase escrita o un dictado, se guarda aquí. Vuelve mañana, luego a los 3 días, a los 7, a los 16 y a los 35: justo antes de que se te olvide. Si la aciertas todas esas veces, sale de la lista."});
    var panel=el("div",{cls:"panel",style:"display:grid;gap:10px"},[h,p,el("p",{cls:"note",text:upcoming.length?(upcoming.length+" frases en espera · la próxima vuelve en "+nextDue+(nextDue===1?" día":" días")):"Aún no tienes errores guardados. Haz ejercicios de gramática, frases escritas o dictados."})]);
    box.appendChild(panel);foldAfter(h,p,"Cómo funciona el repaso");return;
  }
  if(RV.i>=RV.list.length){
    box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:10px"},[el("h3",{text:"Repaso terminado"}),el("p",{text:RV.ok+" de "+RV.list.length+" correctas. Las que fallaste vuelven mañana; las que acertaste, más adelante."}),el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:"Comprobar si hay más",onclick:function(){RV.list=null;renderPractice();}})])]));
    return;
  }
  var key=RV.list[RV.i],q=(S.review||[]).find(function(x){return x.key===key;});
  if(!q){RV.i++;renderReview(box);return;}
  var verdict=null,chipEl,chipTxt=null,next=el("button",{cls:"btn",type:"button",text:"Siguiente",hidden:""});
  var kids=[el("div",{cls:"row",style:"justify-content:space-between"},[el("span",{cls:"label",text:"Repaso "+(RV.i+1)+" de "+RV.list.length}),chipEl=el("span",{cls:"chip",text:q.kind==="g"?"Completa sin opciones":q.kind==="t"?"Traduce":"Dictado"})])];
  var task,topic=null;
  var cb={onDone:function(ok){verdict=ok;next.hidden=false;next.focus({preventScroll:true});},onChange:function(ok){verdict=ok;}};
  if(q.kind==="g"&&G[q.ref[0]]&&G[q.ref[0]].q[q.ref[1]]){
    var it=G[q.ref[0]].q[q.ref[1]];topic=q.ref[0];
    // Pista antes de responder: el tema y cuántas palabras faltan (un hueco por palabra).
    // Con varios huecos, la respuesta viene como «Have / tried»: cada parte va en su hueco.
    var gaps=it[1][0].split("/").map(function(x){return x.trim();}),per=gaps.map(function(x){return x.split(/\s+/).length;});
    var nw=per.reduce(function(a,b){return a+b;},0),filled=it[0];gaps.forEach(function(g2){filled=filled.replace("___",g2);});
    kids.push(el("p",{cls:"hintline"},[el("span",{text:"💡 Pista: "}),el("b",{text:G[topic].t}),el("span",{text:nw>1?" · faltan "+nw+" palabras":" · falta 1 palabra"})]));
    kids.push(gapText(it[0],per));
    if(fmtFor(key,2)===1&&it[1].length>1){chipTxt="Elige la respuesta";task=choiceTask(Object.assign({options:it[1],wrongMsg:"Casi. Piensa en la regla y vuelve a elegir."},cb));}
    else task=writeTask(Object.assign({accepted:gaps.length>1?[gaps.join(" "),filled]:[gaps[0],filled],placeholder:nw>1?"Escribe "+nw+" palabras…":"Escribe 1 palabra…"},cb));
  }else if(q.kind==="t"&&TR[q.ref[0]]&&TR[q.ref[0]][q.ref[1]]){
    var t=TR[q.ref[0]][q.ref[1]];topic=q.ref[0];
    kids.push(el("p",{cls:"qtext es",text:t.es}));
    var tn=tokens(t.en[0]).length;
    if(fmtFor(key,2)===1&&tn>=3&&tn<=12){chipTxt="Ordena la frase";task=orderTask(Object.assign({target:t.en[0],accepted:t.en.slice(1),speak:true},cb));}
    else task=writeTask(Object.assign({prompt:t.es,accepted:t.en,allowClaude:true},cb));
  }else if(q.kind==="d"&&DICT_BY[q.ref]){
    var d=DICT_BY[q.ref];kids.push(audioButtons(d.text));
    if(fmtFor(key,2)===1){chipTxt="Escucha y elige";task=choiceTask(Object.assign({options:[d.text].concat(otherSentences(d,2))},cb));}
    else task=writeTask(Object.assign({accepted:[d.text],placeholder:"Escribe lo que oyes…",allowOverride:false},cb));
  }else{unMistake(key);RV.i++;renderReview(box);return;}
  if(chipTxt)chipEl.textContent=chipTxt;
  kids.push(task);
  if(topic!=null&&q.kind!=="g")kids.push(el("p",{cls:"note"},[document.createTextNode("Tema: "),el("a",{href:"#gramatica",text:G[topic].t,onclick:function(){S.gsel=topic;save();}})]));
  next.addEventListener("click",function(){X.gradeReview(S.review,key,!!verdict,X.dayNumber());track("review",{kind:q.kind,ok:!!verdict});if(verdict)RV.ok++;logMin(1);addXP(verdict?6:0);RV.i++;renderBadge();rePractice();});
  kids.push(el("div",{cls:"row"},[next]));
  box.appendChild(el("div",{cls:"panel qcard"},kids));
  if(q.kind!=="d")task.focusInput();
}

/* ---------- Control semanal ---------- */
var W={phase:"intro"};
function startWeekly(){var th=currentTheta();W={phase:"q",asked:[],prior:{mean:th==null?0:th,sd:P.WEEKLY.priorSd},est:{theta:th==null?0:th,sd:P.WEEKLY.priorSd},cur:-1};wNext();}
function wNext(){W.cur=P.nextItem(BANK,W.asked,W.est.theta);if(W.cur<0){wFinish();return;}W.opts=shuffle(BANK[W.cur].opts.map(function(o,i){return{o:o,ok:i===0};}));renderPractice();}
function wAnswer(result,picked){
  W.asked.push({idx:W.cur,result:result,picked:picked});logMin(0.5);
  W.est=P.estimate(W.asked.map(function(a){return{b:BANK[a.idx].b,result:a.result};}),W.prior.mean,W.prior.sd);
  if(P.shouldStop(W.asked.length,W.est.sd,P.WEEKLY))wFinish();else wNext();
}
function wFinish(){
  var r=P.summarize(BANK,W.asked,W.prior),prev=currentTheta();track("control",{level:r.level,n:r.n,correct:r.correct});
  S.history=S.history||[];S.history.push({day:X.dayNumber(),theta:r.theta,level:r.level,kind:"control"});
  S.level=r.level;S.lastCheck=X.dayNumber();
  W={phase:"done",r:r,prev:prev};addXP(r.correct*3);celebrate(null,14);AN.confetti();save();renderStats();renderPlan();renderPractice();window.scrollTo(0,0);
}
function progressChart(hist){
  if(!hist||!hist.length)return null;
  var w=320,h=150,padL=34,padR=10,padT=10,padB=22;
  var ths=hist.map(function(x){return x.theta;});
  var lo=Math.min.apply(null,ths)-0.8,hi=Math.max.apply(null,ths)+0.8;
  function y(t){return padT+(hi-t)/(hi-lo)*(h-padT-padB);}
  function x(i){return hist.length===1?(padL+w-padR)/2:padL+i*(w-padL-padR)/(hist.length-1);}
  var ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
  svg.setAttribute("viewBox","0 0 "+w+" "+h);svg.setAttribute("class","chart");svg.setAttribute("role","img");svg.setAttribute("aria-label","Evolución de tu nivel");
  function mk(tag,a){var n=document.createElementNS(ns,tag);for(var k in a)n.setAttribute(k,a[k]);svg.appendChild(n);return n;}
  var gid="iri"+Math.random().toString(36).slice(2,7);
  var defs=mk("defs",{});var lg=document.createElementNS(ns,"linearGradient");lg.setAttribute("id",gid);
  [["0%","var(--iri-a)"],["50%","var(--iri-b)"],["100%","var(--iri-c)"]].forEach(function(s){var st=document.createElementNS(ns,"stop");st.setAttribute("offset",s[0]);st.setAttribute("style","stop-color:"+s[1]);lg.appendChild(st);});defs.appendChild(lg);
  var cuts=[-1.875,-0.625,0.625,1.875,3.125],names=["A1","A2","B1","B2","C1","C2"],bounds=[-9].concat(cuts).concat([9]);
  cuts.forEach(function(c){if(c>lo&&c<hi){mk("line",{x1:padL,x2:w-padR,y1:y(c),y2:y(c),class:"grid"});}});
  names.forEach(function(n,i){var mid=(Math.max(bounds[i],lo)+Math.min(bounds[i+1],hi))/2;if(Math.min(bounds[i+1],hi)-Math.max(bounds[i],lo)>0.3){var t=mk("text",{x:4,y:y(mid)+4,class:"axis"});t.textContent=n;}});
  var pts=hist.map(function(p,i){return x(i)+","+y(p.theta);}).join(" ");
  if(hist.length>1)mk("polyline",{points:pts,fill:"none",stroke:"url(#"+gid+")","stroke-width":3,"stroke-linecap":"round","stroke-linejoin":"round"});
  hist.forEach(function(p,i){mk("circle",{cx:x(i),cy:y(p.theta),r:i===hist.length-1?5:3.5,class:i===hist.length-1?"dot last":"dot"});var t=mk("text",{x:x(i),y:h-6,class:"axis","text-anchor":"middle"});t.textContent=p.kind==="test"?"Test":"#"+i;});
  return svg;
}
function renderWeekly(box){
  if(W.phase==="q"){
    var it=BANK[W.cur],n=W.asked.length+1,pct=Math.min(100,Math.round(n/P.WEEKLY.max*100));
    box.appendChild(questionCard(it,W.opts,n,pct,function(op){wAnswer(op.ok?"ok":"wrong",op.o);},function(){wAnswer("dontknow");},"Control semanal · pregunta "));
    return;
  }
  var kids=[];
  if(W.phase==="done"){
    var r=W.r,d=W.prev==null?null:r.theta-W.prev;
    var msg=d==null?"Este es tu primer punto de referencia.":Math.abs(d)<0.25?"Sin cambios claros: la diferencia está dentro del margen de error. Es normal semana a semana; mira la tendencia de varias semanas.":d>0?"Has subido respecto al control anterior. ¡Sigue así!":"Ha salido algo más bajo que la vez anterior. Puede ser un mal día; si se repite, repasa los temas que conviene reforzar.";
    kids.push(el("span",{cls:"label",text:"Resultado del control"}));
    kids.push(el("div",{cls:"row",style:"align-items:center;gap:14px"},[el("b",{cls:"bigLevel",text:r.level}),el("span",{cls:"note",text:r.correct+"/"+r.n+" correctas · seguridad "+r.confidence+"%"})]));
    kids.push(el("p",{text:msg}));
    if(r.weak&&r.weak.length)kids.push(el("p",{cls:"note"},[document.createTextNode("Conviene repasar: ")].concat(r.weak.map(function(g,i){return el("a",{href:"#gramatica",text:G[g].t+(i<r.weak.length-1?", ":""),onclick:function(){S.gsel=g;save();}});}))));
  }else{
    var last=S.lastCheck,days=last==null?null:X.dayNumber()-last;
    var h=el("h3",{text:"Control semanal"}),p=el("p",{text:"Un test adaptativo corto (8–12 preguntas) que parte de tu último nivel. Hazlo una vez por semana: así ves con datos si estás subiendo de nivel, en lugar de fiarte solo de las tareas marcadas."});
    kids.push(h);kids.push(p);
    kids.push(el("p",{cls:"note",text:days==null?"Aún no has hecho ningún control.":days>=7?"Han pasado "+days+" días desde el último: toca control.":"Último control hace "+days+(days===1?" día":" días")+". El próximo, en "+(7-days)+"."}));
  }
  kids.push(el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:W.phase==="done"?"Hacer otro control":"Empezar el control",onclick:startWeekly})]));
  box.appendChild(el("div",{cls:"panel result-head"},kids));
  if(W.phase!=="done")foldAfter(h,p,"Qué es el control semanal");
  var hist=(S.history||[]).slice(-12);
  if(hist.length){var c=progressChart(hist);box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:8px"},[el("h3",{text:"Tu evolución"}),c,el("p",{cls:"note",text:"Test = test de nivel · #1, #2… = controles semanales. Las letras de la izquierda son los niveles."})]));}
}

/* ---------- Pestaña Práctica ---------- */
var PMODES=[["juego","Juegos"],["repaso","Repaso de errores"],["lectura","Lectura"],["dictado","Dictado"],["pronuncia","Pronunciación"],["control","Control semanal"]];
function renderPractice(){
  var seg=$("pmodes");seg.innerHTML="";var cur=S.pmode||"repaso";
  PMODES.forEach(function(m){var label=m[1]+(m[0]==="repaso"&&dueCount()?" ("+dueCount()+")":"");seg.appendChild(el("button",{type:"button","aria-pressed":String(cur===m[0]),text:label,onclick:function(){S.pmode=m[0];save();renderPractice();}}));});
  var box=$("practicebox");box.innerHTML="";
  if(cur==="juego")renderGame(box);else if(cur==="lectura")renderReading(box);else if(cur==="dictado")renderDictation(box);else if(cur==="pronuncia")renderPronounce(box);else if(cur==="control")renderWeekly(box);else renderReview(box);
}

/* ---------- Mi examen: fecha, cuenta atrás y ritmo necesario ---------- */
var EXAMS={
  en:[["Cambridge A2 Key","A2"],["Cambridge B1 Preliminary","B1"],["Cambridge B2 First","B2"],["Cambridge C1 Advanced","C1"],["Cambridge C2 Proficiency","C2"],["IELTS (banda 6,5)","B2"],["TOEFL iBT (90 puntos)","B2"],["Otro examen","B2"]],
  fr:[["DELF A1","A1"],["DELF A2","A2"],["DELF B1","B1"],["DELF B2","B2"],["DALF C1","C1"],["DALF C2","C2"],["TCF","B2"],["Otro examen","B2"]]
};
function examList(){return EXAMS[LANG.code==="en"?"en":"fr"];}
function fmtDay(iso,opts){var a=iso.split("-").map(Number);return new Date(a[0],a[1]-1,a[2]).toLocaleDateString(UI_LOCALE,opts||{day:"numeric",month:"long",year:"numeric"});}
function phaseLevel(ph){var m=ph.name.match(/\b(A1|A2|B1|B2|C1|C2)\b/);return m?m[1]:null;}
function unitsLeft(maxLevel){var n=0,sw=startWeek();PHASES.forEach(function(ph,pi){var pl=phaseLevel(ph);if(maxLevel&&pl&&LEVELS.indexOf(pl)>LEVELS.indexOf(maxLevel))return;ph.weeks.forEach(function(w,wi){var u=pi*4+wi+1;if(u<sw)return;var t=unitTasks(w),d=S.plan[weekKey(pi,wi)]||[];if(t.some(function(_,ti){return !d[ti];}))n++;});});return n;}
function examInfo(){
  if(!S.exam)return null;var th=currentTheta();
  var hl=th==null?null:Math.max(0,X.hoursToLevel(th,S.exam.level)-(S.minutes||0)/60);
  return Object.assign({hoursLeft:hl==null?null:Math.round(hl)},X.examPlan({date:S.exam.date,hoursLeft:hl,unitsLeft:unitsLeft(S.exam.level)}));
}
var examEditing=false;
function renderExam(){
  var box=$("exampanel");if(!box)return;box.innerHTML="";
  var p=el("div",{cls:"panel exam"});box.appendChild(p);
  if(!S.exam||examEditing){
    var list=examList(),cur=S.exam||{};
    p.appendChild(el("h3",{text:"Mi examen"}));
    p.appendChild(el("p",{cls:"note",text:"¿Tienes fecha de examen? Elige cuál y cuándo, y calculamos el ritmo que necesitas para llegar a tiempo."}));
    var sel=el("select",{"aria-label":"Examen"});list.forEach(function(e,i){var o=el("option",{value:String(i),text:e[0]});if(cur.name===e[0])o.selected=true;sel.appendChild(o);});
    var lvl=el("select",{"aria-label":"Nivel del examen"});LEVELS.forEach(function(l){lvl.appendChild(el("option",{value:l,text:l}));});
    lvl.value=cur.level||list[+sel.value][1];
    sel.addEventListener("change",function(){lvl.value=list[+sel.value][1];});
    var d=new Date(),min=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
    var date=el("input",{type:"date",min:min,"aria-label":"Fecha del examen"});if(cur.date)date.value=cur.date;
    var msg=el("p",{cls:"note"});
    p.appendChild(el("div",{cls:"examform"},[el("label",{},[el("span",{cls:"label",text:"Examen"}),sel]),el("label",{},[el("span",{cls:"label",text:"Nivel"}),lvl]),el("label",{},[el("span",{cls:"label",text:"Fecha"}),date])]));
    var row=el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:"Calcular mi plan",onclick:function(){
      if(!date.value){msg.textContent="Elige la fecha del examen.";return;}
      S.exam={name:list[+sel.value][0],level:lvl.value,date:date.value};examEditing=false;save();track("exam_set",{exam:S.exam.name,level:S.exam.level,date:S.exam.date});renderPlan();
    }})]);
    if(S.exam)row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Cancelar",onclick:function(){examEditing=false;renderExam();}}));
    p.appendChild(row);p.appendChild(msg);return;
  }
  var e=S.exam,r=examInfo();
  p.appendChild(el("span",{cls:"label",text:"Mi examen"}));
  p.appendChild(el("h3",{text:e.name+" · "+e.level}));
  if(r.verdict==="pasado"){
    p.appendChild(el("p",{text:"Tu examen fue el "+fmtDay(e.date)+". Si vuelves a presentarte, pon la nueva fecha."}));
  }else{
    p.appendChild(el("div",{cls:"countdown"},[el("b",{text:String(r.days)}),el("span",{text:(r.days===1?"día":"días")+" para el "+fmtDay(e.date)})]));
    var ul=el("ul",{cls:"examtips"});
    if(r.hoursLeft==null){
      ul.appendChild(el("li",{},[document.createTextNode("Haz el test de nivel para calcular cuántas horas te faltan. "),el("a",{href:"#test",text:"Hacer el test"})]));
    }else if(r.hoursLeft===0){
      ul.appendChild(el("li",{cls:"good",text:"Según tu nivel estimado, ya tienes el "+e.level+". Dedica el tiempo a simulacros, lecturas y a repasar tus errores."}));
    }else if(r.verdict==="ok"){
      ul.appendChild(el("li",{cls:"good",text:"Te faltan unas "+r.hoursLeft+" h: "+fmtNum(r.perWeek)+" h por semana. Con el ritmo estándar (45 min, 5 días por semana) llegas a tiempo."}));
    }else if(r.verdict==="intensivo"){
      var li=el("li",{cls:"warn",text:"Te faltan unas "+r.hoursLeft+" h: necesitas "+fmtNum(r.perWeek)+" h por semana, más que el ritmo estándar (3,75 h). "+(modeKey()==="intensivo"?"Tu ritmo intensivo es suficiente: mantenlo.":"Te conviene el ritmo intensivo.")});
      if(modeKey()!=="intensivo")li.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Cambiar a intensivo",onclick:function(){S.mode="intensivo";save();track("mode",{mode:"intensivo",from:"exam"});renderPlan();renderStats();}}));
      ul.appendChild(li);
    }else{
      ul.appendChild(el("li",{cls:"bad",text:"Te faltan unas "+r.hoursLeft+" h y quedan "+r.days+" días: harían falta "+fmtNum(r.perWeek)+" h por semana, más de lo realista incluso en intensivo (15 h). Puedes buscar una fecha posterior, presentarte a un nivel más bajo o presentarte igualmente para ganar experiencia."}));
    }
    var u=unitsLeft(e.level);
    if(u&&r.unitsPerWeek){ul.appendChild(el("li",{text:"Te quedan "+u+(u===1?" unidad":" unidades")+" del plan: "+(r.unitsPerWeek>=1?"haz "+fmtNum(r.unitsPerWeek)+(r.unitsPerWeek===1?" unidad":" unidades")+" por semana.":"haz una unidad cada "+Math.round(7/r.unitsPerWeek)+" días.")}));}
    if(r.reviewWeeks){var a=e.date.split("-").map(Number),rv=new Date(a[0],a[1]-1,a[2]-14);ul.appendChild(el("li",{text:"Desde el "+rv.toLocaleDateString(UI_LOCALE,{day:"numeric",month:"long"})+", deja el plan y dedica las 2 últimas semanas a simulacros, lecturas y tu repaso de errores."}));}
    p.appendChild(ul);
  }
  p.appendChild(el("div",{cls:"row"},[el("a",{cls:"btn",href:"#simulacro",text:"Hacer un simulacro"}),el("button",{cls:"btn ghost",type:"button",text:"Cambiar examen o fecha",onclick:function(){examEditing=true;renderExam();}}),el("button",{cls:"btn ghost",type:"button",text:"Quitar",onclick:function(){if(confirm("¿Quitar tu examen?")){S.exam=null;save();renderPlan();}}})]));
}
function fmtNum(n){return String(n).replace(".",UI_LOCALE==="en"?".":",");}

/* ---------- Simulacro de examen: lectura, gramática y escritura con tiempo ---------- */
var MK={phase:"intro"},mkTimer=null;
var MK_NAMES={lectura:"Comprensión lectora",gramatica:"Gramática y vocabulario",escritura:"Expresión escrita"};
// Duraciones: textos de lectura, preguntas de gramática, ¿escritura? y minutos de cada parte.
var MK_PRESETS={5:{r:1,g:5,w:false,t:[3,2]},20:{r:2,g:10,w:false,t:[10,10]},30:{r:1,g:10,w:true,t:[8,7,15]},50:{r:2,g:15,w:true,t:[12,13,25]}};
function mkParts(min){var c=MK_PRESETS[min],a=[["lectura",MK_NAMES.lectura,c.t[0],c.r],["gramatica",MK_NAMES.gramatica,c.t[1],c.g]];if(c.w)a.push(["escritura",MK_NAMES.escritura,c.t[2],1]);return a;}
function mockLevel(){return (S.exam&&S.exam.level)||(S.level||"B1").slice(0,2);}
function nearest(list,lvlOf,L,n){var o=LEVELS,li=o.indexOf(L);return shuffle(list).sort(function(a,b){return Math.abs(o.indexOf(lvlOf(a))-li)-Math.abs(o.indexOf(lvlOf(b))-li);}).slice(0,n);}
function startMock(){
  var L=mockLevel(),min=S.mockMin||20,c=MK_PRESETS[min],parts=mkParts(min);
  MK={phase:"lectura",level:L,min:min,parts:parts,readings:nearest(READINGS,function(r){return r.lvl;},L,c.r),rAns:{},
    items:nearest(BANK.map(function(b,i){return i;}).filter(function(i){return !BANK[i].text;}),function(i){return BANK[i].lvl;},L,c.g),gAns:{},
    prompt:c.w?nearest(PROMPTS,function(p){return p[0];},L,1)[0]:null,text:"",start:Date.now(),end:Date.now()+min*60000};
  MK.opts={};MK.items.forEach(function(i){MK.opts[i]=shuffle(BANK[i].opts.map(function(o,k){return{o:o,ok:k===0};}));});
  track("mock_start",{level:L,min:min});tickMock();renderMock();window.scrollTo(0,0);
}
function tickMock(){clearInterval(mkTimer);mkTimer=setInterval(function(){var t=$("mk-timer");if(MK.phase==="intro"||MK.phase==="done"){clearInterval(mkTimer);return;}
  var left=Math.max(0,MK.end-Date.now());if(t){t.textContent=Math.floor(left/60000)+":"+String(Math.floor(left/1000)%60).padStart(2,"0");t.classList.toggle("low",left<5*60000);}
  if(!left){clearInterval(mkTimer);finishMock(true);}},1000);}
function mkIdx(k){for(var i=0;i<MK.parts.length;i++)if(MK.parts[i][0]===k)return i;return -1;}
function mkNav(k){var i=mkIdx(k),row=el("div",{cls:"row"});
  if(i>0)row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"← "+(MK.parts[i-1][0]==="lectura"?"Lectura":"Gramática"),onclick:function(){MK.phase=MK.parts[i-1][0];renderMock();}}));
  if(i<MK.parts.length-1)row.appendChild(el("button",{cls:"btn",type:"button",text:"Siguiente parte →",onclick:function(){MK.phase=MK.parts[i+1][0];renderMock();window.scrollTo(0,0);}}));
  else row.appendChild(el("button",{cls:"btn",type:"button",text:"Entregar el simulacro",onclick:function(){if(confirm("¿Entregar el simulacro? Ya no podrás cambiar tus respuestas."))finishMock(false);}}));
  return row;}
function mockHead(title,idx){
  var left=Math.max(0,MK.end-Date.now());
  return el("div",{cls:"panel mkhead"},[el("div",{cls:"row",style:"justify-content:space-between;align-items:center"},[el("span",{cls:"label",text:"Simulacro "+MK.level+" · "+MK.min+" min · parte "+(idx+1)+" de "+MK.parts.length}),el("b",{cls:"mktimer",id:"mk-timer",text:Math.floor(left/60000)+":"+String(Math.floor(left/1000)%60).padStart(2,"0")})]),
    el("h3",{text:title}),el("div",{cls:"progress"},[el("i",{style:"width:"+((idx+1)/MK.parts.length*100)+"%"})])]);
}
function renderMock(){
  var box=$("mockbox");if(!box)return;box.innerHTML="";
  if(MK.phase==="intro"||!MK.phase){
    var L=mockLevel(),min=S.mockMin||20,parts=mkParts(min);
    var seg=el("div",{cls:"seg mkdur",role:"group","aria-label":"Duración"});
    [5,20,30,50].forEach(function(m){seg.appendChild(el("button",{type:"button","aria-pressed":String(m===min),text:m+" min",onclick:function(){S.mockMin=m;save();renderMock();}}));});
    var kids=[el("span",{cls:"label",text:"Simulacro de examen · "+L}),el("h2",{text:"Practica como el día del examen"}),
      el("p",{text:"Elige cuánto tiempo tienes. No verás las respuestas hasta el final, como en un examen real."}),seg,
      el("ul",{cls:"examtips"},parts.map(function(p){return el("li",{text:p[1]+" · "+(p[0]==="lectura"?p[3]+(p[3]===1?" texto":" textos")+" · ":p[0]==="gramatica"?p[3]+" preguntas · ":"")+p[2]+" min"});}))];
    if(parts.length===3)kids.push(el("p",{cls:"note",text:getKey()?"La expresión escrita la puntúa Claude al entregar.":"Sin clave de API, la expresión escrita no se puntúa: la nota final se calcula con lectura y gramática."}));
    kids.push(el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:"Empezar el simulacro",onclick:startMock}),el("a",{cls:"btn ghost",href:"#plan",text:"Volver al plan"})]));
    box.appendChild(el("div",{cls:"panel exam"},kids));
    var hist=(S.mocks||[]).slice(-6).reverse();
    if(hist.length)box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:8px"},[el("h3",{text:"Tus simulacros"})].concat(hist.map(function(m){return el("p",{cls:"note",text:fmtDay(m.d,{day:"numeric",month:"short"})+" · "+m.lvl+(m.min?" · "+m.min+" min":"")+" · nota "+m.total+" % (lectura "+m.r+" %, gramática "+m.g+" %"+(m.w!=null?", escritura "+m.w+" %":"")+")"});}))));
    return;
  }
  if(MK.phase==="lectura"){
    box.appendChild(mockHead(MK_NAMES.lectura,mkIdx("lectura")));
    MK.readings.forEach(function(r){
      var c=el("div",{cls:"panel rcard"},[el("span",{cls:"label",text:r.lvl}),el("h3",{text:r.title}),el("p",{cls:"rtext",text:r.text})]);
      r.q.forEach(function(q,qi){var k=r.id+":"+qi,opts=el("div",{cls:"opts tf"});
        [["Verdadero",true],["Falso",false]].forEach(function(o){var b=el("button",{cls:"opt",type:"button",text:o[0],"aria-pressed":String(MK.rAns[k]===o[1])});
          b.addEventListener("click",function(){MK.rAns[k]=o[1];Array.prototype.forEach.call(opts.children,function(x){x.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed","true");});opts.appendChild(b);});
        c.appendChild(el("div",{cls:"q"},[el("p",{cls:"qtext",text:(qi+1)+". "+q[0]}),opts]));});
      box.appendChild(c);
    });
    box.appendChild(mkNav("lectura"));
    return;
  }
  if(MK.phase==="gramatica"){
    box.appendChild(mockHead(MK_NAMES.gramatica,mkIdx("gramatica")));
    var c=el("div",{cls:"panel",style:"display:grid;gap:8px"});
    MK.items.forEach(function(i,n){var it=BANK[i],opts=el("div",{cls:"opts"});
      MK.opts[i].forEach(function(op){var b=el("button",{cls:"opt",type:"button",text:op.o,"aria-pressed":String(MK.gAns[i]===op.o)});
        b.addEventListener("click",function(){MK.gAns[i]=op.o;Array.prototype.forEach.call(opts.children,function(x){x.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed","true");});opts.appendChild(b);});
      var qp=gapText(it.q);qp.insertBefore(document.createTextNode((n+1)+". "),qp.firstChild);
      c.appendChild(el("div",{cls:"q"},[qp,opts]));});
    box.appendChild(c);
    box.appendChild(mkNav("gramatica"));
    return;
  }
  if(MK.phase==="escritura"){
    var p=MK.prompt;box.appendChild(mockHead(MK_NAMES.escritura,mkIdx("escritura")));
    var ta=el("textarea",{cls:"mkessay",rows:"12",placeholder:LANG.essayPlaceholder||"Empieza a escribir aquí...",spellcheck:"false"});ta.value=MK.text||"";
    var wcEl=el("p",{cls:"note"});function upd(){MK.text=ta.value;var n=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;wcEl.textContent=n+" palabras · objetivo "+p[3];}
    ta.addEventListener("input",upd);upd();
    box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:10px"},[el("span",{cls:"label",text:p[0]+" · "+p[1]}),el("p",{cls:"qtext",text:p[2]}),ta,wcEl]));
    box.appendChild(mkNav("escritura"));
    return;
  }
  if(MK.phase==="done")renderMockResult(box);
}
function finishMock(timeUp){
  clearInterval(mkTimer);
  var rr=0,rn=0;MK.readings.forEach(function(r){r.q.forEach(function(q,qi){rn++;if(MK.rAns[r.id+":"+qi]===q[1])rr++;});});
  var gr=0;MK.items.forEach(function(i){if(MK.gAns[i]===BANK[i].opts[0])gr++;});
  MK.res={r:Math.round(rr/rn*100),rr:rr,rn:rn,g:Math.round(gr/MK.items.length*100),gr:gr,gn:MK.items.length,w:null,wfb:null,timeUp:timeUp};
  MK.phase="done";logMin(Math.max(1,Math.round((Date.now()-MK.start)/60000)));
  var rec={d:new Date().toISOString().slice(0,10),lvl:MK.level,min:MK.min,r:MK.res.r,g:MK.res.g,w:null,total:Math.round((MK.res.r+MK.res.g)/2)};
  S.mocks=(S.mocks||[]).concat([rec]).slice(-30);addXP(rr*3+gr*3);save();track("mock_done",{level:MK.level,min:MK.min,r:rec.r,g:rec.g});
  renderMock();window.scrollTo(0,0);
  var words=(MK.text||"").trim().split(/\s+/).filter(Boolean).length;
  if(!MK.prompt)return;
  if(getKey()&&words>=30){
    MK.res.wfb="Puntuando tu texto…";renderMock();
    var p=MK.prompt;
    ask({messages:[{role:"user",content:"Eres un examinador experto de "+LANG.exam+". Puntúa este texto de un estudiante "+(LANG.learner||"hispanohablante")+" para un examen de nivel "+MK.level+".\nTAREA ("+p[3]+" palabras): "+p[2]+"\n\nTEXTO:\n\"\"\"\n"+MK.text+"\n\"\"\"\n\nDa una nota de 0 a 100 según los criterios oficiales del nivel (contenido, organización, gramática, vocabulario) y un comentario breve en "+(LANG.explainIn||"español")+" (2 frases) con lo más importante que mejorar."}],
      schema:{type:"object",properties:{nota:{type:"integer"},comentario:{type:"string"}},required:["nota","comentario"],additionalProperties:false}})
    .then(function(raw){var r=JSON.parse(raw);MK.res.w=Math.max(0,Math.min(100,r.nota));MK.res.wfb=r.comentario;rec.w=MK.res.w;rec.total=Math.round((rec.r+rec.g+rec.w)/3);save();renderMock();})
    .catch(function(e){MK.res.wfb=errorText(e&&e.code);renderMock();});
  }else MK.res.wfb=words<30?"Escribiste menos de 30 palabras: la expresión escrita no se puntúa.":"Sin clave de API, la expresión escrita no se puntúa. Puedes corregirla en la pestaña Escritura.";
}
function renderMockResult(box){
  var R=MK.res,total=R.w!=null?Math.round((R.r+R.g+R.w)/3):Math.round((R.r+R.g)/2),pass=total>=60;
  var bars=[["Comprensión lectora",R.r,R.rr+"/"+R.rn],["Gramática y vocabulario",R.g,R.gr+"/"+R.gn]];if(MK.prompt)bars.push(["Expresión escrita",R.w,R.w!=null?R.w+" %":"sin nota"]);
  var kids=[el("span",{cls:"label",text:"Resultado del simulacro · "+MK.level+" · "+MK.min+" min"}),el("div",{cls:"countdown"},[el("b",{text:total+" %"}),el("span",{text:pass?"Aprobarías con este resultado (referencia: 60 %).":"Aún por debajo del 60 % de referencia. Mira abajo qué repasar."})])];
  if(R.timeUp)kids.push(el("p",{cls:"note",text:"Se acabó el tiempo: se entregó automáticamente."}));
  bars.forEach(function(b){kids.push(el("div",{cls:"mkbar"},[el("span",{text:b[0]}),el("div",{cls:"progress"},[el("i",{style:"width:"+(b[1]||0)+"%"})]),el("b",{text:b[2]})]));});
  if(R.wfb)kids.push(el("p",{cls:"note",text:"Escritura: "+R.wfb}));
  kids.push(el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:"Hacer otro simulacro",onclick:function(){MK={phase:"intro"};renderMock();window.scrollTo(0,0);}}),el("a",{cls:"btn ghost",href:"#plan",text:"Volver al plan"})]));
  box.appendChild(el("div",{cls:"panel exam"},kids));
  var rev=el("div",{cls:"panel",style:"display:grid;gap:10px"},[el("h3",{text:"Revisa tus fallos"})]),any=false;
  MK.readings.forEach(function(r){r.q.forEach(function(q,qi){var a=MK.rAns[r.id+":"+qi];if(a===q[1])return;any=true;
    rev.appendChild(el("div",{cls:"q"},[el("p",{cls:"qtext",text:r.title+" · "+q[0]}),el("p",{cls:"note",text:(a==null?"Sin responder":"Respondiste «"+(a?"Verdadero":"Falso")+"»")+" · era «"+(q[1]?"Verdadero":"Falso")+"». En el texto: «"+q[2]+"»"})]));});});
  MK.items.forEach(function(i){var it=BANK[i],a=MK.gAns[i];if(a===it.opts[0])return;any=true;
    rev.appendChild(el("div",{cls:"q"},[gapText(it.q),el("p",{cls:"note"},[document.createTextNode((a==null?"Sin responder":"Respondiste «"+a+"»")+" · correcta: "),el("ins",{text:it.opts[0]})])]));});
  if(!any)rev.appendChild(el("p",{cls:"note",text:"¡Sin fallos en lectura ni gramática!"}));
  box.appendChild(rev);
}

/* ---------- Lectura con verdadero/falso ---------- */
function readingScore(r){S.readings=S.readings||{};return S.readings[r.id];}
function suggestedReading(){
  var lv=(S.level||"A1").slice(0,2),order=["A1","A2","B1","B2","C1","C2"],li=Math.max(0,order.indexOf(lv));
  var todo=READINGS.filter(function(r){return readingScore(r)==null;});
  todo.sort(function(a,b){return Math.abs(order.indexOf(a.lvl)-li)-Math.abs(order.indexOf(b.lvl)-li);});
  return todo[0]||null;
}
function renderReading(box){
  if(!READINGS.length){box.appendChild(el("p",{cls:"note",text:"Todavía no hay lecturas para este idioma."}));return;}
  var r=READINGS.filter(function(x){return x.id===S.rsel;})[0];
  if(!r){
    var sug=suggestedReading();
    box.appendChild(el("p",{cls:"note",text:"Lee el texto (o escúchalo) y responde verdadero o falso. Empieza por tu nivel y sube cuando aciertes 4/4."}));
    // Filtro por nivel: empieza en el nivel de la lectura recomendada.
    var lvls=LV_ORDER.filter(function(l){return READINGS.some(function(x){return x.lvl===l;});});
    var cur=S.rlvl||(sug?sug.lvl:"Todas");if(cur!=="Todas"&&lvls.indexOf(cur)<0)cur="Todas";
    var seg=el("div",{cls:"filters rlvls",role:"group","aria-label":"Nivel de las lecturas"});
    ["Todas"].concat(lvls).forEach(function(l){var n=l==="Todas"?READINGS.length:READINGS.filter(function(x){return x.lvl===l;}).length;
      seg.appendChild(el("button",{type:"button","aria-pressed":String(cur===l),onclick:function(){S.rlvl=l;save();rePractice();}},[el("span",{text:l}),el("span",{text:" ("+n+")"})]));});
    box.appendChild(seg);
    var list=el("div",{cls:"rlist"});
    READINGS.filter(function(x){return cur==="Todas"||x.lvl===cur;}).slice().sort(function(a,b){return LV_ORDER.indexOf(a.lvl)-LV_ORDER.indexOf(b.lvl);}).forEach(function(x){
      var sc=readingScore(x),words=x.text.split(/\s+/).length;
      list.appendChild(el("button",{cls:"gcard",type:"button",onclick:function(){S.rsel=x.id;save();rePractice();}},[
        el("span",{},[el("span",{cls:"chip"+(x.lvl==="B2"||x.lvl==="C1"?" b2":""),text:x.lvl})].concat(sug&&sug.id===x.id?[el("span",{cls:"chip sug",text:"Para ti"})]:[])),
        el("b",{text:x.title}),
        el("span",{cls:"score",text:(sc!=null?"Mejor resultado: "+sc+"/"+x.q.length:"Sin leer")+" · "+Math.max(1,Math.round(words/120))+" min"})]));
    });
    box.appendChild(list);return;
  }
  var card=el("div",{cls:"panel rcard"});
  card.appendChild(el("button",{cls:"btn ghost back",type:"button",text:"← Todas las lecturas",onclick:function(){S.rsel=null;save();rePractice();}}));
  card.appendChild(el("span",{cls:"label",text:"Lectura · "+r.lvl}));
  card.appendChild(el("h3",{text:r.title}));
  var listen=!!S.rlisten;
  var mseg=el("div",{cls:"filters",role:"group","aria-label":"Modo de la lectura"});
  [[false,"Leer y escuchar"],[true,"Solo escuchar"]].forEach(function(m){mseg.appendChild(el("button",{type:"button","aria-pressed":String(listen===m[0]),text:m[1],onclick:function(){S.rlisten=m[0];save();rePractice();}}));});
  card.appendChild(mseg);
  if(listen)card.appendChild(el("p",{cls:"note",text:"Comprensión auditiva: escucha el texto (hasta dos veces) y responde sin leerlo. Al terminar verás el texto."}));
  card.appendChild(audioButtons(r.text));
  var rtext=el("p",{cls:"rtext",text:r.text});
  if(listen){rtext.hidden=true;var showT=el("button",{cls:"btn ghost",type:"button",text:"Mostrar el texto",onclick:function(){rtext.hidden=false;showT.remove();}});card.appendChild(showT);}
  card.appendChild(rtext);
  var right=0,answered=0,scoreEl=el("p",{cls:"note",text:"Responde las "+r.q.length+" preguntas."});
  r.q.forEach(function(q,qi){
    var why=el("p",{cls:"why",hidden:""}),opts=el("div",{cls:"opts tf"});
    [["Verdadero",true],["Falso",false]].forEach(function(o){
      var b=el("button",{cls:"opt",type:"button",text:o[0]});
      b.addEventListener("click",function(){
        answered++;var ok=o[1]===q[1];logMin(0.3);
        Array.prototype.forEach.call(opts.children,function(c){c.disabled=true;});
        if(ok){right++;addXP(5);b.classList.add("right");celebrate(b,5);}else{b.classList.add("wrong");opts.children[o[1]?1:0].classList.add("right");}
        why.textContent="En el texto: «"+q[2]+"»";why.hidden=false;
        if(answered===r.q.length){
          var best=readingScore(r);if(best==null||right>best)S.readings[r.id]=right;S.readDone=(S.readDone||0)+1;
          if(listen){S.listenDone=(S.listenDone||0)+1;rtext.hidden=false;if(typeof showT!=="undefined"&&showT.isConnected)showT.remove();}
          logMin(Math.max(1,r.text.split(/\s+/).length/120));save();renderStats();track("reading",{id:r.id,level:r.lvl,score:right,listen:listen});
          scoreEl.textContent="Resultado: "+right+"/"+r.q.length+". "+(right===r.q.length?"¡Perfecto!":"Vuelve a leer las frases marcadas.");scoreEl.style.fontWeight="600";
          var nx=suggestedReading(),row=el("div",{cls:"row"});
          if(nx)row.appendChild(el("button",{cls:"btn",type:"button",text:"Siguiente lectura",onclick:function(){S.rsel=nx.id;save();rePractice();window.scrollTo(0,$("practicebox").offsetTop-80);}}));
          row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Repetir la lectura",onclick:function(){rePractice();}}));
          scoreEl.after(row);
        }
      });
      opts.appendChild(b);
    });
    card.appendChild(el("div",{cls:"q"},[el("p",{cls:"qtext",text:(qi+1)+". "+q[0]}),opts,why]));
  });
  card.appendChild(scoreEl);
  box.appendChild(card);
}

/* ---------- Pronunciación: dices una frase y el reconocimiento de voz marca qué palabras entendió ---------- */
var pronCur=null;
function pickPron(){
  var base=S.dictLevel&&S.dictLevel!=="auto"?S.dictLevel:(S.level?S.level.slice(0,2):"A2");
  var bi=ORDER.indexOf(base);
  var pool=DICT.filter(function(d){var n=d.text.split(/\s+/).length;return n>=4&&n<=14&&Math.abs(ORDER.indexOf(d.lvl)-bi)<=1;});
  if(!pool.length)pool=DICT;
  var prev=pronCur;do{pronCur=pool[Math.floor(Math.random()*pool.length)];}while(pool.length>1&&pronCur===prev);
}
function pronMeaning(item){
  var m=/^v2?:(\d+)$/.exec(item.id),v,t;
  if(m){v=(item.id.charAt(1)==="2"?V2:V)[+m[1]];if(v)return [el("span",{text:"📖 "}),el("b",{text:v[1]}),el("span",{text:" = "+v[2]})];}
  m=/^tr:(\d+):(\d+)$/.exec(item.id);
  if(m&&TR[+m[1]]&&(t=TR[+m[1]][+m[2]])&&t.es)return [el("span",{text:"📖 Significa: "}),el("i",{text:t.es})];
  return null;
}
function pronError(code){
  var iosApp=navigator.standalone===true;
  if(code==="service-not-allowed"&&/iPhone|iPad|iPod/.test(navigator.userAgent)&&!iosApp)return "En el iPhone, el reconocimiento de voz necesita el Dictado activado: Ajustes → General → Teclado → Activar Dictado. Después vuelve a intentarlo.";
  if(code==="not-allowed"||code==="service-not-allowed")return iosApp?"En la app de la pantalla de inicio del iPhone el micrófono no siempre funciona. Abre la web en Safari y vuelve a intentarlo.":"El navegador no tiene permiso para usar el micrófono. Actívalo en los ajustes del sitio y vuelve a intentarlo.";
  if(code==="no-speech")return "No te oí. Acércate al micrófono y habla justo después de pulsar el botón.";
  if(code==="audio-capture")return "No se encontró ningún micrófono. Comprueba que esté conectado y que otra app no lo esté usando.";
  if(code==="network")return "El reconocimiento de voz necesita internet y no pudo conectarse. Revisa tu conexión y vuelve a intentarlo.";
  if(code==="language-not-supported")return "Tu navegador no reconoce voz en este idioma. Prueba con Chrome o Safari.";
  if(code==="aborted")return "Se interrumpió la escucha. Pulsa «Decirla» otra vez.";
  return (iosApp?"En la app de la pantalla de inicio del iPhone el reconocimiento de voz puede fallar. Abre la web en Safari y vuelve a intentarlo.":"No se pudo reconocer la voz. Vuelve a intentarlo; si sigue fallando, prueba en Chrome o Safari.")+" (código: "+(code||"desconocido")+")";
}
function renderPronounce(box){
  if(!pronCur)pickPron();
  var item=pronCur,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  var panel=el("div",{cls:"panel",style:"display:grid;gap:12px"});
  panel.appendChild(el("h3",{text:"Pronunciación"}));
  panel.appendChild(el("p",{cls:"hint",text:"Escucha la frase, pulsa «Decirla» y léela en voz alta. Las palabras que no se entiendan se marcan en rojo: tócalas para oírlas y vuelve a intentarlo."}));
  panel.appendChild(el("span",{cls:"chip",text:"Frase de nivel "+item.lvl}));
  var sent=el("p",{cls:"psent"});
  function showWords(words){sent.innerHTML="";words.forEach(function(x,i){
    var w=el("span",{cls:"pw"+(x==null||x.ok==null?"":x.ok?" ok":" bad"),text:x?x.w:item.text.split(/\s+/)[i]});
    if(x&&x.ok===false){w.setAttribute("role","button");w.tabIndex=0;w.title="Escuchar";w.addEventListener("click",function(){speakDevice(x.w.replace(/[.,!?;:"“”«»()¿¡]/g,""),.8);});}
    sent.appendChild(w);sent.appendChild(document.createTextNode(" "));});}
  showWords(item.text.split(/\s+/).map(function(){return null;}));
  panel.appendChild(sent);
  var mean=pronMeaning(item);if(mean)panel.appendChild(el("p",{cls:"note pmean"},mean));
  panel.appendChild(audioButtons(item.text));
  var out=el("div",{style:"display:grid;gap:8px"});
  var next=el("button",{cls:"btn ghost",type:"button",text:"Otra frase",onclick:function(){pickPron();rePractice();}});
  if(!SR){
    out.appendChild(el("p",{cls:"trap",text:"Tu navegador no puede reconocer la voz. Usa Chrome (computadora o Android), Edge o Safari en iPhone."}));
    panel.appendChild(out);panel.appendChild(el("div",{cls:"row"},[next]));box.appendChild(panel);return;
  }
  var mic=el("button",{cls:"btn",type:"button",text:"🎤 Decirla"}),busy=false,cnt=el("span",{cls:"note",text:(S.pronDone||0)+" frases practicadas"});
  var stopNow=null;
  mic.addEventListener("click",function(){
    if(busy){if(stopNow)stopNow();return;}
    busy=true;AU.stopAudio();try{speechSynthesis.cancel();}catch(e){}
    // En iPhone/iPad el reconocimiento a veces no termina solo: se escucha en modo continuo
    // y se corta tras un silencio, con el botón «Listo» o a los 12 s.
    var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
    var rec=new SR();rec.lang=LANG.recog;rec.interimResults=true;rec.continuous=ios;rec.maxAlternatives=3;
    mic.textContent="■ Listo";out.innerHTML="";var got=false,done=false,lastTxt="",lastAlts=null,quiet=null,cap=null,ended=false;
    var live=el("p",{cls:"plive"},[el("span",{cls:"plive-dot"}),el("span",{text:"Te escucho… lee la frase en voz alta y pulsa «Listo» al terminar"})]);out.appendChild(live);
    function clearT(){clearTimeout(quiet);clearTimeout(cap);}
    function wrapUp(){ // termina con lo último que se entendió, o avisa de que no se oyó nada
      if(done)return;clearT();
      if(lastAlts||lastTxt){finish(lastAlts||[lastTxt]);return;}
      done=true;out.innerHTML="";
      out.appendChild(el("p",{cls:"trap",text:ios?"No te oí. Revisa que el micrófono esté permitido para Safari y que el Dictado esté activado (Ajustes → General → Teclado → Activar Dictado). Luego pulsa «Decirla» y habla cerca del teléfono.":"No te oí. Pulsa «Decirla», habla cerca del micrófono y pulsa «Listo» al terminar."}));
    }
    stopNow=function(){if(done)return;try{rec.stop();}catch(e){}setTimeout(function(){if(!ended){try{rec.abort();}catch(e){}reset();}wrapUp();},1500);};
    function reset(){busy=false;stopNow=null;mic.textContent="🎤 Decirla otra vez";}
    cap=setTimeout(function(){if(stopNow)stopNow();},12000);
    rec.onresult=function(e){
      if(done)return;
      var res=e.results[e.results.length-1],txt="";
      for(var k=0;k<e.results.length;k++)txt+=e.results[k][0].transcript+" ";
      txt=txt.replace(/\s+/g," ").trim();if(!txt)return;
      lastTxt=txt;
      if(res.isFinal){var alts=Array.prototype.map.call(res,function(a){return a.transcript;});lastAlts=e.results.length>1?[txt]:alts;}
      if(res.isFinal&&!rec.continuous){finish(lastAlts);return;}
      live.innerHTML="";live.appendChild(el("span",{cls:"plive-dot"}));
      live.appendChild(el("span",{text:"Te entiendo: "}));live.appendChild(el("i",{text:"«"+txt+"…»"}));
      var pr=X.pronounceScore(item.text,txt);
      showWords(pr.words.map(function(w){return w.ok?w:{w:w.w,ok:null};}));
      if(pr.score>=0.999){if(stopNow)stopNow();return;} // ya dijo toda la frase
      clearTimeout(quiet);quiet=setTimeout(function(){if(stopNow)stopNow();},ios?1800:2500);
    };
    function finish(alts){
      if(done)return;done=true;got=true;clearT();try{rec.stop();}catch(err){}
      out.innerHTML="";
      var best=null,heard="";alts.forEach(function(t){var r=X.pronounceScore(item.text,t);if(!best||r.score>best.score){best=r;heard=t;}});
      showWords(best.words);var pct=Math.round(best.score*100);
      S.pronDone=(S.pronDone||0)+1;cnt.textContent=S.pronDone+" frases practicadas";logMin(0.5);
      var msg=pct>=90?"¡Excelente! Se entendió todo.":pct>=70?"¡Bien! Repite las palabras en rojo.":"Escúchala otra vez (prueba «Más lento») y repítela despacio.";
      if(pct>=90){addXP(8);celebrate(mic,8);}else if(pct>=70)addXP(4);else addXP(0);
      out.appendChild(el("p",{style:"font-weight:600"},[el("span",{text:pct+" % · "}),el("span",{text:msg})]));
      out.appendChild(el("p",{cls:"note"},[el("span",{text:"Te entendí: "}),el("i",{text:"«"+heard+"»"})]));
      track("pronounce",{level:item.lvl,score:pct});save();renderStats();
    }
    rec.onerror=function(e){
      if(done)return;
      if(e.error==="no-speech"||e.error==="aborted"){return;} // lo resuelve onend / wrapUp
      done=true;got=true;clearT();out.innerHTML="";
      out.appendChild(el("p",{cls:"trap",text:pronError(e.error)}));
    };
    rec.onend=function(){ended=true;reset();wrapUp();};
    try{rec.start();}catch(err){clearT();reset();mic.textContent="🎤 Decirla";}
  });
  panel.appendChild(el("div",{cls:"row"},[mic,next,cnt]));
  panel.appendChild(out);
  panel.appendChild(el("p",{cls:"note hint",text:"El reconocimiento de voz lo hace tu navegador (en Chrome, con los servidores de Google). Learningall no guarda tu voz."}));
  box.appendChild(panel);
}

/* ---------- Grammar ---------- */
// Los temas se muestran por nivel (A1 → C1), aunque en la lista G estén en otro orden.
var LV_ORDER=["A1","A2","B1","B2","C1","C2"];
var GORDER=G.map(function(g,i){return i;}).sort(function(a,b){return (LV_ORDER.indexOf(G[a].l)-LV_ORDER.indexOf(G[b].l))||(a-b);});
function renderGlist(){
  var box=$("glist");box.innerHTML="";var sel=S.gsel!=null?S.gsel:GORDER[0];
  GORDER.forEach(function(i){var g=G[i];
    var sc=S.grammar[i];
    var b=el("button",{cls:"gcard",type:"button","aria-pressed":String(i===sel)},[el("span",{},[el("span",{cls:"chip"+(g.l==="B2"?" b2":""),text:g.l})]),el("b",{text:g.t}),el("span",{cls:"score",text:sc!=null?"Mejor resultado: "+sc+"/4":"Sin hacer"})]);
    b.addEventListener("click",function(){S.gsel=i;save();renderGlist();renderLesson();$("lesson").scrollIntoView({block:"start",behavior:"smooth"});});
    box.appendChild(b);
  });
}
function renderLesson(){
  var i=S.gsel!=null&&G[S.gsel]?S.gsel:GORDER[0],g=G[i],box=$("lesson");box.innerHTML="";
  var gh=el("h2",{text:g.t}),ruleP=el("p",{cls:"rule",text:g.rule});
  box.appendChild(el("div",{style:"display:grid;gap:6px"},[el("span",{cls:"label",text:"Tema "+(GORDER.indexOf(i)+1)+" · "+g.l}),gh]));
  box.appendChild(ruleP);foldAfter(gh,ruleP,"Ver la explicación del tema");
  var ex=el("div",{cls:"ex"});g.ex.forEach(function(e){ex.appendChild(el("span",{text:e}));});box.appendChild(ex);
  box.appendChild(el("p",{cls:"trap",text:g.trap}));
  var quiz=el("div",{});var right=0,answered=0;
  var scoreEl=el("p",{cls:"note",text:"Responde las 4 preguntas."});
  g.q.forEach(function(q,qi){
    var opts=el("div",{cls:"opts"}),why=el("p",{cls:"why",hidden:""}),tries=0;
    var ord=shuffle(q[1].map(function(o,k){return{o:o,ok:k===0};}));
    ord.forEach(function(op){
      var b=el("button",{cls:"opt",type:"button",text:op.o});
      b.addEventListener("click",function(){
        tries++;logMin(0.5);
        if(!op.ok){
          if(tries===1)mistake({key:"g:"+i+":"+qi,kind:"g",ref:[i,qi]});
          b.classList.add("wrong");b.disabled=true;why.textContent="No es esa. Pista: "+q[2]+" Vuelve a intentarlo.";why.hidden=false;return;
        }
        answered++;if(tries===1){right++;addXP(10);}celebrate(b,6);
        Array.prototype.forEach.call(opts.children,function(c){c.disabled=true;});b.classList.add("right");
        why.textContent=q[2];why.hidden=false;
        if(answered===g.q.length){track("grammar_quiz",{topic:g.t,score:right});var best=S.grammar[i];if(best==null||right>best)S.grammar[i]=right;S.gramDone=(S.gramDone||0)+1;save();renderGlist();scoreEl.textContent="Resultado: "+right+"/4 a la primera. "+(right===4?"¡Perfecto! Tema dominado.":"Repasa la explicación y vuelve a intentarlo.");scoreEl.style.fontWeight="600";
          if(right<4)scoreEl.after(el("button",{cls:"btn ghost",type:"button",text:"Repetir las preguntas",onclick:function(){renderLesson();}}));}
      });
      opts.appendChild(b);
    });
    quiz.appendChild(el("div",{cls:"q"},[gapText(q[0]),opts,why]));
  });
  box.appendChild(el("h3",{text:"Practica"}));box.appendChild(quiz);
  if(TR[i]){
    var wh=el("h3",{text:"Ahora escríbelo tú"}),wp=el("p",{cls:"note",text:"Elegir entre opciones no basta: escribe la frase completa en "+LANG.lower+". Si fallas, vuelve a tu repaso de errores."});
    var wbox=el("div",{cls:"wlist"});
    TR[i].forEach(function(t,j){
      var k="t:"+i+":"+j;
      wbox.appendChild(el("div",{cls:"q"},[el("p",{cls:"qtext es",text:(j+1)+". "+t.es}),writeTask({prompt:t.es,accepted:t.en,allowClaude:true,
        onDone:function(ok){logMin(1);track("sentence",{topic:g.t,ok:ok});if(ok)addXP(12);else mistake({key:k,kind:"t",ref:[i,j]});},
        onChange:function(ok){if(ok){unMistake(k);addXP(12);}}})]));
    });
    box.appendChild(wh);box.appendChild(wp);box.appendChild(wbox);
  }
  var row=el("div",{cls:"row"},[scoreEl]);
  row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Reintentar",onclick:renderLesson}));
  var nx=GORDER[GORDER.indexOf(i)+1];
  if(nx!=null)row.appendChild(el("button",{cls:"btn",type:"button",text:"Siguiente tema",onclick:function(){S.gsel=nx;save();renderGlist();renderLesson();}}));
  box.appendChild(row);
}

/* ---------- Vocabulary ---------- */
// Mazo: tarjetas base (V, clave = índice), por niveles (V2, "x"+i) y las del estudiante ("m"+id).
var EXTRA_CATS=V2.map(function(v){return v[0];}).filter(function(c,i,a){return a.indexOf(c)===i;}).sort(function(a,b){var la=LV_ORDER.indexOf(a.slice(0,2)),lb=LV_ORDER.indexOf(b.slice(0,2));return la<0||lb<0?0:la-lb;}).concat(["Mis palabras"]);
function deck(){
  var d=[];
  V.forEach(function(v,i){d.push({key:String(i),cat:v[0],en:v[1],es:v[2],eg:v[3]});});
  V2.forEach(function(v,i){d.push({key:"x"+i,cat:v[0],en:v[1],es:v[2],eg:v[3],theme:v[4]||""});});
  (S.myCards||[]).forEach(function(c){d.push({key:"m"+c.id,cat:"Mis palabras",en:c.en,es:c.es,eg:c.eg||""});});
  return d;
}
var curCard=null,flipped=false;
function box(k){return (S.cards[k]&&S.cards[k].b)||1;}
function inCat(c){return S.cat==="Todas"||c.cat===S.cat;}
// Palabras nuevas: entran unas pocas al día, en orden de nivel empezando por el tuyo.
// Las ya vistas se repasan según su caja (sistema Leitner).
var NEW_PER_DAY={estandar:15,intensivo:30};
function newLimit(){return NEW_PER_DAY[modeKey()]||15;}
function newToday(){return S.newDay&&S.newDay.d===today()?S.newDay.n:0;}
function isNewCard(c){return c.key.charAt(0)!=="m"&&!S.cards[c.key];}
function cardLevel(c){return c.key.charAt(0)==="x"?c.cat.slice(0,2):(LANG.vocabLevel||"B1");}
function unseenCards(pool){
  var base=LV_ORDER.indexOf(String(S.level||"").slice(0,2));if(base<0)base=0;
  return pool.map(function(c,i){var l=LV_ORDER.indexOf(cardLevel(c));return{c:c,i:i,r:l>=base?l-base:10+base-l};})
    .filter(function(x){return isNewCard(x.c);}).sort(function(a,b){return a.r-b.r||a.i-b.i;}).map(function(x){return x.c;});
}
function canLearnNew(){return newToday()<newLimit()||S.moreNew===today();}
function pickCard(){
  var pool=deck().filter(inCat);
  if(!pool.length){curCard=null;renderCard();return;}
  var unseen=unseenCards(pool).filter(function(c){return !curCard||c.key!==curCard.key;});
  var w=[];pool.forEach(function(c){if(isNewCard(c))return;var b=box(c.key);var n=b===1?8:b===2?4:b===3?2:b===4?1:0;if(b===5&&Math.random()<.15)n=1;for(var k=0;k<n;k++)w.push(c);});
  var low=pool.filter(function(c){return !isNewCard(c)&&box(c.key)<=2;}).length;
  if(unseen.length&&canLearnNew()&&(!w.length||low<12||Math.random()<0.35)){curCard=unseen[0];flipped=false;renderCard();return;}
  if(!w.length){
    var seen=pool.filter(function(c){return !isNewCard(c);});
    if(seen.length){w=seen;}
    else{curCard=null;renderCard();return;}
  }
  var c,tries=0;do{c=w[Math.floor(Math.random()*w.length)];tries++;}while(curCard&&c.key===curCard.key&&tries<20);
  curCard=c;flipped=false;renderCard();
}
function renderCats(){var c=$("cats");c.innerHTML="";CATS.concat(EXTRA_CATS).forEach(function(n){c.appendChild(el("button",{type:"button","aria-pressed":String(S.cat===n),text:n,onclick:function(){S.cat=n;save();renderCats();renderBoxes();pickCard();}}));});}
function renderDir(){
  var seg=$("carddir");if(!seg)return;seg.innerHTML="";
  [["en-es",""+LANG.name+" → español","Gira la tarjeta"],["es-en","Español → "+LANG.lower+"","Escribe la palabra"]].forEach(function(d){
    seg.appendChild(el("button",{type:"button","aria-pressed":String((S.cardDir||"en-es")===d[0]),onclick:function(){S.cardDir=d[0];save();renderDir();flipped=false;renderCard();}},[el("b",{text:d[1]}),el("span",{text:d[2]})]));
  });
}
function gradeCard(v,ok){
  if(isNewCard(v)){var n=newToday();S.newDay={d:today(),n:n+1};}
  if(ok){S.cards[v.key]={b:Math.min(5,box(v.key)+1)};addXP(2);}else{S.cards[v.key]={b:1};save();}
  logMin(0.3);renderBoxes();
}
function renderCard(){
  var c=$("card"),b=$("cardbtns");c.innerHTML="";b.innerHTML="";
  var v=curCard;
  if(!v){
    var left=unseenCards(deck().filter(inCat)).length;
    if(left&&!canLearnNew()){
      c.appendChild(el("div",{cls:"note",text:"¡Ya aprendiste las "+newLimit()+" palabras nuevas de hoy! Mañana llegan más. Si tienes energía, puedes seguir."}));
      b.appendChild(el("button",{cls:"btn",type:"button",text:"Aprender más palabras hoy",onclick:function(){S.moreNew=today();save();pickCard();}}));
      return;
    }
    c.appendChild(el("div",{cls:"note",text:S.cat==="Mis palabras"?"Aún no has añadido palabras. Usa el formulario de abajo.":"No hay tarjetas en esta categoría."}));return;
  }
  c.appendChild(el("span",{cls:"label",text:(isNewCard(v)?"Nueva · ":"")+v.cat+(v.theme?" · "+v.theme:"")+(isNewCard(v)?"":" · caja "+box(v.key))}));
  if((S.cardDir||"en-es")==="es-en"){
    c.appendChild(el("div",{cls:"en",text:v.es}));
    var task=writeTask({prompt:v.es,accepted:[v.en],placeholder:"Escríbelo en "+LANG.lower+"…",allowOverride:true,
      onDone:function(ok){gradeCard(v,ok);c.appendChild(el("div",{cls:"eg",text:v.eg}));b.innerHTML="";
        b.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Escuchar",onclick:function(){speakSeq([v.en,v.eg]);}}));
        var nx=el("button",{cls:"btn",type:"button",text:"Siguiente",onclick:pickCard});b.appendChild(nx);nx.focus({preventScroll:true});},
      onChange:function(ok){if(ok){S.cards[v.key]={b:Math.min(5,box(v.key)+1)};save();renderBoxes();}}});
    c.appendChild(task);task.focusInput();
    b.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Saltar",onclick:pickCard}));
    return;
  }
  c.appendChild(el("div",{cls:"en",text:v.en}));
  if(flipped){c.appendChild(el("div",{cls:"es",text:v.es}));if(v.eg)c.appendChild(el("div",{cls:"eg",text:v.eg}));}
  else c.appendChild(el("div",{cls:"note",text:"¿Qué significa? Dilo en voz alta y gira la tarjeta."}));
  b.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Escuchar",onclick:function(){speakSeq(flipped&&v.eg?[v.en,v.eg]:[v.en]);}}));
  if(!flipped)b.appendChild(el("button",{cls:"btn",type:"button",text:"Girar",onclick:function(){flipped=true;renderCard();}}));
  else{
    b.appendChild(el("button",{cls:"btn ghost",type:"button",text:"No la sabía",onclick:function(){gradeCard(v,false);pickCard();}}));
    b.appendChild(el("button",{cls:"btn",type:"button",text:"La sabía",onclick:function(){gradeCard(v,true);pickCard();}}));
  }
}
function renderBoxes(){var cnt=[0,0,0,0,0],nw=0,all=deck().filter(inCat);all.forEach(function(v){if(isNewCard(v))nw++;else cnt[box(v.key)-1]++;});var b=$("boxes");b.innerHTML="";
  b.appendChild(el("span",{cls:"newcount",text:"Nuevas hoy: "+Math.min(newToday(),newLimit())+"/"+newLimit()}));
  cnt.forEach(function(n,i){b.appendChild(el("span",{text:"Caja "+(i+1)+": "+n}));});
  b.appendChild(el("span",{text:"Por aprender: "+nw}));
  if(nw&&!canLearnNew())b.appendChild(el("button",{cls:"btn ghost small",type:"button",text:"Más palabras nuevas hoy",onclick:function(){S.moreNew=today();save();renderBoxes();pickCard();}}));
  b.appendChild(el("span",{text:"Dominadas: "+cnt[4]+"/"+all.length}));}
function renderMyWords(){
  var ul=$("mywords");if(!ul)return;ul.innerHTML="";
  (S.myCards||[]).slice().reverse().forEach(function(c){
    ul.appendChild(el("li",{},[el("span",{},[el("b",{text:c.en}),document.createTextNode(" · "+c.es)]),el("button",{cls:"btn ghost small",type:"button",text:"Quitar","aria-label":"Quitar "+c.en,onclick:function(){S.myCards=S.myCards.filter(function(x){return x.id!==c.id;});delete S.cards["m"+c.id];save();renderMyWords();renderBoxes();if(curCard&&curCard.key==="m"+c.id)pickCard();}})]));
  });
  if(!(S.myCards||[]).length)ul.appendChild(el("li",{cls:"note",text:"Todavía no hay palabras tuyas."}));
}
function initAddWord(){
  var f=$("addword");if(!f)return;
  f.addEventListener("submit",function(e){e.preventDefault();var en=$("nw-en").value.trim(),es=$("nw-es").value.trim(),eg=$("nw-eg").value.trim();if(!en||!es)return;
    S.myCards=S.myCards||[];S.myCards.push({id:Date.now().toString(36),en:en,es:es,eg:eg});addXP(1);
    f.reset();$("nw-en").focus();renderMyWords();renderBoxes();});
}

/* ---------- Writing ---------- */
var curPrompt=S.prompt||0;
function renderPrompts(){var p=$("prompts");p.innerHTML="";PROMPTS.forEach(function(x,i){p.appendChild(el("button",{cls:"prompt",type:"button","aria-pressed":String(i===curPrompt),onclick:function(){curPrompt=i;S.prompt=i;save();renderPrompts();}},[el("span",{cls:"chip"+(x[0]==="B2"?" b2":""),text:x[0]}),el("span",{},[el("b",{text:x[1]+" · "}),document.createTextNode(x[2]+" ("+x[3]+" words)")])]));});}
function wc(){var t=$("essay").value.trim();var n=t?t.split(/\s+/).length:0;$("wc").textContent=n+" palabras · objetivo "+PROMPTS[curPrompt][3];try{localStorage.setItem(LS+":draft",$("essay").value);}catch(e){}return n;}
async function correct(){
  var text=$("essay").value.trim(),fb=$("feedback");
  if(wc()<30){fb.innerHTML="";fb.appendChild(el("p",{cls:"note",text:"Escribe al menos 30 palabras para recibir una corrección útil."}));return;}
  var p=PROMPTS[curPrompt],btn=$("correct");btn.disabled=true;fb.innerHTML="";
  fb.appendChild(el("div",{cls:"panel"},[el("p",{cls:"note",text:"Corrigiendo… puede tardar hasta un minuto."})]));
  var prompt="Eres un examinador experto de "+LANG.exam+". Un estudiante "+(LANG.learner||"hispanohablante")+" de "+LANG.lower+" (nivel estimado: "+(S.level||"desconocido")+") ha escrito este texto.\n\nTAREA ("+p[0]+", "+p[3]+" palabras): "+p[2]+"\n\nTEXTO DEL ESTUDIANTE:\n\"\"\"\n"+text+"\n\"\"\"\n\nEvalúalo. nivel: A2, B1, B1+, B2, B2+, C1, C1+ o C2. resumen: 2 frases en "+(LANG.explainIn||"español")+". puntos: Contenido, Organizacion, Gramatica y Vocabulario de 1 a 5. errores: como máximo los 10 más importantes, con el fragmento exacto, la corrección y una explicación breve en "+(LANG.explainIn||"español")+". texto_corregido: el texto completo corregido manteniendo el estilo del estudiante. mejoras_b2: 3 sugerencias en "+(LANG.explainIn||"español")+" para subir al siguiente nivel, con ejemplos en "+LANG.lower+".";
  try{
    var raw=await ask({messages:[{role:"user",content:prompt}],effort:"medium",schema:FEEDBACK_SCHEMA});
    var fbr=JSON.parse(raw);renderFeedback(fbr);logMin(15);addXP(30);track("essay",{task:p[1],level:fbr.nivel,words:wc()});
  }catch(e){fb.innerHTML="";fb.appendChild(el("p",{cls:"note",text:errorText(e&&e.code)}));}
  finally{btn.disabled=false;}
}
var FEEDBACK_SCHEMA={type:"object",additionalProperties:false,required:["nivel","resumen","puntos","errores","texto_corregido","mejoras_b2"],properties:{
  nivel:{type:"string",enum:["A2","B1","B1+","B2","B2+","C1","C1+","C2"]},
  resumen:{type:"string"},
  puntos:{type:"object",additionalProperties:false,required:["Contenido","Organizacion","Gramatica","Vocabulario"],properties:{Contenido:{type:"integer"},Organizacion:{type:"integer"},Gramatica:{type:"integer"},Vocabulario:{type:"integer"}}},
  errores:{type:"array",items:{type:"object",additionalProperties:false,required:["original","correccion","explicacion"],properties:{original:{type:"string"},correccion:{type:"string"},explicacion:{type:"string"}}}},
  texto_corregido:{type:"string"},
  mejoras_b2:{type:"array",items:{type:"string"}}
}};
var SCORE_LABELS={Contenido:"Contenido",Organizacion:"Organización",Gramatica:"Gramática",Vocabulario:"Vocabulario"};
function renderFeedback(r){
  var fb=$("feedback");fb.innerHTML="";var p=el("div",{cls:"panel feedback"});
  p.appendChild(el("div",{cls:"row",style:"justify-content:space-between"},[el("h3",{text:"Nivel estimado del texto"}),el("span",{cls:"chip b2",style:"font-size:1rem",text:String(r.nivel||"?")})]));
  if(r.resumen)p.appendChild(el("p",{text:String(r.resumen)}));
  if(r.puntos&&typeof r.puntos==="object"){var sc=el("div",{cls:"scores"});Object.keys(r.puntos).forEach(function(k){sc.appendChild(el("div",{},[el("span",{cls:"label",text:SCORE_LABELS[k]||k}),el("b",{text:String(r.puntos[k])+"/5"})]));});p.appendChild(sc);}
  if(Array.isArray(r.errores)&&r.errores.length){var e=el("div",{},[el("h3",{text:"Errores ("+r.errores.length+")"})]);r.errores.forEach(function(x){e.appendChild(el("div",{cls:"err"},[el("span",{},[el("del",{text:String(x.original||"")}),document.createTextNode(" → "),el("ins",{text:String(x.correccion||"")})]),el("span",{cls:"note",text:String(x.explicacion||"")})]));});p.appendChild(e);}
  if(r.texto_corregido){p.appendChild(el("h3",{text:"Texto corregido"}));p.appendChild(el("p",{style:"white-space:pre-wrap;background:var(--bg);padding:12px;border-radius:6px",text:String(r.texto_corregido)}));p.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Escuchar el texto corregido",style:"justify-self:start",onclick:function(){speak(String(r.texto_corregido).slice(0,1900));}}));}
  if(Array.isArray(r.mejoras_b2)){var m=el("ul",{style:"margin:0;padding-left:1.2em;display:grid;gap:6px"});r.mejoras_b2.forEach(function(x){m.appendChild(el("li",{text:String(x)}));});p.appendChild(el("h3",{text:"Para subir de nivel"}));p.appendChild(m);}
  fb.appendChild(p);
}

/* ---------- Conversation ---------- */
var turns=[],chatCtl=null;
function sceneIdx(){return Number($("scene").value)||0;}
function rules(){var s=SCENES[sceneIdx()];return LANG.tutorRules(s[1],S.level||"B1");}
function addMsg(role,text){
  var c=$("chat"),parts=role==="bot"?String(text).split(/\n-{3,}\n?/):[text];
  var m=el("div",{cls:"msg "+(role==="me"?"me":"bot")},[document.createTextNode(parts[0].trim())]);
  if(parts[1])m.appendChild(el("span",{cls:"fix",text:parts.slice(1).join("\n").trim()}));
  if(role==="bot")m.appendChild(el("button",{cls:"say",type:"button",text:"Escuchar",onclick:function(){speak(parts[0].trim());}}));
  c.appendChild(m);c.scrollTop=c.scrollHeight;return m;
}
function startScene(){if(chatCtl)chatCtl.abort();var s=SCENES[sceneIdx()];turns=[{role:"user",content:"(Start the role-play.)"},{role:"assistant",content:s[2]}];$("chat").innerHTML="";addMsg("bot",s[2]);try{localStorage.setItem(LS+":scene",String(sceneIdx()));}catch(e){}}
async function send(ev){
  ev.preventDefault();var inp=$("say"),t=inp.value.trim();if(!t)return;
  inp.value="";addMsg("me",t);turns.push({role:"user",content:t});
  var bubble=addMsg("bot","…");$("send").disabled=true;chatCtl=new AbortController();
  try{
    var text=await ask({system:rules(),messages:turns.slice(),effort:"low",signal:chatCtl.signal,onText:function(full){bubble.firstChild.textContent=full.split(/\n-{3,}/)[0];}});
    turns.push({role:"assistant",content:text});bubble.remove();addMsg("bot",text);logMin(1.5);addXP(5);track("chat",{scene:SCENES[sceneIdx()][0]});
    if(turns.length>26)turns=turns.slice(0,2).concat(turns.slice(-24));
  }catch(e){bubble.remove();turns.pop();if(e&&e.code!=="cancelled")addMsg("bot","("+errorText(e&&e.code)+")");}
  finally{$("send").disabled=false;}
}

/* ---------- Settings ---------- */
function renderKeyState(){var has=!!getKey();$("keystate").textContent=has?"Clave guardada en este navegador. Modelo: "+MODEL+".":"Sin clave: la corrección de textos y el tutor están desactivados.";$("aiwarn").hidden=has;$("chatwarn").hidden=has;$("forget").hidden=!has;}
function initVoicePicker(){
  var sel=$("voicesel"),note=$("voicenote"),test=$("voicetest");if(!sel)return;
  function fill(){
    var vs=rankedVoices();sel.innerHTML="";
    var best=vs[0];
    sel.appendChild(el("option",{value:"",text:"Voz natural de Learningall (recomendada)"}));
    var dv=el("option",{value:"device",text:"Del dispositivo: automática"+(best?" ("+best.name+")":"")});if(S.voice==="device")dv.selected=true;sel.appendChild(dv);
    vs.forEach(function(v){var op=el("option",{value:v.voiceURI,text:"Del dispositivo: "+v.name+(voiceScore(v)>=45?" ★":"")});if(S.voice===v.voiceURI)op.selected=true;sel.appendChild(op);});
    note.textContent=vs.length?(vs.length===1?"Este dispositivo tiene 1 voz para este idioma.":"Este dispositivo tiene "+vs.length+" voces para este idioma. Las marcadas con ★ suenan más naturales."):"No se encontraron voces para este idioma en este dispositivo.";
  }
  fill();
  try{speechSynthesis.addEventListener("voiceschanged",fill);}catch(e){}
  sel.addEventListener("change",function(){S.voice=sel.value||null;save();});
  test.addEventListener("click",function(){
    var t=(DICT[0]||{}).text||"";
    if(!S.voice&&t&&AU.hasAudio(t)){AU.playRecorded([t],1,function(){speakDevice(t,.95);});return;}
    speakDevice(LANG.code==="en"?"Hi! This is how I sound. Let's practice together.":"Bonjour ! Voilà ma voix. On pratique ensemble ?",.95);
  });
}
function initSettings(){
  $("keyform").addEventListener("submit",function(e){e.preventDefault();var v=$("apikey").value.trim();if(!v)return;setKey(v);$("apikey").value="";renderKeyState();});
  $("forget").addEventListener("click",function(){setKey("");renderKeyState();});
  renderKeyState();
}

/* ---------- Dictation (Web Speech API, Chrome/Edge) ---------- */
function initMic(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;
  var mic=$("mic"),rec=new SR(),on=false;rec.lang=LANG.recog;rec.interimResults=false;rec.continuous=false;mic.hidden=false;
  rec.onresult=function(e){var i=$("say");for(var k=e.resultIndex;k<e.results.length;k++)if(e.results[k].isFinal)i.value=(i.value+" "+e.results[k][0].transcript).trim();};
  rec.onend=function(){on=false;mic.textContent="Hablar";};
  rec.onerror=function(e){on=false;mic.textContent="Hablar";if(e.error==="not-allowed")mic.hidden=true;};
  mic.addEventListener("click",function(){if(on){rec.stop();return;}try{rec.start();on=true;mic.textContent="Parar";}catch(err){}});
}


/* ---------- Cuentas y sincronización ---------- */
var cloudUser=null,amAdmin=false,syncReady=false,syncTimer=null,syncMsg="",pendingChoice=null,authMode="entrar";
function setIntent(type,method){try{sessionStorage.setItem(LS+":intent",JSON.stringify({type:type,method:method}));}catch(e){}}
function takeIntent(){try{var v=sessionStorage.getItem(LS+":intent");sessionStorage.removeItem(LS+":intent");return v?JSON.parse(v):null;}catch(e){return null;}}
function track(type,detail){if(syncReady)cloud.track(type,detail,LANG_CODE);}
function summary(){return{level:S.level||null,xp:S.xp||0,minutes:S.minutes||0,mode:modeKey(),startWeek:startWeek(),planPct:planPct(),streak:streak(),reviewQueue:(S.review||[]).length,checks:(S.history||[]).length};}
function queueSync(){if(!syncReady)return;clearTimeout(syncTimer);syncTimer=setTimeout(pushNow,2500);}
function pushNow(){
  clearTimeout(syncTimer);syncTimer=null;if(!syncReady)return Promise.resolve();
  setSync("Guardando…");
  return cloud.saveState(LANG_CODE,S,summary()).then(function(){setSync("Guardado en tu cuenta a las "+new Date().toLocaleTimeString(UI_LOCALE, {hour:"2-digit",minute:"2-digit"}));})
    .catch(function(){setSync("Sin conexión: se guardará cuando vuelva internet.");});
}
function setSync(m){syncMsg=m;var n=$("syncmsg");if(n)n.textContent=m;var h=$("acctbtn");if(h)h.title=m;}
function hasProgress(st){return !!st&&((st.xp||0)>0||!!st.test||!!st.onboarded);}
function applyRemote(st){
  if(cloudUser)st.uid=cloudUser.uid;
  try{localStorage.setItem(LS,JSON.stringify(st));}catch(e){}
  location.reload();
}
function wipeLocal(){try{["rutab2:v1","rutab2:fr:v1"].forEach(function(k){localStorage.removeItem(k);localStorage.removeItem(k+":draft");});}catch(e){}}
function onUser(u){
  cloudUser=u;syncReady=false;amAdmin=false;pendingChoice=null;renderAcctBtn();
  if(!u){renderAccount();route();return;}
  cloud.loadState(LANG_CODE).then(function(remote){
    var rs=remote&&remote.state;
    if(!rs){S.uid=u.uid;syncReady=true;save();pushNow();}
    else if(S.uid===u.uid){
      if((remote.updatedAt||0)>(S.updatedAt||0)+1000){applyRemote(rs);return;}
      syncReady=true;if((S.updatedAt||0)>(remote.updatedAt||0)+1000)pushNow();else setSync("Tu progreso está al día.");
    }
    else if(S.uid&&S.uid!==u.uid){applyRemote(rs);return;}
    else if(hasProgress(S)&&hasProgress(rs)){pendingChoice=rs;renderAccount();if(location.hash!=="#cuenta")location.hash="#cuenta";return;}
    else if(hasProgress(S)){S.uid=u.uid;syncReady=true;save();pushNow();}
    else{applyRemote(rs);return;}
    var it=takeIntent();track(it?it.type:"visit",it?{method:it.method}:{});
    renderAccount();
    return cloud.isAdmin().then(function(a){amAdmin=a;renderAcctBtn();});
  }).catch(function(e){setSync("No se pudo leer tu progreso de la nube: "+((e&&e.code)||"error"));renderAccount();});
}
function renderAcctBtn(){
  var t=$("tab-cuenta");if(t){t.hidden=!cloud.enabled;t.textContent=cloudUser?"Mi cuenta":"Entrar";}decorateTabs();
  var a=$("tab-admin");if(a)a.hidden=!amAdmin;
  var w=$("welcome-login");if(w){w.hidden=!cloud.enabled;w.textContent=cloudUser?"Mi cuenta"+(amAdmin?" y administración":""):"Ya tengo cuenta: entrar";}
}
function renderAccount(){
  var box=$("accountbox");if(!box)return;box.innerHTML="";
  if(!cloud.enabled){box.appendChild(el("div",{cls:"panel"},[el("p",{text:"Las cuentas no están activadas en este sitio. Tu progreso se guarda solo en este navegador."})]));return;}
  if(pendingChoice){
    var rs=pendingChoice;
    box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:12px"},[
      el("h3",{text:"¿Qué progreso quieres conservar?"}),
      el("p",{text:"Tu cuenta ya tiene progreso guardado y este navegador también tiene progreso sin cuenta."}),
      el("div",{cls:"choices"},[
        el("button",{cls:"choice primary",type:"button",onclick:function(){pendingChoice=null;applyRemote(rs);}},[el("span",{cls:"label",text:"Recomendado"}),el("b",{text:"El de mi cuenta"}),el("span",{text:"Nivel "+(rs.level||"—")+" · "+(rs.xp||0)+" XP · "+((rs.minutes||0)/60).toFixed(1)+" h"})]),
        el("button",{cls:"choice",type:"button",onclick:function(){pendingChoice=null;S.uid=cloudUser.uid;syncReady=true;save();pushNow();var it=takeIntent();track(it?it.type:"visit",it?{method:it.method}:{});renderAccount();cloud.isAdmin().then(function(a){amAdmin=a;renderAcctBtn();});}},[el("span",{cls:"label",text:"Reemplaza el de la cuenta"}),el("b",{text:"El de este navegador"}),el("span",{text:"Nivel "+(S.level||"—")+" · "+(S.xp||0)+" XP · "+((S.minutes||0)/60).toFixed(1)+" h"})])
      ])
    ]));
    return;
  }
  if(cloudUser){
    var name=cloudUser.displayName||cloudUser.email;
    var kids=[el("span",{cls:"label",text:"Sesión iniciada"}),el("h3",{text:name}),cloudUser.displayName?el("p",{cls:"note",text:cloudUser.email}):null,
      el("p",{cls:"note",id:"syncmsg",text:syncMsg||"Conectando…"}),
      el("p",{text:"Tu progreso se guarda en tu cuenta. Entra con el mismo email en cualquier ordenador o móvil y seguirás donde lo dejaste."}),
      el("div",{cls:"row"},[
        el("button",{cls:"btn",type:"button",text:"Guardar ahora",onclick:pushNow}),
        el("button",{cls:"btn ghost",type:"button",text:"Cerrar sesión",onclick:function(){
          var go=function(){track("logout",{});cloud.signOut().then(function(){wipeLocal();location.hash="";location.reload();});};
          if(syncReady)pushNow().then(go);else go();}})
      ]),
      el("p",{cls:"note",text:"Al cerrar sesión se borra el progreso de este navegador (queda guardado en tu cuenta). Útil en ordenadores compartidos."})];
    if(amAdmin)kids.push(el("a",{cls:"btn ghost",href:"#admin",text:"Panel de administración"}));
    var del=el("details",{cls:"review"},[el("summary",{text:"Privacidad y borrar la cuenta"}),
      el("p",{cls:"note",text:"Se guarda tu progreso y un registro de tu actividad en el sitio (ejercicios, resultados, tiempo de estudio). Lo ven tú y el administrador del sitio, y sirve para seguir tu avance. Tu clave de API de Claude no se sube nunca."}),
      el("p",{cls:"note",text:"Identificador de usuario: "+cloudUser.uid}),
      el("button",{cls:"btn ghost",type:"button",text:"Borrar mi cuenta y todos mis datos",onclick:function(ev){
        if(!window.confirm("¿Borrar tu cuenta y todo tu progreso guardado? No se puede deshacer."))return;
        ev.currentTarget.disabled=true;syncReady=false;
        cloud.deleteAccount().then(function(){wipeLocal();location.hash="";location.reload();}).catch(function(e){setSync(cloud.authError(e));renderAccount();});
      }})]);
    kids.push(del);
    box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:10px"},kids));return;
  }
  var seg=el("div",{cls:"seg",role:"group","aria-label":"Entrar o crear cuenta"});
  [["entrar","Entrar","Ya tengo cuenta"],["crear","Crear cuenta","Es gratis"]].forEach(function(m){seg.appendChild(el("button",{type:"button","aria-pressed":String(authMode===m[0]),onclick:function(){authMode=m[0];renderAccount();}},[el("b",{text:m[1]}),el("span",{text:m[2]})]));});
  var msg=el("p",{cls:"note",role:"status"});
  var nameI=el("input",{type:"text",id:"au-name",placeholder:"Tu nombre",autocomplete:"name","aria-label":"Tu nombre"});
  var emailI=el("input",{type:"email",id:"au-email",placeholder:"Email",autocomplete:"email",required:"","aria-label":"Email"});
  var passI=el("input",{type:"password",id:"au-pass",placeholder:authMode==="crear"?"Contraseña (mínimo 6 caracteres)":"Contraseña",autocomplete:authMode==="crear"?"new-password":"current-password",required:"","aria-label":"Contraseña"});
  var submit=el("button",{cls:"btn",text:authMode==="crear"?"Crear cuenta":"Entrar"});
  var form=el("form",{cls:"authform"},[authMode==="crear"?nameI:null,emailI,passI,submit]);
  function busy(b){Array.prototype.forEach.call(box.querySelectorAll("button,input"),function(x){x.disabled=b;});}
  form.addEventListener("submit",function(e){e.preventDefault();busy(true);msg.textContent="Un momento…";
    var pr=authMode==="crear"?cloud.signUp(emailI.value.trim(),passI.value,nameI.value.trim()):cloud.signIn(emailI.value.trim(),passI.value);
    setIntent(authMode==="crear"?"signup":"login","email");
    pr.then(function(){msg.textContent="";}).catch(function(err){busy(false);msg.textContent=cloud.authError(err);});
  });
  var google=el("button",{cls:"btn ghost",type:"button",text:"Continuar con Google",onclick:function(){busy(true);msg.textContent="";setIntent("login","google");cloud.signInGoogle().catch(function(err){busy(false);msg.textContent=cloud.authError(err);});}});
  var forgot=el("button",{cls:"linkbtn",type:"button",text:"¿Olvidaste la contraseña?",onclick:function(){var em=emailI.value.trim();if(!em){msg.textContent="Escribe tu email arriba y vuelve a pulsar.";return;}cloud.resetPassword(em).then(function(){msg.textContent="Te hemos enviado un email para cambiar la contraseña.";}).catch(function(err){msg.textContent=cloud.authError(err);});}});
  box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:12px"},[
    el("h3",{text:"Guarda tu progreso en una cuenta"}),
    el("p",{cls:"note",text:"Con una cuenta, tu nivel, tu plan, tus errores y tus horas se guardan en la nube y puedes seguir desde cualquier ordenador o móvil. Si ya tienes progreso en este navegador, se sube a tu cuenta."}),
    seg,form,el("div",{cls:"row"},[google,authMode==="entrar"?forgot:null]),msg,
    el("p",{cls:"note",text:"Se guarda tu progreso y un registro de tu actividad en el sitio (ejercicios y resultados), visible para ti y para el administrador del sitio."})
  ]));
}

/* ---------- Panel de administración ---------- */
var EVENT_NAMES={visit:"Entró en el sitio",login:"Inició sesión",signup:"Creó su cuenta",logout:"Cerró sesión",test:"Test de nivel",start:"Eligió punto de partida",control:"Control semanal",grammar_quiz:"Ejercicios de gramática",sentence:"Frase escrita",dictation:"Dictado",review:"Repaso de error",essay:"Texto corregido",chat:"Mensaje al tutor",task:"Tarea del plan",mode:"Cambió de ritmo",hours_logged:"Registró horas fuera"};
function fmtDate(d){return d?d.toLocaleDateString(UI_LOCALE, {day:"2-digit",month:"short"})+" "+d.toLocaleTimeString(UI_LOCALE, {hour:"2-digit",minute:"2-digit"}):"—";}
function eventText(e){
  var d=e.detail||{},parts=[];
  if(d.level)parts.push("nivel "+d.level);
  if(d.n!=null&&d.correct!=null)parts.push(d.correct+"/"+d.n+" correctas");
  if(d.score!=null)parts.push(d.score+"/4");
  if(d.topic)parts.push(d.topic);
  if(d.ok!=null)parts.push(d.ok?"correcto":"fallo");
  if(d.kind)parts.push({g:"gramática",t:"frase",d:"dictado"}[d.kind]||d.kind);
  if(d.unit!=null)parts.push("unidad "+d.unit);
  if(d.task)parts.push((d.done?"✓ ":"✗ ")+d.task);
  if(d.mode)parts.push(d.mode);
  if(d.min)parts.push("+"+d.min+" min");
  if(d.scene)parts.push(d.scene);
  if(d.task&&d.words)parts.push(d.words+" palabras");
  if(d.method)parts.push(d.method);
  return parts.join(" · ");
}
var adminSel=null;
function renderAdmin(){
  var box=$("adminbox");box.innerHTML="";
  if(!amAdmin){box.appendChild(el("p",{cls:"note",text:"Solo para administradores."}));return;}
  var status=el("p",{cls:"note",text:"Cargando usuarios…"});box.appendChild(status);
  cloud.listUsers().then(function(users){
    status.remove();
    var now=Date.now(),week=users.filter(function(u){return u.lastActive&&now-u.lastActive.getTime()<7*864e5;}).length;
    function langs(u){return Object.keys(u.summary||{}).filter(function(k){return u.summary[k]&&typeof u.summary[k]==="object";});}
    function mins(u){return langs(u).reduce(function(a,k){return a+(u.summary[k].minutes||0);},0);}
    var hours=users.reduce(function(a,u){return a+mins(u);},0)/60;
    var st=el("div",{cls:"scores"},[
      el("div",{},[el("span",{cls:"label",text:"Usuarios"}),el("b",{text:String(users.length)})]),
      el("div",{},[el("span",{cls:"label",text:"Activos 7 días"}),el("b",{text:String(week)})]),
      el("div",{},[el("span",{cls:"label",text:"Horas totales"}),el("b",{text:hours.toFixed(1)})])
    ]);
    box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:12px"},[el("h3",{text:"Resumen"}),st]));
    var tbl=el("table",{cls:"utable"});
    tbl.appendChild(el("thead",{},[el("tr",{},["Usuario","Idioma y nivel","Horas","Última vez"].map(function(h){return el("th",{text:h});}))]));
    var tb=el("tbody");
    users.forEach(function(u){
      var tr=el("tr",{cls:adminSel===u.uid?"sel":"",tabindex:"0",onclick:function(){adminSel=u.uid;renderAdmin();},onkeydown:function(e){if(e.key==="Enter"){adminSel=u.uid;renderAdmin();}}},[
        el("td",{},[el("b",{text:u.name||u.email||u.uid.slice(0,8)}),u.name?el("span",{cls:"note",text:" "+u.email}):null]),
        el("td",{text:langs(u).map(function(k){return k.toUpperCase()+" "+(u.summary[k].level||"—")+" · "+(u.summary[k].planPct||0)+"%";}).join("\n")||"—",style:"white-space:pre-line"}),el("td",{text:(mins(u)/60).toFixed(1)}),el("td",{text:fmtDate(u.lastActive)})]);
      tb.appendChild(tr);
    });
    tbl.appendChild(tb);
    box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:10px"},[el("h3",{text:"Usuarios"}),el("p",{cls:"note",text:"Pulsa un usuario para ver su actividad."}),el("div",{cls:"tablewrap"},[tbl])]));
    if(adminSel){
      var u=users.find(function(x){return x.uid===adminSel;});
      var ev=el("div",{cls:"panel",style:"display:grid;gap:10px"},[el("h3",{text:"Actividad de "+(u?(u.name||u.email):"usuario")}),el("p",{cls:"note",text:"Cargando…"})]);
      box.appendChild(ev);
      cloud.listEvents(adminSel).then(function(list){
        ev.lastChild.remove();
        if(u)langs(u).forEach(function(k){var s=u.summary[k];ev.appendChild(el("p",{cls:"note",text:k.toUpperCase()+": nivel "+(s.level||"—")+" · ritmo "+(s.mode||"—")+" · unidad de inicio "+(s.startWeek||1)+" · plan "+(s.planPct||0)+"% · "+((s.minutes||0)/60).toFixed(1)+" h · racha "+(s.streak||0)+" días · "+(s.reviewQueue||0)+" errores en repaso · "+(s.checks||0)+" tests y controles · "+(s.xp||0)+" XP"}));});
        if(!list.length){ev.appendChild(el("p",{cls:"note",text:"Sin actividad registrada."}));return;}
        var ul=el("ul",{cls:"events"});
        list.forEach(function(e){ul.appendChild(el("li",{},[el("span",{cls:"note",text:fmtDate(e.at)}),el("b",{text:(e.lang||"en").toUpperCase()+" · "+(EVENT_NAMES[e.type]||e.type)}),el("span",{text:eventText(e)})]));});
        ev.appendChild(ul);
      }).catch(function(e){ev.lastChild.textContent="Error: "+((e&&e.code)||e);});
    }
  }).catch(function(e){status.textContent="No se pudieron cargar los usuarios: "+((e&&e.code)||e);});
}

/* ---------- Routing ---------- */

/* ---------- Inicio: progreso y frase del día ---------- */
var QUOTES=[
["Small steps every day.","Pasos pequeños, todos los días."],
["Progress, not perfection.","Avanzar, no ser perfecto."],
["Every mistake is a lesson.","Cada error es una lección."],
["You are doing better than you think.","Lo estás haciendo mejor de lo que crees."],
["Practice makes progress.","La práctica te hace avanzar."],
["Little by little, a little becomes a lot.","Poco a poco, lo poco se vuelve mucho."],
["The best time to start was yesterday. The next best time is now.","El mejor momento para empezar fue ayer. El siguiente mejor es ahora."],
["Don't be afraid to make mistakes.","No tengas miedo de equivocarte."],
["One more word today, one more door tomorrow.","Una palabra más hoy, una puerta más mañana."],
["Consistency beats intensity.","La constancia gana a la intensidad."],
["Your future self will thank you.","Tu yo del futuro te lo agradecerá."],
["Believe you can and you're halfway there.","Cree que puedes y ya tienes medio camino hecho."],
["Speak, even if it's not perfect.","Habla, aunque no sea perfecto."],
["Learning a language is a journey, not a race.","Aprender un idioma es un viaje, no una carrera."],
["You didn't come this far to only come this far.","No llegaste hasta aquí para quedarte aquí."],
["Mistakes are proof that you are trying.","Los errores son la prueba de que lo intentas."],
["Keep going. You've got this.","Sigue adelante. Tú puedes."],
["A new language is a new life.","Un idioma nuevo es una vida nueva."],
["Fall in love with the process.","Enamórate del proceso."],
["Today is a good day to learn something new.","Hoy es un buen día para aprender algo nuevo."],
["Slow progress is still progress.","Avanzar despacio también es avanzar."],
["Dream big, start small.","Sueña en grande, empieza en pequeño."],
["Be proud of how far you've come.","Siéntete orgulloso de lo lejos que has llegado."],
["The more you practice, the luckier you get.","Cuanto más practicas, más suerte tienes."],
["Fifteen minutes a day can change everything.","Quince minutos al día pueden cambiarlo todo."],
["Every expert was once a beginner.","Todo experto fue principiante alguna vez."],
["Do it for the person you want to become.","Hazlo por la persona que quieres llegar a ser."],
["Your voice deserves to be heard in every language.","Tu voz merece oírse en todos los idiomas."],
["Small wins add up.","Las pequeñas victorias suman."],
["Start where you are. Use what you have.","Empieza donde estás. Usa lo que tienes."]
];
function renderHome(){
  var now=new Date(),day=X.dayNumber();
  $("home-date").textContent=now.toLocaleDateString(UI_LOCALE,{weekday:"long",day:"numeric",month:"long"});
  var nm=cloudUser&&cloudUser.displayName?cloudUser.displayName.split(" ")[0]:"";
  var hr=now.getHours();$("home-hello").textContent=(hr<12?"Buenos días":hr<20?"Buenas tardes":"Buenas noches")+(nm?", "+nm:"");
  var QS=LANG.quotes||QUOTES,q=QS[((day%QS.length)+QS.length)%QS.length],qb=$("home-quote");qb.innerHTML="";
  qb.appendChild(el("p",{cls:"q-en",text:"“"+q[0]+"”"}));
  qb.appendChild(el("p",{cls:"q-es",text:q[1]}));
  var hours=(S.minutes||0)/60,st=$("home-stats");st.innerHTML="";
  [["Nivel",S.level||"—"],["Racha",streak()+(streak()===1?" día":" días")],["Horas",hours.toFixed(1)+" h"],["Plan",planPct()+"%"]].forEach(function(r,i){
    var b=el("b",{text:r[1]});
    if(i===1){var fire=el("span",{cls:"hfire","aria-hidden":"true"});b=el("b",{cls:"withfire"},[fire,el("span",{text:r[1]})]);AN.play(fire,streak()>0?"racha":"racha-apagada",{still:0.8});}
    st.appendChild(el("div",{},[el("span",{cls:"label",text:r[0]}),b]));});
  var hb=$("home-bunny");if(hb&&!hb.dataset.on){hb.dataset.on="1";AN.play(hb,"conejito",{still:0.6});}
  var th=currentTheta(),nx=th!=null?X.hoursToNext(th):null,txt,pct=planPct();
  if(!nx)txt="Haz el test de nivel para saber cuánto te falta para el siguiente nivel.";
  else if(!nx.to)txt="Estás en el nivel más alto. ¡Enhorabuena!";
  else{var left=Math.max(0,nx.hours-hours);pct=Math.round(100*Math.min(1,hours/Math.max(1,nx.hours)));txt="Siguiente meta: "+nx.to+". Te faltan unas "+Math.round(left)+" h de estudio.";}
  $("home-next").textContent=txt;$("home-bar").style.width=pct+"%";
  var n=dueCount();$("home-practice").textContent=n?"Repasar "+n+(n===1?" error":" errores"):"Practicar";
  var ec=$("home-exam"),ei=examInfo();ec.hidden=!(ei&&ei.verdict!=="pasado");
  if(!ec.hidden)ec.textContent=(ei.days===0?"¡Hoy es tu "+S.exam.name+"! Mucha suerte":"Faltan "+ei.days+(ei.days===1?" día":" días")+" para tu "+S.exam.name)+" →";
  Array.prototype.forEach.call(st.querySelectorAll("b"),function(b){M.countUp(b);});M.fillBar($("home-bar"));
  var qe=qb.querySelector(".q-en");if(qe)M.lightUp(qe);
}

/* ---------- Sesión de hoy: un recorrido de ~15 min que mezcla repaso, vocabulario, oído, voz y gramática ---------- */
// Alternar habilidades en una misma sesión ayuda a recordar más que practicar cada una por separado.
function curUnit(){var sw=startWeek(),tot=PHASES.length*4;for(var n=sw;n<=tot;n++){var w=weekInfo(n),t=unitTasks(w),d=S.plan[keyOfWeek(n)]||[];if(t.some(function(_,i){return !d[i];}))return n;}return Math.min(tot,sw);}
var SESS_STEPS={
  repaso:{label:"Repaso de errores",hint:"",go:function(){S.pmode="repaso";return "#practica";},done:function(x){return dueCount()<=Math.max(0,x.due-x.target)||dueCount()===0;}},
  palabras:{label:"Palabras nuevas",go:function(){return "#vocabulario";},done:function(x){return newToday()-x.newAt>=x.target2||newToday()>=NEW_PER_DAY[modeKey()];}},
  dictado:{label:"Dictado",go:function(){S.pmode="dictado";return "#practica";},done:function(x){return (S.dictDone||0)>x.dict;}},
  pronuncia:{label:"Pronunciación",go:function(){S.pmode="pronuncia";return "#practica";},done:function(x){return (S.pronDone||0)>x.pron;}},
  lectura:{label:"Lectura",go:function(){S.pmode="lectura";S.rsel=null;return "#practica";},done:function(x){return (S.readDone||0)>x.read;}},
  juego:{label:"Juego",go:function(){S.pmode="juego";return "#practica";},done:function(x){return (S.gameDone||0)>(x.game||0);}},
  gramatica:{label:"Gramática de tu unidad",go:function(){var w=weekInfo(curUnit());if(w&&w.g!=null)S.gsel=w.g;return "#gramatica";},done:function(x){return (S.gramDone||0)>x.gram;}}
};
function sessionToday(){return S.sess&&S.sess.day===today()?S.sess:null;}
function newSession(){
  var due=dueCount(),steps=[],x={due:due,target:Math.min(due,5),newAt:newToday(),dict:S.dictDone||0,game:S.gameDone||0,pron:S.pronDone||0,read:S.readDone||0,gram:S.gramDone||0};
  if(due)steps.push("repaso");
  var left=NEW_PER_DAY[modeKey()]-newToday();x.target2=Math.min(10,Math.max(0,left));
  if(x.target2>0)steps.push("palabras");
  steps.push("juego");
  steps.push("dictado");
  if(window.SpeechRecognition||window.webkitSpeechRecognition)steps.push("pronuncia");
  steps.push(X.dayNumber()%2?"lectura":"gramatica");
  S.sess={day:today(),steps:steps,x:x,fin:false,cur:0};save();
}
function stepDone(k,x){return SESS_STEPS[k].done(x);}
var STEP_VIEW={repaso:["practica","repaso"],juego:["practica","juego"],palabras:["vocabulario"],dictado:["practica","dictado"],pronuncia:["practica","pronuncia"],lectura:["practica","lectura"],gramatica:["gramatica"]};
function sessionState(){var ss=sessionToday();if(!ss)return null;var d=ss.steps.map(function(k){return stepDone(k,ss.x);});return{ss:ss,done:d,next:d.indexOf(false)};}
function goStep(k){var ss=sessionToday();if(ss){ss.cur=ss.steps.indexOf(k);todayCard=null;todayFlip=false;todayGQ=null;}save();if(location.hash==="#hoy")renderToday();else location.hash="#hoy";window.scrollTo(0,0);}
function stepLabel(k,x){return SESS_STEPS[k].label+(k==="repaso"?" ("+x.target+")":k==="palabras"?" ("+x.target2+")":"");}
var sessBusy=false;
function renderSession(){if(sessBusy)return;sessBusy=true;try{renderSession_();}finally{sessBusy=false;}}
// Acceso rápido a «Hoy» arriba del Plan.
function renderPlanToday(){
  var b=$("plan-today");if(!b)return;b.innerHTML="";if(!S.onboarded)return;
  var st=sessionState(),n=st?st.done.filter(Boolean).length:0,tot=st?st.ss.steps.length:0,fin=st&&st.next<0;
  b.appendChild(el("div",{cls:"panel todaycta"},[
    el("div",{},[el("b",{text:fin?"✓ Sesión de hoy completada":"Sesión de hoy · ≈ 15 min"}),el("span",{cls:"note",text:fin?"Vuelve mañana para la siguiente.":st?"Pasos hechos: "+n+"/"+tot:"Un ejercicio a la vez, sin bajar la pantalla."})]),
    fin?el("span",{text:"🎉"}):el("a",{cls:"btn",href:"#hoy",text:st&&n?"Seguir":"Empezar",onclick:function(){if(!sessionToday())newSession();}})]));
}
function renderSession_(){
  renderPlanToday();
  var home=$("home-session"),bar=$("sessbar");if(!home||!bar)return;
  var st=sessionState();home.innerHTML="";bar.innerHTML="";bar.hidden=true;
  home.appendChild(el("div",{cls:"row",style:"justify-content:space-between"},[el("h3",{text:"Sesión de hoy"}),el("span",{cls:"chip",text:"≈ 15 min"})]));
  if(!st){
    home.appendChild(el("p",{cls:"note",text:"Un recorrido corto que mezcla tus errores pendientes, palabras nuevas, un dictado, tu pronunciación y una lectura o tema de gramática. Tú solo sigues los pasos."}));
    home.appendChild(el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:"Empezar la sesión",onclick:function(){newSession();var s2=sessionState();goStep(s2.ss.steps[0]);}})]));
    return;
  }
  var ul=el("ol",{cls:"sesslist"});
  st.ss.steps.forEach(function(k,i){ul.appendChild(el("li",{cls:st.done[i]?"done":i===st.next?"cur":""},[el("span",{cls:"tick",text:st.done[i]?"✓":String(i+1)}),el("button",{cls:"linkbtn",type:"button",text:stepLabel(k,st.ss.x),onclick:function(){goStep(k);}})]));});
  home.appendChild(ul);
  var n=st.done.filter(Boolean).length,tot=st.ss.steps.length;
  if(st.next<0){
    if(!st.ss.fin){st.ss.fin=true;addXP(20);track("session",{steps:tot});setTimeout(function(){celebrate($("home-session"),20);AN.confetti();},50);try{localStorage.setItem(LS,JSON.stringify(S));}catch(e){}queueSync();}
    home.appendChild(el("p",{style:"font-weight:600",text:"¡Sesión completada! +20 XP. Vuelve mañana para la siguiente."}));
  }else home.appendChild(el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:n?"Seguir: "+SESS_STEPS[st.ss.steps[st.next]].label:"Empezar: "+SESS_STEPS[st.ss.steps[st.next]].label,onclick:function(){goStep(st.ss.steps[st.next]);}}),el("span",{cls:"note",text:"Pasos hechos: "+n+"/"+tot})]));
  // Barra flotante en las demás pantallas mientras la sesión está en marcha.
  var h=(location.hash||"#inicio").slice(1);
  if(h==="inicio"||h==="hoy"||h==="bienvenida"||h==="test"||h==="simulacro"){if(h==="hoy")renderTodayChrome();return;}
  bar.hidden=false;
  if(st.next<0){bar.appendChild(el("span",{text:"✓ Sesión de hoy completada"}));bar.appendChild(el("a",{cls:"btn ghost",href:"#inicio",text:"Inicio"}));return;}
  var curK=st.ss.steps[st.next],prevDone=st.next>0&&st.done[st.next-1];
  bar.appendChild(el("span",{cls:"sb-txt"},[el("b",{text:"Sesión de hoy "}),el("span",{text:"· paso "+(st.next+1)+"/"+tot+": "+SESS_STEPS[curK].label})]));
  var sv=STEP_VIEW[curK],onIt=sv[0]===h&&(!sv[1]||(S.pmode||"repaso")===sv[1]);
  if(!onIt)bar.appendChild(el("button",{cls:"btn",type:"button",text:(prevDone?"✓ Siguiente: ":"Ir a: ")+SESS_STEPS[curK].label+" →",onclick:function(){goStep(curK);}}));
}

/* ---------- Pantalla «Hoy»: un ejercicio a la vez, sin bajar ni cambiar de pestaña ---------- */
var todayCard=null,todayFlip=false,todayGQ=null,todayWasOpen=-1;
function inToday(){return (location.hash||"").slice(1)==="hoy";}
function rePractice(){if(inToday())renderTodayBody();else renderPractice();}
function renderToday(){
  if(!sessionToday())newSession();
  var ss=sessionToday();if(ss.cur==null){var st=sessionState();ss.cur=st.next;}
  renderTodayBody();
}
function todayAdvance(){
  var st=sessionState(),ss=st.ss,n=ss.steps.length,nx=-1;
  for(var k=1;k<=n;k++){var j=(ss.cur+k)%n;if(!st.done[j]){nx=j;break;}}
  ss.cur=nx;todayCard=null;todayFlip=false;todayGQ=null;RV.list=null;todayWasOpen=-1;var f=$("today-foot");if(f)f.classList.remove("ready");save();renderTodayBody();window.scrollTo(0,0);
}
function renderTodayBody(){
  var st=sessionState(),box=$("today-step");if(!st||!box)return;box.innerHTML="";
  var ss=st.ss;
  if(ss.cur<0||st.next<0){
    var tbig=el("div",{cls:"big anim-big",text:"🎉"});AN.play(tbig,"conejito-saluda");
    box.appendChild(el("div",{cls:"panel today-done"},[tbig,el("h2",{text:"¡Sesión completada!"}),
      el("p",{text:"Hiciste los "+ss.steps.length+" pasos de hoy y ganaste 20 XP extra. Vuelve mañana para la siguiente."}),
      el("div",{cls:"row",style:"justify-content:center"},[el("a",{cls:"btn",href:"#inicio",text:"Volver al inicio"})])]));
    renderTodayChrome();return;
  }
  var k=ss.steps[ss.cur];
  if(k==="repaso")renderReview(box);
  else if(k==="dictado")renderDictation(box);
  else if(k==="pronuncia")renderPronounce(box);
  else if(k==="lectura"){if(!S.rsel){var r=suggestedReading();if(r)S.rsel=r.id;}renderReading(box);}
  else if(k==="gramatica")renderTodayGrammar(box);
  else if(k==="palabras")renderTodayCards(box,ss.x);
  else if(k==="juego"){if(GM&&GM.i>=GM.rounds.length&&!stepDone("juego",ss.x))GM=null;renderGame(box);}
  renderTodayChrome();
}
function renderTodayChrome(){
  var st=sessionState(),dots=$("today-dots"),foot=$("today-foot"),cnt=$("today-count");if(!st||!dots)return;
  var ss=st.ss;if(ss.cur==null||ss.cur>=ss.steps.length)ss.cur=st.next;dots.innerHTML="";
  ss.steps.forEach(function(k,i){dots.appendChild(el("button",{type:"button",cls:"tdot"+(st.done[i]?" done":"")+(i===ss.cur?" cur":""),title:SESS_STEPS[k].label,"aria-label":SESS_STEPS[k].label,onclick:function(){goStep(k);}}));});
  var n=st.done.filter(Boolean).length;
  cnt.textContent=ss.cur<0?"Completada":SESS_STEPS[ss.steps[ss.cur]].label+" · "+(ss.cur+1)+"/"+ss.steps.length;
  foot.innerHTML="";foot.hidden=ss.cur<0;
  if(ss.cur<0)return;
  var curDone=st.done[ss.cur],nextK=null;if(!curDone)todayWasOpen=ss.cur;
  for(var j=1;j<=ss.steps.length;j++){var q=(ss.cur+j)%ss.steps.length;if(!st.done[q]&&q!==ss.cur){nextK=ss.steps[q];break;}}
  if(curDone){
    // Al completar el paso, se desplaza solo hasta la corrección (sin que tengas que bajar).
    if(!foot.classList.contains("ready")&&todayWasOpen===ss.cur)setTimeout(function(){window.scrollTo({top:document.documentElement.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});},250);
    foot.classList.add("ready");
    foot.appendChild(el("button",{cls:"btn",type:"button",text:nextK?"✓ Continuar: "+SESS_STEPS[nextK].label+" →":"✓ Terminar la sesión",onclick:todayAdvance}));
  }else{
    foot.classList.remove("ready");
    foot.appendChild(el("span",{cls:"note",text:"Pasos hechos: "+n+"/"+ss.steps.length}));
    if(nextK)foot.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Saltar este paso",onclick:todayAdvance}));
  }
}
// Palabras nuevas, una tarjeta a la vez.
function renderTodayCards(box,x){
  var learned=Math.max(0,newToday()-x.newAt),target=x.target2;
  var panel=el("div",{cls:"panel tcard"});box.appendChild(panel);
  if(learned>=target||!target){panel.appendChild(el("h3",{text:"✓ "+target+" palabras nuevas"}));panel.appendChild(el("p",{cls:"note",text:"Volverán en tus repasos de tarjetas para que no se te olviden."}));return;}
  if(!todayCard||!isNewCard(todayCard)){todayCard=unseenCards(deck())[0]||null;todayFlip=false;}
  var v=todayCard;if(!v){panel.appendChild(el("p",{text:"No quedan palabras nuevas."}));return;}
  panel.appendChild(el("div",{cls:"row",style:"justify-content:space-between"},[el("span",{cls:"label",text:"Palabra nueva "+(learned+1)+" de "+target}),el("span",{cls:"chip",text:cardLevel(v)+(v.theme?" · "+v.theme:"")})]));
  var fmt=(learned+(X.dayNumber()%3))%3;
  if(fmt>0&&!todayFlip){
    var nx=el("button",{cls:"btn",type:"button",text:"Siguiente →",hidden:""}),res=null;
    nx.addEventListener("click",function(){gradeCard(v,res);todayCard=null;save();renderTodayBody();});
    if(fmt===1){
      panel.appendChild(el("div",{cls:"tword",text:v.en}));
      panel.appendChild(el("div",{cls:"row"},[el("button",{cls:"btn ghost",type:"button",text:"🔊 Escuchar",onclick:function(){speakSeq([v.en]);}})]));
      panel.appendChild(el("p",{cls:"note",text:"¿Qué significa? Elige una opción."}));
      panel.appendChild(choiceTask({options:[v.es].concat(otherMeanings(v,3).map(function(c){return c.es;})),onDone:function(ok){res=ok;nx.hidden=false;},after:function(){return v.eg?el("p",{cls:"teg",text:v.eg}):el("span");}}));
    }else{
      panel.appendChild(el("div",{cls:"tmean",text:v.es}));
      panel.appendChild(el("p",{cls:"note",text:"Escucha y toca la palabra que significa esto."}));
      panel.appendChild(el("div",{cls:"row"},[el("button",{cls:"btn ghost",type:"button",text:"🔊 Escuchar",onclick:function(){speakSeq([v.en]);}})]));
      setTimeout(function(){speakSeq([v.en]);},250);
      panel.appendChild(choiceTask({options:[v.en].concat(otherMeanings(v,3).map(function(c){return c.en;})),onDone:function(ok){res=ok;nx.hidden=false;},after:function(){return v.eg?el("p",{cls:"teg",text:v.eg}):el("span");}}));
    }
    panel.appendChild(el("div",{cls:"row"},[nx]));return;
  }
  panel.appendChild(el("div",{cls:"tword",text:v.en}));
  if(todayFlip){panel.appendChild(el("div",{cls:"tmean",text:v.es}));if(v.eg)panel.appendChild(el("div",{cls:"teg",text:v.eg}));}
  else panel.appendChild(el("p",{cls:"note",text:"¿Qué significa? Dilo en voz alta y gira la tarjeta."}));
  var row=el("div",{cls:"row"});
  row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"🔊 Escuchar",onclick:function(){speakSeq(todayFlip&&v.eg?[v.en,v.eg]:[v.en]);}}));
  if(!todayFlip)row.appendChild(el("button",{cls:"btn",type:"button",text:"Girar",onclick:function(){todayFlip=true;renderTodayBody();}}));
  else{
    row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"No la sabía",onclick:function(){gradeCard(v,false);todayCard=null;save();renderTodayBody();}}));
    row.appendChild(el("button",{cls:"btn",type:"button",text:"La sabía",onclick:function(){gradeCard(v,true);todayCard=null;save();renderTodayBody();}}));
  }
  panel.appendChild(row);
}
// Gramática de la unidad: explicación plegada y una pregunta a la vez.
function renderTodayGrammar(box){
  var w=weekInfo(curUnit()),gi=w&&w.g!=null?w.g:GORDER[0],g=G[gi];
  if(!todayGQ||todayGQ.gi!==gi)todayGQ={gi:gi,i:0,right:0,tries:0,done:false};
  var T=todayGQ,panel=el("div",{cls:"panel tcard"});box.appendChild(panel);
  panel.appendChild(el("span",{cls:"label",text:"Gramática de tu unidad · "+g.l}));
  panel.appendChild(el("h3",{text:g.t}));
  var det=el("details",{},[el("summary",{text:"📖 Ver la explicación"}),el("p",{cls:"rule",text:g.rule}),el("p",{cls:"trap",text:g.trap})]);
  panel.appendChild(det);
  if(T.done){
    panel.appendChild(el("p",{style:"font-weight:600",text:"Resultado: "+T.right+"/"+g.q.length+" a la primera. "+(T.right===g.q.length?"¡Tema dominado!":"Repasa la explicación cuando puedas.")}));
    panel.appendChild(el("p",{cls:"note"},[el("a",{href:"#gramatica",text:"Abrir el tema completo con frases para escribir →",onclick:function(){S.gsel=gi;save();}})]));
    return;
  }
  var q=g.q[T.i],opts=el("div",{cls:"opts big"}),why=el("p",{cls:"why",hidden:""}),tries=0;
  panel.appendChild(el("span",{cls:"note",text:"Pregunta "+(T.i+1)+" de "+g.q.length}));
  panel.appendChild(gapText(q[0]));
  shuffle(q[1].map(function(o,k){return{o:o,ok:k===0};})).forEach(function(o){
    var b=el("button",{cls:"opt",type:"button",text:o.o});
    b.addEventListener("click",function(){
      tries++;
      if(!o.ok){b.classList.add("wrong");b.disabled=true;why.textContent="Casi. Piensa en la regla y vuelve a elegir.";why.hidden=false;return;}
      if(tries===1){T.right++;addXP(10);}celebrate(b,6);
      Array.prototype.forEach.call(opts.children,function(c){c.disabled=true;});b.classList.add("right");why.textContent=q[2];why.hidden=false;
      var last=T.i===g.q.length-1;
      nextB.hidden=false;nextB.textContent=last?"Ver resultado":"Siguiente pregunta";nextB.focus({preventScroll:true});
    });
    opts.appendChild(b);
  });
  var nextB=el("button",{cls:"btn",type:"button",hidden:"",onclick:function(){
    if(T.i===g.q.length-1){T.done=true;var best=S.grammar[gi];if(best==null||T.right>best)S.grammar[gi]=T.right;S.gramDone=(S.gramDone||0)+1;track("grammar_quiz",{topic:g.t,score:T.right,today:true});logMin(2);save();renderGlist();}
    else T.i++;
    renderTodayBody();
  }});
  panel.appendChild(opts);panel.appendChild(why);panel.appendChild(el("div",{cls:"row"},[nextB]));
}

var VIEWS=["hoy","inicio","simulacro","bienvenida","cuenta","admin","plan","test","practica","gramatica","vocabulario","escritura","conversacion","recursos","ajustes"];
function route(){setTimeout(renderSession,0);var h=(location.hash||"#inicio").slice(1);if(VIEWS.indexOf(h)<0)h="inicio";
  if(!S.onboarded&&h!=="test"&&h!=="cuenta"&&h!=="admin")h="bienvenida";
  if(h==="admin"&&!amAdmin)h="plan";
  if(S.onboarded&&h==="bienvenida")h="inicio";
  document.body.classList.toggle("onboarding",!S.onboarded);document.body.classList.toggle("in-today",h==="hoy");
  if(h==="test")renderTestView();if(h==="hoy")renderToday();VIEWS.forEach(function(v){$("v-"+v).hidden=v!==h;});Array.prototype.forEach.call($("tabs").children,function(a){if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});if(h==="gramatica"){renderGlist();renderLesson();}if(h==="practica")renderPractice();if(h==="cuenta")renderAccount();if(h==="admin")renderAdmin();if(h==="plan")renderPlan();if(h==="inicio")renderHome();if(h==="simulacro")renderMock();}
window.addEventListener("hashchange",function(){if(MK.phase==="done"&&location.hash!=="#simulacro")MK={phase:"intro"};route();window.scrollTo(0,0);});


/* ---------- Interacciones: la bienvenida se enciende al aparecer ---------- */
function initMotion(){
  document.querySelectorAll(".welcome .intro, .welcome .facts li span").forEach(function(n){M.lightUp(n);});
}

/* ---------- Hojitas que caen con tips y datos curiosos ---------- */
function leafMessage(){
  var h=(location.hash||"#inicio").slice(1);
  if(h==="gramatica"&&G[S.gsel||0]&&Math.random()<0.7){var g=G[S.gsel||0];return{title:"Tip del tema · "+g.t,text:g.trap};}
  if(h==="vocabulario"&&Math.random()<0.7){var all=V.concat(V2||[]),v=all[Math.floor(Math.random()*all.length)];return{title:"Palabra · "+v[1],text:v[2]+(v[3]?" — "+v[3]:"")};}
  var list=FACTS[LANG.code]||FACTS.en,seen=S.factSeen||[],pool=list.map(function(f,i){return i;}).filter(function(i){return seen.indexOf(i)<0;});
  if(!pool.length){seen=[];pool=list.map(function(f,i){return i;});}
  var i=pool[Math.floor(Math.random()*pool.length)],f=list[i];seen.push(i);S.factSeen=seen;save();
  return{title:f[0]==="tip"?"Tip":"¿Sabías que…?",text:f[1]};
}
var leaves=null;
function initLeafFall(){
  leaves=initLeaves({
    message:leafMessage,
    enabled:function(){return S.leaves!==false;},
    canFall:function(){var h=(location.hash||"#inicio").slice(1);return S.onboarded&&h!=="test"&&h!=="simulacro"&&h!=="hoy"&&!(h==="practica"&&(S.pmode==="control"||S.pmode==="pronuncia"));},
    onOpen:function(m){track("leaf",{title:m.title.slice(0,40)});}
  });
  initVoicePicker();
  var cb=$("leaves-on");if(cb){cb.checked=S.leaves!==false;cb.addEventListener("change",function(){S.leaves=cb.checked;save();});}
  var now=$("leaves-now");if(now)now.addEventListener("click",function(){S.leaves=true;if(cb)cb.checked=true;save();location.hash="#inicio";setTimeout(function(){leaves.dropNow();},300);});
}

/* ---------- Barra flotante: pregúntale al tutor ---------- */
var askCtl=null;
function initAskBar(){
  var form=$("askbar"),inp=$("askq"),pop=$("askpop");if(!form)return;
  inp.placeholder=innerWidth<600?"Pregúntale una duda al tutor…":"Pregúntale al tutor: "+(LANG.code==="en"?"«¿cuándo uso since y for?»":"«¿cuándo uso passé composé o imparfait?»");
  function syncVis(){var h=(location.hash||"#inicio").slice(1);form.hidden=!S.onboarded||h==="conversacion"||h==="simulacro";if(form.hidden)pop.hidden=true;}
  window.addEventListener("hashchange",syncVis);syncVis();
  $("askclose").addEventListener("click",function(){pop.hidden=true;if(askCtl)askCtl.abort();});
  form.addEventListener("submit",function(e){
    e.preventDefault();var q=inp.value.trim();if(!q)return;
    var body=$("askbody");body.innerHTML="";pop.hidden=false;
    body.appendChild(el("p",{cls:"ask-q",text:q}));
    if(!getKey()){body.appendChild(el("p",{cls:"note"},[document.createTextNode("Para preguntarle al tutor, añade tu clave de API en "),el("a",{href:"#ajustes",text:"Ajustes",onclick:function(){pop.hidden=true;}}),document.createTextNode(".")]));return;}
    var ans=el("p",{cls:"ask-a",text:"Pensando…"});body.appendChild(ans);inp.value="";
    if(askCtl)askCtl.abort();askCtl=new AbortController();track("ask_tutor",{chars:q.length});
    ask({system:"Eres un profesor de "+LANG.lower+" paciente y claro. Tu estudiante es "+(LANG.learner||"hispanohablante")+" con nivel estimado "+(S.level||"B1")+". Responde siempre en "+(LANG.explainIn||"español")+", de forma breve (máximo 120 palabras), con 1 o 2 ejemplos en "+LANG.lower+" si ayudan. Si la pregunta no tiene que ver con aprender "+LANG.lower+", redirígela con amabilidad.",
      messages:[{role:"user",content:q}],signal:askCtl.signal,onText:function(t){ans.textContent=t;}})
      .then(function(t){ans.textContent=t;logMin(1);})
      .catch(function(e){if(e&&e.code==="cancelled")return;ans.textContent=errorText(e&&e.code);});
  });
}

/* ---------- Idioma: textos de la página y selector ---------- */
function langUI(){
  var gv=document.querySelector("#v-gramatica h2");if(gv)gv.textContent=LANG.grammarTitle;
  var gi=document.querySelector("#v-gramatica .intro");if(gi)gi.textContent=LANG.grammarIntro;
  $("essay").placeholder=LANG.essayPlaceholder;$("say").placeholder=LANG.chatPlaceholder;
  var nw=$("nw-en");if(nw){nw.placeholder=LANG.name+" (p. ej. "+V[0][1]+")";nw.setAttribute("aria-label","Palabra en "+LANG.lower);}
  var aw=document.querySelector("#aiwarn a[target]");if(aw&&LANG.writeTool){aw.href=LANG.writeTool[1];aw.textContent=LANG.writeTool[0];if(aw.nextSibling&&LANG.code!=="en")aw.nextSibling.textContent=".";}
  var res=document.querySelector("#v-recursos .res");if(res&&LANG.resources){res.innerHTML="";LANG.resources.forEach(function(r){res.appendChild(el("a",{href:r[1],target:"_blank",rel:"noopener"},[el("b",{text:r[0]}),el("span",{text:r[2]})]));});}
  var tips=document.querySelector("#v-recursos ul");if(tips&&LANG.tips){tips.innerHTML="";LANG.tips.forEach(function(t){tips.appendChild(el("li",{text:t}));});}
  if(LANG_CODE!=="en"){
  // Resto de textos fijos que nombran el inglés o sus exámenes.
  var swaps=[[/inglés/g,LANG.lower],[/Inglés/g,LANG.name],[/examen Cambridge/g,"examen "+LANG.examShort]];
  var w=document.createTreeWalker(document.querySelector("main"),NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){var t=n.nodeValue,o=t;swaps.forEach(function(sw){t=t.replace(sw[0],sw[1]);});if(t!==o)n.nodeValue=t;}
  }
  document.querySelectorAll("[data-langsw]").forEach(function(box){box.innerHTML="";box.setAttribute("role","group");box.setAttribute("aria-label","Idioma que aprendes");
    LANGS.forEach(function(l){box.appendChild(el("button",{type:"button","aria-pressed":String(l.code===LANG_CODE),text:l.name,onclick:function(){switchLang(l.code);}}));});});
}

/* ---------- Boot ---------- */
renderStats();renderPlan();renderGlist();renderLesson();renderDir();renderCats();renderBoxes();pickCard();renderMyWords();initAddWord();renderPrompts();renderBadge();
SCENES.forEach(function(s,i){$("scene").appendChild(el("option",{value:String(i),text:s[0]}));});
try{var sc=localStorage.getItem(LS+":scene");if(sc)$("scene").value=sc;var dr=localStorage.getItem(LS+":draft");if(dr)$("essay").value=dr;}catch(e){}
wc();startScene();route();
$("essay").addEventListener("input",wc);
$("correct").addEventListener("click",correct);
$("scene").addEventListener("change",startScene);
$("restart").addEventListener("click",startScene);
$("composer").addEventListener("submit",send);

langUI();
initDecor();
initMotion();initAskBar();initLeafFall();
foldStatic();
$("welcome-start").addEventListener("click",startTest);
$("welcome-skip").addEventListener("click",function(){chooseStart(1);});
initSettings();initMic();
renderAcctBtn();renderAccount();
// Sin conexión: registra el service worker y le pasa lo que ya cargó esta visita.
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){
  var swGo=function(){
    navigator.serviceWorker.register("sw.js").then(function(){return navigator.serviceWorker.ready;}).then(function(reg){
      var urls=performance.getEntriesByType("resource").map(function(e){return e.name;}).filter(function(u){return !/firebase|googleapis\.com\/(?!css)|anthropic/.test(u)||/vendor\/firebase/.test(u);});
      urls.push(location.href.split("#")[0]);
      if(reg.active)reg.active.postMessage({cache:urls});
    }).catch(function(){});
  };
  if(document.readyState==="complete")swGo();else window.addEventListener("load",swGo);
}
if(cloud.enabled)cloud.init(onUser).catch(function(){setSync("No se pudo conectar con el servidor de cuentas.");});
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"&&syncTimer)pushNow();});
if($("welcome-login"))$("welcome-login").addEventListener("click",function(){if(!cloudUser)authMode="entrar";location.hash="#cuenta";});
