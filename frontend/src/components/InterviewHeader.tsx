import { ArrowLeft, Building2, CalendarDays, User, CheckCircle2 } from "lucide-react";

const InterviewHeader = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <button className="mb-6 flex items-center gap-2 text-slate-600 transition hover:text-blue-600">
        <ArrowLeft size={18} />
        Back to Interviews
      </button>

      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Building2 className="text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-900">
              Microsoft
            </h1>
          </div>

          <h2 className="mt-2 text-xl text-slate-600">
            Software Engineer Intern
          </h2>

          <div className="mt-6 flex flex-wrap gap-6 text-slate-500">
            <div className="flex items-center gap-2">
              <User size={18} />
              Ajay Kumar
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays size={18} />
              12 July 2026
            </div>
          </div>
        </div>

        <span className="flex w-fit items-center gap-2 rounded-full bg-green-100 px-4 py-2 font-semibold text-green-700">
          <CheckCircle2 size={18} />
          Selected
        </span>
      </div>
    </div>
  );
};

export default InterviewHeader;