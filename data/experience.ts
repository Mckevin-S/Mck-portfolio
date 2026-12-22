import type { Lang } from "../types/lang";
import type { Experience } from "../types/experience";

export const experience: Record<Lang, Experience[]> = {
  fr: [
    {
      role: "Développeur mobile (freelance, full-remote)",
      company: "Zeradon",
      url: "https://zeradon.com",
      period: "Juin 2026 — Août 2026",
      points: [
        "Développement de l'application mobile Zeradon, aujourd'hui en production.",
        "Conception et implémentation d'endpoints REST du backend NestJS.",
        "Contribution aux écrans React Native et intégration de l'API GeoDB Cities pour les données géographiques.",
        "Tests d'API avec Postman et amélioration de la qualité du code avec SonarQube.",
      ],
      technologies: ["React Native", "NestJS", "Prisma", "MongoDB", "Postman", "SonarQube"],
    },
    {
      role: "Développeur full-stack (stage)",
      company: "Intek Cameroon",
      period: "Juin 2025 — Août 2025",
      points: [
        "Conception et développement d'une application web de gestion des stocks et des commandes, avec tableaux de bord par rôle.",
        "Déploiement sur le réseau local de l'entreprise, installation et configuration d'un serveur Proxmox.",
        "Mise en place de tests automatisés, revue de code et CI/CD.",
      ],
      technologies: ["Laravel", "Blade", "Bootstrap", "MySQL", "GitHub Actions"],
    },
    {
      role: "Développeur full-stack (stage)",
      company: "Uni2Grow Cameroon",
      period: "Septembre 2023 — Décembre 2023",
      points: [
        "Conception et développement d'une application web de gestion des stocks.",
        "Maintenance et assistance technique sur les outils de gestion internes.",
      ],
      technologies: ["PHP", "Bootstrap", "MySQL", "Git"],
    },
    {
      role: "Développeur (stage)",
      company: "Uni2Grow Cameroon",
      period: "Juin 2022 — Août 2022",
      points: [
        "Conception et développement d'une application web de gestion des employés.",
        "Contribution au backend d'une application de gestion des congés et des contrats.",
        "Réalisation d'interfaces responsives avec Bootstrap.",
      ],
      technologies: ["PHP", "Bootstrap", "MySQL"],
    },
  ],
  en: [
    {
      role: "Mobile Developer (freelance, full-remote)",
      company: "Zeradon",
      url: "https://zeradon.com",
      period: "June 2026 — August 2026",
      points: [
        "Developed the Zeradon mobile app, now in production.",
        "Designed and implemented REST endpoints for the NestJS backend.",
        "Contributed to the React Native screens and integrated the GeoDB Cities API for geographic data.",
        "Tested the API with Postman and improved code quality with SonarQube.",
      ],
      technologies: ["React Native", "NestJS", "Prisma", "MongoDB", "Postman", "SonarQube"],
    },
    {
      role: "Full-stack Developer (internship)",
      company: "Intek Cameroon",
      period: "June 2025 — August 2025",
      points: [
        "Designed and developed a web application for stock and order management, with role-based dashboards.",
        "Deployed it on the company's local network, and installed and configured a Proxmox server.",
        "Set up automated tests, code review and CI/CD.",
      ],
      technologies: ["Laravel", "Blade", "Bootstrap", "MySQL", "GitHub Actions"],
    },
    {
      role: "Full-stack Developer (internship)",
      company: "Uni2Grow Cameroon",
      period: "September 2023 — December 2023",
      points: [
        "Designed and developed a web application for stock management.",
        "Maintained internal management tools and provided technical support.",
      ],
      technologies: ["PHP", "Bootstrap", "MySQL", "Git"],
    },
    {
      role: "Developer (internship)",
      company: "Uni2Grow Cameroon",
      period: "June 2022 — August 2022",
      points: [
        "Designed and developed a web application for employee management.",
        "Contributed to the backend of a leave and contract management application.",
        "Built responsive interfaces with Bootstrap.",
      ],
      technologies: ["PHP", "Bootstrap", "MySQL"],
    },
  ],
};
