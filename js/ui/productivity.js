// Productivity card, derived entirely from state.tasks.
import { state } from "../state.js";

const completedCountEl = document.getElementById("completed-count");
const remainingCountEl = document.getElementById("remaining-count");
const percentEl = document.getElementById("productivity-percent");
const statusEl = document.getElementById("productivity-status-value");
const quoteEl = document.getElementById("productivity-quote");
const ringTrackEl = document.querySelector(".ring-track");
const ringProgressEl = document.querySelector(".ring-progress");

const RING_RADIUS = 70;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const RING_ARC = RING_CIRCUMFERENCE * (240 / 360); // matches the 240° arc drawn in the SVG

if (ringTrackEl && ringProgressEl) {
    ringTrackEl.style.strokeDasharray = `${RING_ARC} ${RING_CIRCUMFERENCE}`;
    ringProgressEl.style.strokeDasharray = `${RING_ARC} ${RING_CIRCUMFERENCE}`;
}

const QUOTES = [
    "Start small, finish strong.",
    "Consistency beats intensity.",
    "Today's progress is tomorrow's habit.",
    "Keep going — routines become results.",
    "Small wins add up fast.",
];

export function renderProductivity() {
    const total = state.tasks.length;
    const completed = state.tasks.filter((t) => t.completed).length;
    const remaining = total - completed;
    const percent = total ? Math.round((completed / total) * 100) : 0;

    if (completedCountEl) completedCountEl.textContent = completed;
    if (remainingCountEl) remainingCountEl.textContent = remaining;
    if (percentEl) percentEl.textContent = `${percent}%`;

    if (statusEl) {
        statusEl.textContent =
            total === 0
                ? "Starting"
                : percent === 0
                    ? "Just starting"
                    : percent < 40
                        ? "Warming up"
                        : percent < 70
                            ? "On track"
                            : "Crushing it";
    }

    if (quoteEl) {
        quoteEl.textContent =
            total === 0
                ? "Add your first habit and begin."
                : percent === 100
                    ? "Excellent work — keep the streak alive!"
                    : QUOTES[completed % QUOTES.length];
    }

    if (ringProgressEl) {
        ringProgressEl.style.strokeDashoffset = RING_ARC * (1 - percent / 100);

        const level = percent < 40 ? "low" : percent < 70 ? "medium" : "high";
        ringProgressEl.style.stroke = `var(--ring-${level})`;
        // Faded out at 0%, otherwise the round line cap can leave a dot.
        ringProgressEl.style.opacity = percent ? "1" : "0";
    }
}