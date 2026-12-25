const questions = [
  {
    topic: "HTML",
    question: "Which element represents the main dominant content of a document?",
    options: ["<section>", "<main>", "<article>", "<body>"],
    answer: 1,
    explanation: "<main> wraps the primary content unique to the page."
  },
  {
    topic: "CSS",
    question: "Which CSS layout system is best suited for arranging items in one dimension?",
    options: ["CSS Grid", "Float", "Flexbox", "Positioning"],
    answer: 2,
    explanation: "Flexbox lays out items along a single row or column."
  },
  {
    topic: "JavaScript",
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["var", "const", "let", "static"],
    answer: 2,
    explanation: "let is block-scoped and allows reassignment, unlike const."
  },
  {
    topic: "Web",
    question: "What does an HTTP 404 status code mean?",
    options: ["Request succeeded", "Resource not found", "Server unavailable", "Access forbidden"],
    answer: 1,
    explanation: "404 means the requested resource could not be found on the server."
  },
  {
    topic: "HTML",
    question: "What is the main purpose of the alt attribute on an <img>?",
    options: ["Align the image", "Describe it for accessibility", "Load it faster", "Add a caption"],
    answer: 1,
    explanation: "alt text provides a fallback description for screen readers and failed loads."
  }
];

let currentIndex = 0;
let score = 0;
let userAnswers = [];

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const progressText = document.getElementById("progressText");
const topicBadge = document.getElementById("topicBadge");
const scoreLive = document.getElementById("scoreLive");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const feedbackBox = document.getElementById("feedbackBox");
const nextBtn = document.getElementById("nextBtn");
const reviewList = document.getElementById("reviewList");

function startQuiz() {
  currentIndex = 0;
  score = 0;
  userAnswers = [];
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const item = questions[currentIndex];
  progressText.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  topicBadge.textContent = item.topic;
  scoreLive.textContent = `Score: ${score}`;
  questionText.textContent = item.question;
  feedbackBox.classList.add("hidden");
  nextBtn.classList.add("hidden");
  optionsList.innerHTML = "";

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(idx, btn));
    optionsList.appendChild(btn);
  });
}

function selectAnswer(selectedIdx, clickedBtn) {
  const item = questions[currentIndex];
  const isCorrect = selectedIdx === item.answer;
  if (isCorrect) score++;

  userAnswers.push({
    question: item.question,
    selected: item.options[selectedIdx],
    correct: item.options[item.answer],
    isCorrect
  });

  const allButtons = optionsList.querySelectorAll(".option-btn");
  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === item.answer) btn.classList.add("correct");
  });

  if (!isCorrect) clickedBtn.classList.add("wrong");

  feedbackBox.textContent = `${isCorrect ? "Correct!" : "Not quite."} ${item.explanation}`;
  feedbackBox.classList.remove("hidden");
  scoreLive.textContent = `Score: ${score}`;
  nextBtn.textContent = currentIndex === questions.length - 1 ? "See results" : "Next question";
  nextBtn.classList.remove("hidden");
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  progressText.textContent = "Completed";

  const incorrect = questions.length - score;
  document.getElementById("finalScore").textContent = `${score}/${questions.length}`;
  document.getElementById("correctCount").textContent = String(score);
  document.getElementById("incorrectCount").textContent = String(incorrect);
  document.getElementById("resultHeadline").textContent =
    score >= Math.ceil(questions.length * 0.7) ? "Nice work!" : "Good practice — try again!";

  reviewList.innerHTML = "";
  userAnswers.forEach((entry, i) => {
    const li = document.createElement("li");
    li.className = `review-item ${entry.isCorrect ? "" : "incorrect"}`;
    li.innerHTML = `
      <strong>Q${i + 1}: ${entry.question}</strong>
      <p>Your answer: ${entry.selected} ${entry.isCorrect ? "(Correct)" : `| Correct: ${entry.correct}`}</p>
    `;
    reviewList.appendChild(li);
  });
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
});

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("restartBtn").addEventListener("click", startQuiz);
