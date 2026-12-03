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
wordInput.addEventListener('input', inputHandler);
wordInput.addEventListener('propertychange', inputHandler);


let time = 10;
let gameMode = "Words";
let startGame = false;;
let globalWord =  "REDI";

wordDiv.textContent = globalWord;
scoreDiv.textContent = score;

main()

function generateWord(){
    let randomNum = Math.floor(Math.random() * words.length);
    
    return words[randomNum];
}



const inputHandler = function(e) {
  if(globalWord === "REDI" && inputBox.value === globalWord){
    Start();
    createSession(score, gameMode);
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
            saveSession(score, gameMode);
            displaySessions();
            
            return;
        }
        timer--;
    }, 1000);
}



function endGame(){
    startGame = false;
    let wordsPerSecond = (score / time).toFixed(2);
    statistics.textContent = "You scored " + score + " words. Congratulations!"
    +" Words per second: " + wordsPerSecond
    globalWord = "REDI";
    tryAgainButton.style.display = "block";
}



function Start(){
    startGame = true;
    startTimer(time, timeSpan);
    wordInput.placeholder = "";
}



function newGame(){
    score = 0;
    startGame = true;
    globalWord = "REDI";
    wordDiv.textContent = globalWord;
    scoreDiv.textContent = "Our score is " + score;
    tryAgainButton.style.display = "none";
    statistics.textContent = "";
    wordInput.placeholder = "Enter REDI to start";
}



async function main() {
let response = await fetch ("https://random-word-api.herokuapp.com/word?number=100");
let data = await response.json();

for(let i =0; i<data.length; i++){
    words.push(data[i]);
}

}



function createSession(Score, gameMode) {
    let session = {
        score: Score,
        date: new Date().toLocaleString(),
        mode: gameMode
    };

    return session;
}



function saveSession(Score, gameMode) {
    let session = createSession(Score, gameMode);
    let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
    sessions.push(session);
    localStorage.setItem("sessions", JSON.stringify(sessions));
}



function displaySessions() {
    let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
    let sessionList = document.getElementById("sessionList");
    sessionList.innerHTML = "";
    for(let i = 0; i < sessions.length; i++){
        let sessionItem = document.createElement("li");
        sessionItem.textContent = "Score: " + sessions[i].score + " | Date: " + sessions[i].date + " | Mode: " + sessions[i].mode;
        sessionList.appendChild(sessionItem);
    }
}
