export type Discipline = "physics" | "code" | "art";

export interface Project {
  id: string;
  title: string;
  summary: string;
  disciplines: Discipline[];
  year: string;
  externalUrl?: string;
  imagePath?: string; // Place optimized WebP images in public/images/
}

export const PROJECTS: Project[] = [
  {
    id: "nonlinear-dynamics",
    title: "Nonlinear Phase-Space Simulation",
    summary: "Computational exploration of chaotic attractors and wave-packet evolution.",
    disciplines: ["physics", "code"],
    year: "2026",
  },
  {
    id: "visual-study-01",
    title: "Selected Visual Art Series",
    summary: "Studies in form, light, and composition curated from my visual archive.",
    disciplines: ["art"],
    year: "2025",
  },
  {
    id: "crowd-pov-collages",
    title: "Collective POV Mosaic Experiments",
    summary: "Algorithmic aggregation of multi-perspective photography across color, time, and similarity.",
    disciplines: ["art", "code"],
    year: "2026",
  },
];