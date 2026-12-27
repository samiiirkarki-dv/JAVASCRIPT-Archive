// super = keyword is used in classes to call the constructor or
//         access the properties and methods of a parent (superclass)
//         this = this object
//         super = the parent

class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  move(speed){
    console.log(`This ${this.name} can run at the speed of ${speed}`)
  }

}

class Rabit extends Animal{
    constructor(name, age, runSpeed){
     super(name , age);
     this.runSpeed = runSpeed;
    }
    run(){
        console.log(`This ${this.name} run at ${this.runSpeed}`);
         super.move(this.runSpeed);
    }
}

class Fish extends Animal{
    constructor(name, age, swimSpeed){
     super(name , age);
     this.swimSpeed = swimSpeed;
    }
     swim(){
        console.log(`This ${this.name} swim at ${this.swimSpeed}`);
                 super.move(this.swimSpeed);

    }
}

class Hawk extends Animal{
    constructor(name, age, flySpeed){
     super(name , age);
     this.flySpeed = flySpeed;
    }
     fly(){
        console.log(`This ${this.name} fly at ${this.flySpeed}`);
                super.move(this.flySpeed);

    }

    // fly = () =>  console.log(`This ${this.name} fly at ${this.flySpeed}`);
}

const rabit = new Rabit("Bunny", 2, (6 +"km"));
const fish = new Fish("Goldfish", 1, (3 +"km"));
const hawk = new Hawk("Mosquto", 3, (10 +"km"));

console.log(rabit.name);
console.log(rabit.age);
console.log(rabit.runSpeed);

console.log(fish.name);
console.log(fish.age);
console.log(fish.swimSpeed);

console.log(hawk.name);
console.log(hawk.age);
console.log(hawk.flySpeed);

rabit.run();
fish.swim();
hawk.fly();



