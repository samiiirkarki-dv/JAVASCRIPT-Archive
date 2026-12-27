// getters = special method that makes a property readable
// setters = special method that makes a property writeable

// variable and modify a value when reading/writting a property

// class Rectangle {
//   constructor(height, width) {
//     this.height = height;
//     this.width = width;
//   }

//   set height(newHeight) {
//     if (newHeight > 0) {
//       this._height = newHeight;
//     } else {
//       console.error("Height must be positive");
//     }
//   }

//   set width(newWidth) {
//     if (newWidth > 0) {
//       this._width = newWidth;
//     } else {
//       console.error("Width must be positive");
//     }
//   }

//   get height() {
//     return `${this._height.toFixed(1)}cm`;
//   }

//   get width() {
//     return `${this._width.toFixed(1)}cm`;
//   }

//   get area() {
//     return `${this._height * this._width}cm`;
//   }

//   get divide() {
//     return `${this._height / this._width.toFixed(1)}cm`;
//   }
// }

// const rectangle = new Rectangle(6, 3);

// // rectangle.height = 10;  // also can be chaged later (get values)
// // rectangle.width = 15;

// console.log(rectangle.height);
// console.log(rectangle.width);
// console.log(rectangle.area);
// console.log(rectangle.divide);

class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName    ;
    this.age = age;
  }

  set firstName(newFirstName){
    if(typeof newFirstName === "string" && newFirstName.length > 0){
        this._firstName = newFirstName;
    } else {
     console.error("First name must be a non-empty string");
    }
  }

    set lastName(newLastName){
    if(typeof newLastName === "string" && newLastName.length > 0){
        this._lastName = newLastName;
    } else {
     console.error("Last name must be a non-empty string");
    }
  }

  set age(newAge){
    if(typeof newAge === "number" && newAge >= 0){
        this._age = newAge;
    } else {
     console.error("Age must be a non-negative number");
    }
  }


  get firstName(){
    return this._firstName;
  }

   get lastName(){
    return this._lastName;
  }

   get age(){
    return this._age;
  }

   get fullName(){
    return this._firstName + " " + this._lastName;
  }
}

const person = new Person("samir", "karki", 17);
console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);
console.log(person.fullName);