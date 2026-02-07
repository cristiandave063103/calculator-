// main.js

// Import named exports and the default export (named 'print' here)
import print, { add, subtract, multiply, divide } from './mathOperation.js';

const num1 = 10;
const num2 = 5;

// Using the imported functions
const sum = add(num1, num2);
const diff = subtract(num1, num2);
const product = multiply(num1, num2);
const quotient = divide(num1, num2);

// Using the default exported function to log results
console.log(print("addition", sum));
console.log(print("subtraction", diff));
console.log(print("multiplication", product));
console.log(print("division", quotient));

// Calculator function for HTML buttons
window.calculate = function(operation) {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const resultDisplay = document.getElementById('result');
    
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);
    
    if (isNaN(num1) || isNaN(num2)) {
        resultDisplay.textContent = 'Result: Please enter valid numbers';
        return;
    }
    
    let result;
    
    switch(operation) {
        case 'add':
            result = add(num1, num2);
            break;
        case 'subtract':
            result = subtract(num1, num2);
            break;
        case 'multiply':
            result = multiply(num1, num2);
            break;
        case 'divide':
            result = divide(num1, num2);
            break;
        default:
            result = 'Unknown operation';
    }
    
    resultDisplay.textContent = `Result: ${result}`;
};