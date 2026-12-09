// French course (A1 → B2) for English speakers. Same format as lang/fr.js, with explanations,
// translations and typical mistakes written for English speakers. Test questions, writing tasks
// and conversation scenes are in French, so they are shared with lang/fr.js.
import * as FR from "./fr.js";

export const BANK = FR.BANK;
export const PROMPTS = FR.PROMPTS.map((p) => [p[0], ({ "Presentación": "Introduce yourself", "Email a un amigo": "Email to a friend", "Recuerdo": "A memory", "Carta de opinión": "Opinion letter", "Experiencia": "An experience", "Ensayo argumentativo": "Argumentative essay", "Carta formal": "Formal letter" })[p[1]] || p[1], p[2], p[3]]);
export const SCENES = FR.SCENES.map((s, i) => [["Coffee with a friend", "At the bakery", "Asking for directions", "Job interview", "Opinion debate"][i], s[1].replace("Spanish", "English"), s[2]]);
export const CATS = ["Todas", "Expressions", "Verbes pronominaux", "Faux amis", "Connecteurs"];

export const PHASES=[
 {name:"Phase 1 · A1 foundations",range:"Units 1–4",weeks:[
  {t:"The present: être, avoir and -er verbs",g:0,tasks:["Study the topic and pass its exercises (Grammar)","Learn the A1 essentials cards","Watch 2 TV5MONDE Apprendre videos (A1 level)","Introduce yourself in writing: name, age, city and likes (60 words)","Talk for 10 min: «Coffee with a friend» situation"]},
  {t:"Articles and the partitive",g:1,tasks:["Study the topic, pass its exercises and write its sentences","Review flashcards 5 days this week","Write your shopping list using du, de la, des","Do 3 A1 dictations (Practice)","Talk for 10 min: «At the bakery» situation"]},
  {t:"Negation and questions",g:2,tasks:["Study the topic, pass its exercises and write its sentences","Learn the Expressions cards","Watch 2 TV5MONDE Apprendre videos (A1 level)","Write 8 questions you'd ask someone you've just met","Shadowing: 3 min of audio, 3 days"]},
  {t:"The passé composé",g:3,tasks:["Study the topic, pass its exercises and write its sentences","Do the weekly check and compare","Describe your weekend in 8 sentences","Listen to 1 episode of Journal en français facile (RFI)","Review: redo the exercises from units 1–3"]}]},
 {name:"Phase 2 · A2 level",range:"Units 5–8",weeks:[
  {t:"Imparfait vs passé composé",g:4,tasks:["Study the topic, pass its exercises and write its sentences","Learn the A2 essentials cards","Write a childhood memory (100 words)","Do 3 A2 dictations (Practice)","Talk for 10 min: «Asking for directions» situation"]},
  {t:"The future",g:5,tasks:["Study the topic, pass its exercises and write its sentences","Review flashcards 5 days this week","Listen to 2 episodes of Journal en français facile","Write your plans for your next holiday (100 words)","Shadowing: 3 min of audio, 3 days"]},
  {t:"Object pronouns",g:6,tasks:["Study the topic, pass its exercises and write its sentences","Learn the Verbes pronominaux cards","Read 3 short TV5MONDE texts (A2 level)","Rewrite 8 sentences replacing the objects with pronouns","Talk for 10 min: «Coffee with a friend» situation"]},
  {t:"The pronouns y and en",g:7,tasks:["Study the topic, pass its exercises and write its sentences","Do the weekly check (Practice)","Write an email inviting a friend to your city (DELF A2 task)","Watch a French series episode with French subtitles","Review: exercises from units 5–7"]}]},
 {name:"Phase 3 · B1 level",range:"Units 9–12",weeks:[
  {t:"Relative pronouns",g:8,tasks:["Study the topic, pass its exercises and write its sentences","Learn the B1 essentials cards","Listen to 1 InnerFrench episode","Describe someone important to you using qui, que, où and dont","Talk for 10 min: «Job interview» situation"]},
  {t:"Conditional and hypotheses",g:9,tasks:["Study the topic, pass its exercises and write its sentences","Review flashcards 5 days this week","Write what you would do if you won the lottery (120 words)","Do 3 B1 dictations (Practice)","Shadowing: 3 min of audio, 3 days"]},
  {t:"The present subjunctive",g:10,tasks:["Study the topic, pass its exercises and write its sentences","Learn the Faux amis cards","Read 2 articles from Journal en français facile","Write 8 pieces of advice with il faut que and je veux que","Talk for 10 min: «Opinion debate» situation"]},
  {t:"Reported speech",g:11,tasks:["Study the topic, pass its exercises and write its sentences","Do the weekly check (Practice)","Report a real conversation in indirect speech","Do a DELF B1 sample exam","Review: exercises from units 9–11"]}]},
 {name:"Phase 4 · B2 level",range:"Units 13–16",weeks:[
  {t:"Pluperfect and past conditional",g:12,tasks:["Study the topic, pass its exercises and write its sentences","Learn the B2 essentials cards","Write about a decision that changed your life","Listen to a 15-min podcast without pausing","Talk for 15 min: «Opinion debate» situation"]},
  {t:"The passive voice",g:13,tasks:["Study the topic, pass its exercises and write its sentences","Read an article from Le Monde or Franceinfo","Summarise a news story using 4 passive sentences","Do 3 B2 dictations (Practice)","Shadowing: 3 min of audio, 3 days"]},
  {t:"Connectors of concession and cause",g:14,tasks:["Study the topic, pass its exercises and write its sentences","Learn the Connecteurs cards","Write an opinion essay (DELF B2 task, 250 words)","Listen to a debate on France Culture","Talk for 15 min: «Job interview» situation"]},
  {t:"Gerund and emphasis",g:15,tasks:["Study the topic, pass its exercises and write its sentences","Do the weekly check (Practice)","Write a formal complaint letter (DELF B2 task)","Do a DELF B2 sample exam","Plan how to keep going towards C1"]}]}
];

