const endingQuestions = [
  {
    tense: "Gach Lá",
    root: "Dún",
    base: "Dún",
    sentence: "Dún__ an doras gach lá.",
    meaning: "I close the door every day.",
    answer: "aim",
    choices: ["aim", "ann", "faidh"]
  },
  {
    tense: "Amárach",
    root: "Fág",
    base: "Fág",
    sentence: "Fág__ mé an scoil amárach.",
    meaning: "I will leave the school tomorrow.",
    answer: "faidh",
    choices: ["ann", "faidh", "fainn"]
  },
  {
    tense: "Modh Coinníollach",
    root: "Gearr",
    base: "Ghearr",
    sentence: "Ghearr__ an páipéar dá mbeadh siosúr agam.",
    meaning: "I would cut the paper if I had scissors.",
    answer: "fainn",
    choices: ["aim", "faidh", "fainn"]
  },
  {
    tense: "Gach Lá",
    root: "Tuig",
    base: "Tuig",
    sentence: "Tuig__ sé an obair gach lá.",
    meaning: "He understands the work every day.",
    answer: "eann",
    choices: ["ann", "eann", "fidh"]
  },
  {
    tense: "Amárach",
    root: "Scríobh",
    base: "Scríobh",
    sentence: "Scríobh__ sí scéal amárach.",
    meaning: "She will write a story tomorrow.",
    answer: "faidh",
    choices: ["ann", "faidh", "fimis"]
  },
  {
    tense: "Gach Lá",
    root: "Léim",
    base: "Léim",
    sentence: "Léim__ siad sa chlós gach lá.",
    meaning: "They jump in the yard every day.",
    answer: "eann",
    choices: ["eann", "fidh", "feadh"]
  },
  {
    tense: "Amárach",
    root: "Rith",
    base: "Rith",
    sentence: "Rith__ tú sa rás amárach.",
    meaning: "You will run in the race tomorrow.",
    answer: "fidh",
    choices: ["eann", "fidh", "feá"]
  },
  {
    tense: "Modh Coinníollach",
    root: "Goid",
    base: "Ghoid",
    sentence: "Ghoid__ sé an t-airgead dá mbeadh seans aige.",
    meaning: "He would steal the money if he had a chance.",
    answer: "feadh",
    choices: ["eann", "fidh", "feadh"]
  },
  {
    tense: "Gach Lá",
    root: "Caith",
    base: "Caith",
    sentence: "Caith__ sí cóta gach lá.",
    meaning: "She wears a coat every day.",
    answer: "eann",
    choices: ["ann", "eann", "fidh"]
  },
  {
    tense: "Amárach",
    root: "Cuir",
    base: "Cuir",
    sentence: "Cuir__ mé an leabhar ar an mbord amárach.",
    meaning: "I will put the book on the table tomorrow.",
    answer: "fidh",
    choices: ["im", "fidh", "finn"]
  },
  {
    tense: "Gach Lá",
    root: "Fan",
    base: "Fan",
    sentence: "Fan__ tú anseo gach lá.",
    meaning: "You stay here every day.",
    answer: "ann",
    choices: ["ann", "faidh", "fá"]
  },
  {
    tense: "Modh Coinníollach",
    root: "Tóg",
    base: "Thóg",
    sentence: "Thóg__ siad teach mór dá mbeadh airgead acu.",
    meaning: "They would build a big house if they had money.",
    answer: "faidís",
    choices: ["ann", "faidh", "faidís"]
  },
  {
    tense: "Amárach",
    root: "Glan",
    base: "Glan",
    sentence: "Glan__ muid an seomra amárach.",
    meaning: "We will clean the room tomorrow.",
    answer: "faimid",
    choices: ["aimid", "faimid", "faimis"]
  },
  {
    tense: "Gach Lá",
    root: "Coimeád",
    base: "Coimeád",
    sentence: "Coimeád__ sí an liathróid gach lá.",
    meaning: "She keeps the ball every day.",
    answer: "ann",
    choices: ["ann", "faidh", "fadh"]
  },
  {
    tense: "Modh Coinníollach",
    root: "Ól",
    base: "D'ól",
    sentence: "D'ól__ sí uisce dá mbeadh tart uirthi.",
    meaning: "She would drink water if she were thirsty.",
    answer: "fadh",
    choices: ["ann", "faidh", "fadh"]
  },
  {
    tense: "Amárach",
    root: "Éist",
    base: "Éist",
    sentence: "Éist__ siad leis an múinteoir amárach.",
    meaning: "They will listen to the teacher tomorrow.",
    answer: "fidh",
    choices: ["eann", "fidh", "fidís"]
  },
  {
    tense: "Gach Lá",
    root: "Pós",
    base: "Pós",
    sentence: "Pós__ daoine sa séipéal gach bliain.",
    meaning: "People marry in the church every year.",
    answer: "ann",
    choices: ["ann", "faidh", "fadh"]
  },
  {
    tense: "Amárach",
    root: "Íoc",
    base: "Íoc",
    sentence: "Íoc__ mé as an gcáca amárach.",
    meaning: "I will pay for the cake tomorrow.",
    answer: "faidh",
    choices: ["aim", "faidh", "fainn"]
  },
  {
    tense: "Gach Lá",
    root: "Lean",
    base: "Lean",
    sentence: "Lean__ siad an madra gach lá.",
    meaning: "They follow the dog every day.",
    answer: "ann",
    choices: ["ann", "faidh", "fadh"]
  },
  {
    tense: "Modh Coinníollach",
    root: "Fill",
    base: "D'fhill",
    sentence: "D'fhill__ mé abhaile dá mbeadh sé déanach.",
    meaning: "I would return home if it were late.",
    answer: "finn",
    choices: ["im", "fidh", "finn"]
  }
];

