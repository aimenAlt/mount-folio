/**
 * The system setting decides the theme until the visitor uses the switch. Their
 * choice is then kept in localStorage and wins. The inline script in index.html
 * applies it before first paint; this module handles changes after load.
 */
const KEY = 'theme';
const EVENT = 'themechange';
const BG = { light: '#F6F7FA', dark: '#10132A' };

const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)');

export function currentTheme() {
  return document.documentElement.dataset.theme || (systemDark().matches ? 'dark' : 'light');
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.content = BG[theme];
  });
  window.dispatchEvent(new Event(EVENT));
}

/** Loads the pictures of the theme about to appear and waits for the ones on screen, so none blinks. */
function preparePictures(theme) {
  const images = [...document.querySelectorAll(`.only-${theme} img`)];
  images.forEach((image) => { image.loading = 'eager'; });
  const onScreen = images.filter((image) => {
    const box = image.closest('.shot').getBoundingClientRect();
    return box.bottom > 0 && box.top < window.innerHeight;
  });
  const longEnough = new Promise((resolve) => { setTimeout(resolve, 500); });
  return Promise.race([Promise.all(onScreen.map((image) => image.decode().catch(() => {}))), longEnough]);
}

let switching = false;

/** Words, colors, pictures and the film change together: the browser fades from one theme to the other. */
export async function toggleTheme() {
  if (switching) return;
  switching = true;
  const theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage is blocked: the choice lasts for this page view.
  }
  await preparePictures(theme);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !still) document.startViewTransition(() => apply(theme));
  else apply(theme);
  switching = false;
}

/** Picks up a choice made in another tab, or on a page visited before coming back to this one. */
export function syncStoredTheme() {
  const sync = () => {
    try {
      const theme = localStorage.getItem(KEY);
      if (BG[theme] && theme !== document.documentElement.dataset.theme) apply(theme);
    } catch {
      // Storage is blocked: nothing to sync.
    }
  };
  window.addEventListener('storage', sync);
  window.addEventListener('pageshow', sync);
}

/** Calls `fn` when the theme on screen may have changed. Returns the cleanup. */
export function onThemeChange(fn) {
  const query = systemDark();
  query.addEventListener('change', fn);
  window.addEventListener(EVENT, fn);
  return () => {
    query.removeEventListener('change', fn);
    window.removeEventListener(EVENT, fn);
  };
}
