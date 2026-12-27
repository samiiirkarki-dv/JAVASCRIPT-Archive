// Constructors = special method for defining the 
//                properties and method of objects

function car(make, model, year, color){
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color
    this.drive = function(){console.log(`you drive the ${this.model}`)},
    this.brand = () => {console.log(`you chose ${this.make}`)}
}

function list(a, b, c, d){
    this.a = a;
    this.b = b;
    this.c = c,
    this.d = d
}

const list1 = new list("a", "b", "c" , "d");
console.log(list1);

const car1 = new car("Tesla", "cyberTruck", 2026, "Grey");
const car2 = new car("Ferrari", "LA-ferrari", 2027, "Red");

console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);

console.log(car2.make);
console.log(car2.model);
console.log(car2.year);
console.log(car2.color);

car1.drive();
car1.brand();
