// Theme preferences are stored in localStorage and applied to <html> as
// `data-theme` (the resolved "light" | "dark") and `data-scheme` (the palette).
// Nothing here depends on the request, so every page can be statically rendered.

export const THEMES = ["light", "dark", "system"];
export const COLOR_SCHEMES = ["gruvbox", "catppuccin"];
export const DEFAULT_THEME = "system";
export const DEFAULT_COLOR_SCHEME = "gruvbox";
export const THEME_STORAGE_KEY = "theme";
export const COLOR_SCHEME_STORAGE_KEY = "colorScheme";
export const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

const json = JSON.stringify;

// Inlined in <head> so the saved palette is applied before the first paint.
// Stored values are checked against the allowed lists before touching the DOM.
// Preferences saved by the previous cookie-based switcher (same names) are
// moved to localStorage once, so returning visitors keep their choice.
export const themeInitScript = `(() => {
  const keys = [${json(THEME_STORAGE_KEY)}, ${json(COLOR_SCHEME_STORAGE_KEY)}];
  let theme, scheme;
  try {
    for (const key of keys) {
      const cookie = document.cookie.match(new RegExp("(?:^|; )" + key + "=([^;]*)"));
      if (!cookie) continue;
      document.cookie = key + "=; Max-Age=0; Path=/";
      if (localStorage.getItem(key) === null) localStorage.setItem(key, cookie[1]);
    }
    theme = localStorage.getItem(keys[0]);
    scheme = localStorage.getItem(keys[1]);
  } catch {}
  if (!${json(THEMES)}.includes(theme)) theme = ${json(DEFAULT_THEME)};
  if (!${json(COLOR_SCHEMES)}.includes(scheme)) scheme = ${json(DEFAULT_COLOR_SCHEME)};
  if (theme === "system") {
    theme = matchMedia(${json(DARK_MEDIA_QUERY)}).matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.scheme = scheme;
})();`;
