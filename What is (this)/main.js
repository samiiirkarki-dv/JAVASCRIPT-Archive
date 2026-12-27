// this  = refrence to the object where THIS is used 
//         (the object depends on the immediate context)
//          person.name = this.name

const person1 = {
    name: "samir",
    favFood: "momo",
    sayHello: function(){console.log(`Hi! I am ${this.name}`)},
    eat: function(){console.log(`${this.name} is eating ${this.favFood}`)}
}

const person2= {
    name: "steph",
    favFood: "tacos",
    sayHello: function(){console.log(`Hi! I am ${this.name}`)},
    eat:() => {console.log(`${this.name} is eating ${this.favFood}`)} 
        //  eat:() => {console.log(`${person2.name} is eating ${person2.favFood}`)} 
// THIS doesn't work in aroow function
}

person1.sayHello();
person2.eat();
