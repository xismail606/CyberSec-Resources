// Theme initialization to prevent FOUC (Flash of Unstyled Content)
(function () {
  const theme = localStorage.getItem("theme") ||
    (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.classList.add("js-enabled");
})();
