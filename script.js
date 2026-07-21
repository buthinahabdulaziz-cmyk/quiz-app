// --- 1. Question Categories (Easy: 3, Intermediate: 6, Hard: 10) ---
const quizQuestions = {
  easy: [
    { q: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: 1 },
    { q: "Which primary color is the sky?", options: ["Green", "Blue", "Red", "Yellow"], answer: 1 },
    { q: "How many legs does a spider have?", options: ["6", "8", "10", "4"], answer: 1 }
  ],
  intermediate: [
    { q: "Which language runs in a web browser?", options: ["Java", "C", "Python", "JavaScript"], answer: 3 },
    { q: "What does CSS stand for?", options: ["Cascading Style Sheets", "Central Style Sheet", "Computer Style Syntax", "Control Style System"], answer: 0 },
    { q: "Which HTML tag is used for JavaScript?", options: ["<js>", "<scripting>", "<script>", "<javascript>"], answer: 2 },
    { q: "How do you declare a variable in ES6?", options: ["var only", "let & const", "v", "int"], answer: 1 },
    { q: "What does DOM stand for?", options: ["Document Object Model", "Data Object Mode", "Digital Ordinance Model", "Desktop Oriented Mode"], answer: 0 },
    { q: "Which symbol is used for strict equality?", options: ["==", "=", "===", "=="], answer: 2 }
  ],
  hard: [
    { q: "What is closure in JavaScript?", options: ["A function with its lexical environment", "A way to close a browser tab", "A private method", "An event listener"], answer: 0 },
    { q: "Which method converts JSON string to object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.convert()"], answer: 1 },
    { q: "What is the output of typeof NaN?", options: ["number", "NaN", "undefined", "object"], answer: 0 },
    { q: "Which keyword prevents object mutation?", options: ["Object.seal()", "Object.freeze()", "const", "Object.lock()"], answer: 1 },
    { q: "What is event bubbling?", options: ["Event moves down from root", "Event moves up from target to root", "Events running in parallel", "Removing event listeners"], answer: 1 },
    { q: "What does Promise.all() do?", options: ["Resolves first promise", "Resolves all promises in parallel", "Rejects all promises", "Executes promises sequentially"], answer: 1 },
    { q: "Which array method mutates the original array?", options: ["map()", "filter()", "splice()", "slice()"], answer: 2 },
    { q: "What is the event loop?", options: ["Executes sync code continuously", "Manages async callback queue execution", "Loops through DOM nodes", "Handles CSS animations"], answer: 1 },
    { q: "How do you check if an property exists in an object?", options: ["obj.has()", "'prop' in obj", "obj.contains()", "obj.exists()"], answer: 1 },
    { q: "What is the default binding of 'this' in non-strict mode?", options: ["null", "undefined", "window / global", "empty object"], answer: 2 }
  ]
};

// State Variables
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let playerName = "";

// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startForm = document.getElementById("start-form");
const nameInput = document.getElementById("player-name");
const nameError = document.getElementById("name-error");
const startBtn = document.getElementById("start-btn");
const difficultySelect = document.getElementById("difficulty");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const questionTracker = document.getElementById("question-tracker");
const playerDisplay = document.getElementById("player-display");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");
const highScoreVal = document.getElementById("high-score-val");
const historyList = document.getElementById("history-list");

// --- 5. Form Validation (Real-time Feedback) ---
nameInput.addEventListener("input", validateForm);

function validateForm() {
  const value = nameInput.value.trim();
  if (value.length < 2) {
    nameInput.classList.add("invalid");
    nameInput.classList.remove("valid");
    nameError.textContent = "Name must be at least 2 characters long.";
    startBtn.disabled = true;
  } else {
    nameInput.classList.add("valid");
    nameInput.classList.remove("invalid");
    nameError.textContent = "";
    startBtn.disabled = false;
  }
}

