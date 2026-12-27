// sort() = methods used to sort elements of an arry in place.
//          sorts elements as strings in lexicographic order, not alphabetical
//          lexicographic = (alphabet + numbers  + symbols) as strings

// let fruits  = ["apple", "orange", "grapes", "mango"];
// fruits.sort(); // when sorting we treat elemnts as strings
// console.log(fruits);



// let numbers = [1, 3, 5, 6, 2, 8, 7, 9, 4, 10];
// numbers.sort((a, b) => a - b); // means in order 1 t0 10

// console.log(numbers);

const people = [{name: "samir", age: 23, gpa: 3.88},
                {name: "kushal", age: 26, gpa: 3.91},
                {name: "niroj", age: 20, gpa: 4},
                {name: "rabi", age: 22, gpa: 3.35}
]

people.sort((a, b) => a.age - b.age);  // lines up ages as on the order  and also can be reversed
console.log(people);

people.sort((a, b) => a.gpa - b.gpa); // for numbers
console.log(people);



people.sort((a, b) => a.name.localeCompare(b.name)); // for names
console.log(people);


