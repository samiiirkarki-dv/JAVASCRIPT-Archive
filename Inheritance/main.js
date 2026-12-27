// inheritance = allows a new class to inherit properties and methods
//               from an existing class (parent -> child)
//               helps with code resuablility

class Animal {
  alive = true;

  eat() {
    console.log(`This ${this.name} is eating`);
  }

  sleep() {
    console.log(`This ${this.name} is sleeping`);
  }
}

class Rabbit extends Animal {
  name = "Rabbit";
  run(){
    console.log(`This ${this.name} cannot run fast`);
  }
}

class Fish extends Animal {
  name = "Fish";
}

class Hawk extends Animal {
  name = "Hawk";
}

const rabbit = new Rabbit();
const fish = new Fish();
const hawk = new Hawk();
//  rabbit.alive = false;

console.log(rabbit.alive);
rabbit.eat();
rabbit.sleep();
rabbit.run();

hawk.alive = false;
fish.eat();
fish.sleep();
console.log(hawk.alive);

fish.alive = false;
fish.eat();
fish.sleep();
console.log(fish.alive);

class Purchase {
  isPurchased = true;

  animal1() {
    console.log(`Name: ${this.name}`);
    console.log(`Quantity: ${this.quantity}`);
  }
}

class Goat extends Purchase{
    name = "Goat";
    quantity = 2;
     limit1(){
        console.log(`This ${this.name} is found everywhere`);
    }
}

class Buffallo extends Purchase{
    name = "Buffalo";
    quantity = 1;
    isPurchased = false;
    limit2(){
        console.log(`This ${this.name} is only one`);
    }
}

const goat = new Goat();
const buffalo = new Buffallo();



goat.animal1(); 
console.log(goat.isPurchased); // do not use the child fuction to others like the limit one can only used in goat not on buffallo
goat.limit1();



buffalo.animal1();  
console.log(buffalo.isPurchased);
buffalo.limit2();
