// Contenido del curso: edita aquí temas, preguntas, tarjetas y situaciones.

export const PHASES=[
 {name:"Fase 1 · Base sólida B1",range:"Semanas 1–4",weeks:[
  {t:"Present perfect vs past simple",g:0,tasks:["Estudia el tema y aprueba sus ejercicios (Gramática)","Aprende 15 tarjetas de Phrasal verbs","Escucha 3 episodios de 6 Minute English","Escribe un email informal sobre un viaje (tarea B1)","Habla 10 min: situación «Café con un amigo»"]},
  {t:"Used to / be used to",g:1,tasks:["Estudia el tema y aprueba sus ejercicios","Repasa tarjetas 5 días esta semana","Lee 3 noticias en News in Levels (nivel 2)","Escribe 8 frases sobre tu infancia con used to y would","Shadowing: 3 min de audio, 3 días"]},
  {t:"Formas de futuro",g:2,tasks:["Estudia el tema y aprueba sus ejercicios","Aprende las tarjetas de Collocations","Escucha 3 episodios con transcripción","Escribe tus planes para el próximo año (120 palabras)","Habla 10 min: situación «Entrevista de trabajo»"]},
  {t:"Condicionales 0, 1 y 2",g:3,tasks:["Estudia el tema y aprueba sus ejercicios","Repite el Test de nivel y compara","Mira un episodio de serie con subtítulos en inglés","Escribe una historia corta (tarea B1)","Repaso: vuelve a hacer los ejercicios de las semanas 1–3"]}]},
 {name:"Fase 2 · B1 avanzado",range:"Semanas 5–8",weeks:[
  {t:"Voz pasiva y causativa",g:5,tasks:["Estudia el tema y aprueba sus ejercicios","Aprende las tarjetas de False friends","Lee 3 artículos de LearnEnglish (B1)","Describe cómo se fabrica algo usando la pasiva","Habla 10 min: situación «En el aeropuerto»"]},
  {t:"Oraciones de relativo",g:7,tasks:["Estudia el tema y aprueba sus ejercicios","Repasa tarjetas 5 días esta semana","Escucha 3 episodios sin transcripción, luego con ella","Escribe una reseña de una película (tarea B2)","Shadowing: 3 min de audio, 3 días"]},
  {t:"Gerundio vs infinitivo",g:9,tasks:["Estudia el tema y aprueba sus ejercicios","Aprende las tarjetas de Connectors","Lee 3 noticias en News in Levels (nivel 3)","Escribe sobre tus hobbies (enjoy, avoid, decide, plan...)","Habla 10 min: situación «Debate de opinión»"]},
  {t:"Estilo indirecto",g:6,tasks:["Estudia el tema y aprueba sus ejercicios","Repite el Test de nivel","Mira 2 episodios de serie con subtítulos en inglés","Cuenta en estilo indirecto una conversación real","Repaso: ejercicios de las semanas 5–7"]}]},
 {name:"Fase 3 · Nivel B2",range:"Semanas 9–12",weeks:[
  {t:"Tercer condicional y mixtos",g:4,tasks:["Estudia el tema y aprueba sus ejercicios","Repasa todas las tarjetas en caja 1 y 2","Escucha un podcast de 15 min sin pausas","Escribe sobre una decisión que cambió tu vida","Habla 10 min: situación «Problema en el hotel»"]},
  {t:"Modales de deducción",g:8,tasks:["Estudia el tema y aprueba sus ejercicios","Lee un artículo de LearnEnglish (B2)","Describe fotos especulando (must be, might be...)","Escribe un email formal de queja (tarea B2)","Shadowing: 3 min de audio, 3 días"]},
  {t:"Wish / If only",g:10,tasks:["Estudia el tema y aprueba sus ejercicios","Repasa tarjetas 5 días esta semana","Escucha 3 episodios a velocidad normal","Escribe 6 deseos y arrepentimientos","Habla 10 min: situación «Debate de opinión»"]},
  {t:"Conectores y simulacro",g:11,tasks:["Estudia el tema y aprueba sus ejercicios","Escribe un ensayo de opinión (tarea B2)","Haz un examen de muestra de B2 First","Repite el Test de nivel","Planifica tus próximas 12 semanas"]}]},
 {name:"Fase 4 · Nivel C1",range:"Semanas 13–16",weeks:[
  {t:"Inversión enfática",g:12,tasks:["Estudia el tema y aprueba sus ejercicios","Practica 3 escenas C1 en Frases 3D","Lee un artículo de opinión en inglés (BBC Future, The Guardian)","Reescribe 6 frases tuyas empezando por Never, Rarely o Not only","Habla 15 min: situación «Debate de opinión»"]},
  {t:"Oraciones escindidas (cleft)",g:13,tasks:["Estudia el tema y aprueba sus ejercicios","Repasa las tarjetas en caja 1 y 2","Escucha un podcast de 20 min sin pausas","Escribe un ensayo C1 (220–260 palabras)","Shadowing: 3 min de una charla TED, 3 días"]},
  {t:"Oraciones de participio",g:14,tasks:["Estudia el tema y aprueba sus ejercicios","Practica 3 escenas C1 en Frases 3D","Lee un capítulo de una novela en inglés","Resume una noticia usando 4 oraciones de participio","Habla 15 min: situación «Entrevista de trabajo»"]},
  {t:"Subjuntivo y estructuras formales",g:15,tasks:["Estudia el tema y aprueba sus ejercicios","Repite el Test de nivel","Escribe una propuesta formal (tarea C1)","Haz un examen de muestra de C1 Advanced","Planifica cómo mantener tu nivel"]}]}
];


