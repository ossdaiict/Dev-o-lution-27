/**
 * Lets the rest of the page know when the loading screen starts to leave, so entrance
 * animation plays where people can see it instead of behind the loader.
 */
const EVENT = "loader:exit";

export function announceLoaderExit() {
  const root = document.documentElement;
  if (root.dataset.loaded) return;
  root.dataset.loaded = "true";
  window.dispatchEvent(new Event(EVENT));
}

/** Runs `fn` once the loader is leaving (straight away if it already has). Returns a cancel function. */
export function afterLoader(fn: () => void) {
  if (document.documentElement.dataset.loaded) {
    fn();
    return () => {};
  }
  window.addEventListener(EVENT, fn, { once: true });
  return () => window.removeEventListener(EVENT, fn);
}
