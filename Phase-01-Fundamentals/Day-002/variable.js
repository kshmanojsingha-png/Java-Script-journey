
// ==========================================
// Day 002 - Variables in JavaScript
// Topic: var, let and const
// ==========================================


// Program 1: Using var

var studentName = "Manoj";

console.log("Student Name:", studentName);


// Program 2: Using let

let age = 19;

console.log("Original Age:", age);

age = 20;

console.log("Updated Age:", age);


// Program 3: Using const

const college = "SITM";
const course = "BCA in AI";

console.log("College:", college);
console.log("Course:", course);


// Program 4: Personal Information

const name = "Manoj";
let semester = 1;

console.log("\n===== PERSONAL INFORMATION =====");
console.log("Name:", name);
console.log("Age:", age);
console.log("College:", college);
console.log("Course:", course);
console.log("Semester:", semester);


// Program 5: Student Marks

let englishMarks = 80;
let mathematicsMarks = 90;
let computerMarks = 85;

let totalMarks = englishMarks + mathematicsMarks + computerMarks;

console.log("\n===== STUDENT RESULT =====");
console.log("English:", englishMarks);
console.log("Mathematics:", mathematicsMarks);
console.log("Computer:", computerMarks);
console.log("Total Marks:", totalMarks);


// Program 6: Shopping Bill

const productName = "Keyboard";
const productPrice = 1500;
let quantity = 2;

let totalPrice = productPrice * quantity;

console.log("\n===== SHOPPING BILL =====");
console.log("Product:", productName);
console.log("Price:", productPrice);
console.log("Quantity:", quantity);
console.log("Total Amount:", totalPrice);


// Program 7: Bank Account Simulation

let balance = 10000;

const initialBalance = balance;
const depositAmount = 2500;
const withdrawalAmount = 1500;

balance = balance + depositAmount;
balance = balance - withdrawalAmount;

console.log("\n===== BANK ACCOUNT =====");
console.log("Initial Balance:", initialBalance);
console.log("Deposited Amount:", depositAmount);
console.log("Withdrawn Amount:", withdrawalAmount);
console.log("Final Balance:", balance);


// ==========================================
// End of Day 002
// ==========================================
