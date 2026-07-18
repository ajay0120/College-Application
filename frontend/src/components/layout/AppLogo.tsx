import { GraduationCap } from "lucide-react";

export default function AppLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <GraduationCap className="h-5 w-5" />
      </div>

      <div>
        <h1 className="text-lg font-bold leading-none">
          College Portal
        </h1>

        <p className="text-xs text-muted-foreground">
          Application System
        </p>
      </div>
    </div>
  );
}