"use client";

import Link from "@/components/AppLink";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function AdminNav({ items }: { items: { href: string; label: string; icon: ReactNode }[] }) {
  const path = usePathname();
  return (
    <nav className="adm__nav" aria-label="Admin">
      {items.map((i) => {
        const on = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} className={on ? "is-active" : undefined} aria-current={on ? "page" : undefined}>
            {i.icon}<span>{i.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
