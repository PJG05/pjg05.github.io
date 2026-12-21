const menuButton = document.querySelector(".menu-button");
const navItems = document.querySelector(".nav-items");

if (menuButton && navItems) {
  menuButton.addEventListener("click", () => {
    const isOpen = navItems.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.innerHTML = isOpen ? 'CLOSE <span>×</span>' : 'MENU <span>＋</span>';
  });

  navItems.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navItems.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.innerHTML = 'MENU <span>＋</span>';
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const resumeMenu = document.querySelector(".resume-menu");
if (resumeMenu) {
  document.addEventListener("click", (event) => {
    if (!resumeMenu.contains(event.target)) resumeMenu.removeAttribute("open");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") resumeMenu.removeAttribute("open");
  });
}
