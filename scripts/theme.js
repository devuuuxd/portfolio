document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".theme-toggle");
  const body = document.body;
  const html = document.documentElement;
  const moon = '<path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>';
  const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42"/>';

  function updateToggle(isDark) {
    if (!toggleBtn) return;

    toggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;margin:auto">${isDark ? sun : moon}</svg>`;
    toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    body.classList.add("invert");
    html.classList.add("invert");
  }

  updateToggle(body.classList.contains("invert"));

  toggleBtn?.addEventListener("click", () => {
    const isDark = body.classList.toggle("invert");
    html.classList.toggle("invert", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateToggle(isDark);

    document.dispatchEvent(new Event("theme-change"));
  });
});
