import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="relative mx-auto max-w-3xl">
      <Search
        size={20}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        placeholder="Search company, role, interviewer..."
        className="w-full rounded-2xl border border-slate-300 bg-white py-4 pl-14 pr-5 text-lg outline-none transition focus:border-blue-600"
      />
    </div>
  );
};

export default SearchBar;