export const G=[
 {t:"Present perfect vs past simple",l:"B1",rule:"Usa el past simple para acciones terminadas en un momento concreto del pasado (yesterday, in 2010, last week). Usa el present perfect (have/has + participio) para experiencias sin fecha, acciones que continúan hasta hoy (for/since) o resultados que importan ahora.",ex:["I visited Rome in 2019. (fecha concreta)","I have visited Rome twice. (experiencia)","She has worked here since May. (sigue trabajando)"],trap:"Error típico: «I am living here since 2020». En inglés se dice «I have lived / have been living here since 2020».",q:[["I ___ to London three times.",["have been","went","was going"],"Experiencia sin fecha → present perfect."],["She ___ her keys yesterday.",["lost","has lost","have lost"],"«Yesterday» es un momento terminado → past simple."],["We ___ here since 2019.",["have lived","lived","live"],"«Since» + acción que continúa → present perfect."],["___ you ever ___ sushi?",["Have / tried","Did / try","Do / try"],"«Ever» pregunta por experiencias → present perfect."]]},
 {t:"Used to / be used to",l:"B1",rule:"«Used to + verbo» = hábitos o estados del pasado que ya no ocurren (solía). «Be/get used to + -ing» = estar/acostumbrarse a algo. En preguntas y negativas: «did you use to...?», «I didn't use to...».",ex:["I used to play football every day.","I'm used to working at night.","It took me a year to get used to the weather."],trap:"No confundas «I used to work» (solía trabajar) con «I'm used to working» (estoy acostumbrado a trabajar).",q:[["When I was a child, I ___ play outside all day.",["used to","am used to","use to"],"Hábito pasado → used to + infinitivo."],["I'm used to ___ at night now.",["working","work","worked"],"Be used to + -ing."],["Did you ___ live in Madrid?",["use to","used to","using to"],"En preguntas con did: use to (sin -d)."],["It took me months to get used to ___ on the left.",["driving","drive","drove"],"Get used to + -ing."]]},
 {t:"Formas de futuro",l:"B1",rule:"«Will» para decisiones del momento, promesas y predicciones de opinión. «Going to» para planes ya decididos y predicciones con evidencia. Presente continuo para citas fijadas. «Will be + -ing» (future continuous) para algo en curso en un momento futuro.",ex:["The phone's ringing. I'll get it!","Look at those clouds. It's going to rain.","I'm meeting Ana at six tomorrow."],trap:"Para planes no digas «I will go to the gym tomorrow» si ya está decidido: «I'm going to go / I'm going to the gym tomorrow».",q:[["Look at those clouds! It ___ rain.",["is going to","will","rains"],"Predicción con evidencia → going to."],["I ___ Ana at 6 tomorrow; it's in my diary.",["am meeting","meet","will meet"],"Cita fijada → presente continuo."],["The phone's ringing. — I ___ get it!",["'ll","am going to","get"],"Decisión espontánea → will."],["This time next week I ___ on a beach.",["will be lying","will lie","am lying"],"Acción en curso en un momento futuro → future continuous."]]},
 {t:"Condicionales 0, 1 y 2",l:"B1",rule:"Cero: verdades generales (If + presente, presente). Primero: situaciones reales y posibles (If + presente, will + verbo). Segundo: situaciones imaginarias o improbables (If + pasado, would + verbo). Con «be» en el segundo se prefiere «were» para todas las personas.",ex:["If you heat ice, it melts.","If it rains, we'll stay at home.","If I won the lottery, I would travel."],trap:"Nunca pongas «will» o «would» después de «if»: «If I will have time» ✗ → «If I have time» ✓.",q:[["If you heat ice, it ___.",["melts","will melt","would melt"],"Verdad general → condicional cero."],["If it rains tomorrow, we ___ at home.",["will stay","stay","would stay"],"Situación posible → primer condicional."],["If I ___ rich, I would travel the world.",["were","am","will be"],"Imaginario → were."],["I'd call him if I ___ his number.",["knew","know","would know"],"Segundo condicional: if + pasado."]]},
 {t:"Tercer condicional y mixtos",l:"B2",rule:"Tercer condicional: pasado imaginario y sus consecuencias (If + had + participio, would have + participio). Mixto: condición pasada con resultado presente (If + had + participio, would + verbo) o al revés.",ex:["If I had studied, I would have passed.","If I had taken that job, I would be in London now.","If he were more careful, he wouldn't have crashed."],trap:"Error frecuente: «If I would have known...». Lo correcto es «If I had known...».",q:[["If I had studied, I ___ the exam.",["would have passed","would pass","had passed"],"Tercer condicional: would have + participio."],["If she ___ the bus, she wouldn't have been late.",["hadn't missed","didn't miss","wouldn't miss"],"Tercer condicional: if + had + participio."],["If I had taken that job, I ___ in London now.",["would be","would have been","will be"],"Mixto: pasado → resultado ahora."],["If he were more careful, he ___ that accident yesterday.",["wouldn't have had","wouldn't have","didn't have"],"Mixto: carácter presente → resultado pasado."]]},
 {t:"Voz pasiva y causativa",l:"B1",rule:"Pasiva: be (en el tiempo que toque) + participio. Úsala cuando importa la acción más que quién la hace. Causativa: have/get + objeto + participio, para algo que otra persona hace por ti.",ex:["This bridge was built in 1890.","My car is being repaired.","I had my hair cut yesterday."],trap:"«I cut my hair» significa que te lo cortaste tú. Si fuiste a la peluquería: «I had my hair cut».",q:[["This bridge ___ in 1890.",["was built","built","has built"],"Pasado + pasiva → was built."],["The results ___ next week.",["will be announced","will announce","are announcing"],"Futuro pasivo → will be + participio."],["My car ___ at the moment.",["is being repaired","is repairing","repairs"],"Presente continuo pasivo."],["I had my hair ___ yesterday.",["cut","to cut","cutting"],"Causativa: have + objeto + participio."]]},
 {t:"Estilo indirecto",l:"B2",rule:"Para contar lo que alguien dijo, el verbo suele retroceder un tiempo: am → was, will → would, can → could, presente → pasado. En preguntas indirectas no hay inversión ni do/does. Para órdenes: tell + persona + (not) to + verbo.",ex:["\"I'm tired.\" → She said she was tired.","\"Where do you live?\" → He asked where I lived.","\"Don't touch it.\" → He told me not to touch it."],trap:"Con «say» no va la persona directamente: «She said me» ✗ → «She told me» o «She said (to me)» ✓.",q:[["\"I am tired.\" → She said she ___ tired.",["was","is","has been"],"am → was."],["\"I will call you.\" → He said he ___ call me.",["would","will","can"],"will → would."],["\"Where do you live?\" → She asked me where I ___.",["lived","did live","do live"],"Sin auxiliar ni inversión en preguntas indirectas."],["\"Don't touch it.\" → He told me ___ it.",["not to touch","don't touch","to not touching"],"Orden negativa → not to + verbo."]]},
 {t:"Oraciones de relativo",l:"B1",rule:"Who para personas, which para cosas, whose para posesión, where para lugares. En oraciones especificativas puedes usar «that». En explicativas (entre comas) nunca se usa «that».",ex:["The woman who lives next door is a doctor.","That's the house where I grew up.","My brother, who lives in Paris, is visiting."],trap:"No repitas el pronombre: «The man who I saw him» ✗ → «The man (who) I saw» ✓.",q:[["The woman ___ lives next door is a doctor.",["who","which","whose"],"Persona → who."],["That's the house ___ I grew up.",["where","which","who"],"Lugar → where."],["My brother, ___ lives in Paris, is visiting.",["who","that","which"],"Entre comas no se usa that."],["The man ___ car was stolen called the police.",["whose","who","which"],"Posesión → whose."]]},
 {t:"Modales de deducción",l:"B2",rule:"Must = estás casi seguro de que sí. Can't = casi seguro de que no. Might/may/could = es posible. Para el pasado: modal + have + participio (must have left, can't have seen).",ex:["She's been working 12 hours. She must be exhausted.","That can't be Tom; he's in Japan.","I might have left my wallet at the restaurant."],trap:"Lo contrario de «must be» en deducción no es «mustn't be», sino «can't be».",q:[["He isn't answering. He ___ be asleep, I'm not sure.",["might","must","can't"],"Posibilidad → might."],["She's been working 12 hours. She ___ be exhausted.",["must","can't","might not"],"Casi seguro → must."],["That ___ be Tom; he's in Japan this week.",["can't","mustn't","must"],"Imposible → can't."],["I can't find my wallet. I ___ left it at the restaurant.",["may have","must","can have"],"Posibilidad en pasado → may have + participio."]]},
 {t:"Gerundio vs infinitivo",l:"B1",rule:"Algunos verbos van con -ing (enjoy, avoid, mind, finish, suggest) y otros con to + verbo (decide, want, plan, hope, agree). Tras preposición siempre -ing (look forward to seeing). Stop, remember y try cambian de significado.",ex:["I enjoy reading.","She decided to study abroad.","I'm looking forward to seeing you."],trap:"«I stopped smoking» = dejé de fumar. «I stopped to smoke» = me detuve para fumar.",q:[["I really enjoy ___ in the evening.",["reading","to read","read"],"Enjoy + -ing."],["She decided ___ abroad.",["to study","studying","study"],"Decide + to."],["I'm looking forward to ___ you.",["seeing","see","have seen"],"«To» aquí es preposición → -ing."],["On the way home I stopped ___ a coffee.",["to have","having","have"],"Me detuve para tomar → stop + to."]]},
 {t:"Wish / If only",l:"B2",rule:"Deseo sobre el presente: wish + pasado (I wish I were taller). Arrepentimiento del pasado: wish + had + participio. Queja por algo que molesta: wish + would (I wish you would stop).",ex:["I wish I had more time.","I wish I had gone to the party.","I wish you would stop making that noise!"],trap:"No uses «would» para desearte algo a ti mismo: «I wish I would be» ✗ → «I wish I were» ✓.",q:[["I wish I ___ taller.",["were","am","will be"],"Deseo presente → pasado (were)."],["I wish I ___ to the party last night.",["had gone","went","would go"],"Arrepentimiento pasado → had + participio."],["I wish you ___ making that noise!",["would stop","stopped","stop"],"Queja → would."],["If only I ___ more time right now.",["had","have","would have"],"Deseo presente → pasado."]]},
 {t:"Conectores B2",l:"B2",rule:"Although/even though + oración completa. Despite/in spite of + sustantivo o -ing. However/nevertheless empiezan una nueva frase y llevan coma. Whereas/while contrastan dos ideas en la misma frase.",ex:["Although it was raining, we went out.","Despite the rain, we went out.","The plan was good. However, it was too expensive."],trap:"«Despite of» no existe: es «despite» o «in spite of».",q:[["___ it was raining, we went for a walk.",["Although","Despite","However"],"Seguido de oración completa → although."],["___ the rain, we went for a walk.",["Despite","Although","Even though"],"Seguido de sustantivo → despite."],["I like coffee, ___ my sister prefers tea.",["whereas","however","despite"],"Contraste en la misma frase → whereas."],["The plan was good. ___, it was too expensive.",["However","Although","Despite"],"Nueva frase con coma → however."]]},
 {t:"Inversión enfática",l:"C1",rule:"Cuando una frase empieza por una expresión negativa o restrictiva (Never, Rarely, Seldom, Hardly… when, No sooner… than, Not only, Only then, Under no circumstances), el sujeto y el auxiliar se invierten como en una pregunta. Da énfasis y suena formal.",ex:["Never have I seen such a mess.","Hardly had we arrived when it started to rain.","Not only did she win, but she also broke the record."],trap:"«No sooner» va con «than», no con «when»: «No sooner had I left than it rained».",q:[["Never ___ such a beautiful sunset.",["have I seen","I have seen","I saw"],"Never al inicio → inversión: have I seen."],["No sooner had we sat down ___ the phone rang.",["than","when","that"],"No sooner… than."],["Not only ___ late, but he also forgot the tickets.",["was he","he was","did he be"],"Not only + inversión: was he."],["Under no circumstances ___ this door.",["should you open","you should open","you open"],"Expresión negativa al inicio → should you."]]},
 {t:"Oraciones escindidas (cleft)",l:"C1",rule:"Sirven para destacar una parte de la frase. «It is/was + elemento + that/who…» resalta quién o qué. «What + sujeto + verbo + is/was…» resalta la acción o la cosa. «All I want is…» significa «lo único que quiero es…».",ex:["It was Maria who called you.","What I need is a long holiday.","All I did was ask a question."],trap:"No repitas «it»: «What I need it is a holiday» ✗ → «What I need is a holiday» ✓.",q:[["___ was my brother who broke the window.",["It","He","What"],"Cleft con It was… who."],["What I need ___ a good rest.",["is","it is","are"],"What I need is…"],["All I did ___ ask a question.",["was","did","is to"],"All I did was + infinitivo sin to."],["It wasn't until midnight ___ she arrived.",["that","when","than"],"It wasn't until… that."]]},
 {t:"Oraciones de participio",l:"C1",rule:"Sustituyen a una oración subordinada y hacen el texto más conciso. -ing para acciones activas o simultáneas, «having + participio» para una acción anterior, y el participio pasado para un sentido pasivo. El sujeto debe ser el mismo en las dos partes.",ex:["Walking home, I saw an accident.","Having finished the report, she went home.","Built in 1890, the bridge is still in use."],trap:"«Walking home, the rain started» ✗: quien camina no es la lluvia. Di «Walking home, I got caught in the rain».",q:[["___ the report, she went home.",["Having finished","Finished","Having finishing"],"Acción anterior → having + participio."],["___ in 1890, the bridge is still in use.",["Built","Building","Having built"],"Sentido pasivo → participio pasado."],["___ down the street, I met an old friend.",["Walking","Walked","Having walk"],"Acción simultánea → -ing."],["Not ___ what to say, he stayed silent.",["knowing","known","to know"],"Negativa: Not + -ing."]]},
 {t:"Subjuntivo y estructuras formales",l:"C1",rule:"«It's (high) time + sujeto + pasado» = ya va siendo hora. «I'd rather + sujeto + pasado» = preferiría que. Tras suggest, insist, recommend o demand + that se usa la forma base del verbo (subjuntivo). «As if/as though + pasado» para algo irreal.",ex:["It's high time we left.","I'd rather you didn't smoke here.","The doctor insisted that he rest."],trap:"«I suggest you to go» ✗ → «I suggest (that) you go» ✓.",q:[["It's high time we ___ home.",["went","go","will go"],"It's high time + pasado."],["I'd rather you ___ tell anyone.",["didn't","don't","won't"],"I'd rather + sujeto + pasado."],["The doctor recommended that she ___ more.",["rest","rests","to rest"],"Subjuntivo: forma base sin -s."],["He talks as if he ___ the boss.",["were","is being","be"],"As if + pasado irreal: were."]]}
];

