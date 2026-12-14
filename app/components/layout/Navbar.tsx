"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import LogoMark from "../LogoMark";

const links = [
  { href: "#experience", name: "Experience" },
  { href: "#projects", name: "Projects" },
  { href: "#toolkit", name: "Toolkit" },
  { href: "#contact", name: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    // Highlight the link for the section in the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="container nav-inner" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="April Li, home">
          <LogoMark />
          April Li
        </a>
        <div className="nav-links">
          {links.map((link) => (
            <a
              href={link.href}
              key={link.href}
              aria-current={active === link.href ? "true" : undefined}
            >
              {link.name}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a
            href="/April_Li_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary button-sm"
          >
            Résumé
          </a>
          <a href="#contact" className="button button-primary button-sm">
            Get in touch <ArrowRight size={15} className="nudge" />
          </a>
          <button
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <div id="mobile-nav" className="mobile-nav" hidden={!open}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.name}
          </a>
        ))}
        <a
          href="/April_Li_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Résumé
        </a>
      </div>
    </header>
  );
}
