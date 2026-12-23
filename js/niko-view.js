
import { getRandomDialogue } from "./dialogues.js";

const nikoView = document.createElement("div");

nikoView.id = "niko-companion";

nikoView.innerHTML = `
  <div id="niko-bubble">
    Привет! Давай исследовать этот мир!
  </div>

  <button id="niko-avatar" aria-label="Поговорить с Niko">
    🧅
  </button>
`;

document.body.appendChild(nikoView);

const style = document.createElement("style");

style.textContent = `
#niko-companion {
  position: fixed;
  bottom: 12px;
  right: 15px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-family: Arial, sans-serif;
}

#niko-avatar {
  width: 76px;
  height: 76px;
  border-radius: 20px;
  border: 2px solid #a88aff;
  background: #28203f;
  font-size: 42px;
  cursor: pointer;
  animation: nikoFloat 2s infinite ease-in-out;
}

#niko-bubble {
  max-width: 220px;
  padding: 12px;
  border-radius: 14px;
  background: #29213e;
  color: white;
  border: 1px solid #a88aff;
  font-size: 14px;
  text-align: center;
  box-shadow: 0 4px 20px #0008;
}

@keyframes nikoFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
}
`;

document.head.appendChild(style);

const avatar = document.getElementById("niko-avatar");
const bubble = document.getElementById("niko-bubble");

avatar.addEventListener("click", () => {
  bubble.textContent = getRandomDialogue("curious");
});

let idleTimer = setInterval(() => {
  bubble.textContent = getRandomDialogue("idle");
}, 45000);

window.addEventListener("beforeunload", () => {
  clearInterval(idleTimer);
});
