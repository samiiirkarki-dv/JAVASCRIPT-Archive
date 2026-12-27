// DOM Navigation = the process of navigating through the structure
//                  of an HTML document using Javascript

// .firstElementChild
// .lastElementChild
//  .nextElementSibling
//  .previousElementSibling
//  .parentElement
//  . children

//--------.firstElementChild----//

// const element = document.getElementById("fruits");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "yellow";

// const element = document.getElementById("vegetables");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "yellow";

// const element = document.getElementById("desserts");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "yellow";

// const UlElements = document.querySelectorAll("ul");

// UlElements.forEach(UlElements => {
//     const firstChild = UlElements.firstElementChild;
//     firstChild.style.backgroundColor = "yellow";
// });

//-----.lastChildElement--//

// const element = document.getElementById("fruits");
// const lastChild = element.lastElementChild;
// lastChild.style.backgroundColor = "green";


// const UlElements = document.querySelectorAll("ul");

// UlElements.forEach(UlElements => {
//     const lastChild = UlElements.lastElementChild;
//     lastChild.style.backgroundColor = "green";
// })

//-------.nextElementSibling---//

// const element = document.getElementById("apple"); //  target the next element like the same it has nextELementSubling
// const nextElement = element.nextElementSibling;
// nextElement.style.backgroundColor = "blue";



// const element = document.getElementById("fruits"); 
// const nextElement = element.nextElementSibling;
// nextElement.style.backgroundColor = "blue";

//------ .previousElementSibling--//

// const element = document.getElementById("orange");     
// // const previousElement = element.previousElementSibling;  //  target the previous element like the same it has .previousElementSibling
// // previousElement.style.backgroundColor = "grey";


// const element = document.getElementById("vegetables");     
// const previousElement = element.previousElementSibling; 
// previousElement.style.backgroundColor = "grey";


//----parentElement---//
// const element = document.getElementById("apple");  // target the parent elemet like the parent elemnet of apple is fruits
// const parentElemt = element.parentElement;
// parentElemt.style.backgroundColor = "pink";



//-----children----//
const element = document.getElementById("fruits");  //target the childen elements of parent fruits
const child = element.children;

// Array.from(child).forEach(child => {
//     child.style.backgroundColor = "grey";
// })


 child[1].style.backgroundColor = "grey"; // target the child at index 1 of the parent fruits