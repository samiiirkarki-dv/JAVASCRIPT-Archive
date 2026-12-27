// COUNTER PROGRAM

const decBtn = document.getElementById("decBtn");
const reBtn = document.getElementById("reBtn");
const incBtn = document.getElementById("incBtn");
const label = document.getElementById("lb");

let count = 0;

incBtn.onclick = function () {
count++;
label.textContent = count;
}

decBtn.onclick = function () {
  count--;
  label.textContent = count;
}

reBtn.onclick = function () {
  count = 0;
  label.textContent = count;
}