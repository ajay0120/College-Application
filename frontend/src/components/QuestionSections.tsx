const QuestionsSection = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <h2 className="text-2xl font-bold">
        Questions Asked
      </h2>

      <textarea
        rows={8}
        className="mt-6 w-full rounded-xl border p-4"
        placeholder="Mention the important questions..."
      />

    </div>
  );
};

export default QuestionsSection;