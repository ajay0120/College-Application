const filters = [
  "All",
  "Amazon",
  "Microsoft",
  "Google",
  "Adobe",
  "Oracle",
  "Intern",
  "FTE",
  "2026",
  "2025",
];

const FilterBar = () => {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {filters.map((filter, index) => (
        <button
          key={filter}
          className={`rounded-full px-5 py-2 font-medium transition
          ${
            index === 0
              ? "bg-blue-600 text-white"
              : "border border-slate-300 bg-white hover:border-blue-500 hover:text-blue-600"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;