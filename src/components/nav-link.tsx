"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

// On the home page "/#pricing" becomes a plain "#pricing" jump, so a ?theme= link still scrolls to the section.
export function NavLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const onHome = usePathname() === "/";
  if (onHome && href.startsWith("/#")) return <a href={href.slice(1)} {...props} />;
  return <Link href={href} {...props} />;
}
