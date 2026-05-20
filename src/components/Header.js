'use client';

import { useState } from 'react';
import Link from 'next/link';

const navItems = [
  { label: 'Αρχική', href: '/' },
  { label: 'Υπηρεσίες', href: '/#υπηρεσίες' },
  { label: 'Νέα', href: '/news' },
  { label: 'Επικοινωνία', href: '/#επικοινωνία' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e2e0db]/60 bg-[#fafaf8]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group">
          <span className="block font-serif text-xl font-semibold tracking-tight text-[#111]">
            ATFgroup
          </span>
          <span className="block text-[11px] tracking-[0.12em] text-[#76726a] uppercase">
            Λογιστικές Υπηρεσίες
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="editorial-link text-[13px] font-medium tracking-wide text-[#45423b] uppercase transition-colors hover:text-[#111]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="tel:2310729960"
            className="ml-2 border border-[#1a1a1a] px-5 py-2 text-[12px] font-medium tracking-wider text-[#1a1a1a] uppercase transition-colors hover:bg-[#1a1a1a] hover:text-white"
          >
            231 072 9960
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex flex-col gap-[5px] md:hidden"
          aria-label="Menu"
        >
          <span className={`block h-[1.5px] w-6 bg-[#1a1a1a] transition-transform ${mobileOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block h-[1.5px] w-6 bg-[#1a1a1a] transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-[1.5px] w-6 bg-[#1a1a1a] transition-transform ${mobileOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-[#e2e0db]/60 bg-[#fafaf8] px-6 pb-8 pt-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-[15px] font-medium tracking-wide text-[#2d2b26]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:2310729960"
              className="mt-2 inline-block border border-[#1a1a1a] px-6 py-3 text-center text-[13px] font-medium tracking-wider text-[#1a1a1a] uppercase"
            >
              231 072 9960
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
