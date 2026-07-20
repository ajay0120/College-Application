import {
  BookOpen,
  Bookmark,
  Settings
} from "lucide-react";

const actions = [
  {
    title: "My Experiences",
    icon: BookOpen,
  },
  {
    title: "Saved",
    icon: Bookmark,
  },
  {
    title: "Settings",
    icon: Settings,
  },
];

const QuickActions = () => {
  return (
    <div className="grid gap-6 md:grid-cols-3">

      {actions.map((action) => {
        const Icon = action.icon;

        return (
          <button
            key={action.title}
            className="rounded-3xl border border-slate-200 bg-white p-8 text-left transition hover:-translate-y-2 hover:shadow-xl"
          >
            <Icon
              size={32}
              className="text-blue-600"
            />

            <h3 className="mt-6 text-xl font-bold">
              {action.title}
            </h3>
          </button>
        );
      })}

    </div>
  );
};

export default QuickActions;