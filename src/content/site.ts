// Everything you change lives in this file: brand, theme, links and all page copy.
// The product (Mergewren) and its company are fictional placeholders.
import { GitMerge, Languages, Mail, Megaphone, PenLine, ShieldCheck, type LucideIcon } from "lucide-react";

export const site = {
  name: "Mergewren",
  tagline: "Release notes that write themselves",
  description:
    "Mergewren is a (fictional) AI assistant that turns your merged pull requests into changelogs, release emails and in-app updates, so you can ship and tell people about it in the same afternoon.",
  url: "https://example.com", // your production domain, no trailing slash (canonical links, sitemap)
  company: "Mergewren Labs (fictional)",
  contactEmail: "hello@example.com",
  legalUpdated: "December 5, 2026",
  footerNote: "Built with Launch Kit Lite.",

  theme: "orbit", // "orbit", "cinder" or "matcha" (see src/lib/themes.ts)

  // Waitlist: the form POSTs here (Formspree, Tally, Buttondown, Google Forms, ...).
  // Leave empty and the form stays disabled with a short note, so the demo never collects emails.
  waitlist: {
    formAction: "",
    emailField: "email",
    title: "Be first in line",
    note: "No spam. One email when your invite is ready.",
    button: "Join the waitlist",
    demoNote: "Demo: set waitlist.formAction in src/content/site.ts to collect emails.",
  },
};

export const nav = {
  links: [
    { href: "/#features", label: "Features" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/#faq", label: "FAQ" },
  ],
  cta: { href: "/#waitlist", label: "Join waitlist" },
  menuLabel: "Menu",
};

export const hero = {
  eyebrow: "Now in private beta",
  title: "Ship on Friday.",
  titleAccent: "Announce it before lunch.",
  body: "Mergewren reads what you merged, writes the changelog, the release email and the in-app note in your voice, and waits for one click from you.",
  primary: { label: "Join the waitlist", href: "#waitlist" },
  secondary: { label: "See features", href: "#features" },
  proof: "1,200+ indie makers on the waitlist (demo number)",
};

export const sections = {
  features: { eyebrow: "Features", title: "Everything between merge and announcement", body: "Mergewren does the writing. You keep the final say." },
  pricing: { eyebrow: "Pricing", title: "Simple plans that grow with you", body: "Prices are placeholders." },
  faq: { eyebrow: "FAQ", title: "Questions, answered" },
};

export const features: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: GitMerge, title: "Reads your merges", body: "Connect a repo and Mergewren groups merged pull requests into features, fixes and chores, then drafts the notes." },
  { icon: PenLine, title: "Writes in your voice", body: "Give it three past posts. It learns your tone and keeps jargon out of customer-facing notes." },
  { icon: Mail, title: "Release email, drafted", body: "A ready-to-send email for each release, with a plain-text twin." },
  { icon: Megaphone, title: "In-app announcements", body: "A small widget shows what's new to signed-in users." },
  { icon: ShieldCheck, title: "You approve everything", body: "Nothing goes out until you click publish." },
  { icon: Languages, title: "12 languages", body: "Translate once; every locale's changelog stays in sync." },
];

export const pricing = {
  perMonth: "/month",
  popular: "Most popular",
  tiers: [
    {
      name: "Starter",
      price: 0,
      blurb: "For side projects finding their first users.",
      features: ["1 repository", "Changelog page", "Release email drafts", "Community support"],
      cta: { label: "Join the waitlist", href: "#waitlist" },
      featured: false,
    },
    {
      name: "Maker",
      price: 19,
      blurb: "For solo founders who ship every week.",
      features: ["5 repositories", "In-app widget", "Custom voice", "12 languages", "Email support"],
      cta: { label: "Get early access", href: "#waitlist" }, // point at your checkout link
      featured: true,
    },
    {
      name: "Studio",
      price: 49,
      blurb: "For small teams with several products.",
      features: ["Unlimited repositories", "Team approvals", "Custom domain", "Priority support"],
      cta: { label: "Talk to us", href: "mailto:hello@example.com" },
      featured: false,
    },
  ],
};

export const faq = [
  { q: "Is Mergewren a real product?", a: "No. Mergewren is a fictional product used to show this landing page template. Swap in your own copy in src/content/site.ts." },
  { q: "Does Mergewren post anything without asking?", a: "Never. Every draft waits for your approval, and you can edit any line first." },
  { q: "Can I cancel any time?", a: "Yes. Plans are monthly and you can cancel from your account settings." },
  { q: "Do you store my source code?", a: "Mergewren reads pull request titles and descriptions only, never your source files." },
  { q: "When does the beta open?", a: "Invites go out in small batches. Join the waitlist and we'll email you once." },
];

export const notFound = {
  title: "This page drifted off",
  body: "The link may be old, or the page moved.",
  back: "Back to home",
};

export const legal = {
  draftNote: "Placeholder text for a fictional company. It is not legal advice. Write your own before you publish.",
  updatedLabel: "Last updated",
};
