//!Variables (1–10)

//? Declare a variable and swap the values of two variables without using a third variable.

// let x = 100;
//  let y  = 50;

//  console.log("befor swapping: ");
//  console.table(`x = ${x} ; y = ${y}`);

//  console.log("after swapping");

// x = x+ y; //150
// y = x- y; //50
// x = x- y; //50
 
// console.log(`x = ${x}; y = ${y}`);






//? Swap two variables using a temporary third variable.


// <!-- ========== Start Section ========== -->

// <!-- ========== End Section ========== -->




//? Check if a variable is undefined or null.

// let x;
// let x = null;

// if(x===undefined){
//     console.log("x is undefine");
    
// }else if(x===null){
//     console.log("x is null");
    
// }


//? Declare a variable with let inside a block and show it's not accessible outside.




// ?Demonstrate the difference between var, let, and const by reassigning each.
// *var is a debricated in ecmascript 2023 because its a some problem using var in block scop
//* let is a new keyword for declair variable its a block scop variable declaration and this type varible value we used in  diffrent case
// *const its a new keyword of declaration variable and we used const keyweord in time of declaration variable than we cant change a value in other cases;

// ?Write code that throws an error when reassigning a const variable, then explain why.
// const x = "ravi";

// x = "vijay";
// console.log(x);

// !but lets try to let keyword

// let x = "ravi";

// x = "vijay";

// console.log(x);


//? Use variable hoisting to predict the output of a var declared after its use.


//? Create a variable and convert it from one data type to another (type coercion).

// let x  = "123";

// console.log(Number(x));
// let x = "ravi";
// console.log(Number(x));



//? Use destructuring to assign values from an array to three variables in one line.
// let x = 10;
// let y = 20;
// let a = 30;

// let arr = [x,y,a];
// console.log(arr);


//? Use destructuring to extract specific properties from an object into variables.

//! Data Types (11–20)

//? Write a function that returns the data type of any given input using typeof.

// function checkDataType (data) {
//     return typeof(data) + ` the data is : ${data}`;
  
    
// }
// console.log(checkDataType(55));


//? Check whether a value is an array (since typeof returns "object" for arrays).







//? Convert a string to a number and a number to a string, showing both conversions.
// function checkDataType (data) {
//     return typeof(data) + ` the data is : ${data}`;
  
    
// }
// console.log(checkDataType(55));

//? Demonstrate the difference between == and === with at least 3 examples.
// let x = "33";

// let y  = 33 == x;
// console.log(y);//true 

// let triple = 33 === x;
// console.log(triple); //false



//? Check if a number is NaN and explain why NaN === NaN is false.

// let a =10;
// let b = "ravi";
// console.log(a-b);

// if(a-b ===NaN){
//     console.log(true);
    
// }
// else{
//     console.log(false);
    
// }

// NaN ===NaN is false



//? Convert a boolean to a number (true/false to 1/0).

// let x = true == 1;
// let y = false ==0;

// let age  = 18;
// let hadDrivingLicense  = 1;

// if(age>=18 && hadDrivingLicense){
//     console.log("can drive");
    
// }
// else{
//     console.log("can not drive");
    
// }



//? Write a function that checks if a value is "truthy" or "falsy".

// function addValue (value){

//     if(value==true){
//         console.log("truthy value " +value);
        
//     }else{
//         console.log("falsey value "+value);
        
//     }
// }

// console.log(addValue(true-false));


//? List and test all falsy values in JavaScript in a loop.



//? Convert a number to a Boolean and explain edge cases (0, "", null, undefined).



//? Write a function to check if a variable is a primitive or a reference type.

// !Functions (21–32)

//? Write a function that takes two numbers and returns their sum.

// function sum(a,b){
//     return a+b;
// }
// console.log(sum(5,5));

//? Write a function that checks if a number is even or odd.
// function checkOddEven(num){
//     let x = num %2==0;
//     if(x==0){
//        return "odd "+ num;
        
//     }else{
//         return "even " + num;
        
//     }
// }
// console.log(checkOddEven(6));

//? Write a function that checks if a number is prime.
// function NotPrime(num){
//     if(num%2==0){
//         return `this is not a prime number ${num}`
      
        
//     }else{
        
//         return `this is prime number ${num}`
        
//     }
// }
// console.log(NotPrime(7));

//? Write a recursive function to calculate the factorial of a number.

// function calsFactorial(num){
   
//     // 1 = 1*1 = 1
//     // 2 = 2*1 = 2
//     // 3 = 3*2*1 = 6;
//     // 4= 4*3*2*1 = 24
//     // 5 = 5*4*3*2*1 = 120

