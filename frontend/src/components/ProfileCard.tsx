import { UserCircle2 } from "lucide-react";

const ProfileCard = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="flex items-center gap-5">

        <UserCircle2
          size={72}
          className="text-blue-600"
        />

        <div>
          <h2 className="text-2xl font-bold">
            Ajay Kumar
          </h2>

          <p className="text-slate-600">
            ajay@bvrit.ac.in
          </p>

          <p className="mt-2 text-sm text-slate-500">
            CSE • Batch of 2026
          </p>

        </div>

      </div>

    </div>
  );
};

export default ProfileCard;