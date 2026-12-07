export type ProjectCategory =
  | "Event photography"
  | "Event videography"
  | "Commercial content"
  | "Portrait photography"
  | "Short-form social media content";

export type PortfolioMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
  /** Optional layout hint for mixed-orientation galleries */
  orientation?: "landscape" | "portrait";
};

export type PortfolioProject = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  summary: string;
  description: string;
  coverImage: string;
  /** Optional muted hover preview; falls back to cover when absent */
  previewVideo?: string;
  media: PortfolioMedia[];
};

export const categories: Array<ProjectCategory | "All"> = [
  "All",
  "Event photography",
];

export const projects: PortfolioProject[] = [
  {
    slug: "community-coworking",
    title: "Community Co-working",
    category: "Event photography",
    location: "United Kingdom",
    year: "2025",
    summary:
      "Documentary coverage of a community co-working gathering — shared tables, quiet focus and unguarded conversation.",
    description:
      "An event photography series made for a community co-working day. The edit favours natural window light, overlapping conversations and the small gestures that make a shared workspace feel alive. Confirm the event name, date and publication permission before wider release.",
    // v2 pack: teamwork.webp is the strongest group frame and project cover.
    coverImage: "/images/hero/teamwork.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/community-coworking/busy-workspace.webp",
        alt: "Wide view of a busy community co-working floor",
        orientation: "landscape",
      },
      {
        type: "image",
        src: "/images/projects/community-coworking/conversation-by-window.webp",
        alt: "Over-the-shoulder conversation beside a bright window",
        orientation: "portrait",
      },
      {
        type: "image",
        src: "/images/projects/community-coworking/refreshment-station.webp",
        alt: "Guest smiling near the refreshment station",
        orientation: "portrait",
      },
      {
        type: "image",
        src: "/images/projects/community-coworking/workspace-overview.webp",
        alt: "Establishing view of the co-working venue framed by foliage",
        orientation: "landscape",
      },
      {
        type: "image",
        src: "/images/hero/window-lit-workspace.webp",
        alt: "Focused work lit by a tall window",
        orientation: "portrait",
      },
      {
        type: "image",
        src: "/images/hero/two-person-portrait.webp",
        alt: "Two attendees sharing a candid portrait moment",
        orientation: "portrait",
      },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs() {
  return projects.map((project) => project.slug);
}
