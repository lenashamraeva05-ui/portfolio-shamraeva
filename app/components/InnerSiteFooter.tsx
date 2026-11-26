"use client";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Link from "./StaticLink";
import "./InnerSiteFooter.css";

export default function InnerSiteFooter() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <footer className="portfolio-inner-footer">
    <div className="portfolio-inner-footer-content">
      <div className="portfolio-footer-contact"><h2>Let’s make something useful.</h2><a href="https://calendly.com/lena-shamraeva-05/interview-with-elena-shamraeva" target="_blank" rel="noreferrer">Book a conversation<ArrowUpRight size={18} aria-hidden="true" /></a></div>
      <div className="portfolio-footer-bottom"><p>© 2026 Helen Shamraeva<span>Product designer · Eastbourne, UK</span></p><nav aria-label="Footer navigation"><Link href="/#work">Work</Link><Link href="/#contact">Contact</Link><Link href="/resume/">Resume</Link><Link href="/about/">About</Link></nav></div>
    </div>
  </footer>;
}
