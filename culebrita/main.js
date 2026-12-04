const blockSize = 25;
const rows = 20;
const columns = 20;

let board;
let context;

window.onload = function() {
    board = document.getElementById("board");
    context = board.getContext("2d");

    board.height = rows * blockSize;
    board.width = columns * blockSize;

    update();
}

function update() {
    context.fillStyle = "black";
    context.fillRect(0, 0, board.width, board.height);
}
