// --------------------------------------------------
// Smooth scroll for internal navigation
// --------------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// --------------------------------------------------
// Animate skill bars when they appear in view
// --------------------------------------------------
const skillBars = document.querySelectorAll('.skill-bar');

const revealSkills = () => {
  skillBars.forEach((bar) => {
    const level = bar.dataset.level;
    const filled = bar.querySelector('.filled');

    if (!filled) {
      const fill = document.createElement('span');
      fill.classList.add('filled');
      bar.appendChild(fill);
      fill.style.width = `${level}%`;
    }
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealSkills();
        observer.disconnect();
      }
    });
  },
  { threshold: 0.4 }
);

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
  observer.observe(skillsSection);
}

// --------------------------------------------------
// Add subtle hover tilt to cards
// --------------------------------------------------
const tiltCards = document.querySelectorAll(
  '.skill-card, .project-card, .hero-card'
);

tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) * 8 - 4).toFixed(2);
    const rotateY = ((x / rect.width) * -8 + 4).toFixed(2);

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
});
