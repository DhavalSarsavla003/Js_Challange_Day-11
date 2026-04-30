const questions = [
  {
    question: "What is the chemical symbol for Gold?",
    options: ["Au", "Ag", "Fe", "Go"],
    answer: 0,
  },
  {
    question: "Which country has the largest land area?",
    options: ["Canada", "China", "Russia", "USA"],
    answer: 2,
  },
  {
    question: "In which year did World War II end?",
    options: ["1943", "1945", "1947", "1950"],
    answer: 1,
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"],
    answer: 2,
  },
  {
    question: "What planet is known as the Red Planet?",
    options: ["Jupiter", "Venus", "Saturn", "Mars"],
    answer: 3,
  },
  {
    question: "How many players are in a soccer team?",
    options: ["9", "10", "11", "12"],
    answer: 2,
  },
  {
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Brisbane", "Canberra"],
    answer: 3,
  },
  {
    question: "Who was the first US President?",
    options: ["Jefferson", "J. Adams", "G. Washington", "Lincoln"],
    answer: 2,
  },
  {
    question: "Approx. speed of light in km/s?",
    options: ["150,000", "200,000", "250,000", "300,000"],
    answer: 3,
  },
  {
    question: "How many strings does a standard guitar have?",
    options: ["4", "5", "6", "7"],
    answer: 2,
  },
];

let currentQ = 0,
  score = 0,
  correct = 0,
  wrong = 0,
  skipped = 0;
let selected = null,
  timerVal = 30,
  timerInterval = null;

const screenWelcome = document.getElementById("screen-welcome");
const screenQuestion = document.getElementById("screen-question");
const screenResult = document.getElementById("screen-result");

const btnStart = document.getElementById("btn-start");
const btnNext = document.getElementById("btn-next");
const btnSkip = document.getElementById("btn-skip");
const btnRestart = document.getElementById("btn-restart");

const qLabel = document.getElementById("q-label");
const timerText = document.getElementById("timer-text");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionBtns = document.querySelectorAll(".option");

const resultEmoji = document.getElementById("result-emoji");
const resultTitle = document.getElementById("result-title");
const scoreNum = document.getElementById("score-num");
const correctNum = document.getElementById("correct-num");
const wrongNum = document.getElementById("wrong-num");
const skippedNum = document.getElementById("skipped-num");

function showScreen(s) {
  [screenWelcome, screenQuestion, screenResult].forEach((sc) =>
    sc.classList.add("hidden"),
  );
  s.classList.remove("hidden");
}

function startTimer() {
  clearInterval(timerInterval);
  timerVal = 30;
  updateTimer();
  timerInterval = setInterval(() => {
    timerVal--;
    updateTimer();
    if (timerVal <= 0) {
      clearInterval(timerInterval);
      autoSkip();
    }
  }, 1000);
}

function updateTimer() {
  timerText.textContent = timerVal + "s";
  if (timerVal <= 10) {
    timerText.classList.add("danger");
  } else {
    timerText.classList.remove("danger");
  }
}

function autoSkip() {
  skipped++;
  goNext();
}

function loadQuestion(i) {
  const q = questions[i];
  selected = null;

  optionBtns.forEach((btn, idx) => {
    btn.textContent = q.options[idx];
    btn.className = "option";
    btn.disabled = false;
  });

  qLabel.textContent = `Question ${i + 1}/${questions.length}`;
  progressFill.style.width = `${((i + 1) / questions.length) * 100}%`;
  questionText.textContent = q.question;

  startTimer();
}

optionBtns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    if (selected !== null) return;
    selected = i;
    clearInterval(timerInterval);
    optionBtns.forEach((b) => (b.disabled = true));

    if (i === questions[currentQ].answer) {
      btn.classList.add("correct");
      score += 10;
      correct++;
    } else {
      btn.classList.add("wrong");
      optionBtns[questions[currentQ].answer].classList.add("correct");
      wrong++;
    }
  });
});

btnSkip.addEventListener("click", () => {
  clearInterval(timerInterval);
  skipped++;
  goNext();
});

btnNext.addEventListener("click", () => {
  if (selected === null) return;
  goNext();
});

function goNext() {
  currentQ++;
  if (currentQ >= questions.length) showResults();
  else loadQuestion(currentQ);
}

function showResults() {
  showScreen(screenResult);
  const pct = Math.round((correct / questions.length) * 100);

  if (pct >= 80) {
    resultEmoji.textContent = "🏆";
    resultTitle.textContent = "Excellent!";
  } else if (pct >= 60) {
    resultEmoji.textContent = "🎯";
    resultTitle.textContent = "Great Job!";
  } else if (pct >= 40) {
    resultEmoji.textContent = "📚";
    resultTitle.textContent = "Keep Studying!";
  } else {
    resultEmoji.textContent = "💪";
    resultTitle.textContent = "Try Again!";
  }

  scoreNum.textContent = correct;
  correctNum.textContent = correct;
  wrongNum.textContent = wrong;
  skippedNum.textContent = skipped;
}

btnRestart.addEventListener("click", () => {
  currentQ = 0;
  score = 0;
  correct = 0;
  wrong = 0;
  skipped = 0;
  selected = null;
  showScreen(screenQuestion);
  loadQuestion(0);
});

btnStart.addEventListener("click", () => {
  showScreen(screenQuestion);
  loadQuestion(0);
});
