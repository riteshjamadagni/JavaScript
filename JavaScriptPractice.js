// function greet(name)
// {
//     console.log("Hello "+name+" Welcome to Thapa Technical Course!!!");
// };
// greet("Ritesh");
// greet("Viraj");

//--------------------------------------------------------------------------------------------
// function declaration: you can define a function using the `function` keyword, which can be called later in the code.
// function sum(a, b) {
//     return a + b;
// };
// console.log(sum(5, 10)); 

//--------------------------------------------------------------------------------------------

//function expression: you can define a function and assign it to a variable, which can then be called like a regular function.

// let result = function mul(a, b) {
//     console.log("Multiplication: "+ a*b)
// };
// result(5, 10); 

//--------------------------------------------------------------------------------------------

//Anonymous function: you can create a function without a name, which is often used as a callback or in an event handler.

// let result = function (a, b) {
//     console.log("Subtraction: "+ (a-b))
// };
// result(10, 3); 

//--------------------------------------------------------------------------------------------

// Immediately Invoked Function Expression (IIFE): you can create a function that runs immediately after it is defined, without needing to call it separately.

// (function (a, b) {
//     console.log(a + b);
// })(5, 10); 
// or stored in a variable:
// let result=(function (a, b) {
//     return a + b;
// })(5, 10); 
// console.log(result);
//--------------------------------------------------------------------------------------------

//string interpolation: you can embed expressions inside string literals using template literals (backticks)

// let name = "Ritesh";
// let age = 22;
// let message = `Hello ${name}, you are ${age} years old.`;
// console.log(message);

//--------------------------------------------------------------------------------------------

//console.log(`5 + 10 = ${5 + 10}`);

//--------------------------------------------------------------------------------------------

//default parameters: you can set default values for function parameters

// let sum = (function (a , b = 10) {
//     return a + b;
// })(5);
// console.log(sum); 

//--------------------------------------------------------------------------------------------

//fat-arrow function: you can define a function using the arrow syntax, which is a more concise way to write functions in JavaScript.

// const sum = (a, b) => {
//     return a + b;
// };
// console.log(sum(5, 10));

//1) one liner arrow function: you can write a single-line function without the need for curly braces and the `return` keyword.
// const sum = (a, b) => a + b;
// console.log(sum(5, 10));

//2) one parameter arrow function: you can define a function with a single parameter without parentheses.
// const square = a => a * a;
// console.log(square(5));

//3) No parameter arrow function: you can define a function without parameters using empty parentheses.
// const greet = () => console.log("Hello, World!");
// greet();
//--------------------------------------------------------------------------------------------

//reverse string:

// const isReverse=(str)=>
// {
//     let reverse="" ;
//     for(let i=str.length-1;i>=0;i--)
//     {
//         reverse+=str[i];
//     }
//     return reverse;
// }

// console.log(isReverse("Ritesh")); 

//--------------------------------------------------------------------------------------------

//palindrome check:

// const isPalindrome = (str) => {
//     let reverse = "";
//     for (let i = str.length - 1; i >= 0; i--) {
//         reverse += str[i];
//     }
//     if(str === reverse)
//         return `${str} is a palindrome`;
//     else
//         return `${str} is not a palindrome`;
// };

// console.log(isPalindrome("level"));

//--------------------------------------------------------------------------------------------
//Array methods:

//array using constructor:
//  const arr = new Array(1, 2, 3, 4, 5);
// console.log(arr);

//array using array literal:
//  const arr = [1, 2, 3, 4, 5];
// console.log(arr);

//Array Traversal/Iterating Over Arrays:

