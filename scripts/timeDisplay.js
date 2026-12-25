import { variableObj, highWpm, afterTest } from "./index.js";
import { calculateFinalWpm } from "./WPM.js";

export function startCountDown() {
  const timerDisplay = document.querySelector(".js-time-span");
  if (variableObj.timerInterval !== null) return;

  variableObj.timerInterval = setInterval(() => {
    variableObj.timeLimit--;
    timerDisplay.innerHTML = variableObj.timeLimit;

    if (variableObj.timeLimit <= 0) {
      clearInterval(variableObj.timerInterval);
      variableObj.timerInterval = null;
      variableObj.isFinished = true;
      afterTest();
      calculateFinalWpm();
      highWpm();
    }
  }, 1000);
}
