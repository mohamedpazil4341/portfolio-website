/**
 * Main Portfolio JavaScript
 * Handles: typing effect, scroll animations, nav, projects, contact form.
 */
document.addEventListener('DOMContentLoaded', () => {

  // ========== TYPING EFFECT ==========
  const typedEl = document.getElementById('typed-text');
  const phrases = [
    'Full-Stack Developer',
    'Node.js Enthusiast',
    'UI/UX Designer',
    'Problem Solver',
    'Database Architect'
  ];
  let phraseIndex = 0, charIndex = 0, isDeleting = false;

  function typeEffect() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIndex--);
    } else {
      typedEl.textContent = current.substring(0, charIndex++);
    }
    let delay = isDeleting ? 40 : 80;
    if (!isDeleting && charIndex > current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex < 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(typeEffect, delay);
  }
  if (typedEl) typeEffect();

  // ========== NAVBAR SCROLL ==========
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    // Active section highlight
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  // ========== HAMBURGER MENU ==========
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksEl.classList.toggle('open');
  });

  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksEl.classList.remove('open');
    });
  });

  // ========== SCROLL REVEAL ==========
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ========== SKILL BAR ANIMATION ==========
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

  // ========== COUNTER ANIMATION ==========
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.count;
        const duration = 1500;
        const start = performance.now();
        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(ease * target) + '+';
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number[data-count]').forEach(el => counterObserver.observe(el));

  // ========== LOAD PROJECTS ==========
  const projectsGrid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let allProjects = [];

  // Fallback sample projects when DB is unavailable
  const sampleProjects = [
    {
      _id: '1', title: 'E-Commerce Platform', category: 'Web App', featured: true,
      description: 'A full-featured online store with cart, payments, and order tracking. Built with responsive design and real-time inventory management.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#', githubUrl: '#', imageUrl: ''
    },
    {
      _id: '2', title: 'Task Management API', category: 'API', featured: true,
      description: 'RESTful API with JWT authentication, role-based access control, and real-time notifications via WebSockets.',
      technologies: ['Express.js', 'MongoDB', 'JWT', 'Socket.io'],
      liveUrl: '#', githubUrl: '#', imageUrl: ''
    },
    {
      _id: '3', title: 'Weather Dashboard', category: 'Web App', featured: false,
      description: 'Real-time weather app with interactive maps, 7-day forecasts, and location-based alerts using OpenWeatherMap API.',
      technologies: ['JavaScript', 'CSS3', 'API', 'Chart.js'],
      liveUrl: '#', githubUrl: '#', imageUrl: ''
    },
    {
      _id: '4', title: 'Fitness Tracker App', category: 'Mobile App', featured: false,
      description: 'Cross-platform mobile app for tracking workouts, nutrition, and health metrics with data visualization.',
      technologies: ['React Native', 'Firebase', 'Redux'],
      liveUrl: '#', githubUrl: '#', imageUrl: ''
    },
    {
      _id: '5', title: 'Sentiment Analysis Tool', category: 'AI/ML', featured: true,
      description: 'NLP-powered tool that analyzes customer reviews and social media mentions for brand sentiment tracking.',
      technologies: ['Python', 'TensorFlow', 'Flask', 'NLP'],
      liveUrl: '#', githubUrl: '#', imageUrl: ''
    },
    {
      _id: '6', title: 'Portfolio Website', category: 'Web App', featured: false,
      description: 'This very portfolio! Full-stack application with Express backend, MongoDB database, and modern glassmorphism UI.',
      technologies: ['HTML/CSS', 'JavaScript', 'Express', 'MongoDB'],
      liveUrl: '#', githubUrl: '#', imageUrl: ''
    }
  ];

  async function loadProjects() {
    try {
      const res = await fetch('/api/projects');
      const json = await res.json();
      if (json.success && json.data.length > 0) {
        allProjects = json.data;
      } else {
        allProjects = sampleProjects;
      }
    } catch {
      allProjects = sampleProjects;
    }
    renderProjects('All');
  }

  function renderProjects(filter) {
    const filtered = filter === 'All' ? allProjects : allProjects.filter(p => p.category === filter);
    if (filtered.length === 0) {
      projectsGrid.innerHTML = '<div class="projects-empty">No projects found in this category.</div>';
      return;
    }
    projectsGrid.innerHTML = filtered.map(p => `
      <div class="project-card reveal visible">
        <div class="project-image">
          ${p.imageUrl ? `<img src="${p.imageUrl}" alt="${p.title}" />` :
            `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a0a2e,#0a1628);font-size:3rem;">
              ${p.category === 'Web App' ? '🌐' : p.category === 'API' ? '⚡' : p.category === 'Mobile App' ? '📱' : p.category === 'AI/ML' ? '🤖' : '💻'}
            </div>`}
          <div class="project-overlay">
            ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" title="Live Demo">🔗</a>` : ''}
            ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" title="Source Code">📂</a>` : ''}
          </div>
        </div>
        <div class="project-info">
          <span class="project-category">${p.category}</span>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="project-tech">
            ${p.technologies.map(t => `<span>${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  loadProjects();

  // ========== CONTACT FORM ==========
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('contact-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formStatus.className = 'form-status';
    formStatus.style.display = 'none';

    const data = {
      name: document.getElementById('contact-name').value.trim(),
      email: document.getElementById('contact-email').value.trim(),
      subject: document.getElementById('contact-subject').value.trim(),
      message: document.getElementById('contact-message').value.trim()
    };

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (json.success) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
        contactForm.reset();
      } else {
        throw new Error(json.error || 'Failed to send');
      }
    } catch (err) {
      formStatus.className = 'form-status error';
      formStatus.textContent = '❌ ' + (err.message || 'Something went wrong. Please try again.');
    }

    formStatus.style.display = 'block';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message →';
  });
});
