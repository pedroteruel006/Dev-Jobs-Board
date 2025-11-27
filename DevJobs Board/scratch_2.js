const jobs = [
  {
    title: "Desarrollador Frontend",
    company: "TechStart",
    role: "frontend",
    description: "Buscamos un desarrollador con experiencia en React y diseño responsive."
  },
  {
    title: "Ingeniero Backend (Node.js)",
    company: "DataFlow",
    role: "backend",
    description: "Desarrollar APIs REST con Node.js, Express y MongoDB."
  },
  {
    title: "Desarrollador Full Stack",
    company: "Innovatech",
    role: "fullstack",
    description: "Proyecto en React + NestJS. Se valora experiencia con TypeScript."
  },
  {
    title: "Junior Frontend Developer",
    company: "WebLabs",
    role: "frontend",
    description: "Perfecto para recién graduados. Aprenderás con un equipo senior."
  }
];

function renderJobs(roleFilter = 'all') {
  const container = document.getElementById('jobs-container');
  container.innerHTML = '';

  const filteredJobs = roleFilter === 'all'
    ? jobs
    : jobs.filter(job => job.role === roleFilter);

  filteredJobs.forEach(job => {
    const card = document.createElement('div');
    card.className = 'job-card';
    card.innerHTML = `
      <span class="role">${job.role.toUpperCase()}</span>
      <h3>${job.title}</h3>
      <p><strong>${job.company}</strong></p>
      <p>${job.description}</p>
    `;
    container.appendChild(card);
  });
}

// Filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderJobs(btn.dataset.role);
  });
});

// Cargar todas al inicio
renderJobs();