// Error = An object that is created to represent a proble that occurs
//           Occur often width user input or establishing a connection

// try {...} = Enclose code that might potentially cause an error
// catch { } = Catch and handle any thrown Errors from try {..}
// finally { } = (optional) Always executes. Used mostly for clean up ex. close files, close connections, release resources



// try{
// // console.log(x);
// console.log("Hello!");
// // NETWORK ERRORS
// // PROMISE ERRORS
// // SECURITY ERRORS
// }
// catch(error){
//     console.error(error);
// }
// finally{
//     // CLOSE FILES
//     // CLOSE CONNECTIONS
//     // RELEASE RESOURCES
//     console.log("This is always executes");
// }


// console.log("you have reached the end!");


try{
    const divident = Number(window.prompt("Enter a divident: "));
    const divisor = Number(window.prompt("Enter a divisor: "));

    if(divisor == 0){
        throw new Error("You can't divide by Zero!");
    }

    if(isNaN(divident) || isNaN(divisor)){
        throw new Error("Values must be a number");
    }

    const result = divident / divisor;
    console.log(result);
}

catch(error){
    console.error(error);
}

console.log("You have reached the end!");