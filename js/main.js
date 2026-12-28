import { subscribe, startDayIfNeeded } from "./state.js";
import { renderTaskList } from "./ui/goals.js";
import { renderEditList } from "./ui/editModal.js";
import { renderProductivity } from "./ui/productivity.js";
import { renderCalendar } from "./ui/calendar.js";
import "./ui/timeBar.js";
import "./ui/theme.js";

function render() {
    renderTaskList();
    renderEditList();
    renderProductivity();
    renderCalendar();
}

subscribe(render);
startDayIfNeeded(); // saves and renders
setInterval(startDayIfNeeded, 60 * 1000);
