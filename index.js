"use strict";
/*
 Create rock papper scisor game with console
 no gui, no dom
 */
// brain storming
// 1. create function that get human input and return human choice. maybe we can use window.promt()
// 2. create function that get computer input (maybe Math random and convert random result into string then return it)
// 3. create function that calculate human input vs computer input
// 4. create conditional that do action. what happen if win and lose (add score)
// 5. ow we need score variable for computer and human
// 6. we also need function to play the round
// 7. need function to play the game for 5 round
// 8. another function to calculate the score and print entire result
//
//
// logic sequence
// 1. create human and computer score variable
let human_score = 0;
let computer_score = 0;
// 2. create function to get human input and then create another function to calculate computer input
//
// for human
// use prompt()
// we need to make sure that the input is clean (no typo)
// need to create string data cleaning
// need to create loop if the input still wrong to ask the user to input again
const choice = ["rock", "paper", "scisor"];
function getHumanInput() {
    //get input
    //cleaning and evaluation
    let input_result = null;
    while (!input_result) {
        let the_input = prompt("choose rock paper scisor");
        input_result = input_cleaner(the_input);
    }
    console.log(`Human: ${input_result}`);
    return input_result;
}
function input_cleaner(input) {
    if (!input)
        return null;
    const clean_input = input.trim().toLowerCase();
    if (choice.includes(clean_input)) {
        return clean_input;
    }
    else {
        return null;
    }
}
//
// for computer
// create array of string rock papper scisor
// create function with Math.random and also floor that return value 1-3 or 0-2.
// use this numeric value to index the array and use that value as computer choice
function getComputerInput() {
    let choice_number = Math.floor(Math.random() * 3);
    let the_input = choice[choice_number];
    console.log(`Computer: ${the_input}`);
    return the_input;
}
// 3. function human vs computer input
// maybe we need switch that evaluate condition
// then if human win add 1 to human score then also do the same thing for computer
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
function evaluate_and_update_score(input) {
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
}
// 4. create function to play one round
// call gethumaninput() call getcominput() assingn each of those into separate variable
// use those result in human vs computer function
function playround() {
    let human_input = getHumanInput();
    let computer_input = getComputerInput();
    let evaluate_result = evaluate_choice(human_input, computer_input);
    evaluate_and_update_score(evaluate_result);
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
startPlay();
