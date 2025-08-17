// Questions 
const quizData = [
  {
    question: "What is the minimum size to keep a Largemouth Bass?",
    options: [6, 8, 14, 12],
    answer: 2
  },
  {
    question: "What is the best lure to use when the fish are hitting top water?",
    options: ["frog", "spinnerbait", "plastic worm", "crankbait"],
    answer: 0
  },
  {
    question: "What is the best lure to use when the fish are hitting mid water?",
    options: ["frog", "spinnerbait", "plastic worm", "crankbait"],
    answer: 1
  },
  {
    question: "What is the best lure to use when the fish are hitting deep water?",
    options: ["frog", "spinnerbait", "plastic worm", "crankbait"],
    answer: 3
  },
  {
    question: "What is the best line type for crankbait fishing?",
    options: ["copolymer", "flurocarbon", "braided fishing line", "mono filament"],
    answer: 1
  },
  {
    question: "What is the best line type for topwater fishing?",
    options: ["all fishing lines", "flurocarbon", "braided fishing line", "mono filament"],
    answer: 2
  },
  {
    question: "What is the best line type for deep water fishing?",
    options: ["flurocarbon", "copolymer", "braided fishing line", "mono filament"],
    answer: 3
  },
];

let currentQuestionIndex = 0;
let score = 0;

// DOM elements
const startButton = document.getElementById("start-button");
const quizContainer = document.getElementById("quiz-container");
const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");

const scoreContainer = document.getElementById("score-container");
const scoreDisplay = document.getElementById("score");
const restartButton = document.getElementById("restart-button");

// Show a Question
function loadQuestion() {
  optionsContainer.innerHTML = "";
  nextButton.classList.add("hidden");

  const currentQuestion = quizData[currentQuestionIndex];
  questionContainer.textContent = currentQuestion.question;

  currentQuestion.options.forEach((option, index) => {
    const optionButton = document.createElement("button");
    optionButton.textContent = option;
    optionButton.addEventListener("click", () => selectOption(index));
    optionsContainer.appendChild(optionButton);
  });
}

// Select answers
function selectOption(selectedIndex) {
  const currentQuestion = quizData[currentQuestionIndex];
  const buttons = optionsContainer.querySelectorAll("button");

  // Disable all buttons
  buttons.forEach(btn => btn.disabled = true);

  // Correct and Incorrect
  if (selectedIndex === currentQuestion.answer) {
    buttons[selectedIndex].style.backgroundColor = "lightgreen";
    score++;
  } else {
    buttons[selectedIndex].style.backgroundColor = "salmon";
    buttons[currentQuestion.answer].style.backgroundColor = "lightgreen";
  }

  nextButton.classList.remove("hidden");
}

// Go To Next Question
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showScore();
  }
});

// Finish and Show Score
function showScore() {
  quizContainer.classList.add("hidden");
  scoreContainer.classList.remove("hidden");
  scoreDisplay.textContent = `You scored ${score} out of ${quizData.length}`;
}

// Restart Button
restartButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  quizContainer.classList.remove("hidden");
  scoreContainer.classList.add("hidden");
  loadQuestion();
});

// Start Button
startButton.addEventListener("click", () => {
  startButton.style.display = "none";      // hide start button
  quizContainer.classList.remove("hidden");// show quiz
  currentQuestionIndex = 0;                // reset
  score = 0;
  loadQuestion();
});
