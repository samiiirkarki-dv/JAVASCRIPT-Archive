// terenary operayor = a shortcut to if{} and else{} statements
//                    helps to assign a variable based on a condition
//                   condition ? codeIfTrue : codeIfFalse;

// let age = 21;
// let message = age >=18 ? "You are an adult" : "You are a minor" // shortcut of if and if else stmts
// console.log(message);

// let time = 13;
// let greeting = time < 12 ? "Good mornimg" : "Good afternoon";
// console.log(greeting);

// let isStudent = true;
// let message = isStudent ? "You are an student" : "You are not an student";
// console.log(message);

// let purchaseAmount = 125;
// let discount = purchaseAmount >= 100 ? 10 : 0;
// console.log(`Your total is $${purchaseAmount- purchaseAmount * (discount/100)}`);

// SWITCHES

let testScore = 85;
let letterGrade;

switch(true){
    case testScore >= 90:
    letterGrade = "A"
    break;

    case testScore >= 80:
        letterGrade = "B";
        break;

        case testScore >= 70:
        letterGrade = "C";
        break;

        case testScore >= 60:
            letterGrade = "D";
            break;

            default:
                letterGrade = "F";
}

console.log(letterGrade);

