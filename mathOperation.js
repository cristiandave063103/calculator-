// mathOperations.js

// Named Exports: You must import these using their specific names
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const multiply = (a, b) => a * b;

export const divide = (a, b) => {
    if (b === 0) {
        return "Error: Cannot divide by zero.";
    }
    return a / b;
};

// Default Export: You can import this with any name you like
const formatResult = (operation, result) => {
    return `The result of ${operation} is: ${result}`;
};

export default formatResult;