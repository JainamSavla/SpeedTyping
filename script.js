// Simple word list for typing practice
const words = [
  "the",
  "and",
  "for",
  "are",
  "but",
  "not",
  "you",
  "all",
  "can",
  "had",
  "her",
  "was",
  "one",
  "our",
  "out",
  "day",
  "get",
  "has",
  "him",
  "his",
  "how",
  "its",
  "may",
  "new",
  "now",
  "old",
  "see",
  "two",
  "who",
  "boy",
  "did",
  "man",
  "car",
  "run",
  "big",
  "way",
  "too",
  "any",
  "came",
  "come",
  "good",
  "just",
  "long",
  "made",
  "make",
  "many",
  "over",
  "such",
  "take",
  "than",
  "them",
  "well",
  "were",
  "about",
  "after",
  "again",
  "before",
  "being",
  "could",
  "every",
  "first",
  "found",
  "great",
  "group",
  "house",
  "large",
  "light",
  "might",
  "never",
  "other",
  "place",
  "right",
  "small",
  "sound",
  "still",
  "think",
  "three",
  "under",
  "water",
  "where",
  "while",
  "world",
  "would",
  "write",
  "years",
  "young",
  "asked",
  "black",
  "bring",
  "close",
  "early",
  "family",
  "going",
  "green",
  "happy",
  "heart",
  "heard",
  "important",
  "inside",
  "kind",
  "leave",
  "left",
  "line",
  "little",
  "money",
  "music",
  "night",
  "open",
  "paper",
  "play",
  "point",
  "read",
  "school",
  "seem",
  "short",
  "show",
  "since",
  "start",
  "state",
  "story",
  "system",
  "tell",
  "turn",
  "until",
  "used",
  "voice",
  "white",
  "without",
  "work",
  "according",
  "activity",
  "actually",
  "against",
  "although",
  "always",
  "another",
  "anything",
  "around",
  "because",
  "become",
  "between",
  "business",
  "cannot",
  "change",
  "children",
  "company",
  "complete",
  "consider",
  "continue",
  "course",
  "create",
  "decision",
  "develop",
  "different",
  "difficult",
  "during",
  "education",
  "everything",
  "example",
  "experience",
  "follow",
  "however",
  "include",
  "increase",
  "information",
  "instead",
  "interest",
  "knowledge",
  "language",
  "looking",
  "meeting",
  "moment",
  "movement",
  "necessary",
  "nothing",
  "number",
  "obvious",
  "opportunity",
  "organization",
  "particular",
  "performance",
  "picture",
  "population",
  "position",
  "possible",
  "present",
  "pressure",
  "probably",
  "problem",
  "process",
  "program",
  "project",
  "provide",
  "purpose",
  "question",
  "quickly",
  "reason",
  "remember",
  "research",
  "resource",
  "response",
  "result",
  "service",
  "several",
  "similar",
  "situation",
  "society",
  "someone",
  "something",
  "sometimes",
  "special",
  "standard",
  "student",
  "support",
  "though",
  "through",
  "together",
  "understand",
  "usually",
  "various",
  "within",
  "without",
  "yourself",
  "algorithm",
  "analysis",
  "application",
  "architecture",
  "automatic",
  "browser",
  "calculate",
  "character",
  "communication",
  "computer",
  "condition",
  "configuration",
  "connection",
  "construction",
  "control",
  "conversion",
  "database",
  "definition",
  "demonstration",
  "description",
  "development",
  "distribution",
  "documentation",
  "electronic",
  "environment",
  "equipment",
  "evaluation",
  "execution",
  "explanation",
  "function",
  "generation",
  "identification",
  "implementation",
  "improvement",
  "indication",
  "installation",
  "instruction",
  "integration",
  "interface",
  "interpretation",
  "introduction",
  "investigation",
  "management",
  "measurement",
  "modification",
  "monitoring",
  "navigation",
  "operation",
  "optimization",
  "parameter",
  "performance",
  "presentation",
  "procedure",
  "processing",
  "production",
  "programming",
  "protection",
  "recognition",
  "recommendation",
  "registration",
  "regulation",
  "representation",
  "requirement",
  "resolution",
  "specification",
  "structure",
  "technology",
  "transformation",
  "transmission",
  "validation",
  "verification",
];

