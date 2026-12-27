// callback  = a function that is passed as an argument
//             to another function

//             used to handle asynchronous opearatons:
//              1. Reading a file
//              2. Network request
//              3. Interacting with database

//              "hey, when you're done, call this next"

// function hello(callback){
//     console.log("Hello!");
//     callback();
// }

// function goodBye(){
//     console.log("GoodBYEE!");
// }

// hello(goodBye);


// function hello(callback){
//     console.log("Hello!");
//     callback();
// }

// function wait (){
//     console.log("Wait...")
// }
// function leave (){
//     console.log("leave!")
// }

// function goodBye(){
//     console.log("GoodBYEE!");
// }

// hello(goodBye);
// hello(leave);
// hello(wait);

function sum(callback, x, y){
    let result  = x + y;
    callback(result);
}

function displayConsole(result){
    console.log(result);
}

function displayPage (result){
    document.getElementById("myH1").textContent = result;
}

sum(displayPage, 1 ,6);