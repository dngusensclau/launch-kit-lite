import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="hero-gradient h-1" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2">
          <Logo className="size-6" />
          <span>
            © {new Date().getFullYear()} {site.company}. {site.footerNote}
          </span>
        </div>
        <nav aria-label="Legal">
          <ul className="flex flex-wrap gap-x-2">
            <li><Link className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:text-foreground hover:underline" href="/privacy">Privacy</Link></li>
            <li><a className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:text-foreground hover:underline" href={`mailto:${site.contactEmail}`}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