const gameSeconds = 30;

const state = {
  timeLeft: gameSeconds,
  score: 0,
  streak: 0,
  index: 0,
  locked: false,
  deck: [],
  timerId: null
};

const els = {
  time: document.querySelector("#time"),
  score: document.querySelector("#score"),
  streak: document.querySelector("#streak"),
  tense: document.querySelector("#tense"),
  sentence: document.querySelector("#sentence"),
  root: document.querySelector("#root"),
  meaning: document.querySelector("#meaning"),
  answers: document.querySelector("#answers"),
  feedback: document.querySelector("#feedback"),
  result: document.querySelector("#result"),
  resultTitle: document.querySelector("#resultTitle"),
  resultText: document.querySelector("#resultText"),
  restart: document.querySelector("#restart"),
  playAgain: document.querySelector("#playAgain"),
  ninja: document.querySelector(".ninja")
};

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function updateStats() {
  els.time.textContent = state.timeLeft;
  els.score.textContent = state.score;
  els.streak.textContent = state.streak;
}

function startGame() {
  window.clearInterval(state.timerId);
  state.timeLeft = gameSeconds;
  state.score = 0;
  state.streak = 0;
  state.index = 0;
  state.locked = false;
  state.deck = shuffle(endingQuestions);
  els.result.hidden = true;
  els.feedback.textContent = "Choose the ending.";
  updateStats();
  renderQuestion();
  state.timerId = window.setInterval(tick, 1000);
}

function tick() {
  state.timeLeft -= 1;
  updateStats();

  if (state.timeLeft <= 0) {
    endGame();
  }
}

function renderQuestion() {
  const current = state.deck[state.index % state.deck.length];
  state.locked = false;

  els.tense.textContent = current.tense;
  els.sentence.textContent = current.sentence;
  els.root.textContent = current.root;
  els.meaning.textContent = current.meaning;
  els.answers.innerHTML = "";

  shuffle(current.choices).forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ending";
    button.textContent = choice;
    button.style.animationDelay = `${index * 70}ms`;
    button.addEventListener("click", () => chooseEnding(button, choice));
    els.answers.append(button);
  });
}

function chooseEnding(button, choice) {
  if (state.locked || state.timeLeft <= 0) return;
  state.locked = true;

  const current = state.deck[state.index % state.deck.length];
  const correct = choice === current.answer;

  [...els.answers.children].forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.textContent === current.answer) {
      answerButton.classList.add("correct");
    }
  });

  els.ninja.classList.remove("slice");
  void els.ninja.offsetWidth;
  els.ninja.classList.add("slice");

  if (correct) {
    state.score += state.streak >= 4 ? 2 : 1;
    state.streak += 1;
    button.classList.add("correct");
    els.feedback.textContent = state.streak >= 5 ? "Combo slice!" : "Correct slice!";
  } else {
    state.streak = 0;
    button.classList.add("wrong");
    els.feedback.textContent = `Miss. Correct ending: ${current.answer}`;
  }

  state.index += 1;
  updateStats();
  window.setTimeout(renderQuestion, 620);
}

function endGame() {
  window.clearInterval(state.timerId);
  state.locked = true;
  els.result.hidden = false;
  els.resultTitle.textContent = `${state.score} points`;
  els.resultText.textContent =
    state.score >= 18
      ? "Lightning fast. You sliced through the endings."
      : state.score >= 10
        ? "Strong work. A little more speed and the combo will climb."
        : "Good start. Watch the tense clue, then pick the matching ending.";
}

els.restart.addEventListener("click", startGame);
els.playAgain.addEventListener("click", startGame);

startGame();
