"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteData } from "@/data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-navy-900/10 bg-cream-50/92 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        className="section-shell flex h-20 items-center justify-between"
        aria-label="Primary navigation"
      >
        <a href="#home" className="focus-ring group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/30 bg-navy-950 text-sm font-semibold text-cream-50">
            {siteData.advisor.shortName.replace(/\[|\]/g, "").slice(0, 2) ||
              "FA"}
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-navy-950">
              {siteData.advisor.name}
            </span>
            <span className="block text-xs text-charcoal/65">
              {siteData.advisor.brand}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {siteData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring text-sm font-medium text-charcoal/75 transition hover:text-navy-950"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="focus-ring hidden rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-cream-50 shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 lg:inline-flex"
        >
          Let&apos;s Talk
        </a>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/10 bg-cream-50 text-navy-950 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        className={`lg:hidden ${
          open ? "block" : "hidden"
        } border-t border-navy-950/10 bg-cream-50 shadow-soft`}
      >
        <div className="section-shell flex flex-col gap-1 py-4">
          {siteData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="focus-ring rounded-md px-2 py-3 text-base font-medium text-navy-950"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="focus-ring mt-3 inline-flex justify-center rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-cream-50"
          >
            Contact Me
          </a>
        </div>
      </div>
    </header>
  );
}
