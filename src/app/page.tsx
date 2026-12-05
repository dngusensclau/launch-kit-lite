import { Check, Sparkles } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Backdrop } from "@/components/backdrop";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WaitlistForm } from "@/components/waitlist-form";
import { faq, features, hero, pricing, sections, site } from "@/content/site";

const pill = "inline-flex h-12 items-center justify-center rounded-full px-6 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function SectionHead({ id, eyebrow, title, body }: { id: string; eyebrow: string; title: string; body?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold tracking-wide text-accent-text uppercase">{eyebrow}</p>
      <h2 id={id} className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {body && <p className="mt-4 text-lg text-pretty text-muted-foreground">{body}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
          <Backdrop />
          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pt-12 pb-20 sm:px-6 sm:pt-20 sm:pb-28">
            <div className="glass w-full max-w-3xl rounded-3xl border border-white/25 p-6 text-center shadow-2xl sm:p-10">
              <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                <Sparkles className="size-4" aria-hidden /> {hero.eyebrow}
              </p>
              <h1 id="hero-title" className="font-heading text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl">
                {hero.title} <span className="text-gradient">{hero.titleAccent}</span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-lg text-pretty text-muted-foreground">{hero.body}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={hero.primary.href} className={`${pill} bg-primary text-primary-foreground shadow-lg hover:opacity-90`}>
                  {hero.primary.label}
                </a>
                <a href={hero.secondary.href} className={`${pill} border border-input bg-card text-card-foreground hover:bg-muted`}>
                  {hero.secondary.label}
                </a>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">{hero.proof}</p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead id="features-title" {...sections.features} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <li key={f.title} className="rounded-3xl border border-border bg-card p-6">
                  <span className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-heading text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-muted-foreground">{f.body}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Pricing */}
        <section id="pricing" aria-labelledby="pricing-title" className="bg-band py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHead id="pricing-title" {...sections.pricing} />
            <ul className="grid items-stretch gap-5 lg:grid-cols-3">
              {pricing.tiers.map((t) => (
                <li key={t.name} className={`relative flex flex-col rounded-3xl p-7 ${t.featured ? "gradient-border shadow-2xl" : "border border-border bg-card"}`}>
                  {t.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{pricing.popular}</span>
                  )}
                  <h3 className="font-heading text-xl font-bold">{t.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.blurb}</p>
                  <p className="mt-6 flex items-baseline gap-1">
                    <span className="font-heading text-5xl font-extrabold tracking-tight">${t.price}</span>
                    <span className="text-muted-foreground">{pricing.perMonth}</span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {t.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <Check className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden /> {f}
                      </li>
                    ))}
                  </ul>
                  <a href={t.cta.href} className={`${pill} mt-8 ${t.featured ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-input bg-background hover:bg-muted"}`}>
                    {t.cta.label}
                    <span className="sr-only"> ({t.name} plan)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
          <SectionHead id="faq-title" {...sections.faq} />
          <Accordion className="rounded-2xl border border-border bg-card px-5">
            {faq.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="min-h-11 py-4 text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Waitlist */}
        <section id="waitlist" aria-labelledby="waitlist-title" className="relative isolate overflow-hidden py-24">
          <Backdrop />
          <div className="glass relative mx-4 max-w-2xl rounded-3xl border border-white/25 p-6 text-center shadow-2xl sm:mx-auto sm:p-10">
            <h2 id="waitlist-title" className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {site.waitlist.title}
            </h2>
            <p className="mx-auto mt-3 mb-8 max-w-md text-muted-foreground">{site.waitlist.note}</p>
            <WaitlistForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
