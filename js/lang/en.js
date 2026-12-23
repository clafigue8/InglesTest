// Contenido del curso: edita aquí temas, preguntas, tarjetas y situaciones.
// La parte A1–A2 está en en-basic.js y se combina abajo con la B1–C1 de este archivo.
import { PHASES_AB, G_AB, TR_AB, V2_AB, SCENES_AB, PROMPTS_AB } from "./en-basic.js";
import { G_A, TR_A } from "./en-grammar-a.js";
import { G_B, TR_B } from "./en-grammar-b.js";
import { VOCAB_A1 } from "./vocab-en-a1.js";
import { VOCAB_A2 } from "./vocab-en-a2.js";
import { VOCAB_B1 } from "./vocab-en-b1.js";
import { VOCAB_B2 } from "./vocab-en-b2.js";

const PHASES_BC=[
 {name:"Fase 3 · Base sólida B1",range:"Unidades 9–12",weeks:[
  {t:"Present perfect vs past simple",g:0,tasks:["Estudia el tema y aprueba sus ejercicios (Gramática)","Aprende 15 tarjetas de Phrasal verbs","Escucha 3 episodios de VOA Learning English","Escribe un email informal sobre un viaje (tarea B1)","Habla 10 min: situación «Café con un amigo»"]},
  {t:"Used to / be used to",g:1,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa tarjetas 5 días esta semana","Lee 3 noticias en News in Levels (nivel 2)","Escribe 8 frases sobre tu infancia con used to y would","Shadowing: 3 min de audio, 3 días"]},
  {t:"Formas de futuro",g:2,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Aprende las tarjetas de Collocations","Escucha 3 episodios con transcripción","Escribe tus planes para el próximo año (120 palabras)","Habla 10 min: situación «Entrevista de trabajo»"]},
  {t:"Condicionales 0, 1 y 2",g:3,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Haz el control semanal y compara","Mira un episodio de serie con subtítulos en inglés","Escribe una historia corta (tarea B1)","Repaso: vuelve a hacer los ejercicios de las unidades 9–11"]}]},
 {name:"Fase 4 · B1 avanzado",range:"Unidades 13–16",weeks:[
  {t:"Voz pasiva y causativa",g:5,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Aprende las tarjetas de False friends","Lee 3 artículos de VOA Learning English (nivel intermedio)","Describe cómo se fabrica algo usando la pasiva","Habla 10 min: situación «En el aeropuerto»"]},
  {t:"Oraciones de relativo",g:7,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa tarjetas 5 días esta semana","Escucha 3 episodios sin transcripción, luego con ella","Escribe una reseña de una película (tarea B2)","Shadowing: 3 min de audio, 3 días"]},
  {t:"Gerundio vs infinitivo",g:9,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Aprende las tarjetas de Connectors","Lee 3 noticias en News in Levels (nivel 3)","Escribe sobre tus hobbies (enjoy, avoid, decide, plan...)","Habla 10 min: situación «Debate de opinión»"]},
  {t:"Estilo indirecto",g:6,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Haz el control semanal (Práctica)","Mira 2 episodios de serie con subtítulos en inglés","Cuenta en estilo indirecto una conversación real","Repaso: ejercicios de las unidades 13–15"]}]},
 {name:"Fase 5 · Nivel B2",range:"Unidades 17–20",weeks:[
  {t:"Tercer condicional y mixtos",g:4,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa todas las tarjetas en caja 1 y 2","Escucha un podcast de 15 min sin pausas","Escribe sobre una decisión que cambió tu vida","Habla 10 min: situación «Problema en el hotel»"]},
  {t:"Modales de deducción",g:8,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Lee un artículo de VOA Learning English (nivel avanzado)","Describe fotos especulando (must be, might be...)","Escribe un email formal de queja (tarea B2)","Shadowing: 3 min de audio, 3 días"]},
  {t:"Wish / If only",g:10,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa tarjetas 5 días esta semana","Escucha 3 episodios a velocidad normal","Escribe 6 deseos y arrepentimientos","Habla 10 min: situación «Debate de opinión»"]},
  {t:"Conectores y simulacro",g:11,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Escribe un ensayo de opinión (tarea B2)","Haz un examen de muestra de B2 First","Haz el control semanal (Práctica)","Planifica tus próximas 12 semanas"]}]},
 {name:"Fase 6 · Nivel C1",range:"Unidades 21–24",weeks:[
  {t:"Inversión enfática",g:12,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Haz 3 dictados de nivel C1 (Práctica)","Lee un artículo de opinión en inglés (NPR, The New York Times)","Reescribe 6 frases tuyas empezando por Never, Rarely o Not only","Habla 15 min: situación «Debate de opinión»"]},
  {t:"Oraciones escindidas (cleft)",g:13,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa las tarjetas en caja 1 y 2","Escucha un podcast de 20 min sin pausas","Escribe un ensayo C1 (220–260 palabras)","Shadowing: 3 min de una charla TED, 3 días"]},
  {t:"Oraciones de participio",g:14,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Haz 3 dictados de nivel C1 (Práctica)","Lee un capítulo de una novela en inglés","Resume una noticia usando 4 oraciones de participio","Habla 15 min: situación «Entrevista de trabajo»"]},
  {t:"Subjuntivo y estructuras formales",g:15,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Haz el control semanal (Práctica)","Escribe una propuesta formal (tarea C1)","Haz un examen de muestra de C1 Advanced","Planifica cómo mantener tu nivel"]}]}
];


const G_BC=[
 {t:"Present perfect vs past simple",l:"B1",rule:"Usa el past simple para acciones terminadas en un momento concreto del pasado (yesterday, in 2010, last week). Usa el present perfect (have/has + participio) para experiencias sin fecha, acciones que continúan hasta hoy (for/since) o resultados que importan ahora. En inglés americano, con just, already y yet también es muy normal el past simple: «I already ate» = «I've already eaten». Las dos formas son correctas.",ex:["I visited Rome in 2019. (fecha concreta)","I have visited Rome twice. (experiencia)","She has worked here since May. (sigue trabajando)"],trap:"Error típico: «I am living here since 2020». En inglés se dice «I have lived / have been living here since 2020».",q:[["I ___ to London three times.",["have been","went","was going"],"Experiencia sin fecha → present perfect."],["She ___ her keys yesterday.",["lost","has lost","have lost"],"«Yesterday» es un momento terminado → past simple."],["We ___ here since 2019.",["have lived","lived","live"],"«Since» + acción que continúa → present perfect."],["___ you ever ___ sushi?",["Have / tried","Did / try","Do / try"],"«Ever» pregunta por experiencias → present perfect."]]},
 {t:"Used to / be used to",l:"B1",rule:"«Used to + verbo» = hábitos o estados del pasado que ya no ocurren (solía). «Be/get used to + -ing» = estar/acostumbrarse a algo. En preguntas y negativas: «did you use to...?», «I didn't use to...».",ex:["I used to play soccer every day.","I'm used to working at night.","It took me a year to get used to the weather."],trap:"No confundas «I used to work» (solía trabajar) con «I'm used to working» (estoy acostumbrado a trabajar).",q:[["When I was a child, I ___ play outside all day.",["used to","am used to","use to"],"Hábito pasado → used to + infinitivo."],["I'm used to ___ at night now.",["working","work","worked"],"Be used to + -ing."],["Did you ___ live in Madrid?",["use to","used to","using to"],"En preguntas con did: use to (sin -d)."],["It took me months to get used to ___ on the left.",["driving","drive","drove"],"Get used to + -ing."]]},
 {t:"Formas de futuro",l:"B1",rule:"«Will» para decisiones del momento, promesas y predicciones de opinión. «Going to» para planes ya decididos y predicciones con evidencia. Presente continuo para citas fijadas. «Will be + -ing» (future continuous) para algo en curso en un momento futuro.",ex:["The phone's ringing. I'll get it!","Look at those clouds. It's going to rain.","I'm meeting Ana at six tomorrow."],trap:"Para planes no digas «I will go to the gym tomorrow» si ya está decidido: «I'm going to go / I'm going to the gym tomorrow».",q:[["Look at those clouds! It ___ rain.",["is going to","will","rains"],"Predicción con evidencia → going to."],["I ___ Ana at 6 tomorrow; it's on my calendar.",["am meeting","meet","will meet"],"Cita fijada → presente continuo."],["The phone's ringing. — I ___ get it!",["'ll","am going to","get"],"Decisión espontánea → will."],["This time next week I ___ on a beach.",["will be lying","will lie","am lying"],"Acción en curso en un momento futuro → future continuous."]]},
 {t:"Condicionales 0, 1 y 2",l:"B1",rule:"Cero: verdades generales (If + presente, presente). Primero: situaciones reales y posibles (If + presente, will + verbo). Segundo: situaciones imaginarias o improbables (If + pasado, would + verbo). Con «be» en el segundo se prefiere «were» para todas las personas.",ex:["If you heat ice, it melts.","If it rains, we'll stay at home.","If I won the lottery, I would travel."],trap:"Nunca pongas «will» o «would» después de «if»: «If I will have time» ✗ → «If I have time» ✓.",q:[["If you heat ice, it ___.",["melts","will melt","would melt"],"Verdad general → condicional cero."],["If it rains tomorrow, we ___ at home.",["will stay","stay","would stay"],"Situación posible → primer condicional."],["If I ___ rich, I would travel the world.",["were","am","will be"],"Imaginario → were."],["I'd call him if I ___ his number.",["knew","know","would know"],"Segundo condicional: if + pasado."]]},
 {t:"Tercer condicional y mixtos",l:"B2",rule:"Tercer condicional: pasado imaginario y sus consecuencias (If + had + participio, would have + participio). Mixto: condición pasada con resultado presente (If + had + participio, would + verbo) o al revés.",ex:["If I had studied, I would have passed.","If I had taken that job, I would be in London now.","If he were more careful, he wouldn't have crashed."],trap:"Error frecuente: «If I would have known...». Lo correcto es «If I had known...».",q:[["If I had studied, I ___ the exam.",["would have passed","would pass","had passed"],"Tercer condicional: would have + participio."],["If she ___ the bus, she wouldn't have been late.",["hadn't missed","didn't miss","wouldn't miss"],"Tercer condicional: if + had + participio."],["If I had taken that job, I ___ in London now.",["would be","would have been","will be"],"Mixto: pasado → resultado ahora."],["If he were more careful, he ___ that accident yesterday.",["wouldn't have had","wouldn't have","didn't have"],"Mixto: carácter presente → resultado pasado."]]},
 {t:"Voz pasiva y causativa",l:"B1",rule:"Pasiva: be (en el tiempo que toque) + participio. Úsala cuando importa la acción más que quién la hace. Causativa: have/get + objeto + participio, para algo que otra persona hace por ti.",ex:["This bridge was built in 1890.","My car is being repaired.","I had my hair cut yesterday."],trap:"«I cut my hair» significa que te lo cortaste tú. Si fuiste a la peluquería: «I had my hair cut».",q:[["This bridge ___ in 1890.",["was built","built","has built"],"Pasado + pasiva → was built."],["The results ___ next week.",["will be announced","will announce","are announcing"],"Futuro pasivo → will be + participio."],["My car ___ at the moment.",["is being repaired","is repairing","repairs"],"Presente continuo pasivo."],["I had my hair ___ yesterday.",["cut","to cut","cutting"],"Causativa: have + objeto + participio."]]},
 {t:"Estilo indirecto",l:"B2",rule:"Para contar lo que alguien dijo, el verbo suele retroceder un tiempo: am → was, will → would, can → could, presente → pasado. En preguntas indirectas no hay inversión ni do/does. Para órdenes: tell + persona + (not) to + verbo.",ex:["\"I'm tired.\" → She said she was tired.","\"Where do you live?\" → He asked where I lived.","\"Don't touch it.\" → He told me not to touch it."],trap:"Con «say» no va la persona directamente: «She said me» ✗ → «She told me» o «She said (to me)» ✓.",q:[["\"I am tired.\" → She said she ___ tired.",["was","is","has been"],"am → was."],["\"I will call you.\" → He said he ___ call me.",["would","will","can"],"will → would."],["\"Where do you live?\" → She asked me where I ___.",["lived","did live","do live"],"Sin auxiliar ni inversión en preguntas indirectas."],["\"Don't touch it.\" → He told me ___ it.",["not to touch","don't touch","to not touching"],"Orden negativa → not to + verbo."]]},
 {t:"Oraciones de relativo",l:"B1",rule:"Who para personas, which para cosas, whose para posesión, where para lugares. En oraciones especificativas puedes usar «that». En explicativas (entre comas) nunca se usa «that».",ex:["The woman who lives next door is a doctor.","That's the house where I grew up.","My brother, who lives in Paris, is visiting."],trap:"No repitas el pronombre: «The man who I saw him» ✗ → «The man (who) I saw» ✓.",q:[["The woman ___ lives next door is a doctor.",["who","which","whose"],"Persona → who."],["That's the house ___ I grew up.",["where","which","who"],"Lugar → where."],["My brother, ___ lives in Paris, is visiting.",["who","that","which"],"Entre comas no se usa that."],["The man ___ car was stolen called the police.",["whose","who","which"],"Posesión → whose."]]},
 {t:"Modales de deducción",l:"B2",rule:"Must = estás casi seguro de que sí. Can't = casi seguro de que no. Might/may/could = es posible. Para el pasado: modal + have + participio (must have left, can't have seen).",ex:["She's been working 12 hours. She must be exhausted.","That can't be Tom; he's in Japan.","I might have left my wallet at the restaurant."],trap:"Lo contrario de «must be» en deducción es «can't be»: «That can't be Tom». En inglés americano a veces se oye «mustn't be» para decir «probablemente no», pero para algo imposible y en los exámenes usa «can't».",q:[["He isn't answering. He ___ be asleep, I'm not sure.",["might","must","can't"],"Posibilidad → might."],["She's been working 12 hours. She ___ be exhausted.",["must","can't","might not"],"Casi seguro → must."],["That ___ be Tom; he's in Japan this week.",["can't","mustn't","must"],"Imposible → can't. «Mustn't» no expresa imposibilidad."],["I can't find my wallet. I ___ left it at the restaurant.",["may have","must","can have"],"Posibilidad en pasado → may have + participio."]]},
 {t:"Gerundio vs infinitivo",l:"B1",rule:"Algunos verbos van con -ing (enjoy, avoid, mind, finish, suggest) y otros con to + verbo (decide, want, plan, hope, agree). Tras preposición siempre -ing (look forward to seeing). Stop, remember y try cambian de significado.",ex:["I enjoy reading.","She decided to study abroad.","I'm looking forward to seeing you."],trap:"«I stopped smoking» = dejé de fumar. «I stopped to smoke» = me detuve para fumar.",q:[["I really enjoy ___ in the evening.",["reading","to read","read"],"Enjoy + -ing."],["She decided ___ abroad.",["to study","studying","study"],"Decide + to."],["I'm looking forward to ___ you.",["seeing","see","have seen"],"«To» aquí es preposición → -ing."],["On the way home I stopped ___ a coffee.",["to have","having","have"],"Me detuve para tomar → stop + to."]]},
 {t:"Wish / If only",l:"B2",rule:"Deseo sobre el presente: wish + pasado (I wish I were taller). Arrepentimiento del pasado: wish + had + participio. Queja por algo que molesta: wish + would (I wish you would stop).",ex:["I wish I had more time.","I wish I had gone to the party.","I wish you would stop making that noise!"],trap:"No uses «would» para desearte algo a ti mismo: «I wish I would be» ✗ → «I wish I were» ✓.",q:[["I wish I ___ taller.",["were","am","will be"],"Deseo presente → pasado (were)."],["I wish I ___ to the party last night.",["had gone","went","would go"],"Arrepentimiento pasado → had + participio."],["I wish you ___ making that noise!",["would stop","stopped","stop"],"Queja → would."],["If only I ___ more time right now.",["had","have","would have"],"Deseo presente → pasado."]]},
 {t:"Conectores B2",l:"B2",rule:"Although/even though + oración completa. Despite/in spite of + sustantivo o -ing. However/nevertheless empiezan una nueva frase y llevan coma. Whereas/while contrastan dos ideas en la misma frase.",ex:["Although it was raining, we went out.","Despite the rain, we went out.","The plan was good. However, it was too expensive."],trap:"«Despite of» no existe: es «despite» o «in spite of».",q:[["___ it was raining, we went for a walk.",["Although","Despite","However"],"Seguido de oración completa → although."],["___ the rain, we went for a walk.",["Despite","Although","Even though"],"Seguido de sustantivo → despite."],["I like coffee, ___ my sister prefers tea.",["whereas","however","despite"],"Contraste en la misma frase → whereas."],["The plan was good. ___, it was too expensive.",["However","Although","Despite"],"Nueva frase con coma → however."]]},
 {t:"Inversión enfática",l:"C1",rule:"Cuando una frase empieza por una expresión negativa o restrictiva (Never, Rarely, Seldom, Hardly… when, No sooner… than, Not only, Only then, Under no circumstances), el sujeto y el auxiliar se invierten como en una pregunta. Da énfasis y suena formal.",ex:["Never have I seen such a mess.","Hardly had we arrived when it started to rain.","Not only did she win, but she also broke the record."],trap:"«No sooner» va con «than», no con «when»: «No sooner had I left than it rained».",q:[["Never ___ such a beautiful sunset.",["have I seen","I have seen","I saw"],"Never al inicio → inversión: have I seen."],["No sooner had we sat down ___ the phone rang.",["than","when","that"],"No sooner… than."],["Not only ___ late, but he also forgot the tickets.",["was he","he was","did he be"],"Not only + inversión: was he."],["Under no circumstances ___ this door.",["should you open","you should open","you open"],"Expresión negativa al inicio → should you."]]},
 {t:"Oraciones escindidas (cleft)",l:"C1",rule:"Sirven para destacar una parte de la frase. «It is/was + elemento + that/who…» resalta quién o qué. «What + sujeto + verbo + is/was…» resalta la acción o la cosa. «All I want is…» significa «lo único que quiero es…».",ex:["It was Maria who called you.","What I need is a long vacation.","All I did was ask a question."],trap:"No repitas «it»: «What I need it is a vacation» ✗ → «What I need is a vacation» ✓.",q:[["___ was my brother who broke the window.",["It","He","What"],"Cleft con It was… who."],["What I need ___ a good rest.",["is","it is","are"],"What I need is…"],["All I did ___ ask a question.",["was","did","is to"],"All I did was + infinitivo sin to."],["It wasn't until midnight ___ she arrived.",["that","when","than"],"It wasn't until… that."]]},
 {t:"Oraciones de participio",l:"C1",rule:"Sustituyen a una oración subordinada y hacen el texto más conciso. -ing para acciones activas o simultáneas, «having + participio» para una acción anterior, y el participio pasado para un sentido pasivo. El sujeto debe ser el mismo en las dos partes.",ex:["Walking home, I saw an accident.","Having finished the report, she went home.","Built in 1890, the bridge is still in use."],trap:"«Walking home, the rain started» ✗: quien camina no es la lluvia. Di «Walking home, I got caught in the rain».",q:[["___ the report, she went home.",["Having finished","Finished","Having finishing"],"Acción anterior → having + participio."],["___ in 1890, the bridge is still in use.",["Built","Building","Having built"],"Sentido pasivo → participio pasado."],["___ down the street, I met an old friend.",["Walking","Walked","Having walk"],"Acción simultánea → -ing."],["Not ___ what to say, he stayed silent.",["knowing","known","to know"],"Negativa: Not + -ing."]]},
 {t:"Subjuntivo y estructuras formales",l:"C1",rule:"«It's (high) time + sujeto + pasado» = ya va siendo hora. «I'd rather + sujeto + pasado» = preferiría que. Tras suggest, insist, recommend o demand + that se usa la forma base del verbo (subjuntivo). «As if/as though + pasado» para algo irreal.",ex:["It's high time we left.","I'd rather you didn't smoke here.","The doctor insisted that he rest."],trap:"«I suggest you to go» ✗ → «I suggest (that) you go» ✓.",q:[["It's high time we ___ home.",["went","go","will go"],"It's high time + pasado."],["I'd rather you ___ tell anyone.",["didn't","don't","won't"],"I'd rather + sujeto + pasado."],["The doctor recommended that she ___ more.",["rest","rests","to rest"],"Subjuntivo: forma base sin -s."],["He talks as if he ___ the boss.",["were","is being","be"],"As if + pasado irreal: were."]]}
];

export const V=[
 ["Phrasal verbs","give up","rendirse; dejar (un hábito)","Don't give up — you're almost there."],
 ["Phrasal verbs","look forward to","tener ganas de","I'm looking forward to the vacation."],
 ["Phrasal verbs","put off","posponer","We had to put off the meeting."],
 ["Phrasal verbs","come up with","idear, ocurrírsele","She came up with a great idea."],
 ["Phrasal verbs","run out of","quedarse sin","We've run out of coffee."],
 ["Phrasal verbs","get along with","llevarse bien con","I get along well with my boss."],
 ["Phrasal verbs","turn down","rechazar","He turned down the job offer."],
 ["Phrasal verbs","figure out","averiguar, entender","I can't figure out this problem."],
 ["Phrasal verbs","carry on","continuar","Carry on, I'm listening."],
 ["Phrasal verbs","bring up","sacar un tema; criar","Don't bring up politics at dinner."],
 ["Phrasal verbs","take up","empezar (un hobby)","I've taken up yoga."],
 ["Phrasal verbs","set up","montar, crear","They set up a company in 2020."],
 ["Phrasal verbs","find out","descubrir, enterarse","I found out the truth yesterday."],
 ["Phrasal verbs","deal with","ocuparse de, lidiar con","I'll deal with it tomorrow."],
 ["Phrasal verbs","look into","investigar","The police are looking into it."],
 ["Collocations","make a decision","tomar una decisión","It's hard to make a decision."],
 ["Collocations","take a break","tomarse un descanso","Let's take a ten-minute break."],
 ["Collocations","pay attention","prestar atención","Please pay attention to the details."],
 ["Collocations","make progress","progresar","You're making great progress."],
 ["Collocations","catch a cold","resfriarse","I caught a cold last week."],
 ["Collocations","keep in touch","mantener el contacto","Let's keep in touch!"],
 ["Collocations","meet a deadline","cumplir un plazo","We need to meet the deadline."],
 ["Collocations","reach an agreement","llegar a un acuerdo","They finally reached an agreement."],
 ["Collocations","raise awareness","concienciar","The campaign raises awareness of climate change."],
 ["Collocations","do your best","hacer lo mejor posible","Just do your best."],
 ["False friends","actually","en realidad (no «actualmente»)","Actually, I prefer tea."],
 ["False friends","attend","asistir a (no «atender»)","I attended a conference."],
 ["False friends","embarrassed","avergonzado (no «embarazada»)","I was so embarrassed!"],
 ["False friends","sensible","sensato (no «sensible»)","That's a sensible decision."],
 ["False friends","library","biblioteca (no «librería»)","I study at the library."],
 ["False friends","realize","darse cuenta (no «realizar»)","I realized I was wrong."],
 ["False friends","eventually","finalmente (no «eventualmente»)","Eventually, she agreed."],
 ["False friends","carpet","alfombra (no «carpeta»)","The carpet is red."],
 ["False friends","exit","salida (no «éxito»)","Where's the exit?"],
 ["False friends","currently","actualmente","I'm currently living in Lima."],
 ["Connectors","nevertheless","sin embargo, no obstante","It was risky. Nevertheless, we did it."],
 ["Connectors","furthermore","además","Furthermore, it's cheaper."],
 ["Connectors","whereas","mientras que","He's tall, whereas his sister is short."],
 ["Connectors","as long as","siempre que","You can go as long as you're back by ten."],
 ["Connectors","unless","a menos que","I won't go unless you come."],
 ["Connectors","therefore","por lo tanto","He was ill; therefore, he stayed home."],
 ["Connectors","on the other hand","por otro lado","On the other hand, it's very expensive."],
 ["Connectors","in spite of","a pesar de","In spite of the rain, we played."],
 ["Connectors","as a result","como resultado","As a result, sales increased."]
];

export const CATS=["Todas","Phrasal verbs","Collocations","False friends","Connectors"];

const PROMPTS_BC=[
 ["B1","Email informal","Write an email to a friend about a trip you took recently. Say where you went, what you did and what you enjoyed most.","100–120"],
 ["B1","Historia","Write a story that begins: «When I opened the door, I couldn't believe my eyes.»","100–120"],
 ["B2","Ensayo de opinión","«Working from home is better than working in an office.» Do you agree? Give reasons and examples.","140–190"],
 ["B2","Reseña","Write a review of a series or movie you have watched recently for an English-language website.","140–190"],
 ["B2","Email formal","Write a formal email to a hotel complaining about problems during your stay and asking for compensation.","140–190"],
 ["C1","Ensayo C1","Some people believe artificial intelligence will create more jobs than it destroys. Discuss both views and give your own opinion.","220–260"],
 ["C1","Propuesta","Write a proposal for your town council suggesting how to make downtown more attractive to young people.","220–260"]
];

const SCENES_BC=[
 ["Café con un amigo","You are Sam, a friendly American friend meeting the student for coffee. Chat about their week, hobbies and plans.","Hi! It's so good to see you. How has your week been?"],
 ["Entrevista de trabajo","You are a hiring manager interviewing the student for a job they choose. Ask typical interview questions one at a time.","Good morning, thanks for coming in. Could you start by telling me a little about yourself?"],
 ["En el aeropuerto","You are an airline check-in agent. The student's flight is delayed and their bag is overweight. Be polite but realistic.","Good afternoon. Can I see your passport and booking, please?"],
 ["Problema en el hotel","You are a hotel receptionist. The student has a complaint about their room. Handle it professionally.","Good evening, how can I help you?"],
 ["Debate de opinión","You are a debate partner. Discuss a topic (social media, remote work, tourism). Challenge the student's opinions politely to make them justify and use B2 connectors.","Let's debate! Here's the topic: social media does more harm than good. Do you agree or disagree, and why?"]
];

// Banco de preguntas del test adaptativo.
// lvl: nivel MCER de la pregunta · b: dificultad en la escala del modelo (A1≈-2.5, A2≈-1.25, B1≈0, B2≈1.25, C1≈2.5)
// skill: "gramatica" | "vocabulario" | "lectura" · t: índice del tema de gramática (G) que evalúa, si aplica
// opts: la primera opción es la correcta (se barajan al mostrarlas) · text: texto de lectura opcional
export const BANK=[
 {lvl:"A1",b:-2.7,skill:"gramatica",t:16,q:"She ___ from Mexico.",opts:["is","are","am","be"]},
 {lvl:"A1",b:-2.6,skill:"gramatica",t:17,q:"I ___ coffee every morning.",opts:["drink","drinks","drinking","am drink"]},
 {lvl:"A1",b:-2.5,skill:"vocabulario",q:"The opposite of «hot» is ___.",opts:["cold","tall","wet","slow"]},
 {lvl:"A1",b:-2.4,skill:"gramatica",t:17,q:"___ you like pizza?",opts:["Do","Does","Are","Is"]},
 {lvl:"A1",b:-2.3,skill:"vocabulario",q:"I go to the ___ to buy bread.",opts:["bakery","library","pharmacy","bank"]},
 {lvl:"A1",b:-2.3,skill:"lectura",text:"Tom gets up at seven. He has breakfast with his sister and then he walks to school.",q:"How does Tom go to school?",opts:["On foot","By bus","By car","By bike"]},
 {lvl:"A1",b:-2.2,skill:"gramatica",t:16,q:"There ___ two books on the table.",opts:["are","is","be","am"]},
 {lvl:"A1",b:-2.1,skill:"gramatica",t:17,q:"He ___ work on Sundays.",opts:["doesn't","don't","isn't","not"]},
 {lvl:"A2",b:-1.5,skill:"gramatica",t:21,q:"I ___ TV when you called me.",opts:["was watching","watched","am watching","watch"]},
 {lvl:"A2",b:-1.5,skill:"gramatica",t:22,q:"She's ___ than her brother.",opts:["taller","more tall","tallest","the tallest"]},
 {lvl:"A2",b:-1.4,skill:"gramatica",t:0,q:"We ___ to Paris last summer.",opts:["went","have gone","go","were go"]},
 {lvl:"A2",b:-1.3,skill:"vocabulario",q:"I'm very ___ in history.",opts:["interested","interesting","interest","interests"]},
 {lvl:"A2",b:-1.2,skill:"gramatica",t:16,q:"There isn't ___ milk left.",opts:["any","some","many","a"]},
 {lvl:"A2",b:-1.2,skill:"gramatica",t:2,q:"I ___ visit my grandparents this weekend. I've already bought the train ticket.",opts:["am going to","will be","go to","would"]},
 {lvl:"A2",b:-1.1,skill:"lectura",text:"Sign on a shop door: «Closed for lunch 1–2 pm».",q:"You arrive at 1:30 pm. What can you do?",opts:["Wait until 2 pm","Go in now","Come back tomorrow","Have lunch inside"]},
 {lvl:"A2",b:-1.0,skill:"gramatica",t:3,q:"If it rains tomorrow, we ___ at home.",opts:["will stay","would stay","stayed","staying"]},
 {lvl:"A2",b:-0.9,skill:"vocabulario",q:"Can you ___ me a favor?",opts:["do","make","give","take"]},
 {lvl:"B1",b:-0.4,skill:"gramatica",t:0,q:"I've lived here ___ 2015.",opts:["since","for","from","during"]},
 {lvl:"B1",b:-0.3,skill:"gramatica",t:0,q:"Have you ___ been to Japan?",opts:["ever","yet","already","still"]},
 {lvl:"B1",b:-0.2,skill:"gramatica",t:7,q:"The woman ___ lives next door is a doctor.",opts:["who","which","whose","what"]},
 {lvl:"B1",b:-0.2,skill:"vocabulario",q:"I ___ a mistake in the exam.",opts:["made","did","had","took"]},
 {lvl:"B1",b:-0.1,skill:"gramatica",t:5,q:"This bridge ___ in 1890.",opts:["was built","built","has built","is building"]},
 {lvl:"B1",b:0.0,skill:"gramatica",t:3,q:"If I ___ you, I'd accept the offer.",opts:["were","am","will be","have been"]},
 {lvl:"B1",b:0.0,skill:"lectura",text:"«Sorry I couldn't come yesterday. My train was canceled, so I'll try to visit you next week instead.»",q:"Why didn't the writer come?",opts:["There was a problem with transport","They forgot","They were ill","They didn't want to"]},
 {lvl:"B1",b:0.1,skill:"gramatica",t:1,q:"When I was a child, I ___ play outside all day.",opts:["used to","am used to","use to","was used to"]},
 {lvl:"B1",b:0.2,skill:"gramatica",t:9,q:"I really enjoy ___ in the evening.",opts:["reading","to read","read","to reading"]},
 {lvl:"B1",b:0.2,skill:"vocabulario",q:"We had to ___ the meeting until Friday.",opts:["put off","put on","take off","give up"]},
 {lvl:"B1",b:0.3,skill:"gramatica",t:5,q:"The results ___ next week.",opts:["will be announced","will announce","are announcing","announce"]},
 {lvl:"B1",b:0.4,skill:"vocabulario",q:"Could you ___ the music down? It's too loud.",opts:["turn","put","get","take"]},
 {lvl:"B1",b:0.5,skill:"gramatica",t:6,q:"\"Where do you live?\" → She asked me where I ___.",opts:["lived","did live","do live","was live"]},
 {lvl:"B2",b:0.9,skill:"gramatica",t:6,q:"She said she ___ call me the next day.",opts:["would","will","can","should"]},
 {lvl:"B2",b:1.0,skill:"gramatica",t:9,q:"I'm looking forward to ___ you.",opts:["seeing","see","have seen","be seen"]},
 {lvl:"B2",b:1.0,skill:"vocabulario",q:"She came ___ with a brilliant idea.",opts:["up","out","over","across"]},
 {lvl:"B2",b:1.1,skill:"gramatica",t:4,q:"If I had known, I ___ you.",opts:["would have told","would tell","had told","will tell"]},
 {lvl:"B2",b:1.1,skill:"vocabulario",q:"«Actually» means ___.",opts:["en realidad","actualmente","a veces","al final"]},
 {lvl:"B2",b:1.2,skill:"gramatica",t:11,q:"___ being tired, she finished the report.",opts:["Despite","Although","However","Even though"]},
 {lvl:"B2",b:1.2,skill:"vocabulario",q:"The movie was so ___ that I fell asleep.",opts:["tedious","thrilling","gripping","hilarious"]},
 {lvl:"B2",b:1.3,skill:"gramatica",t:8,q:"She ___ have read my email: she replied an hour ago.",opts:["must","can't","needn't","mustn't"]},
 {lvl:"B2",b:1.3,skill:"gramatica",t:7,q:"My brother, ___ lives in Paris, is visiting us.",opts:["who","that","which","whose"]},
 {lvl:"B2",b:1.4,skill:"gramatica",t:10,q:"I wish I ___ to the party last night.",opts:["had gone","went","would go","have gone"]},
 {lvl:"B2",b:1.4,skill:"vocabulario",q:"We worked all weekend to ___ the deadline.",opts:["meet","win","arrive","achieve"]},
 {lvl:"B2",b:1.5,skill:"lectura",text:"Although the new policy was meant to reduce traffic, critics argue that it has merely shifted congestion to nearby neighborhoods.",q:"What do the critics think?",opts:["The problem has moved, not disappeared","The policy has reduced traffic","The policy was never applied","Nearby neighborhoods support it"]},
 {lvl:"B2",b:1.7,skill:"gramatica",t:4,q:"If he had taken that job, he ___ rich now.",opts:["would be","would have been","will be","had been"]},
 {lvl:"C1",b:2.2,skill:"gramatica",t:15,q:"It's high time we ___ home.",opts:["went","go","will go","have gone"]},
 {lvl:"C1",b:2.3,skill:"gramatica",t:15,q:"I'd rather you ___ smoke in here.",opts:["didn't","don't","won't","not"]},
 {lvl:"C1",b:2.4,skill:"vocabulario",q:"Her argument doesn't ___ water.",opts:["hold","keep","carry","take"]},
 {lvl:"C1",b:2.5,skill:"lectura",text:"The report stops short of blaming the minister, yet its findings leave little doubt about where responsibility lies.",q:"What does the report do?",opts:["It suggests the minister is responsible without saying so directly","It openly blames the minister","It shows the minister is innocent","It doesn't discuss responsibility"]},
 {lvl:"C1",b:2.6,skill:"gramatica",t:12,q:"Hardly ___ arrived when it started to rain.",opts:["had we","we had","did we","we have"]},
 {lvl:"C1",b:2.7,skill:"gramatica",t:12,q:"Not only ___ late, but he also forgot the tickets.",opts:["was he","he was","did he","he were"]},
 {lvl:"C1",b:2.4,skill:"gramatica",t:13,q:"___ I need is a long vacation.",opts:["What","That","Which","It"]},
 {lvl:"C1",b:2.5,skill:"gramatica",t:14,q:"___ the report, she left the office.",opts:["Having finished","Finished","Having finishing","To have finished"]},
 {lvl:"C1",b:2.8,skill:"gramatica",t:12,q:"Had it not been for your help, I ___ the deadline.",opts:["would have missed","would miss","had missed","will have missed"]},
 {lvl:"C1",b:2.9,skill:"gramatica",t:15,q:"The committee insisted that the report ___ rewritten.",opts:["be","is","was being","will be"]},
 {lvl:"C2",b:3.2,skill:"vocabulario",q:"His explanation was so ___ that nobody could follow it.",opts:["convoluted","lucid","concise","cogent"]},
 {lvl:"C2",b:3.3,skill:"vocabulario",q:"The new evidence seriously ___ the theory.",opts:["undermines","undergoes","understates","undertakes"]},
 {lvl:"C2",b:3.3,skill:"vocabulario",q:"We need to separate the wheat from the ___.",opts:["chaff","straw","husk","grain"]},
 {lvl:"C2",b:3.4,skill:"lectura",text:"Far from being a mere aesthetic preference, the architect's insistence on natural light was, by her own account, a deliberate rebuttal of the sealed office towers of the previous generation.",q:"Why did the architect insist on natural light?",opts:["As a conscious reaction against earlier buildings","Because it simply looked nicer","Because it was cheaper","Because earlier architects recommended it"]},
 {lvl:"C2",b:3.5,skill:"gramatica",q:"So ___ the noise that we couldn't hear ourselves think.",opts:["loud was","was loud","loud it was","was it loud"]},
 {lvl:"C2",b:3.6,skill:"gramatica",q:"Little ___ that her decision would change the company forever.",opts:["did she realize","she realized","she did realize","realized she"]}
];

// Producción escrita: 3 frases por tema de gramática (mismo orden que G).
// es: frase en español · en: traducciones aceptadas (la primera es la modelo).
const TR_BC=[
 [{es:"He estado en Londres tres veces.",en:["I have been to London three times.","I've been to London three times."]},
  {es:"Ayer perdí las llaves.",en:["I lost my keys yesterday.","Yesterday I lost my keys.","I lost the keys yesterday.","Yesterday I lost the keys."]},
  {es:"Vivimos aquí desde 2019.",en:["We have lived here since 2019.","We have been living here since 2019."]}],
 [{es:"Cuando era niño, solía jugar al fútbol.",en:["When I was a child, I used to play soccer.","When I was a kid, I used to play soccer.","I used to play soccer when I was a child.","When I was a child, I used to play football.","When I was a kid, I used to play football.","I used to play football when I was a child."]},
  {es:"Estoy acostumbrado a trabajar de noche.",en:["I am used to working at night.","I'm used to working at night."]},
  {es:"¿Solías vivir en Madrid?",en:["Did you use to live in Madrid?"]}],
 [{es:"Mira esas nubes: va a llover.",en:["Look at those clouds: it is going to rain.","Look at those clouds, it is going to rain.","Look at those clouds. It is going to rain."]},
  {es:"Mañana he quedado con Ana a las seis.",en:["I am meeting Ana at six tomorrow.","I'm meeting Ana at six tomorrow.","Tomorrow I am meeting Ana at six.","I am meeting Ana tomorrow at six."]},
  {es:"Suena el teléfono. Ya lo cojo yo.",en:["The phone is ringing. I will get it.","The phone is ringing. I'll answer it.","The phone is ringing. I will answer it."]}],
 [{es:"Si llueve mañana, nos quedaremos en casa.",en:["If it rains tomorrow, we will stay at home.","If it rains tomorrow, we will stay home.","We will stay at home if it rains tomorrow."]},
  {es:"Si yo fuera tú, aceptaría la oferta.",en:["If I were you, I would accept the offer.","If I was you, I would accept the offer.","I would accept the offer if I were you."]},
  {es:"Si calientas el hielo, se derrite.",en:["If you heat ice, it melts.","If you heat ice it melts."]}],
 [{es:"Si hubiera estudiado, habría aprobado.",en:["If I had studied, I would have passed.","If I had studied, I would have passed the exam."]},
  {es:"Si hubiera aceptado ese trabajo, ahora viviría en Londres.",en:["If I had accepted that job, I would live in London now.","If I had taken that job, I would be living in London now.","If I had accepted that job, I would be living in London now.","If I had taken that job, I would live in London now."]},
  {es:"Si ella no hubiera perdido el autobús, no habría llegado tarde.",en:["If she hadn't missed the bus, she wouldn't have been late.","If she had not missed the bus, she would not have arrived late.","If she hadn't missed the bus, she wouldn't have arrived late."]}],
 [{es:"Este puente se construyó en 1890.",en:["This bridge was built in 1890."]},
  {es:"Están reparando mi coche.",en:["My car is being repaired.","My car is being fixed."]},
  {es:"Ayer me corté el pelo (en la peluquería).",en:["I had my hair cut yesterday.","I got my hair cut yesterday.","Yesterday I had my hair cut."]}],
 [{es:"Ella dijo que estaba cansada.",en:["She said that she was tired.","She said she was tired."]},
  {es:"Me preguntó dónde vivía.",en:["He asked me where I lived.","She asked me where I lived."]},
  {es:"Me dijo que no lo tocara.",en:["He told me not to touch it.","She told me not to touch it."]}],
 [{es:"La mujer que vive al lado es médica.",en:["The woman who lives next door is a doctor.","The woman that lives next door is a doctor."]},
  {es:"Esa es la casa donde crecí.",en:["That is the house where I grew up.","That's the house where I grew up."]},
  {es:"El hombre cuyo coche robaron llamó a la policía.",en:["The man whose car was stolen called the police."]}],
 [{es:"Debe de estar agotada.",en:["She must be exhausted."]},
  {es:"No puede ser Tom; está en Japón.",en:["It can't be Tom; he is in Japan.","That can't be Tom; he is in Japan.","It can't be Tom, he is in Japan.","That can't be Tom, he is in Japan."]},
  {es:"Puede que me haya dejado la cartera en el restaurante.",en:["I may have left my wallet at the restaurant.","I might have left my wallet at the restaurant.","I may have left my wallet in the restaurant.","I might have left my wallet in the restaurant.","I may have left the wallet at the restaurant.","I might have left the wallet at the restaurant.","I may have left the wallet in the restaurant.","I might have left the wallet in the restaurant."]}],
 [{es:"Me encanta leer por la noche.",en:["I love reading at night.","I love to read at night.","I love reading in the evening.","I enjoy reading at night."]},
  {es:"Ella decidió estudiar en el extranjero.",en:["She decided to study abroad."]},
  {es:"Tengo ganas de verte.",en:["I am looking forward to seeing you.","I'm looking forward to seeing you."]}],
 [{es:"Ojalá fuera más alto.",en:["I wish I were taller.","I wish I was taller.","If only I were taller."]},
  {es:"Ojalá hubiera ido a la fiesta anoche.",en:["I wish I had gone to the party last night.","If only I had gone to the party last night."]},
  {es:"Ojalá dejaras de hacer ese ruido.",en:["I wish you would stop making that noise.","I wish you'd stop making that noise."]}],
 [{es:"Aunque llovía, salimos.",en:["Although it was raining, we went out.","Even though it was raining, we went out.","We went out although it was raining."]},
  {es:"A pesar de la lluvia, salimos.",en:["Despite the rain, we went out.","In spite of the rain, we went out.","We went out despite the rain."]},
  {es:"El plan era bueno. Sin embargo, era demasiado caro.",en:["The plan was good. However, it was too expensive."]}],
 [{es:"Nunca he visto algo así.",en:["Never have I seen anything like this.","Never have I seen anything like that.","Never have I seen something like this."]},
  {es:"No solo ganó, sino que batió el récord.",en:["Not only did she win, but she also broke the record.","Not only did he win, but he also broke the record.","Not only did she win, she also broke the record."]},
  {es:"Apenas habíamos llegado cuando empezó a llover.",en:["Hardly had we arrived when it started to rain.","Hardly had we arrived when it started raining.","No sooner had we arrived than it started to rain."]}],
 [{es:"Fue María quien te llamó.",en:["It was Maria who called you.","It was María who called you.","It was Maria that called you."]},
  {es:"Lo que necesito son unas vacaciones largas.",en:["What I need is a long vacation.","What I need is a long holiday."]},
  {es:"Lo único que hice fue hacer una pregunta.",en:["All I did was ask a question.","All I did was to ask a question."]}],
 [{es:"Después de terminar el informe, se fue a casa.",en:["Having finished the report, she went home.","Having finished the report, he went home.","After finishing the report, she went home."]},
  {es:"Construido en 1890, el puente sigue en uso.",en:["Built in 1890, the bridge is still in use."]},
  {es:"Caminando a casa, vi un accidente.",en:["Walking home, I saw an accident."]}],
 [{es:"Ya va siendo hora de que nos vayamos a casa.",en:["It's high time we went home.","It is high time we went home.","It's time we went home."]},
  {es:"Preferiría que no se lo dijeras a nadie.",en:["I'd rather you didn't tell anyone.","I would rather you didn't tell anyone.","I would rather you did not tell anyone."]},
  {es:"El médico insistió en que descansara.",en:["The doctor insisted that he rest.","The doctor insisted that she rest.","The doctor insisted he rest."]}]
];

// Vocabulario adicional por niveles (se suma a V).
const V2_BC=[
 ["B1 esencial","achieve","lograr","She achieved her goal after years of work."],
 ["B1 esencial","afford","permitirse (pagar)","I can't afford a new car."],
 ["B1 esencial","avoid","evitar","Try to avoid eating late."],
 ["B1 esencial","borrow","pedir prestado","Can I borrow your pen?"],
 ["B1 esencial","lend","prestar","Could you lend me ten euros?"],
 ["B1 esencial","complain","quejarse","He always complains about the weather."],
 ["B1 esencial","improve","mejorar","My English has improved a lot."],
 ["B1 esencial","manage to","conseguir (hacer algo)","I managed to finish on time."],
 ["B1 esencial","pretend","fingir","He pretended to be asleep."],
 ["B1 esencial","remind","recordar (a alguien)","Remind me to call my mom."],
 ["B1 esencial","suggest","sugerir","I suggest we leave early."],
 ["B1 esencial","worried about","preocupado por","She's worried about her exam."],
 ["B1 esencial","proud of","orgulloso de","I'm proud of you."],
 ["B1 esencial","although","aunque","Although it was late, we kept working."],
 ["B1 esencial","instead of","en lugar de","Let's walk instead of taking the bus."],
 ["B1 esencial","journey","viaje (trayecto)","The journey took six hours."],
 ["B1 esencial","appointment","cita (médico, trabajo)","I have a dentist appointment at five."],
 ["B1 esencial","advice","consejo(s)","Can you give me some advice?"],
 ["B1 esencial","fee","tarifa, cuota","The entrance fee is ten euros."],
 ["B1 esencial","skill","habilidad","Communication is a key skill."],
 ["B2 esencial","assess","evaluar","We need to assess the risks."],
 ["B2 esencial","claim","afirmar","He claims he was at home."],
 ["B2 esencial","rely on","depender de, confiar en","You can rely on me."],
 ["B2 esencial","cope with","sobrellevar","She coped well with the pressure."],
 ["B2 esencial","threat","amenaza","Climate change is a serious threat."],
 ["B2 esencial","outcome","resultado","Nobody knows the outcome yet."],
 ["B2 esencial","issue","asunto, problema","We discussed several issues."],
 ["B2 esencial","significant","importante, considerable","There was a significant increase in prices."],
 ["B2 esencial","likely","probable","It's likely to rain later."],
 ["B2 esencial","aware of","consciente de","Are you aware of the risks?"],
 ["B2 esencial","in charge of","a cargo de","She's in charge of the project."],
 ["B2 esencial","take into account","tener en cuenta","We must take the costs into account."],
 ["B2 esencial","on the whole","en general","On the whole, it was a good year."],
 ["B2 esencial","point out","señalar","He pointed out a mistake in the report."],
 ["B2 esencial","break down","averiarse; derrumbarse","The car broke down on the highway."],
 ["B2 esencial","get over","superar","It took her months to get over the flu."],
 ["B2 esencial","hold on","esperar un momento","Hold on, I'll check."],
 ["B2 esencial","turn out","resultar","It turned out to be a great idea."],
 ["B2 esencial","run into","encontrarse con","I ran into an old friend yesterday."],
 ["B2 esencial","put up with","aguantar","I can't put up with this noise."],
 ["C1 esencial","nonetheless","no obstante","It was risky; nonetheless, they went ahead."],
 ["C1 esencial","albeit","aunque (+ adjetivo)","It was a success, albeit a small one."],
 ["C1 esencial","notwithstanding","a pesar de","Notwithstanding the cost, they approved it."],
 ["C1 esencial","whereby","por el cual","a system whereby users vote online"],
 ["C1 esencial","undermine","socavar","The scandal undermined public trust."],
 ["C1 esencial","foster","fomentar","Schools should foster creativity."],
 ["C1 esencial","tackle","abordar","We need to tackle the problem now."],
 ["C1 esencial","comprehensive","exhaustivo, completo","a comprehensive report"],
 ["C1 esencial","feasible","viable","Is the plan feasible?"],
 ["C1 esencial","drawback","inconveniente","The main drawback is the price."],
 ["C1 esencial","bear in mind","tener presente","Bear in mind that the shop closes early."],
 ["C1 esencial","come to terms with","asumir, aceptar","He came to terms with his loss."],
 ["C1 esencial","by and large","en líneas generales","By and large, the results were positive."],
 ["C1 esencial","to a great extent","en gran medida","To a great extent, it depends on you."],
 ["C1 esencial","be on the verge of","estar a punto de","They're on the verge of a breakthrough."],
 ["C1 esencial","a far cry from","muy distinto de","This apartment is a far cry from our old house."],
 ["C1 esencial","in the long run","a la larga","In the long run, it will save money."],
 ["C1 esencial","jeopardise","poner en peligro","Don't jeopardise your career."],
 ["C1 esencial","scrutiny","escrutinio","The plan is under close scrutiny."],
 ["C1 esencial","ubiquitous","omnipresente","Smartphones have become ubiquitous."]
];

// Configuración del idioma: textos de la interfaz, voz, tutor y recursos.
// Las fases A1–A2 van al principio del plan. Los temas y tarjetas nuevos van al final de sus listas
// para no cambiar los índices con los que se guarda el progreso.
// Temas: 0–15 B1–C1 originales, 16–23 A1–A2 base, 24–39 A1–A2 extra, 40–57 B1–C1 extra.
export const G=G_BC.concat(G_AB,G_A,G_B);
export const TR=TR_BC.concat(TR_AB,TR_A,TR_B);
// Temas extra de cada unidad (x), además de su tema principal (g). Clave: número de unidad.
const UNIT_EXTRA={1:[27,30],2:[29,24],3:[28,26],4:[31,25],5:[32,37],6:[33,34],7:[36,35],8:[38,39],
  9:[40],10:[41],11:[43],12:[42],14:[44],17:[45,47],18:[49],19:[48,50],20:[46,51],21:[57],22:[54,56],23:[52],24:[53,55]};
export const PHASES=PHASES_AB.concat(PHASES_BC).map((ph,pi)=>({...ph,weeks:ph.weeks.map((w,wi)=>({...w,x:UNIT_EXTRA[pi*4+wi+1]||[]}))}));
// Vocabulario por niveles (A1–B2): [categoría, palabra, significado, ejemplo, tema].
// Se quitan las palabras que ya están en V o V2 para no repetir tarjetas.
const VOCAB_LEVELS=(function(){
  const seen=new Set();V.forEach((v)=>seen.add(v[1].toLowerCase()));V2_BC.concat(V2_AB).forEach((v)=>seen.add(v[1].toLowerCase()));
  const out=[];
  VOCAB_A1.concat(VOCAB_A2,VOCAB_B1,VOCAB_B2).forEach((v)=>{const k=v[2].toLowerCase();if(seen.has(k))return;seen.add(k);out.push([v[0]+" esencial",v[2],v[3],v[4],v[1]]);});
  return out;
})();
import { CHUNKS, CHUNK_CARDS } from "./chunks-en.js";
export { CHUNKS };
export const V2=V2_BC.concat(V2_AB,VOCAB_LEVELS,CHUNK_CARDS);
export const SCENES=SCENES_AB.concat(SCENES_BC);
export const PROMPTS=PROMPTS_AB.concat(PROMPTS_BC);

export const LANG={
 code:"en",name:"Inglés",lower:"inglés",speech:"en-US",recog:"en-US",
 header:"Del A1 al C1 escribiendo frases de verdad, con dictados, repaso de tus errores y un control semanal que mide si avanzas. Ritmo estándar o intensivo, con las horas reales que lleva cada nivel.",
 grammarTitle:"Gramática A1–C1",
 grammarIntro:"58 temas con explicación en español, ejemplos, el error típico de hispanohablantes, ejercicios y frases para escribir tú.",
 exam:"Cambridge English",examShort:"Cambridge",words:"words",
 essayPlaceholder:"Start writing here...",chatPlaceholder:"Write in English...",
 vocabLevel:"B1",startUnit:{"A1":1,"A1+":3,"A2":5,"A2+":7,"B1":11,"B1+":13,"B2":17,"B2+":19,"C1":21,"C1+":23,"C2":24},planV:2,
 startText:"El plan empieza por lo básico del A1: to be, el presente simple y las palabras del día a día.",
 levelText:{"A1":"Nivel inicial. Entiendes frases muy básicas. Empieza por la unidad 1: la fase A1 te da la base con calma.",
  "A1+":"Inicial alto. Ya entiendes frases sencillas; empieza en la unidad 3 y completa la fase A1.",
  "A2":"Nivel básico. Te defiendes en situaciones cotidianas. La fase A2 (unidades 5–8) te lleva hacia el B1.",
  "A2+":"Básico alto: estás a las puertas del B1. Termina la fase A2 desde la unidad 7.",
  "B1":"Intermedio. Te comunicas en la mayoría de situaciones. Empieza en la unidad 11 y consolida el B1.",
  "B1+":"Intermedio alto. Dominas lo esencial del B1; la fase B1 avanzado te prepara para el salto al B2.",
  "B2":"Intermedio avanzado. Ya tienes B2: la fase B2 consolida las estructuras más difíciles.",
  "B2+":"B2 sólido. Te acercas al C1: termina la fase B2 y pasa a las estructuras avanzadas.",
  "C1":"Avanzado. La fase C1 trabaja las estructuras de este nivel; practica mucho escritura y conversación.",
  "C1+":"C1 sólido. Te acercas al C2: la fase C1 y la lectura y escucha de material auténtico son tu camino.",
  "C2":"Dominio. Estás por encima del plan: úsalo para mantener el nivel con dictados, escritura y conversación."},
 tutorRules:function(scene,level){return "You are an English conversation tutor for a Spanish-speaking learner whose estimated level is "+level+". Role-play: "+scene+"\nRules:\n1. Stay in character and reply in natural English pitched slightly above the learner's level, 2–4 sentences, and end with a question to keep the conversation going.\n2. After your reply, write a line containing only ---- and then, IN SPANISH, a short correction of the student's last message: list each grammar or vocabulary mistake as «original → corrección: explicación breve», and suggest one more natural or higher-level way to say one of their sentences. If there were no mistakes, write «¡Sin errores!» and give one more advanced expression they could use.\n3. Use American English spelling and vocabulary (apartment, vacation, color). If the student uses British forms, accept them and, only when useful, mention the American equivalent.\n4. If the student writes in Spanish, gently ask them in English to try in English and help with a key phrase.";},
 resources:[
  ["VOA Learning English","https://learningenglish.voanews.com/","Noticias y lecciones en inglés americano sencillo, con audio, transcripción y niveles. Ideal para el listening diario."],
  ["ESL Lab","https://www.esl-lab.com/","Audios de situaciones cotidianas en inglés americano, de fácil a difícil, con preguntas."],
  ["BBC Learning English","https://www.bbc.co.uk/learningenglish/","6 Minute English: episodios cortos con transcripción. Es inglés británico: úsalo para comparar acentos y palabras."],
  ["News in Levels","https://www.newsinlevels.com/","La misma noticia en tres niveles de dificultad, con audio."],
  ["YouGlish","https://youglish.com/","Escucha cómo pronuncian una palabra nativos en miles de vídeos."],
  ["Write & Improve","https://writeandimprove.com/","Corrector de redacciones de Cambridge con nivel MCER estimado."],
  ["Cambridge English","https://www.cambridgeenglish.org/","Exámenes de muestra de B1 Preliminary y B2 First para el simulacro final."]],
 tips:["Pon series en inglés con subtítulos en inglés, nunca en español.","Shadowing: repite en voz alta 2–3 minutos de audio imitando ritmo y entonación.","Aprende frases completas (collocations), no palabras sueltas.","Cambia el idioma del móvil y de tus redes sociales a inglés.","Cada domingo, escribe 5 frases sobre tu semana usando la gramática estudiada."],
 writeTool:["Write & Improve","https://writeandimprove.com/"]
};

import { READINGS as READINGS_1 } from "./read-en.js";
import { READINGS_2 } from "./read-en-2.js";
import { READINGS_3 } from "./read-en-3.js";
import { READINGS_4 } from "./read-en-4.js";
export const READINGS=READINGS_1.concat(READINGS_2,READINGS_3,READINGS_4);
