// synchronous = Executes line by line consectively in a sequential manner
//               Code that waits for an operation to complete.

// asynchronous = Allows multiple operations to be performed concurrently without waiting
//                Doesn't block the execution flow and allows the program to continue
//                (I/O) operations, network request, fetching data)
//                 Handled with: callbacks, promises, Async/Await
function fun1(callbacks){
  setTimeout(() => {console.log("Task 1");
    callbacks();
  },3000);
}

 function fun2() {
    console.log("Task 2");
    console.log("Task 3");
    console.log("Task 4");
  }

fun1(fun2);