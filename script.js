/* ===== MEDIA LIST ===== */
// Alternance photo/vidéo : photo 1, vidéo 1, photo 2, vidéo 2, etc.
const medias = [];

// Nombre de paires photo/vidéo disponibles
const photosCount = 4;  // Vous avez 4 photos
const videosCount = 8;  // Vous avez 8 vidéos

// Créer l'alternance photo-vidéo
const maxPairs = Math.max(photosCount, videosCount);

for (let i = 1; i <= maxPairs; i++) {
  // Ajouter la photo si elle existe
  if (i <= photosCount) {
    medias.push(`assets/photos/${i}.jpg`);
  }
  
  // Ajouter la vidéo si elle existe
  if (i <= videosCount) {
    medias.push(`assets/videos/${i}.mp4`);
  }
}

let index = 0;

/* ===== SCREENS ===== */
const screens = {
  start: document.getElementById("start"),
  viewer: document.getElementById("viewer"),
  message: document.getElementById("message")
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

/* ===== MUSIC ===== */
const music = document.getElementById("music");
music.volume = 0.4;

/* ===== START ===== */
function start() {
  fadeInMusic();
  showScreen("viewer");
  showMedia();
}


/* ===== MEDIA VIEWER ===== */
const container = document.getElementById("media-container");

function showMedia() {
  container.style.opacity = 0;

  setTimeout(() => {
    container.innerHTML = "";
    const src = medias[index];

    if (src.endsWith(".mp4")) {
      const video = document.createElement("video");
      video.src = src;
      video.controls = false;
      video.autoplay = true;
      video.muted = false;
      video.loop = false;
      
      // Passage automatique à la fin de la vidéo
      video.onended = function() {
        next();
      };
      
      // Gestion d'erreur pour les vidéos manquantes
      video.onerror = function() {
        console.error("Erreur de chargement:", src);
        next(); // Passer au suivant en cas d'erreur
      };
      
      container.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = src;
      
      // Gestion d'erreur pour les images manquantes
      img.onerror = function() {
        console.error("Erreur de chargement:", src);
        next(); // Passer au suivant en cas d'erreur
      };
      
      container.appendChild(img);
    }

    container.style.opacity = 1;
  }, 400);
}


function next() {
  index++;
  if (index < medias.length) {
    showMedia();
  } else {
    showScreen("message");
    launchConfetti();
    typeWriter(
      document.getElementById("typewriter"),
      letterText
    );
  }
}

/* ===== TYPEWRITER ===== */
const letterText = `Salut ma Natha,

Ceci doit te surprendre, mais j'ai fait ce programme spécialement pour toi.
Comme tu l'as si bien dit, nous ne sommes pas pareils au fond — surtout au niveau
du comportement (et non au niveau du teint).

Même si je ne suis pas le petit frère idéal,
je veux que tu saches à quel point tu comptes pour moi.

En ce 31 janvier 2026, jour où tu célèbres tes 23 ans,
je te souhaite un très joyeux anniversaire.

PS : Ton mari aura chaud avec moi…
prépare-le psychologiquement 😊`;

function typeWriter(el, text, speed = 35) {
  el.innerHTML = "";
  let i = 0;
  const timer = setInterval(() => {
    el.innerHTML += text[i] === "\n" ? "<br>" : text[i];
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

/* ===== CONFETTIS ÉLÉGANTS ===== */
function launchConfetti() {
  const colors = ["#ffffff", "#e0e0e0", "#000000"];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDuration = 3 + Math.random() * 3 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6000);
  }
}

/* ===== SWIPE MOBILE ===== */
let startX = 0;

document.addEventListener("touchstart", e => {
  startX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", e => {
  const endX = e.changedTouches[0].screenX;
  if (startX - endX > 50) next();
});

/* ===== FADE IN MUSIC ===== */
function fadeInMusic() {
  music.volume = 0;
  music.play().catch(err => {
    console.log("La lecture automatique a été bloquée. L'utilisateur doit interagir.");
  });
  
  const fade = setInterval(() => {
    if (music.volume < 0.4) {
      music.volume = Math.min(0.4, music.volume + 0.02);
    } else {
      clearInterval(fade);
    }
  }, 200);
}
