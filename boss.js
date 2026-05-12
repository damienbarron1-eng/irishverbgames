const fightQuestions = [
  {
    tense: "Past tense",
    question: "Translate: I cleaned",
    hint: "Glan = to clean",
    answer: "Ghlan mé",
    choices: ["Ghlan mé", "Glanann mé", "Glanfaidh mé", "Ghlanfainn"]
  },
  {
    tense: "Past tense",
    question: "Translate: You did not lose",
    hint: "Caill = to lose",
    answer: "Níor chaill tú",
    choices: ["Níor chaill tú", "Ní chailleann tú", "Ní chaillfidh tú", "Ní chaillfeá"]
  },
  {
    tense: "Question",
    question: "Translate: Did he drink?",
    hint: "Ól = to drink",
    answer: "Ar ól sé?",
    choices: ["Ar ól sé?", "An ólann sé?", "An ólfaidh sé?", "An ólfadh sé?"]
  },
  {
    tense: "Irregular verbs",
    question: "Translate: We went",
    hint: "Téigh = to go",
    answer: "Chuamar",
    choices: ["Chuamar", "Téimid", "Rachaimid", "Rachaimis"]
  },
  {
    tense: "Irregular verbs",
    question: "Translate: You did not give",
    hint: "Tabhair = to give",
    answer: "Níor thug tú",
    choices: ["Níor thug tú", "Ní thugann tú", "Ní thabharfaidh tú", "Ní thabharfá"]
  },
  {
    tense: "Past tense question",
    question: "Translate: Did you do?",
    hint: "Déan = to do / make",
    answer: "An ndearna tú?",
    choices: ["An ndearna tú?", "An ndéanann tú?", "An ndéanfaidh tú?", "An ndéanfá?"]
  },
  {
    tense: "Past tense",
    question: "Translate: They bought",
    hint: "Ceannaigh = to buy",
    answer: "Cheannaigh siad",
    choices: ["Cheannaigh siad", "Ceannaíonn siad", "Ceannóidh siad", "Cheannódh siad"]
  },
  {
    tense: "Present tense",
    question: "Translate: We close",
    hint: "Dún = to close",
    answer: "Dúnaimid",
    choices: ["Dúnaimid", "Dhúnamar", "Dúnfaimid", "Dhúnfaimis"]
  },
  {
    tense: "Future tense",
    question: "Translate: I will leave",
    hint: "Fág = to leave",
    answer: "Fágfaidh mé",
    choices: ["Fágfaidh mé", "D'fhág mé", "Fágaim", "D'fhágfainn"]
  },
  {
    tense: "Conditional mood",
    question: "Translate: I would cut",
    hint: "Gearr = to cut",
    answer: "Ghearrfainn",
    choices: ["Ghearrfainn", "Ghearr mé", "Gearraim", "Gearrfaidh mé"]
  },
  {
    tense: "Present negative",
    question: "Translate: He does not understand",
    hint: "Tuig = to understand",
    answer: "Ní thuigeann sé",
    choices: ["Ní thuigeann sé", "Níor thuig sé", "Ní thuigfidh sé", "Ní thuigfeadh sé"]
  },
  {
    tense: "Future negative",
    question: "Translate: They will not spend",
    hint: "Caith = to spend / wear / throw",
    answer: "Ní chaithfidh siad",
    choices: ["Ní chaithfidh siad", "Níor chaith siad", "Ní chaitheann siad", "Ní chaithfidís"]
  },
  {
    tense: "Conditional negative",
    question: "Translate: She would not drink",
    hint: "Ól = to drink",
    answer: "Ní ólfadh sí",
    choices: ["Ní ólfadh sí", "Níor ól sí", "Ní ólann sí", "Ní ólfaidh sí"]
  },
  {
    tense: "Present question",
    question: "Translate: Does she keep?",
    hint: "Coimeád = to keep",
    answer: "An gcoimeádann sí?",
    choices: ["An gcoimeádann sí?", "Ar choimeád sí?", "An gcoimeádfaidh sí?", "An gcoimeádfadh sí?"]
  },
  {
    tense: "Future question",
    question: "Translate: Will she wear?",
    hint: "Caith = to wear / spend / throw",
    answer: "An gcaithfidh sí?",
    choices: ["An gcaithfidh sí?", "Ar chaith sí?", "An gcaitheann sí?", "An gcaithfeadh sí?"]
  },
  {
    tense: "Conditional question",
    question: "Translate: Would you steal?",
    hint: "Goid = to steal",
    answer: "An ngoidfeá?",
    choices: ["An ngoidfeá?", "Ar ghoid tú?", "An ngoidfidh tú?", "An ngoidíonn tú?"]
  },
  {
    tense: "Irregular verbs",
    question: "Translate: They will not go",
    hint: "Téigh = to go",
    answer: "Ní rachaidh siad",
    choices: ["Ní rachaidh siad", "Ní dheachaigh siad", "Ní théann siad", "Ní rachaidís"]
  },
  {
    tense: "Irregular verbs",
    question: "Translate: They would not come",
    hint: "Tar = to come",
    answer: "Ní thiocfaidís",
    choices: ["Ní thiocfaidís", "Níor tháinig siad", "Ní thagann siad", "Ní thiocfaidh siad"]
  },
  {
    tense: "Future question",
    question: "Translate: Will they get up?",
    hint: "Éirigh = to get up",
    answer: "An éireoidh siad?",
    choices: ["An éireoidh siad?", "Ar éirigh siad?", "An éiríonn siad?", "An éireoidís?"]
  },
  {
    tense: "Conditional question",
    question: "Translate: Would she open?",
    hint: "Oscail = to open",
    answer: "An osclódh sí?",
    choices: ["An osclódh sí?", "Ar oscail sí?", "An osclaíonn sí?", "An osclóidh sí?"]
  }
];

