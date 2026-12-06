import { PHASES, BANK, G, V, CATS, PROMPTS, SCENES } from "./data.js";
import * as P from "./placement.js";
import { ask, getKey, setKey, errorText, MODEL } from "./claude.js";

var LS="rutab2:v1";
var S={xp:0,days:[],plan:{},level:null,grammar:{},cards:{},cat:"Todas",onboarded:false,startWeek:1,test:null};
try{var raw=localStorage.getItem(LS);if(raw){var o=JSON.parse(raw);for(var k in o)S[k]=o[k];if(o.onboarded===undefined&&(o.level||o.xp>0))S.onboarded=true;}}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S));}catch(e){}}
function $(id){return document.getElementById(id);}
function el(tag,attrs,kids){var n=document.createElement(tag);if(attrs)for(var a in attrs){if(a==="text")n.textContent=attrs[a];else if(a==="cls")n.className=attrs[a];else if(a.slice(0,2)==="on")n.addEventListener(a.slice(2),attrs[a]);else n.setAttribute(a,attrs[a]);}(kids||[]).forEach(function(c){if(c!=null)n.appendChild(typeof c==="string"?document.createTextNode(c):c);});return n;}
/* ---------- Textos largos plegados tras un icono de librito con lápiz ---------- */
var BOOK_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2c2.6-1.3 5.6-1.3 8.5.4v12.6c-2.9-1.7-5.9-1.7-8.5-.4z"/><path d="M11 6.6c1-.6 2-.9 3-1.1"/><path d="M19.5 12.3v6.5c-2.9-1.3-5.8-1.3-8.5.4"/><path d="M20.3 2.6l1.6 1.6-6.4 6.4-2.3.7.7-2.3z"/><path d="M18.8 4.1l1.6 1.6"/></svg>';
var foldSeq=0;
function foldAfter(anchor,target,label){
  if(!anchor||!target||!anchor.parentNode)return;
  var id=target.id||("fold-"+(++foldSeq));target.id=id;
  target.classList.add("more-body");target.hidden=true;
  var b=el("button",{cls:"more-btn",type:"button","aria-expanded":"false","aria-controls":id,"aria-label":label||"Leer explicación",title:label||"Leer explicación"});
  b.innerHTML=BOOK_ICON;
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
function speak(text){
  try{var u=new SpeechSynthesisUtterance(text);u.lang="en-GB";u.rate=.95;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}
}

/* ---------- Plan ---------- */
function weekKey(p,w){return p+"-"+w;}
function keyOfWeek(n){return Math.floor((n-1)/4)+"-"+((n-1)%4);}
function weekInfo(n){return PHASES[Math.floor((n-1)/4)].weeks[(n-1)%4];}
function weekOfTopic(g){var r=null;PHASES.forEach(function(ph,pi){ph.weeks.forEach(function(w,wi){if(w.g===g)r=pi*4+wi+1;});});return r;}
function startWeek(){return S.startWeek||1;}
function renderStartBanner(){
  var b=$("startbanner");b.innerHTML="";var sw=startWeek(),w=weekInfo(sw);
  var txt=S.test?"Nivel "+S.test.level+" según tu test. ":"";
  b.appendChild(el("div",{cls:"panel startcard"},[
    el("div",{style:"display:grid;gap:4px;min-width:0"},[el("span",{cls:"label",text:"Tu punto de partida"}),el("h3",{text:"Semana "+sw+" · "+w.t}),el("p",{cls:"note",text:txt+(sw>1?"Las semanas anteriores quedan como repaso opcional.":"Recorres el plan completo desde el principio.")})]),
    el("a",{cls:"btn ghost",href:"#test",text:S.test?"Repetir el test":"Hacer el test"})
  ]));
}
function renderPlan(){
  renderStartBanner();
  var box=$("phases");box.innerHTML="";var sw=startWeek(),weak=(S.test&&S.test.weak)||[];
  PHASES.forEach(function(ph,pi){
    var sec=el("div",{cls:"phase"},[el("div",{cls:"phase-head"},[el("h3",{text:ph.name}),el("span",{cls:"label",text:ph.range})])]);
    ph.weeks.forEach(function(w,wi){
      var n=pi*4+wi+1,key=weekKey(pi,wi),done=S.plan[key]||[];
      var count=done.filter(Boolean).length;
      var d=el("details",{cls:"week"+(n<sw?" before":"")+(n===sw?" here":"")});
      if(S.openWeek===key||(!S.openWeek&&n===sw))d.open=true;
      d.addEventListener("toggle",function(){if(d.open){S.openWeek=key;save();}});
      var meter=el("span",{cls:"meter"},[el("i",{style:"width:"+(count/w.tasks.length*100)+"%"})]);
      var tag=null;
      if(n===sw)tag=el("span",{cls:"chip",text:"Empiezas aquí"});
      else if(n<sw&&weak.indexOf(w.g)>=0)tag=el("span",{cls:"chip b2",text:"Repasa este tema"});
      else if(n<sw)tag=el("span",{cls:"chip muted",text:"Repaso opcional"});
      d.appendChild(el("summary",{},[el("span",{cls:"wk",text:"S"+String(n).padStart(2,"0")}),el("span",{cls:"wtitle"},[document.createTextNode(w.t+" "),tag]),meter,el("span",{cls:"note",text:count+"/"+w.tasks.length})]));
      var ul=el("ul");
      w.tasks.forEach(function(t,ti){
        var cb=el("input",{type:"checkbox",id:"t"+key+"-"+ti});cb.checked=!!done[ti];
        cb.addEventListener("change",function(){var arr=S.plan[key]||[];arr[ti]=cb.checked;S.plan[key]=arr;if(cb.checked)addXP(15);save();renderPlan();renderStats();});
        ul.appendChild(el("li",{cls:done[ti]?"done":""},[el("label",{for:"t"+key+"-"+ti},[cb,el("span",{text:t})])]));
      });
      ul.appendChild(el("li",{},[el("a",{href:"#gramatica",text:"Abrir el tema de gramática →",onclick:function(){S.gsel=w.g;save();}})]));
      d.appendChild(ul);sec.appendChild(d);
    });
    box.appendChild(sec);
  });
}
function planPct(){var tot=0,dn=0,sw=startWeek();PHASES.forEach(function(ph,pi){ph.weeks.forEach(function(w,wi){if(pi*4+wi+1<sw)return;tot+=w.tasks.length;dn+=(S.plan[weekKey(pi,wi)]||[]).filter(Boolean).length;});});return tot?Math.round(dn/tot*100):0;}

/* ---------- Header ---------- */
var LEVELS=["A1","A2","B1","B2","C1","C2"];
function renderStats(){
  $("xp").textContent=S.xp;$("streak").textContent=streak()+"d";$("planpct").textContent=planPct()+"%";
  var r=$("ruler");r.innerHTML="";
  LEVELS.forEach(function(l){var c=[];if(l==="B1"||l==="B2")c.push("target");if(S.level&&S.level.indexOf(l)===0)c.push("now");r.appendChild(el("div",{cls:c.join(" "),text:l}));});
  $("nowtxt").textContent=S.level?"Tu nivel estimado: "+S.level+(S.test?" (seguridad "+S.test.confidence+"%)":""):"Haz el test para estimar tu nivel";
}

/* ---------- Placement test (adaptive) ---------- */
function gapText(s){var parts=s.split("___");var n=el("p",{cls:"qtext"});parts.forEach(function(p,i){n.appendChild(document.createTextNode(p));if(i<parts.length-1)n.appendChild(el("span",{cls:"gap",text:"____"}));});return n;}
var SELF=[
  ["Casi no hablo inglés","Conozco palabras sueltas y frases muy básicas.",-2],
  ["Me defiendo en lo básico","Presentarme, pedir en un restaurante, hablar de mi rutina.",-1],
  ["Mantengo conversaciones sencillas","Hablo de experiencias y planes, aunque con errores.",0],
  ["Hablo con bastante soltura","Sigo series y reuniones, y doy mi opinión con argumentos.",1],
  ["Lo uso con facilidad","Trabajo o estudio en inglés sin grandes dificultades.",2]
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
  T.asked.push({idx:T.cur,result:result});
  T.est=P.estimate(T.asked.map(function(a){return{b:BANK[a.idx].b,result:a.result};}),T.prior.mean,T.prior.sd);
  if(P.shouldStop(T.asked.length,T.est.sd))finishTest();else nextQuestion();
}
function finishTest(){
  var r=P.summarize(BANK,T.asked,T.prior);r.date=today();
  T.result=r;T.phase="done";
  S.test=r;S.level=r.level;S.lastAnswers=T.asked.map(function(a){return{idx:a.idx,result:a.result,picked:a.picked||null};});
  addXP(r.correct*5);save();renderStats();renderTestView();window.scrollTo(0,0);
}
function chooseStart(week){
  S.startWeek=week;S.onboarded=true;S.openWeek=keyOfWeek(week);save();
  renderPlan();renderStats();location.hash="#plan";
}
function renderTestView(){
  var box=$("testbox");box.innerHTML="";
  if(T.phase==="intro"){
    var kids=[el("h2",{text:"Test de nivel adaptativo"}),el("p",{cls:"intro",text:"Las preguntas se adaptan a ti: si aciertas, la siguiente es más difícil; si fallas, más fácil. Así encontramos tu nivel real con entre 10 y 20 preguntas, unos 8 minutos."})];
    if(S.test)kids.push(el("p",{cls:"note",text:"Tu último resultado: "+S.test.level+" (seguridad "+S.test.confidence+"%, "+S.test.n+" preguntas)."}));
    kids.push(el("div",{cls:"row"},[el("button",{cls:"btn",type:"button",text:S.test?"Repetir el test":"Empezar el test",onclick:startTest})].concat(S.test?[el("button",{cls:"btn ghost",type:"button",text:"Ver mi último resultado",onclick:function(){T.result=S.test;T.phase="done";T.asked=(S.lastAnswers||[]);renderTestView();}})]:[])));
    var introPanel=el("div",{cls:"panel",style:"display:grid;gap:12px"},kids);box.appendChild(introPanel);foldAfter(kids[0],kids[1]);return;
  }
  if(T.phase==="self"){
    var list=el("div",{cls:"selflist"});
    SELF.forEach(function(s){list.appendChild(el("button",{cls:"selfopt",type:"button",onclick:function(){T.prior={mean:s[2],sd:1.25};T.est={theta:s[2],sd:1.25};nextQuestion();}},[el("b",{text:s[0]}),el("span",{text:s[1]})]));});
    box.appendChild(el("div",{cls:"panel",style:"display:grid;gap:14px"},[el("span",{cls:"label",text:"Antes de empezar"}),el("h2",{text:"¿Cómo describirías tu inglés hoy?"}),el("p",{cls:"note",text:"Solo sirve para elegir la primera pregunta. Tus respuestas deciden el resultado."}),list]));return;
  }
  if(T.phase==="q"){
    var it=BANK[T.cur],n=T.asked.length+1;
    var opts=el("div",{cls:"opts big"});
    T.opts.forEach(function(op,i){opts.appendChild(el("button",{cls:"opt",type:"button",text:op.o,onclick:function(){answerPick(op);}}));});
    var pct=Math.min(100,Math.round(Math.max(n/P.MAX_ITEMS,n>=P.MIN_ITEMS?(1.25-T.est.sd)/(1.25-P.TARGET_SD):0)*100));
    var noBtn=el("button",{cls:"btn ghost",type:"button",text:"No lo sé",onclick:function(){answer("dontknow");}});
    var hint=el("p",{cls:"note",text:"Mejor «No lo sé» que adivinar: no se cuenta como posible acierto por azar y el resultado será más preciso."});
    var card=el("div",{cls:"panel qcard"},[
      el("div",{cls:"row",style:"justify-content:space-between"},[el("span",{cls:"label",text:"Pregunta "+n}),el("span",{cls:"chip",text:P.SKILL_NAMES[it.skill]})]),
      el("div",{cls:"progress"},[el("i",{style:"width:"+pct+"%"})]),
      it.text?el("blockquote",{cls:"reading",text:it.text}):null,
      gapText(it.q),opts,
      el("div",{cls:"row"},[noBtn]),
      hint
    ]);
    box.appendChild(card);foldAfter(noBtn,hint,"¿Por qué «No lo sé»?");
    var first=opts.querySelector("button");if(first)first.focus({preventScroll:true});
    return;
  }
  if(T.phase==="done")renderResult(box,T.result);
}
function answerPick(op){T.asked.push({idx:T.cur,result:op.ok?"ok":"wrong",picked:op.o});T.est=P.estimate(T.asked.map(function(a){return{b:BANK[a.idx].b,result:a.result};}),T.prior.mean,T.prior.sd);if(P.shouldStop(T.asked.length,T.est.sd))finishTest();else nextQuestion();}
function scaleBar(theta){
  var wrap=el("div",{cls:"scale"});
  ["A1","A2","B1","B2","C1"].forEach(function(l){wrap.appendChild(el("span",{text:l}));});
  var x=Math.max(0,Math.min(100,(theta+3.125)/6.25*100));
  wrap.appendChild(el("i",{cls:"pin",style:"left:"+x+"%"}));
  return wrap;
}
function renderResult(box,r){
  var sw=r.startWeek,w=weekInfo(sw);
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
    choice.appendChild(el("button",{cls:"choice primary",type:"button",onclick:function(){chooseStart(sw);}},[el("span",{cls:"label",text:"Recomendado"}),el("b",{text:"Empezar en mi nivel"}),el("span",{text:"Semana "+sw+": "+w.t+". Las semanas anteriores quedan como repaso opcional."})]));
    choice.appendChild(el("button",{cls:"choice",type:"button",onclick:function(){chooseStart(1);}},[el("span",{cls:"label",text:"Desde cero"}),el("b",{text:"Empezar desde la semana 1"}),el("span",{text:"Recorre el plan completo. Útil si quieres afianzar la base."})]));
  }else{
    choice.appendChild(el("button",{cls:"choice primary",type:"button",onclick:function(){chooseStart(1);}},[el("span",{cls:"label",text:"Recomendado"}),el("b",{text:"Empezar en la semana 1"}),el("span",{text:"El plan empieza consolidando las bases del B1, justo lo que necesitas."})]));
  }
  box.appendChild(el("div",{style:"display:grid;gap:10px"},[el("h3",{text:"¿Por dónde quieres empezar?"}),choice]));
  // skills
  var sk=el("div",{cls:"skills"});
  Object.keys(r.skills).forEach(function(k){var s=r.skills[k];sk.appendChild(el("div",{},[el("span",{cls:"label",text:P.SKILL_NAMES[k]}),el("b",{text:s.level}),el("span",{cls:"note",text:s.ok+"/"+s.n+" correctas"})]));});
  var details=el("div",{cls:"panel",style:"display:grid;gap:12px"},[el("h3",{text:"Por destrezas (aproximado)"}),sk]);
  if(r.weak&&r.weak.length){
    var ul=el("ul",{cls:"weak"});
    r.weak.forEach(function(g){var wk=weekOfTopic(g);ul.appendChild(el("li",{},[el("a",{href:"#gramatica",text:G[g].t,onclick:function(){S.gsel=g;save();}}),el("span",{cls:"note",text:wk?" · semana "+wk:""})]));});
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
    el("p",{cls:"note",text:"No contamos aciertos sin más. Cada pregunta tiene una dificultad asignada según el MCER (A1 a C1). Tu nivel se estima con un modelo de respuesta al ítem: acertar una pregunta difícil sube más la estimación que acertar una fácil, fallar una fácil la baja más, y se descuenta la probabilidad de acertar por azar (1 de 4). «No lo sé» cuenta como fallo sin azar, por eso es más preciso que adivinar. Cada pregunta se elige para aportar la máxima información según tus respuestas anteriores, alternando gramática, vocabulario y lectura. El test termina cuando la estimación es suficientemente precisa. La seguridad indica la probabilidad de que tu nivel real sea el mostrado."})]));
}
function levelText(l){
  var m={"A1":"Nivel inicial. Entiendes frases muy básicas. El plan arranca en la semana 1; dedica tiempo extra al vocabulario y a los recursos de nivel básico.",
  "A2":"Nivel básico. Te defiendes en situaciones cotidianas. La fase 1 está pensada para llevarte al B1.",
  "A2+":"Básico alto: estás a las puertas del B1. La fase 1 te dará la base que falta.",
  "B1":"Intermedio. Te comunicas en la mayoría de situaciones. Puedes saltarte las dos primeras semanas.",
  "B1+":"Intermedio alto. Dominas lo esencial del B1; la fase 2 te prepara para el salto al B2.",
  "B2":"Intermedio avanzado. Ya tienes B2: la fase 3 consolida las estructuras más difíciles.",
  "B2+":"B2 sólido. Céntrate en los últimos temas, la escritura y la conversación para pulir.",
  "C1":"Avanzado. Estás por encima del objetivo del plan: úsalo para repasar y practica sobre todo escritura y conversación."};
  return m[l]||"";
}


