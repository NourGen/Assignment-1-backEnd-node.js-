// node --watch main.js
/*
1. Convert the string "123" to a number and add 7. (0.5 Grade)
• Output Example: 130
*/

// let x = "123";
// x = parseInt(x);
// x = x + 7;
// console.log(typeof x);
// console.log(x);

/*
2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
• Input Example: 0
• Output Example: "Invalid"
*/
// const value = 0;
// if (!value) {
//   console.log("Invalid");
// } else {
//   console.log("Valid");
// }
/*
3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
• Output Example:1, 3, 5, 7, 9
*/
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 == 0) {
//     continue;
//   }
//   console.log(i);
// }
/*
4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
• Input Example: [1, 2, 3, 4, 5]
• Output Example: [2,4]
*/
// const arr = [1, 2, 3, 4, 5];
// let find = arr.filter((e) => {
//   return e % 2 == 0;
// });
// console.log(find);
/*
5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
• Input Example: [1, 2, 3], [4, 5, 6]
• Output Example: [1, 2, 3, 4, 5, 6]
*/
// const array1 = [1, 2, 3];
// const array2 = [4, 5, 6];
// const mergedArray = [...array1, ...array2];
// console.log(mergedArray);
/*
6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
• Input Example: 2
• Output Example: “Monday”
*/
// const number = 8;
// switch (number) {
//   case 1:
//     console.log("Sunday");

//     break;
//   case 2:
//     console.log("Monday");

//     break;
//   case 3:
//     console.log("Tuesday");

//     break;
//   case 4:
//     console.log("Wednesday");

//     break;
//   case 5:
//     console.log("Thursday");

//     break;
//   case 6:
//     console.log("Friday");

//     break;
//   case 7:
//     console.log("Saturday");

//     break;

//   default:
//     console.log("Enter the number between 1~7 !!!");

//     break;
// }
/*
7. Create an array of strings and return their lengths using map method (0.5 Grade)
• Input: ["a", "ab", "abc"]
• Output Example: [1, 2, 3]
*/
// const data = ["a", "ab", "abc"];
// const dataLengths = data.map((ele) => {
//     return ele.length
// })
// console.log(dataLengths);
/*
8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
• Input Example: 15
• Output Example: “Divisible by both”
*/

// function check(number) {
//   if (number % 3 == 0 && number % 5 == 0) {
//     return "Divisible by both";
//   } else {
//     return "NO";
//   }
// }
// console.log(check(40));
// function check(number) {
//   const x = number % 3 == 0 && number % 5 == 0 ? "Divisible by both" : "No";
//   return x;
// }
// console.log(check(45));
/*
9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
• Input Example: 5
• Output Example: 25
*/
// const square = (number) => {
//   return number ** 2;
// };
// console.log(square());
/*
10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
• Input Example: const person = {name: 'John', age: 25}
• Output Example: 'John is 25 years old'
*/
// const person = { name: "John", age: 25 };
// function destructures(o){
// return`${o.name} is ${o.age} years old`
// }
// console.log(destructures(person));
/*
11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
• Input Example: 1, 2, 3, 4, 5
• Output Example: 15
*/
function sum(...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}
console.log(sum(1, 2, 3, 4, 5));
/*
12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
• Output Example: “Success”
*/

// function wait(fun) {
//   setTimeout(() => {
//     return console.log(fun());
//   }, 3000);
//   console.log("Start");
// }

// function promise() {
//   return "Success";
// }
// console.log(wait(promise));

//
/*
13. Write a function to find the largest number in an array. (0.5 Grade)
• Input Example: [1, 3, 7, 2, 4]
• Output Example: 7
*/
// const data = [1, 3, 7, 2, 4];

// function largestNumber(array) {
//   let largestNumber = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] > largestNumber) {
//       largestNumber = array[i];
//     }
//   }
//   return largestNumber;
// }

// console.log(largestNumber(data));
/*
14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
• Input Example: name: "John", age: 30}
• Output Example: ["name", "age"]
*/
// function keysOf(o) {
//   return Object.keys(o);
// }
// const person = { name: "John", age: 25, salary: 5000 };
// console.log(keysOf(person));

/*
15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
• Input: "The quick brown fox"
• Output: ["The", "quick", "brown", "fox"]
*/
// function split(syntax) {
//   return syntax.split(" ");
// }
// console.log(split("The quick brown fox"));
// -------------------------------------------------------------------------------------------------------------------------
/*
1.  What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
forEach : Return value undefined,,, method for the arrays that loops for each element
          at the parameters the func.& it's parameter is Required.
for of : is a statment loops through the values and do the same output
note: if you have already func. that you can use it use foreach
      else for of 
*/
// array = [1, 2, 3, 4, 5];
// array.forEach(check);
// function check(ele) {
//   if (ele % 2 == 0) {
//     console.log(ele + " Even");
// }else{
//     console.log(ele + " Odd");
//   }
// }
// for (const ele of array) {
//   if (ele % 2 == 0) {
//     console.log(ele + " Even");
//   } else {
//     console.log(ele + " Odd");
//   }
// }

/*
2.  What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
hoisting declar the variable and func. at the beganning of the code to call it normally like fun.
TDZ:cannot access to the variables before initilzaion like const,let
*/
// console.log(test()); // can access to the func.

// function test() {
//     return "test";
// }
// console.log(person.age); // can not access to the obj.

// const person = {
//     name : "hamada" ,
// age : 15,

// }

// console.log(person.age);

/*
3.  What are the main differences between == and ===? (0.5 Grade)
== check just the value
=== check the value & the type
*/

/*
4.  Explain how try-catch works and why it is important in async operations. (0.5 Grade)
according to W3Schools try...catch is used for errors
the try block : contains the code that might give us an error 
the catch block : executes only when the error occurs in the try block 
the main question is why ??! 
if i know there is gonna be an error why i can't fix it immediately
the answer in my mind :the errors that not in my hand like request and response at the api i think.  


*/
/*
5.  What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
conversion: when the dev. change the of the variable by him self
coercion: the same thing as conversion but automatically by the computer
*/
// //conversion
// let age = "10"
// console.log(typeof(age));
// age = Number(age)
// console.log(typeof(age));
// //coercion
// let salary = "5000";
// console.log(typeof(salary));
// salary =+ 500;
// console.log(typeof(salary));
