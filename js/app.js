// ====== 1. FIND THINGS ON THE PAGE ====== //
const scoreDisplay = document.querySelector("#score");
const wrongDisplay = document.querySelector("#wrong");
const feedback = document.querySelector("#feedback");
const questionText = document.querySelector("#question");
const nextButton = document.querySelector("#next-btn");

const optionA = document.querySelector("#option-a");
const optionB = document.querySelector("#option-b");
const optionC = document.querySelector("#option-c");
const optionD = document.querySelector("#option-d");

// ====== 2. REMEMBER VALUES =========//
const questions = [
  {
    question:
      "Which Nigerian film was the first to pass ₦1 billion at the box office?",
    options: [
      "A Tribe Called Judah",
      "The Wedding Party",
      "Battle on Buka Street",
      "King of Boys",
    ],
    answer: "A",
  },
  {
    question: "In what year did Nigeria gain independence?",
    options: ["1957", "1960", "1963", "1966"],
    answer: "B",
  },
  {
    question: "What is the capital of Nigeria?",
    options: ["Lagos", "Kano", "Abuja", "Ibadan"],
    answer: "C",
  },
  {
    question: "Which artist released the album Made in Lagos?",
    options: ["Burna Boy", "Davido", "Wizkid", "Rema"],
    answer: "C",
  },
  {
    question: "What is the name of Nigeria's currency?",
    options: ["Cedi", "Naira", "Rand", "Shilling"],
    answer: "B",
  },
];
let current = 0;
let score = 0;
let wrong = 0;

// ==============SHOW - Put the current question on the page =================//
function showQuestion() {
  const q = questions[current];

  questionText.textContent = q.question;
  optionA.textContent = q.options[0];
  optionB.textContent = q.options[1];
  optionC.textContent = q.options[2];
  optionD.textContent = q.options[3];

  feedback.textContent = "";
}

// =========DECIDE - was the choice right or wrong============== //
function checkAnswer(choice) {
  const correctAnswer = questions[current].answer;

  if (choice === correctAnswer) {
    score = score + 1;
    scoreDisplay.textContent = score;
    feedback.textContent = "Correct!";
  } else {
    wrong = wrong + 1;
    wrongDisplay.textContent = wrong;
    feedback.textContent = "NOT quite. The answer was: " + correctAnswer + ".";
  }
}

// ====== 4. MOVE ON - next question, results ====== //
function nextQuestion() {
  current = current + 1;

  if (current < questions.length) {
    showQuestion();
  } else {
    questionText.textContent =
      "Quiz Complete! You scored" + score + " out of " + questions.length + ".";
    feedback.textContent = "";
  }
}

// ====== 3. REACT - Listen for a click on each option ====== //
optionA.addEventListener("click", function () {
  checkAnswer("A");
});
optionB.addEventListener("click", function () {
  checkAnswer("B");
});
optionC.addEventListener("click", function () {
  checkAnswer("C");
});
optionD.addEventListener("click", function () {
  checkAnswer("D");
});
nextButton.addEventListener("click", function () {
  nextQuestion();
});

// ===========START - show the first question when the page loads=========== //
showQuestion();
