import {ROWS, COLUMNS, PLAYERS} from "./data.js";

function createEmptyBoard() {
  const board = [];

  for (let r = 0; r < ROWS; r++){
    const row = [];
    for (let c = 0; c < COLUMNS; c++){
      row.push(null);
    }
    board.push(row);
  }
  return board;
}


export const state = {
  board : createEmptyBoard(),
  currentPlayer: 1,
  winner : null 
};

export function resetGame() {
  state.board = createEmptyBoard();
  state.currentPlayer = 1;
  state.winner = null;
};

export function playMove (col) {
  if (state.winner !== null){
    return;
  }
  for (let r = ROWS - 1; r >= 0; r--){
    if (state.board[r][col] === null){
      const symbol = PLAYERS[state.currentPlayer].symbol
      state.board[r][col] = symbol;

      if (checkWin(symbol)){
        state.winner = state.currentPlayer;
        return;
      }

      if (checkDraw()){
        state.winner = "DRAW";
        return;
      }

      if (state.currentPlayer === 1) {
        state.currentPlayer = 2;
      }else {
        state.currentPlayer = 1;
      }
      return;
    }
  }
}

function checkWin(symbol){
  for (let r = 0; r <= ROWS -1; r++){
    for (let c = 0; c <= COLUMNS-1; c++){
      if (c <= COLUMNS - 4){
        if (state.board[r][c] === symbol && state.board[r][c + 1] === symbol && state.board[r][c + 2] === symbol && state.board[r][c + 3] === symbol){
          return true;
        }
      }
      if (r <= ROWS - 4){
        if (state.board[r][c] === symbol && state.board[r + 1][c] === symbol && state.board[r + 2][c] === symbol && state.board[r + 3][c] === symbol){
          return true;
        }
      }
      if (r <= ROWS - 4 && c <= COLUMNS - 4){
        if (state.board[r][c] === symbol && state.board[r + 1][c + 1] === symbol && state.board[r + 2][c + 2] === symbol && state.board[r + 3][c + 3] === symbol){
          return true;
        }
      }
      if (r >= 3 && c <= COLUMNS - 4){
        if (state.board[r][c] === symbol && state.board[r - 1][c + 1] === symbol && state.board[r - 2][c + 2] === symbol && state.board[r - 3][c + 3] === symbol){
          return true;
        }
      }
    }
  }
  return false;
}

function checkDraw(){
  let r = 0;
  for (let c = 0; c <= COLUMNS - 1; c++){
    if (state.board[r][c] === null)
      return false;
  }
  return true;
}

