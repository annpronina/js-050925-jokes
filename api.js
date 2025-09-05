const jokeContainer = document.getElementById("joke-container");
const setup = document.getElementById("setup");
const punchline = document.getElementById("punchline");
const loadBtn = document.getElementById("loadJokeBtn");
const status = document.getElementById("status");

loadBtn.addEventListener("click", () => {
    fetchJoke();
});