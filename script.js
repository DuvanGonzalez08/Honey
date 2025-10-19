// script.js - extraído de index.html

// Intentar resolver nombre con/sin acento para compatibilidad con hosts como GitHub Pages
(async function resolveAudio() {
  const candidates = ['canción.mp3', 'cancion.mp3', 'Cancion.mp3', 'Canción.mp3'];
  const sourceEl = document.getElementById('musicSource');
  for (const name of candidates) {
    try {
      const url = name; // relativo al mismo directorio
      const res = await fetch(url, { method: 'HEAD' });
      if (res.ok) {
        sourceEl.src = url;
        const music = document.getElementById('music');
        music.load();
        console.log('Audio cargado desde:', url);
        return;
      }
    } catch (e) {
      // ignore errors (file:// o CORS)
    }
  }
  console.warn('No se encontró ninguno de los archivos de audio candidatos. Asegúrate de subir el MP3 con un nombre permitido.');
})();

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');
let tryAgainBtn = document.getElementById('tryAgainBtn');

// Centralizar textos y arrays repetidos
const TEXTS = {
  messageLong: "¡YUPIIIIIIIII PUES YO TE AMO MUCHIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIISIMOOOOOOOOOOOOOOOOOOOOO :33333! Hablando en serio, eres una de las cositas mas importantes para mí, no te alejes de mi nunca, pero si algun día decides hacerlo, solo dimelo ya que de todas formas es tu elección mi princesita hermosa 💖 💞",
  noPhrases: [
    "No 😢",
    "¿Segura? 😭",
    "Piénsalo 💔",
    "Anda di que sí 🥺",
    "Porfa 😣",
    "Solo un sí 💕",
    "Te doy un abrazo 🫶",
    "No me hagas esto 😞",
    "Eres mi todo 💖",
    "Lo nuestro es especial 🌟",
    "No puedo vivir sin ti 😢",
    "amame 💗",
    "Dime que sí 💘",
    "¿De verdad no? 😭",
    "Ay no, no digas eso 😩",
    "Última oportunidad 😣",
    "😞...",
    "¿Ni un poquito? 💔",
    "No puede ser 😭",
    "Ok... mentiras, no acepto ese 'No' 😤"
  ],
};

// Crear aliases para no romper referencias antiguas
const frasesNo = TEXTS.noPhrases;
const noPhrases = TEXTS.noPhrases;

// Estado
let indiceFrase = 0;
let noClickCount = 0;
let yesSize = 1;

// Mostrar letra poco a poco (efecto fade in)
function showLyrics() {
  const lyricsEl = document.getElementById('lyrics');
  lyricsEl.innerHTML = "";
  let i = 0;

  const interval = setInterval(() => {
    if (i < TEXTS.lyrics.length) {
      const line = document.createElement("p");
      line.textContent = TEXTS.lyrics[i];
      line.classList.add("fade-in");
      lyricsEl.appendChild(line);
      i++;
    } else {
      clearInterval(interval);
    }
  }, 2500);
}

// Corazones flotantes (se puede reutilizar)
function crearCorazones() {
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = 5 + Math.random() * 3 + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }, 100);
}

// Botón "Sí": lógica central para cuando el usuario acepta
function handleYes() {
  try { confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } }); } catch (e) {}
  yesBtn.style.display = "none";
  if (noBtn) noBtn.style.display = "none";
  document.querySelector('.buttons')?.classList.add('hidden');

  const finalContainer = document.getElementById('finalContainer');
  const welcome = document.querySelector('.welcomeCard');
  if (welcome) welcome.style.display = 'none';
  if (finalContainer) finalContainer.style.display = 'flex';

  const messageBlock = document.getElementById('message');
  const cardFinal = document.getElementById('cardFinal');
  if (messageBlock) messageBlock.classList.remove('hidden');
  document.querySelectorAll('.card').forEach(c => c.style.display = 'none');

  const title = document.querySelector('.welcomeCard h1');
  if (title) title.style.display = 'none';

  const music = document.getElementById('music');
  music.play().catch((err) => { console.error('No se pudo reproducir la música (play):', err); });
  const lyricsEl = document.getElementById('lyrics');
  lyricsEl.style.display = 'block';
  setTimeout(showLyrics, 4000);
  tryAgainBtn = document.getElementById('tryAgainBtn');
  toggleTryAgain(true);
  crearCorazones();
}

