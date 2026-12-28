// state.tasks is the single source of truth.
// Task shape: { id, title, description, completed, dateCreated, dateCompleted }
import { dateKey, recordToday } from "./history.js";
import { loadTasksFromStorage, saveTasksToStorage } from "./storage.js";

const listeners = [];

export function subscribe(listener) {
    listeners.push(listener);
}

export const state = {
    tasks: loadTasksFromStorage(),
};

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function addTask(title, description) {
    state.tasks.push({
        id: generateId(),
        title,
        description,
        completed: false,
        dateCreated: Date.now(),
        dateCompleted: null,
    });
    commit();
}

export function updateTask(id, title, description) {
    const task = state.tasks.find((t) => t.id === id);
    if (!task) return;
    task.title = title;
    task.description = description;
    commit();
}

export function deleteTask(id) {
    state.tasks = state.tasks.filter((t) => t.id !== id);
    commit();
}

export function toggleTask(id) {
    const task = state.tasks.find((t) => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    task.dateCompleted = task.completed ? Date.now() : null;
    commit();
}

export function clearAllTasks() {
    state.tasks = [];
    commit();
}

let currentDay = null;

// Unticks tasks completed on an earlier day. Safe to call repeatedly.
export function startDayIfNeeded() {
    if (currentDay === dateKey()) return;
    currentDay = dateKey();

    state.tasks.forEach((task) => {
        if (task.completed && dateKey(new Date(task.dateCompleted)) !== currentDay) {
            task.completed = false;
            task.dateCompleted = null;
        }
    });
    commit();
}

// Every mutation ends here: save first, then notify the UI.
function commit() {
    saveTasksToStorage(state.tasks);
    recordToday(state.tasks);
    listeners.forEach((listener) => listener(state.tasks));
}
