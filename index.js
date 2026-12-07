"use strict";
/*
 Brain storming
 ok so basicaly this is rock paper scissor game
 1. user need to choose by clicking the button

in this part maybe we can use event delegation. so we assign event listener and
then mapping the target button and save the value of human choice
for this action we need to update function getHumanInput.

we already have function that calculate computer choice
then put those choice in evaluation function that we already have
update the score but dont show it yet

 2. description panel should show user choice vs computer choice
 need to create visual representative for the choice.
 for this we need to create class that represent those choice.
 make the class estetique with animation
 then create div element and asign to those class and append to the description panel

 after few seccond delete the visual and then anounce the result and show scores
 with text

 3. anounce who is won the round
 4. then start another round
  after anounce then start another round by clicking the button, clear the visual to start
 5. then after 5 round the game end then show the end result

 6. announce the winner
 
*/
// 1 create variables
let human_score = 0;
let computer_score = 0;
let round_number = 0;
const btnScissor = document.getElementById("scissor");
const btnRock = document.getElementById("rock");
const btnPaper = document.getElementById("paper");
const btnContainer = document.getElementById("button_container");
const roundContainer = document.getElementById("round");
const descriptionPanel = document.getElementById("descriptionPanel");
const choice = ["rock", "paper", "scissor"];
btnContainer.addEventListener("click", async (event) => {
    let humanChoice = getHumanInput(event);
    let computerChoice = getComputerInput();
    let Result = evaluate_choice(humanChoice, computerChoice);
    update_score(Result);
    createDesImage(humanChoice, computerChoice);
    await delay(1000);
    winOrLose(Result);
});
function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
function getHumanInput(event) {
    //get input
    //cleaning and evaluation
    let input_result = event.target.id;
    return input_result;
}
function getComputerInput() {
    let choice_number = Math.floor(Math.random() * 3);
    let the_input = choice[choice_number];
    console.log(`Computer: ${the_input}`);
    return the_input;
}
function evaluate_choice(human, computer) {
    if (human == computer)
        return "draw";
    switch (true) {
        case human == "rock" && computer == "scissor":
            return "win";
        case human == "rock" && computer == "paper":
            return "lose";
        case human == "paper" && computer == "rock":
            return "win";
        case human == "paper" && computer == "scissor":
            return "lose";
        case human == "scissor" && computer == "paper":
            return "win";
        case human == "scissor" && computer == "rock":
            return "lose";
    }
}
function update_score(input) {
    const human_score_text = document.getElementById("humanScore");
    const computer_score_text = document.getElementById("computerScore");
    const round_text = document.getElementById("round");
    if (input == "win") {
        human_score = human_score + 1;
        human_score_text.textContent = `Your Score: ${human_score}`;
    }
    else if (input == "lose") {
        computer_score = computer_score + 1;
        computer_score_text.textContent = `Computer Score: ${computer_score}`;
    }
    else if (input == "draw") {
    }
    round_number = round_number + 1;
    round_text.textContent = `Round: ${round_number}`;
}
// create function that create description image
//
const DesContainer = document.querySelector(".DesContainer");
const DesPanel = document.getElementById("descriptionPanel");
let new_container = DesContainer?.cloneNode(true);
function clearTemp() {
    let temp = document.querySelectorAll(".temp");
    temp.forEach((x) => x.remove());
}
function createDesImage(human_Choice, computer_Choice) {
    let icon = {
        rock: "🪨",
        paper: "🧻",
        scissor: "✂️",
    };
    clearTemp();
    let newContainer_human = DesContainer.cloneNode(true);
    newContainer_human.querySelector("button").textContent = icon[human_Choice];
    newContainer_human.querySelector("p").textContent = "You";
    newContainer_human.style.display = "flex";
    newContainer_human.style.flexDirection = "column";
    newContainer_human.style.alignItems = "center";
    newContainer_human.classList.add("temp");
    let vs = document.createElement("p");
    vs.textContent = "vs";
    vs.classList.add("vs", "temp");
    let newContainer_computer = DesContainer.cloneNode(true);
    newContainer_computer.querySelector("button").textContent =
        icon[computer_Choice];
    newContainer_computer.querySelector("p").textContent = "Computer";
    newContainer_computer.style.display = "flex";
    newContainer_computer.style.flexDirection = "column";
    newContainer_computer.style.alignItems = "center";
    newContainer_computer.classList.add("temp");
    DesPanel.appendChild(newContainer_human);
    DesPanel.appendChild(vs);
    DesPanel.appendChild(newContainer_computer);
}
async function winOrLose(winoflose) {
    clearTemp();
    let winOrLose = document.createElement("p");
    let withyou = "You ";
    if (winoflose == "draw") {
        withyou = "";
    }
    winOrLose.textContent = `${withyou}${winoflose}`;
    winOrLose.classList.add("vs", "temp");
    winOrLose.style.textAlign = "center";
    DesPanel?.appendChild(winOrLose);
    if (round_number >= 5) {
        await delay(1000);
        if (human_score > computer_score) {
            winOrLose.textContent = "The Game is End: You win the game!";
        }
        else if (human_score < computer_score) {
            winOrLose.textContent = "The Game is End: You lose the game!";
        }
        else {
            winOrLose.textContent = "The game is End: The score is equal!";
        }
    }
}
