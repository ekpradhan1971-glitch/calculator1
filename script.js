let currentInput = '0';
let previousInput = '';
let operator = null;

const display = document.getElementById('display');

// Updates the screen [cite: 15]
function updateDisplay() {
    display.innerText = currentInput;
}

// Handles number button clicks [cite: 11]
function appendNumber(number) {
    if (currentInput === '0') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

// Handles operator clicks [cite: 12]
function setOperator(op) {
    if (operator !== null) calculate();
    previousInput = currentInput;
    operator = op;
    currentInput = '0';
}

// Clears the calculator [cite: 14]
function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    updateDisplay();
}

// Performs the calculation [cite: 6, 16]
function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
            // Bonus feature: Handle division by zero 
            result = current === 0 ? "Error" : prev / current; 
            break;
        default: return;
    }

    currentInput = result.toString();
    operator = null;
    previousInput = '';
    updateDisplay();
}