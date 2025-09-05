var jokeContainer = document.getElementById("joke-container");
var setup = document.getElementById("setup").textContent;
var punchline = document.getElementById("punchline").textContent;
var loadBtn = document.getElementById("loadJokeBtn");
var status = document.getElementById("status").textContent;


async function loadJoke() {
    const joke_api = await fetch ("https://official-joke-api.appspot.com/random_joke");
    const joke_json = await joke_api.json();

    console.log(joke_json);
}

loadBtn.addEventListener("click", () => {
    loadJoke();
});