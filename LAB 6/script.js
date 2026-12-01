// 1. Questions Array: Stores questions, options, and the correct answer
const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyperlink and Text Management Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: "color"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  },
  {
    question: "Which HTML tag is used to link an external JavaScript file?",
    options: ["<js>", "<script>", "<javascript>", "<link>"],
    answer: "<script>"
  },
  {
    question: "How do you write 'Hello World' in an alert box in JavaScript?",
    options: [
      "msg('Hello World');",
      "alertBox('Hello World');",
      "alert('Hello World');",
      "msgBox('Hello World');"
    ],
    answer: "alert('Hello World');"
  }
];

let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
const TIME_LIMIT = 15;
let timeLeft = TIME_LIMIT;

// DOM Elements
const quizSection = document.getElementById("quiz-section");
const questionProgress = document.getElementById("question-progress");
const timerElement = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackElement = document.getElementById("feedback");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const scoreFooter = document.getElementById("score-footer");
const finalScoreElement = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

// 2. Randomly shuffles the questions array
function shuffleQuestions() {
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
}

// 3. Sets a countdown timer for answering each question
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TIME_LIMIT;
  timerElement.textContent = `Time Left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerElement.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeUp();
    }
  }, 1000);
}

// Helper function when timer reaches 0
function handleTimeUp() {
  const currentQuestion = questions[currentQuestionIndex];
  disableOptions();
  submitBtn.disabled = true;
  nextBtn.disabled = false;

  feedbackElement.textContent = `Time's up! Incorrect. The correct answer is: ${currentQuestion.answer}`;
  feedbackElement.className = "feedback-box incorrect";
}

// 4. Displays the current question and answer options
function displayQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionProgress.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionText.textContent = currentQuestion.question;

  // Reset UI states
  optionsContainer.innerHTML = "";
  feedbackElement.textContent = "";
  feedbackElement.className = "feedback-box";
  submitBtn.disabled = false;
  nextBtn.disabled = true;

  // Render answer options as radio buttons
  currentQuestion.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option-label";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quiz-option";
    radio.value = option;
    radio.id = `option-${index}`;

    const span = document.createElement("span");
    span.textContent = option;

    label.appendChild(radio);
    label.appendChild(span);
    optionsContainer.appendChild(label);
  });
}

// Helper to lock options after submitting or timeout
function disableOptions() {
  const radios = document.querySelectorAll('input[name="quiz-option"]');
  radios.forEach((radio) => (radio.disabled = true));
}

// 5. Checks whether the selected answer is correct and updates the score
function checkAnswer() {
  const selectedOption = document.querySelector('input[name="quiz-option"]:checked');

  if (!selectedOption) {
    alert("Please select an answer before submitting!");
    return;
  }

  clearInterval(timerInterval);
  disableOptions();
  submitBtn.disabled = true;
  nextBtn.disabled = false;

  const userAnswer = selectedOption.value;
  const correctAnswer = questions[currentQuestionIndex].answer;

  if (userAnswer === correctAnswer) {
    score++;
    feedbackElement.textContent = "Correct! Well done.";
    feedbackElement.className = "feedback-box correct";
  } else {
    feedbackElement.textContent = `Incorrect! The correct answer is: ${correctAnswer}`;
    feedbackElement.className = "feedback-box incorrect";
  }
}

// 6. Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    displayQuestion();
    startTimer();
  } else {
    // End of quiz: show final score in footer
    clearInterval(timerInterval);
    quizSection.classList.add("hidden");
    scoreFooter.classList.remove("hidden");
    finalScoreElement.textContent = `Your Final Score: ${score} out of ${questions.length}`;
  }
}

// 7. Starts the quiz by shuffling questions, displaying the first question, and starting the timer
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  quizSection.classList.remove("hidden");
  scoreFooter.classList.add("hidden");

  shuffleQuestions();
  displayQuestion();
  startTimer();
}

// Event Listeners
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Initialize quiz on page load
startQuiz();
