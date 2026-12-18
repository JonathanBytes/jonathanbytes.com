"use client";

import { useId, useRef, useState } from "react";
import { Pallette } from "../Icons";
import { useDismiss } from "../useDismiss";
import ThemeSwitch from "./ThemeSwitch";

const ThemeSwitchDesktop = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

  useDismiss({
    isOpen,
    setOpen: setIsOpen,
    containerRef,
    triggerRef: buttonRef,
  });

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Cambiar tema"
        title="Cambiar tema"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="size-6 cursor-pointer rounded-lg text-accent transition-transform active:scale-75"
      >
        <Pallette />
      </button>
      <ThemeSwitch
        id={panelId}
        hidden={!isOpen}
        className="absolute top-10 z-10 -translate-x-15 rounded-lg bg-foreground p-2"
      />
    </div>
  );
};

export default ThemeSwitchDesktop;
