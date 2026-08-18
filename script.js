/* ================= MOBILE NAV ================= */

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("active");
});


document.querySelectorAll(".mobile-nav a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("active");
  });
});


/* ================= HEADER SCROLL ================= */

const siteHeader = document.getElementById("siteHeader");

window.addEventListener("scroll", () => {

  if (window.scrollY > 40) {

    siteHeader.style.background =
      "rgba(248, 245, 239, 0.96)";

    siteHeader.style.boxShadow =
      "0 12px 30px rgba(31, 59, 47, 0.06)";

  } else {

    siteHeader.style.background =
      "rgba(248, 245, 239, 0.88)";

    siteHeader.style.boxShadow = "none";
  }
});


/* ================= HERO FORM ================= */

const heroForm = document.getElementById("heroForm");

heroForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const button = heroForm.querySelector(".form-submit");

  const original = button.innerHTML;

  button.innerHTML = "Request Received ✓";
  button.style.background = "#5b8d70";

  setTimeout(() => {

    button.innerHTML = original;
    button.style.background = "";

    heroForm.reset();

  }, 3000);
});


/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const button =
    contactForm.querySelector(".form-submit-large");

  const original = button.innerHTML;

  button.innerHTML = "Quote Request Sent ✓";
  button.style.background = "#5b8d70";

  setTimeout(() => {

    button.innerHTML = original;
    button.style.background = "";

    contactForm.reset();

  }, 3500);
});


/* ================= FAQ ================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

  const button = item.querySelector(".faq-question");

  button.addEventListener("click", () => {

    faqItems.forEach(otherItem => {

      if (otherItem !== item) {
        otherItem.classList.remove("active");
      }

    });

    item.classList.toggle("active");

  });

});


/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(
  ".service-card, .about-photo, .feature-item, .gallery-item, .review-card, .contact-form-card, .faq-item"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});


const observer = new IntersectionObserver(
  (entries, observerInstance) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observerInstance.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);


revealElements.forEach(element => {
  observer.observe(element);
});


/* ================= SMOOTH SCROLL ================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (event) {

    const target =
      document.querySelector(
        this.getAttribute("href")
      );

    if (!target) return;

    event.preventDefault();

    const headerHeight = 80;

    const position =
      target.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    window.scrollTo({
      top: position,
      behavior: "smooth"
    });

  });

});


/* ================= YEAR ================= */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
