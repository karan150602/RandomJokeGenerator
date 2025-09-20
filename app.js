const jokeText = document.getElementById("joke");
const jokeBtn = document.getElementById("jokeBtn");

async function getJoke() {
  jokeText.innerText = "Loading Joke....";

  try {
    const response = await fetch("https://icanhazdadjoke.com/", {
      headers: { Accept: "application/json" },
    });
    const data = await response.json();
    jokeText.innerText = data.joke;
  } catch (error) {
    jokeText.innerText = "Oops! Something went wrong!";
    console.log(error);
  }
}

jokeBtn.addEventListener("click", getJoke);

const dogImage = document.getElementById("dogImage");
const dogBtn = document.getElementById("dogBtn");

async function getDog() {
  dogImage.src = "";
  dogImage.alt = "Loading dog....";

  try {
    let response = await fetch("https://dog.ceo/api/breeds/image/random");
    let data = await response.json();
    dogImage.src = data.message;
  } catch (error) {
    dogImage.src = "";
    dogImage.alt = "Oops! Something went wrong!";
    console.log(error);
  }
}

window.addEventListener("load", getDog);
dogBtn.addEventListener("click", getDog);
