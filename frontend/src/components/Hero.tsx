import { motion } from "framer-motion";

const stats = [
  {
    number: "500+",
    label: "Interview Experiences",
  },
  {
    number: "40+",
    label: "Companies",
  },
  {
    number: "1000+",
    label: "Students Helped",
  },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      {/* Background Blur */}
      <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-blue-200 blur-3xl opacity-40" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-indigo-200 blur-3xl opacity-40" />

      <div className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl flex-col items-center justify-center px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-semibold text-blue-700">
            Learn from Seniors • Prepare Smarter
          </span>

          <h1 className="mt-8 text-6xl font-black tracking-tight text-slate-900 md:text-7xl">
            BVRIT
            <span className="block text-blue-600">
              InterviewHub
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            Discover real interview experiences shared by BVRIT seniors.
            Learn company-specific interview patterns, coding rounds,
            HR discussions, and preparation tips before your placement season.
          </p>

          <div className="mt-10 flex justify-center gap-5">
            <button className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700">
              Explore Experiences
            </button>

            <button className="rounded-xl border border-slate-300 bg-white px-8 py-3 font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:text-blue-600">
              Share Experience
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-24 grid w-full max-w-4xl gap-6 md:grid-cols-3"
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <h2 className="text-4xl font-black text-blue-600">
                {item.number}
              </h2>

              <p className="mt-3 text-slate-600">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;