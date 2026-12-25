import { accuracyCalc } from "./accuracy.js";
import { startCountDown } from "./timeDisplay.js";
import { calculateFinalWpm } from "./WPM.js";
import "./difficulty.js";

let textTyping = document.querySelector(".js-typing-section");
export let variableObj = {
  timeLimit: 60,
  timerInterval: null,
  isFinished: false,
  typedText: "",
  startTimer: null,
  totalErrors: 0,
  mode: "timed",
  difficulty: "easy",
  hasStarted: false,
};

const initialPassage = `The archaeological expedition unearthed artifacts that complicated prevailing theories about Bronze Age trade networks. Obsidian from Anatolia, lapis lazuli from Afghanistan, and amber from the Baltic—all discovered in a single Mycenaean tomb—suggested commercial connections far more extensive than previously hypothesized. "We've underestimated ancient people's navigational capabilities and their appetite for luxury goods," the lead researcher observed. "Globalization isn't as modern as we assume."`;

let hasShownInitialPassage = false;

let passageData = null;
fetch("./data.json")
  .then((response) => response.json())
  .then((data) => {
    passageData = data;
    loadPassage(variableObj.difficulty);
  });

export function loadPassage(difficulty) {
  textTyping.innerHTML = "";
  variableObj.typedText = "";
  variableObj.isFinished = false;

  let text;

  if (!hasShownInitialPassage) {
    text = initialPassage;
    hasShownInitialPassage = true;
  } else {
    if (!passageData) return;
    const passages = passageData[difficulty];
    const randomIndex = Math.floor(Math.random() * passages.length);
    text = passages[randomIndex].text;
  }

  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.classList.add("js-text");
    textTyping.appendChild(span);
  });
}
export function getSpans() {
  return textTyping.querySelectorAll("span");
}
// const text = `
//  The archaeological expedition unearthed artifacts that complicated prevailing theories about Bronze Age trade networks. Obsidian from Anatolia, lapis lazuli from Afghanistan, and amber from the Baltic-all discovered in a single Mycenaean tomb-suggested commercial connections far more extensive than previously hypothesized."We've underestimated ancient people' navigational capabilities and their appetite for luxury goods," the lead researcher observed. "Globalization isn't as modern as we assume."
// `

function updateKeyDown(event) {
  // Prevent default for handled keys to avoid browser interference, but allow modifier keys
  if (
    (event.key === "Backspace" || event.key.length === 1) &&
    !event.ctrlKey &&
    !event.altKey &&
    !event.metaKey
  ) {
    event.preventDefault();
  }

  if (variableObj.isFinished) return;

  if (variableObj.startTimer === null && event.key.length === 1) {
    variableObj.startTimer = Date.now(); // this is used to start the timer only once on the keypress not reseeting it per each word typed
    if (variableObj.mode === "timed") {
      startCountDown();
      console.log("Timer started");
    }
  }

  if (event.key === "Backspace") {
    variableObj.typedText = variableObj.typedText.slice(0, -1); // the slice and the number in the bracket means remove the last character
  } else if (event.key.length === 1) {
    variableObj.typedText += event.key; // this is used to ensure that only one word is counted, some keys are 5 letters like enter
  }

  if (variableObj.typedText.length === getSpans().length) {
    finishTest();
    return;
  }

  function finishTest() {
    if (variableObj.isFinished) return;

    variableObj.isFinished = true;

    clearInterval(variableObj.timerInterval);
    variableObj.timerInterval = null;

    afterTest();
    highWpm();
  }

  const spans = getSpans();
  spans.forEach((span, index) => {
    const typedChar = variableObj.typedText[index];
    const expectedChar = span.textContent;

    if (!typedChar) {
      span.classList.remove("green", "red");
      return;
    }

    if (typedChar !== expectedChar) {
      if (!span.classList.contains("red")) {
        variableObj.totalErrors++;
      }

      span.classList.add("red");
      span.classList.remove("green");
    } else {
      span.classList.add("green");
      span.classList.remove("remove");
    }
  });

  accuracyCalc();
}

document.addEventListener("keydown", (event) => {
  calculateFinalWpm();
  updateKeyDown(event);
}); // All this is to control the user input to show red and green for wrong and right respectfully

const defaultTime = 60;

export function restartTest() {
  uiState = null;
  variableObj.timeLimit = defaultTime;
  variableObj.typedText = "";
  variableObj.startTimer = null;
  variableObj.isFinished = false;
  clearInterval(variableObj.timerInterval);
  variableObj.timerInterval = null;
  variableObj.totalErrors = 0;

  getSpans().forEach((span) => {
    span.classList.remove("green", "red");
  });

  document.querySelector(".js-time-span").innerText = variableObj.timeLimit;

  document.querySelector(".js-wpm .timer").innerText = "0";

  document.querySelector(".js-accuracy .accuracy-span").innerText = `${0}%`;
}

