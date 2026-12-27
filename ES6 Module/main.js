// ES6 Module = An external file that contains resuable code
//               that can be imported into other Javascript files.
//              Write resuable code for many different apps.
//              Can contain variables, classes, functions ... and more 
//              Introduced as part of ECMASscript 2015 upadte

import { PI, getCircumference, getArea, getVolume } from "./mathUtils.js";

console.log(PI);
const circumference = getCircumference(10);

console.log(`${circumference}cm`);

const  Area = getArea(2);
console.log(`${Area.toFixed()}cm`);