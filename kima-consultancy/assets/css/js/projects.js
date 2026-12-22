// Loads project data from data/projects.json and renders cards
export async function renderProjects() {
  try {
    const response = await fetch('data/projects.json');
    const data = await response.json();

    renderGroup('actualProjects', data.actual);
    renderGroup('projectReferences', data.references);
  } catch (error) {
    console.error('Failed to load projects:', error);
  }
}

function renderGroup(containerId, projects) {
  const container = document.getElementById(containerId);
  if (!container || !projects) return;

  container.innerHTML = projects
    .map(
      (p) => `
      <div class="project-card">
        <img class="project-image" src="${p.image}" alt="${p.imageAlt}" loading="lazy" />
        <div class="project-card-content">
        <span class="project-tag ${p.reference ? 'reference' : ''}">${p.tag}</span>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="project-meta">
          <i class="${p.icon}"></i> ${p.meta}
        </div>
        ${renderCredit(p)}
        </div>
      </div>
    `
    )
    .join('');
}

// Only photos from external sources carry attribution; our own illustrations don't.
function renderCredit(p) {
  if (!p.imageSource) return '';

  return `
        <p class="project-credit">
          Image: <a href="${p.imageSource}" target="_blank" rel="noopener noreferrer">${p.imageTitle}</a>
          by ${p.imageAuthor} · <a href="${p.imageLicenseUrl}" target="_blank" rel="license noopener noreferrer">${p.imageLicense}</a>
        </p>`;
}
