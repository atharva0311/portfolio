import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-10 section-padding">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-2xl tracking-widest text-text-muted">
          AS<span className="text-accent">.</span>
        </div>
        <p className="font-mono text-xs text-text-muted tracking-widest text-center">
          © 2025 Atharva Shashikant Shinde · Built with Next.js & Framer Motion
        </p>
        <p className="font-mono text-xs text-text-muted tracking-widest">
          {personal.location}
        </p>
      </div>
    </footer>
  );
}
