import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { experienceService } from "../../../services/experience.service";
import Loader from "../../../components/common/Loader";

export default function ExperienceDetails() {
  const { id } = useParams();

  const [experience, setExperience] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    loadExperience();
  }, [id]);

  async function loadExperience() {
    try {
      const res = await experienceService.getById(id!);

      setExperience(res.data.experience);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <Loader fullScreen text="Loading experience..." />;
  }

  if (!experience) {
    return (
      <div className="p-8">
        Experience not found.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      <div className="rounded-lg border bg-card p-6">

        <h1 className="text-3xl font-bold">
          {experience.company}
        </h1>

        <p className="mt-2 text-muted-foreground">
          {experience.role}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">

          <InfoCard title="Package" value={`₹ ${experience.package} LPA`} />

          <InfoCard title="Batch" value={experience.batch} />

          <InfoCard title="Branch" value={experience.branch} />

          <InfoCard title="Difficulty" value={experience.difficulty} />

        </div>

      </div>

      <Section
        title="Interview Process"
        content={experience.interviewProcess}
      />

      <Section
        title="Questions Asked"
        content={experience.questionsAsked}
      />

      <Section
        title="Preparation"
        content={experience.preparation}
      />

      <Section
        title="Tips"
        content={experience.tips}
      />

    </div>
  );
}

function InfoCard({
  title,
  value,
}: {
  title: string;
  value: any;
}) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">
        {title}
      </p>

      <p className="mt-2 font-semibold">
        {value}
      </p>
    </div>
  );
}

function Section({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <div className="rounded-lg border bg-card p-6">

      <h2 className="mb-4 text-xl font-semibold">
        {title}
      </h2>

      <p className="leading-7 whitespace-pre-line">
        {content}
      </p>

    </div>
  );
}