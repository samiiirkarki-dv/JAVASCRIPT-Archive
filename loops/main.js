// While loop = repeat some code WHILE some condition id true

// let username = "samir karki ";

// while(username === ""){
//     console.log(`You din't enter your username`);
// }
//     console.log(`Hello ${username}`);


// let username = "";

// while(username === "" || username === null){
//     username = window.prompt(`Enter your name`);
// }
// console.log(`Hello ${username}`);

let username;

do{ 
    username = window.prompt(`Enter your name`);
}while(username === "" || username === null)

console.log(`Hello ${username}`);