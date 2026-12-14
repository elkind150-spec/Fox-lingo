
const homeScreen = document.getElementById("homeScreen");
const phraseScreen = document.getElementById("phraseScreen");
const discoverBtn = document.getElementById("discoverBtn");
const closeBtn = document.getElementById("closeBtn");
const anotherBtn = document.getElementById("anotherBtn");
const answers = document.querySelectorAll(".answer");
const feedback = document.getElementById("feedback");
const definition = document.getElementById("definition");

discoverBtn.addEventListener("click", () => {
  homeScreen.classList.add("hidden");
  phraseScreen.classList.remove("hidden");
  feedback.textContent = "";
  definition.classList.add("hidden");
  answers.forEach(button => {
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  });
});

closeBtn.addEventListener("click", goHome);
anotherBtn.addEventListener("click", goHome);

function goHome() {
  phraseScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
}

answers.forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.correct === "true") {
      feedback.textContent = "Correct! Well done!";
      feedback.style.color = "#218653";
      definition.classList.remove("hidden");
      answers.forEach(answer => answer.disabled = true);
    } else {
      feedback.textContent = "Not quite. Try another option!";
      feedback.style.color = "#c65b43";
      button.disabled = true;
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
