document.getElementById('start').addEventListener('click', () => {
  const input = document.getElementById('calculation').value.trim();
  const result = document.getElementById('result');

  let operator;
    if (input.includes('+')) operator = '+';
    else if (input.includes('-')) operator = '-';
    else if (input.includes('*')) operator = '*';
    else if (input.includes('/')) operator = '/';
    else {
        result.textContent = 'Invalid operation';
        return;
  }


  const parts = input.split(operator);
  const num1 = parseInt(parts[0].trim());
  const num2 = parseInt(parts[1].trim());

  if (isNaN(num1) || isNaN(num2)) {
    result.textContent = 'Please enter valid integers';
    return;
  }


  let answer;
  switch (operator) {
    case '+':
      answer = num1 + num2;
      break;
    case '-':
      answer = num1 - num2;
      break;
    case '*':
      answer = num1 * num2;
      break;
    case '/':
      if (num2 === 0) {
        answer = 'Cannot divide by zero';
      } else {
        answer = Math.floor(num1 / num2); 
      }
      break;
  }

  result.textContent = `Result: ${answer}`;
});
