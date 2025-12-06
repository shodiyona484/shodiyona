const player0 = document.querySelector('.player--0')
const player1 = document.querySelector('.Player--1')
const btnNew = document.querySelector('.btn--new')
const btnRoll = document.querySelector('.btn--roll')
const btnHold = document.querySelector('.btn--hold')
const diceImg = document.querySelector('.dice')


diceImg.style.display = "none"
let currentScore = 0
let activePlayer = 0
let score = [0,0]

const currentPlayer = function() {
    currentScore = 0
    document.querySelector(`#current--${activePlayer}`).textContent =0
    activePlayer = activePlayer === 0 ? 1:0
        player0.classList.toggle('player--active')
        player1.classList.toggle('player--active')
}
btnRoll.addEventListener('click', ()=>{
    diceImg.style.display = 'block'
    const random = Math.floor(Math.random()*6+1)
    diceImg.src = `./dice-${random}.png`
    if(random !==1){
    currentScore += random
   document.querySelector(`#current--${activePlayer}`).textContent = currentScore
    }else{
     currentPlayer()
    }
})


btnHold.addEventListener("click",()=>{
    score[activePlayer] += currentScore
    document.querySelector(`#score--${activePlayer}`).textContent = score[activePlayer]
    currentPlayer()
})






