// Grammar: same exercises as the French course (they're in French); explanations in English.
const EXPL=[
 ["The present: être, avoir and -er verbs","«Être» (to be) and «avoir» (to have) are irregular and very common: je suis, tu es, il est, nous sommes, vous êtes, ils sont · j'ai, tu as, il a, nous avons, vous avez, ils ont. Regular -er verbs (parler, aimer, habiter) follow one pattern: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. French has one present tense for «I speak», «I am speaking» and «I do speak».","Typical mistake: «Je suis 20 ans» (I am 20). In French, age uses avoir: «J'ai 20 ans». The same goes for hunger, thirst, cold and fear: «J'ai faim», «J'ai froid».",["Profession or identity → être.","Age is expressed with avoir.","Nous → -ons ending.","Ils → -ent ending (silent)."]],
 ["Articles and the partitive","Definite: le, la, l', les. Indefinite: un, une, des (French needs «des» where English uses nothing or «some»). For uncountable amounts use the partitive: du (masculine), de la (feminine), de l' (before a vowel), des — it's the «some» English often leaves out. After a negation, un/une/des/du/de la become «de» (or «d'»). With verbs of liking (aimer, adorer, détester) use the definite article.","Typical mistake: dropping the article as in English («Je mange pain», «J'aime pommes»). French nouns almost always need one: «Je mange du pain», «J'aime les pommes». And after a negation: «pas de», not «pas du».",["Eau starts with a vowel → de l'.","After a negation → de.","With verbs of liking → definite article.","Indefinite plural → des."]],
 ["Negation and questions","Negation wraps around the verb: ne + verb + pas (ne → n' before a vowel). Others: ne… jamais (never), ne… plus (no longer), ne… rien (nothing), ne… personne (nobody). There are three ways to ask: rising intonation («Tu viens ?»), «est-ce que» («Est-ce que tu viens ?») or inversion, more formal («Viens-tu ?»). French has no «do/does» auxiliary.","Typical mistake: «Je ne pas comprends» or translating «do»: «Fais-tu parles ?». The verb goes between ne and pas: «Je ne comprends pas»; questions just use est-ce que or intonation: «Est-ce que tu parles… ?».",["Before a vowel ne → n'; the verb goes in between.","Yes/no question → est-ce que.","No longer → ne… plus.","Inversion: conjugated verb + hyphen + subject."]],
 ["The passé composé","Used for completed actions in the past («I ate» and «I have eaten»). Formed with avoir or être in the present + past participle. Most verbs use avoir: j'ai mangé, j'ai fini, j'ai pris. Verbs of movement and change of state (aller, venir, partir, arriver, naître, mourir, rester, tomber…) and all reflexive verbs use être, and then the participle agrees with the subject: elle est allée, ils sont partis.","Typical mistake: «J'ai allé» or «Elle est allé». Aller takes être and agrees: «Je suis allé(e)», «Elle est allée». Also: «I went» is not «j'allais» when it's a single completed event.",["Aller → être, agreeing with nous (plural).","Manger → avoir + participle in -é.","Naître → être + feminine agreement.","Lire → avoir, irregular participle lu."]],
 ["Imparfait vs passé composé","The imparfait (je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient) sets the scene: habits, descriptions and actions in progress — think «used to» and «was …-ing». The passé composé tells the events that move the story forward. «Il pleuvait quand je suis sorti» = it was raining when I went out.","Typical mistake: using the passé composé for descriptions or states («Il a été grand et il a eu les yeux bleus»). To describe the past: «Il était grand et il avait les yeux bleus».",["Past habit («used to») → imparfait.","One-off event → passé composé.","Background of the scene → imparfait.","Interrupting action → passé composé."]],
 ["The future","Futur proche (aller + infinitive) for near or decided plans, like «going to»: je vais partir. Futur simple for predictions, promises and further plans: infinitive + -ai, -as, -a, -ons, -ez, -ont (je parlerai). Common irregulars: être → je serai, avoir → j'aurai, aller → j'irai, faire → je ferai, pouvoir → je pourrai, venir → je viendrai. After «quand» use the future when the meaning is future.","Typical mistake: «Quand tu arrives, je t'appellerai», copying English «when you arrive». In French, if the action is in the future, it's future too: «Quand tu arriveras».",["Near plan → futur proche (aller + infinitive).","Être in the future → serai.","Quand + future meaning → future.","Faire in the future → fer- + -ont."]],
 ["Object pronouns","Direct object: me, te, le, la, nous, vous, les. Indirect object (à + person): me, te, lui, nous, vous, leur. Unlike English, they go before the conjugated verb (je le vois = I see him) or before the infinitive (je vais le voir). In the passé composé they go before the auxiliary: je l'ai vu. In positive commands they go after: regarde-le.","Typical mistake: putting the pronoun after the verb as in English («Je vois le», «J'ai vu la»). In French it goes before: «Je le vois», «Je l'ai vue». And parler à takes lui/leur: «Je lui parle».",["Voir + feminine direct object → la.","Parler à + people in the plural → leur.","Plural direct object before the auxiliary → les.","Before the infinitive; te → t' before a vowel."]],
 ["The pronouns y and en","«Y» replaces a place (à Paris, en France, chez moi) or «à + thing» (penser à quelque chose) — roughly «there» or «about it». «En» replaces «de + thing» (parler de, avoir besoin de) and quantities with the partitive or a number (du pain, trois enfants) — roughly «some», «any» or «of it/them». They go before the verb like other pronouns: j'y vais, j'en veux deux.","Typical mistake: leaving them out because English often does («Oui, je vais», «J'ai deux»). French needs them: «Oui, j'y vais», «J'en ai deux».",["Place with à → y.","Quantity → en.","Penser à + thing → y.","Parler de + thing → en."]],
 ["Relative pronouns","«Qui» is the subject of the verb that follows (la femme qui parle). «Que» is the direct object (le livre que je lis). «Où» is for place or time (la ville où je suis né, le jour où…). «Dont» replaces a complement with «de» (le film dont je t'ai parlé, une amie dont le père est médecin).","Typical mistake: leaving out the relative pronoun as English does («the book I'm reading» → «le livre je lis»). French always needs it: «le livre que je lis». And «the film I told you about» is «le film dont je t'ai parlé».",["It's the subject of «joue» → qui.","Direct object of «portes» → que.","Place → où.","Être fier de → dont."]],
 ["Conditional and hypotheses","The conditionnel présent = future stem + imparfait endings: je voudrais, tu pourrais, il serait (English «would»). It's used for polite requests, advice and hypotheses. Unreal present: «si + imparfait, conditionnel»: si j'avais le temps, je voyagerais. Possible condition: «si + présent, futur»: si tu viens, on ira au cinéma.","Typical mistake: putting «would» after «si» («Si j'aurais le temps…»). Never use the conditional after this «si»: «Si j'avais le temps».",["Si + imparfait in the condition.","Possible condition: si + present → future.","Polite request → conditionnel.","Advice → conditionnel."]],
 ["The present subjunctive","Formed from the «ils» present stem + -e, -es, -e, -ions, -iez, -ent (qu'ils parlent → que je parle). Irregulars: être (que je sois), avoir (que j'aie), faire (que je fasse), aller (que j'aille), pouvoir (que je puisse), savoir (que je sache). Used after expressions of necessity (il faut que), wanting (je veux que, j'aimerais que), emotion (je suis content que) and doubt (je doute que), when the subject changes.","Typical mistake: copying the English structure «I want you to come» → «Je veux te venir». French uses que + subjunctive: «Je veux que tu viennes». But «espérer que» takes the indicative: «J'espère que tu viendras».",["Il faut que + subjunctive of être.","Vouloir que + subjunctive.","Espérer que → indicative (future).","Il est important que + subjunctive."]],
 ["Reported speech","To report what someone says: dire que + clause. If the reporting verb is in the past, tenses shift back: présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel. Questions change: est-ce que → si, qu'est-ce que → ce que, qu'est-ce qui → ce qui. Commands: dire de + infinitive. Unlike English, «que» can never be left out.","Typical mistake: dropping «que» as in «he said he was tired» → «Il a dit il était fatigué». French needs it: «Il a dit qu'il était fatigué». And «what» in indirect questions is «ce que»: «Dis-moi ce que tu veux».",["Past reporting verb: présent → imparfait.","Yes/no question → si.","Qu'est-ce que → ce que.","Command → dire de + infinitive."]],
 ["Pluperfect and past conditional","The plus-que-parfait (avoir/être in the imparfait + participle: j'avais fini, elle était partie) = «had done», an action before another past action. The conditionnel passé (avoir/être in the conditional + participle: j'aurais aimé, nous serions venus) = «would have done». Unreal past: «si + plus-que-parfait, conditionnel passé».","Typical mistake: «Si j'aurais su…», copying «if I would have known». The correct form is «Si j'avais su, je serais venu».",["Si + plus-que-parfait.","Earlier action + partir → être in the imparfait.","Regret → conditionnel passé.","Unreal past consequence → conditionnel passé."]],
 ["The passive voice","Formed with être (in whatever tense) + past participle, which agrees with the subject. The agent is introduced with «par» (or «de» with verbs of feeling or state: être aimé de). French uses the passive much less than English: it often prefers «on» (on a construit ce pont) or a reflexive form (ça se vend bien).","Typical mistake: overusing the passive as in English and forgetting agreement («La maison a été construit»). The participle agrees: «La maison a été construite» — or simply «On a construit la maison».",["Past passive + feminine agreement.","Present passive, masculine plural.","Future passive.","Unknown agent → on (instead of the passive)."]],
 ["Connectors of concession and cause","Concession: bien que / quoique + subjunctive (bien qu'il soit tard), malgré + noun (malgré la pluie), pourtant / cependant to introduce an opposing idea, alors que / tandis que to contrast two facts. Cause: parce que (neutral answer), puisque (known cause), comme (at the start of the sentence), grâce à (positive cause), à cause de (negative cause).","Typical mistake: «bien que» + indicative, or «malgré que». Bien que takes the subjunctive; malgré takes a noun. And «because of» something bad is «à cause de», not «grâce à».",["Concession + subjunctive → bien que.","With a noun → malgré.","Negative cause → à cause de.","Obvious cause → puisque."]],
 ["Gerund and emphasis","Gerund: en + present participle (nous stem + -ant: en parlant, en faisant). It shows simultaneity or manner, with the same subject: il chante en cuisinant («while cooking»). English «-ing» is often not a gerund in French: «I like reading» = «J'aime lire». Emphasis: «C'est… qui» highlights the subject, «C'est… que» highlights another element, «Ce qui / ce que…, c'est…» introduces the idea.","Typical mistake: translating every «-ing» with -ant («J'aime lisant») or «C'est moi que l'ai fait». Use the infinitive after verbs (J'aime lire), and «qui» when highlighting the subject: «C'est moi qui l'ai fait».",["Gerund: en + present participle.","Highlighting the subject → qui.","Direct object of aimer → ce que.","Highlighting a complement → c'est… que."]]
];
const EX_EN=[
 ["Je suis mexicaine et j'habite à Lyon. (I'm Mexican and I live in Lyon.)","Nous avons deux enfants. (We have two children.)","Vous parlez espagnol ? (Do you speak Spanish?)"],
 ["Je mange du pain et de la confiture. (some bread and jam)","Il y a des livres sur la table.","Je n'ai pas de voiture. (I don't have a car.)"],
 ["Je ne comprends pas.","Elle ne fume plus. (She no longer smokes.)","Est-ce que vous avez des questions ?"],
 ["Hier, j'ai regardé un film.","Elle est arrivée à huit heures.","Nous nous sommes levés tôt."],
 ["Quand j'étais petit, je jouais au foot. (I used to play)","Il faisait beau, alors nous sommes allés à la plage.","Je dormais quand le téléphone a sonné. (I was sleeping when…)"],
 ["Ce soir, je vais cuisiner.","Demain, il fera beau.","Quand tu arriveras, je t'appellerai."],
 ["Tu connais Marc ? Oui, je le connais.","J'écris à mes parents. Je leur écris.","Ce livre ? Je l'ai déjà lu."],
 ["Tu vas à Paris ? Oui, j'y vais demain.","Tu veux du café ? Oui, j'en veux.","Elle a des enfants ? Oui, elle en a trois."],
 ["C'est l'homme qui habite à côté.","Voici le film que j'ai vu hier. (the film I saw)","C'est la ville où j'ai grandi."],
 ["Je voudrais un café, s'il vous plaît.","Si j'étais riche, j'achèterais une maison.","Tu devrais te reposer."],
 ["Il faut que tu fasses tes devoirs.","Je veux que vous soyez à l'heure. (I want you to be on time.)","Je suis content que tu sois là."],
 ["Il dit qu'il est fatigué.","Elle m'a dit qu'elle viendrait.","Il m'a demandé si j'avais faim."],
 ["Quand je suis arrivé, le film avait commencé.","Si j'avais su, je serais venu.","J'aurais aimé te voir."],
 ["Ce pont a été construit en 1890.","La réunion sera annulée.","Le prix est décerné par un jury."],
 ["Bien qu'il soit fatigué, il continue.","Malgré la pluie, nous sommes sortis.","Comme il faisait froid, je suis resté chez moi."],
 ["Elle écoute de la musique en travaillant.","C'est Marie qui a gagné.","Ce que j'aime, c'est voyager."]
];
export const G = FR.G.map((g, i) => ({
  t: EXPL[i][0], l: g.l, rule: EXPL[i][1], ex: EX_EN[i], trap: EXPL[i][2],
  q: g.q.map((q, j) => [q[0], q[1], EXPL[i][3][j]])
}));

