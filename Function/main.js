// function = A section of reuseable code.
//            Declare code once, use it whenever you want.
//            call the function to execute that code.

// function happyBirthday(username , age){
//     console.log(`Happy birthday ${username}`);
//     console.log(`You are ${age} years old`);
// }
// happyBirthday("samir karki", 17);
// happyBirthday("steph curry", 36);
// happyBirthday("lebron james", 40);

// function happyBirthday(username , age){
//     console.log(`Happy birthday ${username}`);
//     console.log(`You are ${age} years old`);
// }
// happyBirthday(17, "samir karki"); // as the arrugment changes the function should be changed like username and samir karki not username and 17//
// happyBirthday("steph curry", 36);
// happyBirthday("lebron james", 40);

// function add (x, y){
//     let result = x + y;
//     return result;
// }
// let answer = add(2, 3);
// console.log(answer);

// function add (x, y){
//     let result = x + y;
//     return result;
// }

// console.log(add(2, 3));

//SHORTCUTS

function add(x, y){
    return x + y;
}
function substract(x, y){
    return x - y;
}
function multiply(x, y){
    return x * y;
}

function divide(x, y){
    return x / y;
}

function module(x, y){
    return x % y;
}
// function isEven(number){
    
//     if(number % 2 === 0){
//         return true;
//     } else {
//         return false;
//     }
// }

function isEven(number){
    return number % 2 === 0 ? true : false;
}

// function isValid(email){
// if(email.includes("@")){
//     return true;
// } else {
//     return false;
// }

// }

function isValid(email){
    return email.includes("@") ? true : false;
}

console.log(isValid("samir@gamil.com"));
console.log(isEven(2));
console.log(add(2, 3),);
console.log(substract(2, 3));
console.log(multiply(2, 3));
console.log(divide(2, 3));
console.log(module(2, 3));