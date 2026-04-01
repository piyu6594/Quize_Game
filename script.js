const questions = [
  {
    question: "Which planet is called Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false }
    ]
  },
  {
    question: "Which language runs in browser?",
    answers: [
      { text: "Python", correct: false },
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false },
      { text: "Java", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Creative Style Sheet", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheet", correct: false },
      { text: "Colorful Style Sheet", correct: false }
    ]
  }
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");

let currentIndex = 0;
let score = 0;

function startQuiz() {
  currentIndex = 0;
  score = 0;
  nextBtn.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();

  let q = questions[currentIndex];
  questionEl.innerHTML = q.question;

  progressBar.style.width = (currentIndex / questions.length) * 100 + "%";

  q.answers.forEach(ans => {
    const btn = document.createElement("button");
    btn.innerHTML = ans.text;

    if (ans.correct) btn.dataset.correct = true;

    btn.addEventListener("click", selectAnswer);
    answersEl.appendChild(btn);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  answersEl.innerHTML = "";
}

function selectAnswer(e) {
  const selected = e.target;
  const isCorrect = selected.dataset.correct === "true";

  if (isCorrect) {
    selected.classList.add("correct");
    score++;
  } else {
    selected.classList.add("wrong");
  }

  Array.from(answersEl.children).forEach(btn => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
    btn.disabled = true;
  });

  nextBtn.style.display = "block";
}

function showScore() {
  resetState();
  questionEl.innerHTML = `🎉 Score: ${score} / ${questions.length}`;
  nextBtn.innerHTML = "Play Again";
  nextBtn.style.display = "block";
  progressBar.style.width = "100%";
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

startQuiz();