// Sentences to write: English prompt → accepted French answers (field «en» kept for compatibility).
const PROMPT_EN=[
 ["I'm twenty and I'm a student.","We live in Madrid.","Do you speak French?"],
 ["I eat bread and cheese.","I don't have a car.","I love chocolate."],
 ["I don't understand.","I no longer smoke.","Are you hungry?"],
 ["Yesterday I saw a film.","She arrived at eight o'clock.","We went to the market."],
 ["When I was a child, I used to play football.","It was raining when I went out.","I was sleeping when the phone rang."],
 ["Tonight I'm going to cook.","Tomorrow the weather will be nice.","I'll call you when I arrive."],
 ["Do you know Marc? Yes, I know him.","I write to my parents every week.","I've already read it."],
 ["I'm going there tomorrow.","I have two (of them).","I think about it every day."],
 ["He's the man who lives next door.","It's the city where I grew up.","It's the film I told you about."],
 ["I'd like a coffee, please.","If I were rich, I would travel the world.","You should rest."],
 ["You have to do your homework.","I want you to come with me.","I'm happy that you're here."],
 ["He said he was tired.","He asked me if I was hungry.","Tell me what you want."],
 ["If I had known, I would have come.","When I arrived, the film had started.","I would have liked to see you."],
 ["This bridge was built in 1890.","The meeting will be cancelled.","Someone stole my bike."],
 ["Although he's tired, he keeps working.","Despite the rain, we went out.","As it was cold, I stayed at home."],
 ["She listens to music while working.","It was me who did it.","What I like is travelling."]
];
export const TR = FR.TR.map((list, i) => list.map((t, j) => ({ es: PROMPT_EN[i][j], en: t.en })));

