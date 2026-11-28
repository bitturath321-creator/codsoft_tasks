const screen = document.getElementById("screen");
const history = document.getElementById("history");
const keys = document.getElementById("keys");

let current = "0";
let previous = null;
let operator = null;
let fresh = false;

function render() {
  screen.textContent = current;

  history.textContent =
    previous !== null && operator
      ? `${previous} ${operator}`
      : "";
}

function inputDigit(digit) {
  if (fresh || current === "0" || current === "Error") {
    current = digit;
  } else if (current.length < 14) {
    current += digit;
  }

  fresh = false;
}

function calculate(a, op, b) {
  if (op === "+") return a + b;
  if (op === "−") return a - b;
  if (op === "×") return a * b;
  if (op === "÷") return b === 0 ? null : a / b;
}

function tidy(value) {
  if (!Number.isFinite(value)) return "Error";
  return String(Number(value.toPrecision(12)));
}

function chooseOperator(next) {
  if (operator && !fresh) {
    const result = calculate(
      Number(previous),
      operator,
      Number(current)
    );

    current = result === null ? "Error" : tidy(result);
  }

  previous = current;
  operator = next;
  fresh = true;
}

function equals() {
  if (operator === null || previous === null) return;

  const result = calculate(
    Number(previous),
    operator,
    Number(current)
  );

  current = result === null ? "Cannot divide by 0" : tidy(result);
  previous = null;
  operator = null;
  fresh = true;
}

function act(action) {
  if (action === "clear") {
    current = "0";
    previous = null;
    operator = null;
    fresh = false;
  }

  if (action === "decimal" && !current.includes(".")) {
    current += ".";
  }

  if (action === "sign" && current !== "0") {
    current = String(-Number(current));
  }

  if (action === "percent") {
    current = tidy(Number(current) / 100);
  }

  if (action === "backspace") {
    current = current.length > 1
      ? current.slice(0, -1)
      : "0";
  }

  if (action === "equals") {
    equals();
  }
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.num !== undefined) {
    inputDigit(button.dataset.num);
  }

  if (button.dataset.op) {
    chooseOperator(button.dataset.op);
  }

  if (button.dataset.action) {
    act(button.dataset.action);
  }

  render();
});

document.getElementById("theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

render();
