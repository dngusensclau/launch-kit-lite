import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { legal, site } from "@/content/site";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <div className="hero-gradient mb-8 h-2 w-24 rounded-full" aria-hidden />
        <h1 className="font-heading text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {legal.updatedLabel} {site.legalUpdated}
        </p>
        <p className="mt-6 rounded-xl border border-border bg-secondary p-4 text-sm text-secondary-foreground">
          {legal.draftNote}
        </p>
        <div className="mt-10 space-y-6 leading-relaxed [&_a]:text-accent-text [&_a]:underline [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted-foreground">
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
