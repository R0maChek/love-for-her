const levelNumber = document.querySelector("#levelNumber");
const progressFill = document.querySelector("#progressFill");
const levelCard = document.querySelector("#levelCard");
const levelKicker = document.querySelector("#levelKicker");
const levelTitle = document.querySelector("#levelTitle");
const levelSubtitle = document.querySelector("#levelSubtitle");
const playArea = document.querySelector("#playArea");
const taskResult = document.querySelector("#taskResult");
const nextButton = document.querySelector("#nextButton");
const nextLabel = document.querySelector("#nextLabel");
const levelPopup = document.querySelector("#levelPopup");
const popupTitle = document.querySelector("#popupTitle");
const restartButton = document.querySelector("#restartButton");
const muteButton = document.querySelector("#muteButton");
const finalScreen = document.querySelector("#finalScreen");
const finalHeart = document.querySelector("#finalHeart");
const restartFinal = document.querySelector("#restartFinal");

const levels = [
  { kicker:"ПЕРШИЙ ШТРИХ", title:"Серце прокинулось", subtitle:"Торкнись його п’ять разів", kind:"tap", count:5, result:"Воно вже б’ється частіше" },
  { kicker:"ТВОЯ ЄДИНА", title:"Що робить день теплішим?", subtitle:"Обери найправильніше", kind:"choice", choices:["Твоя посмішка","Добре слово","Твоя присутність"], correct:2, result:"Саме це — ти" },
  { kicker:"ЛОВИ ТЕПЛО", title:"Спіймай всі зірочки", subtitle:"Збери всі 6 маленьких зірок", kind:"catch", count:6, result:"У тебе зірки в руках" },
  { kicker:"ОБІЙМИ", title:"Почувайся вдома", subtitle:"Утримуй серце дві секунди", kind:"hold", seconds:2, result:"Так тепло поруч із тобою" },
  { kicker:"НІЖНІСТЬ", title:"Знайди свій настрій", subtitle:"Натисни символи у потрібному порядку", kind:"sequence", icons:["☾","♡","✦"], result:"Мелодія кохання" },
  { kicker:"НАБЛИЖАЙСЯ", title:"Серце знайде дорогу", subtitle:"Потягни серце до центру", kind:"drag", result:"Між нами вже коротша відстань" },
  { kicker:"МІЙ СУЗІР’Я", title:"З’єднай усі точки", subtitle:"Натисни на всі зорі", kind:"constellation", count:7, result:"Ми у всіх зірках" },
  { kicker:"НІЖНЕ ПИТАННЯ", title:"Що я хочу робити з тобою?", subtitle:"Обери відповідь для серця", kind:"choice", choices:["Сміятися","Триматися за руки","Відкривати світ"], correct:1, result:"Усе разом" },
  { kicker:"КВІТОЧКА", title:"Зберемо букет", subtitle:"Торкнись усіх квітів", kind:"flowers", count:6, result:"Для тебе найніжніший букет" },
  { kicker:"НАМ ПОТРІБНО", title:"Тримаймося міцніше", subtitle:"Утримай обіймочку три секунди", kind:"hold", seconds:3, result:"Ніколи не відпущу" },
  { kicker:"МОЄ ЧИСЛО", title:"Яке число між нами?", subtitle:"Обери одне серце", kind:"choice", choices:["Один світ","Два серця","Одна мить"], correct:1, result:"Два серця — один шлях" },
  { kicker:"СЕКРЕТНА КОМБІНАЦІЯ", title:"Збери нашу мелодію", subtitle:"По черзі натисни ♡, ✦, ☾", kind:"sequence", icons:["♡","✦","☾"], result:"Ти чуєш? Це ми" },
  { kicker:"СЛОВА ДЛЯ ТЕБЕ", title:"Знайди головне слово", subtitle:"Торкнись слів у правильному настрої", kind:"secret", words:["ти","моя","усмішка","домівка"], result:"Моя домівка — ти" },
  { kicker:"МІСЯЦЬ ДО ЗОРІ", title:"Поверни світло туди", subtitle:"Потягни місяць до зорі", kind:"drag", result:"Навіть ніч стає світлішою" },
  { kicker:"ЗБЕРИ ТЕПЛО", title:"Стань сонечком", subtitle:"Натисни на 5 теплих промінців", kind:"collect", count:5, result:"Світло твоє" },
  { kicker:"НАША ОБІЦЯНКА", title:"Що наважуся сказати?", subtitle:"Обери фразу на віки", kind:"choice", choices:["Буду поруч","Пам’ятати тебе","Любити щиро"], correct:2, result:"Буду поруч завжди" },
  { kicker:"МАГІЯ", title:"Зіграй три ніжності", subtitle:"Натисни символи: ☺, ♡, ♡", kind:"sequence", icons:["☺","♡","♡"], result:"Одна усмішка і два обійми" },
  { kicker:"МІЙ ОБЕРІГ", title:"Залишаємося близько", subtitle:"Утримай пульс кохання чотири секунди", kind:"hold", seconds:4, result:"Мій оберіг — твоє серце" },
  { kicker:"УСІ МОЇ ДНИ", title:"Знайди їх у крапках", subtitle:"Зберіть 7 маленьких сердець", kind:"collect", count:7, result:"Кожен день починається з тебе" },
  { kicker:"ОСТАННІЙ РИВЕНЬ", title:"Ти пройшла все", subtitle:"Натисни останнє серце три рази", kind:"tap", count:3, result:"Фінальне відчуття" }
];

