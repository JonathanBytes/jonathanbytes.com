"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";

const STRINGS = [
  "Code &#x1F4BB;",
  "Música &#x1F3B8;",
  "Astronomía &#x1F680;",
  "Naturaleza &#127807; &#x1F343;",
  "Tryhard &#x1F525;",
];

export default function AltText({ className }) {
  // Create reference to store the DOM element containing the animation
  const el = useRef(null);

  useEffect(() => {
    // Without motion, show every word at once instead of typing them.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.current.innerHTML = STRINGS.join(" · ");
      return;
    }
    const typed = new Typed(el.current, {
      strings: STRINGS,
      typeSpeed: 100,
      backSpeed: 30,
      backDelay: 1500,
      loop: true,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return <p ref={el} className={className} />;
}
