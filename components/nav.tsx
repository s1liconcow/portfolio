"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Arrow } from "./icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/articles", label: "Articles" },
  { href: "/about", label: "About" },
  { href: "/consulting", label: "Consulting" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-50 border-b border-ink-softrule bg-paper/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="edge flex h-[70px] items-center justify-between md:grid md:h-[82px] md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="David Challoner, home"
          onClick={() => setOpen(false)}
          className="justify-self-start font-display text-[36px] font-medium leading-none tracking-[-0.095em] md:text-[40px]"
        >
          DC<span className="text-vermilion">.</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="order-last -mr-2 flex size-11 items-center justify-center md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-6"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d={open ? "M4 4l16 16M4 20 20 4" : "M1 8h22M1 16h22"} />
          </svg>
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col items-start gap-2 border-b border-ink-softrule bg-paper px-[var(--page-x)] py-5 md:static md:flex md:flex-row md:items-center md:gap-[clamp(1.3rem,3vw,2.75rem)] md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="relative py-2 text-[17px] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-vermilion after:opacity-0 hover:text-oxblood aria-[current]:after:opacity-100 md:text-[15px]"
            >
              {label}
            </Link>
          ))}
        </nav>
        <a
          href="mailto:hello@challoner.dev"
          className="ml-auto mr-4 inline-flex items-center gap-3 rounded-[5px] border border-ink px-3 py-2 text-[13px] font-medium transition-colors hover:bg-ink hover:text-paper md:mr-0 md:px-4 md:py-2.5 md:text-sm"
        >
          Get in touch <Arrow className="size-4 -rotate-45" />
        </a>
      </div>
    </header>
  );
}
