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


let time = 10;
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
    createSession(score, gameMode);  // Create a session when the game starts to keep record of the score, game mode and date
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
            saveSession(score, gameMode); // Save the session to local storage when the game ends
            displaySessions(); // Load the session history from local storage and display it in table
            document.getElementById("sessionHistory").hidden = false;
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

// Session History Functions

//create a session object with score, date, and game mode
function createSession(Score, gameMode) {
    let session = {
        score: Score,
        date: new Date().toLocaleString(),
        mode: gameMode
    };

    return session;
}


//save the session object to local storage using JSON.stringify
function saveSession(Score, gameMode) {
    let session = createSession(Score, gameMode);
    let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
    sessions.push(session);
    localStorage.setItem("sessions", JSON.stringify(sessions));
}


//display the session history from local storage
function displaySessions() {
    let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
    let sessionList = document.getElementById("sessionList");
    sessionList.innerHTML = "";
    for(let i = sessions.length - 1; i >= 0; i--){
        
        // Create the main list item
        let sessionItem = document.createElement("li");
        sessionItem.className = "session-item";

        // Create the top row
        let sessionTop = document.createElement("div");
        sessionTop.className = "session-top";

        // Create the score
        let sessionScore = document.createElement("span");
        sessionScore.className = "session-score";
        sessionScore.textContent = sessions[i].score;

        // Create the mode
        let sessionMode = document.createElement("span");
        sessionMode.className = "session-mode";
        sessionMode.textContent = sessions[i].mode;

        // Create the date
        let sessionDate = document.createElement("div");
        sessionDate.className = "session-date";
        sessionDate.textContent = sessions[i].date;

        // Add score and mode to the top row
        sessionTop.appendChild(sessionScore);
        sessionTop.appendChild(sessionMode);

        // Add top row and date to the list item
        sessionItem.appendChild(sessionTop);
        sessionItem.appendChild(sessionDate);

        // Add the completed item to the list
        sessionList.appendChild(sessionItem);
    }
}

wordInput.addEventListener('input', inputHandler);
wordInput.addEventListener('propertychange', inputHandler);