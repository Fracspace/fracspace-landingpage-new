"use client";

import { useEffect, useState, type MouseEvent } from "react";

interface NavbarProps {
  showNavLinks: boolean;
  onLogoClick: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function Navbar({ showNavLinks, onLogoClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fs-navbar ${scrolled ? "is-scrolled" : ""}`}>
      <a
        href="#fs-top"
        onClick={onLogoClick}
        className="fs-logo-link"
        aria-label="Fracspace Home"
      >
        <img
          src="/assets/fracspace-logo-white.png"
          alt="Fracspace"
          className="fs-logo"
        />
      </a>

      {showNavLinks ? (
        <>
          <nav className="pg-nav" aria-label="Main">
            <a href="#fs-props">Properties</a>
            <a href="#fs-how">How it Works</a>
            <a href="#fs-why">Why Fracspace</a>
          </nav>
          <span
            className="pg-tagline"
            style={{
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(248,249,254,0.8)",
            }}
          >
            Investment Preferences
          </span>
        </>
      ) : (
        <span
          style={{
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(248,249,254,0.8)",
          }}
        >
          Fractional Ownership
        </span>
      )}
    </header>
  );
}