//     let i =1;
//     for(char=1; char<=num; char++){
//       i = i * char;
//     }

//     return i;
// }



// console.log(calsFactorial(5));


//? Write a recursive function to generate the nth Fibonacci number.


//? Write a function with default parameter values.
//? Write a function that accepts a variable number of arguments using rest parameters.
//? Convert a regular function into an arrow function and compare this behavior.

let i =10;
// !regular function
// function factorial(num){
//     let char = 1;
//     for(i=1; i<=num; i++){
//         char = char * i;
//     }
//     return char;
// }
// console.log(factorial(5));

// !fatairo function
//  const factorial=(num)=>{
//     let char = 1;
//     for(i=1; i<=num; i++){
//         char = char * i;
//     }
//     return char;
//  }

// console.log(factorial(5));




//? Write a higher-order function that takes another function as an argument.
//? Write a function that returns another function (closures).
//? Write an Immediately Invoked Function Expression (IIFE).
//? Write a function that memoizes (caches) the result of an expensive calculation.

//! Arrays (33–47)

//? Find the largest and smallest number in an array without using Math.max/Math.min.

// const findLargestAndSmallestNUmber = (arr) =>{
//     let smallNum = arr[0];
//     let bigNum = arr[0];

//     for(i=1; i<=arr.length; i++){
//         if(arr[i]<smallNum){
//             smallNum  = arr[i] ;

//         }else if(arr[i]>bigNum){
//             bigNum = arr[i];
//         }
//     }
//     return `small number: ${smallNum} | big number: ${bigNum}`
// }

// console.log(findLargestAndSmallestNUmber([1,2,3,4,5,6,7,8,9,2,1,5]));



// const getLargeSmallValue  = (num) =>{
//     // return `${num}`;/
//     let smallNum = num[0];
//     let bigNum = num[0];

//     for(let i=1; i<num.length; i++){
//         if(num[i] <smallNum){
//             smallNum = num[i];

//         }else if(num[i] >bigNum ){
//             bigNum = num[i];
//         }
      
//     }
//       return`small number is: ${smallNum} | big number is: ${bigNum}`
// }

// console.log(getLargeSmallValue([27,54,67,22,66,33,242,455,23]));
// arr = ["ravi", "vishal", "veer", "tanvi", "satya"];


// !!const sortName  = (curELe) =>{
//         // const arr = ["ravi", "visal", "raj", "ruvik", "kishan"];

// for (let i = 0; i < curELe.length; i++) {
//     for (let j = i + 1; j < curELe.length; j++) {
        
//         let word1 = curELe[i];
//         let word2 = curELe[j];

//         let minLength = Math.min(word1.length, word2.length);

//         for (let k = 0; k < minLength; k++) {
//             if (word1.charCodeAt(k) > word2.charCodeAt(k)) {
//                 let temp = curELe[i];
//                 curELe[i] = curELe[j];
//                 curELe[j] = temp;
//                 break;
//             } 
//             else if (word1.charCodeAt(k) < word2.charCodeAt(k)) {
//                 break;
//             }
//         }
//     }
// }

// return curELe;

        
// }
// console.log(sortName(["ravi", "visal", "raj", "ruvik" , "kishan"]));




// ? Reverse an array without using the built-in reverse() method.

// function reverseArray(arr) {
//     let start = 0;
//     let end = arr.length - 1;

//     while (start < end) {
//         let temp = arr[start];
//         arr[start] = arr[end];
//         arr[end] = temp;

//         start++;
//         end--;
//     }

//     return arr;
// }

// console.log(reverseArray([3,5,3,7,4,24,5,852,34,54,21,55,54]));


// !**********************************************************************************/


// function reverserray(arr) {
//     let start = 0;
//      let end = arr.length - 1;

//     while(start < end){
//         let x  = arr[start];
//         arr[start] = arr[end];
//         arr[end] = x;

//         start++;
//         end--;
       

//     }
//     return arr;
  
    
// }

// console.log(reverserray([9,8,7,6,5,4,3,2,1]));

// function reverseArray(arr) {
//     let start = 0;
//     let end = arr.length - 1;

//     while (start < end) {
//         let x = arr[start];
//         arr[start] = arr[end];
//         arr[end] = x;

//         start++;
//         end--;
//     }
//     return arr;
// }

// console.log(reverseArray([9, 8, 7, 6, 5, 4, 3, 2, 1]));


