import { Quote } from "lucide-react";

import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  return (
    <SectionShell id="testimonials">
      <SectionHeading
        eyebrow="Student stories"
        title="What students might say when the product starts doing its job well"
        description="Dummy content for now, but written to match the college application and placement use case so it can be swapped with real testimonials later."
        align="center"
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <FadeIn key={testimonial.name} delay={index * 0.08}>
            <article className="h-full rounded-[30px] border border-white/70 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
              <Quote className="h-8 w-8 text-sky-500" />
              <p className="mt-5 text-base leading-7 text-slate-700">{testimonial.quote}</p>
              <div className="mt-6">
                <p className="font-semibold text-slate-950">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </SectionShell>
  );
}
