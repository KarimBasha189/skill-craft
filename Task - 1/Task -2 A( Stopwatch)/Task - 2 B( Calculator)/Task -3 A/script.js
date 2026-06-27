const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;
let board = ["","","","","","","","",""];

const winningConditions = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell=>{
cell.addEventListener("click",cellClick);
});

restartBtn.addEventListener("click",restartGame);

function cellClick(){
const index = this.dataset.index;

if(board[index] !== "" || !gameActive) return;

board[index] = currentPlayer;
this.textContent = currentPlayer;

checkWinner();
}

function checkWinner(){

for(let condition of winningConditions){

const a = board[condition[0]];
const b = board[condition[1]];
const c = board[condition[2]];

if(a && a===b && b===c){
statusText.textContent = `Player ${currentPlayer} Wins!`;
gameActive = false;
return;
}
}

if(!board.includes("")){
statusText.textContent = "Match Draw!";
gameActive = false;
return;
}

currentPlayer = currentPlayer === "X" ? "O" : "X";
statusText.textContent = `Player ${currentPlayer} Turn`;
}

function restartGame(){
board = ["","","","","","","","",""];
currentPlayer = "X";
gameActive = true;

cells.forEach(cell=>{
cell.textContent = "";
});

statusText.textContent = "Player X Turn";
}