import { PHASES, TEST, G, V, CATS, PROMPTS, SCENES } from "./data.js";
import { ask, getKey, setKey, errorText, MODEL } from "./claude.js";

var LS="rutab2:v1";
var S={xp:0,days:[],plan:{},level:null,grammar:{},cards:{},cat:"Todas"};
try{var raw=localStorage.getItem(LS);if(raw){var o=JSON.parse(raw);for(var k in o)S[k]=o[k];}}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S));}catch(e){}}
function $(id){return document.getElementById(id);}
function el(tag,attrs,kids){var n=document.createElement(tag);if(attrs)for(var a in attrs){if(a==="text")n.textContent=attrs[a];else if(a==="cls")n.className=attrs[a];else if(a.slice(0,2)==="on")n.addEventListener(a.slice(2),attrs[a]);else n.setAttribute(a,attrs[a]);}(kids||[]).forEach(function(c){if(c!=null)n.appendChild(typeof c==="string"?document.createTextNode(c):c);});return n;}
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
function renderPlan(){
  var box=$("phases");box.innerHTML="";
  PHASES.forEach(function(ph,pi){
    var sec=el("div",{cls:"phase"},[el("div",{cls:"phase-head"},[el("h3",{text:ph.name}),el("span",{cls:"label",text:ph.range})])]);
    ph.weeks.forEach(function(w,wi){
      var n=pi*4+wi+1,key=weekKey(pi,wi),done=S.plan[key]||[];
      var count=done.filter(Boolean).length;
      var d=el("details",{cls:"week"});
      if(S.openWeek===key)d.open=true;
      d.addEventListener("toggle",function(){if(d.open){S.openWeek=key;save();}});
      var meter=el("span",{cls:"meter"},[el("i",{style:"width:"+(count/w.tasks.length*100)+"%"})]);
      d.appendChild(el("summary",{},[el("span",{cls:"wk",text:"S"+String(n).padStart(2,"0")}),el("span",{cls:"wtitle",text:w.t}),meter,el("span",{cls:"note",text:count+"/"+w.tasks.length})]));
      var ul=el("ul");
      w.tasks.forEach(function(t,ti){
        var cb=el("input",{type:"checkbox",id:"t"+key+"-"+ti});cb.checked=!!done[ti];
        cb.addEventListener("change",function(){var arr=S.plan[key]||[];arr[ti]=cb.checked;S.plan[key]=arr;if(cb.checked)addXP(15);save();renderPlan();renderStats();});
        ul.appendChild(el("li",{cls:done[ti]?"done":""},[el("label",{for:"t"+key+"-"+ti},[cb,el("span",{text:t})])]));
      });
      ul.appendChild(el("li",{},[el("a",{href:"#gramatica","data-g":String(w.g),text:"Abrir el tema de gramática →",onclick:function(){S.gsel=w.g;save();}})]));
      d.appendChild(ul);sec.appendChild(d);
    });
    box.appendChild(sec);
  });
}
function planPct(){var tot=0,dn=0;PHASES.forEach(function(ph,pi){ph.weeks.forEach(function(w,wi){tot+=w.tasks.length;dn+=(S.plan[weekKey(pi,wi)]||[]).filter(Boolean).length;});});return Math.round(dn/tot*100);}

/* ---------- Header ---------- */
var LEVELS=["A1","A2","B1","B2","C1","C2"];
function renderStats(){
  $("xp").textContent=S.xp;$("streak").textContent=streak()+"d";$("planpct").textContent=planPct()+"%";
  var r=$("ruler");r.innerHTML="";
  LEVELS.forEach(function(l){var c=[];if(l==="B1"||l==="B2")c.push("target");if(S.level&&S.level.indexOf(l)===0)c.push("now");r.appendChild(el("div",{cls:c.join(" "),text:l}));});
  $("nowtxt").textContent=S.level?"Tu nivel estimado: "+S.level:"Haz el test para estimar tu nivel";
}

