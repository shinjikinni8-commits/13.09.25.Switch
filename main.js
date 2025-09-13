// Калькулятор с использованием switch
let a = parseFloat(prompt("Enter the first number: "));
let b = parseFloat(prompt("Enter the second number: "));
let operation = prompt("Enter the operation (+, -, *, /):");

let result;

switch (operation) {
    case "+":
        result = a + b;
        break;
    case "-":
        result = a - b;
        break;
    case "*":
        result = a * b;
        break;
    case "/":
        if (b === 0) {
            result = "Error: division by 0 is not possible!";
        } else {
            result = a / b;
        }
        break;
    default:
        result = "Error: unknown operation!";
}

alert("Result: " + result);
