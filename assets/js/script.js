// Wait for the DOM to finish loading before running the game
// Get the button elements and add event listeners to them

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("button");

    for (const button of buttons) {
        button.addEventListener("click", () => {
            if (button.dataset.type === "submit") {
                alert("You clicked Submit!");
            } else {
                const gameType = button.dataset.type;
                alert(`You clicked ${gameType}`);
            }
        });
    }
});

function runGame() {

}

function checkAnswer() {

}

function calculateCorrectAnswer() {

}

function incrementScore() {

}

function incrementWrongAnswer() {

}

function displayAdditionQuestion() {

}

function displaySubtractQuestion() {

}

function displayMultiplyQuestion() {

}