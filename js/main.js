import { subscribe } from "./state.js";
import { renderTaskList } from "./ui/goals.js";
import { renderEditList } from "./ui/editModal.js";
import { renderProductivity } from "./ui/productivity.js";
import "./ui/timeBar.js";
import "./ui/theme.js";

function render() {
    renderTaskList();
    renderEditList();
    renderProductivity();
}

subscribe(render);
render();
