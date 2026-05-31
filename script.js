const questions = [
{
question:"Which language is used for web page structure?",
answer:"HTML",
options:["Python","Java","HTML","C++"]
},
{
question:"Which language is famous for Data Science?",
answer:"Python",
options:["Python","CSS","HTML","C++"]
},
{
question:"Which language is used for styling web pages?",
answer:"CSS",
options:["Java","CSS","Python","DSA"]
},
{
question:"Which language runs in the browser?",
answer:"JavaScript",
options:["Java","Python","JavaScript","C++"]
},
{
question:"Which concept stands for Data Structures and Algorithms?",
answer:"DSA",
options:["DSA","CSS","HTML","Python"]
}
];

let score = 0;
let current = 0;

function loadQuestion(){
    document.getElementById("question").innerText =
    questions[current].question;

    const buttons = document.querySelectorAll("button");

    questions[current].options.forEach((opt,index)=>{
        buttons[index].innerText = opt;
    });
}

function checkAnswer(btn){
    let answer = btn.innerText;

    if(answer === questions[current].answer){
        score += 10;
        document.getElementById("result").innerHTML =
        "✅ Correct!";
    }else{
        document.getElementById("result").innerHTML =
        "❌ Wrong!";
    }

    document.getElementById("score").innerText = score;

    current++;

    if(current < questions.length){
        setTimeout(loadQuestion,1000);
    }else{
        document.getElementById("question").innerHTML =
        "🏆 Game Over!";
        document.querySelector(".options").style.display="none";
    }
}

loadQuestion();