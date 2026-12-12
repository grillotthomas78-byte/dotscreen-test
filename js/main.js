import { state } from "./state.js";

function init() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="test-box focused">
      <h1>Environnement prêt</h1>
      <p>Écran actif : <strong>${state.currentScreen}</strong> (${state.items.length} éléments chargés)</p>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", init);