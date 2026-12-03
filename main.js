let display = document.getElementById("display");

let firstNumber = document.getElementById("firstNumber");
let secondNumber = document.getElementById("secondNumber");
let operator = document.getElementById("operator");

// addNumber function
function addNumber(number)
{
    display.value += number;
}

// save firstNumber and operator
function setOperator(op)
{
    firstNumber.value = display.value;
    operator.value = op;
    display.value += op;
}

// sum
function sum(a,b)
{
    return a+b;
}

// subtract
function subtract(a,b)
{
    return a-b;
}

// multiply
function multiply(a,b)
{
    return a*b;
}

// divide
function divide(a,b)
{
    if(b==0)
    {
        return "Cannot divide by zero";
    }
    return a/b;
}

// calculate
function calculate()
{
    let second = display.value.slice(firstNumber.value.lenght+1);
    secondNumber.value = second;

    let a = Number(firstNumber.value);
    let b = Number(secondNumber.value);

    let result;

    switch (operator.value)
    {
        case"+":
        result = sum(a,b);
        break;

        case"-":
        result = subtract(a,b);
        break;

        case"*":
        result = multiply(a,b);
        break;

        case"/":
        result = divide(a,b);
        break;

        default:
        return;
    }
    display.value = result;
}

// clear display
function clearDisplay()
{
    display.value ="";

    firstNumber.value = "";
    secondNumber.value = "";
    operator.value = "";
}

// delete last num
function deleteNumber()
{
    display.value = display.value.slice(0,-1);
}
