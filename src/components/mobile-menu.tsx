"use client";

import { NavLink } from "./nav-link";
import { MenuIcon, XIcon } from "lucide-react";
import { nav } from "@/content/site";

const close = () => document.getElementById("mobile-menu")?.hidePopover();

// Below 1024px the header links move into this native popover (Esc and outside click close it).
export function MobileMenu() {
  return (
    <>
      <button
        type="button"
        popoverTarget="mobile-menu"
        aria-label={nav.menuLabel}
        className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
      >
        <MenuIcon className="size-5" aria-hidden />
      </button>
      <div id="mobile-menu" popover="auto" aria-label={nav.menuLabel} className="fixed inset-auto top-18 right-4 m-0 w-[min(calc(100vw-2rem),320px)] rounded-2xl border border-border bg-popover p-3 text-popover-foreground shadow-2xl">
        <div className="mb-1 flex items-center justify-between pl-3">
          <span className="text-sm font-semibold">{nav.menuLabel}</span>
          <button type="button" popoverTarget="mobile-menu" popoverTargetAction="hide" aria-label="Close menu" className="inline-flex size-11 items-center justify-center rounded-full hover:bg-muted">
            <XIcon className="size-5" aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {nav.links.map((n) => (
              <li key={n.href}>
                <NavLink href={n.href} onClick={close} className="flex min-h-11 items-center rounded-lg px-3 text-base hover:bg-muted">
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <NavLink href={nav.cta.href} onClick={close} className="mt-2 flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground hover:opacity-90">
          {nav.cta.label}
        </NavLink>
      </div>
    </>
  );
}
