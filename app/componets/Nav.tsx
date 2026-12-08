 'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 inset-s-0 z-20 w-full border-b border-gray-200 bg-white dark:border-gray-600 dark:bg-gray-900">
      <div className="mx-auto flex w-full max-w-256.25 flex-wrap items-center justify-between p-4">
        <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
          Sim
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="grid justify-items-center gap-1.5 p-2 md:hidden"
        >
          <span
            className={`h-1 w-8 rounded-full bg-black transition-transform duration-200 dark:bg-white ${
              open ? "translate-y-2.5 rotate-45" : ""
            }`}
          />
          <span
            className={`h-1 w-8 rounded-full bg-black transition-transform duration-200 dark:bg-white ${
              open ? "scale-x-0" : ""
            }`}
          />
          <span
            className={`h-1 w-8 rounded-full bg-black transition-transform duration-200 dark:bg-white ${
              open ? "-translate-y-2.5 -rotate-45" : ""
            }`}
          />
        </button>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gray-900 text-white dark:bg-gray-700"
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile Dropdown Menu (inside fixed header so it stays aligned on scroll) */}
      {open && (
        <nav className="border-t border-gray-200 bg-gray-50 px-4 pb-4 pt-2 dark:border-gray-700 dark:bg-gray-800 md:hidden">
          <ul className="flex flex-col space-y-1 font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-md px-3 py-2 ${
                      isActive
                        ? "bg-blue-700 text-white"
                        : "text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}