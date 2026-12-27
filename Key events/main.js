// eventListener = listen for specific evnets to create interactive web pages
//                 events: keydown, keyup
//                 document.addEvenListener(event, callback);

// document.addEventListener("keydown", event => {
//     console.log(`key dowm = ${event.key}`)
// });

// document.addEventListener("keyup", event => {
//     console.log(`key up = ${event.key}`);
// })

// document.addEventListener("keydown", event => {
//     myBox.textContent = "😲";
//     myBox.style.backgroundColor = "tomato";
// })

// document.addEventListener("keyup", event => {
//     myBox.textContent = "😀";
//     myBox.style.backgroundColor = "lightBlue";
// })

// const myBox = document.getElementById("myBox");
// const moveAmout = 10;
// let x = 0;
// let y = 0;

// document.addEventListener("keydown", event => {

//   if (event.key.startsWith("Arrow")) {

//     switch (event.key) {
//       case "ArrowUp":
//         y -= moveAmout;
//         break;

//       case "ArrowDown":
//         y += moveAmout;
//         break;

//       case "ArrowLeft":
//         x -= moveAmout;
//         break;

//       case "ArrowRight":
//         x += moveAmout;
//         break;
//     }
//     myBox.style.top = `${y}px`;
//     myBox.style.left = `${x}px`;
//   }
// });


const myBox = document.getElementById("myBox");

document.addEventListener("keydown", event => {
  myBox.textContent = "😲";
  myBox.style.backgroundColor = "tomato";
})

document.addEventListener("keyup", event => {
  myBox.textContent = "😀";
  myBox.style.backgroundColor = "lightBlue";
})

const moveAmout = 50;
let x = 0;
let y = 0;

document.addEventListener("keydown", event => {


  if(event.key.startsWith("Arrow")){

    event.preventDefault(); 
    
    switch(event.key){
      case "ArrowUp":
        y -= moveAmout;
        break;

        case "ArrowDown":
          y += moveAmout;
          break;

          case "ArrowLeft":
            x -= moveAmout;
            break;

            case "ArrowRight":
              x += moveAmout;
              break;
              
    }
    myBox.style.top = `${y}px`;
    myBox.style.left = `${x}px`;
  };

});