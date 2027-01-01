const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Mobile navigation
menuToggle.addEventListener("click", () => {
const isOpen = navMenu.classList.toggle("open");
menuToggle.setAttribute("aria-expanded", isOpen);
menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after navigation
navMenu.querySelectorAll("a").forEach(link => {
link.addEventListener("click", () => {
navMenu.classList.remove("open");
menuToggle.setAttribute("aria-expanded", "false");
menuToggle.textContent = "☰";
});
});

// Contact form validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {
event.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();

if (!name || !email || !message) {
formStatus.textContent = "Please complete all fields.";
return;
}

formStatus.textContent =
"Thank you, " + name + "! Your demo message has been validated.";

contactForm.reset();
});