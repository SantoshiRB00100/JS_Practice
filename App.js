const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = 0;
let shouldResetDisplay = false;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      display.textContent = "0";
    } else if (value === "=") {
      try {
        currentInput = eval(currentInput);
        display.textContent = currentInput;
      } catch {
        display.textContent = "Error";
        currentInput = "";
      }
    } else {
      if (display.textContent === "0" || shouldResetDisplay) {
        currentInput = "";
        shouldResetDisplay = false;
      }
      currentInput += value;
      display.textContent = currentInput;
    }
  });
});
