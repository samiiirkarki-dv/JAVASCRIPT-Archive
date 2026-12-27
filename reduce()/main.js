// .reduce() = reduce the elements of an array 
//           to a single value

// const prices = [5, 30, 10, 25, 15, 20];
// const total = prices.reduce(sum);

// console.log(`$${total.toFixed(2)}`);


// function sum(accumulator, element){
//     return accumulator +  element;
// }

const grades = [20, 30, 40, 50, 60];
const tgrades = grades.reduce(sums);
const lessg = grades.reduce(less);

console.log(tgrades);
console.log(lessg);

function sums(accumulator, element){
    return Math.max(accumulator, element);
}

function less(accumulator, element){
    return Math.min(accumulator, element);
}