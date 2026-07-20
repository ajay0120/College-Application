import { Building2, CalendarDays, Briefcase } from "lucide-react";

const InterviewCard = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">
          <Building2 className="text-blue-600" />

          <h2 className="text-2xl font-bold">
            Microsoft
          </h2>
        </div>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          Intern
        </span>

      </div>

      <div className="mt-6 flex gap-6 text-slate-500">

        <div className="flex items-center gap-2">
          <Briefcase size={18} />
          SDE
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays size={18} />
          2026
        </div>

      </div>

      <p className="mt-6 leading-7 text-slate-600">
        The interview consisted of an online assessment,
        two technical rounds, followed by an HR discussion...
      </p>

      <button className="mt-8 font-semibold text-blue-600 hover:text-blue-700">
        Read Full Experience →
      </button>

    </div>
  );
};

export default InterviewCard;