"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pillars = [
  {
    icon: "⚡",
    title: "Always On",
    desc: "Agents operate asynchronously, never blocked by office hours, timezones, or context switches.",
  },
  {
    icon: "🧠",
    title: "Specialized Intelligence",
    desc: "Each agent is fine-tuned for a specific domain — no generalist dilution, just deep expertise.",
  },
  {
    icon: "🔗",
    title: "Composable by Design",
    desc: "Agents hand off to each other seamlessly. Architect designs, Builder executes, Scribe documents.",
  },
  {
    icon: "🚀",
    title: "Compounding Output",
    desc: "Every task completed feeds the next. The empire gets smarter and faster with every cycle.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div
              className="text-xs tracking-widest uppercase mb-4 font-medium"
              style={{ color: "rgba(96, 165, 250, 0.7)" }}
            >
              About the Empire
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
              What is{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Rasmus Empire?
              </span>
            </h2>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Rasmus Empire is a personal AI infrastructure — a collection of
              purpose-built agents that serve as an extended cognitive team.
              Rather than relying on a single, do-everything model, each agent
              is a specialist.
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              The result is a composable system where tasks flow intelligently
              from planning → execution → review. It&apos;s not just a productivity
              tool — it&apos;s a second brain with arms.
            </p>
            <div className="flex items-center gap-3">
              <div
                className="flex -space-x-2"
              >
                {["A", "B", "S", "O"].map((l, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2"
                    style={{
                      background: `hsl(${240 + i * 30}, 60%, 35%)`,
                      borderColor: "#07070f",
                      color: "rgba(255,255,255,0.8)",
                    }}
                  >
                    {l}
                  </div>
                ))}
              </div>
              <span
                className="text-sm"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                6 agents, 1 unified empire
              </span>
            </div>
          </motion.div>

          {/* Right: pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="p-5 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="text-2xl mb-3">{p.icon}</div>
                <h4 className="text-sm font-semibold text-white mb-2">
                  {p.title}
                </h4>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.38)" }}
                >
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
