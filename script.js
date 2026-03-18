const display = document.getElementById('display');
const historyContainer = document.getElementById('history');

let currentInput = '0';
let operator = null;
let previousInput = null;
let waitingForNewValue = false; 


function updateDisplay() {
    display.innerText = currentInput.replace('.', ',');
}


function updateHistory(expression) {
    const entry = document.createElement('div');
    entry.innerText = expression;
    historyContainer.appendChild(entry);
    historyContainer.scrollTop = historyContainer.scrollHeight;
}


function appendNumber(number) {
    if (waitingForNewValue) {
        currentInput = number;
        waitingForNewValue = false;
    } else {
        if (currentInput === '0' && number !== '.') {
            currentInput = number;
        } else {
            if (number === '.' && currentInput.includes('.')) return;
            currentInput += number;
        }
    }
    updateDisplay();
}


function appendOperator(op) {
    if (operator !== null && !waitingForNewValue) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    waitingForNewValue = true;
}


function clearDisplay() {
    currentInput = '0';
    operator = null;
    previousInput = null;
    waitingForNewValue = false;
    updateDisplay();
}


function toggleSign() {
    currentInput = (parseFloat(currentInput) * -1).toString();
    updateDisplay();
}


function applyPercentage() {
    currentInput = (parseFloat(currentInput) / 100).toString();
    updateDisplay();
}


function insertConstant(constant) {
    if (constant === 'pi') currentInput = Math.PI.toString();
    waitingForNewValue = true;
    updateDisplay();
}


function calculateSci(func) {
    let val = parseFloat(currentInput);
    let result;
    let expr = `${func}(${val})`;

    switch(func) {
        case 'sin': result = Math.sin(val * Math.PI / 180); break;
        case 'cos': result = Math.cos(val * Math.PI / 180); break;
        case 'tan': result = Math.tan(val * Math.PI / 180); break;
        case 'log': result = Math.log10(val); break;
        case 'ln': result = Math.log(val); break;
        case 'sqrt': result = Math.sqrt(val); expr = `√(${val})`; break;
    }

    if (isNaN(result)) {
        alert("Operação inválida!");
        clearDisplay();
        return;
    }

    result = parseFloat(result.toFixed(10)); 
    updateHistory(`${expr} = ${result}`);
    
    currentInput = result.toString();
    waitingForNewValue = true;
    updateDisplay();
}


function calculate() {
    if (operator === null || previousInput === null) return;

    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    let operatorSymbol = operator;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; operatorSymbol = '×'; break;
        case '/':
            if (current === 0) {
                alert("Não é possível dividir por zero!");
                clearDisplay();
                return;
            }
            result = prev / current;
            operatorSymbol = '÷';
            break;
        case '^': 
            result = Math.pow(prev, current); 
            operatorSymbol = '^'; 
            break;
        default: return;
    }

    result = parseFloat(result.toFixed(10));
    updateHistory(`${prev} ${operatorSymbol} ${current} = ${result}`);
    
    currentInput = result.toString();
    operator = null;
    previousInput = null;
    waitingForNewValue = true;
    updateDisplay();
}


document.addEventListener('keydown', function(event) {
    const key = event.key;
    if (/[0-9]/.test(key)) {
        appendNumber(key);
    } else if (key === '.' || key === ',') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === '^') {
        appendOperator('^');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); 
        calculate();
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearDisplay();
    } else if (key === 'Backspace') {
        if (currentInput.length > 1 && !waitingForNewValue) {
            currentInput = currentInput.slice(0, -1);
        } else {
            currentInput = '0';
        }
        updateDisplay();
    }
});