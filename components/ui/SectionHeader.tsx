import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  tag,
  title,
  subtitle,
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-16", align === "center" && "text-center", className)}>
      {tag && (
        <div
          className={cn(
            "flex items-center gap-3 mb-5",
            align === "center" && "justify-center"
          )}
        >
          <span className="w-6 h-px bg-accent" />
          <span className="font-mono text-xs text-accent tracking-[0.3em] uppercase">{tag}</span>
          <span className="w-6 h-px bg-accent" />
        </div>
      )}
      <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-widest text-text-primary mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-text-secondary max-w-xl leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
