import {
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clock3,
  TrendingUp,
} from "lucide-react";

import Card from "../ui/Card";

const opportunities = [
  {
    company: "Google",
    role: "Software Engineer Intern",
    status: "Applied",
  },
  {
    company: "Microsoft",
    role: "Backend Developer",
    status: "Interview",
  },
  {
    company: "Amazon",
    role: "SDE Intern",
    status: "Saved",
  },
];

export default function DashboardPreview() {
  return (
    <div className="relative hidden h-full items-center justify-center lg:flex">

      {/* Background glow */}
      <div className="absolute h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />

      <Card
        glass
        className="relative w-full max-w-md space-y-6 p-7"
      >
        {/* Heading */}

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">
              Welcome back
            </p>

            <h3 className="mt-1 text-xl font-bold text-slate-900">
              Your Dashboard
            </h3>
          </div>

          <div className="rounded-2xl bg-blue-100 p-3">
            <TrendingUp className="text-blue-600" size={22} />
          </div>
        </div>

        {/* Stats */}

        <div className="grid grid-cols-2 gap-4">

          <Card className="rounded-2xl p-4">
            <Briefcase
              size={20}
              className="mb-3 text-blue-600"
            />

            <p className="text-2xl font-bold">
              12
            </p>

            <p className="text-sm text-slate-500">
              Opportunities
            </p>
          </Card>

          <Card className="rounded-2xl p-4">
            <CheckCircle2
              size={20}
              className="mb-3 text-emerald-600"
            />

            <p className="text-2xl font-bold">
              8
            </p>

            <p className="text-sm text-slate-500">
              Applications
            </p>
          </Card>

        </div>

        {/* Recent Applications */}

        <div>

          <h4 className="mb-3 font-semibold">
            Recent Activity
          </h4>

          <div className="space-y-3">

            {opportunities.map((item) => (
              <div
                key={item.company}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/70 px-4 py-3"
              >
                <div>

                  <p className="font-medium">
                    {item.company}
                  </p>

                  <p className="text-sm text-slate-500">
                    {item.role}
                  </p>

                </div>

                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  {item.status}
                </span>
              </div>
            ))}

          </div>

        </div>

        {/* Deadline */}

        <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 p-4 text-white">

          <CalendarDays size={22} />

          <div>

            <p className="text-sm opacity-90">
              Upcoming Deadline
            </p>

            <p className="font-semibold">
              Goldman Sachs Internship
            </p>

          </div>

          <div className="ml-auto flex items-center gap-1 text-sm">

            <Clock3 size={16} />

            3 Days

          </div>

        </div>

      </Card>

    </div>
  );
}