export const V = FR.V.map((v) => [v[0], v[1], ({
  "avoir besoin de":"to need","avoir envie de":"to feel like, to want","avoir l'air":"to look, to seem","faire la queue":"to queue, to wait in line","il y a":"there is/are; ago",
  "être en train de":"to be in the middle of doing","venir de":"to have just (done)","avoir du mal à":"to struggle to","ça vaut la peine":"it's worth it","faire exprès":"to do on purpose",
  "au fur et à mesure":"gradually, as you go","tant pis":"too bad, never mind","se lever":"to get up","se souvenir de":"to remember","s'occuper de":"to take care of",
  "se rendre compte":"to realise","se débrouiller":"to manage, to get by","s'habituer à":"to get used to","se tromper":"to make a mistake, to get wrong","s'inquiéter":"to worry",
  "se dépêcher":"to hurry","s'en aller":"to leave, to go away","se mettre à":"to start (doing)","se passer de":"to do without","la librairie":"bookshop (not library!)",
  "la bibliothèque":"library","rester":"to stay (not to rest)","la salade":"lettuce; salad","sale":"dirty (not sale)","le bureau":"office; desk","la carte":"map; card; menu",
  "la lettre":"letter","embrasser":"to kiss; to hug (not to embarrass)","enceinte":"pregnant","large":"wide (not large)","long":"long","pourtant":"yet, however",
  "donc":"so, therefore","d'ailleurs":"besides; by the way","en revanche":"on the other hand","grâce à":"thanks to","à cause de":"because of","alors que":"whereas, while",
  "dès que":"as soon as","afin de":"in order to","en effet":"indeed","toutefois":"however, nevertheless","au lieu de":"instead of"
})[v[1]] || v[2], v[3]]);
V.forEach((v) => { if (v[2] === undefined) throw new Error(v[1]); });
// Extra false friends that only trick English speakers.
V.push(["Faux amis","actuellement","currently (not actually)","Actuellement, je travaille à Paris."],
  ["Faux amis","assister à","to attend (not to assist)","J'ai assisté à la réunion."],
  ["Faux amis","la monnaie","change, coins (not money)","Vous avez de la monnaie ?"],
  ["Faux amis","sensible","sensitive (not sensible)","C'est un sujet sensible."],
  ["Faux amis","la chance","luck (not chance)","Bonne chance pour ton examen !"],
  ["Faux amis","coin","corner (not coin)","Il y a une boulangerie au coin de la rue."]);

