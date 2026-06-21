// Variables

const userName = 'Favour Chukwudum';
const age = 18;
const school = 'Nnamdi Azikiwe University';

console.log(userName);
console.log(age);
console.log(school);

// Data Types

let studentName;
let score;
let isPrsent;

studentName = 'Favour';
score = 80;
isPrsent = true;

console.log(studentName);
console.log(score);
console.log(isPrsent);

// Operators

let price = 5000;
let quantity = 5;

// Addition
let add = price + quantity;
console.log(add);

//Subtract

let subtract = price - quantity;
console.log(subtract);

// Multiply

let multiply = price * quantity;
console.log(multiply);

// Division

let divide = price / quantity;
console.log(divide);

// Strings & Template Literals

let firstName = 'David';
let lastName = 'Peter';
let userage = 20;

console.log(
  `My name is ${firstName} ${lastName} and I am ${userage} years old`
);

// Conditional Statements

let studentGrade = Number(prompt('What is your grade?'));

if (studentGrade >= 70) {
  console.log("Excellent");
} else if (studentGrade >= 50 && studentGrade < 70) {
  console.log("Pass");
} else {
  console.log("Fail");
}

// Loops

for (let i = 0; i <= 20; i++) {
  console.log(i);
}
