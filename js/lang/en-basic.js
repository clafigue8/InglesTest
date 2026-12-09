// Inglés A1–A2: fase inicial del plan, temas de gramática, frases, tarjetas, situaciones y redacciones.
// Inglés americano. El orden de los temas sigue la progresión habitual de los cursos de nivel básico.
// en.js lo combina con el contenido B1–C1: los temas y tarjetas se añaden al final para no mover
// los índices que ya usa el progreso guardado; las fases van al principio del plan.

export const PHASES_AB=[
 {name:"Fase 1 · Primeros pasos A1",range:"Unidades 1–4",weeks:[
  {t:"To be, there is/are y artículos",g:16,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Aprende las tarjetas de A1 esencial","Lee la lectura «My new apartment» (Práctica → Lectura)","Escribe 6 frases sobre ti y tu casa (I am…, There is…)","Habla 10 min: situación «Presentarte (A1)»"]},
  {t:"Presente simple y frecuencia",g:17,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa tarjetas 5 días esta semana","Haz 3 dictados de nivel A1 (Práctica)","Escribe tu rutina diaria con always, usually y never","Escucha 2 audios fáciles de ESL Lab"]},
  {t:"Pronombres y posesivos",g:18,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa las tarjetas de A1 esencial","Lee 2 lecturas de nivel A1 (Práctica → Lectura)","Describe a tu familia en 8 frases (my, his, her, their)","Habla 10 min: situación «Presentarte (A1)»"]},
  {t:"Preposiciones de tiempo y lugar",g:19,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Haz el control semanal (Práctica)","Escribe cómo llegar de tu casa a una tienda (next to, across from, turn left)","Habla 10 min: situación «Pedir direcciones (A1–A2)»","Repaso: vuelve a hacer los ejercicios de las unidades 1–3"]}]},
 {name:"Fase 2 · Hacia el A2",range:"Unidades 5–8",weeks:[
  {t:"Presente continuo vs presente simple",g:20,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Aprende las tarjetas de A2 esencial","Escucha 3 audios de VOA Learning English (nivel principiante)","Describe una foto: qué está haciendo cada persona","Habla 10 min: situación «Comprar ropa (A2)»"]},
  {t:"Pasado simple y pasado continuo",g:21,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa tarjetas 5 días esta semana","Haz 3 dictados de nivel A2 (Práctica)","Escribe sobre tu último fin de semana (tarea A2)","Habla 10 min: situación «En el restaurante (A2)»"]},
  {t:"Comparativos y superlativos",g:22,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Repasa las tarjetas de A2 esencial","Lee 2 lecturas de nivel A2 (Práctica → Lectura)","Compara dos ciudades que conozcas en 8 frases","Habla 10 min: situación «Check-in en el hotel (A2)»"]},
  {t:"Modales: can, should, have to",g:23,tasks:["Estudia el tema, aprueba sus ejercicios y escribe sus frases","Haz el control semanal (Práctica)","Escribe 6 consejos para un estudiante nuevo (should, have to, don't have to)","Habla 10 min: situación «Llamada telefónica (A2)»","Repaso: vuelve a hacer los ejercicios de las unidades 5–7"]}]}
];

export const G_AB=[
 {t:"To be, there is/are y artículos",l:"A1",rule:"«To be» es ser y estar: I am, you/we/they are, he/she/it is. La negativa lleva not (isn't, aren't) y la pregunta invierte el orden (Are you…?). «There is» + singular y «there are» + plural significan «hay». Artículos: «a» antes de sonido de consonante (a book, a university), «an» antes de sonido de vocal (an apple, an hour), «the» para algo concreto o ya mencionado. «Some» en afirmativas; «any» en negativas y preguntas.",ex:["I'm a teacher and she's a nurse.","There is a bank next to the park.","There aren't any eggs in the fridge."],trap:"En inglés el sujeto no se omite y la profesión lleva artículo: «Is doctor» ✗ → «She is a doctor» ✓. La edad va con to be: «I have 20 years» ✗ → «I am 20 (years old)» ✓.",q:[["My brother ___ 25 years old.",["is","has","have"],"La edad se dice con to be."],["There ___ three people in the room.",["are","is","be"],"Plural → there are."],["She's ___ engineer.",["an","a","the"],"«Engineer» empieza por sonido de vocal → an."],["Do you have ___ questions?",["any","some","a"],"En preguntas → any."]]},
 {t:"Presente simple y frecuencia",l:"A1",rule:"Sirve para rutinas, hábitos y verdades: I/you/we/they work; he/she/it works (se añade -s o -es: watches, goes, studies). La negativa y la pregunta llevan do/does y el verbo sin -s: She doesn't work. Does she work? Los adverbios de frecuencia (always, usually, often, sometimes, never) van antes del verbo principal, pero después de to be. Para preguntar: What, Where, When, Who, Why, How + do/does.",ex:["She works in a hospital.","I usually get up at seven.","Where does your sister live?"],trap:"La -s va una sola vez: «Does she works?» ✗ → «Does she work?» ✓. Y no la olvides con he/she/it: «He play tennis» ✗ → «He plays tennis» ✓.",q:[["My father ___ the newspaper every morning.",["reads","read","is read"],"He/she/it → verbo + s."],["___ your brother like coffee?",["Does","Do","Is"],"Pregunta con he/she/it → does."],["Which sentence is correct?",["She is never late.","She never is late.","Never she is late."],"Con to be, el adverbio va después: is never."],["We ___ on Sundays.",["don't work","doesn't work","not work"],"Con we → don't."]]},
 {t:"Pronombres y posesivos",l:"A1",rule:"Pronombres de sujeto (I, you, he, she, it, we, they) antes del verbo; de objeto (me, you, him, her, it, us, them) después del verbo o de una preposición. Los adjetivos posesivos (my, your, his, her, its, our, their) van con un sustantivo; los pronombres posesivos (mine, yours, his, hers, ours, theirs) lo sustituyen. Para decir de quién es algo: Ana's car. Ojo: there (allí), their (su, de ellos) y they're (they are) suenan igual.",ex:["This is my book. That one is yours.","I called her, but she didn't answer.","They're at their grandmother's house over there."],trap:"His y her dependen del dueño, no de la cosa: «Ana is with his brother» ✗ → «Ana is with her brother» ✓.",q:[["Maria loves ___ job.",["her","his","their"],"La dueña es Maria → her."],["Can you help ___?",["me","I","my"],"Después del verbo → pronombre de objeto."],["Is this pen ___?",["yours","your","you"],"Sin sustantivo detrás → pronombre posesivo."],["___ going to the movies tonight.",["They're","Their","There"],"They are → they're."]]},
 {t:"Preposiciones de tiempo y lugar",l:"A1",rule:"Tiempo: at + horas y momentos (at 7, at night, at noon); on + días y fechas (on Monday, on May 5, on the weekend); in + meses, años, estaciones y partes del día (in July, in 2020, in the morning). Lugar: in = dentro (in the box, in Lima); on = sobre una superficie (on the table, on the wall); at = un punto o sitio (at the door, at work, at home). Otras útiles: next to, between, in front of, behind, across from, under.",ex:["The class starts at 9 on Monday.","My birthday is in October.","The bank is across from the supermarket."],trap:"En español todo es «en»; en inglés no: «in Monday» ✗ → «on Monday» ✓; «in the night» ✗ → «at night» ✓.",q:[["The meeting is ___ Friday.",["on","in","at"],"Días → on."],["I was born ___ 1998.",["in","on","at"],"Años → in."],["She isn't ___ home right now.",["at","in","on"],"Se dice at home."],["The cat is sleeping ___ the bed.",["on","at","between"],"Sobre una superficie → on."]]},
 {t:"Presente continuo vs presente simple",l:"A2",rule:"El presente continuo (am/is/are + -ing) es para lo que pasa ahora o en esta temporada (I'm studying a lot this month) y para planes ya fijados (I'm meeting Ana tomorrow). El presente simple es para rutinas y verdades. Los verbos de estado (like, love, want, know, need, understand, believe) casi nunca van en continuo.",ex:["Look! It's snowing.","I usually walk to work, but today I'm taking the bus.","I know the answer."],trap:"No uses continuo con verbos de estado: «I'm wanting a coffee» ✗ → «I want a coffee» ✓. Y no olvides to be: «I studying» ✗ → «I'm studying» ✓.",q:[["Be quiet! The baby ___.",["is sleeping","sleeps","sleep"],"Ocurre ahora → presente continuo."],["She ___ to the gym three times a week.",["goes","is going","go"],"Rutina → presente simple."],["I ___ what you mean.",["understand","am understanding","understanding"],"Verbo de estado → presente simple."],["What ___ you doing right now?",["are","do","is"],"Continuo: are you doing."]]},
 {t:"Pasado simple y pasado continuo",l:"A2",rule:"El pasado simple es para acciones terminadas. Los verbos regulares añaden -ed (worked, studied, stopped) y los irregulares hay que aprenderlos (go → went, have → had, see → saw). La negativa y la pregunta llevan did y el verbo en infinitivo: I didn't go. Did you see it? El pasado continuo (was/were + -ing) describe una acción en curso en el pasado; a menudo otra acción la interrumpe (when + pasado simple).",ex:["We went to the beach last weekend.","Did you call your mom yesterday?","I was cooking when the phone rang."],trap:"Después de did, el verbo no va en pasado: «Did you went?» ✗ → «Did you go?» ✓; «I didn't saw» ✗ → «I didn't see» ✓.",q:[["She ___ to Mexico last year.",["traveled","travels","has traveled"],"«Last year» → pasado simple."],["I didn't ___ the movie.",["like","liked","likes"],"Tras didn't → infinitivo."],["They ___ dinner when I arrived.",["were having","had","are having"],"Acción en curso interrumpida → pasado continuo."],["___ you see the game last night?",["Did","Were","Do"],"Pregunta en pasado simple → did."]]},
 {t:"Comparativos y superlativos",l:"A2",rule:"Adjetivos cortos: -er y the -est (tall → taller → the tallest; big → bigger; easy → easier). Adjetivos largos: more y the most (expensive → more expensive → the most expensive). Irregulares: good → better → the best; bad → worse → the worst; far → farther → the farthest. Para comparar se usa than; para la igualdad, as … as.",ex:["My sister is taller than me.","This is the most beautiful beach in Mexico.","The movie wasn't as good as the book."],trap:"No mezcles las dos formas: «more bigger» ✗ → «bigger» ✓. Y es «than», no «that»: «older that me» ✗ → «older than me» ✓.",q:[["This phone is ___ than mine.",["cheaper","more cheap","cheapest"],"Adjetivo corto → -er."],["It's the ___ day of the year.",["hottest","most hot","hotter"],"Superlativo de adjetivo corto → the -est (se dobla la t)."],["Her English is ___ than mine.",["better","gooder","more good"],"Good → better."],["Is Lima as big ___ São Paulo?",["as","than","that"],"Igualdad: as … as."]]},
 {t:"Modales: can, should, have to",l:"A2",rule:"Can = poder o saber hacer algo (I can swim) y pedir permiso (Can I open the window?). Should = dar un consejo (You should sleep more). Have to = obligación (normas, trabajo); must es más fuerte y formal, y se ve mucho en normas escritas. Don't have to = no hace falta. Can't o must not = está prohibido. Después de un modal, el verbo va sin to y sin -s.",ex:["She can speak three languages.","You should see a doctor.","You don't have to wear a suit, but you can't wear shorts."],trap:"Después de can, must y should no va «to» ni -s: «She can to swim» ✗ → «She can swim» ✓. Y «don't have to» no es una prohibición: significa que no hace falta.",q:[["You look tired. You ___ go to bed early.",["should","must to","can to"],"Consejo → should."],["I ___ wear a uniform at work. It's the rule.",["have to","should","can"],"Obligación por una norma → have to."],["It's Sunday. You ___ get up early.",["don't have to","must not","can't"],"No hace falta → don't have to."],["___ I use your phone, please?",["Can","Must","Should"],"Pedir permiso → can."]]}
];

const TR_RAW=[
 [{es:"Mi hermana tiene treinta años.",en:["My sister is thirty years old.","My sister is thirty.","My sister is 30 years old.","My sister is 30."]},
  {es:"Hay un banco cerca de mi casa.",en:["There is a bank near my house.","There is a bank near my home.","There is a bank close to my house."]},
  {es:"No hay leche en el refrigerador.",en:["There isn't any milk in the fridge.","There is no milk in the fridge.","There isn't any milk in the refrigerator.","There is no milk in the refrigerator."]},
  {es:"Ella es enfermera.",en:["She is a nurse."]}],
 [{es:"Mi padre trabaja en un hospital.",en:["My father works in a hospital.","My dad works in a hospital.","My father works at a hospital.","My dad works at a hospital."]},
  {es:"¿Dónde vive tu hermano?",en:["Where does your brother live?"]},
  {es:"Normalmente me levanto a las siete.",en:["I usually get up at seven.","I usually get up at 7.","I normally get up at seven.","I normally get up at 7.","I usually wake up at seven.","I usually wake up at 7."]},
  {es:"Ella no habla francés.",en:["She doesn't speak French."]}],
 [{es:"Este libro es mío.",en:["This book is mine."]},
  {es:"Ana vive con su hermano.",en:["Ana lives with her brother."]},
  {es:"Los llamé, pero no contestaron.",en:["I called them, but they didn't answer.","I called them but they didn't answer.","I phoned them, but they didn't answer."]},
  {es:"Este es el carro de mi papá.",en:["This is my dad's car.","This is my father's car."]}],
 [{es:"La clase empieza a las nueve el lunes.",en:["The class starts at nine on Monday.","The class starts at 9 on Monday.","Class starts at nine on Monday.","Class starts at 9 on Monday.","The class begins at nine on Monday.","The class begins at 9 on Monday."]},
  {es:"Mi cumpleaños es en octubre.",en:["My birthday is in October."]},
  {es:"El banco está enfrente del supermercado.",en:["The bank is across from the supermarket.","The bank is opposite the supermarket.","The bank is in front of the supermarket.","The bank is across the street from the supermarket."]}],
 [{es:"Mira, está lloviendo.",en:["Look, it's raining.","Look! It's raining."]},
  {es:"Este mes estoy estudiando mucho.",en:["I'm studying a lot this month.","This month I'm studying a lot."]},
  {es:"No entiendo la pregunta.",en:["I don't understand the question."]},
  {es:"¿Qué estás haciendo?",en:["What are you doing?"]}],
 [{es:"Fuimos a la playa el fin de semana pasado.",en:["We went to the beach last weekend.","Last weekend we went to the beach."]},
  {es:"¿Viste el partido anoche?",en:["Did you see the game last night?","Did you watch the game last night?","Did you see the match last night?","Did you watch the match last night?"]},
  {es:"Estaba cocinando cuando sonó el teléfono.",en:["I was cooking when the phone rang."]},
  {es:"No me gustó la película.",en:["I didn't like the movie.","I didn't like the film."]}],
 [{es:"Mi hermana es más alta que yo.",en:["My sister is taller than me.","My sister is taller than I am."]},
  {es:"Es la ciudad más bonita del país.",en:["It's the most beautiful city in the country.","It's the prettiest city in the country."]},
  {es:"La película no fue tan buena como el libro.",en:["The movie wasn't as good as the book.","The film wasn't as good as the book."]}],
 [{es:"Deberías dormir más.",en:["You should sleep more.","You should get more sleep."]},
  {es:"Tengo que trabajar el sábado.",en:["I have to work on Saturday.","I have to work Saturday.","I have to work this Saturday."]},
  {es:"¿Puedo abrir la ventana?",en:["Can I open the window?","May I open the window?","Could I open the window?"]},
  {es:"No hace falta que vengas.",en:["You don't have to come."]}]
];

// Acepta «There is» y «There's», «It is» e «It's», etc. (el corrector no desarrolla 's porque es ambiguo).
const IS_RE=/\b(there|it|she|he|that|what|who|where)( is|'s)\b/i;
export function withIs(answers){
  const out=[];
  for(const a of answers){out.push(a);const m=a.match(IS_RE);if(m)out.push(a.replace(IS_RE,(x,w,v)=>w+(v===" is"?"'s":" is")));}
  return out.filter((x,i)=>out.indexOf(x)===i);
}
export const TR_AB=TR_RAW.map((list)=>list.map((t)=>({es:t.es,en:withIs(t.en)})));

export const V2_AB=[
 ["A1 esencial","breakfast","desayuno","I have breakfast at seven."],
 ["A1 esencial","grocery store","tienda de comestibles, súper","I buy fruit at the grocery store."],
 ["A1 esencial","apartment","departamento, piso","Our apartment has two bedrooms."],
 ["A1 esencial","downtown","el centro (de la ciudad)","The museum is downtown."],
 ["A1 esencial","neighbor","vecino, vecina","My neighbor has a big dog."],
 ["A1 esencial","pants","pantalones","These pants are too long."],
 ["A1 esencial","shirt","camisa","He's wearing a white shirt."],
 ["A1 esencial","shoes","zapatos","I need new shoes."],
 ["A1 esencial","cousin","primo, prima","My cousin lives in Chicago."],
 ["A1 esencial","husband / wife","esposo / esposa","Her husband is a chef."],
 ["A1 esencial","tall / short","alto / bajo","My brother is tall, but I'm short."],
 ["A1 esencial","hungry","con hambre","I'm hungry. Let's eat!"],
 ["A1 esencial","thirsty","con sed","Can I have some water? I'm thirsty."],
 ["A1 esencial","sunny","soleado","It's sunny today."],
 ["A1 esencial","have a cold","estar resfriado","I can't go to work. I have a cold."],
 ["A1 esencial","check","la cuenta (en un restaurante)","Can we have the check, please?"],
 ["A1 esencial","cash","efectivo","Do you take cash?"],
 ["A1 esencial","turn left / right","girar a la izquierda / derecha","Turn left at the bank."],
 ["A1 esencial","straight ahead","todo recto","Go straight ahead for two blocks."],
 ["A1 esencial","block","cuadra, manzana","The pharmacy is two blocks away."],
 ["A2 esencial","get along with","llevarse bien con","I get along with my coworkers."],
 ["A2 esencial","coworker","compañero de trabajo","My coworker helped me with the report."],
 ["A2 esencial","appointment","cita (médico, trabajo)","I have a doctor's appointment on Friday."],
 ["A2 esencial","reservation","reserva","I'd like to make a reservation for two."],
 ["A2 esencial","check out","dejar el hotel","We have to check out at noon."],
 ["A2 esencial","try on","probarse (ropa)","Can I try on this jacket?"],
 ["A2 esencial","size","talla","Do you have this in a smaller size?"],
 ["A2 esencial","on sale","en oferta","These shoes are on sale."],
 ["A2 esencial","receipt","recibo, ticket","Keep the receipt in case you want to return it."],
 ["A2 esencial","ATM","cajero automático","Is there an ATM near here?"],
 ["A2 esencial","withdraw","sacar (dinero)","I need to withdraw some cash."],
 ["A2 esencial","to go","para llevar","Can I get a coffee to go?"],
 ["A2 esencial","tip","propina; consejo","In the US, people usually leave a 15–20% tip."],
 ["A2 esencial","leave a message","dejar un mensaje","Can I leave a message for Mr. Lee?"],
 ["A2 esencial","hang up","colgar (el teléfono)","Don't hang up! I'm still here."],
 ["A2 esencial","curly / straight hair","pelo rizado / liso","She has long, curly hair."],
 ["A2 esencial","friendly","simpático, amable","Our new neighbors are very friendly."],
 ["A2 esencial","boring / bored","aburrido (que aburre / que se aburre)","The class was boring, so I was bored."],
 ["A2 esencial","weather forecast","pronóstico del tiempo","The weather forecast says it will rain."],
 ["A2 esencial","fall","otoño (en EE. UU.)","The leaves turn red in the fall."]
];

export const SCENES_AB=[
 ["Presentarte (A1)","You are Alex, a friendly classmate on the first day of an English course. Keep your English very simple (A1–A2): short sentences and common words. Ask the student's name, where they are from, their job or studies and their hobbies.","Hi! I'm Alex. What's your name?"],
 ["Pedir direcciones (A1–A2)","You are a local person in a US city. The student is lost and asks for directions to a place they choose. Use simple English and direction words (turn left, go straight, across from, next to).","Hi there! You look a little lost. Can I help you?"],
 ["Llamada telefónica (A2)","You are a receptionist at a dentist's office in the US. The student calls to make, change or cancel an appointment. Ask them to spell their name. Use simple, clear English.","Good morning, Bright Smile Dental. How can I help you?"],
 ["En el banco (A2)","You are a bank teller in the US. The student wants to open an account, change money or has a problem with the ATM. Use simple English and ask for an ID.","Hi, welcome to First City Bank. What can I do for you today?"],
 ["En el restaurante (A2)","You are a server at a casual American restaurant. Take the student's order (drinks, main dish, sides, dessert), answer questions about the menu and bring the check at the end. Use simple English.","Hi, welcome! My name's Jamie and I'll be your server today. Can I start you off with something to drink?"],
 ["Comprar ropa (A2)","You are a salesperson in a clothing store. Help the student find clothes, sizes and colors, let them try things on and handle a return if they ask. Use simple English.","Hi! Are you looking for anything in particular today?"],
 ["Check-in en el hotel (A2)","You are a hotel front desk clerk in the US. The student is checking in. Ask for their name, ID and reservation, and explain breakfast hours and the Wi-Fi. Use simple English.","Good evening, welcome to the Parkview Hotel. Do you have a reservation?"]
];

export const PROMPTS_AB=[
 ["A1","Presentarte","Write a short message to a new pen pal. Say your name, your age, where you live, who is in your family and what you like.","40–60"],
 ["A2","Mi rutina","Write about a normal day in your life: what time you get up, what you do during the day and what you do in the evening.","60–80"],
 ["A2","Fin de semana","Write an email to a friend about what you did last weekend. Where did you go? Who were you with? Did you have fun?","70–90"]
];
