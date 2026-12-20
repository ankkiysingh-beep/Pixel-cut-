const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });
}

const roleSelect = document.querySelector("#role");
document.querySelectorAll('[data-role="freelancer"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (roleSelect) roleSelect.value = "freelancer";
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
