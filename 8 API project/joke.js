const URL = "https://official-joke-api.appspot.com/random_joke";
const btn = document.getElementById("btn");
const question = document.getElementById("question");
const answer = document.getElementById("answer");


async function getJoke() {
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data);
    question.innerText = data.setup;
    answer.innerText = ".......";
    setTimeout(()=>{
        answer.innerText = data.punchline;
    }, 3000);
}

btn.addEventListener("click", getJoke);