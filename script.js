let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userScorePara = document.querySelector("#user_score");
let compScorePara = document.querySelector("#comp_score");


const compChoice = ()=>{
    const options = ["rock","paper","scissors"];
    const randomIdx = Math.floor(Math.random()*3);
    return options[randomIdx];
    
};

const showWinner = (userWin,userChoice,compuChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("YOU WIN !!!");
        msg.innerText = `YOU WIN !!! ${userChoice} beats ${compuChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
        console.log("YOU LOSE ...");
        msg.innerText = `YOU LOSE ... ${userChoice} beaten by ${compuChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice)=>{
    const compuChoice = compChoice();
    console.log("user choice =",userChoice);
    console.log("comp choice =",compuChoice);
    
    
    if(userChoice === compuChoice){
        console.log("Game is Draw");
        msg.innerText = "Draw Game . Play Again ...";
         msg.style.backgroundColor = "#081b31";
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compuChoice === "paper" ? false: true;
        }
        else if(userChoice === "paper"){
            userWin = compuChoice === "scissors" ? false:true;
        }
        else{
            userWin = compuChoice === "rock" ? false:true;
        }
        showWinner(userWin,userChoice,compuChoice);
    }
    
}; 

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
});
