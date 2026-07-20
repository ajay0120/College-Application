const stats = [
  {
    value: "0",
    label: "Experiences Shared",
  },
  {
    value: "0",
    label: "Bookmarks",
  },
  {
    value: "0",
    label: "Companies",
  },
];

const Stats = () => {
  return (
    <div className="grid gap-6 md:grid-cols-3">

      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-3xl border border-slate-200 bg-white p-8 text-center"
        >
          <h2 className="text-5xl font-black text-blue-600">
            {stat.value}
          </h2>

          <p className="mt-3 text-slate-600">
            {stat.label}
          </p>
        </div>
      ))}

    </div>
  );
};

export default Stats;