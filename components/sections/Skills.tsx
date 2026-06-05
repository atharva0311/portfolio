"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { skills, certifications } from "@/lib/data";

const skillCategories = [
  { label: "Programming", items: ["Python", "C", "C++"], color: "#6c63ff" },
  { label: "Web Dev", items: ["HTML", "CSS", "React", "Tailwind CSS", "Django"], color: "#f59e0b" },
  { label: "AI & ML", items: ["Machine Learning", "OpenCV", "YOLOv8", "Scikit-learn", "Pandas", "NumPy"], color: "#10b981" },
  { label: "Tools", items: ["Git", "GitHub", "VS Code", "Google Colab", "CVAT"], color: "#a78bfa" },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-32 section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader tag="Technical Arsenal" title="SKILLS" />
        </motion.div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass rounded-2xl p-7 border border-border/50 hover:border-accent/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-2 h-8 rounded-full"
                  style={{ background: cat.color }}
                />
                <span className="font-display text-xl tracking-widest" style={{ color: cat.color }}>
                  {cat.label.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-2 rounded-xl font-mono text-xs text-text-secondary border border-border/60 hover:border-accent/40 hover:text-accent bg-surface/50 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <h3 className="font-display text-3xl tracking-widest text-text-primary mb-8">
            CERTIFICATIONS
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.07 }}
                className="glass rounded-xl p-5 border border-border/50 hover:border-accent/30 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-accent-dim flex items-center justify-center text-accent text-sm font-bold">
                    ✓
                  </div>
                  <span className="tag text-[10px]">{cert.year}</span>
                </div>
                <div className="font-body font-semibold text-sm text-text-primary group-hover:text-accent transition-colors leading-snug mb-1">
                  {cert.name}
                </div>
                <div className="font-mono text-[11px] text-text-muted">{cert.issuer}</div>
                {cert.note && (
                  <div className="font-mono text-[10px] text-accent/60 mt-2">{cert.note}</div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
