const display = document.getElementById('display');
const message = document.getElementById('message');

function setMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

function calculate(a, operator, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Please enter valid numbers.');
  }

  let result;
  switch (operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/':
      if (b === 0) throw new Error('Cannot divide by zero.');
      result = a / b;
      break;
    default: throw new Error('Please choose a valid operation.');
  }

  if (!Number.isFinite(result)) throw new Error('The result is outside the supported range.');
  return Number.parseFloat(result.toPrecision(12)).toString();
}

function parseExpression(expression) {
  const cleaned = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').trim();
  const match = cleaned.match(/^(-?(?:\d+(?:\.\d*)?|\.\d+))\s*([+*/-])\s*(-?(?:\d+(?:\.\d*)?|\.\d+))$/);
  if (!match) throw new Error('Enter a calculation like 12 + 5.');
  return calculate(Number(match[1]), match[2], Number(match[3]));
}

function showExpressionResult() {
  try {
    display.value = parseExpression(display.value);
    setMessage('Calculation complete');
  } catch (error) {
    setMessage(error.message, true);
  }
}

document.querySelectorAll('.key').forEach(button => {
  button.addEventListener('click', () => {
    const { value, action } = button.dataset;
    if (action === 'clear') {
      display.value = '';
      setMessage('Cleared');
    } else if (action === 'backspace') {
      display.value = display.value.slice(0, -1);
      setMessage('Ready');
    } else if (action === 'equals') {
      showExpressionResult();
    } else if (value) {
      display.value += value;
      setMessage('Ready');
    }
    display.focus();
  });
});

display.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    showExpressionResult();
  } else if (event.key === 'Escape') {
    display.value = '';
    setMessage('Cleared');
  }
});

document.getElementById('calculate').addEventListener('click', () => {
  const firstValue = document.getElementById('first').value;
  const secondValue = document.getElementById('second').value;
  const operator = document.getElementById('operation').value;

  if (firstValue === '' || secondValue === '') {
    setMessage('Please fill in both numbers.', true);
    return;
  }

  try {
    display.value = calculate(Number(firstValue), operator, Number(secondValue));
    setMessage('Calculation complete');
  } catch (error) {
    setMessage(error.message, true);
  }
});
