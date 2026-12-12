import { playMove, resetGame } from "./state.js";
import { render } from "./render.js";

export function navigation(){
    const app = document.getElementById("app");

    app.addEventListener("click", (event) => {
        if(event.target.classList.contains("cell")) {
            const col = Number(event.target.dataset.col);
            playMove(col);
            render();
        }
        

        if (event.target.id === "restart-btn") {
            resetGame();
            render();
        }
    });
}