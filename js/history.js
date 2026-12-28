// Daily history: { "YYYY-MM-DD": percentage of tasks completed that day }.
const HISTORY_KEY = "history";

// Local date, not toISOString(), which would switch days at the wrong hour.
export function dateKey(date = new Date()) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

export function loadHistory() {
    try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY)) || {};
    } catch {
        return {};
    }
}

export function recordToday(tasks) {
    const history = loadHistory();
    const done = tasks.filter((t) => t.completed).length;

    if (tasks.length) history[dateKey()] = Math.round((done / tasks.length) * 100);
    else delete history[dateKey()];

    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
        console.error("Could not save history", error);
    }
}
