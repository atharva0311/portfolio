"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Calendar, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { experience } from "@/lib/data";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-32 section-padding relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-64 h-64 bg-amber-glow/5 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader tag="Work History" title="EXPERIENCE" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent hidden md:block" />

          {experience.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative md:pl-20 mb-12 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-6 w-4 h-4 rounded-full border-2 border-accent bg-bg hidden md:flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              </div>

              <div className="glass rounded-2xl p-7 border border-border/50 hover:border-accent/30 transition-all duration-500 group">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-body font-bold text-text-primary text-lg group-hover:text-accent transition-colors">
                        {exp.role}
                      </h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-widest ${
                        exp.type === "On-site"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : "bg-accent-dim text-accent border border-accent/20"
                      }`}>
                        {exp.type}
                      </span>
                    </div>
                    <div className="font-display text-xl tracking-widest text-accent">{exp.company}</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-1">
                      <Calendar size={12} className="text-text-muted" />
                      <span className="font-mono text-xs text-text-secondary">{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                      <MapPin size={12} className="text-text-muted" />
                      <span className="font-mono text-xs text-text-muted">{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Points */}
                <ul className="space-y-3">
                  {exp.points.map((p, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle2 size={14} className="text-accent mt-1 flex-shrink-0" />
                      <span className="font-body text-sm text-text-secondary leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
