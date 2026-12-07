"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { mainNav, site, type NavGroup } from "@/lib/site";

const darkHeroPaths = ["/start-an-ev-charging-station"];

function isActive(pathname: string, group: NavGroup) {
  if (group.href) return pathname === group.href;
  return group.children?.some((c) => pathname.startsWith(c.href)) ?? false;
}

function DesktopDropdown({
  group,
  pathname,
  onDark,
}: {
  group: NavGroup;
  pathname: string;
  onDark: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-mint-dark ${
          isActive(pathname, group) ? (onDark ? "text-mint" : "text-mint-dark") : onDark ? "text-white" : "text-ink"
        }`}
      >
        {group.label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-1/2 w-80 -translate-x-1/2 pt-3"
          >
            <ul className="rounded-2xl border border-stone/10 bg-white p-2 shadow-xl shadow-ink/10">
              {group.children?.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 transition-colors hover:bg-mint-pale"
                  >
                    <span className="block text-sm font-semibold text-ink">
                      {child.label}
                    </span>
                    {child.description && (
                      <span className="mt-0.5 block text-xs text-stone">
                        {child.description}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;
  // Pages whose hero is dark need light navbar text until the bar turns solid.
  const onDark = !solid && darkHeroPaths.includes(pathname);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-stone/10 bg-warm-white/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-18 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Charge City home">
          <Image
            src="/images/brand/logo.png"
            alt=""
            width={795}
            height={682}
            priority
            className="h-9 w-auto"
          />
          <span
            className={`font-serif text-lg font-extrabold tracking-tight ${onDark ? "text-white" : "text-ink"}`}
          >
            CHARGE <span className="text-mint">CITY</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((group) =>
            group.children ? (
              <DesktopDropdown key={group.label} group={group} pathname={pathname} onDark={onDark} />
            ) : (
              <li key={group.label}>
                <Link
                  href={group.href!}
                  className={`rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-mint-dark ${
                    isActive(pathname, group) ? (onDark ? "text-mint" : "text-mint-dark") : onDark ? "text-white" : "text-ink"
                  }`}
                >
                  {group.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            href={site.portalUrl}
            variant={onDark ? "white-ghost" : "ghost"}
            className="hidden xl:inline-flex"
          >
            Login
          </Button>
          <Button href="/contact" variant="cta" className="whitespace-nowrap">
            Get a Quote
          </Button>
        </div>

        <button
          type="button"
          className={`-mr-2 rounded-full p-2 lg:hidden ${onDark ? "text-white" : "text-ink"}`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-y-auto bg-warm-white lg:hidden"
          >
            <div className="container-page space-y-6 py-6">
              {mainNav.map((group) =>
                group.children ? (
                  <div key={group.label}>
                    <p className="eyebrow mb-2">{group.label}</p>
                    <ul className="space-y-1">
                      {group.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-xl py-2 text-lg font-semibold text-ink"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link
                    key={group.label}
                    href={group.href!}
                    className="block text-lg font-semibold text-ink"
                  >
                    {group.label}
                  </Link>
                ),
              )}
              <div className="flex flex-col gap-3 border-t border-stone/15 pt-6">
                <Button href="/contact" variant="cta" size="lg">
                  Get a Quote
                </Button>
                <Button href={site.portalUrl} variant="ghost" size="lg">
                  Login to Portal
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export { Navbar };
