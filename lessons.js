// Initialize lessons page
document.addEventListener("DOMContentLoaded", function () {
  setupAlphabetButtons();
  updatePracticeButtonsStatus();
});

function setupAlphabetButtons() {
  const alphabetGrid = document.getElementById("alphabetGrid");
  const completedLessons =
    JSON.parse(localStorage.getItem("completedLessons")) || [];

  if (alphabetGrid) {
    for (let i = 65; i <= 90; i++) {
      const letter = String.fromCharCode(i);
      const button = document.createElement("button");
      button.className = "lesson-btn";

      // Check if this letter is completed
      const isCompleted = completedLessons.includes(letter.toLowerCase());
      if (isCompleted) {
        button.classList.add("completed");
        button.innerHTML = `${letter} <span class="completed-indicator">✓</span>`;
      } else {
        button.textContent = letter;
      }

      button.onclick = () => startLetterLesson(letter.toLowerCase());
      alphabetGrid.appendChild(button);
    }
  }
}

function updatePracticeButtonsStatus() {
  const completedLessons =
    JSON.parse(localStorage.getItem("completedLessons")) || [];

  // Update punctuation practice button
  const punctuationBtn = document.querySelector(".punctuation-practice-btn");
  if (punctuationBtn) {
    const isPunctuationCompleted = completedLessons.includes("punctuation");
    if (isPunctuationCompleted) {
      punctuationBtn.classList.add("completed");
      punctuationBtn.innerHTML =
        'Practice Punctuation <span class="completed-indicator">✓</span>';
    }
  }

  // Update capitals practice button
  const capitalsBtn = document.querySelector(".capital-practice-btn");
  if (capitalsBtn) {
    const isCapitalsCompleted = completedLessons.includes("capitals");
    if (isCapitalsCompleted) {
      capitalsBtn.classList.add("completed");
      capitalsBtn.innerHTML =
        'Start Capital Letters Practice <span class="completed-indicator">✓</span>';
    }
  }
}

function startLetterLesson(letter) {
  // Store the lesson info in sessionStorage to pass to practice page
  sessionStorage.setItem("practiceType", "letter");
  sessionStorage.setItem("practiceLetter", letter);
  // Redirect to practice page
  window.location.href = "practice.html";
}

function startPunctuationLesson() {
  // Store the lesson info in sessionStorage to pass to practice page
  sessionStorage.setItem("practiceType", "punctuation");
  // Redirect to practice page
  window.location.href = "practice.html";
}

function startCapitalLesson() {
  // Store the lesson info in sessionStorage to pass to practice page
  sessionStorage.setItem("practiceType", "capitals");
  // Redirect to practice page
  window.location.href = "practice.html";
}
