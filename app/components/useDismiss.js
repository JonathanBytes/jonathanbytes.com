"use client";

import { useEffect } from "react";

// While a popup is open, Escape closes it and returns focus to its trigger,
// and a press outside `containerRef` closes it.
export function useDismiss({ isOpen, setOpen, containerRef, triggerRef }) {
  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsidePress = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, setOpen, containerRef, triggerRef]);
}
