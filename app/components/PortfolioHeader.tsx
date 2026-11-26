"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "@/app/components/StaticLink";
import MotionSystem from "./MotionSystem";

export default function PortfolioHeader() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [contactOpen, setContactOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("work");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const updateSection = () => {
      const contact = document.getElementById("contact");
      const activationLine = Math.max((headerRef.current?.getBoundingClientRect().bottom ?? 0) + 24, window.innerHeight * 0.35);
      setActiveSection(contact && contact.getBoundingClientRect().top <= activationLine ? "contact" : "work");
    };
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    window.addEventListener("hashchange", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
      window.removeEventListener("hashchange", updateSection);
    };
  }, [pathname]);

  useEffect(() => {
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setContactOpen(false);
      setNavOpen(false);
    };
    const closeOutside = (event: PointerEvent) => {
      if (headerRef.current?.contains(event.target as Node)) return;
      setContactOpen(false);
      setNavOpen(false);
    };
    window.addEventListener("keydown", closeMenu);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      window.removeEventListener("keydown", closeMenu);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, []);

  return (
    <>
      <MotionSystem />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header ref={headerRef} className={`site-header ${scrolled ? "is-scrolled" : ""} ${navOpen ? "is-menu-open" : ""}`}>
        <Link prefetch={true} className="mark" href="/" aria-label="Helen Shamraeva - home">
          <span className="mark-greeting">Hey, I&apos;m</span>
          <span className="intro-avatar" aria-hidden="true" />
          <span className="mark-name">Helen</span>
        </Link>

        <nav aria-label="Primary navigation" id="primary-navigation">
          <Link prefetch={true} href="/#work" aria-current={((pathname === "/" && activeSection === "work") || pathname.startsWith("/work/")) ? "location" : undefined} onClick={() => setNavOpen(false)}>Work</Link>
          <Link prefetch={true} href="/#contact" aria-current={pathname === "/" && activeSection === "contact" ? "location" : undefined} onClick={() => setNavOpen(false)}>Contact</Link>
          <Link prefetch={true} href="/resume/" aria-current={pathname === "/resume" ? "page" : undefined} onClick={() => setNavOpen(false)}>Resume</Link>
          <Link prefetch={true} href="/about/" aria-current={pathname === "/about" ? "page" : undefined} onClick={() => setNavOpen(false)}>About</Link>
        </nav>

        <div className="header-actions">
          <button
            className="mobile-nav-trigger"
            type="button"
            aria-label={navOpen ? "Close navigation" : "Open navigation"}
            aria-controls="primary-navigation"
            aria-expanded={navOpen}
            onClick={() => {
              setNavOpen((value) => !value);
              setContactOpen(false);
            }}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <div
            className={`contact-menu ${contactOpen ? "is-open" : ""}`}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse" || !window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)").matches) return;
              setContactOpen(true);
              setNavOpen(false);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse" && window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)").matches) setContactOpen(false);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setContactOpen(false);
            }}
          >
            <button
              className="contact-trigger"
              type="button"
              aria-controls="contact-options"
              aria-expanded={contactOpen}
              onClick={(event) => {
                const desktopHover = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)").matches;
                setContactOpen((value) => desktopHover && event.detail > 0 ? true : !value);
                setNavOpen(false);
              }}
            >
              <span>Let&apos;s chat</span><b aria-hidden="true">↗</b>
            </button>
            <div className="contact-popover" id="contact-options" inert={!contactOpen}>
              <a href="https://calendly.com/lena-shamraeva-05/interview-with-elena-shamraeva" target="_blank" rel="noreferrer" onClick={() => setContactOpen(false)}>
                <i aria-hidden="true">↗</i><span>Book a call</span>
              </a>
              <a href="mailto:lena.shamraeva.05@gmail.com" onClick={() => setContactOpen(false)}>
                <i aria-hidden="true">@</i><span>Email me</span>
              </a>
              <a href="tel:+447956042838" onClick={() => setContactOpen(false)}>
                <i aria-hidden="true">tel</i><span>+44 7956 042838</span>
              </a>
              <a href="https://www.linkedin.com/in/elena-shamraeva-a73464393" target="_blank" rel="noreferrer" onClick={() => setContactOpen(false)}>
                <i aria-hidden="true">in</i><span>LinkedIn</span>
              </a>
              <a href="https://t.me/ftr0ys_emmm" target="_blank" rel="noreferrer" onClick={() => setContactOpen(false)}>
                <i aria-hidden="true">tg</i><span>Telegram</span>
              </a>
              <a href="https://wa.me/447956042838" target="_blank" rel="noreferrer" onClick={() => setContactOpen(false)}>
                <i aria-hidden="true">wa</i><span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
