// Random Number Generator

//  let randomNum = Math.floor(Math.random() * 6) + 2;  // math.floor removes the random decimal numbers.
//  console.log(randomNum);                             // the + 2 help where the random numbers generate from.

// let randomNum = Math.floor(Math.random() * 100) + 1;  // this means number generates from 1 to 100.
// console.log(randomNum);

// PRACTICAL EXAMPLE

// const button = document.getElementById("btn");
// const label = document.getElementById("lab");
// const min = 1;
// const max = 6;

// let randomNum;

// button.onclick = function () {
//    randomNum = Math.floor(Math.random() * max) + min;
//    label.textContent = randomNum;

// }

const button = document.getElementById("btn");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");
let min = 1;
let max = 6;
let randomNum1;
let randomNum2;
let randomNum3;

button.onclick = function () {
  randomNum1 = Math.floor(Math.random() * max) + min;
  randomNum2 = Math.floor(Math.random() * max) + min;
  randomNum3 = Math.floor(Math.random() * max) + min;
  label1.textContent = randomNum1;
    label2.textContent = randomNum2;
  label3.textContent = randomNum3;

};
