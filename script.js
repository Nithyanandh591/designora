// Update year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll animation
const revealElements = document.querySelectorAll(
  ".section, .service-card, .portfolio-card"
);

const revealOnScroll = () => {
  revealElements.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("reveal");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
