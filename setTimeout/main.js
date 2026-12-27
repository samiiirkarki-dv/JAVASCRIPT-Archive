// setTimeout() = function in JavaScript that allows you to schedule
//                the execution of a function after an amount of time (milliseconds)
//                Times are approximate (varies based on the workload of the javascript runtime env.)
//                setTimes(callback, delay);


// function sayHello(){
//     window.alert("Hello");
// }

// setTimeout(sayHello, 3000);

// setTimeout(function(){
//     window.alert("Hey man!");
// }, 3000);




// setTimeoit(callback, delay);
// clearTimeout(timeoutId) = can cancel a timeout before it triggers

//  const timeoutId = setTimeout(() => window.alert("Heyy!"), 3000);

//  clearTimeout(timeoutId);



 // ---Example-----

let timeoutId;

 function startTimer(){
    timeoutId =  setTimeout(() => window.alert("Hello boyy!"), 3000); //  when an user click the button after 3s it says "hello boy"
    console.log("STARTED");
 }

function clearTimer(){
    clearTimeout(timeoutId);
    console.log("CLEARED")
}


