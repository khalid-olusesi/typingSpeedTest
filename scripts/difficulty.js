import { variableObj, loadPassage } from "./index.js";
import { restartTest } from "./index.js";

const difficultyBtn = document.querySelector(
  ".js-difficulty .js-difficult-paragraph",
);

const timeLimits = {
  easy: 60,
  medium: 60,
  hard: 60,
};

difficultyBtn.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const level = button.dataset.level;
  variableObj.timeLimit = timeLimits[level];
  variableObj.difficulty = level;
  variableObj.hasStarted = true;
  loadPassage(level);
  restartTest();
});
