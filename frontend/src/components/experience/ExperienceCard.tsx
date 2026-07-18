import { Link } from "react-router-dom";
import type { Experience } from "../../types/experience";

interface Props {
  experience: Experience;
}

export default function ExperienceCard({
  experience,
}: Props) {
  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">
            {experience.company}
          </h2>

          <p className="text-muted-foreground">
            {experience.role}
          </p>
        </div>

        <span className="rounded bg-primary px-3 py-1 text-sm text-primary-foreground">
          ₹ {experience.package} LPA
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
        <span>Batch {experience.batch}</span>

        <span>•</span>

        <span>{experience.branch}</span>

        <span>•</span>

        <span>{experience.placementType}</span>

        <span>•</span>

        <span>{experience.rounds} Rounds</span>

        <span>•</span>

        <span>{experience.difficulty}</span>
      </div>

      <div className="mt-5">
        <Link
          to={`/student/experiences/${experience.id}`}
          className="text-primary hover:underline"
        >
          View Experience →
        </Link>
      </div>
    </div>
  );
}