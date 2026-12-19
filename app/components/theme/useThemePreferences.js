"use client";

import { useSyncExternalStore } from "react";
import {
  COLOR_SCHEME_STORAGE_KEY,
  COLOR_SCHEMES,
  DARK_MEDIA_QUERY,
  DEFAULT_COLOR_SCHEME,
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  THEMES,
} from "@/lib/theme";

// One store shared by every theme control, so the desktop and mobile switches
// always show the same selection.
const listeners = new Set();
const serverPreferences = {
  theme: DEFAULT_THEME,
  colorScheme: DEFAULT_COLOR_SCHEME,
};
let preferences;
let darkQuery;

function readStored(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function getPreferences() {
  preferences ??= {
    theme: readStored(THEME_STORAGE_KEY, THEMES, DEFAULT_THEME),
    colorScheme: readStored(
      COLOR_SCHEME_STORAGE_KEY,
      COLOR_SCHEMES,
      DEFAULT_COLOR_SCHEME,
    ),
  };
  return preferences;
}

function applyTheme(theme) {
  const isDark = theme === "dark" || (theme === "system" && darkQuery.matches);
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
}

function handleSystemThemeChange() {
  if (getPreferences().theme === "system") applyTheme("system");
}

function update(key, storageKey, value) {
  preferences = { ...getPreferences(), [key]: value };
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    // Storage can be blocked; the choice still applies to this visit.
  }
  for (const listener of listeners) listener();
}

function subscribe(listener) {
  listeners.add(listener);
  if (listeners.size === 1) {
    darkQuery ??= matchMedia(DARK_MEDIA_QUERY);
    darkQuery.addEventListener("change", handleSystemThemeChange);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      darkQuery.removeEventListener("change", handleSystemThemeChange);
    }
  };
}

export function setTheme(theme) {
  darkQuery ??= matchMedia(DARK_MEDIA_QUERY);
  update("theme", THEME_STORAGE_KEY, theme);
  applyTheme(theme);
}

export function setColorScheme(colorScheme) {
  update("colorScheme", COLOR_SCHEME_STORAGE_KEY, colorScheme);
  document.documentElement.dataset.scheme = colorScheme;
}

export function useThemePreferences() {
  return useSyncExternalStore(
    subscribe,
    getPreferences,
    () => serverPreferences,
  );
}
