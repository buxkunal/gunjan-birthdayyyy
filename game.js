let level = 1;
let score = 0;
let target = 5;
let popupShown = false;

const basket = document.getElementById("basket");
const popup = document.getElementById("popup");
const levelBox = document.getElementById("levelBox");
const popupImage = document.getElementById("popupImage");
const memoryText = document.getElementById("memoryText");
const bgMusic = document.getElementById("bgMusic");
const gameArea = document.getElementById("gameArea");

const messages = [
  "The day I met you… my life became beautiful 💫",
  "Our first chats are still my favorite 💬💕",
  "Even our small fights feel cute 😌",
  "Your smile is my daily happiness 😊",
  "You made my world brighter ✨",
  "Every moment with you is special 🤍",
  "You are my safest place 🌍💞",
  "Life feels complete with you 🫶",
  "Today is special… because it’s YOUR birthday 🎂",
  "Happy birthday Bachaa… I love you forever 💖"
];

function startGame() {
  document.querySelector("h1").style.display = "none";
  document.querySelector("button").style.display = "none";
  gameArea.style.display = "block";
  bgMusic.play();
}

/* confetti unchanged */
function showPoppers() {
  const colors = ["#ff4d6d", "#ffd93d", "#6bcB77", "#4d96ff", "#ffffff"];
  for (let i = 0; i < 120; i++) {
    let c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    c.style.animationDuration = 1.8 + Math.random() * 1 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 2600);
  }
}

/* 🔥 ONLY THIS FUNCTION CHANGED */
function showFinalFirecracker() {
  let core = document.createElement("div");
  core.className = "firecracker-core";
  document.body.appendChild(core);
  setTimeout(() => core.remove(), 250);

  for (let i = 0; i < 90; i++) {
    let s = document.createElement("div");
    s.className = "spark";

    const angle = Math.random() * 2 * Math.PI;
    const distance = 90 + Math.random() * 140;

    s.style.setProperty("--x", Math.cos(angle) * distance + "px");
    s.style.setProperty("--y", Math.sin(angle) * distance + "px");
    s.style.background = `hsl(${Math.random() * 360},100%,60%)`;

    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1200);
  }
}

document.addEventListener("mousemove", e => {
  basket.style.left = e.clientX - 20 + "px";
});

function createHeart() {
  if (popupShown) return;

  let heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * window.innerWidth + "px";
  gameArea.appendChild(heart);

  let pos = -40;

  let fall = setInterval(() => {
    pos += 4;
    heart.style.top = pos + "px";

    let h = heart.getBoundingClientRect();
    let b = basket.getBoundingClientRect();

    if (h.bottom >= b.top && h.left < b.right && h.right > b.left) {
      score++;
      heart.remove();
      clearInterval(fall);
      updateLevel();
    }

    if (pos > window.innerHeight) {
      heart.remove();
      clearInterval(fall);
    }
  }, 20);
}

setInterval(createHeart, 900);

function updateLevel() {
  levelBox.innerText = `Level: ${level} | Score: ${score}/${target}`;
  if (score >= target && !popupShown) {
    popupShown = true;
    showPopup();
  }
}

function showPopup() {
  popup.style.display = "block";
  popupImage.src = `photos/${level}.jpg`;
  memoryText.innerText = messages[level - 1];

  showPoppers();
  if (level === 10) showFinalFirecracker();  // 🔥 ONLY LEVEL 10
}

function nextLevel() {
  popup.style.display = "none";
  if (level === 10) { showFinalScreen(); return; }

  level++;
  score = 0;
  target += 5;
  popupShown = false;
  levelBox.innerText = `Level: ${level} | Score: 0/${target}`;
}

function showFinalScreen() {
  const final = document.getElementById("finalScreen");
  const typing = document.getElementById("typingText");
  final.style.display = "flex";

  let text = "You are my favorite memory, My happiest present, and My forever future 💞";
  let i = 0;

  let type = setInterval(() => {
    typing.innerText += text[i];
    if (++i >= text.length) clearInterval(type);
  }, 50);

  setInterval(() => {
    let h = document.createElement("div");
    h.className = "floatingHeart";
    h.innerText = "💖";
    h.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 4000);
  }, 300);
}
