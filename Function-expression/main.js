// function declaration = define a reuseable block of code
//                        that provides a specific task

// functional expression = a way to define functions as 
//                         values or variables

const hello = function(){
    console.log("Hello");
}
setTimeout(hello, 3000); // runs after 3 sec or 3000 = 3s


// let samir = function(){
//     console.log("HEY SAMIR");
// }

// samir();


setTimeout(function(){
console.log("Hello samir!");
}, 2000)


const numbers = [1, 2, 3, 4, 5, 6];
const squares = numbers.map(function(element){
    return Math.pow(element, 2);
})

console.log(squares);


const cubes = numbers.map(function(element){
    return Math.pow(element, 3);
})

console.log(cubes);


const evenNums = numbers.filter(function(element){
    return element % 2 === 0;
})

console.log(evenNums);

const oddNums = numbers.filter(function(element){
    return element % 2 !== 0;
})

console.log(oddNums);

const total = numbers.reduce(function(accumulator, element){
    return accumulator + element;
})

console.log(total);