//? Remove duplicate values from an array.

// const removeDublicateValue  = (arr)=>{
//       return [...new Set(arr)];
// }

// console.log(removeDublicateValue([1,2,1,2,3,4,4,3,2,1,1,2,3,3,4,4,2,1,1,8,6,7,8,6,5,8,9,7,6,5,4,3,2,5,6,7,7,6]));

//? Find the sum and average of all numbers in an array.

// function sumAndAverage(num) {

//     let sum = 0 ;
     
//     for(i= 1; i<num.length; i++){
//         sum += num[i] ;
//     }

//     let average  = sum/num.length;
//     return `sum of total number is: ${sum}|  average of total number is: ${average}`
    
// }

// console.log(sumAndAverage([3,5,3,7,4,24,5,852,34,54,21,55,54]));


//? Sort an array of numbers in ascending and descending order.





// //? Merge two arrays and remove duplicate values from the result.

// function MergeToArray(array1,arry2){
  
//     let merge = [...array1, ...arry2];
//     let ddv = [...new Set(merge)]

//     return ddv
// }

// console.log(MergeToArray([2,3,5],[5,3,5,]));

//? Find the second largest number in an array.

// function SecondLargestNUmber(arr){
//     let first = arr[0];
//     let last = arr[0];
//     let secondLarge  = arr[0];
//     let secondfirst = arr[0]

//     for(let i = 1; i<arr.length; i++){
//        if(arr[i]<first){
//         seondfirst = first
//         first = arr[i]; 

//        }else if(arr[i]>last){
//         secondLarge = last;
//         last = arr[i];

       
//        } else if(arr[i]> secondLarge && arr[i] <last){
//             secondLarge= arr[i];
//         }else if(arr[i] >- secondfirst && arr[i] > first){
//             secondfirst = arr[i];
//         }
      

       
       
//     }
//     return {first,secondfirst ,last, secondLarge}
   
// }

// console.log(SecondLargestNUmber([2,4,6,5,4,2,8]));


//? Write a function to flatten a nested array (e.g., [1,[2,3],[4,[5]]]).

// function flatten(arr){
//   let result = [];
//   for(let i = 0; i<arr.length; i++){
//     if(Array.isArray(arr[i])){
//         result = result.concat(flatten(arr[i]))
//     }else{
//         result.push(arr[i])
//     }
//   }
//   return result

// }
// console.log(flatten([1,[2,3],[4,[5]]]));

// function joiarray(arr) {
//     let result = [];

//     for(let i = 0 ; i<arr.length; i++){
//         if(Array.isArray(arr[i])){
//             result= result.concat(joiarray(arr[i]))
//         }else{
//             result.push(arr[i])
//         }
//     }
//     return result;
    
// }

// console.log(joiarray([1,[2,3,[4,5,6,[7,8,9,10]]]]));



//? Filter out all even numbers from an array using filter().

// const EvenNumber = (arr)=>{

//     return arr.filter(curEle=> curEle%2===0);

// }
// console.log(EvenNumber( [5,7,2,  21,4, 66, 8, 11, 6, 34,20, 22, 88, 90]));


//? Use map() to double every number in an array.

// function double(arr){
//    let double = []
//     for(let i =1 ; i<=arr.length; i++){
//        double=arr.map((cuEle)=>{
//         return cuEle*2
//        })
        
//     }
//     return double
// }

// console.log(double([2,4,8,12,16,3,9,5,7]));


//? Use reduce() to find the total sum of an array.


// function findReduce(arr){
//     reduce  = [];

//     for(i=1; i<arr.length;i++){

//         reduce = arr.reduce((cuEle,index)=>{
//             return cuEle+index;
//         })
//            reduce + arr[i];
        
//     }
//   return reduce;
// }

// console.log(findReduce([2,4,5,6,4,5,3,6,1,8]));


//? Check if an array contains a specific value using includes() and a manual loop.

// function oddEven(arr){

//     let even = [];
//   let  odd =[];

//     for(let i =1; i<arr.length; i++){

//         if(arr[i]%2===0){
//             even.push(arr[i])
//         }else{
//             odd.push(arr[i])
//         }
//     }
//     return {even, odd}

//     }


// console.log(oddEven([2,34,99,4,5,56,33,12,6,4,5,3,6,1,8,7,13,44,33,55,77]));


//? Write a function that counts how many times each element appears in an array.

// function countEle(arr) {
//     let count = {};

//     for(let i=1;i<arr.length; i++){

//         if(count[arr[i]]){
//             count[arr[i]] ++;

