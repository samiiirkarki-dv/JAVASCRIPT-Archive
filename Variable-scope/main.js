// variable scope = Where a variable is recognized 
//                   and accessible (local vs global)



// LOCAL VARIBALE SCOPE
// function function1 () {
// let x = 1;
// console.log(x);
// }

// function1();
// function2();

// function function2 () {
//     let x = 2;
// console.log(x);
// }


// GLOBAL VARIABLE SCOPE

let x = 3;

function function1(){
    console.log(x);
}

function function2(){
    console.log(x);
}

function1();
function2();