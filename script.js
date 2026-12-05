// This file is loaded with `defer`, so the HTML is parsed before these controls are selected.
// Find each control once so all event handlers can reuse the same element reference.
const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".site-nav");
const backToTopButton = document.querySelector("#back-to-top");
const yearLabel = document.querySelector("#current-year");

// Keep the visual menu state and its accessibility label in sync.
function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  siteNavigation.classList.remove("is-open");
}

// The button's aria-expanded value is the source of truth for menu state.
// Writing the new value as a string keeps the ARIA attribute valid, while that same state
// controls the CSS class and the button's accessible label.
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  siteNavigation.classList.toggle("is-open", !isExpanded);
});

// Close the mobile menu after a visitor chooses a section.
siteNavigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

// Escape closes an open menu and returns keyboard focus to its button.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNavigation.classList.contains("is-open")) {
    closeNavigation();
    menuToggle.focus();
  }
});

// Show the back-to-top button only after the visitor scrolls down the page.
// The hidden attribute removes the control from both the layout and keyboard navigation.
function updateBackToTopVisibility() {
  backToTopButton.hidden = window.scrollY < 500;
}

// A passive listener lets the browser scroll without waiting for this check.
window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });

// Scroll smoothly unless the visitor has requested reduced motion.
backToTopButton.addEventListener("click", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
});

// Use the current year so the footer does not need a yearly manual edit.
yearLabel.textContent = String(new Date().getFullYear());

// These fields are used to validate input and build an email draft.
const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const emailDraftLink = document.querySelector("#email-draft-link");
const senderNameField = document.querySelector("#sender-name");
const senderEmailField = document.querySelector("#sender-email");
const senderMessageField = document.querySelector("#sender-message");

// Clear an old result when the visitor changes any form value.
contactForm.addEventListener("input", () => {
  contactStatus.textContent = "";
  emailDraftLink.hidden = true;
});

// Validate locally, then prepare a mailto link for the visitor to review.
// This page has no server endpoint, so the visitor's email app handles delivery.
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

  // Encode user-entered text so spaces and punctuation work in the mailto URL.
  const subject = `Portfolio message from ${name}`;
  const body = `Hi Hazzan,\n\n${message}\n\nFrom: ${name}\nReply to: ${email}`;
  emailDraftLink.href = `mailto:dotmanhazzan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  emailDraftLink.hidden = false;
  contactStatus.textContent = "Your draft is ready. Open it in your email app, review it, then send it.";
});

updateBackToTopVisibility();

// Reveal each top-level page section as it enters the viewport.
// This enhancement is skipped for reduced-motion visitors and older browsers without IntersectionObserver,
// so the page remains fully visible when the reveal behavior cannot safely run.
const sectionsToReveal = document.querySelectorAll("main > section");
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (sectionsToReveal.length && "IntersectionObserver" in window && !reducedMotionPreference.matches) {
  // The root class enables the hidden starting state only after the reveal observer is available.
  document.documentElement.classList.add("has-scroll-reveal");

  // Observe sections once, then stop observing after each section has entered view.
  const sectionRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  });

  sectionsToReveal.forEach((section) => sectionRevealObserver.observe(section));
}
