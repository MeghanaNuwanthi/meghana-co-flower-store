// message Bar Close
const closeBtn = document.querySelector(".announcement-close");
closeBtn.addEventListener("click", () => {
  document.querySelector(".announcement-bar").style.display = "none";
});

// Reveal animation
const reveals = document.querySelectorAll(".reveal");
function revealOnScroll() {
  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const revealTop = element.getBoundingClientRect().top;
    const revealPoint = 100;
    if (revealTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
// Navbar scrolling
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".custom-navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("shadow");
  } else {
    navbar.classList.remove("shadow");
  }
});

// Newsletter form
const newsletterForm = document.querySelector(".newsletter-form");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Subscribed Successfully!");
});