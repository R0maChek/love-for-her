const heartButton = document.querySelector("#heartButton");
const loveButton = document.querySelector("#loveButton");
const loveMessage = document.querySelector("#loveMessage");
const closeMessage = document.querySelector("#closeMessage");
const restartButton = document.querySelector("#restartButton");
const reasons = document.querySelectorAll(".reason");
const orbit = document.querySelector("#loveOrbit");
const draggableHeart = document.querySelector("#draggableHeart");
const orbitCopy = document.querySelector("#orbitCopy");
const holdLove = document.querySelector("#holdLove");
const holdButton = document.querySelector("#holdButton");
const holdResult = document.querySelector("#holdResult");

heartButton.addEventListener("click", () => {
  document.querySelector("#letter").scrollIntoView({ behavior: "smooth" });
  createHearts(10);
});

reasons.forEach((reason) => {
  reason.addEventListener("click", () => {
    reason.classList.toggle("is-loved");
    const icon = reason.querySelector(".reason-heart");
    icon.textContent = reason.classList.contains("is-loved") ? "♥" : "♡";
  });
});

loveButton.addEventListener("click", () => {
  loveMessage.classList.add("is-open");
  createHearts(34);
});

closeMessage.addEventListener("click", () => {
  loveMessage.classList.remove("is-open");
});

restartButton.addEventListener("click", () => {
  loveMessage.classList.remove("is-open");

  reasons.forEach((reason) => {
    reason.classList.remove("is-loved");
    reason.querySelector(".reason-heart").textContent = "♡";
  });

  orbit.classList.remove("is-connected");
  orbitCopy.textContent = "Я знаходжу тебе завжди";
  draggableHeart.style.top = "auto";
  draggableHeart.style.bottom = "28px";
  draggableHeart.style.left = "34px";

  holdLove.classList.remove("is-complete");
  holdProgress = 0;
  holdResult.textContent = "Ще трохи ближче...";

  document.querySelector("#hero").scrollIntoView({ behavior: "smooth" });
});

let dragging = false;
let startX = 0;
let startY = 0;

function beginDrag(event) {
  dragging = true;
  const rect = draggableHeart.getBoundingClientRect();
  startX = event.clientX - rect.left;
  startY = event.clientY - rect.top;
  draggableHeart.setPointerCapture?.(event.pointerId);
}

function moveDrag(event) {
  if (!dragging) return;

  const orbitRect = orbit.getBoundingClientRect();
  let heartX = event.clientX - orbitRect.left - startX;
  let heartY = event.clientY - orbitRect.top - startY;

  heartX = Math.max(0, Math.min(orbitRect.width - 88, heartX));
  heartY = Math.max(0, Math.min(orbitRect.height - 88, heartY));

  draggableHeart.style.left = `${heartX}px`;
  draggableHeart.style.bottom = "auto";
  draggableHeart.style.top = `${heartY}px`;

  const heartRect = draggableHeart.getBoundingClientRect();
  const targetRect = document.querySelector(".orbit-target").getBoundingClientRect();
  const distance = Math.hypot(
    heartRect.left + heartRect.width / 2 - (targetRect.left + targetRect.width / 2),
    heartRect.top + heartRect.height / 2 - (targetRect.top + targetRect.height / 2)
  );

  if (distance < 70) connectOrbit();
}

function endDrag() {
  dragging = false;
  if (!orbit.classList.contains("is-connected")) {
    draggableHeart.style.top = "auto";
    draggableHeart.style.bottom = "28px";
    draggableHeart.style.left = "34px";
  }
}

function connectOrbit() {
  orbit.classList.add("is-connected");
  orbitCopy.textContent = "Знайшла своє місце ❤️";
  createHearts(8);
  dragging = false;
}

draggableHeart.addEventListener("pointerdown", beginDrag);
window.addEventListener("pointermove", moveDrag);
window.addEventListener("pointerup", endDrag);

let holdTimer;
let holdProgress = 0;

function startHold(event) {
  event.preventDefault();
  holdButton.classList.add("is-holding");
  holdResult.textContent = "Не відпускай...";
  holdTimer = window.setInterval(() => {
    holdProgress += 5;
    if (holdProgress >= 100) finishHold();
  }, 100);
}

function cancelHold() {
  window.clearInterval(holdTimer);
  if (!holdLove.classList.contains("is-complete")) {
    holdProgress = 0;
    holdButton.classList.remove("is-holding");
    holdResult.textContent = "Ще трохи ближче...";
  }
}

function finishHold() {
  window.clearInterval(holdTimer);
  holdProgress = 100;
  holdLove.classList.add("is-complete");
  holdButton.classList.remove("is-holding");
  holdResult.textContent = "Ми — ми навіки ❤️";
  createHearts(18);
  if (navigator.vibrate) navigator.vibrate([35, 30, 70]);
}

holdButton.addEventListener("pointerdown", startHold);
holdButton.addEventListener("pointerup", cancelHold);
holdButton.addEventListener("pointerleave", cancelHold);
holdButton.addEventListener("pointercancel", cancelHold);

function createHearts(count) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = i % 3 === 0 ? "♡" : "♥";
    heart.style.left = `${8 + Math.random() * 84}%`;
    heart.style.fontSize = `${14 + Math.random() * 28}px`;
    heart.style.setProperty("--duration", `${2.8 + Math.random() * 2}s`);
    heart.style.setProperty("--delay", `${Math.random() * 0.7}s`);
    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}
