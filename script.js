const inpt = document.querySelector('input');
const clear = document.querySelector('.clear');
const operators = document.querySelectorAll('.operators');
const digits = document.querySelectorAll('.digits');
let num1= '';
let num2 = '';
let oper='';

function operate(a, b, operator) {
    let result;
    if (operator === '+') result = a + b;
    else if (operator === '-') result = a -b;
    else if (operator === '/') result = a / b;
    else if (operator === '*') result = a *b;
    else if (operator === '^') result = a **b;
    return result.toFixed(4);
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
    return result.toFixed(4);
}

for (btn of [...digits]) {
    btn.addEventListener('click', (event) => {
        event.preventDefault();
        const operatorRegex = /[+*/%^-]/;
        if (num1 === '' || !operatorRegex.test(inpt.value)) {
            if ((inpt.value).includes('.') && event.target.value === '.') {
               inpt.value = num1;
                num1 =  inpt.value; 
            }

            else if ((num1 !== '' && (event.target.value === '2.71828' || event.target.value === '3.1412')) || (inpt.value === '2.71828' || inpt.value === '3.1412')) {
                num1 = event.target.value;
                inpt.value = num1;
            }

            else {
                inpt.value = num1 + event.target.value;
                num1 =  inpt.value;
            }
        }

        else  {
            if ((num2 !== '' && (event.target.value === '2.71828' || event.target.value === '3.1412')) || (num2 === '2.71828' || num2 === '3.1412')) {
                num2 = event.target.value;
                inpt.value = `${num1}  ${oper} ${num2}`;
            }
            else {
                num2 = num2 + event.target.value;
                inpt.value = `${num1}  ${oper} ${num2}`;
            }
        }
        
        
    })
} 

for (btn of [...operators]) {
    btn.addEventListener('click', (event) => {
        event.preventDefault();
        if (oper === '' && num2 === '') {
            inpt.value = `${num1} ${event.target.value}`;
            oper = event.target.value;
        }

        else if ((oper === '!' || oper === '%') && num1 !== '') {
            if (event.target.value !== '=') {
                num1 = uniOperate(+num1, oper);
                inpt.value = `${num1}${event.target.value}`;
                oper = event.target.value;
            }
            else {
                inpt.value = `${uniOperate(+num1, oper)}`;
                num1 = '';
                num2 = '';
                oper = '';
            }
        }

        else if (oper !== '' && num2 === '') {
            inpt.value = `${num1} ${event.target.value}`;
            oper = event.target.value;
        }

        else if (oper !== '' && num2 !== '') {
            if (num2 === '0' && oper === '/') {
               inpt.value =  'Watch Out!! ';
               num1='';
               num2='';
               oper='';
            }

            else {
                
                if (event.target.value !== '=') {
                    num1 = operate(+num1, +num2, oper);
                    inpt.value = `${num1} ${event.target.value}`;
                    num2 = '';
                    oper = event.target.value;
                }
                else if (event.target.value === '=') {
                    inpt.value = `${operate(+num1, +num2, oper)}`;
                    num1 = '';
                    num2 = '';
                    oper = '';
                }
            }    
        }

    })
} 

clear.addEventListener('click', (e) => {
    e.preventDefault();
    inpt.value = '';
    num1 = '';
    num2 = '';
    oper = '';
})
