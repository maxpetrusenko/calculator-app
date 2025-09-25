let display = document.getElementById('result');
let currentInput = '0';
let operator = null;
let previousInput = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.value = currentInput;
}

function appendToDisplay(value) {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }

    if (value === '.' && currentInput.includes('.')) {
        return;
    }

    if (currentInput === '0' && value !== '.') {
        currentInput = value;
    } else if (['+', '-', '*', '/'].includes(value)) {
        if (operator && previousInput !== null && !shouldResetDisplay) {
            calculateResult();
        }
        operator = value;
        previousInput = currentInput;
        shouldResetDisplay = true;
    } else {
        currentInput += value;
    }

    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    operator = null;
    previousInput = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calculateResult() {
    if (operator && previousInput !== null) {
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        let result;

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    alert('Cannot divide by zero!');
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }

        currentInput = result.toString();
        operator = null;
        previousInput = null;
        shouldResetDisplay = true;
        updateDisplay();
    }
}

function calculateFactorial() {
    const num = parseInt(currentInput);

    if (num < 0) {
        alert('Factorial is not defined for negative numbers!');
        return;
    }

    if (num > 20) {
        alert('Number too large for factorial calculation!');
        return;
    }

    if (!Number.isInteger(parseFloat(currentInput))) {
        alert('Factorial is only defined for integers!');
        return;
    }

    let result = 1;
    for (let i = 2; i <= num; i++) {
        result *= i;
    }

    currentInput = result.toString();
    shouldResetDisplay = true;
    updateDisplay();
}

document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (key >= '0' && key <= '9' || key === '.') {
        appendToDisplay(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        calculateResult();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === '!' && event.shiftKey) {
        calculateFactorial();
    }
});