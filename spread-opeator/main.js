// spread opeartor = ... allows an ilterable such as an
//                   array or string to be expanded 
//                    into seperate elements
//                   (unpacks the element)

// let numbers = [1, 2, 3, 4, 5];
// let maximum = Math.max(...numbers); // ... is a spread operator
// let minmun = Math.min(...numbers);
// console.log(maximum);
// console.log(minmun);

// let username = "samir karki";
// let letter = [...username];
//   // seperate each letters
// console.log(letter);

// let username = "samir karki";
// let letter = [...username].join("-"); // add an - betwwen letters

// console.log(letter);


let fruits = ["apple", "orange", "banana"];
let vegetables = ["carrot", "celery", "potatoes"];

let foods = [...fruits,"mango", ...vegetables, "tomatoes"]; // joins two or more arrays and adding more items

console.log(foods);