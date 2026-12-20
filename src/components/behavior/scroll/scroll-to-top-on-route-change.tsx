"use client";

import {useLayoutEffect, useRef} from "react";
import {usePathname} from "next/navigation";
import {
  beginRouteNavigationScrollMode,
  resetScrollTopInstant,
  restoreSmoothScrollMode,
} from "@/components/behavior/scroll/instant-scroll-reset";

export function ScrollToTopOnRouteChange() {
  const pathname = usePathname();
  const previousPathRef = useRef(pathname);

  useLayoutEffect(() => {
    const main = document.getElementById("main-content");
    const header = document.querySelector("header");

    function keepFocusVisible({target}: FocusEvent) {
      if (
        !header ||
        !(target instanceof HTMLElement) ||
        target === main ||
        !target.matches(":focus-visible")
      ) {
        return;
      }

      if (target.getBoundingClientRect().top < header.getBoundingClientRect().bottom) {
        target.scrollIntoView({block: "center", behavior: "instant"});
      }
    }

    main?.addEventListener("focusin", keepFocusVisible);
    let previousScrollRestoration: ScrollRestoration | null = null;

    if ("scrollRestoration" in window.history) {
      previousScrollRestoration = window.history.scrollRestoration;
      window.history.scrollRestoration = "manual";
    }

    let restoreFrameId = 0;
    beginRouteNavigationScrollMode();
    const resetFrameId = window.requestAnimationFrame(() => {
      resetScrollTopInstant();
      restoreFrameId = window.requestAnimationFrame(restoreSmoothScrollMode);
    });

    return () => {
      main?.removeEventListener("focusin", keepFocusVisible);
      window.cancelAnimationFrame(resetFrameId);
      window.cancelAnimationFrame(restoreFrameId);

      if (previousScrollRestoration && "scrollRestoration" in window.history) {
        window.history.scrollRestoration = previousScrollRestoration;
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (previousPathRef.current === pathname) {
      return;
    }

    let restoreFrameId = 0;
    beginRouteNavigationScrollMode();
    resetScrollTopInstant();
    document.getElementById("main-content")?.focus({preventScroll: true});
    const settleFrameId = window.requestAnimationFrame(() => {
      restoreFrameId = window.requestAnimationFrame(restoreSmoothScrollMode);
    });
    previousPathRef.current = pathname;

    return () => {
      window.cancelAnimationFrame(settleFrameId);
      window.cancelAnimationFrame(restoreFrameId);
    };
  }, [pathname]);

  return null;
}
