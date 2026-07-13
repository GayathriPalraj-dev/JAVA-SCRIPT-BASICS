// Today's Coding Practice (20 Problems)
// Easy (1–10)
//1. Print your name.
const name = "gayathri palraj"
console.log(name)

// Declare variables using var, let, and const.
var a = "first letter"
let b = "second letter"
const c = "const"

console.log(a)
console.log(b)
console.log(c)

// Print your age.
const age = 22;
console.log(age)

// Swap two numbers using a temporary variable.
let ab = 10
let ba = 20

let temp = ab
ab = ba
ba = temp

console.log(ab)
console.log(ba)

// Swap two numbers without a temporary variable.
//Method 1 (Destructuring - Recommended)
let ac = 30 ;
let bc = 40 ;

[ac , bc] = [bc , ac]

console.log(ac)
console.log(bc)

//Method 2 (Arithmetic)
let ae = 50
let be = 60

ae = ae + be
be = ae - be
ae = ae - be

console.log(ae)
console.log(be)
// Print the type of different values using typeof.
console.log(typeof "Hello");
console.log(typeof 100);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 123n);
console.log(typeof Symbol("id"));

// Create variables for all primitive data types.
let  Name = "Gayathri";      // String
let Age = 22;               // Number
let isStudent = true;       // Boolean
let salary;                 // Undefined
let value = null;           // Null
let bigNum = 123456789n;    // BigInt
let id = Symbol("id");      // Symbol

console.log(Name, Age, isStudent, salary, value, bigNum, id);

// Create an object with your details.
const Details = {
    name : "gayathri" ,
    age : 22 ,
    dept : "CSE" , 
    dream : " ASKSKY " ,
    scope : "full stack developer"
};

console.log(Details)

// Create an array of your favorite technologies.
const favorite = [
    "javascript" ,
    "css" ,
    "html" ,
    "react.js" ,
    "node.js" ,
    "express.js" ,
]

console.log(favorite)
// Create a nested object for your address.

const Nested_object = {
    firstname : "gayathri",
    
       favorite : [
    "javascript" ,
    "css" ,
    "html" ,
    "react.js" ,
    "node.js" ,
    "express.js" ]  
    
}