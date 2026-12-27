// element selector = Methods used to target and manipulate HTML elements
//                    They allow you to select one or multiple HTML elements
//                    from the DOM (Document object Model)

// 1. document.getELementBUyId()         // ELEMENT OR NULL
// 2. document.getElementByClassName()   // HTML COLLECTION
// 3. document.getElementByTagName()     // HTML COLLECTION
// 4. document.quarySelector()           // ELEMENT OR NULL
// 5. document.quarySelectorAll()        // NODELIST

//  1.
// const headmsg = document.getElementById("heading");
// headmsg.style.backgroundColor = "yellow";
// headmsg.style.textAlign = "center";
// // console.log(headmsg);

// // 2.
// const frts = document.getElementsByClassName("fruits");
// console.log(frts);
// frts[0].style.backgroundColor = "rgba(57, 105, 57, 1)";
// frts[0].style.color = "white";
// frts[1].style.backgroundColor = "red";
// frts[1].style.color = "white";
// frts[2].style.backgroundColor = "blue";
// frts[2].style.color = "white";

// for(let frt of frts){
//     frt.style.backgroundColor = "green";
//         frt.style.color = "white";

// }

// Array.from(frts).forEach(frts => {
//     frts.style.backgroundColor = "green";
//         frts.style.color = "white ";

// });

// Array.from(frts).forEach((frts) => {
//   frts.style.backgroundColor = "green";
//   frts.style.color = "white";
// });

// 3.

// const h4Element = document.getElementsByTagName("h4");

// h4Element[0].style.backgroundColor = "blue";
// for (let H4 of h4Element) {
//   H4.style.backgroundColor = "blue";
//   H4.style.color = "white";
// }

// Array.from(h4Element).forEach((h4Element) => {
//   h4Element.style.backgroundColor = "green";
//   h4Element.style.color = "white";
// });

// h4Element[1].style.backgroundColor = "grey";

// const liElements = document.getElementsByTagName("li");

// liElements[0].style.backgroundColor = "black";
// liElements[0].style.color = "white";

// for (let LI of liElements) {
//   LI.style.backgroundColor = "red";
//   LI.style.color = "white";
// }

// Array.from(liElements).forEach((liElements) => {
//     liElements.style.backgroundColor = "red";
//     liElements.style.color = "white";
// });

// 4.

// const element = document.querySelector(".fruits");  // style the first html
// element.style.backgroundColor = "skyBlue";

// 5.

// const fruit = document.querySelectorAll(".fruits");
// fruit[0].style.backgroundColor = "skyBlue";

// const vegetable = document.querySelectorAll("li");
// vegetable[2].style.backgroundColor = "pink";



// const ul = document.querySelectorAll("ul");
// ul[0].style.backgroundColor = "red";

// const h4 = document.querySelectorAll("h4");
// h4[0].style.backgroundColor = "pink";
// h4[1].style.backgroundColor = "green";


const vegetable = document.querySelectorAll("li");
// vegetable[1].style.backgroundColor = "pink";

for( let vege of vegetable){
   vege.style.backgroundColor = "green";
}


