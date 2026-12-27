// destructuring = extract values from arrays and objects,
//                 then assign them to variable in a convenient way
//                 [] = to perform array destrcturing
//                 {} = to perform object destrcturing
//                  5 examples

// EXAMPLE 1

let a = 1;
let b = 2;

[a, b] = [b, a];
console.log(a); //  the left is destructuring and the right side is array
console.log(b);

let name = "samir";
let caste = "karki";
[name, caste] = [name, caste]; // so the right side runs first so name = samir and caste  = karki
console.log(name);
console.log(caste);

// EXAMPLE 2

const colors = ["red", "green", "blue", "white", "black"];
[colors[0], colors[4]] = [colors[4], colors[0]];
console.log(colors); // the index 0 element means the red will at the index 4 and replace black with red and black will
//                       index 0 and swap red.

const names = ["samir", "kushal", "ayush", "aadi"];

[names[0], names[1], names[2], names[3]] = [
  names[3],
  names[2],
  names[1],
  names[0],
];

console.log(names);

// Example - 3

// ASSIGN ARRAY ELEMENTS TO VARIABLES

const Person = ["Rabi", "Kushal", "Niroj", "Bhojraj", "samir", "Mote"];

const [first, second, third, ...remaing] = Person;

console.log(first);
console.log(second);
console.log(third);
console.log(remaing);

// EXAMPLE - 4
// EXTRACT VALUES FROM OBJECTS

// const person1 = {
//     firstName: "samir",
//     lastName: "karki",
//     age: 20,

// }

// const{firstName, lastName, age, job = "Unemployed"} = person1;
// console.log(firstName);
// console.log(lastName);
// console.log(age);
// console.log(job);

const person2 = {
  firstName: "steph",
  lastName: "curry",
  age: 36,
  job: "Basketball player",
};

const { firstName, lastName, age, job = "Unemployed" } = person2;
console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);

const person3 = {
  age1: 12,
};

const { name1 = "samir", caste1 = "karki", age1 } = person3;

console.log(name1);
console.log(caste1);
console.log(age1);

const person4 = {};

const { name2 = "lebron", caste2 = "james" } = person4;

console.log(name2);
console.log(caste2);

//EXAMPLE 5
// DESTRUCTURING IN FUNCTION PARAMENTERS

const person1 = {
  firstName: "samir",
  lastName: "karki",
  age: 20,
//   job: "Chef",
};

function displayPerson({ firstName, lastName, age, job="Unemployed" }) {
  console.log(`name: ${firstName} ${lastName}`);
  console.log(`age: ${age}`);
  console.log(`Job: ${job}`);
}

displayPerson(person1);
