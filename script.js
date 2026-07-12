const inpt = document.querySelector('input');
const clear = document.querySelector('.clear');
const back = document.querySelector('.back');
const btns = document.querySelectorAll('button');
const digits = document.querySelectorAll('.digits');
let num1= '';
let num2 = '';
let oper='';
const op = ['+', '-', '*', '/', '%', '!', '^'];
const dig = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '2.71828', '3.1412'];

function operate(a, b, operator) {
    let result;
    if (operator === '+') result = a + b;
    else if (operator === '-') result = a -b;
    else if (operator === '/') result = a / b;
    else if (operator === '*') result = a *b;
    else if (operator === '^') result = a **b;
    (result.isInteger) ? result : result.toFixed(6)
    return result;
}

function uniOperate (a, operator) {
    let result = 1;
    if (operator === '%') {
        result = a / 100;
    }
    else if (operator === '!') {
        for (let i = a; i > 0; i--){
            result = i*result;
        }
    }
    (result.isInteger) ? result : result.toFixed(6)
    return result;
}

for (btn of [...btns]) {
    btn.addEventListener('click', (event) => {
        event.preventDefault();
        let current;
        if (event.target.value === 'clear') {
            inpt.value = '';
            oper = '';
            num1 = '';
            num2 = '';
        }

        switch (num1 === '' || oper === '' || num2 === '' || num2 !== '') {
            case num1 === '':
                if (dig.includes(event.target.value)) {
                    inpt.value = event.target.value;
                    num1 = inpt.value;
                }

                else if (op.includes(event.target.value)) {
                    inpt.value = event.target.value;
                }
                break;

            case (num1 !== '' && oper === ''):
                if (dig.includes(event.target.value)) {
                    if (event.target.value === '2.71828' || event.target.value === '3.1412' || num1 === '2.71828' || num1 === '3.1412') {
                        num1 = event.target.value;
                        inpt.value = num1;
                    }
                    else {
                        inpt.value = num1 + event.target.value;
                        num1 = inpt.value;
                    }
                }

                else if (op.includes(event.target.value)) {
                    inpt.value = `${num1} ${event.target.value}`;
                    oper = event.target.value;
                }

                else if (event.target.value === '.') {
                    if (num1.includes('.')) {
                        inpt.value = `${num1}`;
                    }
                    else {
                        inpt.value = num1 + event.target.value;
                        num1 = inpt.value;
                    }
                }
                break; 
            case (num1 !== '' && oper !== '' && num2 === ''):
                if (oper === '!' || oper === '%') {
                    if (dig.includes(event.target.value)) {
                        inpt.value = `${num1} ${oper}`;
                    }

                    else if (op.includes(event.target.value)) {
                        num1 = uniOperate(+num1, oper);
                        inpt.value = `${num1} ${event.target.value}`;
                        oper = event.target.value;
                    }

                    else if (event.target.value === '=') {
                        num1 = uniOperate(+num1, oper);
                        inpt.value = `${num1}`;
                        oper = '';
                        num1 = '';
                    }
                }

                else if (event.target.value === '0' && oper === '/') {
                    inpt.value =  'Watch Out!! ';
                    num1='';
                    num2='';
                    oper='';
                }
                else {
                    if (dig.includes(event.target.value)) {
                        num2 = event.target.value;
                        inpt.value = `${num1} ${oper} ${num2}`;
                    }

                    else if (op.includes(event.target.value)) {
                        inpt.value = `${num1} ${event.target.value}`;
                        oper = event.target.value;
                    }

                }
                
                break; 
            case(num1 !== '' && oper !== '' && num2 !== ''):
                if (dig.includes(event.target.value)) {
                    if (event.target.value === '2.71828' || event.target.value === '3.1412' || num1 === '2.71828' || num1 === '3.1412') {
                        num1 = event.target.value;
                        inpt.value = num1;
                    }
                    else {
                        num2 = num2 + event.target.value;
                        inpt.value = `${num1} ${oper} ${num2}`;
                    }
                }

                else if (op.includes(event.target.value)) {
                    num1 = operate(+num1, +num2, oper);
                    inpt.value = `${num1} ${event.target.value}`;
                    oper = event.target.value;
                    num2 = '';
                }

                else if (event.target.value === '.') {
                    if (num2.includes('.')) {
                        inpt.value = `${num1} ${oper} ${num2}`;
                    }
                    else {
                        num2 = num2 + event.target.value;
                        inpt.value = `${num1} ${oper} ${num2}`;
                    }
                }

                else if (event.target.value === '=') {
                    num1 = operate(+num1, +num2, oper);
                    inpt.value = `${num1}`;
                    oper = '';
                    num1 = '';
                    num2 = '';
                }
                break; 
            
            default:
                inpt.value = inpt.value;
        }

        
    })
} 

