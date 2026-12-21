const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Open each project's GitHub repository when its card is clicked or keyboard-activated.
document.querySelectorAll(".project-card-link[data-repo]").forEach((card) => {
  const openRepository = () => {
    window.open(card.dataset.repo, "_blank", "noopener,noreferrer");
  };

  card.addEventListener("click", (event) => {
    if (!event.target.closest("a")) {
      openRepository();
    }
  });

  card.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && !event.target.closest("a")) {
      event.preventDefault();
      openRepository();
    }
  });
});
