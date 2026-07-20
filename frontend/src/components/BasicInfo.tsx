const BasicInfo = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <h2 className="text-2xl font-bold">
        Basic Information
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">

        <div>
          <label className="mb-2 block font-medium">
            Company
          </label>

          <input
            className="w-full rounded-xl border p-3"
            placeholder="Microsoft"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Role
          </label>

          <input
            className="w-full rounded-xl border p-3"
            placeholder="Software Engineer Intern"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Interview Type
          </label>

          <select className="w-full rounded-xl border p-3">
            <option>On Campus</option>
            <option>Off Campus</option>
            <option>Referral</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Result
          </label>

          <select className="w-full rounded-xl border p-3">
            <option>Selected</option>
            <option>Rejected</option>
            <option>Waiting</option>
          </select>
        </div>

      </div>

    </div>
  );
};

export default BasicInfo;