// Wait for the DOM to finish loading before running the game
// Get the button elements and add event listeners to them

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("button");

    for (const button of buttons) {
        button.addEventListener("click", () => {
            if (button.dataset.type === "submit") {
                checkAnswer();
            } else {
                const gameType = button.dataset.type;
                runGame(gameType);
            }
        });
    }

    document.getElementById("answer-box").addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            checkAnswer();
        }
    });

    runGame("addition");
});

/**
 * The main game "loop", called when the script is first loaded
 * and after the user's answer has been processed
 */
function runGame(gameType) {
    const answerBox = document.getElementById("answer-box");
    answerBox.value = "";
    answerBox.focus();

    // Creates two random numbers between 1 and 25
    const num1 = Math.floor(Math.random() * 25) + 1;
    const num2 = Math.floor(Math.random() * 25) + 1;

    if (gameType === "addition") {
        displayAdditionQuestion(num1, num2);
    } else if (gameType === "multiply") {
        displayMultiplyQuestion(num1, num2);
    } else if (gameType === "subtract") {
        displaySubtractQuestion(num1, num2);
    } else if (gameType === "division") {
        displayDivisionQuestion(num1, num2);
    } else {
        alert(`Unknown game type: ${gameType}`);
        throw new Error(`Unknown game type: ${gameType}. Aborting!`);
    }
}

/**
 * Checks the answer against the first element in
 * the returned calculateCorrectAnswer array
 */
function checkAnswer() {
    const userAnswer = parseInt(document.getElementById("answer-box").value, 10);
    const [correctAnswer, gameType] = calculateCorrectAnswer();
    const isCorrect = userAnswer === correctAnswer;

    if (isCorrect) {
        alert("Hey! You got it right! :D");
        incrementScore();
    } else {
        alert(`Awwww.... you answered ${userAnswer}. The correct answer was ${correctAnswer}!`);
        incrementWrongAnswer();
    }

    runGame(gameType);
}

/**
 * Gets the operands (the numbers) and the operator (plus, minus etc)
 * directly from the DOM, and returns the correct answer.
 */
function calculateCorrectAnswer() {
    const operand1 = parseInt(document.getElementById("operand1").textContent, 10);
    const operand2 = parseInt(document.getElementById("operand2").textContent, 10);
    const operator = document.getElementById("operator").textContent;

    if (operator === "+") {
        return [operand1 + operand2, "addition"];
    } else if (operator === "x") {
        return [operand1 * operand2, "multiply"];
    } else if (operator === "-") {
        return [operand1 - operand2, "subtract"];
    } else if (operator === "/") {
        return [operand1 / operand2, "division"];
    } else {
        alert(`Unimplemented operator ${operator}`);
        throw new Error(`Unimplemented operator ${operator}. Aborting!`);
    }
}

/**
 * Gets the current score from the DOM and increments it by 1
 */
function incrementScore() {
    const oldScore = parseInt(document.getElementById("score").textContent, 10);
    document.getElementById("score").textContent = oldScore + 1;
}

/**
 * Gets the current tally of incorrect answers from the DOM and increments it by 1
 */
function incrementWrongAnswer() {
    const oldScore = parseInt(document.getElementById("incorrect").textContent, 10);
    document.getElementById("incorrect").textContent = oldScore + 1;
}

function displayAdditionQuestion(operand1, operand2) {
    document.getElementById("operand1").textContent = operand1;
    document.getElementById("operand2").textContent = operand2;
    document.getElementById("operator").textContent = "+";
}

function displaySubtractQuestion(operand1, operand2) {
    // Larger number goes first so the answer is never negative
    document.getElementById("operand1").textContent = Math.max(operand1, operand2);
    document.getElementById("operand2").textContent = Math.min(operand1, operand2);
    document.getElementById("operator").textContent = "-";
}

function displayMultiplyQuestion(operand1, operand2) {
    document.getElementById("operand1").textContent = operand1;
    document.getElementById("operand2").textContent = operand2;
    document.getElementById("operator").textContent = "x";
}

function displayDivisionQuestion(operand1, operand2) {
    // Multiplying first guarantees a whole-number answer
    // and that the larger number is always shown first
    const dividend = operand1 * operand2;
    document.getElementById("operand1").textContent = dividend;
    document.getElementById("operand2").textContent = operand2;
    document.getElementById("operator").textContent = "/";
}
