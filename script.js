const button=document.querySelector(".menu-button");
const nav=document.querySelector(".nav-items");
button.addEventListener("click",()=>{const open=nav.classList.toggle("open");button.setAttribute("aria-expanded",String(open));button.innerHTML=open?'CLOSE <span>×</span>':'MENU <span>＋</span>';});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");button.setAttribute("aria-expanded","false");button.innerHTML='MENU <span>＋</span>';}));
document.getElementById("year").textContent=new Date().getFullYear();


// Open a project's GitHub repository when its card is clicked or keyboard-activated.
document.querySelectorAll('.project-card-link[data-repo]').forEach((card) => {
  const openRepository = () => window.open(card.dataset.repo, '_blank', 'noopener,noreferrer');

  card.addEventListener('click', (event) => {
    if (!event.target.closest('a')) openRepository();
  });

  card.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest('a')) {
      event.preventDefault();
      openRepository();
    }
  });
});
