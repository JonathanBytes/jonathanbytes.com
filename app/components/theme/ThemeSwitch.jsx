"use client";

import { Computer, Moon, Sun } from "../Icons";
import SelectThemeBox from "./SelectThemeBox";
import ThemeSwitchButton from "./ThemeSwitchButton";
import {
  setColorScheme,
  setTheme,
  useThemePreferences,
} from "./useThemePreferences";

const THEME_OPTIONS = [
  { value: "light", label: "Tema claro", Icon: Sun },
  { value: "dark", label: "Tema oscuro", Icon: Moon },
  { value: "system", label: "Tema del sistema", Icon: Computer },
];

const ThemeSwitch = ({ id, hidden, className = "" }) => {
  const { theme, colorScheme } = useThemePreferences();

  return (
    <div
      id={id}
      hidden={hidden}
      className={`mx-auto mb-2 flex w-fit flex-col items-center justify-center gap-2 ${className}`}
    >
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would add a border and legend for a three-button group */}
      <div
        role="group"
        aria-label="Modo de color"
        className="flex w-fit justify-center gap-1"
      >
        {THEME_OPTIONS.map(({ value, label, Icon }) => (
          <ThemeSwitchButton
            key={value}
            label={label}
            isSelected={theme === value}
            onClick={() => setTheme(value)}
          >
            <Icon />
          </ThemeSwitchButton>
        ))}
      </div>
      <SelectThemeBox
        value={colorScheme}
        onChange={(event) => setColorScheme(event.target.value)}
      />
    </div>
  );
};

export default ThemeSwitch;
