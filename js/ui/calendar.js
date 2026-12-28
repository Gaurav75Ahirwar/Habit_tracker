// Progress card: monthly heatmap and streaks, built from the daily history.
import { dateKey, loadHistory } from "../history.js";

const gridEl = document.getElementById("calendar-grid");
const monthEl = document.getElementById("calendar-month");
const prevBtn = document.getElementById("calendar-prev");
const nextBtn = document.getElementById("calendar-next");
const currentStreakEl = document.getElementById("current-streak");
const longestStreakEl = document.getElementById("longest-streak");
const totalEl = document.getElementById("calendar-total");

let monthOffset = 0; // 0 = this month, -1 = last month

const levelFor = (percent) => Math.ceil(percent / 25); // 0 to 4
const formatDays = (n) => `${n} ${n === 1 ? "day" : "days"}`;

// A day counts if at least one task was completed.
function getStreaks(history) {
    const active = new Set(Object.keys(history).filter((key) => history[key] > 0));

    let longest = 0;
    let run = 0;
    let previous = null;
    for (const key of [...active].sort()) {
        const [y, m, d] = key.split("-").map(Number);
        run = previous === dateKey(new Date(y, m - 1, d - 1)) ? run + 1 : 1;
        longest = Math.max(longest, run);
        previous = key;
    }

    // An unfinished today does not break the streak yet.
    const day = new Date();
    if (!active.has(dateKey(day))) day.setDate(day.getDate() - 1);
    let current = 0;
    while (active.has(dateKey(day))) {
        current++;
        day.setDate(day.getDate() - 1);
    }

    return { current, longest };
}

export function renderCalendar() {
    const history = loadHistory();
    const now = new Date();
    const first = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const year = first.getFullYear();
    const month = first.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    monthEl.textContent = first.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    nextBtn.disabled = monthOffset === 0;

    gridEl.innerHTML = "";
    for (let i = 0; i < first.getDay(); i++) gridEl.appendChild(document.createElement("span"));

    let activeDays = 0;
    for (let d = 1; d <= daysInMonth; d++) {
        const key = dateKey(new Date(year, month, d));
        const percent = history[key] || 0;
        if (percent > 0) activeDays++;

        const cell = document.createElement("span");
        cell.className = `day level-${levelFor(percent)}`;
        if (key === dateKey()) cell.classList.add("today");
        cell.textContent = d;
        cell.title = `${d} ${monthEl.textContent}: ${percent}% completed`;
        gridEl.appendChild(cell);
    }

    const { current, longest } = getStreaks(history);
    currentStreakEl.textContent = formatDays(current);
    longestStreakEl.textContent = formatDays(longest);
    totalEl.textContent = `Active ${formatDays(activeDays)} this month`;
}

function changeMonth(step) {
    monthOffset += step;
    renderCalendar();
}

prevBtn.addEventListener("click", () => changeMonth(-1));
nextBtn.addEventListener("click", () => changeMonth(1));
