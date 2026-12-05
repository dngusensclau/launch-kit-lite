import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "@/content/site";
import { Backdrop } from "@/components/backdrop";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Page not found" }; // Next.js adds noindex to the 404 page itself

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="relative isolate flex flex-1 items-center justify-center overflow-hidden px-4 py-24">
        <Backdrop />
        <div className="glass relative max-w-md rounded-3xl border border-white/20 p-8 text-center shadow-2xl">
          <p className="font-heading text-7xl font-black text-gradient">404</p>
          <h1 className="mt-2 font-heading text-2xl font-bold">{notFound.title}</h1>
          <p className="mt-2 text-muted-foreground">{notFound.body}</p>
          <Link href="/" className="mt-6 inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90">
            {notFound.back}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
