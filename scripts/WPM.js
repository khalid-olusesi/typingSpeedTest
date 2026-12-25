import { variableObj } from "./index.js";

export function calculateFinalWpm() {
  if (!variableObj.startTimer) return 0;

  const elapsedTime = (Date.now() - variableObj.startTimer) / 1000;
  const minutes = elapsedTime / 60;
  const wordsTyped = variableObj.typedText.length / 5;

  const WPM = Math.round(wordsTyped / minutes);

  // Update DOM
  const wpmDom = document.querySelector(".js-wpm .timer");
  if (wpmDom) wpmDom.innerText = WPM;

  return WPM; // return the number so you can use it, so this will help me to equate the wpm in the index.js file without geting undefined
}

// import { variableObj } from "./index.js";

// const wpmDom = document.querySelector('.js-wpm .timer');
// export function calculateFinalWpm(){
//     if(!variableObj.startTimer || variableObj.isFinished) return;

//     const elapsedTime = (Date.now()-variableObj.startTimer) / 1000;
//     const minutes = elapsedTime / 60;
//     const wordsTyped = variableObj.typedText.length / 5;

//     const WPM = Math.round(wordsTyped / minutes);
//     wpmDom.innerText = WPM;
// }
