// let isXturn = true; 

// document.querySelectorAll('.cell').forEach(cell => {

    

//     cell.addEventListener('click', function() {


//         if(!this.querySelector('img')) {
//             const img = document.createElement('img');
//             if(isXturn) {
//                 img.src = 'assets/x.png';
//                 img.alt = 'X'
//             } else {
//                 img.src = 'assets/zero.png'
//                 img.alt = '0'
//             }
//             img.style.maxWidth = '80px'
//             img.style.maxHeight = '80px'

//             this.appendChild(img);

//             isXturn = !isXturn;
//         }
        
//     })
// })

// document.querySelector('.game-res')

const board = Array(3).fill(null).map(()=> Array(3).fill(null)); // 3x3 board

let currentPlayer = 'X';

const imgMap = {
    'X' : 'assets/x.png',
    'o' : 'assets/zero.png'
}

// function that checks if the current player has won

function checkWin(row, col) {
    // check row

    if(board[row].every(cell => cell === currentPlayer)) return true;

    // check col
    if(board.every(r => r[col] === currentPlayer)) return true;

    //check diagonal top-left to bottom right

    if(row === col && board.every((r,i) => r[i] === currentPlayer)) return true;

    //check diagonal top-right to bottom-left

    if(row+col === 2 && board.every((r,i) => r[2-i] === currentPlayer)) return true;

    return false;
}

function isBoardFull() {
    return board.every(row => row.every(cell => cell != null));
}

document.querySelectorAll('.cell').forEach(cell => {
    cell.addEventListener('click', function() {
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));

        if(!board[row][col]) {
            board[row][col] = currentPlayer;

            const img = document.createElement('img');
            img.src = imgMap[currentPlayer];
            img.alt = currentPlayer;

            cell.appendChild(img);

            if(checkWin(row,col)) {
                document.getElementById('game-res').textContent = `${currentPlayer} wins!`;

                // now disable further clicks by removing listeners

                document.querySelectorAll('.cell').forEach(c => c.style.pointerEvents = 'none');
            } else if(isBoardFull()) {
                // draw condition
                document.getElementById('game-res').textContent = "It's a draw";
                document.querySelectorAll('.cell').forEach(c => c.style.pointerEvents = 'none');
            }
            
            else {
                currentPlayer = currentPlayer === 'X' ? 'o' : 'X';
            }
        }
    })
})