// Generate random words
function generateRandomWords(count = 1000) {
  const selectedWords = [];
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * words.length);
    selectedWords.push(words[randomIndex]);
  }
  return selectedWords.join(" ");
}

// Global variables
let currentText = "";
let currentWordIndex = 0;
let startTime = null;
let timerInterval = null;
let isTestActive = false;
let testDuration = 60; // Default to 1 minute
let timeLeft = testDuration;
let correctWords = 0;
let totalWordsAttempted = 0;

// DOM elements
let textDisplay,
  typeInput,
  startBtn,
  resetBtn,
  newTextBtn,
  timerElement,
  timerSelect,
  wpmElement,
  accuracyElement,
  resultsDiv;

// Initialize the application
function init() {
  // Get DOM elements
  textDisplay = document.getElementById("textDisplay");
  typeInput = document.getElementById("typeInput");
  startBtn = document.getElementById("startBtn");
  resetBtn = document.getElementById("resetBtn");
  newTextBtn = document.getElementById("newTextBtn");
  timerElement = document.getElementById("timer");
  timerSelect = document.getElementById("timerSelect");
  wpmElement = document.getElementById("wpm");
  accuracyElement = document.getElementById("accuracy");
  resultsDiv = document.getElementById("results");

  // Check if all elements exist
  if (!textDisplay || !typeInput || !startBtn) {
    console.error("Required DOM elements not found!");
    return;
  }

  // Set up event listeners
  startBtn.addEventListener("click", startTest);
  resetBtn.addEventListener("click", resetTest);
  newTextBtn.addEventListener("click", loadNewText);
  typeInput.addEventListener("input", handleTyping);
  typeInput.addEventListener("paste", (e) => e.preventDefault());

  // Timer dropdown event listener
  if (timerSelect) {
    timerSelect.addEventListener("change", handleTimerChange);
    // Set default timer value
    timerSelect.value = "60";
    handleTimerChange();
  }

  // Load initial text
  loadNewText();
}

// Load new text
function loadNewText() {
  currentText = generateRandomWords(1000);
  displayText();
  resetTest();
}

// Display text (showing only a window of words around current position)
function displayText() {
  if (!textDisplay || !currentText) {
    console.error("Cannot display text - missing elements");
    return;
  }

  const allWords = currentText.split(" ");

  // Calculate how many words to show (approximately 3 lines worth)
  // Estimate: ~12-15 words per line, so 36-45 words for 3 lines
  const wordsPerView = 45;

  // Determine the start index based on current progress
  const startIndex = Math.max(0, currentWordIndex - 15); // Show some context before current word
  const endIndex = Math.min(allWords.length, startIndex + wordsPerView);

  // Get the visible words
  const visibleWords = allWords.slice(startIndex, endIndex);

  // Create the HTML with adjusted indices
  textDisplay.innerHTML = visibleWords
    .map((word, index) => {
      const actualIndex = startIndex + index;
      return `<span class="word" data-index="${actualIndex}">${word}</span>`;
    })
    .join(" ");
}

// Start the test
function startTest() {
  if (isTestActive) return;

  isTestActive = true;
  startTime = Date.now();

  // Get current test duration from dropdown
  if (timerSelect) {
    testDuration = parseInt(timerSelect.value);
  }

  timeLeft = testDuration;
  correctWords = 0;
  totalWordsAttempted = 0;
  currentWordIndex = 0;

  typeInput.disabled = false;
  typeInput.focus();
  typeInput.value = "";

  startBtn.disabled = true;
  startBtn.textContent = "Test in Progress...";
  resultsDiv.style.display = "none";

  // Start timer
  timerInterval = setInterval(updateTimer, 1000);
}

// Handle typing
function handleTyping(e) {
  if (!isTestActive) return;

  const inputText = typeInput.value;
  const words = currentText.split(" ");
  const inputWords = inputText.split(" ");

  // Count completed words
  totalWordsAttempted = Math.max(0, inputWords.length - 1);

  // Update current word index and refresh display if needed
  if (totalWordsAttempted !== currentWordIndex) {
    currentWordIndex = totalWordsAttempted;
    displayText(); // Refresh the windowed view
  }

  // Check correct words
  correctWords = 0;
  for (let i = 0; i < totalWordsAttempted; i++) {
    if (inputWords[i] === words[i]) {
      correctWords++;
    }
  }

  // Update highlighting
  updateHighlight(inputWords, words);
  updateStats();
}

