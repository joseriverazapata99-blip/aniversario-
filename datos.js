/* ============================================================================
   DATOS.JS
   -------------------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR.
   Aquí vive todo el contenido: nombres, fecha, carta, frases, fotos y música.
   No es necesario tocar index.html, style.css ni script.js para personalizar
   la página — todo se lee automáticamente desde este archivo.
   ============================================================================ */

const DATOS = {

  /* --------------------------------------------------------------------
     1. PAREJA
     -------------------------------------------------------------------- */
  novio: "José Raúl Rivera Zapata",
  novia: "Yuliana Patiño Ramírez",

  // Título principal que aparece en la intro y en la pestaña del navegador
  titulo: "Nuestra Historia Infinita",

  /* --------------------------------------------------------------------
     2. FECHA DE INICIO
     Formato: "AAAA-MM-DDTHH:MM:SS"  (hora 00:00:00 = medianoche)
     Se usa tanto para mostrar la fecha bonita como para calcular el
     contador en tiempo real.
     -------------------------------------------------------------------- */
  fechaInicio: "2023-07-17T00:00:00",

  // Texto de fecha "bonito" mostrado en la intro (editable libremente)
  fechaTextoBonito: "17 de Julio del 2023",

  /* --------------------------------------------------------------------
     3. MÚSICA
     Coloca tu canción dentro de assets/music/ y escribe el nombre exacto
     del archivo aquí. Si lo dejas igual y no subes ninguna canción,
     el reproductor simplemente no sonará (no genera errores).
     -------------------------------------------------------------------- */
 musica: {
    archivo: "assets/music/cancion.mp3",
    nombreCancion: "Nuestra Canción",
    artista: "José & Yuliana"
},

  /* --------------------------------------------------------------------
     4. FRASES FLOTANTES
     Aparecen lentamente durante el recorrido de la página, entre secciones.
     Agrega, quita o edita las que quieras — el diseño se ajusta solo.
     -------------------------------------------------------------------- */
  frases: [
    "Hay personas que llegan para cambiar una vida.",
    "Mi lugar favorito siempre será contigo.",
    "Cada fotografía guarda un pedazo de nuestra historia.",
    "Gracias por estos tres años.",
    "Lo mejor aún está por venir."
  ],

  /* --------------------------------------------------------------------
     5. LÍNEA DEL TIEMPO
     Cada objeto es un "capítulo" de la historia: una foto + una frase.
     "imagen" debe apuntar a un archivo dentro de assets/img/.
     Puedes reordenar, agregar o eliminar capítulos libremente.
     -------------------------------------------------------------------- */
  timeline: [
    {
      fecha: "Julio 2023",
      titulo: "El comienzo",
      texto: "Todo empezó con una mirada, sin saber que sería el inicio de todo.",
      imagen: "assets/img/foto-11.jpg"
    },
    {
      fecha: "2023",
      titulo: "Nuestra gran noche",
      texto: "Nos arreglamos, nos miramos al espejo y supimos que algo importante estaba naciendo.",
      imagen: "assets/img/foto-02.jpg"
    },
    {
      fecha: "2023",
      titulo: "Las calles fueron testigos",
      texto: "Caminar de la mano por calles desconocidas empezó a sentirse como caminar hacia casa.",
      imagen: "assets/img/foto-03.jpg"
    },
    {
      fecha: "2024",
      titulo: "Primer vuelo juntos",
      texto: "Con los pies en el aire y el corazón en las nubes, empezamos a construir aventuras.",
      imagen: "assets/img/foto-04.jpg"
    },
    {
      fecha: "2024",
      titulo: "Velocidad y risas",
      texto: "Aprendimos que el camino se disfruta más cuando vamos abrazados, sin importar el rumbo.",
      imagen: "assets/img/foto-05.jpg"
    },
    {
      fecha: "2024",
      titulo: "El mar nos esperaba",
      texto: "Aguas cristalinas, sol en la piel y la certeza de que contigo cualquier lugar es paraíso.",
      imagen: "assets/img/foto-06.jpg"
    },
    {
      fecha: "2024",
      titulo: "Un mundo bajo el mar",
      texto: "Nos sumergimos juntos, literal y figuradamente, descubriendo un mundo que solo existe si lo compartimos.",
      imagen: "assets/img/foto-07.jpg"
    },
    {
      fecha: "2024",
      titulo: "Un beso frente al mar",
      texto: "Hay besos que quedan grabados en el tiempo. Este fue uno de ellos.",
      imagen: "assets/img/foto-08.jpg"
    },
    {
      fecha: "2024",
      titulo: "Atardecer compartido",
      texto: "Vimos caer el sol tantas veces juntos que perdimos la cuenta, y cada una se sintió única.",
      imagen: "assets/img/foto-09.jpg"
    },
    {
      fecha: "2024",
      titulo: "Bajo las estrellas",
      texto: "La playa de noche, tu risa y el sonido de las olas: nuestra combinación favorita.",
      imagen: "assets/img/foto-10.jpg"
    },
    {
      fecha: "2025",
      titulo: "Aventura sobre ruedas",
      texto: "Entre lodo, motores y adrenalina, seguimos sumando historias que solo nos pertenecen a nosotros.",
      imagen: "assets/img/foto-12.jpg"
    },
    {
      fecha: "2025",
      titulo: "Cartagena de noche",
      texto: "Las murallas antiguas fueron testigos de una historia que apenas empieza a escribirse.",
      imagen: "assets/img/foto-13.jpg"
    },
    {
      fecha: "2025",
      titulo: "Días de calma",
      texto: "También aprendimos a amar los momentos simples, sin prisa, solo nosotros dos.",
      imagen: "assets/img/foto-14.jpg"
    },
    {
      fecha: "2025",
      titulo: "Explorando lo desconocido",
      texto: "Entramos juntos a lugares oscuros y desconocidos, sabiendo que de tu mano nada da miedo.",
      imagen: "assets/img/foto-15.jpg"
    },
    {
      fecha: "2025",
      titulo: "La ciudad a nuestros pies",
      texto: "Desde arriba, la ciudad entera brillaba, pero nada brillaba tanto como este momento juntos.",
      imagen: "assets/img/foto-16.jpg"
    },
    {
      fecha: "2025",
      titulo: "Miradores y horizontes",
      texto: "Cada paisaje nuevo se convirtió en el escenario perfecto para seguir eligiéndonos.",
      imagen: "assets/img/foto-01.jpg"
    },
    {
      fecha: "2026",
      titulo: "Hoy, tres años después",
      texto: "Seguimos aquí, más fuertes, más nosotros, más enamorados que el primer día.",
      imagen: "assets/img/foto-17.jpg"
    }
  ],

  /* --------------------------------------------------------------------
     6. GALERÍA
     Fotos que se muestran en la sección de galería cinematográfica.
     Puedes reutilizar las mismas imágenes del timeline o usar otras.
     -------------------------------------------------------------------- */
  galeria: [
    "assets/img/foto-06.jpg",
    "assets/img/foto-07.jpg",
    "assets/img/foto-08.jpg",
    "assets/img/foto-13.jpg",
    "assets/img/foto-16.jpg",
    "assets/img/foto-09.jpg",
    "assets/img/foto-12.jpg",
    "assets/img/foto-01.jpg",
    "assets/img/foto-02.jpg",
    "assets/img/foto-03.jpg",
    "assets/img/foto-04.jpg",
    "assets/img/foto-05.jpg",
    "assets/img/foto-17.jpg",
    "assets/img/foto-18.jpg",
    "assets/img/foto-19.jpg",
    "assets/img/foto-20.jpg",
    "assets/img/foto-21.jpg",
    "assets/img/foto-22.jpg",
    "assets/img/foto-23.jpg"
  ],

  /* --------------------------------------------------------------------
     7. RAZONES POR LAS QUE TE AMO
     Tarjetas con efecto 3D. Agrega tantas como quieras.
     -------------------------------------------------------------------- */
  razones: [
    { icono: "💛", texto: "Porque tu risa cambia el color de mis días grises." },
    { icono: "🌙", texto: "Porque encuentras calma incluso en mis noches más difíciles." },
    { icono: "🧭", texto: "Porque contigo cualquier lugar del mundo se siente como el correcto." },
    { icono: "🫶", texto: "Porque me eliges incluso en los días en que es más difícil hacerlo." },
    { icono: "🔥", texto: "Porque tu fuerza me inspira a ser una mejor versión de mí." },
    { icono: "🌊", texto: "Porque contigo hasta el silencio se siente como una conversación." }
  ],

  /* --------------------------------------------------------------------
     8. LA CARTA
     Se "escribe sola" con efecto máquina de escribir dentro de la
     cápsula del tiempo. Usa \n\n para separar párrafos.
     -------------------------------------------------------------------- */
  carta: `Yuliana,

Hoy se cumplen tres años desde aquel 17 de julio en que, sin saberlo, empezamos a escribir la historia más importante de mi vida.

No voy a decirte que todo ha sido perfecto, porque sería mentirte, y tú mereces siempre la verdad. Hemos discutido, nos hemos equivocado, hemos tenido silencios incómodos y días en los que todo pareció más difícil de lo que debería. Pero también aprendí que el amor de verdad no se mide por la ausencia de tormentas, sino por las ganas de seguir caminando juntos después de ellas.

Cada obstáculo que superamos nos hizo más fuertes. Cada malentendido que resolvimos nos enseñó a escucharnos mejor. Cada vez que decidimos quedarnos, en lugar de irnos, construimos un poco más de lo que somos hoy. Y hoy, mirando atrás, no encuentro un solo motivo para arrepentirme de haberte elegido.

Gracias por cada viaje, por cada risa a mitad de la noche, por cada mano que sostuviste cuando el mundo pesaba demasiado. Gracias por crecer conmigo, por ser paciente con mis errores y por celebrar mis aciertos como si fueran tuyos, porque en el fondo, lo son.

Si pudiera volver al inicio, con todo lo que hemos vivido, lo bueno y lo difícil, volvería a elegirte. Una y otra vez. Sin dudarlo. Porque no busco una historia perfecta, te busco a ti, con todo lo que eso significa.

Feliz aniversario, mi amor. Que sean muchos años más escribiendo esta historia, juntos.

Te amo, hoy y siempre.

José.`,

  /* --------------------------------------------------------------------
     9. MENSAJE FINAL
     Líneas que aparecen una por una al terminar la carta.
     -------------------------------------------------------------------- */
  mensajeFinal: [
    "Si pudiera volver a empezar...",
    "...volvería a enamorarme de ti.",
    "...volvería a elegirte.",
    "Feliz Aniversario",
    "Te amo infinitamente."
  ],

  // Foto de fondo para la pantalla final
  fotoFinal: "assets/img/foto-17.jpg"

};
