// The only module that reads or writes task data in localStorage.

const STORAGE_KEY = "tasks";

export function loadTasksFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        console.error("Could not read tasks from localStorage:", err);
        return [];
    }
}

export function saveTasksToStorage(tasks) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
        console.error("Could not save tasks to localStorage:", err);
    }
}