const EN_V2={
 "bonjour":"hello, good morning","merci":"thank you","la maison":"house, home","manger":"to eat","boire":"to drink","le travail":"work, job","aujourd'hui":"today","demain":"tomorrow",
 "l'ami":"friend","la famille":"family","cher":"expensive; dear","beaucoup":"a lot, very much","il faut":"you have to, one must","l'heure":"time; hour","la gare":"train station",
 "le rendez-vous":"appointment, date","louer":"to rent","le loyer":"rent","la réunion":"meeting","attendre":"to wait (for)","chercher":"to look for","le quartier":"neighbourhood",
 "les vacances":"holidays, vacation","déjà":"already","encore":"still; again","malade":"ill, sick","l'ordinateur":"computer","le métier":"job, profession","pendant":"during, for",
 "ensuite":"then, next","réussir":"to succeed; to pass (an exam)","se plaindre":"to complain","le comportement":"behaviour","l'entreprise":"company, business","le chômage":"unemployment",
 "éviter":"to avoid","la santé":"health","s'engager":"to commit; to get involved","le défi":"challenge","atteindre":"to reach, to achieve","le quotidien":"daily life","il s'agit de":"it's about",
 "davantage":"more","au moins":"at least","le témoin":"witness","néanmoins":"nevertheless","susciter":"to arouse, to give rise to","l'enjeu":"what's at stake","mettre en œuvre":"to implement",
 "la croissance":"growth","le bilan":"assessment, review","soulever":"to raise (an issue)","en matière de":"in terms of, regarding","s'avérer":"to turn out (to be)","la démarche":"procedure; approach",
 "à l'égard de":"towards, regarding","le recul":"decline; hindsight","envisager":"to consider, to plan","freiner":"to slow down, to curb","d'autant plus que":"all the more so as"
};
export const V2 = FR.V2.map((v) => [v[0].replace("esencial", "essentials"), v[1], EN_V2[v[1]], v[3]]);
V2.forEach((v) => { if (!v[2]) throw new Error(v[1]); });

