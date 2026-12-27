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
const screens = Array.from(document.querySelectorAll(".story-screen"));
const progressDots = Array.from(document.querySelectorAll(".progress-dot"));
const levelBadge = document.querySelector("#levelBadge");
const levelToast = document.querySelector("#levelToast");
const levelToastTitle = document.querySelector("#levelToastTitle");
let currentScreen = 0;
let unlockedScreen = 0;
updateProgress();

heartButton.addEventListener("click", () => {
  unlockScreen(1, "Лист для тебе");
  createHearts(10);
});

function showScreen(index) {
  if (index < 0 || index >= screens.length || index === currentScreen) return;
  if (index > unlockedScreen) {
    shakeProgress();
    return;
  }
  const previous = screens[currentScreen];
  const next = screens[index];
  const movingDown = index > currentScreen;

  previous.classList.remove("is-active");
  previous.classList.add(movingDown ? "is-leaving-up" : "is-leaving-down");
  next.classList.remove("is-leaving-up", "is-leaving-down");

  window.setTimeout(() => {
    next.classList.add("is-active");
  }, 20);

  window.setTimeout(() => {
    previous.classList.remove("is-leaving-up", "is-leaving-down");
  }, 700);

  currentScreen = index;
  progressDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });
  levelBadge.textContent = `РІВЕНЬ ${index + 1}`;
  levelBadge.classList.remove("is-popping");
}

function unlockScreen(index, title) {
  if (index <= unlockedScreen) {
    showScreen(index);
    return;
  }

  unlockedScreen = index;
  levelToastTitle.textContent = title;
  levelToast.classList.add("is-visible");
  levelBadge.classList.add("is-popping");
  updateProgress();
  createHearts(12);

  window.setTimeout(() => {
    levelToast.classList.remove("is-visible");
  }, 1700);

  window.setTimeout(() => {
    showScreen(index);
  }, 650);
}

function updateProgress() {
  progressDots.forEach((dot, index) => {
    dot.classList.toggle("is-locked", index > unlockedScreen);
  });
}

function shakeProgress() {
  progressDots.forEach((dot) => dot.classList.remove("is-active"));
  progressDots[unlockedScreen].classList.add("is-active");
  levelBadge.animate(
    [
      { transform: "translateX(-50%) translateX(-5px)" },
      { transform: "translateX(-50%) translateX(5px)" },
      { transform: "translateX(-50%)" }
    ],
    { duration: 220 }
  );
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => {
    if (currentScreen === 1) {
      unlockScreen(2, "Причини кохання");
    } else if (currentScreen === 2) {
      const lovedCount = document.querySelectorAll(".reason.is-loved").length;
      if (lovedCount === reasons.length) {
        unlockScreen(3, "Потягни серце");
      } else {
        shakeProgress();
      }
    } else if (currentScreen === 3) {
      if (orbit.classList.contains("is-connected")) {
        unlockScreen(4, "Утримай надію");
      } else {
        shakeProgress();
      }
    } else if (currentScreen === 4) {
      if (holdLove.classList.contains("is-complete")) {
        unlockScreen(5, "Останній рівень");
      } else {
        shakeProgress();
      }
    } else {
      showScreen(currentScreen + 1);
    }
  });
});

progressDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showScreen(index));
});

let touchStartY = 0;
let touchStartX = 0;

window.addEventListener("touchstart", (event) => {
  touchStartY = event.changedTouches[0].clientY;
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

window.addEventListener("touchend", (event) => {
  const endY = event.changedTouches[0].clientY;
  const endX = event.changedTouches[0].clientX;
  const deltaY = touchStartY - endY;
  const deltaX = touchStartX - endX;

  if (Math.abs(deltaY) > 55 && Math.abs(deltaY) > Math.abs(deltaX) * 1.15) {
    showScreen(currentScreen + (deltaY > 0 ? 1 : -1));
  }
}, { passive: true });

reasons.forEach((reason) => {
  reason.addEventListener("click", () => {
    reason.classList.toggle("is-loved");
    const icon = reason.querySelector(".reason-heart");
    icon.textContent = reason.classList.contains("is-loved") ? "♥" : "♡";
    if (document.querySelectorAll(".reason.is-loved").length === reasons.length) {
      createHearts(8);
      unlockScreen(3, "Потягни серце");
    }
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
  unlockedScreen = 0;
  updateProgress();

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

  showScreen(0);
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
  unlockScreen(4, "Утримай надію");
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
  unlockScreen(5, "Останній рівень");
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
