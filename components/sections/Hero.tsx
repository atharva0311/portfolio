"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import { personal, stats } from "@/lib/data";

const ParticleField = dynamic(() => import("@/components/three/ParticleField"), { ssr: false });

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg">
      {/* Particles */}
      <ParticleField />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-amber-glow/5 blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 section-padding w-full max-w-7xl mx-auto pt-32 pb-20">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl">
          {/* Tag */}
          <motion.div variants={item} className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-accent" />
            <span className="font-mono text-xs text-accent tracking-[0.3em] uppercase">
              Available for opportunities
            </span>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          </motion.div>

          {/* Name */}
          <motion.div variants={item} className="mb-6 overflow-hidden">
            <h1 className="font-display text-[clamp(4rem,12vw,9rem)] leading-none tracking-widest text-text-primary">
              ATHARVA
            </h1>
          </motion.div>
          <motion.div variants={item} className="mb-8 overflow-hidden flex items-end gap-6">
            <h1 className="font-display text-[clamp(4rem,12vw,9rem)] leading-none tracking-widest text-gradient">
              SHINDE
            </h1>
            <span className="font-display text-[clamp(4rem,12vw,9rem)] leading-none text-accent opacity-40">.</span>
          </motion.div>

          {/* Role */}
          <motion.p variants={item} className="font-mono text-sm text-text-secondary tracking-[0.2em] uppercase mb-4 max-w-lg">
            AI/ML Developer · Python Developer · CS Engineer
          </motion.p>

          {/* Tagline */}
          <motion.p variants={item} className="font-serif text-xl text-text-secondary italic mb-12 max-w-xl leading-relaxed">
            "Building advanced AI & ML systems,<br />
            scalable applications & impactful products."
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-16">
            <a
              href="#projects"
              className="magnetic group flex items-center gap-2 px-7 py-3.5 bg-accent text-white font-mono text-sm tracking-widest rounded-full hover:bg-accent/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(108,99,255,0.4)]"
            >
              View Projects
              <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
            </a>
            <a
              href="mailto:atharvashinde0311@gmail.com"
              className="magnetic flex items-center gap-2 px-7 py-3.5 border border-border text-text-secondary font-mono text-sm tracking-widest rounded-full hover:border-accent hover:text-accent transition-all duration-300"
            >
              <Mail size={14} />
              Contact Me
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex items-center gap-5">
            <a href={personal.github} className="text-text-muted hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
              <Github size={18} />
            </a>
            <a href={personal.linkedin} className="text-text-muted hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${personal.email}`} className="text-text-muted hover:text-accent transition-colors">
              <Mail size={18} />
            </a>
            <span className="w-px h-5 bg-border mx-1" />
            <span className="font-mono text-xs text-text-muted tracking-widest">Maharashtra, India</span>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl"
        >
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5 text-center">
              <div className="font-display text-3xl text-gradient-amber mb-1">{s.value}</div>
              <div className="font-mono text-xs text-text-muted tracking-widest uppercase">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-mono text-[10px] text-text-muted tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent/50 to-transparent relative overflow-hidden">
          <div className="absolute w-full h-1/2 bg-accent animate-[scrollPulse_2s_ease-in-out_infinite]" />
        </div>
      </motion.div>
    </section>
  );
}
