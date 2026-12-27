// closures = A function defined inside of another function,
//              the linear function has access to the variables
//              and scope pf the outer function
//              Allow for private variables and state maintenance
//              used frequently in JS frameWorks: Rect, Vue, Angular

// function outer(){

//     let message = "Hello";

//     function innner(){
//         console.log(message);
//     }

//     innner();
// }

// outer();

// function createCount(){
//     let count = 0;

//     function increment(){
//         count++;
//         console.log(`The count increased to ${count}`);
//     }

//     function getCount(){
//         return count;
//     }

//     return{increment, getCount};
// }

// const counter = createCount();

// counter.increment();
// counter.increment();
// counter.increment();
// counter.increment();

// console.log(`The current count is ${counter.getCount()}`);

// let score = 0;

// function increasePoint(poinst){
//     score += poinst;
//     console.log(`+${poinst}pts`);
// }

// function deccreasePoint(poinst){
//     score += poinst;
//     console.log(`-${poinst}pts`);
// }

// function getPoint(){
//     return score;
// }

// increasePoint(2);
// increasePoint(2);
// deccreasePoint(3);

// console.log(`The current point is ${getPoint()}`);

function createGame() {
  let score = 0;

  function increasePoint(poinst) {
    score += poinst;
    console.log(`+${poinst}pts`);
  }

  function deccreasePoint(poinst) {
    score += poinst;
    console.log(`-${poinst}pts`);
  }

  function getPoint() {
    return score;
  }
    
  return {increasePoint, deccreasePoint, getPoint};
  
}


const game = createGame();
game.increasePoint(2);
game.increasePoint(2);
game.deccreasePoint(3);

  console.log(`The current point is ${game.getPoint()}`);
