// Nested-Objects = objects inside of other objects.
//                  Allows you to represent more complex data structures
//                  Child Ojects is enclosed by a Pareny Objects

//                  Person(Address{}, contactInfo{})
//                  ShoppingCart{keyboard{}, Mouse{}, Monitor}


// const person = {
//     fullName: "samir karki",
//     age: 17,
//     isStudent: true,
//     hobbies: ["web development", "software developer", "Gaming"],
//     address:{
//      street: "12.5 mid highways side",
//      city: "Kathmandu",
//      country: "Nepal"
//     }
// }

// console.log(person.fullName);
// console.log(person.age);
// console.log(person.isStudent);

// console.log(person.hobbies);
// console.log(person.hobbies[2]);

// console.log(person.address);
// console.log(person.address.country);


// for(const property in person.address){
//     console.log(person.address[property]);
// }


class Person {
  constructor(name, age, street, city, country) {
    this.name = name;
    this.age = age;
    this.address = new Address(street, city, country);
  }
}

class Address {
  constructor(street, city, country) {
    this.street = street;
    this.city = city;
    this.country = country;
  }
}

const person1 = new Person(
  "samir",
  30,
  "12.5 mid highways side",
  "Balen city",
  "Nepal"
);

const person2 = new Person(
  "karki",
  30,
  "12.5 mid main side",
  "Dolan city",
  "California"
);

const person3 = new Person(
  "samir",
  30,
  "12.mid left side",
  "Kulman city",
  "Metrocity"
);

console.log(person1);
console.log(person1.name);
console.log(person1.age);
console.log(person1.address.street);
console.log(person1.address.city);
console.log(person1.address.country);

console.log(person2);
console.log(person3);
