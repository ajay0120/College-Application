const rounds = [
  {
    title: "Online Assessment",
    content:
      "The assessment consisted of DSA questions, aptitude, and SQL basics.",
  },
  {
    title: "Technical Round 1",
    content:
      "Focused on arrays, linked lists, and object-oriented programming concepts.",
  },
  {
    title: "Technical Round 2",
    content:
      "Included system design basics, projects, and resume discussion.",
  },
  {
    title: "HR Round",
    content:
      "Behavioral questions, career goals, and relocation preferences.",
  },
];

const InterviewTimeline = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Interview Process
      </h2>

      <div className="mt-8 space-y-8">
        {rounds.map((round, index) => (
          <div key={round.title}>
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                {index + 1}
              </div>

              <h3 className="text-xl font-semibold">{round.title}</h3>
            </div>

            <p className="mt-4 pl-14 leading-7 text-slate-600">
              {round.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewTimeline;