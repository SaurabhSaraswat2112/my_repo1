let boxes = document.querySelectorAll('.box');
let btn = document.querySelector('#reset-btn');

const winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let playerO = true;

boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        if(playerO){
            box.innerHTML = "O";
            playerO = false;
        }else{
            box.innerHTML = "X";
            playerO = true;
        }
        box.disabled = true;
        checkWinPattern();

    });
    const checkWinPattern = () => {
        for (let i = 0; i < winPattern.length; i++) {
            const [a, b, c] = winPattern[i];
            if (boxes[a].innerHTML && boxes[a].innerHTML === boxes[b].innerHTML && boxes[a].innerHTML === boxes[c].innerHTML) {
                alert(`Player ${boxes[a].innerHTML} wins!`);
                resetGame();
                return;
            }
        }
        if ([...boxes].every(box => box.innerHTML)) {
            alert("It's a draw!");
            resetGame();
        }
    };
    const resetGame = () => {
        boxes.forEach((box) => {
            box.innerHTML = "";
            box.disabled = false;
        });
        playerO = true;
    };
    btn.addEventListener("click", () => {
        resetGame();
    });
});