const maxHp = 100;
const questionSeconds = 10;

const state = {
  playerHp: maxHp,
  bossHp: maxHp,
  questionIndex: 0,
  timeLeft: questionSeconds,
  locked: false,
  deck: [],
  timerId: null,
  hits: 0
};

const els = {
  playerHp: document.querySelector("#playerHp"),
  bossHp: document.querySelector("#bossHp"),
  playerHpText: document.querySelector("#playerHpText"),
  bossHpText: document.querySelector("#bossHpText"),
  timer: document.querySelector("#timer"),
  tenseTag: document.querySelector("#tenseTag"),
  questionText: document.querySelector("#questionText"),
  hintText: document.querySelector("#hintText"),
  answers: document.querySelector("#answers"),
  fightText: document.querySelector("#fightText"),
  player: document.querySelector("#player"),
  boss: document.querySelector("#boss"),
  hitBurst: document.querySelector("#hitBurst"),
  resultModal: document.querySelector("#resultModal"),
  resultTitle: document.querySelector("#resultTitle"),
  resultText: document.querySelector("#resultText"),
  restart: document.querySelector("#restart")
};

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function updateBars() {
  els.playerHp.style.width = `${state.playerHp}%`;
  els.bossHp.style.width = `${state.bossHp}%`;
  els.playerHpText.textContent = state.playerHp;
  els.bossHpText.textContent = state.bossHp;
}

function setButtonsDisabled(disabled) {
  [...els.answers.children].forEach((button) => {
    button.disabled = disabled;
  });
}

function animateHit(attacker, defender, word) {
  attacker.classList.remove("attack");
  defender.classList.remove("hurt");
  void attacker.offsetWidth;
  attacker.classList.add("attack");
  defender.classList.add("hurt");
  els.hitBurst.textContent = word;
  els.hitBurst.classList.add("show");

  window.setTimeout(() => {
    els.hitBurst.classList.remove("show");
    attacker.classList.remove("attack");
    defender.classList.remove("hurt");
  }, 420);
}

