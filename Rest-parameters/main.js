// reset parameter = (...rest) allow a function work with a variable
//                 number of arguments by bundling them into an array

//                  spread = expand an array into seperate elements
//                  rest = bundles seperate elements into an array

// function openFridge(...foods){
//     console.log(...foods);
// }

// const food1 = "pizza";
// const food2 = "hamburger";
// const food3 = "hotdog";
// const food4 = "sushi";
// const food5 = "ramen";

// openFridge(food1, food2, food3, food4, food5);

// function sum(...numbers){
//     let result = 0;
//     for(let number of numbers){
//         result += number;
//     }
//     return result;
// }

// const total = sum(1, 2, 4);
// console.log(`you total is $${total}`);

function combineStrings(...strings) {
    return strings.join(" ");
}

const fullName = combineStrings("Mr.", "samir", "karki");
console.log(fullName);