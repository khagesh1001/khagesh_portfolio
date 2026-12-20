const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const storedTheme = localStorage.getItem("portfolio-theme");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  localStorage.setItem("portfolio-theme", theme);
}

applyTheme(storedTheme || (prefersLight ? "light" : "dark"));

themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

document.querySelectorAll(".details-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const isOpen = card.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.innerHTML = isOpen ? 'Hide details <span>−</span>' : 'View details <span>＋</span>';
  });
});


// /* =========================================
//    REFLEX GAME
// ========================================= */

// (() => {
//   const dot = document.getElementById("reflex-dot");
//   const area = document.getElementById("reflex-game-area");
//   const scoreText = document.getElementById("reflex-score");
//   const timeText = document.getElementById("reflex-time");
//   const bestText = document.getElementById("reflex-best");
//   const message = document.getElementById("reflex-message");
//   const startBtn = document.getElementById("reflex-start-btn");
//   const overlay = document.getElementById("reflex-overlay");

//   if (!dot || !area || !scoreText || !timeText ||
//       !bestText || !message || !startBtn || !overlay) {
//     return;
//   }

//   let score = 0;
//   let time = 30;
//   let timer = null;
//   let playing = false;
//   let bestScore = 0;

//   const initialDotSize = 35;

//   // Load best score safely
//   try {
//     bestScore = Number(localStorage.getItem("reflexBestScore")) || 0;
//   } catch {
//     bestScore = 0;
//   }

//   bestText.textContent = String(bestScore).padStart(2, "0");

//   function updateScore() {
//     scoreText.textContent = String(score).padStart(2, "0");
//   }

//   function moveDot() {
//     const size = dot.offsetWidth;
//     const maxX = Math.max(0, area.clientWidth - size);
//     const maxY = Math.max(0, area.clientHeight - size);

//     dot.style.left = Math.random() * maxX + "px";
//     dot.style.top = Math.random() * maxY + "px";
//   }

//   function updateDotSize() {
//     // Dot becomes progressively smaller as score increases.
//     const newSize = Math.max(17, initialDotSize - Math.floor(score / 4) * 3);

//     dot.style.width = newSize + "px";
//     dot.style.height = newSize + "px";
//   }

//   function getResultMessage() {
//     if (score >= 40) return "Okay, show-off. That was impressive.";
//     if (score >= 25) return "Fast hands. Faster than your SQL queries?";
//     if (score >= 15) return "Not bad! Your reflexes are warming up.";
//     if (score >= 8) return "Decent start. More coffee, perhaps?";
//     return "The dot won this round. Revenge?";
//   }

//   function endGame() {
//     clearInterval(timer);
//     playing = false;

//     dot.hidden = true;
//     overlay.classList.remove("is-hidden");

//     message.textContent =
//       `Game over! ${getResultMessage()} Final score: ${score}.`;

//     startBtn.innerHTML = 'Play again <span>↗</span>';

//     if (score > bestScore) {
//       bestScore = score;
//       bestText.textContent = String(bestScore).padStart(2, "0");

//       try {
//         localStorage.setItem("reflexBestScore", String(bestScore));
//       } catch {
//         // Game still works if browser storage is unavailable.
//       }

//       message.textContent += " New personal best!";
//     }
//   }

//   function startGame() {
//     clearInterval(timer);

//     score = 0;
//     time = 30;
//     playing = true;

//     updateScore();
//     timeText.textContent = time;

//     message.textContent = "Go! Catch that dot.";
//     startBtn.innerHTML = 'Restart game <span>↗</span>';

//     overlay.classList.add("is-hidden");
//     dot.hidden = false;

//     updateDotSize();
//     moveDot();

//     timer = setInterval(() => {
//       time--;
//       timeText.textContent = time;

//       if (time <= 0) {
//         endGame();
//       }
//     }, 1000);
//   }

//   dot.addEventListener("click", () => {
//     if (!playing) return;

//     score++;
//     updateScore();
//     updateDotSize();
//     moveDot();
//   });

//   startBtn.addEventListener("click", startGame);

// })();

