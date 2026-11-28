let words = ["word1","word2","word3","word4","word5","word6"];
let score = 0;
let inputBox = document.getElementById("wordInput");
let wordDiv = document.getElementById("wordDiv");
let submitButton = document.getElementById("submitButton");
let scoreDiv = document.getElementById("score");

function generateWord(){
    let randomNum = Math.floor(Math.random() * words.length);
    

    return words[randomNum];
}
let globalWord =  generateWord();
console.log("Our SECRET WORD IS " + globalWord);

wordDiv.textContent = globalWord;
scoreDiv.textContent = "Our score is " + score;


// function checkCorrectness(){
//     if(inputBox.value === globalWord){

//         score++;
//         console.log("Our input is " + inputBox.value);
//         console.log("Our global word is " + globalWord);
//         console.log("Our score word is " + score);

//         globalWord = generateWord();
//         wordDiv.textContent = globalWord;
//         scoreDiv.textContent = "Our score is " + score;
//         console.log("Our global new word is " + globalWord);

//         return;
//     }
//     inputBox.value = "";
// console.log("incorrect input");
// }





const inputHandler = function(e) {
  if(inputBox.value === globalWord){

        score++;
        console.log("Our input is " + inputBox.value);
        console.log("Our global word is " + globalWord);
        console.log("Our score word is " + score);

        globalWord = generateWord();
        wordDiv.textContent = globalWord;
        scoreDiv.textContent = "Our score is " + score;
        console.log("Our global new word is " + globalWord);

        inputBox.value = "";
        return;
    }
console.log("incorrect input");
}


wordInput.addEventListener('input', inputHandler);
wordInput.addEventListener('propertychange', inputHandler);




function startTimer(duration, display) {
    let timer = duration, minutes, seconds;
    setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (--timer < 0) {
            timer = duration;
        }
    }, 1000);
}

window.onload = function () {
    let fiveMinutes = 60,
        display = document.querySelector('#time');
    startTimer(fiveMinutes, display);
};