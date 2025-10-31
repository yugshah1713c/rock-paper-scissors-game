let userScore = 0;
let compScore = 0;
let userCount = document.querySelector("#user-score");
let compCount = document.querySelector("#comp-score");
let msg = document.querySelector("#msg");
let dec = document.querySelector("h2");
let decContainer = document.querySelector(".dec")


//for home page
let box1 = document.querySelector("#box1");
let box2 = document.querySelector("#box2");
let box3 = document.querySelector("#box3");
let box4 = document.querySelector("#box4");
let box5 = document.querySelector("#box5");
let box = document.querySelectorAll(".point");

const choices = document.querySelectorAll(".choice");

const getCompChoice = () =>{
    const option = ["rock","paper" , "scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return option[randIdx];
}

const checklevel = () =>{
  if (userScore === 30){
    console.log("user haas been win");
    decContainer.classList.remove("add");
  }
  else if(compScore === 30){
    console.log("computer has been win");
  }
}



 
const userWin = (userchoice,compChoice) =>{
         
    if((userchoice === "rock"&&compChoice === "scissors")||
       (userchoice === "paper"&&compChoice === "rock")||
       (userchoice === "scissors"&&compChoice === "paper"))
       {
        userScore++
        userCount.innerText = userScore;
        msg.innerText=((`You win!:) your ${userchoice} beats ${compChoice}`));
        msg.style.backgroundColor = "green" 
        checklevel();
       
       }
      else if(userchoice === compChoice){
        msg.innerText=(`Draw ${userchoice} and ${compChoice} are equal`) 
        msg.style.backgroundColor="#08BDBD"
      }
      else{
        compScore++
        compCount.innerText = compScore
        msg.innerText=(`You lose :( ${compChoice} beats your ${userchoice}`);
        msg.style.backgroundColor = "red"
      }
}



const playGame = (userchoice) => {
        const compChoice = getCompChoice();
        userWin(userchoice,compChoice);
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
        
    })
})