const header = document.querySelector("header");
const menu = document.querySelector(".menu");
const links = [...document.querySelectorAll("nav a")];
const sections = links.map((link) => document.querySelector(link.hash));

function refreshNav() {
  header.classList.toggle("solid", window.scrollY > 25);
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? sections.at(-1)
    : sections.filter((section) => section.getBoundingClientRect().top <= 100).at(-1);
  links.forEach((link) => {
    if (link.hash === "#" + current?.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function setMenu(open) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(!header.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (!header.contains(event.target) || event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
window.addEventListener("scroll", refreshNav, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) setMenu(false);
  refreshNav();
});
refreshNav();

document.querySelectorAll("[data-detail]").forEach((button) => {
  const dialog = document.getElementById(button.dataset.detail);
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
});
