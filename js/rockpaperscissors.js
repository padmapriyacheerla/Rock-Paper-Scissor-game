

const score = {
        wins: 0,
        losses: 0,
        ties: 0
      };

      
let computerMove = '';
      function pickComputerMove() {
        const randomNumber = Math.random();
              

        if (randomNumber < 1 / 3) {
          computerMove = 'rock';
        } else if (randomNumber < 2 / 3) {
          computerMove = 'paper';
        } else {
          computerMove = 'scissors';
        }

       return computerMove;
      }

      let isAutoplaying = false;
       let  intervalId ;


 function autoplay(){
  if(!isAutoplaying){
     isAutoplaying = true;

    intervalId = setInterval(function(){
   const playerMove = pickComputerMove();
   playGame(playerMove);
      },1000);
   document.querySelector('.auto-play-button').innerHTML = 'Stop playing';
  }  else{
     clearInterval(intervalId);
     isAutoplaying = false;
     document.querySelector('.auto-play-button').innerHTML = 'Auto Play';
  } 

        }
document.querySelector('.auto-play-button2').addEventListener('click',()=>{
  autoplay();
});
document.body.addEventListener('keydown',(event)=>{
  if (event.key ==='a'){
    autoplay();
  }
});
document.querySelector('.reset-button').addEventListener('click',()=>{
  showConfirmation();
});
document.body.addEventListener('keydown',(event)=>{
  if (event.key ==='Backspace'){
    showConfirmation();
  }
});

    function showConfirmation(){
    document.querySelector('.js-confirm-message').innerHTML = `
      Are you sure you want to reset the score?
      <button class="js-reset-confirm-yes reset-confirm-button">
        Yes
      </button>
      <button class="js-reset-confirm-no reset-confirm-button">
        No
      </button>
    `;
     document.querySelector('.js-reset-confirm-yes')
    .addEventListener('click', () => {
      resetScore();
      hideResetConfirmation();
    });
  
  document.querySelector('.js-reset-confirm-no')
    .addEventListener('click', () => {
      hideResetConfirmation();
    });
    }
document.body.addEventListener('keydown',(event)=>{
            if(event.key === 'r'){
                   playGame('rock');
            }else if(event.key === 'p'){
                 playGame('paper');
            }else if(event.key === 's'){
              playGame('scissors');
            }
          });

function playGame(playerMove) {
   const computerMove= pickComputerMove();

        let result = '';

        if (playerMove === 'scissors') {
          if (computerMove === 'rock') {
            result = 'You lose.';
          } else if (computerMove === 'paper') {
            result = 'You win.';
          } else {
            result = 'Tie.';
          }
        } else if (playerMove === 'paper') {
          if (computerMove === 'rock') {
            result = 'You win.';
          } else if (computerMove === 'paper') {
            result = 'Tie.';
          } else {
            result = 'You lose.';
          }
        } else if (playerMove === 'rock') {
          if (computerMove === 'rock') {
            result = 'Tie.';
          } else if (computerMove === 'paper') {
            result = 'You lose.';
          } else {
            result = 'You win.';
          }
        }

        
        if (result === 'You win.') {
          score.wins += 1;
        } else if (result === 'You lose.') {
          score.losses += 1;
        } else {
          score.ties += 1;
        }

        updateScoreElement();

        document.querySelector('.result').innerHTML = result;
        document.querySelector('.moves').innerHTML = `
          You <img src="images/${playerMove}-emoji.png" class="move-icon">
          <img src="images/${computerMove}-emoji.png" class="move-icon"> Computer
        `;
      }

      function updateScoreElement() {
        document.querySelector('.score').innerHTML = `
          Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}
        `;
      }

      function resetScore() {
        score.wins = 0;
        score.losses = 0;
        score.ties = 0;
        updateScoreElement();
      }

      updateScoreElement(); 

//using addeventListener instead of onclick//
       /*  document.querySelector('.js-rock').addEventListener('click',()=>{
          playGame('rock');
        });
            document.querySelector('.js-paper').addEventListener('click',()=>{
          playGame('paper');
        });
            document.querySelector('.js-scissor').addEventListener('click',()=>{
          playGame('scissors');
        });
        */