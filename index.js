//Part A
//1. Convert the string "123" to a number and add 7.
let x="123";
let y=Number(x);
console.log(y+7);

//2. Check if the given variable is false and return "Invalid" if it is.Input Example: 0
let variable = 0;
if(!variable) {
    console.log("Invalid");
} else {
    console.log("Valid");
}
//or
function checkVariable(variable){
    if (variable) {
        return "Valid";
    } 
    else {    
            return "Invalid";
    }
}
    console.log(checkVariable(0));
    console.log(checkVariable(undefined));
    console.log(checkVariable(null));
    console.log(checkVariable(false));

//3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
for(let i=1;i<=10;i++){
    if(i%2==0){
        continue;
    }
    console.log(i);
}

//4. Create an array of numbers and return only the even numbers using filter method.
let arr=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
let evenNumbers=arr.filter(num=>num%2==0);
console.log(evenNumbers);

//5. Use the spread operator to merge two arrays, then return the merged array.
let arr1=[1,2,3];
let arr2=[4,5,6];
let mergedArray=[...arr1,...arr2];
console.log(mergedArray);

//6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). Input Example: 2
let dayNumber=2;
switch(dayNumber){
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day number");
}

//7. Create an array of strings and return their lengths using map method. Input: ["a", "ab", "abc"]
let strings = ["a", "ab", "abc"];
let lengths = strings.map(str => str.length);
console.log(lengths);

//8. Write a function that checks if a number is divisible by 3 and 5. Input Example: 15.
function checkDivisibility(num){
    if(num%3==0 && num%5==0){
        return "Divisible by both";
    }
     else {
        return "Not divisible by both";
    }
}
console.log(checkDivisibility(15));

//9. Write a function using arrow syntax to return the square of a number . Input Example: 5. Output Example: 25
const squareNumber = (num) => num * num;
console.log(squareNumber(5));

//10.Write a function that destructures an object to extract values and returns a formatted string.  Input Example: const person = {name: 'John', age: 25}.Output Example: 'John is 25 years old'
function formatPerson({name, age}){
    test(`${name} is ${age} years old`);
}
function test(message){
    console.log(message);
}
formatPerson({name: 'John', age: 25});

//11.Write a function that accepts multiple parameters (two or more) and returns their sum.  Input Example: 1, 2, 3, 4, 5. Output Example: 15
function sum(...x){
    let total = 0;
    for (let i = 0; i < x.length; i++) {
        total += x[i];
    }
    console.log(total);
}sum(1, 2, 3, 4, 5);

//12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. Output Example: “Success”
function delayedSuccess(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    })};
delayedSuccess().then(message => console.log(message));

//13. Write a function to find the largest number in an array. Input Example: [1, 3, 7, 2, 4] Output Example: 7
function findLargestNumber(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(findLargestNumber([1, 3, 7, 2, 4]));

//14. Write a function that takes an object and returns an array containing only its keys.Input Example: {name: "John", age: 30}.Output Example: ["name", "age"]
function getObjectKeys(obj) {
    return Object.keys(obj);
}
console.log(getObjectKeys({name: "John", age: 30}));

//15. Write a function that splits a string into an array of words based on spaces. Input: "The quick brown fox".Output: ["The", "quick", "brown", "fox"]
function splitString(str) {
    return str.split(" ");
}
console.log(splitString("The quick brown fox"));

//Part B
//1. What is the difference between forEach and for...of? When would you use each?
//forEach is a method that executes a provided function once for each array element, 
//while for...of is a loop that iterates over iterable objects like arrays, strings, etc.
// You would use forEach when you want to perform an action on each element of an array,
// and for...of when you want to iterate over any iterable object, not just arrays.

//2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
//Hoisting is a JavaScript mechanism where variable and function declarations are moved to the top of their containing scope during the compilation phase.
// The Temporal Dead Zone (TDZ) is the time between the start of a block and the point where a variable declared with let or const is initialized. 
// During this time, the variable cannot be accessed and will throw a ReferenceError if you try to use it.
//Example of hoisting:
//console.log(a); // undefined due to hoisting
//var a = 5;
//Example of TDZ:
//console.log(b); // ReferenceError: Cannot access 'b' before initialization
//let b = 10; or const b = 10;

//3. What are the main differences between == and ===?
// == checks for equality of values after performing type coercion,
// while === checks for both value and type equality without coercion.

//4. Explain how try-catch works and why it is important in async operations.
//try-catch is a JavaScript construct that allows you to handle errors gracefully.
// The code inside the try block is executed, and if an error occurs, it is caught by the catch block.
// This is important in async operations because it allows you to handle errors that may occur during asynchronous tasks,
// such as network requests or file operations, without crashing the entire application. 
// It helps in maintaining a better user experience and allows for proper error handling and debugging.

//5. What’s the difference between type conversion and coercion? Provide examples of each.
//Type conversion is the explicit conversion of a value from one type to another, 
// while coercion is the implicit conversion performed by JavaScript when it encounters different types in an operation.
//Example of type conversion:
let num = "123";
let convertedNum = Number(num); // Explicit type conversion
console.log(convertedNum);
//Example of coercion:
let result = "7" + 10; // Implicit type coercion, "5" is coerced to a string
console.log(result); // Output: "710"



