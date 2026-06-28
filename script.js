const board = document.getElementById("board");
const difficulty = document.getElementById("difficulty");
const timer = document.getElementById("time");

let puzzle = [];
let originalPuzzle = [];

let seconds = 0;
let timerInterval;

function startTimer() {

    clearInterval(timerInterval);

    seconds = 0;

    timerInterval = setInterval(() => {

        seconds++;

        let min = Math.floor(seconds / 60);

        let sec = seconds % 60;

        if (min < 10) min = "0" + min;

        if (sec < 10) sec = "0" + sec;

        timer.innerText = `${min}:${sec}`;

    },1000);

}

async function getPuzzle() {

    board.innerHTML = "";

    let level = difficulty.value;

    let url =
    `https://sugoku.onrender.com/board?difficulty=${level}`;

    let response = await fetch(url);

    let data = await response.json();

    puzzle = data.board;

    originalPuzzle = JSON.parse(JSON.stringify(puzzle));

    createBoard();

    startTimer();

}

function createBoard() {

    board.innerHTML = "";

    for(let row=0; row<9; row++) {

        for(let col=0; col<9; col++) {

            let cell = document.createElement("input");

            cell.type = "number";

            cell.min = 1;

            cell.max = 9;

            cell.classList.add("cell");

            if((col+1)%3==0 && col!=8)
                cell.style.borderRight="3px solid black";

            if((row+1)%3==0 && row!=8)
                cell.style.borderBottom="3px solid black";

            if(puzzle[row][col]!=0){

                cell.value = puzzle[row][col];

                cell.disabled = true;

                cell.style.background="#dfe6e9";

            }

            else{

                cell.dataset.row = row;

                cell.dataset.col = col;

            }

            board.appendChild(cell);

        }

    }

}

function resetBoard(){

    puzzle = JSON.parse(JSON.stringify(originalPuzzle));

    createBoard();

}


document
.getElementById("newGame")
.addEventListener("click",getPuzzle);

document
.getElementById("reset")
.addEventListener("click",resetBoard);
difficulty.addEventListener("change",getPuzzle);

let selectedCell = null;

board.addEventListener("click",(e)=>{

    if(e.target.classList.contains("cell")
        && !e.target.disabled){

        selectedCell = e.target;

    }

});

let numbers =
document.querySelectorAll(".number");

numbers.forEach(btn=>{

    btn.addEventListener("click",()=>{

        if(selectedCell){

            selectedCell.value = btn.innerText;

        }

    });

});
document
.getElementById("erase")
.addEventListener("click",()=>{

    if(selectedCell){

        selectedCell.value="";

    }

});

document
.getElementById("check")
.addEventListener("click",()=>{

    let inputs =
    document.querySelectorAll(".cell");

    let filled = true;

    inputs.forEach(cell=>{

        if(!cell.disabled && cell.value=="")
            filled=false;

    });

    if(filled)
        alert("Great! Puzzle Completed.");
    else
        alert("Please fill all the cells.");

});

getPuzzle();