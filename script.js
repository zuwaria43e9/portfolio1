// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Scroll-Reveal Animation
const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => observer.observe(item));

// Contact Form Email Submission
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  if (!name || !email || !message) {
    formFeedback.textContent = "Please complete all fields.";
    return;
  }

  formFeedback.textContent = "Sending message...";

  try {
    const response = await fetch("https://formsubmit.co/ajax/zuwaria43e9@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: "New Portfolio Contact Message",
      }),
    });

    const data = await response.json();

    if (response.ok && (data.success === "true" || data.success === true)) {
      formFeedback.textContent = "Message sent! Check zuwaria43e9@gmail.com to confirm if this is your first submission.";
      contactForm.reset();
    } else {
      formFeedback.textContent = data.message || "Could not send message. Please try again.";
    }
  } catch (error) {
    formFeedback.textContent = "Could not connect to mail service. Please check your internet or ad-blocker and try again.";
  }
});
