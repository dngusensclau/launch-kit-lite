import { site } from "@/content/site";

// A plain HTML form that POSTs to the service in site.ts (no JavaScript needed).
// With no URL set it stays disabled and says so, so the template never collects emails by accident.
export function WaitlistForm() {
  const w = site.waitlist;
  const off = !w.formAction;
  return (
    <form action={w.formAction || undefined} method="post" className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <label htmlFor="waitlist-email" className="sr-only">
        Email address
      </label>
      <input
        id="waitlist-email"
        name={w.emailField}
        type="email"
        required
        disabled={off}
        autoComplete="email"
        placeholder="you@company.com"
        aria-describedby="waitlist-note"
        className="h-12 min-w-0 rounded-full border border-input bg-background px-5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-70 sm:flex-1"
      />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button
        type="submit"
        disabled={off}
        className="h-12 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-70"
      >
        {w.button}
      </button>
      <p id="waitlist-note" className={off ? "basis-full text-sm text-muted-foreground" : "sr-only"}>
        {off ? w.demoNote : w.note}
      </p>
    </form>
  );
}