const restartBtn = document.querySelector(".js-reset .reset-button");

restartBtn.addEventListener("click", () => {
  variableObj.hasStarted = false;
  restartTest();
});

const startBtn = document.querySelector(".js-start-panel .js-start-typing");

startBtn.addEventListener("click", () => {
  variableObj.hasStarted = true;
  document.querySelector(".js-start-panel").classList.add("hidden");
  document.querySelector(".js-typing-section").classList.remove("hidden");
  loadPassage(variableObj.difficulty);
  restartTest();
});

const stateUi = {
  baseline: "baseline",
  personalBest: "highscore",
  testComplete: "completed",
};

let uiState = null;

const resultsScreen = document.querySelector(".js-results-screen");

const typing = document.querySelector(".js-typing-section");
const subHeader = document.querySelector(".js-sub-header");
const reset = document.querySelector(".js-reset");

const baselineDom = document.querySelector(".js-baseline");
const completeTestDom = document.querySelector(".js-test-complete");
const personalBestDom = document.querySelector(".js-personal-best");

resultsScreen.classList.add("hidden");

function resultUi() {
  baselineDom.classList.add("hidden");
  completeTestDom.classList.add("hidden");
  personalBestDom.classList.add("hidden");

  resultsScreen.classList.remove("hidden");

  if (uiState === stateUi.baseline) {
    baselineDom.classList.remove("hidden");
  }

  if (uiState === stateUi.personalBest) {
    personalBestDom.classList.remove("hidden");
  }

  if (uiState === stateUi.testComplete) {
    completeTestDom.classList.remove("hidden");
  }
}

function beatScore() {
  const beatScoreBtns = document.querySelectorAll(".js-beat-score");
  beatScoreBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      variableObj.hasStarted = false;
      typing.classList.remove("hidden");
      subHeader.classList.remove("hidden");
      resultsScreen.classList.add("hidden");
      reset.classList.remove("hidden");
      restartTest();
      loadPassage(variableObj.difficulty);
    });
  });
}

export function afterTest() {
  const wpm = calculateFinalWpm();
  const accuracy = accuracyCalc();

  const wpmResultDoms = document.querySelectorAll(".WPM-span");
  const accuracyResultDoms = document.querySelectorAll(".accuracy-span");
  const charResultDoms = document.querySelectorAll(".js-char-result");

  wpmResultDoms.forEach((dom) => (dom.innerText = wpm));
  // accuracyResultDoms.forEach(
  //   (dom) => (dom.innerText = `Accuracy: ${accuracy}%`),
  // );
  accuracyResultDoms.forEach((dom) => {
    dom.innerText = `${accuracy}%`;
  });

  charResultDoms.forEach((dom) => {
    const typedSpan = dom.querySelector(".typed-count");
    const errorSpan = dom.querySelector(".error-count");
    if (typedSpan && errorSpan) {
      typedSpan.innerText = variableObj.typedText.length;
      errorSpan.innerText = variableObj.totalErrors;
      errorSpan.classList.add("reds");
      typedSpan.classList.add("green");
    }
  });

  reset.classList.add("hidden");
  typing.classList.add("hidden");
  subHeader.classList.add("hidden");
  resultsScreen.classList.remove("hidden");

  const baselineDone = localStorage.getItem("baselineDone");
  const personalBest = Number(localStorage.getItem("personalBest")) || 0;

  if (!baselineDone) {
    uiState = stateUi.baseline;
    localStorage.setItem("baselineDone", "true");
    localStorage.setItem("personalBest", wpm);
  } else if (wpm > personalBest) {
    uiState = stateUi.personalBest;
    localStorage.setItem("personalBest", wpm);
  } else {
    uiState = stateUi.testComplete;
  }
  resultUi();
  beatScore();
}

export function highWpm() {
  let highestWpm = localStorage.getItem("highestWpm") || 0;

  const currentWpm = calculateFinalWpm();

  if (currentWpm > highestWpm) {
    highestWpm = currentWpm;
    localStorage.setItem("highestWpm", highestWpm);
  }

  document.querySelector(".js-high-score").innerText = highestWpm;
}

highWpm();

document.querySelector(".js-reset-high-score").addEventListener("click", () => {
  localStorage.removeItem("highestWpm");
  localStorage.removeItem("personalBest");
  localStorage.removeItem("baselineDone");
  document.querySelector(".js-high-score").innerText = "0";
});

const passageDom = document.querySelector(".js-passage");
const timedDom = document.querySelector(".js-timed");

passageDom.addEventListener("click", () => {
  variableObj.mode = "passage";
  restartTest();
  loadPassage(variableObj.difficulty);
});

timedDom.addEventListener("click", () => {
  variableObj.mode = "timed";
  restartTest();
  loadPassage(variableObj.difficulty);
});
