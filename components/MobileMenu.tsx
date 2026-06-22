"use client";

import Link from "next/link";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type MobileMenuProps = {
  nav: NavItem[];
  quoteHref: string;
  quoteLabel: string;
};

export function MobileMenu({ nav, quoteHref, quoteLabel }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`mobile-menu ${open ? "open" : ""}`}>
      <button
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="mobile-menu-toggle"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <span />
        <span />
        <span />
      </button>
      <div className="mobile-menu-panel">
        <nav aria-label="Mobile navigation">
          {nav.map((item) => (
            <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="mobile-menu-quote" href={quoteHref} onClick={() => setOpen(false)}>
          {quoteLabel}
        </Link>
      </div>
    </div>
  );
}