function startTimer() {
  window.clearInterval(state.timerId);
  state.timeLeft = questionSeconds;
  els.timer.textContent = state.timeLeft;

  state.timerId = window.setInterval(() => {
    state.timeLeft -= 1;
    els.timer.textContent = state.timeLeft;

    if (state.timeLeft <= 0) {
      handleTimeout();
    }
  }, 1000);
}

function startGame() {
  window.clearInterval(state.timerId);
  state.playerHp = maxHp;
  state.bossHp = maxHp;
  state.questionIndex = 0;
  state.locked = false;
  state.hits = 0;
  state.deck = shuffle(fightQuestions);
  els.resultModal.hidden = true;
  updateBars();
  renderQuestion();
}

function renderQuestion() {
  const current = state.deck[state.questionIndex % state.deck.length];
  state.locked = false;

  els.tenseTag.textContent = current.tense;
  els.questionText.textContent = current.question;
  els.hintText.textContent = current.hint;
  els.fightText.textContent = `Round ${state.questionIndex + 1}. Fight!`;
  els.answers.innerHTML = "";

  shuffle(current.choices).forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = choice;
    button.addEventListener("click", () => submitAnswer(button, choice));
    els.answers.append(button);
  });

  startTimer();
}

function submitAnswer(button, choice) {
  if (state.locked) return;
  state.locked = true;
  window.clearInterval(state.timerId);
  setButtonsDisabled(true);

  const current = state.deck[state.questionIndex % state.deck.length];
  const correct = choice === current.answer;

  [...els.answers.children].forEach((answerButton) => {
    if (answerButton.textContent === current.answer) {
      answerButton.classList.add("correct");
    }
  });

  if (correct) {
    const damage = 12 + state.timeLeft * 2;
    state.bossHp = clamp(state.bossHp - damage, 0, maxHp);
    state.hits += 1;
    button.classList.add("correct");
    els.fightText.textContent = state.timeLeft >= 7 ? "Super hit!" : "Hit!";
    animateHit(els.player, els.boss, state.timeLeft >= 7 ? "SUPER" : "POW");
  } else {
    state.playerHp = clamp(state.playerHp - 18, 0, maxHp);
    button.classList.add("wrong");
    els.fightText.textContent = `Counter attack! ${current.answer}`;
    animateHit(els.boss, els.player, "BAM");
  }

  updateBars();
  window.setTimeout(resolveRound, 900);
}

function handleTimeout() {
  if (state.locked) return;
  state.locked = true;
  window.clearInterval(state.timerId);
  setButtonsDisabled(true);

  const current = state.deck[state.questionIndex % state.deck.length];
  state.playerHp = clamp(state.playerHp - 22, 0, maxHp);
  els.fightText.textContent = `Too slow! ${current.answer}`;
  animateHit(els.boss, els.player, "TIME");

  [...els.answers.children].forEach((answerButton) => {
    if (answerButton.textContent === current.answer) {
      answerButton.classList.add("correct");
    }
  });

  updateBars();
  window.setTimeout(resolveRound, 900);
}

function resolveRound() {
  if (state.bossHp <= 0) {
    endGame(true);
    return;
  }

  if (state.playerHp <= 0) {
    endGame(false);
    return;
  }

  state.questionIndex += 1;
  renderQuestion();
}

function endGame(won) {
  window.clearInterval(state.timerId);
  setButtonsDisabled(true);
  els.resultModal.hidden = false;

  if (won) {
    els.resultTitle.textContent = "You win!";
    els.resultText.textContent = `You defeated An Boss Briathra with ${state.hits} clean hits. Faster answers landed heavier attacks.`;
  } else {
    els.resultTitle.textContent = "Try again";
    els.resultText.textContent = "The boss won this round. Quick answers and careful tense-spotting will turn the fight.";
  }
}

els.restart.addEventListener("click", startGame);

startGame();