//1. For of loop: you can use a `for...of` loop to iterate over the elements of an array.
// let fruits= ["Apple", "Banana", "Cherry", "Date"];
// for (let item of fruits) {
//     console.log(item);
// }
//------------------------------------------------------------
//2. For in loop: you can use a `for...in` loop to iterate over the indices of an array.
// let fruits = ["Apple", "Banana", "Cherry", "Date"];
// for (let item in fruits) {  
//     console.log(item);
// }
//------------------------------------------------------------
//3. ForEach method: you can use the `forEach` method to iterate over each element in an array.
//you do not return value
// let fruits = ["Apple", "Banana", "Cherry", "Date"];
// fruits.forEach((item, index,arr) => {
//     console.log(`${item} ${index}`);
//     //console.log(arr);
// });
//------------------------------------------------------------
//4. Map method: you can use the `map` method to create a new array by applying a function to each element of the original array.
//you can Return value
// let fruits = ["Apple", "Banana", "Cherry", "Date"];
// fruits.map((curElem, index,arr) => {
//     console.log(`${curElem} ${index}`);
//     //console.log(arr);
// });
//-----------------------------------------------------------------------


//1. Adding elements to an array:
//   a. Using push: you can add one or more elements to the end of an array using the `push` method.
// let fruits = ["Apple", "Banana", "Cherry"];
// fruits.push("Elderberry");   // adds "Elderberry" to the end of the array
// console.log(fruits.push("Fig")); // returns new length of the array
// console.log(fruits); 
//-------------------
//   b. Using unshift: you can add one or more elements to the beginning of an array using the `unshift` method.
// let fruits = ["Apple", "Banana", "Cherry"];
// fruits.unshift("Elderberry"); // adds "Elderberry" to the beginning of the array
// console.log(fruits.unshift("Fig")); // returns new length of the array
// console.log(fruits);
//-------------------------------------------
//2. Removing elements from an array:
//   a. Using pop: you can remove the last element from an array using the `pop` method.
// let fruits = ["Apple", "Banana", "Cherry"];
// fruits.pop(); // removes the last element ("Cherry") from the array
// console.log(fruits.pop()); // returns the removed element
// console.log(fruits);
//-------------------
//   b. Using shift: you can remove the first element from an array using the `shift` method.
// let fruits = ["Apple", "Banana", "Cherry"];
// fruits.shift(); // removes the first element ("Apple") from the array
// console.log(fruits.shift()); // returns the removed element
// console.log(fruits);
//-------------------

//Splicing an array: you can use the `splice` method to add or remove elements from an array at a specific index.
// let fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape"];
// fruits.splice(1,1); // removes 1 element at index 1 ("Banana")
// console.log(fruits);
// fruits.splice(1, 0, "Kiwi"); // adds "Kiwi" at index 1 without removing any elements
// console.log(fruits);
//-------------------------------------------------------------------------------------------- 

//IndexOf method: you can use the `indexOf` method to find the index of a specific element in an array.
//Syntax: `array.indexOf(element)` or `array.indexOf(element, startIndex)`
// let fruits = ["Apple", "Banana", "Cherry", "Date"];
// console.log(fruits.indexOf("Cherry")); // returns the index of "Cherry" (2)
// console.log(fruits.indexOf("Fig")); // returns -1 if the element is not found
//--------------------------------------------------------------------------------------------

//Includes method: you can use the `includes` method to check if an array contains a specific element.
// let fruits = ["Apple", "Banana", "Cherry", "Date"];
// console.log(fruits.includes("Cherry")); // returns true if "Cherry" is found
// console.log(fruits.includes("Fig")); // returns false if "Fig" is not found
//--------------------------------------------------------------------------------------------
 
//lastIndexOf method: you can use the `lastIndexOf` method to find the last occurrence of a specific element in an array.
//syntax: `array.lastIndexOf(element)` or `array.lastIndexOf(element, startIndex)`
// let num = [1, 2, 3, 4, 5, 4, 2, 6];
// console.log(num.indexOf(4)); // returns the index of the first occurrence of 4 (3)
// console.log(num.lastIndexOf(4)); // returns the index of the last occurrence of 4 (5)
//--------------------------------------------------------------------------------------------

//CRUD operations on arrays:

//1. Add Dec at the end of an array
//2. what is return value of splice method - ans.=> When you use the `splice` method to add elements, it returns an empty array if no elements are removed. If elements are removed, it returns an array containing the removed elements.
//3. Update Mar to March
//4. Delete Jun from the array

