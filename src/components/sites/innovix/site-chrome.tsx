"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback } from "react";

import { MailIcon, PhoneIcon, InstagramIcon, HomeIcon, CalendarIcon } from "@/components/sites/innovix/icons";
import { NAV, SITE } from "@/lib/innovix-content";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Register", href: "/events" },
  { label: "Contact", href: "/contact" },
];

const DOCK_ITEMS = [
  { label: "Home", href: "/", Icon: HomeIcon },
  { label: "Register", href: "/events", Icon: CalendarIcon },
  { label: "Contact", href: "/contact", Icon: MailIcon },
];

export function SiteChrome() {
  const pathname = usePathname();

  const isActive = useCallback(
    (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href)),
    [pathname],
  );

  return (
    <header className="site-head">
      <div className="shell site-head__inner">
        <Link href="/" aria-label="INNOVIX 2K26 home" className="brand">
          <span className="brand__text">INNOVIX</span>
          <span className="brand__year">2K26</span>
        </Link>

        <nav aria-label="Main navigation" className="site-nav">
          {NAV.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="site-nav__link"
              data-active={isActive(item.href)}
            >
              {item.label}
            </Link>
          ))}
          <Link href={NAV.register.href} className="btn btn--fill">
            {NAV.register.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function MobileDock() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="dock" aria-label="Mobile navigation">
      {DOCK_ITEMS.map(({ label, href, Icon }) => (
        <Link key={href} href={href} className="dock__item" data-active={isActive(href)}>
          <Icon size={18} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="shell">
        <div className="site-foot__grid">
          <div>
            <p className="site-foot__brand">
              INNOVIX <span>2K26</span>
            </p>
            <p className="site-foot__note">
              The annual technical fest of the Department of Computer Science &amp; Engineering,
              HackerRank Club CSE, Guru Nanak Institute of Technology, Hyderabad.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2>Index</h2>
            <ul>
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2">
                  <MailIcon size={13} /> {SITE.email}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2">
                  <PhoneIcon size={13} /> +91 {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <InstagramIcon size={13} /> @hackerrank.cse
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-foot__base">
          <span>© 2026 HackerRank Club CSE · GNIT</span>
          <span className="site-watermark">Made by Rithwik</span>
          <span>29 December 2026 · Hyderabad</span>
        </div>
      </div>
    </footer>
  );
}

