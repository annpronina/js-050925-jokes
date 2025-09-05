var jokeContainer = document.getElementById("joke-container");
var setupContainer = document.getElementById("setupContainer");
var punchlineContainer = document.getElementById("punchlineContainer");
var loadBtn = document.getElementById("loadJokeBtn");
var statusContainer = document.getElementById("statusContainer");


async function loadJoke(hideOldJoke = true) {
    if (hideOldJoke) {
        setupContainer.textContent = " ";
        punchlineContainer.textContent = " ";
        statusContainer.textContent = "Loading...";

    }
    
    const joke_api = await fetch ("https://official-joke-api.appspot.com/random_joke");
    const joke_json = await joke_api.json();

    console.log(joke_json);
    //return joke_json;

    setupContainer.textContent = joke_json.setup;
    punchlineContainer.textContent = joke_json.punchline;

    statusContainer.textContent = " ";
}


loadBtn.addEventListener("click", loadJoke);