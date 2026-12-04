const getElement = selector => document.querySelector(selector);

import { base_questions } from "./questions.js";

const resultsSection = getElement("#results-section");
const quizSection = getElement("#quiz-section");
const quizHeading = getElement("#quiz-heading");

let currentQuestionIndex = 0;
let score = 0;
let roundQuestions = [];

// Load any user-submitted questions saved in localStorage when the website opens

// Merge default questions and localStorage questions into the active pool of available trivia questions

// Start or reset a new trivia playthrough
// Randomly select 10 unique questions from the available pool so no question repeats during a single playthrough

const questionsPerRound = 10;

function getRandomQuestions(base_questions, count = questionsPerRound) {
    const shuffled = [...base_questions];

    for (let i = shuffled.length - 1; i > 0; i--){
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
    }

    return shuffled.slice(0, Math.min(count, shuffled.length));
}

function startNewGame() {
    score = 0;
    currentQuestionIndex = 0;
    roundQuestions = getRandomQuestions(base_questions, questionsPerRound);
    displayCurrentQuestion();
}

// Display the current question and its possible answer choices
function displayCurrentQuestion() {
    quizHeading.textContent = roundQuestions[currentQuestionIndex].question;

    const optionA = getElement("#option-text-1");
    const optionB = getElement("#option-text-2");
    const optionC = getElement("#option-text-3");
    const optionD = getElement("#option-text-4");
    const questionImg = getElement("#question-img");

    optionA.textContent = roundQuestions[currentQuestionIndex].options[0];
    optionB.textContent = roundQuestions[currentQuestionIndex].options[1];
    optionC.textContent = roundQuestions[currentQuestionIndex].options[2];
    optionD.textContent = roundQuestions[currentQuestionIndex].options[3];
    questionImg.src = roundQuestions[currentQuestionIndex].image;
}

// Handle user answer selection: check if the chosen answer matches the correct answer and update the score
function checkAnswer(selectedOption) {
    const currentQuestion = roundQuestions[currentQuestionIndex];
    if (selectedOption === currentQuestion.correctAnswer) {
        score++;
    }
}

// Advance to the next question or transition to the end of game once all 10 questions are answered
const nextButton = getElement("#next-question");
let questionNum = getElement("#question-num");


nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < roundQuestions.length - 1) {
        let chosenOption = document.querySelector('input[name="trivia-answer"]:checked');
        checkAnswer(chosenOption.nextElementSibling.textContent);
        console.log(score);
        currentQuestionIndex++;
        questionNum.textContent = `Question ${currentQuestionIndex + 1} of 10`;
        chosenOption.checked = false;
        displayCurrentQuestion();
    } else {
        let chosenOption = document.querySelector('input[name="trivia-answer"]:checked');
        checkAnswer(chosenOption.nextElementSibling.textContent);
        quizSection.hidden = true;
        resultsSection.hidden = false;
        const scoreDisplay = getElement("#correct-total");
        scoreDisplay.textContent = score;
    }
});


// Handle "Play Again" click to reset state and start a fresh 10-question round without repeating prior round logic
const playAgainButton = getElement("#play-again");

playAgainButton.addEventListener("click", () => {
    startNewGame();
});

// Show the form for adding a new question when button is clicked
const addQuestionButton = getElement("#open-add-question");

addQuestionButton.addEventListener("click", () => {
    const addQuestion = getElement("#add-question");
    addQuestion.hidden = false;
});

// Listen for form submission when a user adds a new trivia question
const submitQuestionButton = getElement("#submit");
const questionForm = getElement("#add-question-form");
const clearFormButton = getElement("#clear");
const STORAGE_KEY = "userQuestion" + new Date().getTime(); // Unique key for each user-submitted question

submitQuestionButton.addEventListener("click", () => {

    // Display a validation error message if any required fields are incomplete, or save the new question if valid
    preventDefault();
    
    const newQuestionInput = getElement("#new-question");
    const newOption1Input = getElement("#new-option-1");
    const newOption2Input = getElement("#new-option-2");
    const newOption3Input = getElement("#new-option-3");
    const newOption4Input = getElement("#new-option-4");
    const correctAnswerSelect = getElement("#correct-answer-select");

    if (!newQuestionInput.value || !newOption1Input.value || !newOption2Input.value || !newOption3Input.value || !newOption4Input.value || !correctAnswerSelect.value) {
        errorMessage.textContent = "Please fill in all fields before submitting.";
        return;
    }

    // Append the new question to localStorage and update the available question pool in memory
    const formData = new FormData(questionForm);
    const newQuestion = {
        question: formData.get("new-question"),
        options: [
            formData.get("new-option-1"),
            formData.get("new-option-2"),
            formData.get("new-option-3"),
            formData.get("new-option-4")
        ],
        correctAnswer: formData.get("correct-answer-select")
    };

    // Clear/reset the form after a successful submission
    questionForm.reset();
});


// DOM content loaded
document.addEventListener("DOMContentLoaded", () => {
    startNewGame();
});