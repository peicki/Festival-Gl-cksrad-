const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinButton = document.getElementById("spinButton");
const againButton = document.getElementById("againButton");
const resultCard = document.getElementById("resultCard");
const statusText = document.getElementById("status");
const extraJoke = document.getElementById("extraJoke");
const confettiLayer = document.getElementById("confetti");

const prizes = [
  { label: "BUGATTI", emoji: "🏎️" },
  { label: "VILLA", emoji: "🏝️" },
  { label: "10.000 €", emoji: "💶" },
  { label: "FREIBIER", emoji: "🍺" },
  { label: "MONDFLUG", emoji: "🚀" },
  { label: "VIP PASS", emoji: "🎫" },
  { label: "YACHT", emoji: "🛥️" },
  { label: "HIGH FIVE", emoji: "✋" }
];

const colors = [
  "#ff3cac", "#784ba0", "#2bdbff", "#00c9a7",
  "#ffd166", "#ff7b54", "#4d7cff", "#64f4ac"
];

const winningIndex = 7; // HIGH FIVE
const segmentAngle = (Math.PI * 2) / prizes.length;
let currentRotation = 0;
let spinCount = Number(localStorage.getItem("festivalSpinCount") || 0);
let spinning = false;

function drawWheel() {
  const size = canvas.width;
  const center = size / 2;
  const radius = center - 24;

  ctx.clearRect(0, 0, size, size);

  ctx.save();
  ctx.translate(center, center);

  for (let i = 0; i < prizes.length; i++) {
    const start = -Math.PI / 2 + i * segmentAngle;
    const end = start + segmentAngle;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,.86)";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.save();
    ctx.rotate(start + segmentAngle / 2);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    ctx.font = "900 32px system-ui, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0,0,0,.55)";
    ctx.shadowBlur = 8;
    ctx.fillText(prizes[i].label, radius - 52, -12);

    ctx.font = "48px system-ui, sans-serif";
    ctx.fillText(prizes[i].emoji, radius - 62, 34);
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.lineWidth = 22;
  ctx.strokeStyle = "#f8e7a1";
  ctx.shadowColor = "rgba(255,209,102,.55)";
  ctx.shadowBlur = 20;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius - 13, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.stroke();

  ctx.restore();
}

function normalizeDeg(value) {
  return ((value % 360) + 360) % 360;
}

function targetRotationForIndex(index) {
  // Mittelpunkt des Gewinnersegments oben am Zeiger ausrichten.
  const segmentDeg = 360 / prizes.length;
  const centerOfSegment = index * segmentDeg + segmentDeg / 2;
  return normalizeDeg(360 - centerOfSegment);
}

function getJoke(count) {
  if (count === 1) return "Bitte nicht alles auf einmal ausgeben.";
  if (count === 2) return "Unglaublich: Schon wieder derselbe Hauptgewinn.";
  if (count === 3) return "Alle Bugattis sind leider bereits vergriffen.";
  if (count === 5) return "Unser Anwalt bestätigt: Das Rad ist völlig unparteiisch.";
  if (count === 7) return "Du bist offiziell optimistischer als unser Gewinnbudget.";
  if (count >= 10) return "🏆 Achievement: Unverbesserlicher Festival-Optimist.";
  return "High Fives sind heute besonders wertstabil.";
}

function launchConfetti() {
  confettiLayer.innerHTML = "";
  const confettiColors = ["#ff3cac", "#2bdbff", "#ffd166", "#64f4ac", "#ffffff", "#9a6bff"];

  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.animationDuration = (2.2 + Math.random() * 2.2) + "s";
    piece.style.animationDelay = (Math.random() * .45) + "s";
    piece.style.setProperty("--drift", ((Math.random() - .5) * 260) + "px");
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confettiLayer.appendChild(piece);
  }

  setTimeout(() => confettiLayer.innerHTML = "", 5000);
}

function spinWheel() {
  if (spinning) return;

  spinning = true;
  spinCount += 1;
  localStorage.setItem("festivalSpinCount", String(spinCount));

  spinButton.disabled = true;
  resultCard.classList.add("hidden");
  statusText.textContent = "Gewinn wird ausgelost … nicht blinzeln!";
  spinButton.querySelector("span").textContent = "LÄUFT";

  const target = targetRotationForIndex(winningIndex);
  const currentNormalized = normalizeDeg(currentRotation);
  let delta = target - currentNormalized;
  if (delta < 0) delta += 360;

  // Viele volle Umdrehungen + exakt auf HIGH FIVE.
  const fullTurns = 7 + Math.floor(Math.random() * 3);
  currentRotation += fullTurns * 360 + delta;

  canvas.style.transform = `rotate(${currentRotation}deg)`;

  window.setTimeout(() => {
    spinning = false;
    spinButton.disabled = false;
    spinButton.querySelector("span").textContent = "DREHEN";
    statusText.textContent = "Jackpot bestätigt. Das Finanzamt wurde nicht informiert.";
    extraJoke.textContent = getJoke(spinCount);
    resultCard.classList.remove("hidden");
    launchConfetti();
    resultCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 7300);
}

spinButton.addEventListener("click", spinWheel);
againButton.addEventListener("click", () => {
  resultCard.classList.add("hidden");
  statusText.textContent = "Noch eine absolut seriöse Ziehung.";
  window.setTimeout(spinWheel, 250);
});

drawWheel();
