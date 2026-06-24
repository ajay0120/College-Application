import { GraduationCap } from "lucide-react";

import { navItems } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/60 bg-slate-950 text-white">
      <div className="container-shell py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                <GraduationCap className="h-5 w-5 text-cyan-300" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold">CampusLaunch</p>
                <p className="text-sm text-slate-400">College application and placement community</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-400">
              Built to help students discover opportunities, prepare with confidence, and learn from every campus experience.
            </p>
          </div>

          <nav className="flex flex-wrap gap-4 text-sm text-slate-300">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
          © 2026 CampusLaunch. Designed for modern student communities.
        </div>
      </div>
    </footer>
  );
}
