// ===== NAVBAR SCROLL =====
const mainNav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 75;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // Close mobile nav if open
      const nav = document.getElementById('navbarNav');
      if (nav.classList.contains('show')) {
        const toggler = document.querySelector('.navbar-toggler');
        toggler.click();
      }
    }
  });
});

// ===== COUNTDOWN TIMER =====
function updateCountdown() {
  // Target: 1 Dhul Qi'dah 1447 AH ≈ approx May 2026
  // Using a fixed future date as placeholder
  const targetDate = new Date('2025-08-01T00:00:00');
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById('cdays').textContent = '00';
    document.getElementById('chours').textContent = '00';
    document.getElementById('cmins').textContent = '00';
    document.getElementById('csecs').textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('cdays').textContent = String(days).padStart(2, '0');
  document.getElementById('chours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cmins').textContent = String(mins).padStart(2, '0');
  document.getElementById('csecs').textContent = String(secs).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.style.transitionDelay || '0s';
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, parseFloat(delay) * 1000);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.scroll-reveal').forEach(el => {
  revealObserver.observe(el);
});

// ===== BACK TO TOP =====
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== REGISTER FORM =====
document.getElementById('submitForm').addEventListener('click', function () {
  const studentName = document.getElementById('studentName').value.trim();
  const studentAge = document.getElementById('studentAge').value;
  const parentName = document.getElementById('parentName').value.trim();
  const phone = document.getElementById('phone').value.trim();

  // Simple validation
  if (!studentName || !studentAge || !parentName || !phone) {
    // Highlight empty required fields
    [
      { id: 'studentName', val: studentName },
      { id: 'studentAge', val: studentAge },
      { id: 'parentName', val: parentName },
      { id: 'phone', val: phone }
    ].forEach(field => {
      const el = document.getElementById(field.id);
      if (!field.val) {
        el.classList.add('is-invalid');
        el.addEventListener('input', () => el.classList.remove('is-invalid'), { once: true });
        el.addEventListener('change', () => el.classList.remove('is-invalid'), { once: true });
      }
    });
    return;
  }

  // Success state
  document.getElementById('registerForm').classList.add('d-none');
  document.getElementById('formFooter').classList.add('d-none');
  document.getElementById('formSuccess').classList.remove('d-none');

  // Auto close modal after 3 seconds
  setTimeout(() => {
    const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
    if (modal) modal.hide();
    // Reset form after hidden
    setTimeout(() => {
      document.getElementById('registerForm').classList.remove('d-none');
      document.getElementById('formFooter').classList.remove('d-none');
      document.getElementById('formSuccess').classList.add('d-none');
      document.getElementById('studentName').value = '';
      document.getElementById('studentAge').value = '';
      document.getElementById('parentName').value = '';
      document.getElementById('phone').value = '';
      document.getElementById('email').value = '';
    }, 500);
  }, 3000);
});

// Reset invalid classes when modal is hidden
document.getElementById('registerModal').addEventListener('hidden.bs.modal', function () {
  document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const scrollSpy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.navbar-nav .nav-link[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(section => scrollSpy.observe(section));
