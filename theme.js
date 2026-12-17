(function () {
  const root = document.documentElement;
  const embedded = window.parent !== window;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const themeKey = 'theme';
  let parentTheme = null;
  let toggle;

  function explicitTheme(value) {
    return value === 'light' || value === 'dark' ? value : null;
  }

  function readPreference() {
    try {
      return explicitTheme(localStorage.getItem(themeKey));
    } catch {
      return null;
    }
  }

  let preference = explicitTheme(new URLSearchParams(location.search).get('theme'))
    || readPreference();

  function render() {
    const theme = parentTheme || preference || (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    if (toggle) toggle.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'dark' ? '#1c1c1d' : '#ffffff';
  }

  if (embedded) root.dataset.embedded = '';
  if (system.addEventListener) system.addEventListener('change', render);
  else system.addListener(render);
  window.addEventListener('storage', event => {
    if (event.key !== themeKey && event.key !== null) return;
    preference = readPreference();
    render();
  });

  if (embedded) {
    let parentOrigin;
    try {
      const parentRoot = window.parent.document.documentElement;
      parentOrigin = window.parent.location.origin;
      function syncParent() {
        parentTheme = explicitTheme(parentRoot.dataset.theme);
        render();
      }
      syncParent();
      new MutationObserver(syncParent).observe(parentRoot, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    } catch {
      if (location.ancestorOrigins && location.ancestorOrigins.length) {
        parentOrigin = location.ancestorOrigins[0];
      } else if (document.referrer) {
        parentOrigin = new URL(document.referrer).origin;
      }
    }

    window.addEventListener('message', event => {
      if (event.source !== window.parent || (parentOrigin && event.origin !== parentOrigin)) return;
      const message = event.data;
      if (!message || message.type !== 'cladle-theme') return;
      const theme = explicitTheme(message.theme);
      if (!theme) return;
      parentTheme = theme;
      render();
    });

    document.addEventListener('DOMContentLoaded', () => {
      const page = document.querySelector('.page');
      let previousHeight;
      function sendHeight() {
        const height = Math.ceil(page.getBoundingClientRect().height);
        if (height === previousHeight) return;
        previousHeight = height;
        window.parent.postMessage({ type: 'cladle-height', height }, parentOrigin || '*');
      }
      new ResizeObserver(sendHeight).observe(page);
      sendHeight();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.getElementById('theme-toggle');
    toggle.hidden = embedded;
    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(themeKey, preference);
      } catch {
        // The toggle still works for this page when storage is unavailable.
      }
      render();
    });
    render();
  });
  render();
})();
