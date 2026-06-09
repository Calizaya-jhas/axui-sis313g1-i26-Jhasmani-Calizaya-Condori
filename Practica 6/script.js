let expression = '';
let justCalculated = false;

const resultDisplay     = document.getElementById('result');
const expressionDisplay = document.getElementById('expression');

function appendToDisplay(value) {
  const operators = ['+', '-', '*', '/', '%'];

  if (justCalculated) {
    if (!operators.includes(value)) {
      expression = '';
      resultDisplay.style.fontSize = '28px';
    }
    justCalculated = false;
  }

  if (operators.includes(value)) {
    const last = expression.slice(-1);
    if (operators.includes(last)) {
      expression = expression.slice(0, -1);
    }
    if (expression === '' && value !== '-') return;
  }

  if (value === '.') {
    const parts = expression.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes('.')) return;
  }

  expression += value;
  updateDisplay();
}

function calculate() {
  if (expression === '') return;

  try {
    let evalExpr = expression.replace(/(\d+\.?\d*)%/g, '($1/100)');
    let result = Function('"use strict"; return (' + evalExpr + ')')();

    if (!Number.isInteger(result)) {
      result = parseFloat(result.toFixed(10));
    }

    expressionDisplay.textContent = formatExpression(expression) + ' =';
    resultDisplay.textContent = result;
    adjustFontSize(result.toString());

    expression = result.toString();
    justCalculated = true;

  } catch (e) {
    resultDisplay.textContent = 'Error';
    expressionDisplay.textContent = '';
    expression = '';
    justCalculated = true;
  }
}

function clearAll() {
  expression = '';
  justCalculated = false;
  resultDisplay.textContent = '0';
  expressionDisplay.textContent = '';
  resultDisplay.style.fontSize = '28px';
}

function clearEntry() {
  if (justCalculated) {
    clearAll();
    return;
  }
  expression = expression.slice(0, -1);
  if (expression === '') {
    resultDisplay.textContent = '0';
    expressionDisplay.textContent = '';
  } else {
    updateDisplay();
  }
}

function updateDisplay() {
  if (expression === '') {
    resultDisplay.textContent = '0';
    expressionDisplay.textContent = '';
    return;
  }
  expressionDisplay.textContent = '';
  resultDisplay.textContent = formatExpression(expression);
  adjustFontSize(expression);
}

function formatExpression(expr) {
  return expr
    .replace(/\*/g, ' × ')
    .replace(/\//g, ' ÷ ')
    .replace(/\+/g, ' + ')
    .replace(/-/g, ' − ');
}

function adjustFontSize(text) {
  const len = text.toString().length;
  if (len > 12) {
    resultDisplay.style.fontSize = '16px';
  } else if (len > 8) {
    resultDisplay.style.fontSize = '22px';
  } else {
    resultDisplay.style.fontSize = '28px';
  }
}

document.addEventListener('keydown', function (e) {
  const key = e.key;
  if (key >= '0' && key <= '9') appendToDisplay(key);
  else if (key === '+') appendToDisplay('+');
  else if (key === '-') appendToDisplay('-');
  else if (key === '*') appendToDisplay('*');
  else if (key === '/') { e.preventDefault(); appendToDisplay('/'); }
  else if (key === '%') appendToDisplay('%');
  else if (key === '.') appendToDisplay('.');
  else if (key === 'Enter' || key === '=') calculate();
  else if (key === 'Backspace') clearEntry();
  else if (key === 'Escape') clearAll();
});