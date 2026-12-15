
// string, number, boolean
let name = "John" //string
let age = 30; //number
let isStudent = true; //boolean

const PI = 3.14; //constant

name = "Jane"; //reassigning variable

// pi = 3.14159; //reassigning constant will throw an error

console.log("Name:", name);
console.log("Age:", age);
console.log("PI:", PI);

let x = 1;
let y = 5;

//if statement
/*
if (x < y) {
  console.log("x is less than y");
}
*/

//if else statement
if (x > y) {
  console.log("x is greater than y");
} else {
  console.log("x is not greater than y");
}

//if else if statement
if (x < y) {
  // code to be executed if condition1 is true
} else if (x > y) {
  // code to be executed if condition2 is true
} else {
  // code to be executed if both condition1 and condition2 are false
}

let score = 85;

if (score>= 90){
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}
