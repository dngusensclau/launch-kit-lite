"use client";

import { useEffect, useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { MODE_KEY } from "@/lib/boot-script";

const EVENT = "lk-mode-change";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const useDark = () => useSyncExternalStore(subscribe, () => document.documentElement.classList.contains("dark"), () => false);

function setDark(dark: boolean, remember = true) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  if (remember) {
    try {
      localStorage.setItem(MODE_KEY, dark ? "dark" : "light");
    } catch {}
  }
  window.dispatchEvent(new Event(EVENT));
}

export function ModeToggle() {
  const dark = useDark();
  useEffect(() => {
    // Follow the system setting until the visitor picks a mode.
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      try {
        if (!localStorage.getItem(MODE_KEY)) setDark(mq.matches, false);
      } catch {}
    };
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, []);
  return (
    <button
      type="button"
      className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground backdrop-blur transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      onClick={() => setDark(!dark)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <SunIcon className="size-5" aria-hidden /> : <MoonIcon className="size-5" aria-hidden />}
    </button>
  );
}
