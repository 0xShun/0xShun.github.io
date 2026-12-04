(function() {
  const THEME_KEY = 'site-theme';
  const DARK_THEME = 'dark';
  const LIGHT_THEME = 'light';
  let currentTheme = localStorage.getItem(THEME_KEY) === LIGHT_THEME ? LIGHT_THEME : DARK_THEME;

  function applyTheme() {
    document.documentElement.dataset.theme = currentTheme;
    document.documentElement.style.colorScheme = currentTheme;
  }

  function updateToggleButton() {
    const toggleButton = document.getElementById('themeToggle');
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');

    if (!toggleButton || !sunIcon || !moonIcon) {
      throw new Error('The light and dark mode toggle is missing required elements.');
    }

    const isLightMode = currentTheme === LIGHT_THEME;
    sunIcon.classList.toggle('active', isLightMode);
    moonIcon.classList.toggle('active', !isLightMode);
    toggleButton.setAttribute('aria-pressed', String(isLightMode));
    toggleButton.title = `Switch to ${isLightMode ? DARK_THEME : LIGHT_THEME} mode`;
  }

  function setTheme(theme) {
    if (theme !== DARK_THEME && theme !== LIGHT_THEME) {
      throw new Error(`Unsupported color scheme: ${theme}`);
    }

    currentTheme = theme;
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme();
    updateToggleButton();
  }

  function toggleTheme() {
    setTheme(currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME);

    const toggleButton = document.getElementById('themeToggle');
    toggleButton.classList.add('switching');
    setTimeout(() => toggleButton.classList.remove('switching'), 300);
  }

  function initTheme() {
    applyTheme();
    updateToggleButton();
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme, { once: true });
  } else {
    initTheme();
  }

  window.cyberTheme = {
    toggle: toggleTheme,
    getCurrent: () => currentTheme,
    set: setTheme
  };
})();
