/* CONTENIDO — "Levántate de cualquier tacleada", de Daniel Macías (WAS Editorial) */
window.APP = {
  config: {
    wa: "",                 // WhatsApp de Dani con 52, ej. "523312345678"
    endpoint: "",           // URL del Apps Script (registro y métricas)
    registro: false,
    sitio: "levantate-de-cualquier-tacleada.vercel.app",
    firmado: "https://waseditorial.com/bookstore/#!/search?keyword=tacleada",
    amz: "", ml: "", editorial: ""
  },

  libro: {
    titulo: "Levántate de cualquier tacleada",
    subtitulo: "El método para volver a ponerte de pie",
    autor: "Daniel Macías",
    autorCorto: "Dani",
    editorial: "WAS Editorial",
    portada: "libro.jpg",
    portadaCompacta: true,
    gancho: "Una quiebra, un infarto, una amputación y un corazón que se detuvo. Daniel se levantó de cada tacleada y te comparte el método para que tú también vuelvas a ponerte de pie.",
    fraseFinal: { t: "Mientras el árbitro no marque el final del partido, siempre existe una siguiente jugada.", r: "Contraportada" },
    actos: [],
    evento: null
  },

  prensa: {
    medio: "Publimetro",
    fecha: "noviembre de 2026",
    titular: "Exjugador de futbol americano perdió una pierna y volvió a levantarse tras rozar la muerte",
    cita: "Pedir ayuda no es debilidad.",
    bio: "Daniel cuenta la historia detrás del libro y por qué quiere ayudar a otros a conseguir su prótesis.",
    enlace: "https://www.publimetro.com.mx/plus/2026/11/05/exjugador-de-futbol-americano-perdio-una-pierna-y-volvio-a-levantarse-tras-rozar-la-muerte/",
    boton: "Leer la entrevista en Publimetro"
  },

  tienda: {
    kicker: "Del mismo equipo",
    titulo: "Lee también a Martha Lugo",
    texto: "Martha, la esposa de Daniel, es neurocoach y escribió La mente que aprendió a doler. Su test te muestra qué aprendió a sostener tu mente.",
    items: [
      { img: "libro-martha.jpg", titulo: "La mente que aprendió a doler", texto: "Test de 3 minutos con ejercicios del libro de Martha.", boton: "Hacer el test de Martha", enlace: "https://la-mente-que-aprendio-a-doler.vercel.app/?utm_source=app-dani", ev: "clic_tienda_martha" },
      { titulo: "Llévate los dos libros", texto: "Levántate de cualquier tacleada + La mente que aprendió a doler, con precio especial.", boton: "Pedir los dos por WhatsApp", wa: "Hola Dani, hice el test y me salió {nombre}. Quiero los dos libros con el precio especial.", ev: "clic_tienda_combo", secundario: true }
    ]
  },

  escena: "escena.jpg",
  logo: "balon-dorado.png",
  logoClaro: "balon-blanco.png",

  textos: {
    empezar: "Comenzar",
    resultado: "lo que hoy te taclea es",
    caja1: "Hoy te taclea",
    caja2: "Tu siguiente jugada",
    tarjeta: "Lo que hoy me taclea",
    tarjeta2: "Mi siguiente jugada",
    ritualTitulo: "7 días para volver a ponerte de pie",
    nota: "Ahorita, ¿qué quieres hacer?",
    firmado: "Consigue el libro",
    notaIntro: "Un ejercicio de reflexión basado en el libro. No es un diagnóstico.",
    pieLegal: "Ejercicio de reflexión; no es un diagnóstico ni sustituye atención médica o psicológica. Si sientes que ya no puedes más, llama a la Línea de la Vida: 800 911 2000, las 24 horas."
  },

  etiquetas: { inicio: "Levántate de cualquier tacleada", preguntas: "Revisa tu jugada", resultado: "Tu tacleada", ritual: "Tu entrenamiento" },

  tema: { cielo1: "#22050c", cielo2: "#63041e", cielo3: "#d98b2b", fuerte: "#4f0618", acento: "#b8860b", suave: "#f0d9b5", texto: "#2a0d12", fondo: "#fbf6ee" },

  ritual: [
    ["Ponle nombre a tu golpe", "Escribe en una sola frase, sin adornos, el golpe que hoy te tiene en el suelo. Ponerle nombre le quita la mitad de su fuerza. Hoy lo que te taclea es {nombreMin}."],
    ["{tecnica} · 1", "{paso1}"],
    ["{tecnica} · 2", "{paso2}"],
    ["{tecnica} · 3", "{paso3}"],
    ["Acompaña al rival", "Cuando llegue el pensamiento que te tira, no choques con él: nómbralo, dale las gracias por querer cuidarte y lleva esa fuerza hacia lo que sí decides hacer hoy."],
    ["Lee el capítulo {cap}", "“{capTitulo}”. Subraya la frase que más te hable."],
    ["Tu siguiente jugada", "Responde por escrito: ahorita, ¿qué quiero hacer? Escribe una sola acción y hazla hoy, aunque sea pequeña."]
  ],

  intro: {
    titulo: "¿Qué te está tacleando hoy?",
    texto: "18 frases, tres minutos. Descubre qué te tiene hoy en el suelo y cuál es tu siguiente jugada, con los ejercicios del libro.",
    verso: { t: "Tal vez no podemos cambiar lo que pasó, pero sí podemos decidir qué hacer después.", r: "Daniel Macías, Levántate de cualquier tacleada" }
  },

  escala: ["Nada", "Un poco", "Mucho, así estoy"],

  resultados: {
    E: {
      nombre: "La escasez", define: "Sentir que nunca alcanza y vivir peleado con el dinero",
      nace: "La paz de tener suficiente",
      cap: 2, capTitulo: "El acuerdo invisible y la montaña rusa de la abundancia",
      reflexion: "Corres detrás del número en la cuenta y se te olvidó para qué lo querías. El dinero es una herramienta; lo que de verdad cuidas es tu tiempo y tu paz.",
      cita: "La abundancia nunca fue el número en la cuenta; siempre fue la paz de saber que tengo suficiente.",
      verso: null,
      tecnica: { titulo: "El inventario de tu verdadero capital", pasos: [
        "Haz una lista de tu tiempo, no de tu dinero: en qué personas, actividades, preocupaciones y rencores se te va el día. Frente a cada cosa escribe si te produce vida, paz y crecimiento, o si te desangra.",
        "Escribe tu “¿por qué a mí?” y, debajo, pregúntate: ¿y si esto fuera parte del acuerdo que firmé antes de llegar? ¿Para qué lo pedí? No necesitas la respuesta hoy; solo deja de pelearte.",
        "Llena una caja vacía: haz hoy un acto pequeño que diga con hechos “confío en que esto se va a acomodar”. Regala algo que no uses, paga una deuda pequeña o dale una hora a quien te necesite."] },
      audio: ""
    },
    S: {
      nombre: "Las señales ignoradas", define: "Seguir a toda velocidad aunque tu cuerpo ya te está avisando",
      nace: "Escuchar antes de que el cuerpo tenga que gritar",
      cap: 3, capTitulo: "Cuando el cuerpo habla",
      reflexion: "Eres el que aguanta, el que no se queja, el que le dice que sí a todos menos a sí mismo. Tu cuerpo no te está traicionando: te está avisando. Y a un mensajero no se le ignora; se le escucha.",
      cita: "Mi cuerpo no me traicionó, me estuvo hablando todo el tiempo.",
      verso: null,
      tecnica: { titulo: "El reporte de señales", pasos: [
        "Escribe las señales que tu cuerpo te manda y que despachas como si nada: el cansancio que no se quita, el dolor que va y viene, la revisión que llevas meses posponiendo. Marca las dos o tres más importantes.",
        "Cámbiale la pregunta a cada señal: en lugar de “¿cómo la callo?”, pregúntate “¿para qué me está avisando?”. ¿Qué carga ya no puedes seguir llevando solo? ¿Qué límite te está pidiendo poner?",
        "Haz un solo acto de escucha esta semana, completo: agenda esa revisión, di ese no que llevas años tragándote o regálate el descanso que te niegas."] },
      audio: ""
    },
    J: {
      nombre: "Jugar solo", define: "Cargarlo todo sin pedir ayuda, por orgullo o por no molestar",
      nace: "La fuerza de dejarte ayudar",
      cap: 4, capTitulo: "El 4 de junio: los que se volvieron mis manos y mis pies",
      reflexion: "Aprendiste que ser fuerte es no necesitar a nadie. Pero en la cancha nadie juega solo, y hay gente esperando con la mano extendida a que la dejes entrar. Pedir ayuda no te hace más pequeño; te hace más libre.",
      cita: "El día más fuerte de mi vida no fue cuando aguanté solo, sino cuando por fin me dejé ayudar.",
      verso: null,
      tecnica: { titulo: "Tu roster", pasos: [
        "Escribe qué estás cargando solo por no querer pedir ayuda: la preocupación que no compartes, el peso económico, el dolor que disimulas. No lo adornes; solo nómbralo.",
        "Haz tu roster: anota quién de las personas que te cuidan la espalda podría ser, para esta carga, tus manos o tus pies. No quién debería ayudarte, sino quién lo haría si se lo permitieras.",
        "Haz una sola petición real, de frente y sin disculparte: “No puedo con esto, ¿me ayudas?”. Y cuando te ayuden, no lo minimices ni corras a pagar el favor: mira a los ojos y di gracias."] },
      audio: ""
    },
    M: {
      nombre: "El miedo a perder", define: "Vivir aferrado a lo que tienes, a quien quieres o al control",
      nace: "La paz de saber quién eres en esencia",
      cap: 5, capTitulo: "La vez que me fui y me dejaron volver",
      reflexion: "Detrás de casi todos tus miedos hay un apego: a perder algo, a alguien, el control o a ti mismo. Lo valioso de ti nunca fue lo que tienes ni lo que haces; es la semilla que nada ni nadie te puede quitar.",
      cita: "Lo valioso de ti jamás fue tu cuerpo entero, ni tu dinero, ni tus títulos, sino el ser que eres por dentro.",
      verso: null,
      tecnica: { titulo: "El ejercicio de la semilla", pasos: [
        "Escribe en una columna todo lo que crees que eres: títulos, trabajo, tu papel en la familia, lo que tienes y lo que has logrado. Táchalo uno por uno y pregúntate: si me quitaran todo eso, ¿quién quedaría?",
        "Escribe tu miedo más grande de este momento y, debajo, de qué apego nace: perder algo, a alguien, el control o a ti. Ponerle nombre le quita el poder de mandarte en la oscuridad.",
        "Haz esta semana una cosa que harías si no tuvieras miedo a perder: reconcíliate con alguien, di un te quiero que traes guardado o suelta un rencor que ya pesa demasiado."] },
      audio: ""
    },
    C: {
      nombre: "Quedarte en la cama", define: "Sentir que ya no puedes y esperar a que pase el tiempo",
      nace: "La decisión de volver a la cancha",
      cap: 6, capTitulo: "El punto de inflexión: la decisión",
      reflexion: "El golpe ya pasó, pero sigues en el piso preguntándote por qué a ti. Nadie te reprocharía quedarte ahí. Pero los momentos que nos definen casi siempre llegan en silencio, en un día cualquiera, y lo que cambia tu historia no es la tragedia: es lo que decides.",
      cita: "El punto de inflexión nunca es la tragedia; es la decisión.",
      verso: null,
      tecnica: { titulo: "Tu punto de inflexión", pasos: [
        "Identifica tu cama y tu computadora: escribe cuál es la salida que te invita a rendirte y, enfrente, la acción concreta que te pone en movimiento. No tiene que ser heroica; tiene que ser real y de hoy.",
        "Hazte la pregunta y ama tu respuesta: ¿qué quiero hacer? No qué debería ni qué esperan de mí. Cuando lo decidas, hazlo tuyo y deja de compararlo con otras opciones.",
        "Redefine tus cuatro esquinas: elige algo que te dijeron que ya no podrías hacer, lo que menos miedo te dé, e inténtalo esta semana, aunque sea de otra forma y despacio."] },
      audio: ""
    },
    R: {
      nombre: "El rival de las 3 a. m.", define: "Pensamientos que entran sin permiso y te tiran de noche",
      nace: "El poder de administrar tu mente",
      cap: 7, capTitulo: "Tu mente es el sistema operativo",
      reflexion: "Hay pensamientos que llegan de madrugada a decirte que ya no sirves o que ya se acabó. Si te pones a pelear con ellos, pierdes, porque a esa hora pegan más duro. La llave de tu mente siempre fue tuya: tú decides a quién le das el password.",
      cita: "Te veo, sé que estás ahí, pero hoy no autorizo que te instales en mi casa.",
      verso: { t: "Basta a cada día su propio afán.", r: "Mateo 6:34" },
      tecnica: { titulo: "Administra tu sistema operativo", pasos: [
        "Pon tu password: cuando llegue el pensamiento de “no puedes”, “no sirves” o “ya se acabó”, no te pelees con él. Detenlo en la puerta y dile: “Te veo, pero hoy no autorizo que te instales”.",
        "Ejecuta tus tres comandos una vez al día. Perdón: ¿qué me falta perdonarme? Misericordia: trátate como tratarías a un amigo que la está pasando mal. Amor incondicional: regálale a alguien el amor que te gustaría recibir.",
        "Regresa al ahorita: cuando te tortures con el pasado o te angusties por el futuro, pregúntate: ahorita, ¿qué quiero hacer? Y haz esa una cosa, por pequeña que sea."] },
      audio: ""
    }
  },

  reactivos: [
    ["E", "Siento que el dinero nunca me alcanza, por más que trabaje."],
    ["S", "Mi cuerpo me ha dado avisos que sigo dejando para después."],
    ["J", "Estoy cargando algo que no le he contado a nadie."],
    ["M", "Me da miedo perder algo o a alguien que quiero."],
    ["C", "Después de un golpe fuerte, siento que ya no me puedo levantar."],
    ["R", "En la madrugada me llegan pensamientos que no me dejan dormir."],
    ["E", "Las cuentas me quitan la paz más de lo que quisiera."],
    ["S", "Le digo que sí a todos, aunque yo ya no pueda más."],
    ["J", "Me cuesta muchísimo pedir ayuda, aunque la necesite."],
    ["M", "Siento que valgo por lo que tengo, por lo que hago o por lo que produzco."],
    ["C", "Me repito “¿por qué a mí?” más de lo que quisiera."],
    ["R", "Discuto en mi cabeza con mis miedos y termino agotado."],
    ["E", "Guardo cosas o dinero por miedo a que mañana falte."],
    ["S", "Llevo tiempo posponiendo una revisión médica o un descanso que necesito."],
    ["J", "Cuando alguien me ayuda, siento que estoy molestando."],
    ["M", "Me cuesta soltar el control de lo que pasa a mi alrededor."],
    ["C", "Dejé de intentar algunas cosas porque me dijeron que ya no podría."],
    ["R", "Vivo atrapado entre lo que pasó y lo que me preocupa que pase."]
  ],

  credito: { texto: "App creada por Antonio Salazar", link: "¿Quieres una para tu libro?", enlace: "https://tu-libro-en-una-app.vercel.app/" }
};
