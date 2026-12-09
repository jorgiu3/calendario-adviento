/* =====================================================================
   🎄 CONTENIDO DEL CALENDARIO — este es el único archivo que tienes que tocar
   =====================================================================

   - Cambia los textos entre comillas "..." por los tuyos.
   - Las fotos van en la carpeta "fotos/". Escribe aquí su nombre, por ejemplo
     foto: "fotos/playa.jpg". Para el puzle, mejor fotos cuadradas.
   - Las respuestas no distinguen mayúsculas ni tildes ("Málaga" = "malaga").
     Puedes aceptar varias respuestas con una lista: ["roma", "italia"].
   - Cuidado con las comas: cada bloque { ... } va separado por una coma.

   TIPOS DE RETO (campo "tipo"):
     "quiz"        Preguntas con opciones sobre vosotros. En "correcta" pon el texto
                   exacto de la opción buena, o su número empezando en 0
                   (0 = primera opción, 1 = segunda…).
     "adivinanza"  Una pregunta o acertijo con respuesta escrita.
     "codigo"      Pista del mundo real: busca un código escondido en casa.
     "puzle"       Puzle de una foto (toca dos piezas para cambiarlas).
     "memoria"     Encontrar parejas (fotos o emojis).
     "sopa"        Sopa de letras con vuestras palabras.
     "rasca"       Rasca y gana.
     "cifrado"     Mensaje secreto con las letras desplazadas. Pon  ayuda: false
                   para ocultar la tabla que ayuda a descifrarlo.
     "copos"       Minijuego: atrapa copos de nieve antes de que acabe el tiempo.
     "ahorcado"    Adivina la palabra letra a letra.
     "ordenar"     Toca los recuerdos en orden.
     "ninguno"     Sin reto, se abre directamente.
     "final"       (solo día 24) Junta todas las pistas para descubrir el gran regalo.

   PREMIO de cada día (todo es opcional, pon solo lo que quieras):
     carta  Un mensaje tuyo (usa \n para saltar de línea).
     foto   Una foto vuestra.
     pista  Una pieza del acertijo final; se guarda en el álbum.
     vale   Un vale canjeable ("Vale por un masaje").
     enlace Un enlace, por ejemplo a una canción: { texto: "Nuestra canción", url: "https://..." }
   ===================================================================== */

