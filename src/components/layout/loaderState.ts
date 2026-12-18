export const LOADER_KEY = "arpan:loader-seen";

/** True when the intro curtain will play on this page load (client only). */
export function willLoaderPlay(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return window.sessionStorage.getItem(LOADER_KEY) !== "1";
  } catch {
    return false;
  }
}
