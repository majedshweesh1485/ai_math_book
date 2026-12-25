const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

function updateThemeButton() {
  const currentTheme = htmlElement.getAttribute("data-theme");

  themeToggle.textContent =
    currentTheme === "dark" ? "الوضع الفاتح" : "الوضع الداكن";
}

themeToggle.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-theme");

  const newTheme = currentTheme === "dark" ? "light" : "dark";

  htmlElement.setAttribute("data-theme", newTheme);

  localStorage.setItem("ai-math-theme", newTheme);

  updateThemeButton();
});

const savedTheme = localStorage.getItem("ai-math-theme");

if (savedTheme === "dark" || savedTheme === "light") {
  htmlElement.setAttribute("data-theme", savedTheme);
}

updateThemeButton();
