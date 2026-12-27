// aaray = a variable like structure that can hold 
//         more than 1 value


// let fruits = ["mango", "apple", "banana"];

// console.log(fruits);

// console.log(fruits[1]);

// let fruits = ["mango", "apple", "banana"];

// fruits[1] = "coconut";
// fruits[0] = "guava"
// fruits[2] = "pineaple"

// //  repalce the array with the index 1 of the aaray;
// console.log(fruits);


// let fruits = ["apple", "orange", "banana", "guaava"];

// fruits.push("coconut"); // add another item in the ebn of aarray;
// fruits.pop();  // removes an elemnt from an array;
// fruits.unshift("guava"); // add an new elemnt in the begining of the aaray;
// fruits.shift(); // removes the item from begining of na array;


// console.log(fruits);

// let numofFruits = fruits.length;
// let index = fruits.indexOf("banana");
// console.log(index);
// console.log(numofFruits);

// USING LOOP

// let fruits = ["apple", "orange", "banana", "guaava"];

// for(let i = 0; i < fruits.length; i++){
//     console.log(fruits[i]);
// }

// ENHANCED FOR LOOP

 let fruits = ["apple", "orange", "banana", "guaava"];
//  fruits.sort();  // makes thhe aaray in alphabetic from
fruits.sort().reverse(); // revers the alpahtbetic order
for(let fruit of fruits){
    console.log(fruit);
}