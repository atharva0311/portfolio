"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Leaf, Code2, Trophy } from "lucide-react";
import { leadership, achievements } from "@/lib/data";

const leaderIcons = [Users, Leaf, Trophy, Code2];

export default function Leadership() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="leadership" className="py-24 section-padding relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Leadership */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-6 h-px bg-accent" />
              <span className="font-mono text-xs text-accent tracking-[0.3em] uppercase">Impact</span>
            </div>
            <h2 className="font-display text-4xl tracking-widest text-text-primary mb-8">LEADERSHIP</h2>
            <div className="space-y-5">
              {leadership.map((item, i) => {
                const Icon = leaderIcons[i % leaderIcons.length];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-start gap-4 glass rounded-xl p-4 border border-border/40 hover:border-accent/30 transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent-dim flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-accent" />
                    </div>
                    <p className="font-body text-sm text-text-secondary leading-6">{item}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Extracurricular */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-6 h-px bg-amber-glow" />
              <span className="font-mono text-xs text-amber-glow tracking-[0.3em] uppercase">Beyond Code</span>
            </div>
            <h2 className="font-display text-4xl tracking-widest text-text-primary mb-8">EXTRACURRICULAR</h2>

            {/* Badminton highlight */}
            <div className="glass rounded-2xl p-7 border border-amber-glow/20 mb-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-glow/50 to-transparent" />
              <div className="text-3xl mb-3">🏸</div>
              <h3 className="font-body font-bold text-text-primary mb-2">Badminton Champion</h3>
              <p className="font-body text-sm text-text-secondary leading-6">
                Winner of Badminton Zonal Championship for three consecutive years (2023–2026).
                State-Level Interzonal Badminton Champion (2023–2024).
              </p>
            </div>

            <div className="glass rounded-2xl p-7 border border-border/40 hover:border-accent/30 transition-all duration-300">
              <div className="text-3xl mb-3">🏆</div>
              <h3 className="font-body font-bold text-text-primary mb-3">Competition Record</h3>
              <div className="space-y-2">
                {achievements.slice(1, 5).map((a) => (
                  <div key={a.title} className="flex items-center gap-3">
                    <span className="text-sm">{a.icon}</span>
                    <span className="font-mono text-xs text-text-secondary">{a.title}</span>
                    <span className="ml-auto tag text-[9px]">{a.desc.includes("National") ? "National" : a.desc.includes("State") ? "State" : "College"}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
