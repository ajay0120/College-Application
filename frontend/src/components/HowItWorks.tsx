import { Search, BookOpen, Trophy } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Search,
    title: "Search Your Company",
    description:
      "Browse interview experiences from companies visiting BVRIT. Filter by company, role, or batch.",
  },
  {
    icon: BookOpen,
    title: "Learn From Seniors",
    description:
      "Read detailed coding rounds, technical interviews, HR discussions, and preparation strategies.",
  },
  {
    icon: Trophy,
    title: "Ace Your Interview",
    description:
      "Walk into your interviews with confidence by learning from real experiences shared by seniors.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            How It Works
          </span>

          <h2 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
            Your Placement Journey,
            <span className="text-blue-600"> Simplified.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            A simple three-step process to help every BVRIT student prepare
            smarter for placements.
          </p>
        </motion.div>

        <div className="relative mt-20 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white transition group-hover:scale-110">
                  <Icon size={28} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {step.description}
                </p>

                <div className="mt-8 text-5xl font-black text-slate-200">
                  0{index + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;