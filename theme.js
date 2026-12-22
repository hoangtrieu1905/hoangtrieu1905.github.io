// Restore the palette before the stylesheet loads to avoid a flash on navigation.
(() => {
  const root = document.documentElement;
  const key = 'hoang-theme';
  try {
    if (localStorage.getItem(key) === 'light') root.dataset.theme = 'light';
  } catch {
    // The toggle still works when the browser blocks storage.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
    const moon = '<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>';

    function updateButton() {
      const light = root.dataset.theme === 'light';
      button.title = light ? 'Switch to dark mode' : 'Switch to light mode';
      button.setAttribute('aria-label', button.title);
      button.innerHTML = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">${light ? moon : sun}</svg>`;
    }

    let themeTimer;
    button.addEventListener('click', () => {
      root.classList.add('changing-theme');
      clearTimeout(themeTimer);
      themeTimer = setTimeout(() => root.classList.remove('changing-theme'), 400);
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      updateButton();
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // Keep the current page in the selected mode.
      }
    });
    updateButton();
    document.querySelector('.nav-inner').append(button);
  });
})();
