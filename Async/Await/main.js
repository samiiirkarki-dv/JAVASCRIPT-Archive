// Async/Await = Async = make a function return a promise
//               Await = makes an async function wait for a promise

//               Allows you write asynchoronous code in a synchornous manner
//               Async doesn't have a resolve or reject parameters
//               Everything after Await is p;aced in an event queue


// If one is worng then the the functions stop there.
function walkDog() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

        const dogWalked = true;

        if(dogWalked){
           resolve("You walk the dog!!");
        } else {
            reject("You didn't walk the dog!");
        }
      
    }, 1500);
  });
}

function cleanKitchen() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

        const kitchenCleaned = true;

        if(kitchenCleaned){
          resolve("You clean the kitchen!!");
        } else {
            reject("You didn't clean the kitchen!");
        }
      
    }, 2500);
  });
}

function takeOutTrash(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const trashOut = true;

            if(trashOut){
          resolve("You take out the trash!");
            } else {
                reject("You didn't take the trash out!")
            }
        }, 500)
    })
}

async function doTask(){

    try {
  const walkDogResult = await walkDog();
    console.log(walkDogResult);

    const cleanKitchenResult = await cleanKitchen();
    console.log(cleanKitchenResult);

    const takeOutTrashResult = await takeOutTrash();
    console.log(takeOutTrashResult);

    }

    catch(error){
        console.log(error);
    }
  
    
    
}

doTask();