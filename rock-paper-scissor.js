let choices=document.querySelectorAll(".choice");
let user_score=0
let comp_score=0
let score1=document.querySelector(".user-score");
let score2=document.querySelector(".comp-score");
let restart=document.querySelector(".restart");
let draw=document.querySelector(".draw");
let arr=['rock','paper','scissor']
for(let choice of choices){
    choice.addEventListener("click",()=>{
        user_choice=choice.getAttribute("id");
        comp_choice=arr[Math.floor((Math.random()*3))];
        console.log(user_choice);
        console.log(comp_choice);
        draw.innerText='';
        checkWinner(user_choice,comp_choice);
    });
}
function checkWinner(user_choice,comp_choice){
    if(user_choice===comp_choice){
        draw.innerText='Draw !'
    }
    else if((user_choice==='rock' && comp_choice==='paper') || (user_choice==='paper' && comp_choice==='scissor') || (user_choice==='scissor' && comp_choice==='rock') ){
       comp_score++;
        score2.innerText=(comp_score);
    }
    else{
        user_score++;
        score1.innerText=(user_score);
    }
    user_choice='';
    comp_choice='';
    
}
restart.addEventListener("click",()=>{
    user_score=0;
    comp_score=0;
     score1.innerText='0';
      score2.innerText='0';
})
