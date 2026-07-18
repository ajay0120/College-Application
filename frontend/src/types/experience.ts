export interface Experience {
  id: string;

  company: string;

  role: string;

  placementType: "INTERNSHIP" | "FULL_TIME";

  package: number;

  batch: number;

  branch: string;

  difficulty: "EASY" | "MEDIUM" | "HARD";

  rounds: number;

  createdAt: string;
}