const questions = [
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

const state = {
  round: 0,
  score: 0,
  streak: 0,
  locked: false,
  deck: []
};

const roundEl = document.querySelector("#round");
const scoreEl = document.querySelector("#score");
const streakEl = document.querySelector("#streak");
const tenseEl = document.querySelector("#tense");
const questionEl = document.querySelector("#question");
const hintEl = document.querySelector("#hint");
const answersEl = document.querySelector("#answers");
const feedbackEl = document.querySelector("#feedback");
const ballEl = document.querySelector("#ball");
const keeperEl = document.querySelector("#keeper");
const summaryEl = document.querySelector("#summary");
const summaryTextEl = document.querySelector("#summaryText");

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function resetBall() {
  ballEl.classList.remove("goal-shot", "saved-shot");
  ballEl.style.setProperty("--shot-x", "50%");
  keeperEl.style.left = "50%";
}

function startGame() {
  state.round = 0;
  state.score = 0;
  state.streak = 0;
  state.locked = false;
  state.deck = shuffle(questions).slice(0, 10);
  summaryEl.hidden = true;
  feedbackEl.textContent = "Pick your shot.";
  resetBall();
  renderQuestion();
}

function renderQuestion() {
  const current = state.deck[state.round];
  state.locked = false;

  roundEl.textContent = `${state.round + 1} / ${state.deck.length}`;
  scoreEl.textContent = state.score;
  streakEl.textContent = state.streak;
  tenseEl.textContent = current.tense;
  questionEl.textContent = current.question;
  hintEl.textContent = current.hint;
  answersEl.innerHTML = "";

  resetBall();

  shuffle(current.choices).forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = choice;
    button.addEventListener("click", () => submitAnswer(button, choice));
    answersEl.append(button);
  });
}

function submitAnswer(button, choice) {
  if (state.locked) return;
  state.locked = true;

  const current = state.deck[state.round];
  const correct = choice === current.answer;
  const shotX = `${30 + Math.round(Math.random() * 40)}%`;
  const keeperX = correct ? (Math.random() > 0.5 ? "22%" : "78%") : shotX;

  keeperEl.style.left = keeperX;
  ballEl.style.setProperty("--shot-x", shotX);
  ballEl.classList.add(correct ? "goal-shot" : "saved-shot");

  [...answersEl.children].forEach((answerButton) => {
    if (answerButton.textContent === current.answer) {
      answerButton.classList.add("correct");
    }
  });

  if (correct) {
    state.score += 1;
    state.streak += 1;
    feedbackEl.textContent = state.streak >= 3 ? "Goal! Hat-trick form!" : "Goal!";
    button.classList.add("correct");
  } else {
    state.streak = 0;
    feedbackEl.textContent = `Saved. Correct answer: ${current.answer}`;
    button.classList.add("wrong");
  }

  scoreEl.textContent = state.score;
  streakEl.textContent = state.streak;

  window.setTimeout(nextRound, 1550);
}

function nextRound() {
  state.round += 1;
  if (state.round >= state.deck.length) {
    endGame();
    return;
  }
  feedbackEl.textContent = "Next penalty.";
  renderQuestion();
}

function endGame() {
  const message =
    state.score >= 8
      ? `Brilliant result: ${state.score} out of ${state.deck.length}. Promotion form.`
      : state.score >= 5
        ? `Good match: ${state.score} out of ${state.deck.length}. A few more shots and you are flying.`
        : `You scored ${state.score} out of ${state.deck.length}. Replay the match and chase the comeback.`;

  summaryTextEl.textContent = message;
  summaryEl.hidden = false;
  feedbackEl.textContent = "Full time.";
}

document.querySelector("#restart").addEventListener("click", startGame);
document.querySelector("#playAgain").addEventListener("click", startGame);

startGame();
