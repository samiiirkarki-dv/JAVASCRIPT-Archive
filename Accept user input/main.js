//How to accept user input





// 1. EASY WAY = window prompt
// let username;

// username = window.prompt("What's your name?");
// console.log(username);


// 2. PROFESSIONAL WAY = HTML textbox



// let username;
// document.getElementById("btn").onclick = function () {
//     username = document.getElementById("inp").value;
//    document.getElementById("h1").textContent = `Hello ${username}`;
// }

let username;
document.getElementById("btn").onclick = function () {
    username = document.getElementById("inp").value;
    document.getElementById("h1").textContent = `Hello ${username}`;
}