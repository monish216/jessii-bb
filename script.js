const content = document.getElementById("page-content");
let historyStack = [];
let option8Clicks = 0;
let option9Scale = 1;

function renderPage(markup, remember = true) {
  if (remember && content.innerHTML) historyStack.push(content.innerHTML);
  content.innerHTML = markup;
  content.scrollIntoView({ behavior: "smooth", block: "center" });
}

function choice(number, label, action, extraClass = "") {
  return `<button class="choice ${extraClass}" type="button" onclick="${action}">
    <span class="number">${number}</span><span class="paw">🐾</span><span>${label}</span>
  </button>`;
}
function backButton() {
  return `<button class="back-button" type="button" onclick="goBack()">↶ go back a little</button>`;
}
function goBack() {
  if (!historyStack.length) return;
  content.innerHTML = historyStack.pop();
}
function home() {
  historyStack = [];
  option8Clicks = 0;
  option9Scale = 1;
  renderPage(`
    <div class="emoji-line">🐱 💗 🐾</div>
    <h1>JESSIIIIIII bigboss yengba loiraboo 🥺🥺</h1>
    <p class="subtitle">I have one very important question for you...</p>
    <div class="button-list">
      ${choice(1, "Loireeeee", "choose1()")}
      ${choice(2, "Loidri🥺", "choose2()", "secondary")}
    </div>
  `, false);
}
function choose1() {
  renderPage(`
    <div class="emoji-line">😽💕</div>
    <h2>AWWWWW nungyybrooooo 😘</h2>
    <p class="subtitle">hehehehe, now tell me...</p>
    <div class="button-list">
      ${choice(3, "nungyyyeee", "choose3()")}
      ${choice(4, "nungytedaa", "choose4()", "secondary")}
    </div>
    ${backButton()}
  `);
}
function choose2() {
  renderPage(`
    <div class="emoji-line">🥺🐾</div>
    <h2>Ohhhhhh noooo...</h2>
    <p class="subtitle">one more chance, please?</p>
    <div class="button-list">
      ${choice(5, "Loisllloooo dud 🥺🥺🥺🥺", "choose5()")}
    </div>
    ${backButton()}
  `);
}
function choose3() {
  renderPage(`
    <div class="emoji-line">💔🐱</div>
    <h2>Eiga wari snbadei hennaaa??????💔💔</h2>
    <p class="subtitle">answer carefully... this cat is watching 👀</p>
    <div class="button-list">
      ${choice(6, "HOIIII", "choose6()")}
      ${choice(7, "Nttehee", "choose7()", "secondary")}
    </div>
    ${backButton()}
  `);
}
function choose4() {
  renderPage(`
    <div class="emoji-line">💞🐈</div>
    <div class="message-stack">
      <div class="message-pill">Ohhhh kydedaa ei leisiD 😘😘</div>
      <div class="message-pill">eiga wari snra nungyrani 😍</div>
    </div>
    <div class="emoji-line">🌷💕🌷</div>
    ${backButton()}
  `);
}
function choose5() {
  option8Clicks = 0;
  option9Scale = 1;
  renderPage(`
    <div class="emoji-line">🐈‍⬛💗</div>
    <h2>Hehehe... choose wisely 😼</h2>
    <p class="subtitle">the more you try option 8, the more option 9 gets confident...</p>
    <div class="button-list">
      <button id="option8" class="choice" type="button" onclick="press8()">
        <span class="number">8</span><span class="paw">🐾</span><span>Tllee</span>
      </button>
      <button id="option9" class="choice big-choice secondary" type="button" onclick="choose9()">
        <span class="number">9</span><span class="paw">🐾</span><span>hoiieee</span>
      </button>
    </div>
    <p id="click-counter" class="subtitle">Option 8 attempts: 0 / 5</p>
    ${backButton()}
  `);
}
function press8() {
  const button8 = document.getElementById("option8");
  const button9 = document.getElementById("option9");
  const counter = document.getElementById("click-counter");
  if (!button8 || button8.classList.contains("exploded")) return;
  option8Clicks++;
  option9Scale = Math.min(option9Scale + 0.18, 2.15);
  button9.style.transform = `scale(${option9Scale})`;
  button9.style.zIndex = "2";
  counter.textContent = `Option 8 attempts: ${option8Clicks} / 5`;
  if (option8Clicks >= 5) {
    button8.classList.add("exploded");
    confettiBurst(button8);
    counter.textContent = "OPTION 8 HAS EXPLODED. THERE IS ONLY ONE CHOICE NOW 😹";
    setTimeout(() => { if (button8.isConnected) button8.remove(); }, 600);
  } else {
    button8.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }],
      { duration: 260 }
    );
  }
}
function choose9() {
  renderPage(`
    <div class="emoji-line">😼💗✨</div>
    <h1>HHEHEHEHE 😘😘</h1>
    <p class="subtitle">hehehehe, you chose correctly (obviously) 🐾</p>
    <div class="emoji-line">🐱💕🐱</div>
    ${backButton()}
  `);
}
function choose6() {
  renderPage(`
    <div class="emoji-line">🥺</div>
    <h1 class="result-caption">Ohhh freeee2🥺</h1>
    <img class="result-image" src="assets/broken-heart-cat.jpg" alt="A sad cream-coloured cat holding a broken heart">
    <p class="bottom-caption">Babyee💔</p>
    ${backButton()}
  `);
}
function choose7() {
  renderPage(`
    <div class="emoji-line">😘🐾</div>
    <img class="result-image" src="assets/thumbs-up-cat.jpg" alt="A cat giving a thumbs-up">
    <h1 class="result-caption">nungChee jesssiii se eid 😘</h1>
    ${backButton()}
  `);
}
function confettiBurst(origin) {
  const rect = origin.getBoundingClientRect();
  const symbols = ["💥", "💗", "🐾", "✨", "💕", "🌸"];
  for (let i = 0; i < 18; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.textContent = symbols[i % symbols.length];
    bit.style.left = `${rect.left + rect.width / 2}px`;
    bit.style.top = `${rect.top + rect.height / 2}px`;
    bit.style.setProperty("--x", `${(Math.random() - .5) * 260}px`);
    bit.style.setProperty("--y", `${(Math.random() - .5) * 210}px`);
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 900);
  }
}

home();
