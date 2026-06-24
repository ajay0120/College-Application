import { FadeIn } from "@/components/ui/fade-in";
import { SectionShell } from "@/components/ui/section-shell";
import { stats } from "@/lib/site-data";

export function StatsSection() {
  return (
    <SectionShell>
      <div className="grid gap-4 lg:grid-cols-3">
        {stats.map((item, index) => (
          <FadeIn key={item.label} delay={index * 0.08}>
            <article className="h-full rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
              <p className="text-4xl font-bold tracking-tight text-slate-950">{item.value}</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{item.label}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.detail}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </SectionShell>
  );
}
