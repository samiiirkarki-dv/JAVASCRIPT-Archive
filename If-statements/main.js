// IF STATEMENTS = if a condition is true, excute some codes
 //                       if not, do somethings else

                    
// let age = 25;

// if(age >= 18) {
//    console.log("You are passed");
// } else {
//     console.log("You are fail.")
// }

// let time = 9;

// if (time < 12) {
// console.log("Good Morning!");
// } else {
//     console.log("Good Afternoon!")
// }

// let isStudent = true;

// if(isStudent) {
// console.log("You are a student");
// } else {
//     console.log("You are not a student");
// }

// let age = 25;
// let hasLicence = true;

// if(age >= 18) {
//     console.log("You are old enough to drive.")

//     if(hasLicence) {
// console.log("You have licence!")
//     }
//     else {
//         console.log("You do not have licenece yet!")
//     }
// } else {
//     console.log("You must be 18+ to drive.")
// }




const input = document.getElementById("inp");
const button = document.getElementById("btn");
const paragraph = document.getElementById("paragraph");

let age;

button.onclick = function() {
    age = input.value;
    age = Number(age);

    if (age >= 100){
   paragraph.textContent = `You are TOO OLD to enter this site.`
}
 else if (age == 0) {
paragraph.textContent = `You can't enter this site because you are just born.`
} 
 else if (age >= 18) {
    paragraph.textContent = `You are old enought to enter this site`
 } else if (age < 0) {
paragraph.textContent  = `Your age can't be below 0`
} else {
paragraph.textContent = `You must be 18+ to enter this site.`
}

}