// const month= ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
// month.splice(month.length, 0, "Dec"); // Add Dec at the end of the array
// console.log(month); 

// const indexToUpdate = month.indexOf("Mar");
// month.splice(indexToUpdate, 1, "March"); // Update Mar to March
// console.log(month);

// const indexToDelete = month.indexOf("Jun");
// month.splice(indexToDelete, 1); // Delete Jun from the array
// console.log(month);

//--------------------------------------------------------------------------------------------

//search and filter in arrays:

//1. Find Method: you can use the `find` method to search for the first element in an array that satisfies a provided testing function.
// let numbers = [1, 2, 3, 4, 5, 6];
// let result = numbers.find((curElem) => {
//   return curElem > 3;
// });
// console.log(result); // returns the first element greater than 3 (4)

//2. Find Index Method: you can use the `findIndex` method to search for the index of the first element in an array that satisfies a provided testing function.
// let numbers = [1, 2, 3, 4, 5, 6];
// let result = numbers.findIndex((curElem) => {
//   return curElem > 3;
// });
// console.log(result); // returns the index of the first element greater than 3 (3)
//--------------------------------------------------------------------------------------------

 //filter Method: you can use the `filter` method to create a new array with all elements that satisfy a provided testing function.

// let numbers = [1, 2, 3, 4, 5, 6];
// let result = numbers.filter((curElem) => {
//   return curElem > 3;
// });
// console.log(result); // returns a new array with all elements greater than 3 ([4, 5, 6])
//--------------------------------------------------------------------------------------------

//Q) let user wants delete value 6
// let numbers = [1, 2, 3, 4, 5, 6];
// let updatedNumbers = numbers.filter((curElem) => {
//   return curElem !== 6; // filter out the element equal to 6
// });
// console.log(updatedNumbers); // returns a new array without the element 6 ([1, 2, 3, 4, 5])

//--------------------------------------------------------------------------------------------
//Q) Filter products with price less than 300
// const products = [
//     { name: "Laptop", price: 1000 },
//     { name: "Phone", price: 500 },
//     { name: "Tablet", price: 300 },
//     { name: "Monitor", price: 200 },
//     { name: "Keyboard", price: 100 },
//     { name: "Mouse", price: 50 },
// ];

// const filteredProducts = products.filter((curElem) => {
//     return curElem.price < 300; // filter products with price less than 300
// });
// console.log(filteredProducts); // returns an array of products with price less than 300

//--------------------------------------------------------------------------------------------

//Filter Unique Values: you can use the `filter` method to create a new array with unique values from an original array.

// const numbers = [1, 2, 3, 4, 5, 6, 1, 2, 3];
// const uniqueNumbers = numbers.filter((curElem, index, arr) => {
//     return arr.indexOf(curElem) === index; // keep only the first occurrence of each element
// });
// console.log(uniqueNumbers); // returns an array with unique values ([1, 2, 3, 4, 5, 6])

//--------------------------------------------------------------------------------------------

//Set Method: you can use the `Set` object to create a collection of unique values from an array.
// const numbers = [1, 2, 3, 4, 5, 6, 1, 2, 3];
// const uniqueNumbers = [...new Set(numbers)]; // create a Set from the array and convert it back to an array
// console.log(uniqueNumbers); // returns an array with unique values ([1, 2, 3, 4, 5, 6])
//--------------------------------------------------------------------------------------------

//Sort Method: you can use the `sort` method to sort the elements of an array in ascending or descending order.

//Ascending Order:
// const numbers=[1, 2, 3, 4, 5, 6, 1, 2, 3];
// numbers.sort((a, b) => {
//     if (a>b) {
//     return 1;
//     }

//     if (b > a){
//     return -1;
//     } 
// });
// console.log(numbers); 

//-------------------------------------------------

//Descending Order:
// const numbers = [1, 2, 3, 4, 5, 6, 1, 2, 3];
// numbers.sort((a, b) => {
//     if (a < b) {
//         return 1;
//     }
//     if (b < a) {
//         return -1;
//     }
// });
// console.log(numbers);

//--------------------------------------------------------------------------------------------