let current = 0;
let muted = false;
let popupTimer = null;

function burst(count = 10) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = i % 3 ? "♥" : "♡";
    heart.style.cssText = `position:fixed;z-index:70;left:${8 + Math.random()*84}%;bottom:-30px;color:var(--pink);font-size:${14+Math.random()*20}px;pointer-events:none;animation:floaty ${2.2+Math.random()*1.8}s ease-out forwards`;
    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}

function tone(frequency = 440) {
  if (muted) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.018, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .18);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + .18);
  } catch (_) {}
}

function completeLevel() {
  nextButton.disabled = false;
  nextButton.classList.add("is-ready");
  nextLabel.textContent = current === levels.length - 1 ? "Завершити гру" : "Наступний рівень";
  taskResult.textContent = levels[current].result;
  popupTitle.textContent = levels[current].title;
  levelPopup.hidden = false;
  levelPopup.classList.add("is-visible");
  burst(12);
  tone(660);
  window.clearTimeout(popupTimer);
  popupTimer = window.setTimeout(() => {
    levelPopup.classList.remove("is-visible");
    levelPopup.hidden = true;
  }, 1300);
}

function resetNext() {
  nextButton.disabled = true;
  nextButton.classList.remove("is-ready");
  nextLabel.textContent = "Виконай завдання";
  taskResult.textContent = "";
  levelPopup.classList.remove("is-visible");
  levelPopup.hidden = true;
}

function renderLevel() {
  resetNext();
  levelCard.classList.remove("is-changing");
  void levelCard.offsetWidth;
  levelCard.classList.add("is-changing");

  const level = levels[current];
  levelNumber.textContent = String(current + 1).padStart(2, "0");
  progressFill.style.width = `${((current + 1) / levels.length) * 100}%`;
  levelKicker.textContent = level.kicker;
  levelTitle.textContent = level.title;
  const nicknameLevels = [1, 4, 8, 12, 16, 19];
  const firstLetter = level.subtitle.charAt(0).toLowerCase();
  levelSubtitle.textContent = nicknameLevels.includes(current)
    ? `сонечко, ${firstLetter}${level.subtitle.slice(1)}`
    : level.subtitle;
  playArea.innerHTML = "";

  if (level.kind === "tap") renderTap(level);
  if (level.kind === "choice") renderChoice(level);
  if (level.kind === "catch") renderCatch(level);
  if (level.kind === "hold") renderHold(level);
  if (level.kind === "sequence") renderSequence(level);
  if (level.kind === "drag") renderDrag(level);
  if (level.kind === "constellation") renderConstellation(level);
  if (level.kind === "flowers") renderFlowers(level);
  if (level.kind === "collect") renderCollect(level);
  if (level.kind === "secret") renderSecret(level);
}

