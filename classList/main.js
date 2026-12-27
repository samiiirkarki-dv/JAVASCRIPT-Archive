// classList = Element property in Javascript used to interract
//             with an element's list of classes (CSS classes)
//             Allows you to make resuable classes for many elemnets
//             across your webPage

// add()
// remove()
// toggole(Remove if present, Add if not);
// replace(oldClass, newClass)
// contact

// const myBtn = document.getElementById("myBtn");

// // myBtn.classList.add("enabled");
// // myBtn.classList.add("hover");

// myBtn.addEventListener("mouseover", event => {
//   myBtn.classList.add("hover");
// })

// myBtn.addEventListener("mouseout", event => {
//   myBtn.classList.remove("hover");
// })

// const myH1 = document.getElementById("myH1");
// myH1.classList.add("enabled");

// myH1.addEventListener("click", (event) => {
//   if (myH1.classList.contains("disabled")) {
//     myH1.textContent += "🤬";
//   } else {
//     myH1.classList.replace("enabled", "disabled");
//   }
// });

// const myBtn = document.getElementById("myBtn");
// myBtn.classList.add("enabled");

// myBtn.addEventListener("click", (event) => {
//   if (myBtn.classList.contains("disabled")) {
//     myBtn.textContent += "🤬";
//   } else {
//     myBtn.classList.replace("enabled", "disabled");
//   }
// });

let buttons = document.querySelectorAll(".myBtn");

buttons.forEach((button) => {
  button.classList.add("enabled");
});

buttons.forEach((button) => {
  button.addEventListener("mouseover", (event) => {
    button.classList.toggle("hover");
  });
});

buttons.forEach((button) => {
  button.addEventListener("mouseout", (event) => {
    button.classList.toggle("hover");
  });
});

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    if (button.classList.contains("disabled")) {
      button.textContent += "🤬";
    } else {
      button.classList.replace("enabled", "disabled");
    }
  });
});
