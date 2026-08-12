// Interactive Custom Cursor
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mouseX = -100;
let mouseY = -100;
let cursorX = -100;
let cursorY = -100;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  // Position dot instantly
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
});

// Smooth cursor circle follow using Linear Interpolation (LERP)
function animateCursor() {
  const dx = mouseX - cursorX;
  const dy = mouseY - cursorY;
  cursorX += dx * 0.12;
  cursorY += dy * 0.12;

  cursor.style.left = `${cursorX}px`;
  cursor.style.top = `${cursorY}px`;

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect for cursor
const hoverElements = document.querySelectorAll('a, button, input, textarea, .work-card, .filter-btn');
hoverElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hovered');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hovered');
  });
});

// Canvas Particle System
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 60;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 0.3 - 0.15;
    this.speedY = Math.random() * 0.3 - 0.15;
    // Glow color selection (mostly purple, some gold)
    const rand = Math.random();
    if (rand < 0.7) {
      this.color = 'rgba(89, 50, 115, ' + (Math.random() * 0.4 + 0.1) + ')'; // Purple
    } else {
      this.color = 'rgba(217, 177, 143, ' + (Math.random() * 0.4 + 0.1) + ')'; // Gold
    }
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // React to mouse attraction/repulsion slightly
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 200) {
      const force = (200 - dist) / 2000;
      this.x -= dx * force;
      this.y -= dy * force;
    }

    // Wrap around screen
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = this.size * 2;
    ctx.shadowColor = this.color.includes('217') ? '#D9B18F' : '#593273';
    ctx.fill();
    ctx.shadowBlur = 0; // reset
  }
}

// Populate particles
for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  
  requestAnimationFrame(animateParticles);
}
animateParticles();

// Scroll effect on Header
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Portfolio Grid Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Set active class
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filterValue = btn.getAttribute('data-filter');

    workCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filterValue === 'all' || category === filterValue) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});

// Form Submission & Success Popup
const contactForm = document.getElementById('contactForm');
const successPopup = document.getElementById('successPopup');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Show sliding popup
  successPopup.classList.add('show');

  // Clear inputs
  contactForm.reset();

  // Hide popup after 3 seconds
  setTimeout(() => {
    successPopup.classList.remove('show');
  }, 3000);
});

// Intersection Observer for scroll reveal animations
const revealOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, revealOptions);

// Select items to animate
const revealItems = document.querySelectorAll('.work-card, .bento-card, .about-visual, .about-content, .contact-container, .section-title');

// CSS setup for reveal animations dynamically
revealItems.forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(30px)';
  item.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  revealObserver.observe(item);
});

// Add css reveal helper after script load
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  .revealed {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(styleSheet);
