// forEach = method used to iterate over the elemnets
//          of an array and aaply a specified function (callback)
//          to each element
//         array.forEach(callback)

// let numbers  = [1, 2, 3, 4, 5];

// function display (element) {
// console.log(element)
// }
// numbers.forEach(display);

// let numbers = [1, 2, 3, 4, 5];

// function double(element, index, array){
//     array[index] = element * 2;
// }

// function triple(element, index, array){
//     array[index] = element * 3;
// }

// function square(element, index, array){
//     array[index] = Math.pow(element, 2)
// }

// function cube(element, index, array){
//     array[index] = Math.pow(element, 3)
// }

// function display(element){
//     console.log(element);
// }

// numbers.forEach(cube);
// numbers.forEach(display);

// let fruits = ["apple", "banana", "orange"];
// let fruits = ["APPLE", "ORANGE", "BANANA"];

// fruits.forEach(lowerCase);
fruits.forEach(small);
// fruits.forEach(upperCase);
fruits.forEach(display);

function display(element) {
  console.log(element);
}

function lowerCase (element, index, array){
   array[index] = element.toLowerCase();
    }

    
function upperCase(element, index, array) {
  array[index] = element.toUpperCase();
}

function capatilize (element, index ,array){
    array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

function small (element, index ,array){
    array[index] = element.charAt(0).toLowerCase() + element.slice(1);
}

