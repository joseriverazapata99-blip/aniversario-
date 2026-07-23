/* ============================================================================
   SCRIPT.JS — "Nuestra Historia Infinita"
   ----------------------------------------------------------------------------
   Toda la lógica de la experiencia. No contiene contenido editable:
   todo el texto/fotos/fecha vive en datos.js.
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------------
     0. INYECCIÓN DE CONTENIDO DESDE DATOS.JS
  --------------------------------------------------------------------- */
  document.title = `${DATOS.titulo} · ${DATOS.novio.split(' ')[0]} & ${DATOS.novia.split(' ')[0]}`;

  // Intro
  document.getElementById('intro-novio').textContent = DATOS.novio;
  document.getElementById('intro-novia').textContent = DATOS.novia;
  document.getElementById('intro-fecha').textContent = DATOS.fechaTextoBonito;

  // Hero
  document.getElementById('hero-titulo').textContent = DATOS.titulo;
  document.getElementById('hero-nombres').textContent = `${DATOS.novio.split(' ')[0]} & ${DATOS.novia.split(' ')[0]}`;

  // Reproductor
  document.getElementById('audio-fondo').setAttribute('src', DATOS.musica.archivo);
  document.getElementById('rep-cancion').textContent = DATOS.musica.nombreCancion;
  document.getElementById('rep-artista').textContent = DATOS.musica.artista;

  // Frases flotantes
  const contFrases = document.getElementById('contenedor-frases');
  DATOS.frases.forEach(frase => {
    const sec = document.createElement('div');
    sec.className = 'seccion-frase';
    sec.innerHTML = `<p class="frase-texto al-revelar">${frase}</p>`;
    contFrases.appendChild(sec);
  });

  // Timeline
  const ejeTimeline = document.getElementById('timeline-eje');
  DATOS.timeline.forEach(cap => {
    const item = document.createElement('div');
    item.className = 'timeline-item al-revelar';
    item.innerHTML = `
      <span class="timeline-punto"></span>
      <div class="timeline-media">
        <img src="${cap.imagen}" alt="${cap.titulo}" loading="lazy">
      </div>
      <div class="timeline-texto">
        <span class="timeline-fecha">${cap.fecha}</span>
        <h3 class="timeline-titulo">${cap.titulo}</h3>
        <p>${cap.texto}</p>
      </div>`;
    ejeTimeline.appendChild(item);
  });

  // Galería
  const galeriaTrack = document.getElementById('galeria-track');
  DATOS.galeria.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = 'galeria-slide';
    slide.innerHTML = `<img src="${src}" alt="Recuerdo ${i + 1}" loading="lazy">`;
    galeriaTrack.appendChild(slide);
  });

  // Razones
  const razonesGrid = document.getElementById('razones-grid');
  DATOS.razones.forEach(r => {
    const card = document.createElement('div');
    card.className = 'razon-card glass al-revelar';
    card.innerHTML = `<span class="razon-icono">${r.icono}</span><p class="razon-texto">${r.texto}</p>`;
    razonesGrid.appendChild(card);
  });

  // Foto final
  document.getElementById('final-img').setAttribute('src', DATOS.fotoFinal);

  // Mensaje final
  const finalContenido = document.getElementById('final-lineas');
  DATOS.mensajeFinal.forEach((linea, i) => {
    const p = document.createElement('p');
    p.className = 'final-linea';
    if (i === DATOS.mensajeFinal.length - 2) p.classList.add('destacado'); // "Feliz Aniversario"
    if (i === DATOS.mensajeFinal.length - 1) p.classList.add('destacado'); // "Te amo infinitamente"
    p.textContent = linea;
    finalContenido.appendChild(p);
  });

  /* ---------------------------------------------------------------------
     1. CURSOR ELEGANTE
  --------------------------------------------------------------------- */
  const cursorPunto = document.querySelector('.cursor-punto');
  const cursorAnillo = document.querySelector('.cursor-anillo');
  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursorPunto.style.left = mx + 'px';
    cursorPunto.style.top = my + 'px';
  });
  (function anilloLoop(){
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    cursorAnillo.style.left = rx + 'px';
    cursorAnillo.style.top = ry + 'px';
    requestAnimationFrame(anilloLoop);
  })();
  document.querySelectorAll('a, button, .razon-card, .galeria-slide, .sobre-wrap').forEach(el => {
    el.addEventListener('mouseenter', () => cursorAnillo.classList.add('activo'));
    el.addEventListener('mouseleave', () => cursorAnillo.classList.remove('activo'));
  });

  /* ---------------------------------------------------------------------
     2. FONDO DE ESTRELLAS
  --------------------------------------------------------------------- */
  function crearEstrellas(contenedor, cantidad){
    const frag = document.createDocumentFragment();
    for (let i = 0; i < cantidad; i++){
      const e = document.createElement('div');
      e.className = 'estrella';
      const tam = Math.random() * 2 + 1;
      e.style.width = tam + 'px';
      e.style.height = tam + 'px';
      e.style.top = Math.random() * 100 + '%';
      e.style.left = Math.random() * 100 + '%';
      e.style.animationDelay = (Math.random() * 4) + 's';
      e.style.animationDuration = (3 + Math.random() * 3) + 's';
      frag.appendChild(e);
    }
    contenedor.appendChild(frag);
  }
  crearEstrellas(document.getElementById('intro-estrellas'), 90);
  crearEstrellas(document.getElementById('fondo-estrellas'), 60);

  /* ---------------------------------------------------------------------
     3. SECUENCIA DE INTRO — "PUM... PUM..." → nombres → corazón
  --------------------------------------------------------------------- */
  const intro = document.getElementById('intro');
  const introLatido = document.getElementById('intro-latido');
  const introNombres = document.getElementById('intro-nombres-wrap');
  const introFechaEl = document.getElementById('intro-fecha');
  const introCorazonWrap = document.getElementById('intro-corazon-wrap');
  const audioLatido = document.getElementById('audio-latido');

  function reproducirLatidoSuave(){
    try{
      audioLatido.currentTime = 0;
      audioLatido.play().catch(()=>{});
    }catch(e){ /* silencioso: si no hay audio, la animación visual continúa igual */ }
  }

  setTimeout(() => { introLatido.classList.add('visible'); reproducirLatidoSuave(); }, 400);
  setTimeout(() => { introNombres.classList.add('visible'); }, 1900);
  setTimeout(() => { introFechaEl.classList.add('visible'); }, 2700);
  setTimeout(() => { introCorazonWrap.classList.add('visible'); }, 3400);

  /* ---------------------------------------------------------------------
     4. TOCAR EL CORAZÓN → empieza la experiencia
  --------------------------------------------------------------------- */
  const botonCorazon = document.getElementById('boton-corazon');
  const audioFondo = document.getElementById('audio-fondo');
  const reproductor = document.getElementById('reproductor');
  let experienciaIniciada = false;

  botonCorazon.addEventListener('click', () => {
    if (experienciaIniciada) return;
    experienciaIniciada = true;

    // Oculta intro
    intro.classList.add('oculto');
    document.body.style.overflowY = 'auto';

    // Intenta reproducir música
    audioFondo.volume = 0.55;
    audioFondo.play().then(() => {
      reproductor.classList.add('sonando');
      actualizarIconoPlay(true);
    }).catch(() => {
      // Autoplay bloqueado o sin archivo de música: no pasa nada, el usuario puede darle play manual
    });

    reproductor.classList.remove('oculto');

    // Empiezan a caer pétalos
    iniciarPetalos();
    iniciarCorazonesFlotantes();
  });

  // Bloquear scroll hasta iniciar
  document.body.style.overflowY = 'hidden';

  /* ---------------------------------------------------------------------
     5. PÉTALOS Y CORAZONES FLOTANTES
  --------------------------------------------------------------------- */
  const capaPetalos = document.getElementById('capa-petalos');
  const capaCorazones = document.getElementById('capa-corazones');
  let petalosActivos = false, corazonesActivos = false;

  function iniciarPetalos(){
    if (petalosActivos) return;
    petalosActivos = true;
    setInterval(() => {
      if (document.hidden) return;
      const p = document.createElement('div');
      p.className = 'petalo';
      p.textContent = '❀';
      p.style.left = Math.random() * 100 + '%';
      p.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
      const dur = 7 + Math.random() * 6;
      p.style.animationDuration = dur + 's';
      p.style.fontSize = (0.8 + Math.random() * 0.9) + 'rem';
      capaPetalos.appendChild(p);
      setTimeout(() => p.remove(), dur * 1000 + 500);
    }, 650);
  }

  function iniciarCorazonesFlotantes(){
    if (corazonesActivos) return;
    corazonesActivos = true;
    setInterval(() => {
      if (document.hidden) return;
      const c = document.createElement('div');
      c.className = 'corazon-flotante';
      c.textContent = '♥';
      c.style.left = Math.random() * 100 + '%';
      c.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
      const dur = 9 + Math.random() * 6;
      c.style.animationDuration = dur + 's';
      c.style.fontSize = (0.7 + Math.random() * 1) + 'rem';
      capaCorazones.appendChild(c);
      setTimeout(() => c.remove(), dur * 1000 + 500);
    }, 1400);
  }

  /* ---------------------------------------------------------------------
     6. CONTADOR EN TIEMPO REAL
  --------------------------------------------------------------------- */
  const inicio = new Date(DATOS.fechaInicio);
  const elAnios = document.getElementById('c-anios');
  const elMeses = document.getElementById('c-meses');
  const elDias = document.getElementById('c-dias');
  const elHoras = document.getElementById('c-horas');
  const elMin = document.getElementById('c-min');
  const elSeg = document.getElementById('c-seg');

  function actualizarContador(){
    const ahora = new Date();
    let anios = ahora.getFullYear() - inicio.getFullYear();
    let meses = ahora.getMonth() - inicio.getMonth();
    let dias = ahora.getDate() - inicio.getDate();
    let horas = ahora.getHours() - inicio.getHours();
    let min = ahora.getMinutes() - inicio.getMinutes();
    let seg = ahora.getSeconds() - inicio.getSeconds();

    if (seg < 0){ seg += 60; min--; }
    if (min < 0){ min += 60; horas--; }
    if (horas < 0){ horas += 24; dias--; }
    if (dias < 0){
      const diasMesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0).getDate();
      dias += diasMesAnterior;
      meses--;
    }
    if (meses < 0){ meses += 12; anios--; }

    elAnios.textContent = anios;
    elMeses.textContent = meses;
    elDias.textContent = dias;
    elHoras.textContent = String(horas).padStart(2, '0');
    elMin.textContent = String(min).padStart(2, '0');
    elSeg.textContent = String(seg).padStart(2, '0');
  }
  actualizarContador();
  setInterval(actualizarContador, 1000);

  /* ---------------------------------------------------------------------
     7. BARRA DE PROGRESO DE SCROLL
  --------------------------------------------------------------------- */
  const barraProgreso = document.getElementById('barra-progreso');
  function actualizarBarra(){
    const alto = document.documentElement.scrollHeight - window.innerHeight;
    const progreso = alto > 0 ? (window.scrollY / alto) * 100 : 0;
    barraProgreso.style.width = progreso + '%';
  }
  window.addEventListener('scroll', actualizarBarra, { passive: true });

  /* ---------------------------------------------------------------------
     8. REVELADO AL HACER SCROLL (IntersectionObserver)
  --------------------------------------------------------------------- */
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting){
        entrada.target.classList.add('visible');
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.al-revelar, .timeline-item').forEach(el => observador.observe(el));

  /* ---------------------------------------------------------------------
     9. LAZY LOADING — fade-in cuando la imagen termina de cargar
  --------------------------------------------------------------------- */
  function activarFadeImagenes(){
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      if (img.complete){
        img.classList.add('cargada');
      } else {
        img.addEventListener('load', () => img.classList.add('cargada'));
      }
    });
  }
  activarFadeImagenes();
  // Vuelve a chequear tras inyectar contenido dinámico
  setTimeout(activarFadeImagenes, 300);

  /* ---------------------------------------------------------------------
     10. CÁPSULA DEL TIEMPO — abrir sobre + carta con máquina de escribir
  --------------------------------------------------------------------- */
  const sobreWrap = document.getElementById('sobre-wrap');
  const cartaModal = document.getElementById('carta-modal');
  const cartaCerrar = document.getElementById('carta-cerrar');
  const textoCarta = document.getElementById('texto-carta');
  let cartaEscrita = false;

  function escribirCarta(){
    if (cartaEscrita) return;
    cartaEscrita = true;
    const texto = DATOS.carta;
    let i = 0;
    textoCarta.textContent = '';
    const cursor = document.createElement('span');
    cursor.className = 'cursor-escritura';

    function paso(){
      if (i <= texto.length){
        textoCarta.textContent = texto.slice(0, i);
        textoCarta.appendChild(cursor);
        i++;
        // velocidad variable: más rápido en espacios, pausa breve en saltos de línea
        const c = texto[i - 1];
        let retraso = 16;
        if (c === '\n') retraso = 220;
        else if (c === ',' || c === '.') retraso = 140;
        setTimeout(paso, retraso);
      } else {
        cursor.remove();
      }
    }
    paso();
  }

  function abrirCapsula(){
    sobreWrap.classList.add('abierto');
    setTimeout(() => {
      cartaModal.classList.add('visible');
      escribirCarta();
    }, 900);
  }

  sobreWrap.addEventListener('click', abrirCapsula);
  sobreWrap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); abrirCapsula(); }
  });
  cartaCerrar.addEventListener('click', () => cartaModal.classList.remove('visible'));
  cartaModal.addEventListener('click', (e) => {
    if (e.target === cartaModal) cartaModal.classList.remove('visible');
  });

  /* ---------------------------------------------------------------------
     11. PANTALLA FINAL — estrellas + foto + líneas secuenciales
  --------------------------------------------------------------------- */
  const finalSeccion = document.getElementById('final');
  const finalFoto = document.getElementById('final-foto');
  const finalCorazon = document.getElementById('final-corazon');
  let finalIniciado = false;

  const observadorFinal = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting && !finalIniciado){
        finalIniciado = true;
        crearEstrellas(document.getElementById('final-estrellas'), 140);
        setTimeout(() => finalFoto.classList.add('visible'), 600);

        const lineas = document.querySelectorAll('.final-linea');
        lineas.forEach((linea, i) => {
          setTimeout(() => linea.classList.add('visible'), 1400 + i * 1100);
        });
        setTimeout(() => finalCorazon.classList.add('visible'), 1400 + lineas.length * 1100 + 400);
      }
    });
  }, { threshold: 0.3 });
  observadorFinal.observe(finalSeccion);

  /* ---------------------------------------------------------------------
     12. REPRODUCTOR DE MÚSICA — play / pausa
  --------------------------------------------------------------------- */
  const botonPlay = document.getElementById('boton-play');
  const iconoPlay = document.getElementById('icono-play');
  const iconoPausa = document.getElementById('icono-pausa');

  function actualizarIconoPlay(sonando){
    iconoPlay.style.display = sonando ? 'none' : 'block';
    iconoPausa.style.display = sonando ? 'block' : 'none';
  }

  botonPlay.addEventListener('click', () => {
    if (audioFondo.paused){
      audioFondo.play().then(() => {
        reproductor.classList.add('sonando');
        actualizarIconoPlay(true);
      }).catch(() => {});
    } else {
      audioFondo.pause();
      reproductor.classList.remove('sonando');
      actualizarIconoPlay(false);
    }
  });

  audioFondo.addEventListener('error', () => {
    // Si no existe el archivo de música, evitamos romper la UI: el botón queda visible pero silencioso.
    console.info('No se encontró el archivo de música en assets/music/. Agrega tu canción para activar el reproductor.');
  });

});
