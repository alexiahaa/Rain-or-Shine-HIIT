const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const signupDialog = document.querySelector(".signup-dialog");
const signupForm = document.querySelector(".signup-form");
const formMessage = document.querySelector(".form-message");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Menü öffnen" : "Menü schließen");
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menü öffnen");
    mainNav.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-open-dialog]").forEach((button) => {
  button.addEventListener("click", () => signupDialog.showModal());
});

document.querySelector(".dialog-close").addEventListener("click", () => signupDialog.close());

signupDialog.addEventListener("click", (event) => {
  if (event.target === signupDialog) signupDialog.close();
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Danke dir! Wir melden uns mit den nächsten Terminen.";
  signupForm.reset();
});
