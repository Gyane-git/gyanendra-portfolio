"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Container from "@/components/Container";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/skills", "Skills"],
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/devmind", "DevMind"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 40;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          box-shadow: var(--shadow);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          padding: 1rem 0;
          transition: padding 0.3s ease;
        }

        .navbar.scrolled .navbar-inner {
          padding: 0.75rem 0;
        }

        .navbar-logo {
          font-weight: 700;
          font-size: 1.125rem;
          text-decoration: none;
          color: var(--text);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        .navbar-logo-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--primary);
          animation: pulse 2s ease-in-out infinite;
        }

        .navbar-nav {
          display: none;
          align-items: center;
          gap: 0.5rem;
        }

        @media (min-width: 1024px) {
          .navbar-nav {
            display: flex;
          }
        }

        .navbar-link {
          font-size: 0.875rem;
          font-weight: 500;
          text-decoration: none;
          color: var(--muted);
          padding: 0.5rem 1rem;
          border-radius: var(--radius);
          position: relative;
          transition: all 0.2s ease;
        }

        .navbar-link:hover {
          color: var(--text);
          background: var(--bg-soft);
        }

        .navbar-link.active {
          color: var(--primary);
          background: rgba(37, 99, 235, 0.1);
        }

        .navbar-cta {
          font-weight: 600;
          text-decoration: none;
          color: white;
          background: var(--primary);
          padding: 0.5rem 1.25rem;
          border-radius: var(--radius);
          flex-shrink: 0;
          transition: all 0.2s ease;
          box-shadow: var(--shadow);
        }

        .navbar-cta:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: var(--shadow-lg);
        }

        .navbar-burger {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 4px;
          width: 40px;
          height: 40px;
          background: var(--bg-soft);
          border: 1px solid var(--line);
          border-radius: var(--radius);
          cursor: pointer;
          padding: 0 10px;
          flex-shrink: 0;
        }

        @media (min-width: 1024px) {
          .navbar-burger {
            display: none;
          }
        }

        .navbar-burger-line {
          height: 2px;
          border-radius: 1px;
          background: var(--text);
          transition: all 0.25s ease;
          transform-origin: center;
        }

        .navbar-burger.open .navbar-burger-line:nth-child(1) {
          transform: translateY(6px) rotate(45deg);
        }

        .navbar-burger.open .navbar-burger-line:nth-child(2) {
          opacity: 0;
        }

        .navbar-burger.open .navbar-burger-line:nth-child(3) {
          transform: translateY(-6px) rotate(-45deg);
        }

        .navbar-drawer {
          position: fixed;
          inset: 0;
          top: 0;
          background: white;
          z-index: 39;
          display: flex;
          flex-direction: column;
          padding: 6rem 2rem 3rem;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .navbar-drawer.open {
          transform: translateX(0);
        }

        @media (min-width: 1024px) {
          .navbar-drawer {
            display: none;
          }
        }

        .navbar-drawer-link {
          font-weight: 600;
          font-size: 1.5rem;
          text-decoration: none;
          color: var(--muted);
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--line);
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-drawer-link:hover,
        .navbar-drawer-link.active {
          color: var(--text);
        }

        .navbar-drawer-link.active {
          color: var(--primary);
        }

        .navbar-drawer-arrow {
          font-size: 1.2rem;
          opacity: 0;
          transform: translateX(-8px);
          transition: all 0.2s ease;
        }

        .navbar-drawer-link:hover .navbar-drawer-arrow,
        .navbar-drawer-link.active .navbar-drawer-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .navbar-drawer-bottom {
          margin-top: auto;
          font-size: 0.875rem;
          color: var(--muted);
        }
      `}</style>

      <header className={`navbar${scrolled ? " scrolled" : ""}`}>
        <Container>
          <div className="navbar-inner">
            <Link href="/" className="navbar-logo">
              <span className="navbar-logo-dot" aria-hidden="true" />
              Gyanendra Sah
            </Link>

            <nav className="navbar-nav" aria-label="Main navigation">
              {links.map(([href, label]) => {
                const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`navbar-link${isActive ? " active" : ""}`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Link href="/contact" className="navbar-cta">Hire Me</Link>

              <button
                className={`navbar-burger${menuOpen ? " open" : ""}`}
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                <div className="navbar-burger-line" />
                <div className="navbar-burger-line" />
                <div className="navbar-burger-line" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <nav className={`navbar-drawer${menuOpen ? " open" : ""}`} aria-label="Mobile navigation">
        {links.map(([href, label]) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`navbar-drawer-link${isActive ? " active" : ""}`}
            >
              {label}
              <span className="navbar-drawer-arrow" aria-hidden="true">→</span>
            </Link>
          );
        })}
        <p className="navbar-drawer-bottom">© {new Date().getFullYear()} Gyanendra Sah</p>
      </nav>
    </>
  );
}