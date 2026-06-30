let answer_number
let correctCount = 0;
let incorrectCount = 0;
function generaterandomnumber(){
    answer_number=Math.floor(Math.random()*20)+1
}
const heading = document.createElement('h2')
heading.innerHTML = "Guess the number"
document.body.appendChild(heading)

const inputField = document.createElement('input');
inputField.type = "number";
document.body.appendChild(inputField);

const guessbutton = document.createElement('button')
guessbutton.innerText = "Guess";
document.body.appendChild(guessbutton)

const rerandomizebutton = document.createElement('button')
rerandomizebutton.innerText = "Randomize Number" 
document.body.appendChild(rerandomizebutton)

const stats = document.createElement('button')
stats.innerText = "Show Status"
document.body.appendChild(stats)

const messageDisplay = document.createElement('div')
document.body.appendChild(messageDisplay);

guessbutton.addEventListener("click", function(){
    const guess = Number(inputField.value)

    if (inputField.value === "" || guess < 1 || guess > 20){
        messageDisplay.innerText = "Please enter a valid number between 1 and 20."
        return;
    }
    
    if (guess > answer_number){
        messageDisplay.innerText = "Way too high, slow down buddy"
        incorrectCount++;
    }else if(guess < answer_number){
        messageDisplay.innerText = "Way too low, quicken your pace buddy"
        incorrectCount++;
    }else{
        messageDisplay.innerText = "thats the right speed";
        correctCount++;
        generaterandomnumber();
    }
})
rerandomizebutton.addEventListener('click', function(){
    generaterandomnumber();
    messageDisplay.innerText = "You changed the number now its different";
    inputField.value = ""
})
stats.addEventListener('click', function(){
    messageDisplay.innerText = "Correct guess: " + correctCount + " | Incorrect Guesses: " +incorrectCount;
})