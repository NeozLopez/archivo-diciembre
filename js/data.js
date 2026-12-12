// Sustituye estos textos por información real cuando Diego la proporcione.
// No guardes aquí información sensible que no deba publicarse en el sitio.
const datedAlbumPhotos = [
  ["IMG-20251006-WA0013.jpg", "6 de octubre de 2025", "Nuestra tercera cita, nuestras primeras fotos juntos."],
  ["PXL_20251109_002432991~2.jpg", "9 de noviembre de 2025", "Ese día ya hablamos seriamente de nuestro viaje."],
  ["PXL_20251116_050438693.jpg", "16 de noviembre de 2025", "Ese día, nuestro primer beso."],
  ["PXL_20251123_203335865~2.jpg", "23 de noviembre de 2025", "Las primeras flores que te di."],
  ["PXL_20251130_024817547~4.jpg", "30 de noviembre de 2025", "Ese día fuimos a la expo de Harry Potter y en ese árbol de Navidad estábamos de cariñosos."],
  ["IMG-20251206-WA0024.jpg", "6 de diciembre de 2025", "Festejamos mi cumpleaños. Nos quedamos hasta la madrugada en Revolución, hablando y de cariñosos."],
  ["IMG-20251214-WA0017.jpg", "14 de diciembre de 2025", "Justo hace un año. Los planes cambiaron de último minuto, pero te pedí que fueras mi novia."],
  ["IMG-20260102-WA0035.jpg", "2 de enero de 2026", "Nuestro primer viaje juntos. Te quedó rica la pasta que comimos en el camino."],
  ["IMG-20260102-WA0056.jpg", "2 de enero de 2026", "Nuestro primer Año Nuevo juntitos. Nos burlamos de la fiesta aburrida; después se puso buena, jeje."],
  ["PXL_20260201_035937470.jpg", "1 de febrero de 2026", "Fuimos a San Luis y te presenté a mi familia."],
  ["PXL_20260223_002641038.jpg", "23 de febrero de 2026", "El día más frío del año, jeje."],
  ["PXL_20260301_030645866~2.jpg", "1 de marzo de 2026", "Primeros XV años juntos."],
  ["IMG-20260329-WA0020.jpg", "29 de marzo de 2026", "¡Llegamos a Alemania!"],
  ["IMG-20260331-WA0032.jpg", "31 de marzo de 2026", "En una góndola en Venecia. Nos vemos guapos."],
  ["IMG-20260402-WA0094.jpg", "2 de abril de 2026", "En la Torre de Pisa."],
  ["IMG-20260403-WA0027.jpg", "3 de abril de 2026", "Florencia, Italia. Todos unos guapos."],
  ["PXL_20260404_093814947.jpg", "4 de abril de 2026", "En otra iglesia: el Vaticano."],
  ["IMG-20260407-WA0118.jpg", "7 de abril de 2026", "Nuestro último día en Roma."],
  ["IMG-20260508-WA0056.jpg", "8 de mayo de 2026", "Juntos en Acapulco, festejando tu cumpleaños."],
  ["PXL_20260606_221229568.jpg", "6 de junio de 2026", "Día de picnic y pintura."],
  ["PXL_20260614_172501421~2.jpg", "14 de junio de 2026", "También somos runners."],
  ["PXL_20260621_041127632.MP.jpg", "21 de junio de 2026", "Nos fuimos juntitos a bailar."],
  ["PXL_20260625_043547721.jpg", "25 de junio de 2026", "Vivimos el mejor Mundial juntos. Bailamos el Payaso de Rodeo en Coyoacán."],
  ["PXL_20260802_193553435.jpg", "2 de agosto de 2026", "Nos fuimos a acampar."],
  ["IMG-20260808-WA0160.jpg", "8 de agosto de 2026", "Juntos en Tuxpan."],
  ["PXL_20260823_041017513.jpg", "23 de agosto de 2026", "Concierto de Anyma."],
  ["IMG-20260830-WA0009.jpg", "30 de agosto de 2026", "Ghost en el cine, ahora sí, jeje."],
  ["IMG-20260906-WA0077.jpg", "6 de septiembre de 2026", "De safari."],
  ["PXL_20260912_202624017.jpg", "12 de septiembre de 2026", "Nuestra primera boda juntos: Cristiana, jeje."],
  ["IMG-20260916-WA0010~2.jpg", "16 de septiembre de 2026", "Desfile militar, nos vemos guapos."],
  ["IMG-20261019-WA0033.jpg", "19 de octubre de 2026", "Nos fuimos a Toluca en Cablebús y tren."],
  ["IMG-20261025-WA0039.jpg", "25 de octubre de 2026", "Día de museo."],
  ["PXL_20261031_055223899~3.jpg", "31 de octubre de 2026", "Concierto de Maldita Vecindad."],
  ["PXL_20261101_051924462.NIGHT.jpg", "1 de noviembre de 2026", "Noche de Halloween."],
  ["IMG-20261109-WA0073.jpg", "9 de noviembre de 2026", "Ultra México, buen festival."],
  ["PXL_20261115_012448527.MP.jpg", "15 de noviembre de 2026", "De fiesta en San Luis."],
  ["PXL_20261116_034150431.jpg", "16 de noviembre de 2026", "Noche de juegos de mesa."],
  ["IMG-20261130-WA0107.jpg", "30 de noviembre de 2026", "Noche de perreo. FlowFest."],
  ["PXL_20261207_015731161.jpg", "7 de diciembre de 2026", "Festejando mi cumple."],
  ["IMG-20261208-WA0151.jpg", "8 de diciembre de 2026", "Juntitos en San Luis."]
].map(([fileName, date, note]) => ({
  type: "image",
  src: `assets/photos/${fileName}`,
  alt: `Fotografía del ${date}`,
  caption: date,
  note: note || "[Escribe aquí una frase sobre este recuerdo.]"
}));

