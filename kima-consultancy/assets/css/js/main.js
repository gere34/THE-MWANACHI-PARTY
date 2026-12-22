import { initNavigation } from './navigation.js';
import { renderProjects } from './projects.js';
import { initContact } from './contact.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderProjects();
  initContact();
});