//         }else{
//             count[arr[i]] =1;
//         }
//     }
//     return {count}
// }

// console.log(countElements([1, 2, 3, 2, 1, 4, 2, 3]));
// console.log(CountELe([3,5,3,3,3,5,6]));
// console.log(countEle([3,5,3,3,3,5,5,6]));



//? Split an array into two arrays: one with even numbers, one with odd numbers.

    // function EvenOdd(arr1,arr2){
    //     let even = [];
    //     let odd = [];
        
    //     //! addition in array 
    //     let result = arr1.concat(arr2);
    //     // return result;

    //     for(let i =1; i<result.length;i++){
    //       if(result[i]%2===0){
    //         even.push(result[i]);
    //       }else{
    //         odd.push(result[i])
    //       }
    //     }
        


    
    //     return {even, odd}

    // }
    // console.log(EvenOdd([1,2,4,3,5,7,4,6,8],[3,6,7,5,20,17,12]));

//? Rotate an array left by one position (first element moves to the end).

//! Math (48–57)

//? Write a program to check if a number is positive, negative, or zero.

// function checkNumber(num){
//     const sign= Math.sign(num);
//     const abs  = Math.abs(num);

//     if(sign ===1){
//        return  `positive number ${abs}`
//     }else if(sign-1){
//         return `nagetive number ${abs}`
//     }else if(sign===0){
//         return `zero ${abs}`
//     }

    

// }
// console.log(checkNumber(0));


//? Find the GCD (Greatest Common Divisor) of two numbers.

function gdc(a,b) {



//? Find the LCM (Least Common Multiple) of two numbers.
//? Convert a temperature from Celsius to Fahrenheit and vice versa.
//? Calculate the area and perimeter of a rectangle/circle given inputs.
//? Round a number to 2 decimal places.
//? Generate a random number between two given values.
//? Write a function to check if a number is a perfect square.
//? Calculate the power of a number without using Math.pow().
//? Find the sum of digits of a given number.

//! Loops (58–69)

//? Print numbers from 1 to 100 using a for loop.
//? Print all even numbers between 1 and 50 using a while loop.
//? Print a multiplication table for a given number.
//? Use a do...while loop to print numbers from 10 down to 1.
//? Write a loop to reverse a string character by character.
//? Use nested loops to print a pattern of stars (triangle shape).
//? Use a loop to check if a given number is prime.
//? Use a for...of loop to iterate over an array and print each element.
//? Use a for...in loop to iterate over an object's keys.
//? Write a loop using break to stop at the first number divisible by 7.
//? Write a loop using continue to skip all multiples of 3.
//? Use a loop to calculate the factorial of a number (without recursion).

//! Expressions & Operators (70–79)

//? Use the ternary operator to check if a number is even or odd.
//? Use logical operators (&&, ||, !) to combine multiple conditions.
//? Use the optional chaining operator (?.) to safely access nested object properties.
//? Use the nullish coalescing operator (??) to provide a default value.
//? Use the spread operator to copy an array and add new elements.
//? Use the spread operator to merge two objects.
//? Write an expression using the modulus operator to check divisibility.
//? Use a switch statement to print the name of a day based on a number (1–7).
//? Use bitwise operators to check if a number is even or odd.
//? Compare operator precedence: predict the output of 2 + 3 * 4 - 1.

//! Strings & Concatenation (80–90)

//? Concatenate two strings using the + operator and template literals.
//? Check if a string is a palindrome.
//? Reverse a string using the split(), reverse(), and join() methods.
//? Count the number of vowels in a given string.
//? Capitalize the first letter of every word in a sentence.
//? Check if two strings are anagrams of each other.
//? Find the length of the longest word in a sentence.
//? Replace all occurrences of a word in a string without using replaceAll().
//? Write a function to count the frequency of each character in a string.
//? Remove all whitespace from a string.
//? Check if a string contains only digits.

//! DOM Manipulation (91–100)

//? Select an element by its ID and change its text content.
//? Change the background color of a page when a button is clicked.
//? Add a new <li> item to a <ul> list dynamically using JavaScript.
//? Remove an element from the DOM when a "Delete" button is clicked.
//? Toggle a CSS class on an element when a button is clicked.
//? Create a simple counter app: increment/decrement a number shown on the page.
//? Validate a form input (e.g., check if an email field is empty) before submission.
//? Change the text and color of a paragraph when the mouse hovers over it.
//? Create a to-do list app where users can add and remove items.
//? Use addEventListener to detect a key press and display which key was pressed.