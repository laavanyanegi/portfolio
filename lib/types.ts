export type ProjectStatus = "published" | "in-progress" | "hidden";

export type Project = {
  slug: string;
  title: string;
  order: number;
  company: string;
  role: string;
  timeline: string;
  team: string;
  tools: string;
  problem: string;
  decision: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  thumbnail?: string;
  cover?: string;
  /** Repository with the project files; shown as a tab at the very end of the case study. */
  github?: string;
  /** Case-study sections, in reading order. A section with no body and no blocks is skipped. */
  sections: ProjectSection[];
} & (
  /**
   * `share` is the 1200×630 JPG shown when the case-study link is pasted (LinkedIn, WhatsApp).
   * A published project must have one, or the build fails: without it the link would show the home picture.
   */
  | { status: Extract<ProjectStatus, "published">; share: string }
  | { status: Exclude<ProjectStatus, "published">; share?: string }
);

export type ProjectSection = {
  heading: string;
  body?: string;
  blocks?: ProjectBlock[];
};

export type GalleryImage = { src: string; alt: string; caption: string; width: number; height: number };

/** Which drawing a download gets: one per document type. */
export type DocKind = "case-study" | "one-pager" | "prd" | "teardown";

export type DownloadItem = {
  label: string;
  href: string;
  detail: string;
  icon?: DocKind;
  featured?: boolean;
};

export type ProjectBlock =
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "gallery"; label: string; items: GalleryImage[] }
  | { type: "video"; src: string; caption: string }
  | { type: "links"; items: { label: string; url: string }[] }
  /** Files a reader can download directly; `href` is a path under /public. `icon` picks a drawing for the document type; `featured` makes it a larger card. */
  | { type: "downloads"; items: DownloadItem[] }
  /** Links drawn as tabs with an up-right arrow, e.g. project artefacts. */
  | { type: "tabs"; items: { label: string; url: string }[] }
  | { type: "quote"; text: string; source: string }
  /** Dashed "coming soon" box for content not supplied yet. */
  | { type: "placeholder"; text: string };

export type Blog = {
  title: string;
  url: string;
  summary: string;
  image?: string;
  published?: string;
};

export type TimelineEntry = {
  title: string;
  org: string;
  period: string;
  summary?: string;
  location?: string;
  highlights?: string[];
};

export type About = {
  /** The intro at the top of the About page, one string per paragraph. */
  intro: string[];
  /** The downloadable CV. `fileName` is what the visitor's saved copy is called. */
  resume: { href: string; fileName: string; label: string };
  experience: TimelineEntry[];
  education: TimelineEntry[];
  activities: TimelineEntry[];
  /** Shown closed under a "Volunteering (n)" toggle. */
  volunteering: TimelineEntry[];
  certificates: TimelineEntry[];
  badges: TimelineEntry[];
  skills: { category: string; items: string[] }[];
};

export type ContactLink = {
  id: string;
  label: string;
  /** Empty string = not provided yet; rendered as "coming soon". */
  url: string;
};

export type IdCard = {
  handle: string;
  name: string;
  title: string;
  location: string;
  email: string;
  languages: string[];
  headshot?: string;
  connectUrl: string;
  /** downloadable ID card, one for each mode */
  pdfLight: string;
  pdfDark: string;
};
