import { useEffect, useState } from "react";

import ExperienceCard from "../../../components/experience/ExperienceCard";

import { experienceService } from "../../../services/experience.service";

import type { Experience } from "../../../types/experience";

export default function ExperienceList() {
  const [experiences, setExperiences] = useState<Experience[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExperiences();
  }, []);

  async function loadExperiences() {
    try {
      const res = await experienceService.getAll();

      setExperiences(res.data.experiences);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Interview Experiences
        </h1>

        <p className="text-muted-foreground">
          Learn from seniors before attending interviews.
        </p>
      </div>

      <div className="space-y-4">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
          />
        ))}
      </div>
    </div>
  );
}