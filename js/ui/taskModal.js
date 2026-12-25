// Add/Edit task form. editingTaskId is null when adding a new task.
import { state, addTask, updateTask } from "../state.js";

let editingTaskId = null;

const taskModal = document.getElementById("task-modal");
const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("task-title-input");
const descInput = document.getElementById("task-desc-input");
const modalTitleEl = taskModal.querySelector("h2");
const saveTaskBtn = document.getElementById("save-task-btn");
const cancelTaskBtn = document.getElementById("cancel-task-btn");
const addTaskBtn = document.getElementById("add-task-btn");

function showTaskModal() {
    taskModal.classList.add("show");
    document.body.style.overflow = "hidden";
    titleInput.focus();
}

function hideTaskModal() {
    taskModal.classList.remove("show");
    document.body.style.overflow = "auto";
}

addTaskBtn.addEventListener("click", () => {
    editingTaskId = null;
    modalTitleEl.textContent = "Add New Goal";
    saveTaskBtn.textContent = "Save";
    taskForm.reset();
    showTaskModal();
});

export function openEditTaskForm(id) {
    const task = state.tasks.find((t) => t.id === id);
    if (!task) return;

    editingTaskId = id;
    titleInput.value = task.title;
    descInput.value = task.description;
    modalTitleEl.textContent = "Edit Task";
    saveTaskBtn.textContent = "Update";

    showTaskModal();
}

cancelTaskBtn.addEventListener("click", () => {
    taskForm.reset();
    hideTaskModal();
});

taskModal.addEventListener("click", (e) => {
    if (e.target === taskModal) {
        taskForm.reset();
        hideTaskModal();
    }
});

taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    if (!title) return;

    if (editingTaskId) {
        updateTask(editingTaskId, title, description);
    } else {
        addTask(title, description);
    }

    editingTaskId = null;
    taskForm.reset();
    hideTaskModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && taskModal.classList.contains("show")) {
        taskForm.reset();
        hideTaskModal();
    }
    if (taskModal.classList.contains("show") && e.key === "Enter") {
        if (e.target.tagName === "TEXTAREA" && !e.shiftKey) return;
        e.preventDefault();
        taskForm.requestSubmit();
    }
});
