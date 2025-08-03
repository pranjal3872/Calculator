const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (value !== undefined) {
      expression += value;
      display.value = expression;
    }

    if (button.id === "clear") {
      expression = "";
      display.value = "";
    }

    if (button.id === "equal") {
      try {
        expression = eval(expression).toString();
        display.value = expression;
      } catch {
        display.value = "Error";
        expression = "";
      }
    }
  });
});


document.addEventListener("keydown", (e) => {
  const allowedKeys = "0123456789+-*/.=EnterBackspace";
  if (!allowedKeys.includes(e.key)) return;

  if (e.key === "Enter") {
    try {
      expression = eval(expression).toString();
      display.value = expression;
    } catch {
      display.value = "Error";
      expression = "";
    }
  } else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    display.value = expression;
  } else if (e.key === "=") {
    try {
      expression = eval(expression).toString();
      display.value = expression;
    } catch {
      display.value = "Error";
      expression = "";
    }
  } else {
    expression += e.key;
    display.value = expression;
  }
});
