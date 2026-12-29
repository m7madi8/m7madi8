import { projects, type Project } from "./projects";

export type ProjectSectionLayout = "editorial" | "compact";

export type ProjectSection = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  slugs: string[];
  layout: ProjectSectionLayout;
};

export const projectSections: ProjectSection[] = [
  {
    id: "systems",
    eyebrow: "Systems",
    title: "One picture of the work",
    description: "An operating layer for a business that was split across tools.",
    slugs: ["omino"],
    layout: "editorial",
  },
  {
    id: "architecture",
    eyebrow: "Architecture",
    title: "Interiors, exteriors, and gardens",
    description:
      "Studios that present interior, exterior, and garden work as one practice.",
    slugs: ["interior-landscape-elegance", "od-architects"],
    layout: "editorial",
  },
  {
    id: "movement",
    eyebrow: "Movement & health",
    title: "Dance, yoga, training, and women's health",
    description:
      "Dance, yoga, women’s fitness, postpartum care, and handmade work — each with its own rhythm.",
    slugs: ["seham-latino", "nawal-omar-yoga", "shape-up", "healthy-mama", "angela-maria"],
    layout: "compact",
  },
  {
    id: "table",
    eyebrow: "The table",
    title: "Cafés, kitchens, and reserved rooms",
    description:
      "A cafe brand, a chef's shop, and a venue you reserve before the evening starts.",
    slugs: ["99cafe", "nanas-biets", "darna"],
    layout: "compact",
  },
  {
    id: "storefronts",
    eyebrow: "Storefronts",
    title: "Goods, found and paid for",
    description: "A shop built around finding the thing and finishing the order.",
    slugs: ["wolve-store"],
    layout: "editorial",
  },
  {
    id: "gallery",
    eyebrow: "The gallery",
    title: "A night room for the work",
    description: "One artist, one dark room, and a way to ask about a commission.",
    slugs: ["bashar-hroub"],
    layout: "editorial",
  },
  {
    id: "fashion",
    eyebrow: "Fashion",
    title: "Form, without noise",
    description:
      "A contemporary fashion concept — identity, image, and a quiet way to look.",
    slugs: ["veyro"],
    layout: "editorial",
  },
  {
    id: "care",
    eyebrow: "Care",
    title: "The art of skin",
    description:
      "A display concept — four pieces, one short ritual, and no crowded shop.",
    slugs: ["sam-skin"],
    layout: "editorial",
  },
];

export function getSectionProjects(slugs: readonly string[]): Project[] {
  return slugs.map((slug) => {
    const project = projects.find((item) => item.slug === slug);
    if (!project) {
      throw new Error(`Missing project for section: ${slug}`);
    }
    return project;
  });
}

/** Archive order used by the work page and case-study previous/next. */
export function getOrderedProjects(): Project[] {
  const ordered = projectSections.flatMap((section) => getSectionProjects(section.slugs));
  if (ordered.length !== projects.length) {
    throw new Error("Project sections must include every project once.");
  }
  return ordered;
}
