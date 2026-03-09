"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Agents", href: "#agents" },
  { label: "About", href: "#about" },
  { label: "Connect", href: "#connect" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5"
      style={{
        background: scrolled
          ? "rgba(7, 7, 15, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "background 0.3s, backdrop-filter 0.3s, border 0.3s",
      }}
    >
      {/* Logo */}
      <a href="#" className="flex items-center gap-2 group">
        <div className="w-7 h-7 rounded-md bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-violet-500/25">
          R
        </div>
        <span className="font-semibold text-sm tracking-wide text-white/90 group-hover:text-white transition-colors">
          Rasmus Empire
        </span>
      </a>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm text-white/50 hover:text-white/90 transition-colors duration-200 tracking-wide"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#connect"
          className="text-sm px-4 py-2 rounded-full border border-violet-500/40 text-violet-300 hover:bg-violet-500/10 hover:border-violet-400/60 transition-all duration-200"
        >
          Get in touch
        </a>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
        aria-label="Toggle menu"
      >
        <span
          className="w-5 h-px bg-white/70 block transition-all"
          style={{
            transform: menuOpen ? "rotate(45deg) translateY(2px)" : "none",
          }}
        />
        <span
          className="w-5 h-px bg-white/70 block transition-all"
          style={{ opacity: menuOpen ? 0 : 1 }}
        />
        <span
          className="w-5 h-px bg-white/70 block transition-all"
          style={{
            transform: menuOpen ? "rotate(-45deg) translateY(-2px)" : "none",
          }}
        />
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 md:hidden"
            style={{
              background: "rgba(7, 7, 15, 0.95)",
              backdropFilter: "blur(16px)",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-white/60 hover:text-white transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
