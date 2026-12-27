// const = a variable that can't be changed.

const PI = 3.14159;
 let radius;
 let circumference;

document.getElementById("btn").onclick = function () {
    radius = document.getElementById("inp").value;
    radius = Number(radius);
    circumference = 2 * PI * radius;
    document.getElementById("h3").textContent = circumference + "cm";
}