/* ---------- Grammar ---------- */
function renderGlist(){
  var box=$("glist");box.innerHTML="";var sel=S.gsel||0;
  G.forEach(function(g,i){
    var sc=S.grammar[i];
    var b=el("button",{cls:"gcard",type:"button","aria-pressed":String(i===sel)},[el("span",{},[el("span",{cls:"chip"+(g.l==="B2"?" b2":""),text:g.l})]),el("b",{text:g.t}),el("span",{cls:"score",text:sc!=null?"Mejor resultado: "+sc+"/4":"Sin hacer"})]);
    b.addEventListener("click",function(){S.gsel=i;save();renderGlist();renderLesson();$("lesson").scrollIntoView({block:"start",behavior:"smooth"});});
    box.appendChild(b);
  });
}
function renderLesson(){
  var i=S.gsel||0,g=G[i],box=$("lesson");box.innerHTML="";
  var gh=el("h2",{text:g.t}),ruleP=el("p",{cls:"rule",text:g.rule});
  box.appendChild(el("div",{style:"display:grid;gap:6px"},[el("span",{cls:"label",text:"Tema "+(i+1)+" · "+g.l}),gh]));
  box.appendChild(ruleP);foldAfter(gh,ruleP,"Ver la explicación del tema");
  var ex=el("div",{cls:"ex"});g.ex.forEach(function(e){ex.appendChild(el("span",{text:e}));});box.appendChild(ex);
  box.appendChild(el("p",{cls:"trap",text:g.trap}));
  var quiz=el("div",{});var right=0,answered=0;
  var scoreEl=el("p",{cls:"note",text:"Responde las 4 preguntas."});
  g.q.forEach(function(q){
    var opts=el("div",{cls:"opts"}),why=el("p",{cls:"why",hidden:""});
    var ord=shuffle(q[1].map(function(o,k){return{o:o,ok:k===0};}));
    ord.forEach(function(op){
      var b=el("button",{cls:"opt",type:"button",text:op.o});
      b.addEventListener("click",function(){
        answered++;if(op.ok){right++;addXP(10);}
        Array.prototype.forEach.call(opts.children,function(c,ci){c.disabled=true;if(ord[ci].ok)c.classList.add("right");});
        if(!op.ok)b.classList.add("wrong");
        why.textContent=q[2];why.hidden=false;
        if(answered===g.q.length){var best=S.grammar[i];if(best==null||right>best)S.grammar[i]=right;save();renderGlist();scoreEl.textContent="Resultado: "+right+"/4. "+(right===4?"¡Perfecto! Tema dominado.":"Repasa la explicación y vuelve a intentarlo.");scoreEl.style.fontWeight="600";}
      });
      opts.appendChild(b);
    });
    quiz.appendChild(el("div",{cls:"q"},[gapText(q[0]),opts,why]));
  });
  box.appendChild(el("h3",{text:"Practica"}));box.appendChild(quiz);
  var row=el("div",{cls:"row"},[scoreEl]);
  row.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Reintentar",onclick:renderLesson}));
  if(i<G.length-1)row.appendChild(el("button",{cls:"btn",type:"button",text:"Siguiente tema",onclick:function(){S.gsel=i+1;save();renderGlist();renderLesson();}}));
  box.appendChild(row);
}

