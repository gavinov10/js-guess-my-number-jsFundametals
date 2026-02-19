'use strict';

// let secretNumber = Math.trunc(Math.random() * 20) + 1;// let score = 20;// document.querySelector(`.check`).addEventListener(`click`, function() {//     const guess = Number(document.querySelector(`.guess`).value);//     console.log(guess, typeof guess);//       // when there is no input//     if(!guess) {//         document.querySelector(`.message`).textContent = `No number!🥲`    //       // when player wins//       } else if (guess === secretNumber) {//         document.querySelector(`.message`).textContent = `Correct Number 🥳`;//         document.querySelector(`.number`).textContent = secretNumber;//         document.querySelector(`body`).style.backgroundColor = `#232946`;//         document.querySelector(`.number`).style.width = `30rem`;    //          // // when guess is too high//       } else if (guess > secretNumber) {//       if(score > 1) {//         document.querySelector(`.message`).textContent = `Too high! 📈`//         score --;//         document.querySelector(`.score`).textContent = score;//       } else {//         document.querySelector(`.message`).textContent = `You lost the game :(`//         document.querySelector(`.score`).textContent = 0;//       }        //         // when guess is too low//     } else if (guess < secretNumber) {//       if(score > 1) {//         document.querySelector(`.message`).textContent = `Too low! 📉`//         score --;//         document.querySelector(`.score`).textContent = score;//     } else {//         document.querySelector(`.message`).textContent = `You lost the game :(`//         document.querySelector(`.score`).textContent = 0;//           }//     }// })// document.querySelector(`.again`).addEventListener(`click`, function() {//   score = 20;//   secretNumber = Math.trunc(Math.random() * 20) + 1;//   document.querySelector(`.message`).textContent = `Start guessing...`;//   document.querySelector(`.score`).textContent = score;//   document.querySelector(`.number`).textContent = `?`;//   document.querySelector(`.guess`).value = ``;//   document.querySelector(`body`).style.backgroundColor = `#222`;//   document.querySelector(`.number`).style.width = `15rem`;// })
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const displayMessage = function(message) {
  document.querySelector(`.message`).textContent = message;
}

document.querySelector(`.check`).addEventListener(`click`, function() {
  const guess = Number(document.querySelector(`.guess`).value);
  console.log(guess, typeof guess);

    //when there is no input
  if (!guess) {
    // document.querySelector(`.message`).textContent = `No Number Entered`;
    displayMessage(`No Number Entered`);
  
    //when there the guess is correct
  } else if (guess === secretNumber) {
    displayMessage(`That's Correct 🤩`);
    document.querySelector(`.number`).textContent = secretNumber;
    
    document.querySelector(`body`).style.backgroundColor = `#232946`;
    document.querySelector(`.number`).style.width = `30rem`;

    if(score > highscore) {
      highscore = score;
      document.querySelector(`.highscore`).textContent = highscore;
    }

    //when guess is wrong (applying the DRY method (dont repeat yourself))
  } else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(guess > secretNumber ? `Too high` : `Too low`);
      score --;
      document.querySelector(`.score`).textContent = score;
      
    } else {
      document.querySelector(`.score`).textContent = 0;
      displayMessage(`You have lost the game`);
    }
  }
})
//     // when guess is too high
//     else if (guess < secretNumber) {
//       if (score > 1) {
//         score --;
//         document.querySelector(`.score`).textContent = score;
//         document.querySelector(`.message`).textContent = `Too low`;
//       } else {
//         document.querySelector(`.score`).textContent = 0;
//         document.querySelector(`.message`).textContent = `You have lost the game`;
//       }

//     // when guess is too low
//   } else if (guess < secretNumber) {
//     if (score > 1) {
//       score --;
//       document.querySelector(`.score`).textContent = score;
//       document.querySelector(`.message`).textContent = `Too low`;
//     } else {
//       document.querySelector(`.score`).textContent = 0;
//       document.querySelector(`.message`).textContent = `You have lost the game`;
//     }
//   }
// })

document.querySelector(`.again`).addEventListener(`click`, function() {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;

  displayMessage(`Start guessing...`);
  document.querySelector(`.number`).textContent = `?`;
  document.querySelector(`body`).style.backgroundColor = `#222`;

  document.querySelector(`.number`).style.width = `15rem`;
  document.querySelector(`.guess`).value = ``;
  document.querySelector(`.score`).textContent = score;
})