"use strict";

/**********************
 EASY EDIT SECTION ❤️
**********************/
const HER_NAME = "Shrupie";
const YOUR_NAME = "Deepesh";

/**********************
 Helpers
**********************/
// Put this near the top (helpers section)
const _typingTimers = new WeakMap();

function typeText(el, text, speed = 90) {
  if (!el) return;

  // stop any previous typing on this element
  const prev = _typingTimers.get(el);
  if (prev) clearInterval(prev);

  el.textContent = "";
  let i = 0;

  const timer = setInterval(() => {
    el.textContent += text[i] ?? "";
    i++;

    if (i >= text.length) {
      clearInterval(timer);
      _typingTimers.delete(el);
    }
  }, speed);

  _typingTimers.set(el, timer);
}


/**********************
 Cursor glow follow
**********************/
const glow = document.querySelector(".cursor-glow");
let mx = innerWidth / 2,
  my = innerHeight / 2;
let cx = mx,
  cy = my;

addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
});

addEventListener(
  "touchmove",
  (e) => {
    if (e.touches.length) {
      mx = e.touches[0].clientX;
      my = e.touches[0].clientY;
    }
  },
  { passive: true }
);

(function animateGlow() {
  if (glow) {
    cx += (mx - cx) * 0.15;
    cy += (my - cy) * 0.15;
    glow.style.left = cx + "px";
    glow.style.top = cy + "px";
  }
  requestAnimationFrame(animateGlow);
})();

/**********************
 UI Elements
**********************/
const titleEl = document.getElementById("title");
const subEl = document.getElementById("subtitle");
const actionsEl = document.getElementById("actions");

function setActions(html) {
  if (actionsEl) actionsEl.innerHTML = html;
}

/**********************
 Popups
**********************/
const modalOverlay = document.createElement("div");
modalOverlay.className = "modal-overlay";
modalOverlay.innerHTML = `
  <div class="yes-heart">
    <div class="yes-heart-content">
      <h2 class="gradient-text">😌</h2>
      <p id="modalText"></p>
      <div class="actions">
        <button class="btn btn-primary heartbeat" id="modalBtn">Okay 💖</button>
      </div>
    </div>
  </div>`;
document.body.appendChild(modalOverlay);

const modalText = modalOverlay.querySelector("#modalText");
const modalBtn = modalOverlay.querySelector("#modalBtn");

function showPopup(msg, cb) {
  if (modalText) modalText.textContent = msg;
  modalOverlay.classList.add("show");
  modalBtn.onclick = () => {
    modalOverlay.classList.remove("show");
    cb && cb();
  };
}

/**********************
 YES popup
**********************/
const yesOverlay = document.createElement("div");
yesOverlay.className = "yes-overlay";
yesOverlay.innerHTML = `
  <div class="yes-heart">
    <div class="yes-heart-content">
      <h2 class="gradient-text">Finallyyy 💖</h2>
      <p id="yesText"></p>
      <div class="actions">
        <button class="btn btn-primary heartbeat" id="yesGoBtn">Okay 😚</button>
      </div>
    </div>
  </div>`;
document.body.appendChild(yesOverlay);

const yesText = yesOverlay.querySelector("#yesText");
const yesGoBtn = yesOverlay.querySelector("#yesGoBtn");

function showYesHeartPopup(n, cb) {
  if (yesText) {
    yesText.textContent =
      n === 0 ? "You didn’t even say no once 😳💕" : `Finally you said yes omfg 😚💗`;
  }
  yesOverlay.classList.add("show");
  yesGoBtn.onclick = () => {
    yesOverlay.classList.remove("show");
    cb && cb();
  };
}

/**********************
 Game Logic
**********************/
let noCount = 0;

const noMessages = [
  "pretty please 😔",
  "with a cherry on top? 👅",
  "i'll be sad :(",
  `${HER_NAME} pleaseeeeeeeeeeeeeeeeeeeeeeee 🥺💗`,
  "think about the children 🍆🍑",
  "i'm telling you anyway 😌",
];

typeText(titleEl, `For my babygirl`);
if (subEl) subEl.textContent = "I have something to tell youuuuu";

setActions(`
  <button class="btn btn-primary float" id="startBtn">Do you wanna know? 🫑</button>
  <button class="btn" id="nahBtn">Nah 🙈</button>
`);

document.getElementById("startBtn").onclick = revealLove;
document.getElementById("nahBtn").onclick = askToHearIt;

function askToHearIt() {
  noCount = 0;
  typeText(titleEl, "Do you want to knowww??");
  if (subEl) subEl.textContent = "please";

  setActions(`
    <button class="btn btn-primary heartbeat" id="yesBtn">Yes! 😚</button>
    <button class="btn" id="noBtn">No 🙈</button>
  `);

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");

  yesBtn.onclick = () => showYesHeartPopup(noCount, revealLove);
  noBtn.onclick = () => handleNo(yesBtn);
}

