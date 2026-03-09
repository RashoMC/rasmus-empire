"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  {
    label: "X / Twitter",
    handle: "@rasmus",
    icon: "✕",
    href: "#",
    desc: "Thoughts on AI, agents, and building.",
  },
  {
    label: "GitHub",
    handle: "github/rasmus",
    icon: "◎",
    href: "#",
    desc: "Open source experiments and agent code.",
  },
  {
    label: "LinkedIn",
    handle: "in/rasmus",
    icon: "◈",
    href: "#",
    desc: "Professional network and updates.",
  },
];

export default function Connect() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="connect" className="relative py-28 px-6 overflow-hidden">
      {/* Gradient blob */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(124, 58, 237, 0.12) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div
            className="text-xs tracking-widest uppercase mb-4 font-medium"
            style={{ color: "rgba(167, 139, 250, 0.7)" }}
          >
            Connect
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">
            Let&apos;s build together
          </h2>
          <p
            className="text-base leading-relaxed max-w-lg mx-auto mb-12"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            Interested in AI agents, autonomous systems, or just want to say
            hi? Find me where I am.
          </p>
        </motion.div>

        {/* Social cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              className="group block p-5 rounded-2xl text-left transition-all duration-200 hover:-translate-y-1"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border =
                  "1px solid rgba(124, 58, 237, 0.25)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 30px -10px rgba(124, 58, 237, 0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border =
                  "1px solid rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div
                className="text-xl mb-3"
                style={{ color: "rgba(167, 139, 250, 0.7)" }}
              >
                {s.icon}
              </div>
              <div className="text-sm font-semibold text-white mb-0.5">
                {s.label}
              </div>
              <div
                className="text-xs mb-3 font-mono"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                {s.handle}
              </div>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                {s.desc}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="inline-flex flex-col items-center gap-4"
        >
          <p
            className="text-sm"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Prefer email?
          </p>
          <a
            href="mailto:hello@rasmusempire.com"
            className="px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
              boxShadow: "0 0 40px rgba(124, 58, 237, 0.25)",
            }}
          >
            hello@rasmusempire.com
          </a>
        </motion.div>
      </div>
    </section>
  );
}
