export const SITE_TITLE = "Mckevin Kamguem - Développeur full-stack";
export const SITE_DESCRIPTION =
  "Portfolio de Mckevin Kamguem, étudiant en Master 2 à 3iL Ingénieurs et développeur full-stack Java / Spring Boot et React. Recherche un stage de 6 mois à partir de mars 2027.";
// Définir NEXT_PUBLIC_SITE_URL avec l'adresse finale du site.
// Sur Vercel, l'adresse de production est utilisée par défaut.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
export const SITE_AUTHOR = "Mckevin Kamguem";
export const CV_PATH = "/cv/cv.pdf";
export const AVATAR_PATH = "/images/mckfolio.png";
