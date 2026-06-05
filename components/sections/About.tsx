"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, BookOpen, Cpu } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { personal, education, achievements } from "@/lib/data";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/4 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader tag="Who I Am" title="ABOUT ME" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <p className="font-body text-text-secondary leading-8 mb-6 text-lg">
              {personal.about}
            </p>
            <p className="font-body text-text-secondary leading-8 mb-8">
              With a passion for innovation at the intersection of AI and real-world problem solving,
              I've built systems ranging from traffic management AI to object detection pipelines —
              all while maintaining top academic performance.
            </p>

            {/* Education card */}
            <div className="glass rounded-2xl p-6 border border-border/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent-dim flex items-center justify-center">
                  <GraduationCap size={18} className="text-accent" />
                </div>
                <div>
                  <div className="font-body font-semibold text-text-primary">{education.degree}</div>
                  <div className="font-mono text-xs text-text-muted">{education.institution}</div>
                </div>
                <div className="ml-auto tag-amber">{education.score}</div>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {education.achievements.map((a) => (
                  <span key={a} className="tag text-[11px]">{a}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - achievement cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.slice(0, 6).map((ach, i) => (
              <motion.div
                key={ach.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                className="glass rounded-2xl p-5 border border-border/40 hover:border-accent/30 transition-all duration-300 group"
              >
                <div className="text-2xl mb-3">{ach.icon}</div>
                <div className="font-body font-semibold text-text-primary text-sm mb-1 group-hover:text-accent transition-colors">
                  {ach.title}
                </div>
                <div className="font-mono text-xs text-text-muted">{ach.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
