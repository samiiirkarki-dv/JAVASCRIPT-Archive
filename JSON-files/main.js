// JSON = (Javascript object Notation) data-interchanging format
//        Used for exchanging data between a server and a web application
//        JSON files {key:value} OR [value1, value2, value3]

//        JSON.stringify() = convert as JS object to a JSON string.
//        JSON.parse() = converts a JSON string to a JS object

// const jsonNames = `["curry", "lebron", "luka", "paul"]`;
// const jsonPerson = `{"name": "curry","age" : 36,"isEmployed" : true,"hobbies" : ["Basketball", "Golf", "Cooking"]}`;
// const jsonPeople = `[{"name" : "curry","age" : 36,"isEmployed" : true},
//                 { "name" : "lebron", "age" : 41, "isEmployed" : false},
//                 { "name" : "luka","age" : 28,"isEmployed" : true},
//                 { "name" : "paul","age" : 34,"isEmployed" : true}]`;

// const parsedData = JSON.parse(jsonPeople);

// console.log(parsedData);




// const jsonString = JSON.stringify(names);
// const jsonString = JSON.stringify(person);
// const jsonString = JSON.stringify(people);

// console.log(names);
// console.log(jsonString);
// console.log(jsonString);

// fetch("person.json")
// .then(response => response.json())
// .then(value => console.log(value))

// fetch("names.json")
// .then(response => response.json())
// .then(value => console.log(value))

fetch("people.json")
.then(response => response.json())
// .then(values => values.forEach(values => console.log(values.name))) // aslo can be used like values.name || values.age
.then(values => values.forEach(values => console.log(values)))