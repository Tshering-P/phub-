document.addEventListener('DOMContentLoaded', () => {
  const articles = document.querySelectorAll('main article');

  // Mark all articles as collapsible and collapse content initially
  articles.forEach(article => {
    article.classList.add('collapsible', 'collapsed');

    // Hide all children except the first <h3>
    Array.from(article.children).forEach((child, index) => {
      if (index !== 0) {
        child.style.display = 'none';
      }
    });
  });

  // Add click listener on all article <h3> headers to toggle collapse
  articles.forEach(article => {
    const header = article.querySelector('h3');
    if (!header) return;

    header.style.cursor = 'pointer';
    header.addEventListener('click', () => {
      article.classList.toggle('collapsed');
      const isCollapsed = article.classList.contains('collapsed');

      // Show or hide all children except the header
      Array.from(article.children).forEach((child, index) => {
        if (index !== 0) {
          child.style.display = isCollapsed ? 'none' : 'block';
        }
      });
    });
  });

  // Create and insert Expand All / Collapse All buttons
  const controller = document.createElement('div');
  controller.style.textAlign = "center";
  controller.style.marginBottom = "1rem";
  controller.innerHTML = `
    <button id="expandAll" aria-label="Expand all chapters">Expand All</button>
    <button id="collapseAll" aria-label="Collapse all chapters">Collapse All</button>
  `;
  const section = document.querySelector('main section');
  if (section) {
    section.prepend(controller);
  }

  // Button event handlers
  document.getElementById('expandAll').addEventListener('click', () => {
    articles.forEach(article => {
      article.classList.remove('collapsed');
      Array.from(article.children).forEach((child, index) => {
        if (index !== 0) child.style.display = 'block';
      });
    });
  });

  document.getElementById('collapseAll').addEventListener('click', () => {
    articles.forEach(article => {
      article.classList.add('collapsed');
      Array.from(article.children).forEach((child, index) => {
        if (index !== 0) child.style.display = 'none';
      });
    });
  });

  // Optional: Clicking header scrolls main content smoothly (already good)
  const mainHeader = document.querySelector('header h1');
  if (mainHeader) {
    mainHeader.style.cursor = 'pointer';
    mainHeader.addEventListener('click', () => {
      document.querySelector('main').scrollIntoView({ behavior: 'smooth' });
    });
  }
});
