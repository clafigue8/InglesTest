// Frases hechas (chunks): [forma natural e informal, forma sencilla, significado, ejemplo propio].
// Añadir siempre al final: el progreso de las tarjetas se guarda por posición.
export const CHUNKS=[
 ["always carry with me","always remember","llevar siempre conmigo","Her advice is something I always carry with me."],
 ["play it cool","act normal","disimular los nervios","I was nervous, but I tried to play it cool."],
 ["so chill","really calm","muy relajado, tranquilo","The party was so chill that nobody wanted to leave."],
 ["kick it with","hang out with","pasar el rato con (informal)","I like to kick it with my cousins on Sundays."],
 ["psych yourself out","worry too much","ponerse nervioso de tanto pensar","Don't psych yourself out before the interview."],
 ["hold things up","make everyone wait","retrasar a los demás","Start without me, I don't want to hold things up."],
];
export const CHUNK_CARDS=CHUNKS.map((c)=>["C1 suena natural",c[0],c[2],c[3],"Más sencillo: "+c[1]]);
