"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./Icons";

type Theme = "light" | "dark";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
];

// Every section the scroll position is checked against. "contact" has no menu link,
// so the highlight hides there, as it does in the hero above "about".
const sectionIds = [...links.map((l) => l.href.slice(1)), "contact"];

export default function Navbar({ name }: { name: string }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [active, setActive] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  // While a click's smooth scroll is running, scroll tracking pauses so the highlight
  // goes straight to the clicked link instead of stepping through every section on the way.
  const lockUntil = useRef(0);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  // Work out which section is on screen: the last one whose top has passed a line
  // a little below the navbar.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < lockUntil.current) return;
      const line = 120 + window.innerHeight * 0.2;
      let current: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom of the page, the last section counts as current.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sectionIds[sectionIds.length - 1];
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onScrollEnd = () => { lockUntil.current = 0; update(); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Move the highlight under the active link.
  const placePill = useCallback(() => {
    const el = active ? linkRefs.current[active] : null;
    setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [active]);

  useLayoutEffect(() => { placePill(); }, [placePill]);

  useEffect(() => {
    window.addEventListener("resize", placePill);
    document.fonts?.ready.then(placePill);
    return () => window.removeEventListener("resize", placePill);
  }, [placePill]);

  const onLinkClick = (id: string) => {
    setActive(id);
    lockUntil.current = Date.now() + 1200; // cleared earlier by "scrollend" where supported
  };

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
  };

  return (
    <div className="navbar">
      <div className="nav">
        <a className="logo" href="#top">{name}</a>
        <nav className="links" aria-label="Main navigation">
          <span
            className="links-pill"
            aria-hidden="true"
            style={pill ? { transform: `translateX(${pill.left}px)`, width: pill.width, opacity: 1 } : { opacity: 0 }}
          />
          {links.map((l) => {
            const id = l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                ref={(el) => { linkRefs.current[id] = el; }}
                className={active === id ? "active" : undefined}
                aria-current={active === id ? "true" : undefined}
                onClick={() => onLinkClick(id)}
              >
                {l.label}
              </a>
            );
          })}
        </nav>
        <div className="right">
          <button
            className="icon"
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {/* Shows the theme you'll switch to, not the current one. */}
            <Icon name={theme === "dark" ? "sun" : "moon"} size={20} />
          </button>
          <a className="button primary" href="#contact">Contact</a>
        </div>
      </div>
    </div>
  );
}
