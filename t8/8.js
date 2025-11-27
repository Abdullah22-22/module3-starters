document.getElementById('start').addEventListener('click', () =>{
    const num1 = Number(document.getElementById('num1').value);
    const num2 = Number(document.getElementById('num2').value);
    const operation = document.getElementById('operation').value;
    const result = document.getElementById('result');

    let answer ;

    if(isNaN(num1) || isNaN(num2)){
        result.textContent='Please enter valid numbers!';
        return
    }

    switch (operation) {
        case 'add':
        answer = num1 + num2;
        break;
        case 'sub':
        answer = num1 - num2;
        break;
        case 'multi':
        answer = num1 * num2;
        break;
        case 'div':
        if (num2 === 0) {
            answer = 'Cannot divide by zero!';
        } else {
            answer = num1 / num2;
        }
        break;
    }

  result.textContent = `Result: ${answer}`;
})