window.ANNIVERSARY_DATA = {
  terminal: {
    // Sustituye esta clave temporal antes de compartir la página.
    password: "perrosalchicha"
  },
  access: {
    question: "Nuestra historia comenzó el día en que nos conocimos. Mi primera impresión de ti fue que eras bonita, inteligente y alguien interesante. ¿Recuerdas qué día nos conocimos en persona?",
    answer: "2025-08-25",
    options: [
      { value: "2025-08-25", label: "25 de agosto de 2025" },
      { value: "2025-08-13", label: "13 de agosto de 2025" },
      { value: "2025-09-25", label: "25 de septiembre de 2025" }
    ],
    successMessage: "Exacto. Aquí empieza nuestra historia."
  },
  album: {
    title: "Nuestro álbum de fotos",
    introduction: "Hay momentos que merecen volver a vivirse una y otra vez.",
    items: datedAlbumPhotos
  },
  music: {
    source: "assets/audio/Emmanuel Cortes - Amor.mp3",
    title: "Nuestra canción"
  },
  levels: [
    {
      id: "recuerdo",
      title: "¿Recuerdas cuál fue la primera película que vimos en el cine juntitos? Pista: fue en Oasis Coyoacán.",
      type: "choice",
      prompt: "",
      answer: "conjuro-4",
      options: [
        { value: "conjuro-4", label: "El conjuro 4: Últimos ritos" },
        { value: "la-hermanastra-fea", label: "La hermanastra fea" },
        { value: "laberinto-del-fauno", label: "El laberinto del fauno" }
      ],
      successMessage: "Sí. Una película, una sala oscura y un recuerdo que se quedó con nosotros."
    },
    {
      id: "concierto",
      title: "¿Recuerdas cuando fuimos a nuestro primer concierto juntos? Ese día nos dimos nuestro primer beso de camino al concierto, pero ¿a quién fuimos a ver?",
      type: "choice",
      prompt: "",
      answer: "bryndis-x-100-pre",
      options: [
        { value: "bryndis-x-100-pre", label: "Bryndis por siempre" },
        { value: "bryndis", label: "Bryndis" },
        { value: "liberacion", label: "Liberación" }
      ],
      successMessage: "Sí. Ese fue nuestro primer concierto juntos."
    },
    {
      id: "karaoke",
      title: "Uno de los momentos que más recuerdo fue cuando bailamos por primera vez en el karaoke. ¿Sabes cómo se llama el lugar a donde fuimos?",
      type: "choice",
      prompt: "",
      answer: "dona-cuca",
      options: [
        { value: "el-piter", label: "El Piter" },
        { value: "dona-cuca", label: "Doña Cuca" },
        { value: "karaoke-coyoacan", label: "Karaoke Coyoacán" }
      ],
      successMessage: "Sí. Doña Cuca, donde bailamos por primera vez."
    },
    {
      id: "amor",
      title: "Última pregunta: del 1 al 10, ¿cuánto te amo?",
      type: "range",
      prompt: "",
      answer: "10000",
      successMessage: "Exacto. Diez no alcanza para medir todo lo que te amo."
    }
  ]
};
