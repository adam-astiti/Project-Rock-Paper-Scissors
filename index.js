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
const choice = ["rock", "paper", "scisor"];
btnContainer.addEventListener("click", (event) => {
    let humanChoice = getHumanInput(event);
    let computerChoice = getComputerInput();
    let Result = evaluate_choice(humanChoice, computerChoice);
});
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
        case human == "rock" && computer == "scisor":
            return "win";
        case human == "rock" && computer == "paper":
            return "lose";
        case human == "paper" && computer == "rock":
            return "win";
        case human == "paper" && computer == "scisor":
            return "lose";
        case human == "scisor" && computer == "paper":
            return "win";
        case human == "scicor" && computer == "rock":
            return "lose";
    }
}
function evaluate_and_action(input) {
    if (input == "win") {
        human_score = human_score + 1;
        console.log("You are win!");
        window.alert("you are win!");
    }
    else if (input == "lose") {
        computer_score = computer_score + 1;
        console.log("You lose!");
        window.alert("You are lose!");
    }
    else if (input == "draw") {
        console.log("draw");
        window.alert("draw");
    }
    round_number = round_number + 1;
    roundContainer.textContent = `Round: ${round_number}`;
}
// 4. create function to play one round
// call gethumaninput() call getcominput() assingn each of those into separate variable
// use those result in human vs computer function
function playround(event) {
    let human_input = getHumanInput(event);
    let computer_input = getComputerInput();
    let evaluate_result = evaluate_choice(human_input, computer_input);
    evaluate_and_action(evaluate_result);
    console.log(`human score: ${human_score}`);
    console.log(`computer score: ${computer_score}`);
}
// 5. create function that play round in certain amount of time
// just get number parameter to call playoneround function in certain amount of time
// use forloop to achieve this
// then console.log the result()
//
function roundNum() {
    let num = prompt("how many round you want to play?: ");
    num = Number(num);
    while (Number.isNaN(num)) {
        num = prompt("how many round you want to play?: ");
        num = Number(num);
        console.log(num);
    }
    if (typeof num == "number") {
        return num;
    }
    else
        return 0;
}
function scoreEval() {
    if (human_score > computer_score) {
        window.alert("The Game is End: You are win the game!");
    }
    else if (human_score < computer_score) {
        window.alert("The Game is End: You are lose the game!");
    }
    else {
        window.alert("The game is End: The score is equal!");
    }
    window.alert(`Here is the result\nHuman Score: ${human_score}\nComputer Score: ${computer_score}`);
}
function startPlay() {
    let round_number = roundNum();
    for (let steps = 0; steps < round_number; steps++) {
        playround();
    }
    scoreEval();
}
// create function that create description image
//
const DesContainer = document.querySelector(".DesContainer");
const DesPanel = document.getElementById("descriptionPanel");
let new_container = DesContainer?.cloneNode(true);
function createDesImage(human_Choice, computer_Choice) {
    let icon = {
        rock: "🪨",
        paper: "🧻",
        scissor: "✂️",
    };
    let newContainer_human = DesContainer.cloneNode(true);
    newContainer_human.querySelector("button").textContent = icon[human_Choice];
    newContainer_human.querySelector("p").textContent = human_Choice;
    let vs = document.createElement("p");
    vs.textContent = "vs";
    vs.classList.add("vs");
    let newContainer_computer = DesContainer.cloneNode(true);
    newContainer_computer.querySelector("button").textContent =
        icon[computer_Choice];
    newContainer_computer.querySelector("p").textContent = computer_Choice;
    DesContainer?.appendChild(newContainer_human);
    DesContainer?.appendChild(vs);
    DesContainer?.appendChild(newContainer_computer);
}
