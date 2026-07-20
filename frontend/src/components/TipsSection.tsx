const TipsSection = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <h2 className="text-2xl font-bold">
        Tips for Juniors
      </h2>

      <textarea
        rows={6}
        className="mt-6 w-full rounded-xl border p-4"
        placeholder="Share preparation tips..."
      />

    </div>
  );
};

export default TipsSection;