type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const alignmentClass = align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";
  const eyebrowClass =
    theme === "dark"
      ? "border-white/10 bg-white/8 text-cyan-200"
      : "border-sky-200 bg-white/70 text-sky-700";
  const titleClass = theme === "dark" ? "text-white" : "text-slate-950";
  const descriptionClass = theme === "dark" ? "text-slate-300" : "text-slate-600";

  return (
    <div className={alignmentClass}>
      <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${eyebrowClass}`}>
        {eyebrow}
      </span>
      <h2 className={`mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl ${titleClass}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-7 sm:text-lg ${descriptionClass}`}>{description}</p>
    </div>
  );
}
