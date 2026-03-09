"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const agents = [
  {
    id: "01",
    name: "Architect",
    role: "Systems & Strategy",
    description:
      "Designs the blueprint. Thinks in systems, plans in layers. Turns vague ideas into structured technical architectures ready for execution.",
    icon: "◈",
    color: "from-violet-500/20 to-violet-900/10",
    accent: "rgba(139, 92, 246, 0.6)",
    skills: ["System Design", "Architecture", "Planning"],
  },
  {
    id: "02",
    name: "Builder",
    role: "Code & Execution",
    description:
      "Ships code that works. From scaffold to production, Builder handles the full stack — fast, clean, and without hand-holding.",
    icon: "⬡",
    color: "from-blue-500/20 to-blue-900/10",
    accent: "rgba(59, 130, 246, 0.6)",
    skills: ["Full-Stack Dev", "APIs", "DevOps"],
  },
  {
    id: "03",
    name: "Scribe",
    role: "Content & Voice",
    description:
      "Words with precision. Drafts documentation, articles, emails, and narratives — adapting tone and style to match any context.",
    icon: "◎",
    color: "from-indigo-500/20 to-indigo-900/10",
    accent: "rgba(99, 102, 241, 0.6)",
    skills: ["Copywriting", "Docs", "Narratives"],
  },
  {
    id: "04",
    name: "Analyst",
    role: "Data & Intelligence",
    description:
      "Makes sense of noise. Processes data, surfaces patterns, and turns raw information into actionable intelligence.",
    icon: "◉",
    color: "from-purple-500/20 to-purple-900/10",
    accent: "rgba(168, 85, 247, 0.6)",
    skills: ["Data Analysis", "Research", "Insights"],
  },
  {
    id: "05",
    name: "Oracle",
    role: "Foresight & Strategy",
    description:
      "Sees around corners. Synthesizes trends, competitive landscapes, and market signals to give strategic advantage.",
    icon: "◇",
    color: "from-cyan-500/20 to-cyan-900/10",
    accent: "rgba(6, 182, 212, 0.6)",
    skills: ["Forecasting", "Strategy", "Trends"],
  },
  {
    id: "06",
    name: "Sentinel",
    role: "Security & Reliability",
    description:
      "Never sleeps. Monitors systems, hunts for vulnerabilities, and keeps the entire operation secure and running clean.",
    icon: "◆",
    color: "from-rose-500/20 to-rose-900/10",
    accent: "rgba(244, 63, 94, 0.6)",
    skills: ["Security", "Monitoring", "Reliability"],
  },
];

function AgentCard({ agent, index }: { agent: (typeof agents)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
      className="group relative rounded-2xl p-6 cursor-default transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 0 0 0 transparent",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.border = `1px solid ${agent.accent.replace("0.6", "0.25")}`;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px -10px ${agent.accent.replace("0.6", "0.12")}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.06)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 0 transparent";
      }}
    >
      {/* Gradient overlay on hover */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${agent.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-light"
            style={{
              background: agent.accent.replace("0.6", "0.12"),
              color: agent.accent.replace("rgba(", "rgb(").replace(", 0.6)", ")"),
              border: `1px solid ${agent.accent.replace("0.6", "0.2")}`,
            }}
          >
            {agent.icon}
          </div>
          <span
            className="text-xs font-mono tracking-wider"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            {agent.id}
          </span>
        </div>

        {/* Name & role */}
        <h3 className="text-lg font-semibold text-white mb-0.5 tracking-tight">
          {agent.name}
        </h3>
        <p
          className="text-xs tracking-wide uppercase mb-4"
          style={{ color: agent.accent.replace("rgba(", "rgb(").replace(", 0.6)", ")"), opacity: 0.8 }}
        >
          {agent.role}
        </p>

        {/* Description */}
        <p
          className="text-sm leading-relaxed mb-5"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          {agent.description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {agent.skills.map((skill) => (
            <span
              key={skill}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Agents() {
  const headRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section id="agents" className="relative py-28 px-6">
      {/* Section glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-xl"
        >
          <div
            className="text-xs tracking-widest uppercase mb-4 font-medium"
            style={{ color: "rgba(167, 139, 250, 0.7)" }}
          >
            The Fleet
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">
            Meet the Agents
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
            Six specialized agents. Each one mastered in its domain, working in
            concert to handle anything thrown at the empire.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