// Botón "Volver a intentar": restablece estado
function resetState() {
  noClickCount = 0;
  yesSize = 1;
  indiceFrase = 0;
  if (message) message.textContent = "";
  if (yesBtn) yesBtn.style.transform = 'scale(1)';
  if (noBtn) {
    noBtn.textContent = frasesNo[0] || 'No 😢';
    noBtn.style.display = 'inline-block';
  }
  tryAgainBtn.style.display = 'none';
  message.classList.add('hidden');
  document.querySelector('.buttons')?.classList.remove('hidden');
  const finalContainer = document.getElementById('finalContainer');
  if (finalContainer) finalContainer.style.display = 'none';
  const welcome = document.querySelector('.welcomeCard');
  if (welcome) welcome.style.display = '';
  toggleTryAgain(false);
  const title = document.querySelector('.welcomeCard h1');
  if (title) title.style.display = '';
  document.querySelectorAll('.card').forEach(c => c.style.display = 'block');
  const lyricsEl = document.getElementById('lyrics');
  if (lyricsEl) lyricsEl.style.display = 'none';
}

// Botón "No": hover y movimiento
function noHoverLogic(e) {
  const btn = e?.currentTarget || noBtn;
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  btn.style.transform = `translate(${x}px, ${y}px)`;
  btn.textContent = frasesNo[indiceFrase];

  if (indiceFrase === frasesNo.length - 1) {
    setTimeout(() => {
      btn.textContent = "Bueno… ya sabía que ibas a decir que sí 😎💖";
      btn.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      setTimeout(() => {
        btn.style.opacity = '0';
        btn.style.transform += ' translateY(-40px) scale(0.8)';
        setTimeout(() => {
          if (btn.parentElement) btn.remove();
        }, 900);
      }, 900);
    }, 300);
    indiceFrase = 0;
  } else {
    indiceFrase = (indiceFrase + 1) % frasesNo.length;
  }

  yesSize += 0.35;
  yesBtn.style.transform = `scale(${yesSize})`;
}

// Eventos
yesBtn.addEventListener('click', () => {
  handleYes();
});

// Click en "No"
noBtn.addEventListener('click', () => {
  noClickCount++;
  if (noClickCount < noPhrases.length) {
    noBtn.textContent = noPhrases[noClickCount];
    yesSize += 0.4;
    yesBtn.style.transform = `scale(${yesSize})`;
  } else {
    message.textContent = "Bueno... intentaré otra vez 😔";
    noBtn.style.display = "none";
    tryAgainBtn.style.display = "inline-block";
  }
});

noBtn.addEventListener('mouseover', noHoverLogic);

// Click en "Volver a intentar"
tryAgainBtn.addEventListener('click', () => {
  resetState();
  if (!document.body.contains(noBtn)) {
    const newNo = document.createElement('button');
    newNo.id = 'noBtn';
    newNo.textContent = 'No 😢';
    newNo.style.backgroundColor = 'white';
    newNo.style.color = '#ff69b4';
    newNo.style.position = 'absolute';
    document.querySelector('.buttons').appendChild(newNo);
    newNo.addEventListener('mouseover', noHoverLogic);
    newNo.addEventListener('click', () => {
      noClickCount++;
      if (noClickCount < noPhrases.length) {
        newNo.textContent = noPhrases[noClickCount];
        yesSize += 0.4;
        yesBtn.style.transform = `scale(${yesSize})`;
      } else {
        message.textContent = "Bueno... intentaré otra vez �";
        newNo.style.display = "none";
        tryAgainBtn.style.display = "inline-block";
      }
    });
  }
});

