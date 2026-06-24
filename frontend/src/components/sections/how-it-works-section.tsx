import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { steps } from "@/lib/site-data";

export function HowItWorksSection() {
  return (
    <SectionShell id="how-it-works">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <FadeIn>
          <SectionHeading
            eyebrow="How it works"
            title="A simple flow that keeps students focused on the next best move"
            description="No clutter, no hunting across chats and spreadsheets. Just a clear system for discovering opportunities and acting on them."
          />
        </FadeIn>

        <div className="grid gap-4">
          {steps.map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.08}>
              <article className="rounded-[30px] border border-white/70 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-base font-semibold text-white">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-950">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
