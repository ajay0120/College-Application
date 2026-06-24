import { ArrowUpRight } from "lucide-react";

import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { upcomingEvents } from "@/lib/site-data";

export function UpcomingEventsSection() {
  return (
    <SectionShell id="events">
      <div className="rounded-[36px] bg-slate-950 px-5 py-10 text-white sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Upcoming events"
          title="Live sessions and placement activities students can actually use"
          description="Use this space for mock interviews, mentoring rooms, resume clinics, company AMAs, and every event that helps your community take action."
          theme="dark"
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {upcomingEvents.map((event, index) => (
            <FadeIn key={event.title} delay={index * 0.08}>
              <article className="h-full rounded-[28px] border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.22em] text-cyan-200">{event.date}</p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{event.title}</h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-cyan-200" />
                </div>
                <div className="mt-6 grid gap-3 text-sm text-slate-300">
                  <div className="rounded-2xl bg-white/6 px-4 py-3">{event.time}</div>
                  <div className="rounded-2xl bg-white/6 px-4 py-3">{event.format}</div>
                  <div className="rounded-2xl bg-white/6 px-4 py-3">{event.attendees}</div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
