document.addEventListener("DOMContentLoaded", () => {
  // Scroll animations & counter triggers
  const animatedElements = document.querySelectorAll('.animate, .teacher-card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if(entry.target.classList.contains('counter')) {
          animateCounter(entry.target);
        }
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => observer.observe(el));

  // Count up animation for stats counters
  function animateCounter(element) {
    const target = +element.dataset.target;
    let count = 0;
    const increment = target / 60;

    function update() {
      count += increment;
      if (count < target) {
        element.querySelector('h2').textContent = Math.floor(count) + (target > 9 ? '+' : '');
        requestAnimationFrame(update);
      } else {
        element.querySelector('h2').textContent = target + (target > 9 ? '+' : '');
      }
    }
    update();
  }
});

// Contact form submission alert and reset
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for contacting us! We will get back to you soon.");
    this.reset();
  });
}