import { variableObj } from "./index.js";

export function accuracyCalc() {
  const accuracySpan = document.querySelector(".js-accuracy .accuracy-span");

  const typedChars = variableObj.typedText.length;

  if (typedChars === 0) {
    accuracySpan.innerText = `100%`;
    return;
  }

  const correctChars = typedChars - variableObj.totalErrors;

  const accuracy = Math.max(0, Math.round((correctChars / typedChars) * 100));

  if (accuracySpan) accuracySpan.innerText = accuracy;
  return accuracy;
}
