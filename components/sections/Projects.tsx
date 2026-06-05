"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Cpu, Layers, Database } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects } from "@/lib/data";

const icons: Record<string, React.ReactNode> = {
  "#6c63ff": <Cpu size={20} />,
  "#f59e0b": <Layers size={20} />,
  "#10b981": <Database size={20} />,
};

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-32 section-padding relative overflow-hidden">
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="What I've Built"
            title="PROJECTS"
            subtitle="From AI-powered traffic systems to object detection pipelines — projects that solve real problems."
          />
        </motion.div>

        {/* Featured projects */}
        <div className="space-y-8">
          {projects.filter((p) => p.featured).map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-3xl overflow-hidden border border-border/50 hover:border-accent/30 transition-all duration-500 group"
            >
              <div className={`h-1 w-full`} style={{ background: project.color }} />
              <div className="p-8 md:p-10">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  {/* Left */}
                  <div>
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                      style={{ background: project.color + "22", color: project.color }}
                    >
                      {icons[project.color]}
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="tag text-[10px]">Featured</span>
                      <span
                        className="font-mono text-[10px] tracking-widest"
                        style={{ color: project.color }}
                      >
                        AI / Computer Vision
                      </span>
                    </div>
                    <h3 className="font-body font-bold text-text-primary text-xl mb-4 group-hover:text-white transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="font-body text-text-secondary leading-7 mb-6">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-4">
                      <a
                        href="#"
                        className="flex items-center gap-2 font-mono text-xs text-text-secondary hover:text-accent transition-colors"
                      >
                        <Github size={14} /> Code
                      </a>
                      <a
                        href="#"
                        className="flex items-center gap-2 font-mono text-xs text-text-secondary hover:text-accent transition-colors"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    </div>
                  </div>

                  {/* Right - tech + highlights */}
                  <div>
                    <div className="mb-6">
                      <div className="font-mono text-xs text-text-muted tracking-widest uppercase mb-3">
                        Tech Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span key={t} className="tag text-[11px]">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-xs text-text-muted tracking-widest uppercase mb-3">
                        Highlights
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {project.highlights.map((h) => (
                          <div
                            key={h}
                            className="rounded-xl p-3 text-center font-mono text-xs"
                            style={{
                              background: project.color + "11",
                              border: `1px solid ${project.color}22`,
                              color: project.color,
                            }}
                          >
                            {h}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Other projects */}
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            {projects.filter((p) => !p.featured).map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                className="glass rounded-2xl p-7 border border-border/50 hover:border-accent/30 transition-all duration-500 group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: project.color + "22", color: project.color }}
                >
                  {icons[project.color] || <Database size={18} />}
                </div>
                <h3 className="font-body font-bold text-text-primary mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="font-body text-sm text-text-secondary leading-6 mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="tag text-[10px]">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