/* ---------- Vocabulary ---------- */
var curCard=null,flipped=false;
function box(i){return (S.cards[i]&&S.cards[i].b)||1;}
function pickCard(){
  var pool=[];V.forEach(function(v,i){if(S.cat==="Todas"||v[0]===S.cat)pool.push(i);});
  var w=[];pool.forEach(function(i){var b=box(i);var n=b===1?8:b===2?4:b===3?2:b===4?1:0;if(b===5&&Math.random()<.15)n=1;for(var k=0;k<n;k++)w.push(i);});
  if(!w.length)w=pool;
  var c;do{c=w[Math.floor(Math.random()*w.length)];}while(w.length>1&&c===curCard&&new Set(w).size>1);
  curCard=c;flipped=false;renderCard();
}
function renderCats(){var c=$("cats");c.innerHTML="";CATS.forEach(function(n){c.appendChild(el("button",{type:"button","aria-pressed":String(S.cat===n),text:n,onclick:function(){S.cat=n;save();renderCats();pickCard();}}));});}
function renderCard(){
  var v=V[curCard],c=$("card");c.innerHTML="";
  c.appendChild(el("span",{cls:"label",text:v[0]+" · caja "+box(curCard)}));
  c.appendChild(el("div",{cls:"en",text:v[1]}));
  if(flipped){c.appendChild(el("div",{cls:"es",text:v[2]}));c.appendChild(el("div",{cls:"eg",text:v[3]}));}
  else c.appendChild(el("div",{cls:"note",text:"¿Qué significa? Dilo en voz alta y gira la tarjeta."}));
  var b=$("cardbtns");b.innerHTML="";
  b.appendChild(el("button",{cls:"btn ghost",type:"button",text:"Escuchar",onclick:function(){speak(flipped?v[1]+". "+v[3]:v[1]);}}));
  if(!flipped)b.appendChild(el("button",{cls:"btn",type:"button",text:"Girar",onclick:function(){flipped=true;renderCard();}}));
  else{
    b.appendChild(el("button",{cls:"btn ghost",type:"button",text:"No la sabía",onclick:function(){S.cards[curCard]={b:1};save();renderBoxes();pickCard();}}));
    b.appendChild(el("button",{cls:"btn",type:"button",text:"La sabía",onclick:function(){S.cards[curCard]={b:Math.min(5,box(curCard)+1)};addXP(2);renderBoxes();pickCard();}}));
  }
}
function renderBoxes(){var cnt=[0,0,0,0,0];V.forEach(function(v,i){if(S.cat==="Todas"||v[0]===S.cat)cnt[box(i)-1]++;});var b=$("boxes");b.innerHTML="";cnt.forEach(function(n,i){b.appendChild(el("span",{text:"Caja "+(i+1)+": "+n}));});b.appendChild(el("span",{text:"Dominadas: "+cnt[4]+"/"+cnt.reduce(function(a,c){return a+c;},0)}));}

