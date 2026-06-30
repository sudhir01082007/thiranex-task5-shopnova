/**
 * router.js — Client-Side Router Module
 * Hash-based routing with no page reloads.
 * Routes: / | /products | /products/:id | /about | /contact
 */

const Router = (() => {
  const routes = {};
  let currentPath = '';

  /* ---- Register a route ---- */
  function on(path, handler) {
    routes[path] = handler;
  }

  /* ---- Parse current hash path ---- */
  function parsePath() {
    const hash = window.location.hash || '#/';
    return hash.replace('#', '') || '/';
  }

  /* ---- Match route (supports :param) ---- */
  function matchRoute(path) {
    // Exact match
    if (routes[path]) return { handler: routes[path], params: {} };

    // Param match e.g. /products/5
    for (const pattern of Object.keys(routes)) {
      const patternParts = pattern.split('/');
      const pathParts    = path.split('/');
      if (patternParts.length !== pathParts.length) continue;

      const params = {};
      let matched = true;
      for (let i = 0; i < patternParts.length; i++) {
        if (patternParts[i].startsWith(':')) {
          params[patternParts[i].slice(1)] = pathParts[i];
        } else if (patternParts[i] !== pathParts[i]) {
          matched = false; break;
        }
      }
      if (matched) return { handler: routes[pattern], params };
    }
    return null;
  }

  /* ---- Navigate to path ---- */
  function navigate(path) {
    window.location.hash = path;
  }

  /* ---- Run the router ---- */
  function resolve() {
    const path = parsePath();
    if (path === currentPath) return;
    currentPath = path;

    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update active nav link
    document.querySelectorAll('.nav-a').forEach(a => {
      a.classList.remove('active');
      const href = a.getAttribute('href').replace('#', '');
      if (href === '/' && path === '/') a.classList.add('active');
      else if (href !== '/' && path.startsWith(href)) a.classList.add('active');
    });

    const match = matchRoute(path);
    const app   = document.getElementById('app');

    if (match) {
      app.innerHTML = '<div class="section" style="text-align:center;padding:100px 24px;color:var(--text2)">Loading…</div>';
      // Small delay gives a page-transition feel
      setTimeout(() => {
        app.classList.remove('fade-in');
        void app.offsetWidth; // reflow
        app.classList.add('fade-in');
        match.handler(match.params);
      }, 80);
    } else {
      app.innerHTML = `
        <div class="section" style="text-align:center;padding:120px 24px;">
          <div style="font-size:5rem;">🔍</div>
          <h1 style="font-size:2.5rem;margin:20px 0;font-family:'Outfit',sans-serif;">404 – Page Not Found</h1>
          <p style="color:var(--text2);margin-bottom:32px;">The page you're looking for doesn't exist.</p>
          <a href="#/" class="btn-primary">Go Home</a>
        </div>`;
    }
  }

  /* ---- Init ---- */
  function init() {
    window.addEventListener('hashchange', resolve);
    resolve(); // Run on load
  }

  return { on, navigate, init };
})();
