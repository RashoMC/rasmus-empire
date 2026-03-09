"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative py-10 px-6"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-[9px] font-bold">
            R
          </div>
          <span
            className="text-xs font-medium"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Rasmus Empire
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
          © {year} Rasmus Empire. Built with autonomous agents.
        </p>

        {/* Links */}
        <div className="flex items-center gap-5">
          {["Agents", "About", "Connect"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-xs transition-colors hover:text-white/60"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
