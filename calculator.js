function add(a, b) {
    return Number(a) + Number(b);
}

function subtract(a, b) {
    return Number(a) - Number(b);
}

function multiply(a, b) {
    return Number(a) * Number(b);
}

function divide(a, b) {
    return Number(a) / Number(b);
}

let numberOne = [];
let operator;
let numberTwo = [];

function operate() {
    const display = document.getElementById("display");

    if (operator === "+") {
        display.textContent = add(numberOne, numberTwo);
    }   
    else if (operator === "-") {
        display.textContent = subtract(numberOne, numberTwo);
    }
    else if (operator === "X") {
        display.textContent = multiply(numberOne, numberTwo);
    }
    else if (operator === "/") {
        display.textContent = divide(numberOne, numberTwo);
    }
} 

function digit(x) {
    const pressedNumber = x;
    const display = document.getElementById("display");

    if (display.textContent === "0") {
        display.textContent = pressedNumber;
    } else {
        display.textContent += pressedNumber;
    }

    if (display.textContent.includes("X") || 
        display.textContent.includes("/") || 
        display.textContent.includes("-") || 
        display.textContent.includes("+")) {
        numberTwo += pressedNumber
    } else {
        numberOne += pressedNumber;
    }
    console.log(numberOne);
    console.log(numberTwo);
}

function updateOperator(symbol) {
    operator = symbol;
    const display = document.getElementById("display");

    display.textContent += operator;
    console.log(operator);
}

function clearAll() {
    const display = document.getElementById("display");
    display.textContent = 0;
    numberOne = [];
    numberTwo = [];
}

function deleteNum() {
    const display = document.getElementById("display");
    
    if (display.textContent.includes("X") || 
    display.textContent.includes("/") || 
    display.textContent.includes("-") || 
    display.textContent.includes("+")) {
        numberTwo = numberTwo.slice(0, -1);
    } else {
        numberOne = numberOne.slice(0, -1);
    }
    
    display.textContent = display.textContent.slice(0, -1);
    console.log(numberOne);
    console.log(numberTwo);
} 