// --- 2. Start Form Handler ---
startForm.addEventListener("submit", (e) => {
  e.preventDefault();
  playerName = nameInput.value.trim();
  const difficulty = difficultySelect.value;
  
  currentQuestions = quizQuestions[difficulty];
  currentIndex = 0;
  score = 0;

  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  playerDisplay.textContent = `Player: ${playerName}`;

  loadQuestion();
});

// Load Current Question
function loadQuestion() {
  selectedOptionIndex = null;
  nextBtn.classList.add("hidden");
  
  const currentQ = currentQuestions[currentIndex];
  questionText.textContent = currentQ.q;
  questionTracker.textContent = `Question ${currentIndex + 1} of ${currentQuestions.length}`;

  optionsContainer.innerHTML = "";
  currentQ.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.index = index;
    btn.innerHTML = `<strong>${index + 1}.</strong> ${option}`;
    optionsContainer.appendChild(btn);
  });
}

// --- 6. Event Delegation ---
// Listening on optionsContainer parent element instead of each individual button
optionsContainer.addEventListener("click", (e) => {
  const targetBtn = e.target.closest(".option-btn");
  if (!targetBtn) return;

  // Clear previous selections
  document.querySelectorAll(".option-btn").forEach(btn => btn.classList.remove("selected"));
  
  // Highlight selected button
  targetBtn.classList.add("selected");
  selectedOptionIndex = parseInt(targetBtn.dataset.index);
  
  nextBtn.classList.remove("hidden");
});

// Next Button Handler
nextBtn.addEventListener("click", submitAnswer);

function submitAnswer() {
  if (selectedOptionIndex === null) return;

  if (selectedOptionIndex === currentQuestions[currentIndex].answer) {
    score++;
  }

  currentIndex++;
  if (currentIndex < currentQuestions.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
}

// --- 4. Keyboard Navigation ---
document.addEventListener("keydown", (e) => {
  // Only execute when quiz screen is active
  if (quizScreen.classList.contains("hidden")) return;

  // Keys 1 to 4 to select options
  if (["1", "2", "3", "4"].includes(e.key)) {
    const optionIdx = parseInt(e.key) - 1;
    const optionBtns = optionsContainer.querySelectorAll(".option-btn");
    
    if (optionBtns[optionIdx]) {
      optionBtns[optionIdx].click(); // Triggers event delegation listener
    }
  }

  // Enter key to submit/proceed
  if (e.key === "Enter" && !nextBtn.classList.contains("hidden")) {
    submitAnswer();
  }
});

// --- 3. Persist with localStorage ---
function finishQuiz() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  
  finalScore.textContent = `${playerName}, your final score is ${score} / ${currentQuestions.length}`;

  saveToLocalStorage(playerName, score);
  loadHistoricalData();
}

function saveToLocalStorage(name, userScore) {
  // Update High Score
  const currentHighScore = parseInt(localStorage.getItem("quiz_highScore") || "0");
  if (userScore > currentHighScore) {
    localStorage.setItem("quiz_highScore", userScore);
  }

  // Save History Result
  const history = JSON.parse(localStorage.getItem("quiz_history") || "[]");
  history.push({
    name: name,
    score: userScore,
    total: currentQuestions.length,
    date: new Date().toLocaleDateString()
  });
  
  localStorage.setItem("quiz_history", JSON.stringify(history));
}

function loadHistoricalData() {
  // Load High Score
  const highScore = localStorage.getItem("quiz_highScore") || "0";
  highScoreVal.textContent = highScore;

  // Load History
  const history = JSON.parse(localStorage.getItem("quiz_history") || "[]");
  historyList.innerHTML = "";
  
  history.reverse().slice(0, 5).forEach(item => { // Show last 5 results
    const li = document.createElement("li");
    li.textContent = `${item.name}: ${item.score}/${item.total} (${item.date})`;
    historyList.appendChild(li);
  });
}

// Restart Quiz
restartBtn.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  nameInput.value = "";
  validateForm();
});

// Initial Load
loadHistoricalData();