import { PLAYERS } from "./data.js";
import {state} from "./state.js";

export function render(){
    const app = document.getElementById("app");

    //affichage des fleches selon le tour
    let arrow1 = "";
    let arrow2 = "";
    if(state.winner === null){
        if (state.currentPlayer === 1){
            arrow1 = '<span class="arrow">▶</span>'
        }
        else{
            arrow2 = '<span class="arrow">▶</span>'
        }
    }

    //création des différents messages selon les issus
    let message = ""
    if (state.winner === "DRAW"){
        message = "Match nul";
    }else if (state.winner !== null){
        message = PLAYERS[state.winner].name + " a gagné";
    }

    //création du tableau visuellement
    let board = ""
    state.board.forEach((row) => {
        row.forEach((cell, index) => {
            let symbol = "";
            if (cell !== null){
                symbol = cell;
            }
            
            board += '<div class="cell" data-col="' + index + '">' + symbol + '</div>'
        });
    });
    app.innerHTML = `
    <div class="game-container">
      <div class="players">
        <div>${arrow1} ${PLAYERS[1].name} (${PLAYERS[1].symbol})</div>
        <div>${arrow2} ${PLAYERS[2].name} (${PLAYERS[2].symbol})</div>
      </div>

      <div class="board">
        ${board}
      </div>

      <div class="controls">
        <p class="status">${message}</p>
        <button id="restart-btn">Restart</button>
      </div>
    </div>
  `;
}