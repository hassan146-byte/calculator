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
let result = "";

function equal() {
    const display = document.getElementById("display")
    const history = document.getElementById("history")
    operate();
    result = "finished";
    history.textContent = display.textContent;
}

function operate() {
    const display = document.getElementById("display");

    if (operator === "+") {
        display.textContent = add(numberOne, numberTwo).toPrecision(5).replace(/\.?0+$/,"");
        result = display.textContent;
        numberOne = Number(display.textContent);
        numberTwo = [];
    }   
    else if (operator === "-") {
        display.textContent = subtract(numberOne, numberTwo).toPrecision(5).replace(/\.?0+$/,"");
        result = display.textContent;
        numberOne = Number(display.textContent);
        numberTwo = [];
    }
    else if (operator === "x") {
        display.textContent = multiply(numberOne, numberTwo).toPrecision(5).replace(/\.?0+$/,"");
        result = display.textContent;
        numberOne = Number(display.textContent);
        numberTwo = [];
    }
    else if (operator === "/") {
        display.textContent = divide(numberOne, numberTwo).toPrecision(5).replace(/\.?0+$/,"");
        result = display.textContent;
        numberOne = Number(display.textContent)
        numberTwo = [];
    }
} 

function digit(x) {
    let pressedNumber = x;
    const display = document.getElementById("display");
    const history = document.getElementById("history");

    if (result === "finished") {
        display.textContent = pressedNumber;
        history.textContent = "";
        numberOne = [];
        result = "";
        console.log(numberOne);
        console.log(numberTwo);
    }
    else if (display.textContent === "0") {
        display.textContent = pressedNumber;
    }
    else if (result.length !== 0) {
        display.textContent = pressedNumber;
        history.textContent += pressedNumber;
    }   
    else if(display.textContent.includes("x") || 
            display.textContent.includes("/") || 
            display.textContent.includes("-") || 
            display.textContent.includes("+") ) {
        display.textContent = pressedNumber;
    }
    else if(display.textContent.length < 14 ) {
        display.textContent += pressedNumber;
    } 
    
    if (history.textContent.includes("x") || 
        history.textContent.includes("/") || 
        history.textContent.includes("-") || 
        history.textContent.includes("+")) {
        numberTwo += pressedNumber;
        history.textContent += pressedNumber;
    } else {
        numberOne += pressedNumber;
    }
    console.log(numberOne);
    console.log(numberTwo);
}

function updateOperator(symbol) {
    const display = document.getElementById("display");
    const history = document.getElementById("history");
    
    if (history.textContent.includes("x") && numberTwo.length !== 0 || 
    history.textContent.includes("/") && numberTwo.length !== 0 || 
    history.textContent.includes("-") && numberTwo.length !== 0 || 
    history.textContent.includes("+") && numberTwo.length !== 0) {
        operate();
        numberOne = display.textContent;
        history.textContent = display.textContent
        history.textContent += symbol;
    }
    else if (result.length !== 0) {
        display.textContent += symbol;
        history.textContent += symbol;
        result = "";
    }
    else {
        display.textContent += symbol;
        history.textContent += display.textContent;
    }
    
    operator = symbol;
    console.log(operator);
}

function clearAll() {
    const display = document.getElementById("display");
    const history = document.getElementById("history");
    display.textContent = 0;
    history.textContent = "";
    numberOne = [];
    numberTwo = [];
    result = "";
}

function deleteNum() {
    const display = document.getElementById("display");
    
    if (display.textContent.includes("x") || 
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

