"use client";
import { techStack } from "@/lib/data";

export default function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <div className="py-10 border-y border-border/40 overflow-hidden bg-surface/30">
      <div className="marquee-track">
        {items.map((tech, i) => (
          <span key={i} className="flex items-center gap-6 px-8">
            <span className="font-mono text-sm text-text-muted tracking-widest uppercase whitespace-nowrap">
              {tech}
            </span>
            <span className="text-accent/40 text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
