// arrow function = a concise way to write function expression 
//                  good for simple functions that you use only once
//                   (parameters) => some code

const hello = (name, work, age) => {console.log(`Hello ${name}`)
                         console.log(`You are a ${work}`)
                         console.log(`you are ${age} years old.`)};

hello("samir", "developer", 17);

setTimeout(function(){
    console.log("Hello!");
}, 3000);

setTimeout(() => console.log("Hello samir"), 2000);

const numbers = [1, 2, 3, 4, 5, 6];

const squares = numbers.map((element) => Math.pow(element, 2));
console.log(squares);

const cubes= numbers.map((element) => Math.pow(element, 3));
console.log(cubes);

const evenNum = numbers.filter((element) => element % 2 === 0);
console.log(evenNum);

const oddNum = numbers.filter((element) => element % 2 !== 0);
console.log(oddNum);

const total = numbers.reduce((samir, karki) => samir + karki);
console.log(total);