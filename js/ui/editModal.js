// Edit modal: lists tasks with edit, delete and clear-all actions.
import { state, deleteTask, clearAllTasks } from "../state.js";
import { openEditTaskForm } from "./taskModal.js";

const editModal = document.getElementById("edit-modal");
const editModeBtn = document.getElementById("edit-task-mode-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const editScrollContainer = document.querySelector(".edit-scroll-container");
const editTaskListEl = document.querySelector(".edit-task-list");

const editHeader = document.createElement("div");
editHeader.className = "edit-header";
editHeader.innerHTML = `
    <button type="button" class="clear-all" title="Remove All Tasks">
        <i data-lucide="trash"></i>
    </button>`;
editScrollContainer.insertBefore(editHeader, editTaskListEl);

const clearAllBtn = editHeader.querySelector(".clear-all");
clearAllBtn.addEventListener("click", () => {
    if (state.tasks.length === 0) return;
    if (confirm("Remove all tasks?")) clearAllTasks();
});

export function renderEditList() {
    editTaskListEl.innerHTML = "";
    clearAllBtn.disabled = state.tasks.length === 0;

    if (state.tasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "empty-msg";
        emptyItem.textContent = "No Task Available to Edit";
        editTaskListEl.appendChild(emptyItem);
        return;
    }

    const fragment = document.createDocumentFragment();
    state.tasks.forEach((task) => fragment.appendChild(buildEditTaskElement(task)));
    editTaskListEl.appendChild(fragment);

    if (window.lucide) window.lucide.createIcons();
}

function buildEditTaskElement(task) {
    const li = document.createElement("li");
    li.className = "edit-task-items";
    li.dataset.taskId = task.id;

    const titleSpan = document.createElement("span");
    titleSpan.className = "edit-task-title";
    titleSpan.innerHTML = '<i data-lucide="dot"></i>';
    titleSpan.append(task.title); // text node, not innerHTML — safe against user input

    const actions = document.createElement("div");
    actions.className = "edit-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "edit-task-btn";
    editBtn.title = "Edit Task";
    editBtn.innerHTML = '<i data-lucide="pen"></i>';
    editBtn.addEventListener("click", () => {
        hideEditModal();
        openEditTaskForm(task.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "clear-task-btn";
    deleteBtn.title = "Remove Task";
    deleteBtn.innerHTML = '<i data-lucide="trash"></i>';
    deleteBtn.addEventListener("click", () => {
        if (confirm("Remove this task?")) deleteTask(task.id);
    });

    actions.append(editBtn, deleteBtn);
    li.append(titleSpan, actions);
    return li;
}

function showEditModal() {
    editModal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function hideEditModal() {
    editModal.classList.remove("show");
    document.body.style.overflow = "auto";
}

editModeBtn.addEventListener("click", showEditModal);
cancelEditBtn.addEventListener("click", hideEditModal);
editModal.addEventListener("click", (e) => {
    if (e.target === editModal) hideEditModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && editModal.classList.contains("show")) hideEditModal();
});