/* ---------- Writing ---------- */
var curPrompt=S.prompt||0;
function renderPrompts(){var p=$("prompts");p.innerHTML="";PROMPTS.forEach(function(x,i){p.appendChild(el("button",{cls:"prompt",type:"button","aria-pressed":String(i===curPrompt),onclick:function(){curPrompt=i;S.prompt=i;save();renderPrompts();}},[el("span",{cls:"chip"+(x[0]==="B2"?" b2":""),text:x[0]}),el("span",{},[el("b",{text:x[1]+" · "}),document.createTextNode(x[2]+" ("+x[3]+" words)")])]));});}
function wc(){var t=$("essay").value.trim();var n=t?t.split(/\s+/).length:0;$("wc").textContent=n+" palabras · objetivo "+PROMPTS[curPrompt][3];try{localStorage.setItem(LS+":draft",$("essay").value);}catch(e){}return n;}
async function correct(){
  var text=$("essay").value.trim(),fb=$("feedback");
  if(wc()<30){fb.innerHTML="";fb.appendChild(el("p",{cls:"note",text:"Escribe al menos 30 palabras para recibir una corrección útil."}));return;}
  var p=PROMPTS[curPrompt],btn=$("correct");btn.disabled=true;fb.innerHTML="";
  fb.appendChild(el("div",{cls:"panel"},[el("p",{cls:"note",text:"Corrigiendo… puede tardar hasta un minuto."})]));
  var prompt="Eres un examinador experto de Cambridge English. Un estudiante hispanohablante que quiere llegar a B1/B2 ha escrito este texto.\n\nTAREA ("+p[0]+", "+p[3]+" palabras): "+p[2]+"\n\nTEXTO DEL ESTUDIANTE:\n\"\"\"\n"+text+"\n\"\"\"\n\nEvalúalo. nivel: A2, B1, B1+, B2, B2+ o C1. resumen: 2 frases en español. puntos: Contenido, Organizacion, Gramatica y Vocabulario de 1 a 5. errores: como máximo los 10 más importantes, con el fragmento exacto, la corrección y una explicación breve en español. texto_corregido: el texto completo corregido manteniendo el estilo del estudiante. mejoras_b2: 3 sugerencias en español para subir de nivel, con ejemplos en inglés.";
  try{
    var raw=await ask({messages:[{role:"user",content:prompt}],effort:"medium",schema:FEEDBACK_SCHEMA});
    renderFeedback(JSON.parse(raw));addXP(30);
  }catch(e){fb.innerHTML="";fb.appendChild(el("p",{cls:"note",text:errorText(e&&e.code)}));}
  finally{btn.disabled=false;}
}
var FEEDBACK_SCHEMA={type:"object",additionalProperties:false,required:["nivel","resumen","puntos","errores","texto_corregido","mejoras_b2"],properties:{
  nivel:{type:"string",enum:["A2","B1","B1+","B2","B2+","C1"]},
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
  if(Array.isArray(r.mejoras_b2)){var m=el("ul",{style:"margin:0;padding-left:1.2em;display:grid;gap:6px"});r.mejoras_b2.forEach(function(x){m.appendChild(el("li",{text:String(x)}));});p.appendChild(el("h3",{text:"Para subir a B2"}));p.appendChild(m);}
  fb.appendChild(p);
}

/* ---------- Conversation ---------- */
var turns=[],chatCtl=null;
function sceneIdx(){return Number($("scene").value)||0;}
function rules(){var s=SCENES[sceneIdx()];return "You are an English conversation tutor for a Spanish-speaking learner aiming for B1–B2. Role-play: "+s[1]+"\nRules:\n1. Stay in character and reply in natural English at B1–B2 level, 2–4 sentences, and end with a question to keep the conversation going.\n2. After your reply, write a line containing only ---- and then, IN SPANISH, a short correction of the student's last message: list each grammar or vocabulary mistake as «original → corrección: explicación breve», and suggest one more natural or B2-level way to say one of their sentences. If there were no mistakes, write «¡Sin errores!» and give one B2 expression they could use.\n3. If the student writes in Spanish, gently ask them in English to try in English and help with a key phrase.";}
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
    turns.push({role:"assistant",content:text});bubble.remove();addMsg("bot",text);addXP(5);
    if(turns.length>26)turns=turns.slice(0,2).concat(turns.slice(-24));
  }catch(e){bubble.remove();turns.pop();if(e&&e.code!=="cancelled")addMsg("bot","("+errorText(e&&e.code)+")");}
  finally{$("send").disabled=false;}
}

