"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { personal } from "@/lib/data";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-32 section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/6 rounded-full blur-[150px] pointer-events-none" />

      <div ref={ref} className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <SectionHeader tag="Let's Connect" title="GET IN TOUCH" align="center"
            subtitle="Open to internships, full-time roles, AI/ML projects, and collaborations."
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left - info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <p className="font-body text-text-secondary leading-8 mb-10 text-lg">
              I'm currently looking for exciting opportunities in AI/ML engineering. Whether you have
              a project, internship, or just want to say hi — my inbox is always open.
            </p>

            <div className="space-y-5 mb-10">
              <a href={`mailto:${personal.email}`} className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-accent-dim flex items-center justify-center">
                  <Mail size={16} className="text-accent" />
                </div>
                <div>
                  <div className="font-mono text-xs text-text-muted tracking-widest uppercase mb-0.5">Email</div>
                  <div className="font-body text-text-primary group-hover:text-accent transition-colors text-sm">
                    {personal.email}
                  </div>
                </div>
              </a>

              <a href={`tel:${personal.phone}`} className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-accent-dim flex items-center justify-center">
                  <Phone size={16} className="text-accent" />
                </div>
                <div>
                  <div className="font-mono text-xs text-text-muted tracking-widest uppercase mb-0.5">Phone</div>
                  <div className="font-body text-text-primary group-hover:text-accent transition-colors text-sm">
                    {personal.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent-dim flex items-center justify-center">
                  <MapPin size={16} className="text-accent" />
                </div>
                <div>
                  <div className="font-mono text-xs text-text-muted tracking-widest uppercase mb-0.5">Location</div>
                  <div className="font-body text-text-primary text-sm">{personal.location}</div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a href={personal.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-border/60 rounded-full font-mono text-xs text-text-secondary hover:border-accent hover:text-accent transition-all duration-300"
              >
                <Github size={14} /> GitHub
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-border/60 rounded-full font-mono text-xs text-text-secondary hover:border-accent hover:text-accent transition-all duration-300"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right - CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="glass rounded-3xl p-10 border border-border/50 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="font-display text-6xl leading-none text-accent mb-2">Let's</div>
              <div className="font-display text-6xl leading-none text-text-primary mb-8">Work.</div>

              <p className="font-body text-text-secondary mb-8 leading-7">
                I bring 96.47% academic excellence, hands-on AI/ML experience, and a passion for
                building systems that matter.
              </p>

              <a
                href={`mailto:${personal.email}`}
                className="magnetic inline-flex items-center gap-3 px-8 py-4 bg-accent text-white rounded-full font-mono text-sm tracking-widest hover:bg-accent/80 transition-all duration-300 hover:shadow-[0_0_40px_rgba(108,99,255,0.5)]"
              >
                Send Message
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
