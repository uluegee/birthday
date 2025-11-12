const correctDate = "2008-11-14";
const anniversary = new Date("2025-01-18T00:00:00");

const unlockBtn = document.getElementById("unlockBtn");
const lockScreen = document.getElementById("lockScreen");
const mainContent = document.getElementById("mainContent");
const errorMsg = document.getElementById("errorMsg");
const blowBtn = document.getElementById("blowBtn");
const flame = document.getElementById("flame");
const smokeCanvas = document.getElementById("smoke");
const ctx = smokeCanvas.getContext("2d");
const envelope = document.getElementById("envelope");
const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");

// === LOGIN + SMOOTH SCROLL ===
unlockBtn.addEventListener("click", () => {
  const input = document.getElementById("birthInput").value;
  const normalized = new Date(input).toISOString().slice(0, 10);

  if (normalized === correctDate) {
    errorMsg.textContent = "";
    lockScreen.classList.add("fade-out");

    setTimeout(() => {
      lockScreen.classList.add("hidden");
      mainContent.classList.remove("hidden");
      mainContent.classList.add("fade-in");

      // scrollt sanft zum Geschenkbereich
      document.querySelector(".hero").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 600);
  } else {
    errorMsg.textContent = "Falsches Datum 😢 Versuch es nochmal!";
  }
});

// === RAUCH ===
let smokeParticles = [];
function createSmoke() {
  smokeParticles = [];
  for (let i = 0; i < 40; i++) {
    smokeParticles.push({
      x: smokeCanvas.width / 2,
      y: smokeCanvas.height - 20,
      r: Math.random() * 8 + 2,
      o: 1,
      s: Math.random() * 0.5 + 0.5,
    });
  }
}
function drawSmoke() {
  ctx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);
  smokeParticles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,200,200,${p.o})`;
    ctx.fill();
    p.y -= p.s * 2;
    p.x += Math.sin(p.y / 10) * 0.8;
    p.o -= 0.01;
  });
  smokeParticles = smokeParticles.filter((p) => p.o > 0);
  if (smokeParticles.length > 0) requestAnimationFrame(drawSmoke);
}

// === KERZE ===
blowBtn.addEventListener("click", () => {
  flame.style.opacity = "0";
  createSmoke();
  drawSmoke();
});

// === BRIEF ===
envelope.addEventListener("click", () => letterModal.showModal());
closeLetter.addEventListener("click", () => letterModal.close());

// === TIMER ===
setInterval(() => {
  const now = new Date();
  const diff = now - anniversary;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = mins;
  document.getElementById("seconds").textContent = secs;
}, 1000);

// === SLIDE-IN ===
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.2 }
);
document.querySelectorAll(".slide-in").forEach((el) => observer.observe(el));
