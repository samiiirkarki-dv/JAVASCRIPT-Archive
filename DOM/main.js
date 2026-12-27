// DOM = DOCUMENT OBJECT MODEL
//       object{} that represents the page you see on the web browser
//       and provides you with an API to interact with it.
//       Web browser constructs the DOM when it loads an HTML document
//       and structures all the elements in a tree-like representation.
//       Javascript can access the DOM to dynamically
//       change the content, structure, and style of a web page.


// document.title = "DOM";
// // document.body.style.backgroundColor = "hsl(0, 0%, 15%)" // changing styles using DOM in Javascript


const username = "samir karki";
const welmsg = document.getElementById("welcome-msg");

welmsg.textContent += username === "" ? `Guest` : username;