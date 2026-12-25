"use client";

import React, { useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

function applyTheme(nextDark: boolean) {
  document.documentElement.classList.toggle("dark", nextDark);
  try {
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export default function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const isAnimatingRef = useRef(false);

  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const handleToggle = async () => {
    if (isAnimatingRef.current) return;

    const nextDark = !document.documentElement.classList.contains("dark");
    const button = buttonRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (
      !button ||
      typeof document.startViewTransition !== "function" ||
      prefersReducedMotion
    ) {
      applyTheme(nextDark);
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius =
      Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      ) + 24;

    isAnimatingRef.current = true;
    document.documentElement.classList.add("theme-transitioning");

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        applyTheme(nextDark);
      });
    });

    try {
      await transition.ready;

      const anim = document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 750,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
          pseudoElement: "::view-transition-new(root)",
        },
      );

      await anim.finished;
    } catch {
      // Ignore interrupted view transitions
    } finally {
      try {
        await transition.finished;
      } catch {
        // Ignore interrupted view transitions
      }
      document.documentElement.classList.remove("theme-transitioning");
      isAnimatingRef.current = false;
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] md:right-6 md:bottom-24 z-[96] w-12 h-12 rounded-full flex items-center justify-center bg-white/85 dark:bg-[#0B2545]/92 backdrop-blur-xl border border-slate-200/90 dark:border-white/15 text-[#0B2545] dark:text-amber-300 shadow-[0_12px_28px_-8px_rgba(11,37,69,0.28)] dark:shadow-[0_12px_28px_-8px_rgba(2,6,23,0.65)] hover:scale-105 active:scale-95 transition-transform cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0E4D7B]/25 dark:focus-visible:ring-sky-400/35"
    >
      <Moon className="w-5 h-5 scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
      <Sun className="w-5 h-5 absolute scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" />
    </button>
  );
}
