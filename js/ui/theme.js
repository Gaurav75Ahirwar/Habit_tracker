// Light/dark theme toggle.

const themeToggleBtn = document.getElementById("theme-toggle");

function setThemeIcon(isDark) {
    themeToggleBtn.innerHTML = isDark ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
    themeToggleBtn.title = isDark ? "Light Mode" : "Dark Mode";
    if (window.lucide) window.lucide.createIcons();
}

const startDark = localStorage.getItem("theme") === "dark";
document.body.classList.toggle("dark-mode", startDark);
setThemeIcon(startDark);

themeToggleBtn.addEventListener("click", () => {
    themeToggleBtn.classList.add("fade");
    setTimeout(() => {
        const isDark = !document.body.classList.contains("dark-mode");
        document.body.classList.toggle("dark-mode", isDark);
        localStorage.setItem("theme", isDark ? "dark" : "light");
        setThemeIcon(isDark);
        themeToggleBtn.classList.remove("fade");
    }, 175);
});
