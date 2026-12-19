"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Hamburguer, MainLogo } from "./Icons";
import { DesktopNavBar, MobileNavBar } from "./NavBar";
import ThemeSwitchDesktop from "./theme/ThemeSwitchDesktop";
import { useDismiss } from "./useDismiss";

export default function Header() {
  const [isMobileNavVisible, setIsMobileNavVisible] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeMobileNav = () => setIsMobileNavVisible(false);

  // The backdrop covers everything outside the header, so in practice this
  // adds Escape to close the drawer and return focus to the menu button.
  useDismiss({
    isOpen: isMobileNavVisible,
    setOpen: setIsMobileNavVisible,
    containerRef: headerRef,
    triggerRef: menuButtonRef,
  });

  return (
    <header
      ref={headerRef}
      className="relative z-40 flex min-h-20 w-full max-w-4xl flex-wrap items-center justify-between px-4 py-4"
    >
      <Link href="/" className="flex items-center">
        <MainLogo className="text-xl" />
      </Link>

      <DesktopNavBar className="hidden items-center md:flex" />
      <div className="hidden items-center gap-2 md:flex">
        <ThemeSwitchDesktop />
        <a className="btn" href="mailto:contacto@jonathanbytes.com">
          Contáctame
        </a>
      </div>

      {/* Before the drawer, so Tab moves from the button into the open menu. */}
      <button
        ref={menuButtonRef}
        type="button"
        className={`hamburger-menu-btn z-30 flex aspect-square w-10 cursor-pointer items-center justify-center overflow-hidden border-0 bg-transparent p-0 md:hidden ${
          isMobileNavVisible ? "fixed top-5 right-4" : ""
        }`}
        onClick={() => setIsMobileNavVisible((visible) => !visible)}
        aria-controls="primary-navigation"
        aria-expanded={isMobileNavVisible}
      >
        <Hamburguer />
        <span className="sr-only">Menú</span>
      </button>

      {isMobileNavVisible && (
        <div
          className="fixed inset-0 z-10 bg-black/40 md:hidden"
          onClick={closeMobileNav}
          aria-hidden="true"
        />
      )}

      <MobileNavBar
        className="mobile-nav fixed top-0 right-0 z-20 min-w-40 bg-background/95 pt-20 text-xl font-bold backdrop-blur-xs md:hidden"
        data-visible={isMobileNavVisible}
        inert={!isMobileNavVisible}
        onNavigate={closeMobileNav}
      />
    </header>
  );
}
