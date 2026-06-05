"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Lightbulb, ExternalLink, BookOpen, Award } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { publication, patent } from "@/lib/data";

export default function Research() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="research" className="py-32 section-padding relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/3 rounded-full blur-[150px] pointer-events-none" />

      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader tag="Research & Innovation" title="PUBLICATIONS" align="center" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Publication card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="glass rounded-3xl p-8 border border-border/50 hover:border-accent/30 transition-all duration-500 group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-accent-dim flex items-center justify-center">
                <BookOpen size={20} className="text-accent" />
              </div>
              <div>
                <div className="tag mb-1">Published</div>
                <div className="font-mono text-xs text-text-muted">{publication.year}</div>
              </div>
            </div>

            <h3 className="font-body font-bold text-text-primary leading-snug mb-4 text-lg group-hover:text-accent transition-colors">
              {publication.title}
            </h3>

            <div className="flex items-center gap-2 mb-6">
              <Award size={12} className="text-amber-glow" />
              <span className="font-mono text-xs text-amber-glow">{publication.journal}</span>
            </div>

            {/* Research highlights */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {["AI-Powered", "Traffic Analysis", "Violation Detection", "E-Challan"].map((h) => (
                <div key={h} className="bg-accent-dim rounded-lg p-2.5 text-center">
                  <span className="font-mono text-[10px] text-accent tracking-wider">{h}</span>
                </div>
              ))}
            </div>

            <a
              href={publication.link}
              className="flex items-center gap-2 font-mono text-xs text-text-secondary hover:text-accent transition-colors"
            >
              <ExternalLink size={12} />
              View Publication
            </a>
          </motion.div>

          {/* Patent card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="glass rounded-3xl p-8 border border-border/50 hover:border-amber-glow/30 transition-all duration-500 group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-glow/50 to-transparent" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-dim flex items-center justify-center">
                <Lightbulb size={20} className="text-amber-glow" />
              </div>
              <div>
                <div className="tag-amber mb-1">{patent.type} {patent.status}</div>
                <div className="font-mono text-xs text-text-muted">India Patent Office</div>
              </div>
            </div>

            <h3 className="font-body font-bold text-text-primary leading-snug mb-4 text-lg group-hover:text-amber-glow transition-colors">
              {patent.title}
            </h3>

            <p className="font-body text-sm text-text-secondary leading-6 mb-6">
              {patent.description}
            </p>

            {/* Patent highlights */}
            <div className="grid grid-cols-2 gap-3">
              {["Innovation", "Fault Detection", "Reliability", "Diagnostics"].map((h) => (
                <div key={h} className="bg-amber-dim rounded-lg p-2.5 text-center">
                  <span className="font-mono text-[10px] text-amber-glow tracking-wider">{h}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