const CALENDARIO = {
  // A quién va dirigido y quién lo firma
  paraQuien: "mi amor",
  deQuien: "Jorge",

  // Año del calendario: cada casilla se abre el día X de diciembre de este año
  anio: 2026,

  // Modo prueba: abre la web con  ?prueba=TU_CLAVE  al final de la dirección
  // (por ejemplo https://usuario.github.io/calendario-adviento/?prueba=renos) para ver todo abierto.
  // ⚠️ Antes de enseñárselo, cámbiala por otra que solo sepas tú o déjala vacía: ""
  claveModoPrueba: "renos",

  titulo: "Nuestro Calendario de Adviento",
  bienvenida: "Cada día de diciembre se enciende una casita del pueblo. Supera su reto y descubrirás su regalo… y una pista del gran regalo final 🎁",

  // Música: pon la ruta de un mp3 (por ejemplo "musica/cancion.mp3").
  // Si lo dejas vacío suena una melodía suave de caja de música.
  musica: "",

  // Gran regalo final (día 24)
  // ✏️ Si eliges otro regalo final, cambia esto y las pistas de los días 4 a 23.
  regaloFinal: {
    pregunta: "Con todas tus pistas… ¿qué es tu gran regalo?",
    respuesta: ["libro", "un libro", "album", "un album", "album de fotos", "un album de fotos", "libro de fotos", "un libro de fotos", "scrapbook", "un scrapbook", "nuestra historia", "libro de nuestra historia", "el libro de nuestra historia", "album de nuestra historia", "diario", "un diario"],
    ayuda: "Tiene tapas, páginas… y salimos nosotros 📖",
    titulo: "El libro de nuestra historia 📖",
    carta: "Feliz Navidad, mi amor.\nLo he hecho con mis manos, recuerdo a recuerdo, durante todo este mes.\nTe espera debajo del árbol 🎄\nLas últimas páginas están en blanco a propósito: son para todo lo que nos queda por vivir.",
    foto: "fotos/foto4.svg" // ✏️ una foto vuestra
  },

  /* ---------------------------------------------------------------------
     Cada día el reto le dice DÓNDE está el regalo físico de ese día
     (en la carta del premio o en el propio reto). Los días con reto
     "codigo" el código va escrito en una etiqueta pegada al regalo.
     Todo lo marcado con ✏️ hay que adaptarlo a vosotros.
     --------------------------------------------------------------------- */
  dias: [
    {
      dia: 1,
      titulo: "Empieza la cuenta atrás",
      intro: "Para calentar, dos preguntas fáciles…",
      reto: {
        tipo: "quiz",
        preguntas: [
          { pregunta: "¿Dónde fue nuestra primera cita?", opciones: ["En Las Santas Marías", "En Las Malpicas", "En El Rincón"], correcta: "En El Rincón" },
          { pregunta: "¿Qué marca de cerveza llevé?", opciones: ["Estrella Galicia", "Leffe", "Ambas son correctas"], correcta: "Ambas son correctas" }
        ]
      },
      premio: {
        carta: "Bienvenida a tu calendario de adviento ✨\nCada día te espera un reto, una pista del gran regalo… y un regalo de verdad escondido en algún sitio.\nEl de hoy está donde empieza cada mañana: junto a la cafetera ☕",
        pista: "Pista 1: No lo vas a encontrar en ninguna tienda 🛍️"
      }
    },
    {
      dia: 2,
      titulo: "El ahorcado",
      intro: "La palabra es el escondite de tu regalo de hoy.",
      reto: { tipo: "ahorcado", palabra: "NEVERA", ayuda: "Ahí dentro siempre hace frío ❄️" },
      premio: {
        carta: "¡Corre a abrir la nevera! (Y no te lo comas todo de golpe 😋)",
        pista: "Pista 2: Lo he preparado yo, poquito a poco, durante semanas ⏳"
      }
    },
    {
      dia: 3,
      titulo: "Una adivinanza",
      intro: "Resuélvela y sabrás dónde está tu regalo.",
      reto: {
        tipo: "adivinanza",
        pregunta: "Tengo cuatro patas y no ando, tengo cabecera y no pienso. Por la noche me buscas y por la mañana te cuesta dejarme. ¿Qué soy?",
        respuesta: ["cama", "la cama", "una cama"],
        ayuda: "Ahí dormimos 😴"
      },
      premio: {
        carta: "¡La cama! Mira debajo de tu almohada 🛏️",
        pista: "Pista 3: Está hecho de recuerdos nuestros 💭"
      }
    },
    {
      dia: 4,
      titulo: "Misión en casa",
      intro: "Hoy el reto está en el mundo real.",
      reto: {
        tipo: "codigo",
        instrucciones: "Donde duermen tus zapatos cuando no sales de paseo, busca en el que más te pones y encontrarás tu trofeo. El regalo lleva un código: escríbelo aquí.",
        codigo: ["RENO", "reno"], // ✏️ escribe este código en una etiqueta pegada al regalo
        ayuda: "Mira en el zapatero 👟"
      },
      premio: {
        carta: "¡Bien encontrado! Siempre das con lo que buscas… menos con las llaves 😘",
        pista: "Pista 4: Lo vas a poder tocar: no es un viaje ni una experiencia ✋"
      }
    },
    {
      dia: 5,
      titulo: "Puzle misterioso",
      intro: "Recompón la foto. Lo que sale es el escondite de hoy.",
      reto: { tipo: "puzle", foto: "fotos/foto5.jpeg", piezas: 3 }, // ✏️ foto MUY de cerca del escondite (por ejemplo, la puerta de la lavadora)
      premio: {
        carta: "¿Lo has reconocido? Tu regalo está justo ahí 🔍",
        pista: "Pista 5: Cabe en tus dos manos 🤲"
      }
    },
    {
      dia: 6,
      titulo: "Domingo de pistas",
      intro: "Descifra el mensaje para saber dónde está tu regalo de hoy.",
      reto: { tipo: "cifrado", mensaje: "MIRA EN TU BOLSO", desplazamiento: 3 },
      premio: {
        carta: "¡Bien descifrado! 🕵️‍♀️ Corre a mirar en tu bolso: tu regalo de domingo te está esperando 👜",
        pista: "Pista 6: Pesa menos que un gato 🐈"
      }
    },
    {
      dia: 7,
      titulo: "Sopa de letras",
      intro: "Encuentra nuestras palabras. Toca la primera letra y luego la última.",
      reto: { tipo: "sopa", palabras: ["BESO", "ABRAZO", "NAVIDAD", "AMOR", "NIEVE"] }, // ✏️ vuestras palabras
      premio: {
        carta: "Tu regalo está donde se calientan las sobras a las tantas de la noche 🍕\n(Sí: el microondas)",
        pista: "Pista 7: Se abre y se cierra 🚪"
      }
    },
    {
      dia: 8,
      titulo: "Atrapa copos",
      intro: "Es festivo: atrapa los copos antes de que se acabe el tiempo.",
      reto: { tipo: "copos", objetivo: 15, segundos: 25 },
      premio: {
        carta: "Hoy toca no hacer nada… así que tu regalo está en tu sitio favorito para no hacer nada: entre los cojines del sofá 🛋️",
        pista: "Pista 8: No necesita pilas ni enchufe 🔌"
      }
    },
    {
      dia: 9,
      titulo: "Mensaje secreto",
      intro: "Cada letra está desplazada. Hoy sin ayuda: ¡descífralo tú sola!",
      reto: { tipo: "cifrado", mensaje: "BUSCA BAJO EL LAVABO", desplazamiento: 5, ayuda: false },
      premio: {
        carta: "Ya sabes dónde mirar 🚿",
        pista: "Pista 9: Lo vas a querer enseñar a tu madre 😅"
      }
    },
    {
      dia: 10,
      titulo: "Adivina dónde",
      intro: "Otra misión en el mundo real.",
      reto: {
        tipo: "codigo",
        instrucciones: "Me llenas de ropa sucia y me vacías con desgana; hoy dentro de mí hay algo que no huele a pijama. El regalo lleva un código: escríbelo aquí.",
        codigo: ["TURRON", "turrón"], // ✏️ etiqueta pegada al regalo
        ayuda: "El cesto de la ropa sucia 🧺"
      },
      premio: {
        carta: "¡Lo encontraste! Prometo hacer la colada esta semana 😇",
        pista: "Pista 10: Hay papel de por medio 📜"
      }
    },
    {
      dia: 11,
      titulo: "Nuestra historia",
      intro: "Toca los recuerdos en el orden en que pasaron.",
      reto: {
        tipo: "ordenar",
        elementos: ["Nos conocimos", "Primera cita", "Primer viaje juntos", "Este calendario"] // ✏️ vuestros momentos
      },
      premio: {
        carta: "Tu regalo está donde guardamos las historias: entre los libros de la estantería 📚",
        pista: "Pista 11: Tiene fechas apuntadas 📅"
      }
    },
    {
      dia: 12,
      titulo: "Búsqueda del tesoro",
      intro: "Sábado: encuentra todas las parejas y empieza la búsqueda.",
      reto: { tipo: "memoria", cartas: ["🎄", "⛄", "🎁", "🦌", "⭐", "🍪"] },
      premio: {
        carta: "Primera parada: el buzón 📬\nAllí hay una nota que te dirá adónde ir después. ¡Son tres paradas!",
        pista: "Pista 12: Salimos nosotros, y muchas veces 📸"
      }
    },
    {
      dia: 13,
      titulo: "¿Dónde es esto?",
      intro: "Recompón la foto de un sitio que conoces muy bien.",
      reto: { tipo: "puzle", foto: "fotos/foto3.svg", piezas: 4 }, // ✏️ foto de un sitio cerca de casa (vuestra cafetería, un parque…)
      premio: {
        carta: "Plan de domingo: vamos juntos a este sitio. El regalo lo llevo yo, y te lo doy allí 🚶‍♀️🚶‍♂️",
        pista: "Pista 13: Aparecen sitios en los que hemos estado 🗺️"
      }
    },
    {
      dia: 14,
      titulo: "Rasca y gana",
      intro: "¿Qué habrá debajo?",
      reto: { tipo: "rasca", texto: "💄 Mira dentro de tu neceser" },
      premio: {
        carta: "Corre al neceser… y de paso ponte guapa (más) 💋",
        pista: "Pista 14: Hay algo escrito con mi letra ✍️"
      }
    },
    {
      dia: 15,
      titulo: "Una adivinanza viajera",
      intro: "Hoy el regalo viaja contigo.",
      reto: {
        tipo: "adivinanza",
        pregunta: "Me llevas a todas partes y nunca sabes del todo lo que llevo dentro. ¿Qué soy?",
        respuesta: ["bolso", "el bolso", "mi bolso", "tu bolso", "mochila", "la mochila", "mi mochila"],
        ayuda: "Lo llevas colgado del hombro 👜"
      },
      premio: {
        carta: "Revisa bien tu bolso: hay algo que esta mañana no estaba 👜",
        pista: "Pista 15: Se pasa con el dedo… pero no es un móvil 👆"
      }
    },
    {
      dia: 16,
      titulo: "El ahorcado helado",
      intro: "La palabra es el escondite.",
      reto: { tipo: "ahorcado", palabra: "CONGELADOR", ayuda: "Más frío que la nevera 🧊" },
      premio: {
        carta: "Abre el congelador… ¡y no tardes, que se congela! 🥶",
        pista: "Pista 16: Tiene tapas, y no son de bar 🍢"
      }
    },
    {
      dia: 17,
      titulo: "Misión en la entrada",
      intro: "Otra misión en el mundo real.",
      reto: {
        tipo: "codigo",
        instrucciones: "Te abraza cuando hace frío y en la entrada te espera colgado; mete la mano en su bolsillo y verás lo que te he dejado. El regalo lleva un código: escríbelo aquí.",
        codigo: ["ESTRELLA", "estrella"], // ✏️ etiqueta pegada al regalo
        ayuda: "Tu abrigo 🧥"
      },
      premio: {
        carta: "Para que hoy vayas abrigadita… por dentro y por fuera 🧣",
        pista: "Pista 17: Los cuentos de buenas noches vienen en uno 🌙"
      }
    },
    {
      dia: 18,
      titulo: "Más sopa",
      intro: "Palabras de nuestro año.",
      reto: { tipo: "sopa", palabras: ["VIAJE", "RISAS", "PIZZA", "CINE", "MAR", "BAILE"], tamano: 10 }, // ✏️ vuestras palabras
      premio: {
        carta: "Esta noche no cocines: la cena la pongo yo, y tu regalo llega en la bandeja 🍽️",
        pista: "Pista 18: Ha habido pegamento, tijeras y alguna chapuza mía ✂️"
      }
    },
    {
      dia: 19,
      titulo: "Un mensaje para alguien",
      intro: "Descifra el mensaje y haz lo que dice.",
      reto: { tipo: "cifrado", mensaje: "LLAMA A TU MADRE", desplazamiento: 4 }, // ✏️ la persona cómplice que tiene el regalo
      premio: {
        carta: "Hoy tengo un cómplice: tu regalo lo tiene otra persona. Llámala y pregúntale 📞",
        pista: "Pista 19: Empieza el día que nos conocimos 💘"
      }
    },
    {
      dia: 20,
      titulo: "Tormenta de nieve",
      intro: "Esta vez hay que atrapar más copos.",
      reto: { tipo: "copos", objetivo: 22, segundos: 25 },
      premio: {
        carta: "Plan de domingo: churros con chocolate ☕\nTu regalo está en el bolsillo de mi abrigo, pero solo te lo doy en la churrería 😏",
        pista: "Pista 20: Las últimas páginas están en blanco a propósito ✨"
      }
    },
    {
      dia: 21,
      titulo: "Parejas de fotos",
      intro: "Encuentra las parejas de nuestras fotos.",
      reto: { tipo: "memoria", cartas: ["fotos/foto1.svg", "fotos/foto2.svg", "fotos/foto3.svg", "fotos/foto4.svg", "❤️", "🥂"] }, // ✏️ vuestras fotos
      premio: {
        carta: "Hoy desayuna con calma: tu regalo está dentro de la caja de los cereales 🥣",
        pista: "Pista 21: En las bibliotecas hay miles 📚"
      }
    },
    {
      dia: 22,
      titulo: "Ordena la Navidad",
      intro: "Toca en orden lo que pasa en Navidad.",
      reto: { tipo: "ordenar", elementos: ["Poner el árbol", "Nochebuena", "Navidad", "Nochevieja", "Reyes"] },
      premio: {
        carta: "Tu regalo está colgado entre las ramas del árbol de Navidad 🎄",
        pista: "Pista 22: Si lo abres, empieza a contarte una historia 📖"
      }
    },
    {
      dia: 23,
      titulo: "Último quiz",
      intro: "¡Ya casi está!",
      reto: {
        tipo: "quiz",
        preguntas: [
          { pregunta: "¿Qué es lo que más me gusta de ti?", opciones: ["Tu risa", "Tus abrazos", "Todo"], correcta: "Todo" }
        ]
      },
      premio: {
        carta: "El regalo de hoy lo tengo yo… y solo te lo doy a cambio de un beso 😘\nMañana es el gran día: repasa bien tus pistas en el álbum.",
        pista: "Pista 23: Es la historia más bonita que conozco: la nuestra 💞"
      }
    },
    {
      dia: 24,
      titulo: "El gran regalo",
      intro: "Junta todas las pistas que has conseguido.",
      reto: { tipo: "final" },
      premio: {}
    }
  ]
};