// Muestra fallback si la imagen no carga
function showFallback(img) {
  img.classList.add('hidden');
  const fb = img.parentElement.querySelector('.imgFallback');
  if (fb) fb.classList.remove('hidden');
}

// Asegurar listener en tryAgainBtn (si fue movido o recreado)
function ensureTryAgainListener() {
  const btn = document.getElementById('tryAgainBtn');
  if (!btn) return;
  const clone = btn.cloneNode(true);
  btn.parentNode.replaceChild(clone, btn);
  tryAgainBtn = clone; // actualizar referencia global
  tryAgainBtn.addEventListener('click', () => { resetState(); });
}

ensureTryAgainListener();

function toggleTryAgain(show) {
  const wrapper = document.getElementById('tryAgainWrapper');
  tryAgainBtn = document.getElementById('tryAgainBtn');
  if (!wrapper || !tryAgainBtn) return;
  if (show) {
    wrapper.style.display = 'flex';
  } else {
    wrapper.style.display = 'none';
  }
}

const music = document.getElementById("music");
const lyricsEl = document.getElementById("lyrics");
const finalMessage = document.getElementById("finalMessage");

// Mostrar errores de carga del audio en consola (útil para debug en GitHub Pages)
if (music) {
  music.addEventListener('error', () => {
    console.error('Error cargando el archivo de audio. El objeto error del audio:', music.error);
  });
}

function mostrarLetra(texto) {
  lyricsEl.innerHTML = "";
  const lineas = texto.split("\n");
  let delay = 0;

  lineas.forEach((linea) => {
    const p = document.createElement("p");
    p.textContent = linea;
    p.style.opacity = 0;
    p.style.transition = "opacity 0.8s ease";

    lyricsEl.appendChild(p);

    setTimeout(() => {
      p.style.opacity = 1;
    }, delay);

    delay += 1500; // Tiempo entre líneas (ajustable)
  });
}

// 🔹 Cuando la canción empieza
music.addEventListener("play", () => {
  lyricsEl.style.display = "block";

  // BLOQUE 1 (0:06 - 0:18)
  setTimeout(() => {
    mostrarLetra(`If I could begin to be
Half of what you think of me
I could do about anything
I could even learn how to love`);
  }, 6000);

  // BLOQUE 2 (0:19 - 0:31)
  setTimeout(() => {
    mostrarLetra(`When I see the way you act
Wondering when I'm coming back
I could do about anything
I could even learn how to love like you`);
  }, 19000);

  // MINI BLOQUE (0:34 - 0:42)
  setTimeout(() => {
    mostrarLetra("Love like you 💖");
  }, 34000);

  // BLOQUE 3 (0:54 - 1:05)
  setTimeout(() => {
    mostrarLetra(`I always thought I might be bad
Now I'm sure that it's true
'Cause I think you're so good
And I'm nothing like you`);
  }, 54000);

  // BLOQUE 4 (1:06 - 1:19)
  setTimeout(() => {
    mostrarLetra(`Look at you go
I just adore you
I wish that I knew
What makes you think I'm so special`);
  }, 66000);

  // BLOQUE 5 (1:20 - 1:33)
  setTimeout(() => {
    mostrarLetra(`If I could begin to do
Something that does right by you
I would do about anything
I would even learn how to love`);
  }, 80000);

  // BLOQUE 6 (1:38 - 1:50)
  setTimeout(() => {
    mostrarLetra(`When I see the way you look
Shaken by how long it took
I could do about anything
I could even learn how to love like you`);
  }, 98000);

  // BLOQUE 7 (1:54 - 2:04)
  setTimeout(() => {
    mostrarLetra(`Love like you
Love me like you`);
  }, 114000);

  // FINAL (después de 2:04)
  setTimeout(() => {
    lyricsEl.style.display = "none";
    finalMessage.classList.remove("hidden");
  }, 143000);
});
