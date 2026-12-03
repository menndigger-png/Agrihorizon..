// Navigation entre les pages
document.addEventListener("click", function(event) {
  const button = event.target.closest("[data-page]");
  if (!button) return;

  const page = button.getAttribute("data-page");

  document.querySelectorAll("[data-page-content]").forEach(section => {
    section.classList.add("hidden");
  });

  const target = document.getElementById(page);

  if (target) {
    target.classList.remove("hidden");
    target.scrollIntoView({ behavior: "smooth" });
  } else {
    console.error("Page introuvable :", page);
  }
});