/* ---------- Test ---------- */
var testOrder=null,testAns={};
function gapText(s){var parts=s.split("___");var n=el("p",{cls:"qtext"});parts.forEach(function(p,i){n.appendChild(document.createTextNode(p));if(i<parts.length-1)n.appendChild(el("span",{cls:"gap",text:"____"}));});return n;}
function renderTest(){
  var box=$("testbox");box.innerHTML="";testAns={};$("testresult").innerHTML="";
  testOrder=TEST.map(function(q){return shuffle(q[2].map(function(o,i){return{o:o,ok:i===q[3]};}));});
  TEST.forEach(function(q,qi){
    var opts=el("div",{cls:"opts"});
    testOrder[qi].forEach(function(op){
      var b=el("button",{cls:"opt",type:"button",text:op.o});
      b.addEventListener("click",function(){testAns[qi]=op.ok;Array.prototype.forEach.call(opts.children,function(c){c.disabled=true;});b.classList.add(op.ok?"right":"wrong");if(!op.ok){Array.prototype.forEach.call(opts.children,function(c,ci){if(testOrder[qi][ci].ok)c.classList.add("right");});}if(Object.keys(testAns).length===TEST.length)finishTest();});
      opts.appendChild(b);
    });
    box.appendChild(el("div",{cls:"q"},[el("span",{cls:"label",text:"Pregunta "+(qi+1)+" de 15"}),gapText(q[1]),opts]));
  });
}
function finishTest(){
  var by={A2:0,B1:0,B2:0};TEST.forEach(function(q,i){if(testAns[i])by[q[0]]++;});
  var tot=by.A2+by.B1+by.B2,lvl,start,msg;
  if(by.A2<4){lvl="A1–A2";start="Semana 1";msg="Refuerza primero lo básico (presente, pasado, comparativos). Empieza la Fase 1 con calma y dedica más tiempo al vocabulario.";}
  else if(by.B1<3){lvl="A2";start="Semana 1";msg="Tienes una buena base. La Fase 1 está pensada para ti: consolidar el B1.";}
  else if(by.B1<5||by.B2<2){lvl="B1";start="Semana 4";msg="Ya estás en B1. Repasa rápido las semanas 1–3 y céntrate a partir de la semana 4.";}
  else if(by.B2<4){lvl="B1+";start="Semana 8";msg="B1 alto: estás cerca del B2. Ve a la Fase 3 tras repasar el estilo indirecto.";}
  else{lvl="B2";start="Semana 12";msg="¡Nivel B2! Usa la escritura y la conversación para pulir y haz un examen de muestra de B2 First.";}
  S.level=lvl;addXP(tot*5);save();renderStats();
  var r=el("div",{cls:"result"},[el("span",{cls:"label",text:tot+"/15 aciertos · A2 "+by.A2+"/5 · B1 "+by.B1+"/5 · B2 "+by.B2+"/5"}),el("div",{},[el("b",{text:lvl})]),el("p",{text:msg}),el("p",{style:"margin-top:8px;font-weight:600",text:"Empieza en: "+start})]);
  var again=el("button",{cls:"btn ghost",type:"button",text:"Repetir el test",style:"margin-top:12px",onclick:function(){renderTest();window.scrollTo(0,0);}});
  r.appendChild(again);$("testresult").innerHTML="";$("testresult").appendChild(r);
  r.scrollIntoView({block:"nearest"});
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
  box.appendChild(el("div",{style:"display:grid;gap:6px"},[el("span",{cls:"label",text:"Tema "+(i+1)+" · "+g.l}),el("h2",{text:g.t})]));
  box.appendChild(el("p",{cls:"rule",text:g.rule}));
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
var VIEWS=["plan","test","gramatica","vocabulario","escritura","conversacion","recursos","ajustes"];
function route(){var h=(location.hash||"#plan").slice(1);if(VIEWS.indexOf(h)<0)h="plan";VIEWS.forEach(function(v){$("v-"+v).hidden=v!==h;});Array.prototype.forEach.call($("tabs").children,function(a){if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});if(h==="gramatica"){renderGlist();renderLesson();}}
window.addEventListener("hashchange",function(){route();window.scrollTo(0,0);});

/* ---------- Boot ---------- */
renderStats();renderPlan();renderTest();renderGlist();renderLesson();renderCats();renderBoxes();pickCard();renderPrompts();
SCENES.forEach(function(s,i){$("scene").appendChild(el("option",{value:String(i),text:s[0]}));});
try{var sc=localStorage.getItem(LS+":scene");if(sc)$("scene").value=sc;var dr=localStorage.getItem(LS+":draft");if(dr)$("essay").value=dr;}catch(e){}
wc();startScene();route();
$("essay").addEventListener("input",wc);
$("correct").addEventListener("click",correct);
$("scene").addEventListener("change",startScene);
$("restart").addEventListener("click",startScene);
$("composer").addEventListener("submit",send);

initSettings();initMic();