function renderTap(level) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "big-heart";
  button.textContent = "♥";
  let taps = 0;
  button.addEventListener("click", () => {
    taps++;
    taskResult.textContent = `${taps} / ${level.count}`;
    tone(430 + taps * 35);
    burst(2);
    button.style.transform = `scale(${1 - taps * .012})`;
    if (taps >= level.count) completeLevel();
  });
  playArea.appendChild(button);
}

function renderChoice(level) {
  const grid = document.createElement("div");
  grid.className = "choice-grid";
  level.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = choice;
    button.addEventListener("click", () => {
      grid.querySelectorAll(".choice-button").forEach((item) => item.classList.remove("is-chosen"));
      button.classList.add("is-chosen");
      tone(index === level.correct ? 560 : 330);
      if (index === level.correct) {
        window.setTimeout(completeLevel, 260);
      } else {
        taskResult.textContent = "Спробуй ще раз";
      }
    });
    grid.appendChild(button);
  });
  playArea.appendChild(grid);
}

function renderCatch(level) {
  const grid = document.createElement("div");
  grid.className = "star-grid";
  let found = 0;
  for (let i = 0; i < level.count; i++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tiny-action";
    button.textContent = "✦";
    button.addEventListener("click", () => {
      if (button.classList.contains("is-found")) return;
      button.classList.add("is-found");
      found++;
      taskResult.textContent = `${found} / ${level.count}`;
      tone(500 + found * 30);
      if (found === level.count) completeLevel();
    });
    grid.appendChild(button);
  }
  playArea.appendChild(grid);
}

function renderHold(level) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "hold-control";
  button.innerHTML = `<span class="hold-fill"></span><span>утримуй</span>`;
  const fill = button.querySelector(".hold-fill");
  let timer = null;
  let progress = 0;

  function start(event) {
    event.preventEventDefault();
    timer = window.setInterval(() => {
      progress += 50;
      fill.style.height = `${Math.min(100, progress / (level.seconds * 1000) * 100)}%`;
      if (progress >= level.seconds * 1000) {
        window.clearInterval(timer);
        timer = null;
        completeLevel();
        if (navigator.vibrate) navigator.vibrate(45);
      }
    }, 50);
  }
  function stop() {
    window.clearInterval(timer);
    timer = null;
    if (!nextButton.classList.contains("is-ready")) {
      progress = 0;
      fill.style.height = "0";
      taskResult.textContent = "Утримай трохи довше";
    }
  }
  button.addEventListener("pointerdown", start);
  button.addEventListener("pointerup", stop);
  button.addEventListener("pointerleave", stop);
  button.addEventListener("pointercancel", stop);
  playArea.appendChild(button);
}

function renderSequence(level) {
  const row = document.createElement("div");
  row.className = "sequence-row";
  let step = 0;
  level.icons.forEach((icon, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sequence-button";
    button.textContent = icon;
    button.addEventListener("click", () => {
      if (button.classList.contains("is-used")) return;
      if (index === step) {
        button.classList.add("is-used");
        step++;
        tone(480 + step * 50);
        if (step === level.icons.length) completeLevel();
      } else {
        taskResult.textContent = "Ще раз з початку";
        step = 0;
        row.querySelectorAll(".sequence-button").forEach((item) => item.classList.remove("is-used"));
      }
    });
    row.appendChild(button);
  });
  playArea.appendChild(row);
}

function renderDrag(level) {
  const zone = document.createElement("div");
  zone.className = "drag-zone";
  zone.innerHTML = `<button class="orbit-heart" type="button">${current === 13 ? "☾" : "♥"}</button><div class="drag-target">${current === 13 ? "✦" : "ТУТ Я"}</div>`;
  const heart = zone.querySelector(".orbit-heart");
  const target = zone.querySelector(".drag-target");
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  function begin(event) {
    dragging = true;
    const rect = heart.getBoundingClientRect();
    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;
    heart.setPointerCapture?.(event.pointerId);
  }
  function move(event) {
    if (!dragging) return;
    const zoneRect = zone.getBoundingClientRect();
    let x = event.clientX - zoneRect.left - offsetX;
    let y = event.clientY - zoneRect.top - offsetY;
    x = Math.max(0, Math.min(zoneRect.width - heart.offsetWidth, x));
    y = Math.max(0, Math.min(zoneRect.height - heart.offsetHeight, y));
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    const heartRect = heart.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const distance = Math.hypot(
      heartRect.left + heartRect.width/2 - (targetRect.left + targetRect.width/2),
      heartRect.top + heartRect.height/2 - (targetRect.top + targetRect.height/2)
    );
    if (distance < 64) {
      dragging = false;
      zone.classList.add("is-connected");
      completeLevel();
    }
  }
  function stop() {
    dragging = false;
  }
  heart.addEventListener("pointerdown", begin);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", stop);
  playArea.appendChild(zone);
}

