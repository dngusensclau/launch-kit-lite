import Link from "next/link";
import { nav, site } from "@/content/site";
import { ModeToggle } from "./mode-toggle";
import { MobileMenu } from "./mobile-menu";
import { Logo } from "./logo";
import { NavLink } from "./nav-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-(--header-bg) backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center gap-2 rounded-md font-heading text-lg font-bold tracking-tight">
          <Logo className="size-7" />
          {site.name}
        </Link>
        <nav aria-label="Main" className="ml-6 hidden lg:block">
          <ul className="flex gap-1">
            {nav.links.map((n) => (
              <li key={n.href}>
                <NavLink href={n.href} className="inline-flex min-h-11 items-center rounded-md px-3 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground">
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          <NavLink href={nav.cta.href} className="hidden h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:inline-flex">
            {nav.cta.label}
          </NavLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
