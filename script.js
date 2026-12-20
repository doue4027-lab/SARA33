const screens = [...document.querySelectorAll(".screen")];
const dots = [...document.querySelectorAll(".dot")];
const music = document.getElementById("bgMusic");
const musicStatus = document.getElementById("musicStatus");
const musicToggle = document.getElementById("musicToggle");
const voice = document.getElementById("voiceAudio");
const voiceLabel = document.getElementById("voiceLabel");
let current = 0;

function showScreen(id) {
  screens.forEach((screen, i) => {
    const active = screen.id === id;
    screen.classList.toggle("active", active);
    if (active) current = i;
  });
  dots.forEach((dot, i) => dot.classList.toggle("current", i === current));
  window.scrollTo({top: 0, behavior: "smooth"});
}

async function startMusic() {
  try {
    await music.play();
    musicStatus.textContent = "Now playing";
    musicToggle.textContent = "Ⅱ";
  } catch (e) {
    musicStatus.textContent = "Tap anywhere to start music";
  }
}

// Try to start the song as soon as the page opens.
// Some browsers (especially iPhone Safari) block autoplay with sound until the first tap.
window.addEventListener("load", () => { startMusic(); });
["pointerdown", "touchstart", "keydown"].forEach(eventName => {
  document.addEventListener(eventName, () => { if (music.paused) startMusic(); }, { once: true, passive: true });
});

document.getElementById("startBtn").addEventListener("click", async () => {
  await startMusic();
  showScreen("letter");
});
document.querySelectorAll(".next-btn").forEach(btn => {
  btn.addEventListener("click", () => showScreen(btn.dataset.next));
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    musicStatus.textContent = "Music paused";
    musicToggle.textContent = "♫";
  }
});
music.addEventListener("error", () => musicStatus.textContent = "Music file unavailable");
music.addEventListener("ended", () => musicToggle.textContent = "♫");

document.getElementById("voiceBtn").addEventListener("click", async () => {
  if (voice.paused) {
    try {
      await voice.play();
      voiceLabel.textContent = "Playing your message…";
      document.querySelector(".play-icon").textContent = "Ⅱ";
    } catch (e) {
      voiceLabel.textContent = "Tap to try again";
    }
  } else {
    voice.pause();
    voiceLabel.textContent = "Play My Voice";
    document.querySelector(".play-icon").textContent = "▶";
  }
});
voice.addEventListener("ended", () => {
  voiceLabel.textContent = "Play My Voice";
  document.querySelector(".play-icon").textContent = "▶";
});
document.getElementById("replayBtn").addEventListener("click", () => {
  voice.pause(); voice.currentTime = 0;
  showScreen("welcome");
});

const sparkles = document.getElementById("sparkles");
for (let i = 0; i < 34; i++) {
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = Math.random() > .5 ? "✧" : "·";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.animationDelay = Math.random() * 4 + "s";
  s.style.animationDuration = (3 + Math.random() * 3) + "s";
  sparkles.appendChild(s);
}
const hearts = document.getElementById("hearts");
function addHeart() {
  const h = document.createElement("span");
  h.className = "heart-float";
  h.textContent = Math.random() > .5 ? "♡" : "♥";
  h.style.left = Math.random() * 100 + "%";
  h.style.fontSize = (10 + Math.random() * 17) + "px";
  h.style.animationDuration = (9 + Math.random() * 8) + "s";
  hearts.appendChild(h);
  setTimeout(() => h.remove(), 18000);
}
setInterval(addHeart, 1100);
