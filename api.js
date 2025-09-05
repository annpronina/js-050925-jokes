var jokeContainer = document.getElementById("joke-container");
var setup = document.getElementById("setup").textContent;
var punchline = document.getElementById("punchline").textContent;
var loadBtn = document.getElementById("loadJokeBtn");
var status = document.getElementById("status");


async function loadJoke() {
    status.textContent = "Loading.."
}

loadBtn.addEventListener("click", () => {
    loadJoke();
});