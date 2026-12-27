// eventListener = Listen for specific events to create interactive web pages
//                 events clic, mouseover, mouseout
//                 .addEventListener(event, callback)


const myBox = document.getElementById("myBox");


// function changeColor(event){
//     // event.target.style.backgroundColor = "tomato";
//     // event.target.textContent = "OUUCH! 😬"
// }

// myBox.addEventListener("click", changeColor);

myBox.addEventListener("click", function(event){
 myBox.style.backgroundColor = "tomato";
 event.target.textContent = "OUUCH! 😬"
});

myBox.addEventListener("click", event => {
    myBox.style.backgroundColor = "tomato";
  myBox.textContent = "OUUCH! 😬"
});

myBox.addEventListener("mouseover", event => {
     myBox.style.backgroundColor = "yellow";
  myBox.textContent = "Don't touch me! 😲";
 
})

myBox.addEventListener("mouseout", event => {
     myBox.style.backgroundColor = "lightGreen";
  myBox.textContent = "Click Me 😄";
 
})


const btn = document.getElementById("btn");


btn.addEventListener("click", event => {
    btn.style.backgroundColor = "tomato";
    btn.textContent = "OUUCH!";
})

btn.addEventListener("mouseover", event => {
    btn.style.backgroundColor = "green";
   btn.textContent = "get lost!";
})

btn.addEventListener("mouseout", event => {
    btn.style.backgroundColor = "lightGreen";
    btn.textContent = "good job!";
})