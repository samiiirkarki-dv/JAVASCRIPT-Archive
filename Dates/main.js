// Date objects = objects that contain values that represent dates and times
//                These date bjects can be changed and formatted

//Date(year, month, day, hour, minute, second, ms)
// const date = new Date(2025, 11, 31, 15, 42, 54, 32);

// console.log(date);


// const date1 = new Date("2024-01-02T15:44:00Z");
// console.log(date1);


// const date = new Date()

// const year = date.getFullYear();
// const month = date.getMonth();
// const hour = date.getHours();
// const min = date.getMinutes();
// const sec = date.getSeconds();
// const milSec = date.getMilliseconds();
// const day = date.getDay();

// console.log(year);
// console.log(month);
// console.log(hour);
// console.log(min);
// console.log(sec);
// console.log(milSec);
// console.log(day);


//setting a date

// const date = new Date();

// date.setFullYear(2009);
// date.setMonth(2);
// date.setDate(31);
// date.setHours(16);
// date.setMinutes(25);
// date.setSeconds(30);

// console.log(date);


const date1 = new Date("2025-12-31");
const date2 = new Date("2026-01-01");

if(date2 > date1){
    console.log("HAPPY NEW YEAR!");
} else {
    console.log("It's 2025!")
}