export const V=[
 ["Phrasal verbs","give up","rendirse; dejar (un hábito)","Don't give up — you're almost there."],
 ["Phrasal verbs","look forward to","tener ganas de","I'm looking forward to the holidays."],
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

export const PROMPTS=[
 ["B1","Email informal","Write an email to a friend about a trip you took recently. Say where you went, what you did and what you enjoyed most.","100–120"],
 ["B1","Historia","Write a story that begins: «When I opened the door, I couldn't believe my eyes.»","100–120"],
 ["B2","Ensayo de opinión","«Working from home is better than working in an office.» Do you agree? Give reasons and examples.","140–190"],
 ["B2","Reseña","Write a review of a series or film you have watched recently for an English-language website.","140–190"],
 ["B2","Email formal","Write a formal email to a hotel complaining about problems during your stay and asking for compensation.","140–190"],
 ["C1","Ensayo C1","Some people believe artificial intelligence will create more jobs than it destroys. Discuss both views and give your own opinion.","220–260"],
 ["C1","Propuesta","Write a proposal for your town council suggesting how to make the town centre more attractive to young people.","220–260"]
];

export const SCENES=[
 ["Café con un amigo","You are Sam, a friendly British friend meeting the student for coffee. Chat about their week, hobbies and plans.","Hi! It's so good to see you. How has your week been?"],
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
 {lvl:"A1",b:-2.7,skill:"gramatica",q:"She ___ from Mexico.",opts:["is","are","am","be"]},
 {lvl:"A1",b:-2.6,skill:"gramatica",q:"I ___ coffee every morning.",opts:["drink","drinks","drinking","am drink"]},
 {lvl:"A1",b:-2.5,skill:"vocabulario",q:"The opposite of «hot» is ___.",opts:["cold","tall","wet","slow"]},
 {lvl:"A1",b:-2.4,skill:"gramatica",q:"___ you like pizza?",opts:["Do","Does","Are","Is"]},
 {lvl:"A1",b:-2.3,skill:"vocabulario",q:"I go to the ___ to buy bread.",opts:["bakery","library","pharmacy","bank"]},
 {lvl:"A1",b:-2.3,skill:"lectura",text:"Tom gets up at seven. He has breakfast with his sister and then he walks to school.",q:"How does Tom go to school?",opts:["On foot","By bus","By car","By bike"]},
 {lvl:"A1",b:-2.2,skill:"gramatica",q:"There ___ two books on the table.",opts:["are","is","be","am"]},
 {lvl:"A1",b:-2.1,skill:"gramatica",q:"He ___ work on Sundays.",opts:["doesn't","don't","isn't","not"]},
 {lvl:"A2",b:-1.5,skill:"gramatica",q:"I ___ TV when you called me.",opts:["was watching","watched","am watching","watch"]},
 {lvl:"A2",b:-1.5,skill:"gramatica",q:"She's ___ than her brother.",opts:["taller","more tall","tallest","the tallest"]},
 {lvl:"A2",b:-1.4,skill:"gramatica",t:0,q:"We ___ to Paris last summer.",opts:["went","have gone","go","were go"]},
 {lvl:"A2",b:-1.3,skill:"vocabulario",q:"I'm very ___ in history.",opts:["interested","interesting","interest","interests"]},
 {lvl:"A2",b:-1.2,skill:"gramatica",q:"There isn't ___ milk left.",opts:["any","some","many","a"]},
 {lvl:"A2",b:-1.2,skill:"gramatica",t:2,q:"I ___ visit my grandparents this weekend. I've already bought the train ticket.",opts:["am going to","will be","go to","would"]},
 {lvl:"A2",b:-1.1,skill:"lectura",text:"Sign on a shop door: «Closed for lunch 1–2 pm».",q:"You arrive at 1:30 pm. What can you do?",opts:["Wait until 2 pm","Go in now","Come back tomorrow","Have lunch inside"]},
 {lvl:"A2",b:-1.0,skill:"gramatica",t:3,q:"If it rains tomorrow, we ___ at home.",opts:["will stay","would stay","stayed","staying"]},
 {lvl:"A2",b:-0.9,skill:"vocabulario",q:"Can you ___ me a favour?",opts:["do","make","give","take"]},
 {lvl:"B1",b:-0.4,skill:"gramatica",t:0,q:"I've lived here ___ 2015.",opts:["since","for","from","during"]},
 {lvl:"B1",b:-0.3,skill:"gramatica",t:0,q:"Have you ___ been to Japan?",opts:["ever","yet","already","still"]},
 {lvl:"B1",b:-0.2,skill:"gramatica",t:7,q:"The woman ___ lives next door is a doctor.",opts:["who","which","whose","what"]},
 {lvl:"B1",b:-0.2,skill:"vocabulario",q:"I ___ a mistake in the exam.",opts:["made","did","had","took"]},
 {lvl:"B1",b:-0.1,skill:"gramatica",t:5,q:"This bridge ___ in 1890.",opts:["was built","built","has built","is building"]},
 {lvl:"B1",b:0.0,skill:"gramatica",t:3,q:"If I ___ you, I'd accept the offer.",opts:["were","am","will be","have been"]},
 {lvl:"B1",b:0.0,skill:"lectura",text:"«Sorry I couldn't come yesterday. My train was cancelled, so I'll try to visit you next week instead.»",q:"Why didn't the writer come?",opts:["There was a problem with transport","They forgot","They were ill","They didn't want to"]},
 {lvl:"B1",b:0.1,skill:"gramatica",t:1,q:"When I was a child, I ___ play outside all day.",opts:["used to","am used to","use to","was used to"]},
 {lvl:"B1",b:0.2,skill:"gramatica",t:9,q:"I really enjoy ___ in the evening.",opts:["reading","to read","read","to reading"]},
 {lvl:"B1",b:0.2,skill:"vocabulario",q:"We had to ___ the meeting until Friday.",opts:["put off","put on","take off","give up"]},
 {lvl:"B1",b:0.3,skill:"gramatica",t:5,q:"The results ___ next week.",opts:["will be announced","will announce","are announcing","announce"]},
 {lvl:"B1",b:0.4,skill:"vocabulario",q:"Could you ___ the music down? It's too loud.",opts:["turn","put","get","take"]},
 {lvl:"B1",b:0.5,skill:"gramatica",t:6,q:"\"Where do you live?\" → She asked me where I ___.",opts:["lived","did live","do live","was live"]},
 {lvl:"B2",b:0.9,skill:"gramatica",t:6,q:"She said she ___ call me the next day.",opts:["would","will","can","shall"]},
 {lvl:"B2",b:1.0,skill:"gramatica",t:9,q:"I'm looking forward to ___ you.",opts:["seeing","see","have seen","be seen"]},
 {lvl:"B2",b:1.0,skill:"vocabulario",q:"She came ___ with a brilliant idea.",opts:["up","out","over","across"]},
 {lvl:"B2",b:1.1,skill:"gramatica",t:4,q:"If I had known, I ___ you.",opts:["would have told","would tell","had told","will tell"]},
 {lvl:"B2",b:1.1,skill:"vocabulario",q:"«Actually» means ___.",opts:["en realidad","actualmente","a veces","al final"]},
 {lvl:"B2",b:1.2,skill:"gramatica",t:11,q:"___ being tired, she finished the report.",opts:["Despite","Although","However","Even though"]},
 {lvl:"B2",b:1.2,skill:"vocabulario",q:"The film was so ___ that I fell asleep.",opts:["tedious","thrilling","gripping","hilarious"]},
 {lvl:"B2",b:1.3,skill:"gramatica",t:8,q:"She ___ have read my email: she replied an hour ago.",opts:["must","can't","needn't","mustn't"]},
 {lvl:"B2",b:1.3,skill:"gramatica",t:7,q:"My brother, ___ lives in Paris, is visiting us.",opts:["who","that","which","whose"]},
 {lvl:"B2",b:1.4,skill:"gramatica",t:10,q:"I wish I ___ to the party last night.",opts:["had gone","went","would go","have gone"]},
 {lvl:"B2",b:1.4,skill:"vocabulario",q:"We worked all weekend to ___ the deadline.",opts:["meet","win","arrive","achieve"]},
 {lvl:"B2",b:1.5,skill:"lectura",text:"Although the new policy was meant to reduce traffic, critics argue that it has merely shifted congestion to nearby neighbourhoods.",q:"What do the critics think?",opts:["The problem has moved, not disappeared","The policy has reduced traffic","The policy was never applied","Nearby neighbourhoods support it"]},
 {lvl:"B2",b:1.7,skill:"gramatica",t:4,q:"If he had taken that job, he ___ rich now.",opts:["would be","would have been","will be","had been"]},
 {lvl:"C1",b:2.2,skill:"gramatica",t:15,q:"It's high time we ___ home.",opts:["went","go","will go","have gone"]},
 {lvl:"C1",b:2.3,skill:"gramatica",t:15,q:"I'd rather you ___ smoke in here.",opts:["didn't","don't","won't","not"]},
 {lvl:"C1",b:2.4,skill:"vocabulario",q:"Her argument doesn't ___ water.",opts:["hold","keep","carry","take"]},
 {lvl:"C1",b:2.5,skill:"lectura",text:"The report stops short of blaming the minister, yet its findings leave little doubt about where responsibility lies.",q:"What does the report do?",opts:["It suggests the minister is responsible without saying so directly","It openly blames the minister","It shows the minister is innocent","It doesn't discuss responsibility"]},
 {lvl:"C1",b:2.6,skill:"gramatica",t:12,q:"Hardly ___ arrived when it started to rain.",opts:["had we","we had","did we","we have"]},
 {lvl:"C1",b:2.7,skill:"gramatica",t:12,q:"Not only ___ late, but he also forgot the tickets.",opts:["was he","he was","did he","he were"]},
 {lvl:"C1",b:2.4,skill:"gramatica",t:13,q:"___ I need is a long holiday.",opts:["What","That","Which","It"]},
 {lvl:"C1",b:2.5,skill:"gramatica",t:14,q:"___ the report, she left the office.",opts:["Having finished","Finished","Having finishing","To have finished"]},
 {lvl:"C1",b:2.8,skill:"gramatica",t:12,q:"Had it not been for your help, I ___ the deadline.",opts:["would have missed","would miss","had missed","will have missed"]},
 {lvl:"C1",b:2.9,skill:"gramatica",t:15,q:"The committee insisted that the report ___ rewritten.",opts:["be","is","was being","will be"]},
 {lvl:"C2",b:3.2,skill:"vocabulario",q:"His explanation was so ___ that nobody could follow it.",opts:["convoluted","lucid","concise","cogent"]},
 {lvl:"C2",b:3.3,skill:"vocabulario",q:"The new evidence seriously ___ the theory.",opts:["undermines","undergoes","understates","undertakes"]},
 {lvl:"C2",b:3.3,skill:"vocabulario",q:"We need to separate the wheat from the ___.",opts:["chaff","straw","husk","grain"]},
 {lvl:"C2",b:3.4,skill:"lectura",text:"Far from being a mere aesthetic preference, the architect's insistence on natural light was, by her own account, a deliberate rebuttal of the sealed office towers of the previous generation.",q:"Why did the architect insist on natural light?",opts:["As a conscious reaction against earlier buildings","Because it simply looked nicer","Because it was cheaper","Because earlier architects recommended it"]},
 {lvl:"C2",b:3.5,skill:"gramatica",q:"So ___ the noise that we couldn't hear ourselves think.",opts:["loud was","was loud","loud it was","was it loud"]},
 {lvl:"C2",b:3.6,skill:"gramatica",q:"Little ___ that her decision would change the company forever.",opts:["did she realise","she realised","she did realise","realised she"]}
];
