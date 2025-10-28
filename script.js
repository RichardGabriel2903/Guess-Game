(function () {
  const min = 1,
    max = 100;
  let secret = randomInt(min, max);
  let attempts = 0;
  let record = localStorage.getItem("record")
    ? Number(localStorage.getItem("record"))
    : null;

  const elGuess = document.getElementById("guess");
  const elBtn = document.getElementById("btnGuess");
  const elRestart = document.getElementById("btnRestart");
  const elHint = document.getElementById("hint");
  const elAttempts = document.getElementById("attempts");
  const elRange = document.getElementById("range");
  const elRecord = document.getElementById("record");

  function init() {
    secret = randomInt(min, max);
    attempts = 0;
    elAttempts.textContent = attempts;
    elHint.textContent = "";
    elGuess.value = "";
    elGuess.disabled = false;
    elBtn.disabled = false;
    elRange.textContent = `${min}–${max}`;
    updateRecordDisplay();
  }

  function randomInt(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  }

  function showHint(text, extraClass) {
    elHint.textContent = text;
    elHint.className = "hint " + (extraClass || "");
  }

  function updateRecordDisplay() {
    elRecord.textContent = record ? record + " tentativas" : "—";
  }

  function handleGuess() {
    const value = Number(elGuess.value);
    if (!Number.isInteger(value) || value < min || value > max) {
      showHint("Por favor, insira um número entre 1 e 100.");
      elGuess.value = "";
      return;
    }

    attempts++;
    elAttempts.textContent = attempts;

    if (value === secret) {
      showHint("✨ Acertou! O número secreto se revelou! ✨", "won");
      elGuess.disabled = true;
      elBtn.disabled = true;
      hint.textContent = `🎉 Parabéns! Você acertou em ${attempts} tentativas!`;
      hint.classList.add("won");
      createSparks(window.innerWidth / 2, window.innerHeight / 2);

      if (!record || attempts < record) {
        record = attempts;
        localStorage.setItem("record", record);
        updateRecordDisplay();
        showHint(`🏆 Novo recorde! Acertou em ${attempts} tentativas.`, "won");
      }
    } else if (value < secret) {
      showHint("Maior. O número secreto está mais alto.");
    } else {
      showHint("Menor. O número secreto está mais baixo.");
    }

    elGuess.value = "";
    elGuess.focus();
  }

  elBtn.addEventListener("click", handleGuess);
  elRestart.addEventListener("click", () => {
    init();
    showHint("🔁 Novo mistério foi gerado.");
  });
  elGuess.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleGuess();
  });

  init();

  window._game = { reveal: () => secret, restart: init };

  function createSparks(x, y, amount = 25) {
    const sparksContainer = document.getElementById("sparks");

    for (let i = 0; i < amount; i++) {
      const spark = document.createElement("div");
      spark.classList.add("spark");
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;

      // Define trajetórias aleatórias
      const angle = Math.random() * 2 * Math.PI;
      const distance = 100 + Math.random() * 100;
      const translateX = Math.cos(angle) * distance;
      const translateY = Math.sin(angle) * distance;
      spark.style.setProperty("--x", `${translateX}px`);
      spark.style.setProperty("--y", `${translateY}px`);

      sparksContainer.appendChild(spark);

      // Remove após a animação
      setTimeout(() => spark.remove(), 1200);
    }
  }
})();
