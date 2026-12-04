const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".site-nav");
const backToTopButton = document.querySelector("#back-to-top");
const yearLabel = document.querySelector("#current-year");

function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  siteNavigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  siteNavigation.classList.toggle("is-open", !isExpanded);
});

siteNavigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNavigation.classList.contains("is-open")) {
    closeNavigation();
    menuToggle.focus();
  }
});

function updateBackToTopVisibility() {
  backToTopButton.hidden = window.scrollY < 500;
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });

backToTopButton.addEventListener("click", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
});

yearLabel.textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const emailDraftLink = document.querySelector("#email-draft-link");
const senderNameField = document.querySelector("#sender-name");
const senderEmailField = document.querySelector("#sender-email");
const senderMessageField = document.querySelector("#sender-message");

contactForm.addEventListener("input", () => {
  contactStatus.textContent = "";
  emailDraftLink.hidden = true;
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = senderNameField.value.trim();
  const email = senderEmailField.value.trim();
  const message = senderMessageField.value.trim();

  if (!contactForm.checkValidity() || !name || !message) {
    contactForm.reportValidity();
    contactStatus.textContent = "Please enter your name, a valid email address, and a message.";
    emailDraftLink.hidden = true;
    return;
  }

  const subject = `Portfolio message from ${name}`;
  const body = `Hi Hazzan,\n\n${message}\n\nFrom: ${name}\nReply to: ${email}`;
  emailDraftLink.href = `mailto:dotmanhazzan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  emailDraftLink.hidden = false;
  contactStatus.textContent = "Your draft is ready. Open it in your email app, review it, then send it.";
});

updateBackToTopVisibility();
