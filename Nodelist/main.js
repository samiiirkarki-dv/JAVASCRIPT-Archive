// NodeList = Static collection of HTML elements by (id, child, element)
//            can be created by using quarySelectorAll()
//            similar to an array, but no (map, filter, reducce)
//            NodeList won't update to automatically reflect changes

// let buttons = document.querySelectorAll(".myBtns");

//ADD HTML/CSS PROPERTIES

// buttons.forEach(button => {
//     button.style.backgroundColor = "green";
//     button.textContent += "🤠";
// })




// buttons.forEach(button => {
//     button.addEventListener("click", event => {
//         button.style.backgroundColor = "tomato";
//     })
// })

// MOUSEOVER / MOUSEOUT event listener

// buttons.forEach(button => {
//     button.addEventListener("mouseover", event => {
//         button.style.backgroundColor = "hsl(205, 100%, 40%)";
//     })
// })

// buttons.forEach(button => {
//     button.addEventListener("mouseout", event => {
//         button.style.backgroundColor = "hsl(205, 100%, 60%)";
//     })
// })


// const newBtn = document.createElement("button"); //STEP 1
// newBtn.textContent = "Button 5"; // STEP 2
// newBtn.classList = "myBtns";
// document.body.appendChild(newBtn); // step 3

// buttons = document.querySelectorAll(".myBtns");
// console.log(buttons);

let buttons = document.querySelectorAll(".myBtns");

// REMOVE AN ELEMENT

buttons.forEach(button => {
button.addEventListener("click", event => {
    button.remove();
    buttons = document.querySelectorAll(".myBtns");
    console.log(buttons);
})
});