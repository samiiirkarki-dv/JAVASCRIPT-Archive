const fruits = [
  // INDEX
  { name: "apple", color: "red", protein: 2 }, // 0
  { name: "orange", color: "co-orange", protein: 1.3 }, // 1
  { name: "coconut", color: "gray", protein: 2.1 }, // 2
  { name: "mango", color: "red", protein: 101 }, // 3
];

// fruits.push = [{name: "grapes", color: "black", protein: "0.4 gram"}]; // add another array objects to the fruits now its five of them
// fruits.pop(); // removes one array obejct at last is mango
// fruits.splice(1, 2); //  remove the elements of an given index like 1 for orange and 2 for coconut

// console.log(fruits[0].name);  // for the first array object[
// console.log(fruits[0].color);

// console.log(fruits[0].name);  // for the second array object
//  console.log(fruits[1].protein);

// console.log(fruits[2].name);  // for the third array object
// console.log(fruits[2].protein);

// console.log(fruits[3].name);  // for the fourth  array object
// console.log(fruits[3].protein);

// console.log(fruits);

// ------forEach()-----

// fruits.forEach(fruits => console.log(fruits.name));
// fruits.forEach(fruits => console.log(fruits.color));
// fruits.forEach(fruits => console.log(fruits.protein));

//----map()----

// const fruitsNames = fruits.map(fruits => fruits.name);

// -----filter--

// const redFruits = fruits.filter(fruit => fruit.color === "red");
// console.log(redFruits);
// const notredFruits = fruits.filter(fruit => fruit.color !== "red");
// console.log(notredFruits);

// const lowProtein = fruits.filter(fruit => fruit.protein > 100);
const highProtein = fruits.filter((fruit) => fruit.protein >= 100);

console.log(highProtein);

const maxFrut = fruits.reduce((max, fruit) =>
  fruit.protein > max.protein ? fruit : max
);


const minFrut = fruits.reduce((min, fruit) =>
  fruit.protein < min.protein ? fruit : min
);
console.log(maxFrut);