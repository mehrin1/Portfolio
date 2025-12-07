const API_BASE = 'http://127.0.0.1:8000/api';
const staticServices = [
  { title: 'Backend APIs', description: 'Laravel REST APIs with validation, auth, and clean data models.' },
  { title: 'Frontend UX', description: 'Responsive, accessible UIs in vanilla JS with thoughtful interactions.' },
  { title: 'Integrations', description: 'Connect services, automate workflows, and ship reliable deployments.' },
];

const staticTestimonials = [
  { quote: 'Delivered ahead of schedule with clear communication.', person: 'Alex R. · Product Manager' },
  { quote: 'Great API design and documentation. Easy to onboard.', person: 'Jordan K. · Tech Lead' },
  { quote: 'UI feels polished and fast. Accessibility was spot on.', person: 'Sam T. · Designer' },
];

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const setLabel = () => (document.body.classList.contains('light') ? 'Dark' : 'Light');
  btn.textContent = setLabel();

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    btn.textContent = setLabel();
  });
}

async function loadProjects() {
  const grid = document.getElementById('projects-grid');
  grid.textContent = 'Loading...';
  try {
    const res = await fetch(`${API_BASE}/projects`);
    if (!res.ok) throw new Error('Failed to load projects');
    const data = await res.json();
    grid.innerHTML = '';
    if (!data.length) {
      grid.textContent = 'No projects yet.';
      return;
    }
    data.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <h3>${p.title}</h3>
        <div class="tech">${p.tech_stack || ''}</div>
        <p>${p.description || ''}</p>
        <div class="project-links">
          ${p.demo_url ? `<a href="${p.demo_url}" target="_blank">Demo</a>` : ''}
          ${p.repo_url ? `<a href="${p.repo_url}" target="_blank">Code</a>` : ''}
        </div>
      `;
      grid.appendChild(card);
    });
  } catch (err) {
    grid.textContent = 'Failed to load projects.';
  }
}

function loadServices() {
  const grid = document.getElementById('services-grid');
  grid.innerHTML = '';
  staticServices.forEach((s) => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `<h3>${s.title}</h3><p>${s.description}</p>`;
    grid.appendChild(card);
  });
}

function loadTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  grid.innerHTML = '';
  staticTestimonials.forEach((t) => {
    const card = document.createElement('article');
    card.className = 'testimonial';
    card.innerHTML = `<p class="quote">“${t.quote}”</p><div class="person">${t.person}</div>`;
    grid.appendChild(card);
  });
}

async function submitContact(event) {
  event.preventDefault();
  const status = document.getElementById('status');
  status.textContent = 'Sending...';

  const payload = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    subject: document.getElementById('subject').value,
    body: document.getElementById('body').value,
  };

  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      status.textContent = 'Message sent!';
      document.getElementById('contact-form').reset();
    } else {
      const err = await res.json().catch(() => ({}));
      status.textContent = `Error: ${err.message || 'Failed to send'}`;
    }
  } catch (err) {
    status.textContent = 'Network error';
  }
}

document.getElementById('contact-form').addEventListener('submit', submitContact);
loadProjects();
loadServices();
loadTestimonials();
initThemeToggle();
