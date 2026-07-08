const params = new URLSearchParams(window.location.search);
const endParam = params.get("end");

const countdownEl = document.getElementById("countdown");
const targetTextEl = document.getElementById("targetText");
const startTextEl = document.getElementById("startText");
const msEl = document.getElementById("ms");

let timer = null;

function formatTime(diff) {
  const totalMs = Math.max(0, diff);
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const ms = totalMs % 1000;

  const dayText = days > 0 ? `${days}d ` : "";
  return {
    text: `${dayText}${hours}h ${minutes}m ${seconds}s`,
    ms: `${ms.toString().padStart(3, "0")} ms`
  };
}

if (!endParam) {
  countdownEl.textContent = "Missing ?end= parameter";
  countdownEl.classList.add("error");
} else {
  const endTime = Number(endParam);

  if (!Number.isFinite(endTime)) {
    countdownEl.textContent = "Invalid end time";
    countdownEl.classList.add("error");
    targetTextEl.textContent = `Got: ${endParam}`;
  } else {
    const startTime = Date.now();

    startTextEl.textContent = `Started at: ${new Date(startTime).toLocaleString()}`;
    targetTextEl.textContent = `Ends at: ${new Date(endTime).toLocaleString()}`;

    function updateCountdown() {
      const now = Date.now();
      const diff = endTime - now;

      if (diff <= 0) {
        countdownEl.textContent = "Time's up!";
        msEl.textContent = "";
        clearInterval(timer);
        return;
      }

      const formatted = formatTime(diff);
      countdownEl.textContent = formatted.text;
      msEl.textContent = formatted.ms;
    }

    updateCountdown();
    timer = setInterval(updateCountdown, 50);
  }
}