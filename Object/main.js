// Object = A collection of related properties and/or methods
//          can represent real world objects (people, products, places)
//          object = {key:value,
//                     function()}

const person1 = {
  firstName: "samir",
  lastName: "karki",
  age: 17,
  isEmployed: false,
  isSay: function () {
    console.log("Hey everyone!");
  },
  sayHello: () => console.log("Hey boyy!"),
};

const person2 = {
  firstName: "Lebron",
  lastName: "James",
  age: 40,
  isEmployed: true,
  isSay: function () {
    console.log("Hey i am your biggest fan!");
  },
    sayHello: () => console.log("Hey man!"),

};

console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);
console.log(person1.isEmployed);
person1.isSay();
person1.sayHello();

console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);
console.log(person2.isEmployed);
person2.isSay();
person2.sayHello();
