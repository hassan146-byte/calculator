function add(a, b) {
    return a + b; 
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

let numberOne = "";
let operator;
let numberTwo = ""; 

function operate(firstNum, operator, secondNum) {
    switch (operator) {
        case 'add':                 //replace with add button from html 
            add(firstNum, secondNum);
            break;
        case 'subtract':            //replace with subtract button from html
            subtract(firstNum, secondNum);
            break;
        case 'multiply':            //replace with multiply button from html
            multiply(firstNum, secondNum);
            break;
        case 'divide':              //replace with divide button from html
            divide(firstNum, secondNum);
            break;
    }
}

function digit(x) {
    const pressedNumber = x;
    const display = document.getElementById("display");

    if (display.textContent === "0") {
        display.textContent = pressedNumber;
    }   else {
        display.textContent += pressedNumber;
    }
    
    numberOne += pressedNumber.toString();
}