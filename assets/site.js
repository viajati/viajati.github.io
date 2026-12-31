/* Progressive enhancement: all portfolio content remains available without JS. */
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
const filters = document.querySelector('.filters');
const count = document.querySelector('[data-count]');
if (filters && count) {
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const projects = [...document.querySelectorAll('.project[data-category]')];
  filters.hidden = false;
  function filterProjects(category) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    let shown = 0;
    for (const project of projects) {
      const match = category === 'all' || project.dataset.category.split(' ').includes(category);
      project.hidden = !match;
      if (match) shown++;
    }
    count.textContent = shown + (shown === 1 ? ' project' : ' projects');
  }
  buttons.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
  // Deep links always reveal the relevant project even after filtering.
  function revealHash() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.classList.contains('project') && target.hidden) {
      filterProjects('all');
      target.scrollIntoView({block:'start'});
    }
  }
  window.addEventListener('hashchange', revealHash);
  revealHash();
}
