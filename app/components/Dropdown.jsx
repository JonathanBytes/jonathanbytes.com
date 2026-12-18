"use client";

import { useId, useRef, useState } from "react";
import { DownArrow } from "./Icons";
import ListItemLink from "./ListItemLink";
import { useDismiss } from "./useDismiss";

// Desktop: a popup that opens on hover, or on click/Enter for touch and
// keyboard users. Mobile: an accordion inside the drawer, toggled by the button.
const Dropdown = ({ type, onNavigate }) => {
  const isMobile = type === "mobile";
  const [isOpen, setIsOpen] = useState(false);
  const itemRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = useId();

  useDismiss({
    isOpen: isOpen && !isMobile,
    setOpen: setIsOpen,
    containerRef: itemRef,
    triggerRef: buttonRef,
  });

  const closeOnFocusLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  };

  const handleNavigate = () => {
    setIsOpen(false);
    onNavigate?.();
  };

  const linkClassName = isMobile ? "underlined" : "sideline";
  const menuClassName = isMobile
    ? "flex max-h-0 flex-col gap-2 overflow-hidden text-center transition-[max-height,opacity,translate,visibility] group-data-[open=true]:max-h-50"
    : "absolute left-0 bg-background shadow-sm transition-[opacity,translate,visibility] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100";

  return (
    <li
      ref={itemRef}
      data-open={isOpen}
      onBlur={isMobile ? undefined : closeOnFocusLeave}
      className={`group relative flex flex-col items-center ${isMobile ? "gap-4" : "gap-0"}`}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
        className="relative flex cursor-pointer gap-1 font-sans text-foreground"
      >
        Otros <DownArrow />
      </button>
      {/* Keeps the hover alive while the pointer moves down to the menu. */}
      {!isMobile && <div className="absolute -bottom-2 h-2 w-16" />}
      <ul
        id={menuId}
        className={`invisible top-8 -translate-y-2.5 rounded py-1 pr-6 pl-2 opacity-0 duration-300 group-data-[open=true]:visible group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100 ${menuClassName}`}
      >
        <ListItemLink
          onClick={handleNavigate}
          className={linkClassName}
          href="/blog"
        >
          Blog
        </ListItemLink>
        <ListItemLink
          onClick={handleNavigate}
          className={linkClassName}
          href="/gallery"
        >
          Galería
        </ListItemLink>
      </ul>
    </li>
  );
};

export default Dropdown;
