// Navbar Toggle for mobile view (optional)
const navLinks = document.querySelector('.nav-links');
const logo = document.querySelector('.logo');

if (logo) {
  logo.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Contact form alert
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    alert("Your message has been sent successfully!");
    form.reset();
  });
}
// Fade-in animation when scrolling
const fadeElems = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  fadeElems.forEach(elem => {
    const rect = elem.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      elem.style.opacity = 1;
      elem.style.transform = 'translateY(0)';
    }
  });
});
