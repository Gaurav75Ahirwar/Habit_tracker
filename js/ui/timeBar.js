// Shows how much of today has elapsed. Driven by the clock, not by tasks.

const timeBarEl = document.getElementById("time-bar");
let timeBarFillEl = timeBarEl.querySelector(".time-bar-fill");
if (!timeBarFillEl) {
    timeBarFillEl = document.createElement("div");
    timeBarFillEl.className = "time-bar-fill";
    timeBarEl.insertBefore(timeBarFillEl, timeBarEl.firstChild);
}

function getDayFraction() {
    const now = new Date();
    return (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400;
}

function updateTimeBarFill() {
    timeBarFillEl.style.width = (getDayFraction() * 100).toFixed(2) + "%";
}

updateTimeBarFill();
setInterval(updateTimeBarFill, 60_000);
