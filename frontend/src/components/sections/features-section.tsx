import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { features } from "@/lib/site-data";

export function FeaturesSection() {
  return (
    <SectionShell id="features">
      <SectionHeading
        eyebrow="Features"
        title="Everything students need to move from prep mode to placement mode"
        description="The landing page is designed like a modern SaaS product, but the experience is tuned for the realities of college applications, internships, and campus hiring."
        align="center"
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <FadeIn key={feature.title} delay={index * 0.06}>
              <article className="group h-full rounded-[30px] border border-white/70 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(15,23,42,0.1)]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--gradient-secondary)] text-sky-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </SectionShell>
  );
}