function renderConstellation(level) {
  const grid = document.createElement("div");
  grid.className = "star-grid";
  let found = 0;
  for (let i = 0; i < level.count; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "constellation-dot";
    dot.textContent = i % 2 ? "·" : "✦";
    dot.addEventListener("click", () => {
      if (dot.classList.contains("is-found")) return;
      dot.classList.add("is-found");
      found++;
      taskResult.textContent = `${found} / ${level.count}`;
      tone(470 + found * 25);
      if (found === level.count) completeLevel();
    });
    grid.appendChild(dot);
  }
  playArea.appendChild(grid);
}

function renderFlowers(level) {
  const grid = document.createElement("div");
  grid.className = "flower-grid";
  let found = 0;
  const flowers = ["✿","❀","✾","❁","🌸","✿"];
  flowers.slice(0, level.count).forEach((flower) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "flower";
    button.textContent = flower;
    button.addEventListener("click", () => {
      if (button.classList.contains("is-found")) return;
      button.classList.add("is-found");
      found++;
      taskResult.textContent = `${found} / ${level.count}`;
      tone(510 + found * 30);
      if (found === level.count) completeLevel();
    });
    grid.appendChild(button);
  });
  playArea.appendChild(grid);
}

function renderCollect(level) {
  const grid = document.createElement("div");
  grid.className = "star-grid";
  let found = 0;
  for (let i = 0; i < level.count; i++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tiny-action";
    button.textContent = "♥";
    button.addEventListener("click", () => {
      if (button.classList.contains("is-found")) return;
      button.classList.add("is-found");
      found++;
      taskResult.textContent = `${found} / ${level.count}`;
      tone(490 + found * 28);
      if (found === level.count) completeLevel();
    });
    grid.appendChild(button);
  }
  playArea.appendChild(grid);
}

function renderSecret(level) {
  const grid = document.createElement("div");
  grid.className = "word-grid";
  const order = ["ти","моя","усмішка","домівка"];
  let step = 0;
  order.forEach((word) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secret-word";
    button.textContent = word;
    button.style.fontSize = "14px";
    button.addEventListener("click", () => {
      if (word !== order[step]) {
        taskResult.textContent = "Зміни порядок";
        step = 0;
        grid.querySelectorAll(".secret-word").forEach((item) => item.classList.remove("is-used"));
        return;
      }
      button.classList.add("is-used");
      step++;
      tone(520 + step * 35);
      if (step === order.length) completeLevel();
    });
    grid.appendChild(button);
  });
  playArea.appendChild(grid);
}

nextButton.addEventListener("click", () => {
  if (nextButton.disabled) return;
  if (current === levels.length - 1) {
    finalScreen.hidden = false;
    finalScreen.classList.add("is-visible");
    burst(40);
  } else {
    current++;
    renderLevel();
  }
});

restartButton.addEventListener("click", () => {
  current = 0;
  finalScreen.hidden = true;
  finalScreen.classList.remove("is-visible");
  renderLevel();
});

restartFinal.addEventListener("click", () => {
  finalScreen.hidden = true;
  finalScreen.classList.remove("is-visible");
  current = 0;
  renderLevel();
});

finalHeart.addEventListener("click", () => {
  burst(25);
  tone(720);
  if (navigator.vibrate) navigator.vibrate([35,25,35]);
});

muteButton.addEventListener("click", () => {
  muted = !muted;
  muteButton.textContent = muted ? "♩" : "♪";
});

const floatStyle = document.createElement("style");
floatStyle.textContent = `@keyframes floaty{0%{transform:translateY(0) rotate(0) scale(.7);opacity:0}12%{opacity:1}100%{transform:translateY(-105vh) rotate(24deg) scale(1.2);opacity:0}}`;
document.head.appendChild(floatStyle);

renderLevel();