back.addEventListener('click', (event) => {
    switch (event.target.value === 'back') {
            case (num1 !== '' && num2 !== '' ):
                current = num2.slice(0, -1);
                num2 = current;
                inpt.value = `${num1} ${oper} ${num2}`;
                break;
            case (num1 !== '' && oper !== '' && num2 === '' ):
                current = '';
                oper = current;
                inpt.value = `${num1}`;
                break;

            case (num1 !== '' && oper === '' && num2 === ''):
                current = num1.slice(0, -1);
                num1 = current;
                inpt.value = `${num1}`;
                break;
        }
})

document.addEventListener('keydown', (event) => {
    event.preventDefault();
    if (event.key === 'Delete') {
        inpt.value = '';
        oper = '';
        num1 = '';
        num2 = '';
    }

    if (event.key === 'Backspace') {
        if (num1 !== '' && num2 !== '' ){
            current = num2.slice(0, -1);
            num2 = current;
            inpt.value = `${num1} ${oper} ${num2}`;
        }
            
        else if (num1 !== '' && oper !== '' && num2 === '' ){
            current = '';
            oper = current;
            inpt.value = `${num1}`;
        }

        else if (num1 !== '' && oper === '' && num2 === ''){
            current = num1.slice(0, -1);
            num1 = current;
            inpt.value = `${num1}`;
        }
    }
            
    switch (num1 === '' || oper === '' || num2 === '' || num2 !== '') {
        case num1 === '':
            if (dig.includes(event.key)) {
                inpt.value = event.key;
                num1 = inpt.value;
            }

            else if (op.includes(event.key)) {
                inpt.value = event.key;
            }
            break;

        case (num1 !== '' && oper === ''):
            if (dig.includes(event.key)) {
                inpt.value = num1 + event.key;
                num1 = inpt.value;
            }

            else if (op.includes(event.key)) {
                inpt.value = `${num1} ${event.key}`;
                oper = event.key;
                console.log(oper);
            }

            else if (event.key === '.') {
                if (num1.includes('.')) {
                    inpt.value = `${num1}`;
                }
                else {
                    inpt.value = num1 + event.key;
                    num1 = inpt.value;
                }
            }
            break; 

        case (num1 !== '' && oper !== '' && num2 === ''):
            if (oper === '!' || oper === '%') {
                if (dig.includes(event.key)) {
                    inpt.value = `${num1} ${oper}`;
                }

                else if (op.includes(event.key)) {
                    num1 = uniOperate(+num1, oper);
                    inpt.value = `${num1} ${event.key}`;
                    oper = event.key;
                }

                else if (event.key === 'Enter' || event.key === '=') {
                    num1 = uniOperate(+num1, oper);
                    inpt.value = `${num1}`;
                    oper = '';
                    num1 = '';
                }
            }

            else {
                if (dig.includes(event.key)) {
                    num2 = event.key;
                    inpt.value = `${num1} ${oper} ${num2}`;
                }

                else if (op.includes(event.key)) {
                    inpt.value = `${num1} ${event.key}`;
                    oper = event.key;
                }
            }
            
            break; 
            
        case(num1 !== '' && oper !== '' && num2 !== ''):
            if (dig.includes(event.key)) {
                num2 = num2 + event.key;
                inpt.value = `${num1} ${oper} ${num2}`;
            }

            else if (op.includes(event.key)) {
                num1 = operate(+num1, +num2, oper);
                inpt.value = `${num1} ${event.key}`;
                oper = event.key;
                num2 = '';
            }

            else if (event.key === '.') {
                    if (num2.includes('.')) {
                        inpt.value = `${num1} ${oper} ${num2}`;
                    }
                    else {
                        num2 = num2 + event.key;
                        inpt.value = `${num1} ${oper} ${num2}`;
                    }
                }

            else if (num2 === '0' && oper === '/') {
                inpt.value =  'Watch Out!! ';
                num1='';
                num2='';
                oper='';
            }

            else if (event.key === 'Enter' || event.key === '=') {
                num1 = operate(+num1, +num2, oper);
                inpt.value = `${num1}`;
                oper = '';
                num1 = '';
                num2 = '';
            }

            break; 
        
        default:
            inpt.value = inpt.value;
    }

})

