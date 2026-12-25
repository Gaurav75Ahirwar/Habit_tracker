// Today's Goals card.
import { state, toggleTask } from "../state.js";

const taskListEl = document.querySelector(".task-list");
const emptyMsgEl = document.getElementById("empty-msg");

export function renderTaskList() {
    taskListEl.innerHTML = "";

    if (state.tasks.length === 0) {
        emptyMsgEl.style.display = "block";
        return;
    }
    emptyMsgEl.style.display = "none";

    const fragment = document.createDocumentFragment();
    state.tasks.forEach((task) => fragment.appendChild(buildTaskElement(task)));
    taskListEl.appendChild(fragment);

    if (window.lucide) window.lucide.createIcons();
}

function buildTaskElement(task) {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.taskId = task.id;

    const content = document.createElement("div");
    content.className = "task-content";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title; // textContent, not innerHTML — safe against any characters in user input

    const toggleDescBtn = document.createElement("button");
    toggleDescBtn.type = "button";
    toggleDescBtn.className = "toggle-desc";
    toggleDescBtn.innerHTML = '<i data-lucide="chevron-right"></i>';

    content.append(checkbox, title, toggleDescBtn);

    const description = document.createElement("div");
    description.className = "task-description";
    description.textContent = task.description;

    toggleDescBtn.addEventListener("click", () => {
        description.classList.toggle("show");
        toggleDescBtn.classList.toggle("open");
    });

    li.append(content, description);
    return li;
}
