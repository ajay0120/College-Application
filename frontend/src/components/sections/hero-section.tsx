import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Play, Sparkles } from "lucide-react";

import { navItems, stats } from "@/lib/site-data";
import Header from "../ui/Header";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden pb-12 pt-5 sm:pb-16 sm:pt-6">
      <div className="container-shell">
        {/* <header className="glass-panel flex items-center justify-between rounded-full px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-display)] text-base font-semibold text-slate-950">CampusLaunch</p>
              <p className="text-xs text-slate-500">Placement-ready student network</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-slate-600 lg:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-slate-950">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Explore
            <ArrowRight className="h-4 w-4" />
          </a>
        </header> */}
        <Header/>

        <div className="relative mt-6 grid gap-8 lg:mt-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-medium text-sky-800 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Built for interview prep, placements, and campus opportunities
            </div>

            <h1 className="mt-6 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              A premium student platform to organize
              {" "}
              <span className="gradient-text">applications, experiences, and outcomes</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              CampusLaunch helps students prepare for internships and placements with real interview stories, upcoming events, and a cleaner path from curiosity to confidence.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-500"
              >
                Get started
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#events"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                <Play className="h-4 w-4" />
                View live events
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.06)] backdrop-blur-sm">
                  <p className="text-2xl font-bold text-slate-950">{item.value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -left-6 top-10 hidden h-28 w-28 rounded-full bg-cyan-200/50 blur-3xl sm:block" />
            <div className="absolute -right-4 bottom-8 h-32 w-32 rounded-full bg-sky-300/40 blur-3xl" />

            <div className="glass-panel relative rounded-[32px] p-4 sm:p-6">
              <div className="rounded-[28px] bg-slate-950 p-5 text-white sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Student dashboard</p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold">
                      Placement season overview
                    </p>
                  </div>
                  <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-cyan-200">
                    Updated today
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white/6 p-4">
                    <p className="text-sm text-slate-400">Applications this month</p>
                    <p className="mt-2 text-3xl font-semibold">14</p>
                    <div className="mt-4 h-2 rounded-full bg-white/10">
                      <div className="h-2 w-[72%] rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300" />
                    </div>
                  </div>
                  <div className="rounded-3xl bg-white/6 p-4">
                    <p className="text-sm text-slate-400">Saved interview notes</p>
                    <p className="mt-2 text-3xl font-semibold">86</p>
                    <p className="mt-4 text-xs text-slate-400">Across software, analytics, and product roles</p>
                  </div>
                </div>

                <div className="mt-4 rounded-3xl bg-white/6 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Next recommended event</p>
                      <p className="mt-1 text-lg font-semibold">Mock Technical Interview Day</p>
                    </div>
                    <span className="rounded-full bg-cyan-300/15 px-3 py-1 text-xs text-cyan-200">12 Jul</span>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-white/6 p-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Round 1</p>
                      <p className="mt-2 text-sm font-medium">DSA screen</p>
                    </div>
                    <div className="rounded-2xl bg-white/6 p-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Round 2</p>
                      <p className="mt-2 text-sm font-medium">Resume deep dive</p>
                    </div>
                    <div className="rounded-2xl bg-white/6 p-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Round 3</p>
                      <p className="mt-2 text-sm font-medium">Behavioral fit</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
