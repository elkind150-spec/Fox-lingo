
const homeScreen = document.getElementById("homeScreen");
const phraseScreen = document.getElementById("phraseScreen");

const discoverBtn = document.getElementById("discoverBtn");
const closeBtn = document.getElementById("closeBtn");
const anotherBtn = document.getElementById("anotherBtn");

const levelSelect = document.getElementById("levelSelect");
const phraseType = document.getElementById("phraseType");

const answers = document.querySelectorAll(".answer");
const feedback = document.getElementById("feedback");
const definition = document.getElementById("definition");
const quiz = document.getElementById("quiz");

// CURRENT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();

// RESTORE SAVED LEVEL
const savedLevel = localStorage.getItem("foxLingoLevel");

if (savedLevel && ["A1", "A2", "B1", "B2", "C1", "C2"].includes(savedLevel)) {
  levelSelect.value = savedLevel;
}

// SAVE SELECTED LEVEL
levelSelect.addEventListener("change", () => {
  localStorage.setItem("foxLingoLevel", levelSelect.value);
});

// OPEN DAILY PHRASE
discoverBtn.addEventListener("click", () => {
  const selectedLevel = levelSelect.value;

  localStorage.setItem("foxLingoLevel", selectedLevel);

  phraseType.textContent = `DAILY PHRASE · ${selectedLevel}`;

  homeScreen.classList.add("hidden");
  phraseScreen.classList.remove("hidden");

  resetQuiz();
});

// RETURN HOME
closeBtn.addEventListener("click", goHome);
anotherBtn.addEventListener("click", goHome);

function goHome() {
  phraseScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
}

// RESET QUIZ
function resetQuiz() {
  feedback.textContent = "";
  definition.classList.add("hidden");
  quiz.classList.remove("hidden");

  answers.forEach(button => {
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  });
}

// ANSWER VALIDATION
answers.forEach(button => {
  button.addEventListener("click", () => {

    if (button.dataset.correct === "true") {

      feedback.textContent = "Correct! Well done!";
      feedback.style.color = "#218653";

      button.classList.add("correct");

      quiz.classList.add("hidden");
      definition.classList.remove("hidden");

    } else {

      feedback.textContent = "Not quite. Try another option!";
      feedback.style.color = "#c65b43";

      button.classList.add("incorrect");
      button.disabled = true;
    }
  });
});
