
const result = document.getElementById("result");
const history = document.getElementById("history");
const buttons = document.querySelector(".buttons");

let expression = "";
let justCalculated = false;

function updateDisplay() {
    result.value = expression || "0";
}

function clearCalculator() {
    expression = "";
    history.textContent = "";
    justCalculated = false;
    updateDisplay();
}

function deleteLast() {
    if (justCalculated) {
        clearCalculator();
        return;
    }

    expression = expression.slice(0, -1);
    updateDisplay();
}

function addValue(value) {
    const operators = ["+", "-", "*", "/", "%"];

    if (justCalculated) {
        if (!operators.includes(value)) {
            expression = "";
        }
        justCalculated = false;
    }

    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/%]/).pop();

        if (currentNumber.includes(".")) return;

        if (currentNumber === "") {
            expression += "0";
        }
    }

    const lastChar = expression.slice(-1);

    if (operators.includes(value)) {
        if (expression === "" && value !== "-") return;

        if (operators.includes(lastChar)) {
            expression = expression.slice(0, -1);
        }
    }

    if (expression.length >= 30) return;

    expression += value;
    updateDisplay();
}

function calculate() {
    if (!expression) return;

    try {
        const validExpression = /^[0-9+\-*/%.() ]+$/;

        if (!validExpression.test(expression)) {
            throw new Error("Invalid expression");
        }

        const calculation = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(calculation)) {
            throw new Error("Invalid calculation");
        }

        history.textContent = expression + " =";

        expression = String(
            Number(calculation.toPrecision(12))
        );

        justCalculated = true;
        updateDisplay();

    } catch (error) {
        history.textContent = "Invalid calculation";
        expression = "";
        justCalculated = false;
        updateDisplay();
    }
}

buttons.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "clear") {
        clearCalculator();
    } else if (action === "delete") {
        deleteLast();
    } else if (action === "calculate") {
        calculate();
    } else if (value !== undefined) {
        addValue(value);
    }
});

// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        addValue(key);
    } else if (["+", "-", "*", "/", "%"].includes(key)) {
        addValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape") {
        clearCalculator();
    }
});

updateDisplay();