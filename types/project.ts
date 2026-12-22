export type ProjectCategory =
  | "all"
  | "fullstack"
  | "backend"
  | "data"
  | "devops";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: "fullstack" | "backend" | "data" | "devops";
  stack: string[];
  highlights: string[];
  /** Colonnes du schéma d'architecture, de gauche à droite. */
  architecture: string[][];
  /** Capture placée dans public/ ; elle remplace le schéma. */
  image?: { src: string; alt: string };
  featured?: boolean;
  demo?: string;
  source?: string;
  lang: string;
};