/* ---------- Settings ---------- */
function renderKeyState(){var has=!!getKey();$("keystate").textContent=has?"Clave guardada en este navegador. Modelo: "+MODEL+".":"Sin clave: la corrección de textos y el tutor están desactivados.";$("aiwarn").hidden=has;$("chatwarn").hidden=has;$("forget").hidden=!has;}
function initSettings(){
  $("keyform").addEventListener("submit",function(e){e.preventDefault();var v=$("apikey").value.trim();if(!v)return;setKey(v);$("apikey").value="";renderKeyState();});
  $("forget").addEventListener("click",function(){setKey("");renderKeyState();});
  renderKeyState();
}

/* ---------- Dictation (Web Speech API, Chrome/Edge) ---------- */
function initMic(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;
  var mic=$("mic"),rec=new SR(),on=false;rec.lang="en-US";rec.interimResults=false;rec.continuous=false;mic.hidden=false;
  rec.onresult=function(e){var i=$("say");for(var k=e.resultIndex;k<e.results.length;k++)if(e.results[k].isFinal)i.value=(i.value+" "+e.results[k][0].transcript).trim();};
  rec.onend=function(){on=false;mic.textContent="Hablar";};
  rec.onerror=function(e){on=false;mic.textContent="Hablar";if(e.error==="not-allowed")mic.hidden=true;};
  mic.addEventListener("click",function(){if(on){rec.stop();return;}try{rec.start();on=true;mic.textContent="Parar";}catch(err){}});
}