// Update text highlighting
function updateHighlight(inputWords, originalWords) {
  const wordElements = textDisplay.querySelectorAll(".word");

  wordElements.forEach((wordElement) => {
    const actualIndex = parseInt(wordElement.getAttribute("data-index"));
    wordElement.className = "word";

    if (actualIndex < inputWords.length - 1) {
      // Completed words
      if (inputWords[actualIndex] === originalWords[actualIndex]) {
        wordElement.classList.add("correct");
      } else {
        wordElement.classList.add("incorrect");
      }
    } else if (actualIndex === inputWords.length - 1) {
      // Current word being typed
      wordElement.classList.add("current");
    }
  });
}

// Handle timer dropdown change
function handleTimerChange() {
  if (!isTestActive && timerSelect) {
    testDuration = parseInt(timerSelect.value);
    timeLeft = testDuration;
    timerElement.textContent = timeLeft;
  }
}

// Update timer
function updateTimer() {
  timeLeft--;
  timerElement.textContent = timeLeft;

  if (timeLeft <= 0) {
    endTest();
  }
}

// Update stats
function updateStats() {
  if (!isTestActive || !startTime) {
    wpmElement.textContent = "0";
    accuracyElement.textContent = "100%";
    return;
  }

  const timeElapsed = (Date.now() - startTime) / 1000 / 60;
  const wordsPerMinute =
    timeElapsed > 0 ? Math.round(correctWords / timeElapsed) : 0;
  const accuracy =
    totalWordsAttempted > 0
      ? Math.round((correctWords / totalWordsAttempted) * 100)
      : 100;

  wpmElement.textContent = wordsPerMinute;
  accuracyElement.textContent = accuracy + "%";
}

// End test
function endTest() {
  if (!isTestActive) return;

  isTestActive = false;
  clearInterval(timerInterval);

  typeInput.disabled = true;
  startBtn.disabled = false;
  startBtn.textContent = "Start Test";

  // Calculate final stats
  const finalTime = testDuration - timeLeft;
  const timeInMinutes = finalTime / 60;
  const finalWPM =
    timeInMinutes > 0 ? Math.round(correctWords / timeInMinutes) : 0;
  const finalAccuracy =
    totalWordsAttempted > 0
      ? Math.round((correctWords / totalWordsAttempted) * 100)
      : 100;
  const incorrectWords = totalWordsAttempted - correctWords;
  const totalCharacters = typeInput.value.length;
  const charactersPerMinute =
    timeInMinutes > 0 ? Math.round(totalCharacters / timeInMinutes) : 0;

  // Show results
  showResults({
    wpm: finalWPM,
    accuracy: finalAccuracy,
    totalWords: totalWordsAttempted,
    correctWords: correctWords,
    incorrectWords: incorrectWords,
    charactersPerMinute: charactersPerMinute,
  });
}

// Show results
function showResults(stats) {
  document.getElementById("finalWPM").textContent = stats.wpm;
  document.getElementById("finalAccuracy").textContent = stats.accuracy + "%";
  document.getElementById("totalWords").textContent = stats.totalWords;
  document.getElementById("correctWords").textContent = stats.correctWords;
  document.getElementById("incorrectWords").textContent = stats.incorrectWords;
  document.getElementById("charactersPerMinute").textContent =
    stats.charactersPerMinute;

  resultsDiv.style.display = "block";
  resultsDiv.scrollIntoView({ behavior: "smooth" });
}

// Reset test
function resetTest() {
  isTestActive = false;
  clearInterval(timerInterval);

  currentWordIndex = 0;
  startTime = null;

  // Update test duration from dropdown if available
  if (timerSelect) {
    testDuration = parseInt(timerSelect.value);
  }

  timeLeft = testDuration;
  correctWords = 0;
  totalWordsAttempted = 0;

  typeInput.disabled = true;
  typeInput.value = "";
  startBtn.disabled = false;
  startBtn.textContent = "Start Test";

  timerElement.textContent = testDuration;
  wpmElement.textContent = "0";
  accuracyElement.textContent = "100%";

  resultsDiv.style.display = "none";

  // Reset text highlighting
  const wordElements = textDisplay.querySelectorAll(".word");
  wordElements.forEach((element) => {
    element.className = "word";
  });
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", init);