export const LANG={
 code:"fe",name:"French",lower:"French",speech:"fr-FR",recog:"fr-FR",
 learner:"angloparlante",explainIn:"inglés",
 header:"From A1 to B2 by writing real sentences, with dictations, mistake review and a weekly check that measures your progress.",
 grammarTitle:"Grammar A1–B2",
 grammarIntro:"16 topics explained in English, with examples, the typical English speaker's mistake, exercises and sentences to write yourself.",
 exam:"DELF y DALF",examShort:"DELF",words:"mots",
 essayPlaceholder:"Commence à écrire ici...",chatPlaceholder:"Écris en français...",
 vocabLevel:"A1",startUnit:FR.LANG.startUnit,planV:1,
 startText:"The plan starts with the basics: the present tense, articles and your first sentences.",
 levelText:{"A1":"Beginner. You understand very basic words and phrases. Start at unit 1 and spend time on the flashcards and dictations.",
  "A1+":"High beginner. You know the very basics: review the present tense and move on to the passé composé.",
  "A2":"Elementary. You can manage everyday situations. Phase 2 will take you towards B1.",
  "A2+":"High elementary: you're close to B1. Consolidate the past tenses and pronouns.",
  "B1":"Intermediate. You can communicate in most situations. Phase 3 covers relatives, the conditional and the subjunctive.",
  "B1+":"Upper intermediate. You've got the B1 essentials; finish phase 3 and get ready for B2.",
  "B2":"Upper intermediate. You're at B2: phase 4 consolidates the hardest structures.",
  "B2+":"Solid B2. You're approaching C1: finish phase 4 and read and listen to lots of authentic material.",
  "C1":"Advanced. You're beyond the plan: use it for review and practise writing and conversation.",
  "C1+":"Solid C1. Keep your level up with the press, podcasts and conversation.",
  "C2":"Mastery. Use the site to maintain your level with dictations, writing and conversation."},
 tutorRules:function(scene,level){return "You are a French conversation tutor for an English-speaking learner whose estimated level is "+level+". Role-play: "+scene+"\nRules:\n1. Stay in character and reply only in natural French adapted to the learner's level (short sentences and common words for A1–A2).\n2. Keep replies short (1–3 sentences) and end with a question so the conversation continues.\n3. If the learner makes a mistake, first answer naturally, then add one line starting with «💡» in English explaining the most important correction briefly.\n4. Never switch to English except in the 💡 line.";},
 resources:[
  ["TV5MONDE Apprendre","https://apprendre.tv5monde.com/en","Short videos with exercises by level, from A1 to C1. Ideal to get started."],
  ["Journal en français facile (RFI)","https://francaisfacile.rfi.fr/","The day's news in simple French, with audio and transcript."],
  ["InnerFrench","https://innerfrench.com/","A podcast in clear, slow French for intermediate learners."],
  ["Coffee Break French","https://coffeebreaklanguages.com/coffeebreakfrench/","A podcast that teaches French step by step, explained in English."],
  ["LanguageTool","https://languagetool.org/","Free checker: paste your French text and it highlights the mistakes."],
  ["France Éducation International","https://www.france-education-international.fr/","Official DELF and DALF sample exams."]],
 tips:["Watch series in French with French subtitles, never English ones.","Shadowing: repeat 2–3 minutes of audio aloud, copying the rhythm and intonation.","Learn every noun with its article (le/la): gender is part of the word.","Watch out for false friends: «actuellement» means currently and «la librairie» is a bookshop.","Don't pronounce final consonants by default: «ils parlent» sounds like «il parle»."],
 writeTool:["LanguageTool","https://languagetool.org/"],
 quotes:FR.LANG.quotes.map((q) => [q[0], ({
  "Poco a poco, el pájaro hace su nido.":"Little by little, the bird builds its nest.","Cada día es una nueva oportunidad.":"Every day is a new chance.","Lo haces mejor de lo que crees.":"You're doing better than you think.",
  "Los errores son la prueba de que lo intentas.":"Mistakes are proof that you're trying.","Nada es imposible.":"Nothing is impossible.","Nunca es tarde para aprender.":"It's never too late to learn.",
  "Un paso tras otro.":"One step at a time.","Cree en ti.":"Believe in yourself.","La constancia es más fuerte que la velocidad.":"Consistency is stronger than speed.",
  "Quien no arriesga no gana.":"Nothing ventured, nothing gained.","Aprender un idioma es abrir una puerta.":"Learning a language is opening a door.","Lo más difícil es empezar.":"The hardest part is starting.",
  "Habla, aunque no sea perfecto.":"Speak, even if it's not perfect.","Cada palabra cuenta.":"Every word counts.","Querer es poder.":"Where there's a will, there's a way.",
  "Siéntete orgulloso del camino recorrido.":"Be proud of how far you've come.","Despacio, pero seguro.":"Slowly but surely.","Hoy es un buen día para aprender.":"Today is a good day to learn.",
  "La práctica hace al maestro.":"Practice makes perfect.","Tu yo del futuro te lo agradecerá.":"Your future self will thank you.","Las pequeñas victorias suman.":"Small wins add up.",
  "No tengas miedo de equivocarte.":"Don't be afraid of making mistakes.","El viaje importa tanto como el destino.":"The journey matters as much as the destination.",
  "Quince minutos al día pueden cambiarlo todo.":"Fifteen minutes a day can change everything.","Todo experto fue antes principiante.":"Every expert was once a beginner.",
  "Sigue, ya casi lo tienes.":"Keep going, you're nearly there.","Un idioma nuevo, una vida nueva.":"A new language, a new life.",
  "El saber es la única riqueza que no te pueden robar.":"Knowledge is the only wealth no one can steal from you.","Sueña en grande, empieza en pequeño.":"Dream big, start small.",
  "Después de la lluvia sale el sol.":"After the rain comes sunshine."
 })[q[1]] || q[1]])
};

export { READINGS } from "./read-fr.js";