/* ---------- Routing ---------- */
var VIEWS=["bienvenida","plan","test","gramatica","vocabulario","escritura","conversacion","recursos","ajustes"];
function route(){var h=(location.hash||"#plan").slice(1);if(VIEWS.indexOf(h)<0)h="plan";
  if(!S.onboarded&&h!=="test")h="bienvenida";
  if(S.onboarded&&h==="bienvenida")h="plan";
  document.body.classList.toggle("onboarding",!S.onboarded);
  if(h==="test")renderTestView();VIEWS.forEach(function(v){$("v-"+v).hidden=v!==h;});Array.prototype.forEach.call($("tabs").children,function(a){if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});if(h==="gramatica"){renderGlist();renderLesson();}}
window.addEventListener("hashchange",function(){route();window.scrollTo(0,0);});

/* ---------- Boot ---------- */
renderStats();renderPlan();renderGlist();renderLesson();renderCats();renderBoxes();pickCard();renderPrompts();
SCENES.forEach(function(s,i){$("scene").appendChild(el("option",{value:String(i),text:s[0]}));});
try{var sc=localStorage.getItem(LS+":scene");if(sc)$("scene").value=sc;var dr=localStorage.getItem(LS+":draft");if(dr)$("essay").value=dr;}catch(e){}
wc();startScene();route();
$("essay").addEventListener("input",wc);
$("correct").addEventListener("click",correct);
$("scene").addEventListener("change",startScene);
$("restart").addEventListener("click",startScene);
$("composer").addEventListener("submit",send);

foldStatic();
$("welcome-start").addEventListener("click",startTest);
$("welcome-skip").addEventListener("click",function(){chooseStart(1);});
initSettings();initMic();
