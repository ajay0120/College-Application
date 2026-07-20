const meta = [
  {
    label: "Company",
    value: "Microsoft",
  },
  {
    label: "Role",
    value: "Software Engineer Intern",
  },
  {
    label: "Interview Type",
    value: "On Campus",
  },
  {
    label: "Difficulty",
    value: "Medium",
  },
];

const InterviewMeta = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {meta.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="text-sm text-slate-500">{item.label}</p>

          <h3 className="mt-2 text-lg font-semibold text-slate-900">
            {item.value}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default InterviewMeta;