"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "../motion/gsap";
import Roll from "../Roll";
import { navLinks, RESUME, socials } from "@/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menu = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Full-screen menu on small screens: the panel wipes down and links rise.
  useEffect(() => {
    const panel = menu.current;
    if (!panel) return;
    if (first.current) {
      first.current = false;
      return;
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const links = panel.querySelectorAll(".menu-link span, .menu-foot");
    if (open) {
      gsap
        .timeline()
        .set(panel, { display: "flex" })
        .fromTo(
          panel,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: reduce ? 0 : 0.8,
            ease: "expo.inOut",
          },
        )
        .fromTo(
          links,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: reduce ? 0 : 0.9,
            stagger: 0.06,
            ease: "expo.out",
          },
          reduce ? 0 : 0.35,
        );
    } else {
      gsap
        .timeline()
        .to(panel, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: reduce ? 0 : 0.6,
          ease: "expo.inOut",
        })
        .set(panel, { display: "none" });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    // Highlight the link for the section in the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <a className="nav-brand" href="#top" aria-label="April Li, home">
          <span className="nav-brand-mark">AL</span>
          <Roll>April Li</Roll>
        </a>
        <div className="nav-links">
          {navLinks.map((link, i) => (
            <a
              href={link.href}
              key={link.href}
              aria-current={active === link.href ? "true" : undefined}
            >
              <sup>0{i + 1}</sup>
              <Roll>{link.name}</Roll>
            </a>
          ))}
        </div>
        <a
          className="nav-cta"
          href={RESUME}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Roll>Résumé ↗</Roll>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <div
        id="mobile-menu"
        className="mobile-menu"
        ref={menu}
        aria-hidden={!open}
      >
        <div className="menu-links">
          {navLinks.map((link, i) => (
            <a
              className="menu-link"
              key={link.href}
              href={link.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span>
                <sup>0{i + 1}</sup>
                {link.name}
              </span>
            </a>
          ))}
        </div>
        <div className="menu-foot">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
            >
              {social.name} ↗
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
