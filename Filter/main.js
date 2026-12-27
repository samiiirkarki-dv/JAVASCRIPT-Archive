// .filter() = creates a new array by filtering out elements

// let numbers = [1, 2, 3, 4, 5, 6, 7];
// let even = numbers.filter(isEven);
// let odd = numbers.filter(isOdd);

// console.log(even);

// function isEven(elements){
//     return elements % 2 === 0;
// }

// function isOdd(elements){
//     return elements % 2 !== 0;
// }

// const ages = [16, 17, 18, 18, 19, 20, 60]
// const adult = ages.filter(isAdult);
// const children = ages.filter(isChildren);
// const old = ages.filter(isOld);
// console.log(old);


// function isAdult(element){
//     return element >= 18;
// }

// function isChildren(element){
//     return element < 18;
// }

// function isOld(element){
//     return element > 30;
// }

const words = ["apple", "baanana", "mango", "Kiwi", "Guava", "pomegranate"];
const short = words.filter(isShort);
const long = words.filter(isLong);


console.log(short);
console.log(long);

function isShort(element){
    return element.length <= 6;
}


function isLong(element){
    return element.length >= 6;
}


