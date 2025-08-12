/*
Instructions
Scenario: You are building a calculator for an online math game. The
calculator must include functionality to perform the following:
● Absolute Value Calculation: Given any number, return its absolute
value.
● Power Calculation: Calculate and return the value of a base raised to
a specific power.
● Square Root Finder: Calculate the square root of a number.
● Maximum and Minimum Finder: From a given set of numbers,
determine the largest and smallest values.
● Random Number Generator: Generate a random integer within a
specified range.
● Custom Rounding: Round a number to a specified number of decimal
places.
Step-by-Step Tasks:
1. Write a function for each operation listed above using the Math
module.
2. Test each function with sample inputs to ensure it works as intended.
3. Combine the individual functions into a single "calculator" program
where the user can select an operation and input the required values.
4. Test the calculator by performing the following:
● Find the absolute value of -45.67.
● Raise 5 to the power of 3.
● Calculate the square root of 144.
● Determine the largest and smallest values from [3, 78, -12,
0.5, 27].
● Generate a random number between 1 and 50.
● Round 23.67891 to 2 decimal places.
*/

//Task 1: Functions for each operation
// Absolute Value Calculation
function absoluteValue(num){
    return Math.abs(num);
}
// Power Calculation
function power(base, exponent){
    return Math.pow(base, exponent);
}
// Square Root Finder
function squareRoot(num){
    return Math.sqrt(num);
}
// Maximum and Minimum Finder
function findMaxMin(numbers){
    return {
        max : Math.max(...numbers),
        min : Math.min(...numbers)
    };
}
// Random Number Generator
function randomNumber(min, max){
    const minInt = Math.ceil(min);
    const maxInt = Math.floor(max);
    return Math.floor(Math.random() * (maxInt - minInt + 1)) + minInt;
}

// Custom Rounding
function customRound(num, decimalPlaces){
    const factor = Math.pow(10, decimalPlaces);
    return Math.round(num * factor) / factor;       
}
//Task 2: Testing each function with sample inputs
console.log(absoluteValue(-45.67)); // Output: 45.67
console.log(power(5, 3)); // Output: 125
console.log(squareRoot(144)); // Output: 12
console.log(findMaxMin([3, 78, -12, 0.5, 27])); // Output: { max: 78, min: -12 }
console.log(randomNumber(1, 50)); // Output: Random number between 1 and 50
console.log(customRound(23.67891, 2)); // Output: 23.68

//Task 3: Combine functions into a single calculator program
const calculator = {
    absoluteValue: absoluteValue,
    power: power,
    squareRoot: squareRoot,
    findMaxMin: findMaxMin,
    randomNumber: randomNumber,
    customRound: customRound
};

//Task 4: Testing the calculator with specified operations
console.log(calculator.absoluteValue(-45.67)); // Output: 45.67
console.log(calculator.power(5, 3)); // Output: 125
console.log(calculator.squareRoot(144)); // Output: 12
console.log(calculator.findMaxMin([3, 78, -12, 0.5, 27])); // Output: { max: 78, min: -12 }
console.log(calculator.randomNumber(1, 50)); // Output: Random number between 1 and 50
console.log(calculator.customRound(23.67891, 2)); // Output: 23.68

