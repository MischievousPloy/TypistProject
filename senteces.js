let words = [];
let score = 0;
let inputBox = document.getElementById("wordInput");
let wordDiv = document.getElementById("wordDiv");
let submitButton = document.getElementById("submitButton");
let scoreDiv = document.getElementById("score");
let statistics = document.getElementById("statistics");
let timeSpan = document.getElementById("timeSpan");
let tryAgainButton = document.getElementById("tryAgainButton");

tryAgainButton.style.display = "none";
let gameMode = "Sentences";
let startGame = false;
let globalWord =  "REDI";

wordDiv.textContent = globalWord;
scoreDiv.textContent = score;


let time = 60;
let length = 0;
let count = 0;

main()


function generateWord(){
    let randomNum = Math.floor(Math.random() * words.length);

    return words[randomNum];
}



const inputHandler = function(e) {
  if(globalWord === "REDI" && inputBox.value === globalWord){
    Start();
  }
 
  count = inputBox.value.length - 1;
  if(globalWord === "REDI"){
      count = 0;
  }

  for(let i = 0; i <= count; i++){
      if(inputBox.value[i] !== globalWord[i]){
        inputBox.style.color = "red";
        count = inputBox.value.length;
        break;
    }
    else{
        inputBox.style.color = "green";
    }
  }

  if(inputBox.value === globalWord){
        if(globalWord !== "REDI"){
            score++;
        }

        globalWord = generateWord();
        wordDiv.textContent = globalWord;
        scoreDiv.textContent = score;

        inputBox.value = "";

        return;
    }
}



function startTimer(duration, display) {
    let timer = duration;

    let interval = setInterval(function () {
        let minutes = parseInt(timer / 60, 10);
        let seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (timer <= 0) {
            clearInterval(interval);
            endGame();

            return;
        }
        timer--;
    }, 1000);
}



function endGame(){
    startGame = false;
    let wordsPerSecond = (score / time).toFixed(2);
    statistics.textContent = "You scored " + score + " sentences. Congratulations!" // This to me doesn't make much sense, and might be better to just skip sentence mode.
    +" Sentences per second: " + wordsPerSecond // Alternatively, count words per minute, by counting spaces in the sentences, divide by 60 to show words per minute.
    tryAgainButton.style.display = "block";
}



function Start(){
    startGame = true;
    startTimer(time, timeSpan);
    wordInput.placeholder = "";
}



function newGame(){
    document.getElementById("sessionHistory").hidden = true;
    score = 0;
    startGame = true;
    globalWord = "REDI";
    wordDiv.textContent = globalWord;
    scoreDiv.textContent = score;
    tryAgainButton.style.display = "none";
    statistics.textContent = "";
    wordInput.placeholder = "Enter REDI to start";
}



async function main() {
let response = await fetch ("https://dummyjson.com/quotes");
let data = await response.json();

for(let i =0; i<data.quotes.length; i++){
    words.push(data.quotes[i].quote);
}

}



wordInput.addEventListener('input', inputHandler);
wordInput.addEventListener('propertychange', inputHandler);