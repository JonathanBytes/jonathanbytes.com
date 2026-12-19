"use client";

import { DocSearchButton } from "@docsearch/react/button";
import { useDocSearchKeyboardEvents } from "@docsearch/react/useDocSearchKeyboardEvents";
import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { createPortal, preconnect } from "react-dom";
import "./style.css";

const SEARCH_API_KEY = process.env.NEXT_PUBLIC_ALGOLIA_KEY;
const SEARCH_APP_ID = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID;

const BUTTON_TRANSLATIONS = {
  buttonText: "Buscar",
  buttonAriaLabel: "Buscar en el blog",
};

// The modal is most of DocSearch's code, so it is only downloaded when the
// button is hovered or focused, or a search shortcut is pressed.
const loadModal = () => import("@docsearch/react/modal");
const DocSearchModal = lazy(() =>
  loadModal().then((module) => ({ default: module.DocSearchModal })),
);

export function Search() {
  if (!SEARCH_APP_ID || !SEARCH_API_KEY) return null;
  return <DocSearch />;
}

// Same states as DocSearch's own <DocSearch> component: "ready" (closed),
// "modal-search" and "modal-askai".
function DocSearch() {
  const [state, setState] = useState("ready");
  const [initialQuery, setInitialQuery] = useState("");
  const searchButtonRef = useRef(null);
  const isOpen = state !== "ready";
  const isAskAiActive = state === "modal-askai";

  const openModal = useCallback(() => setState("modal-search"), []);
  const closeModal = useCallback(() => {
    setState("ready");
    setInitialQuery("");
  }, []);
  // Typing while the button has focus opens the modal with that character.
  const openModalWithInput = useCallback((event) => {
    setState("modal-search");
    setInitialQuery(event.key);
  }, []);
  const toggleAskAi = useCallback(
    (active) => setState(active ? "modal-askai" : "modal-search"),
    [],
  );

  useDocSearchKeyboardEvents({
    isOpen,
    onOpen: openModal,
    onClose: closeModal,
    onInput: openModalWithInput,
    searchButtonRef,
    isAskAiActive,
    onAskAiToggle: toggleAskAi,
  });

  preconnect(`https://${SEARCH_APP_ID}-dsn.algolia.net`, {
    crossOrigin: "anonymous",
  });

  return (
    <>
      <DocSearchButton
        ref={searchButtonRef}
        translations={BUTTON_TRANSLATIONS}
        onClick={openModal}
        onPointerEnter={loadModal}
        onFocus={loadModal}
      />
      {isOpen &&
        createPortal(
          <Suspense fallback={null}>
            <DocSearchModal
              appId={SEARCH_APP_ID}
              apiKey={SEARCH_API_KEY}
              indices={["jonathanbytes"]}
              placeholder="Buscar en el blog"
              initialScrollY={window.scrollY}
              initialQuery={initialQuery}
              isAskAiActive={isAskAiActive}
              onAskAiToggle={toggleAskAi}
              onClose={closeModal}
            />
          </Suspense>,
          document.body,
        )}
    </>
  );
}
