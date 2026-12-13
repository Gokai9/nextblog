'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Drawer, DrawerClose } from "./ui/Drawer";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

function NavLink({ link, isActive }: { link: { href: string; label: string }; isActive: boolean }) {
  return (
    <Link
      href={link.href}
      aria-current={isActive ? "page" : undefined}
      className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ease-out motion-reduce:transition-none ${
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-tertiary"
      }`}
    >
      {link.label}
    </Link>
  );
}

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 inset-s-0 z-20 w-full border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between p-4">
        <Link href="/" className="text-xl font-bold text-foreground">
          Sim
        </Link>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
          aria-label="Toggle navigation menu"
          className="grid justify-items-center gap-1.5 p-2 md:hidden"
        >
          <span
            className={`h-1 w-8 rounded-full bg-foreground transition-transform duration-200 ${
              drawerOpen ? "translate-y-2.5 rotate-45" : ""
            }`}
          />
          <span
            className={`h-1 w-8 rounded-full bg-foreground transition-transform duration-200 ${
              drawerOpen ? "scale-x-0" : ""
            }`}
          />
          <span
            className={`h-1 w-8 rounded-full bg-foreground transition-transform duration-200 ${
              drawerOpen ? "-translate-y-2.5 -rotate-45" : ""
            }`}
          />
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <NavLink key={link.href} link={link} isActive={isActive} />
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
      >
        <DrawerClose onClose={() => setDrawerOpen(false)} />
        <nav className="p-4">
          <ul className="flex flex-col space-y-1 font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-md px-3 py-2 ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-tertiary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Drawer>
    </header>
  );
}
