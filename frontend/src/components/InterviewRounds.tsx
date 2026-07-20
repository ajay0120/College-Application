const rounds = [
  "Online Assessment",
  "Technical Round 1",
  "Technical Round 2",
  "HR Round",
];

const InterviewRounds = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <h2 className="text-2xl font-bold">
        Interview Process
      </h2>

      <div className="mt-8 space-y-6">

        {rounds.map((round) => (
          <div key={round}>
            <label className="mb-2 block font-semibold">
              {round}
            </label>

            <textarea
              rows={5}
              className="w-full rounded-xl border p-4"
              placeholder={`Describe ${round}`}
            />
          </div>
        ))}

      </div>

    </div>
  );
};

export default InterviewRounds;