function handleNo(yesBtn) {
  noCount++;
  yesBtn.style.transform = `scale(${1 + Math.min(noCount * 0.12, 1)})`;
  if (subEl) subEl.textContent = noMessages[Math.min(noCount - 1, noMessages.length - 1)];
  if (noCount >= noMessages.length) showPopup("im telling you anyway 😌<4", revealLove);
}

function revealLove() {
  typeText(titleEl, "im a lil shy here it goes💖");
  if (subEl) subEl.textContent = `I LOVE YOU SO MUCH MY LIL RASMALAI ❤️`;
  setActions(`<button class="btn btn-primary heartbeat" id="finalBtn">Read my message 💌</button>`);
  document.getElementById("finalBtn").onclick = showFinalMessage;
}

function showFinalMessage() {
  typeText(titleEl, "To my lovely lil potato");
  if (subEl) {
    subEl.textContent =
      `Every moment I spend with is you is literally the best ever. ` +
      `I can't wait to spend the rest of my life with you :> — ${YOUR_NAME}`;
  }
  setActions("");
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}


/**********************
 Canvas Optimized ❤️ (Hearts + Flowers)
**********************/
const canvas = document.getElementById("fx");
const ctx = canvas.getContext("2d");

const MAX_PARTICLES = 100;
let running = true;

document.addEventListener("visibilitychange", () => {
  running = !document.hidden;
});

function resizeCanvas() {
  const dpr = Math.min(1.5, devicePixelRatio || 1);
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", resizeCanvas);
resizeCanvas();

/* Gradient cache for hearts */
const gradCache = new Map();
function heartGrad(s) {
  const k = Math.round(s);
  if (gradCache.has(k)) return gradCache.get(k);

  const g = ctx.createRadialGradient(0, -s * 0.2, s * 0.1, 0, 0, s * 1.2);
  g.addColorStop(0, "rgba(255,122,194,0.85)");
  g.addColorStop(0.6, "rgba(255,77,166,0.50)");
  g.addColorStop(1, "rgba(255,77,166,0)");
  gradCache.set(k, g);
  return g;
}

/* Particles */
const particles = [];

function drawHeart(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.a;

  ctx.fillStyle = heartGrad(p.s);
  ctx.beginPath();
  ctx.moveTo(0, p.s * 0.35);
  ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.2, p.s * 0.8, -p.s * 1.05, 0, -p.s * 0.55);
  ctx.bezierCurveTo(-p.s * 0.8, -p.s * 1.05, -p.s * 0.9, -p.s * 0.2, 0, p.s * 0.35);
  ctx.fill();

  ctx.restore();
}

function drawFlower(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.a;

  // Petals (simple + light)
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 5);

    const pg = ctx.createRadialGradient(0, -p.s * 0.35, p.s * 0.05, 0, 0, p.s * 1.1);
    pg.addColorStop(0, "rgba(255,210,235,0.75)");
    pg.addColorStop(0.6, "rgba(255,122,194,0.35)");
    pg.addColorStop(1, "rgba(255,77,166,0.06)");
    ctx.fillStyle = pg;

    ctx.beginPath();
    ctx.ellipse(0, -p.s * 0.45, p.s * 0.35, p.s * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Center
  const cg = ctx.createRadialGradient(0, 0, p.s * 0.05, 0, 0, p.s * 0.6);
  cg.addColorStop(0, "rgba(255, 240, 160, 0.75)");
  cg.addColorStop(1, "rgba(255, 180, 90, 0.12)");
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, 0, p.s * 0.22, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/* Spawn hearts + flowers */
setInterval(() => {
  if (particles.length >= MAX_PARTICLES) return;

  const type = Math.random() < 0.65 ? "heart" : "flower";

  particles.push({
    type,
    x: rand(0, innerWidth),
    y: innerHeight + 50,
    s: rand(10, 20),
    a: 0.55,
    rot: rand(-0.5, 0.5),
    vx: rand(-0.12, 0.12),
    vy: rand(0.25, 0.65),
    life: 0,
    ttl: rand(320, 520),
  });
}, 350);

/* Animation loop */
(function tick() {
  if (!running) return requestAnimationFrame(tick);

  // Soft fade trail (controls brightness + smoothness)
  ctx.fillStyle = "rgba(5,5,9,0.07)";
  ctx.fillRect(0, 0, innerWidth, innerHeight);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life++;

    p.x += p.vx;
    p.y -= p.vy;

    p.a = Math.max(0, 1 - p.life / p.ttl);

    if (p.type === "flower") drawFlower(p);
    else drawHeart(p);

    if (p.life > p.ttl || p.y < -80) particles.splice(i, 1);
  }

  requestAnimationFrame(tick);
})();

