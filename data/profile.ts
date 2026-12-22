import type { Lang } from "../types/lang";
import type { Profile } from "../types/profile";

export const profile: Record<Lang, Profile> = {
  fr: {
    name: "Mckevin Kamguem",
    firstName: "Mckevin",
    role: "Développeur full-stack",
    tagline: "Java / Spring Boot, React & DevOps",
    intro:
      "Étudiant en Master 2 Architecture et Développement Logiciel à 3iL Ingénieurs, je développe des applications web et mobiles, de la conception de l'API jusqu'au déploiement.",
    bio: "Je travaille surtout avec Java (Spring Boot) et React, et j'ai aussi réalisé des projets en Laravel, NestJS, React Native et FastAPI. J'ai fait trois stages en développement web au Cameroun, puis une mission freelance sur l'application mobile Zeradon. En Master, j'approfondis l'architecture logicielle, la conteneurisation et l'Infrastructure as Code.",
    location: "Limoges, France",
    email: "kamguemmckevin@gmail.com",
    stats: [
      { label: "Application mobile en production", value: "Zeradon" },
    ],
  },
  en: {
    name: "Mckevin Kamguem",
    firstName: "Mckevin",
    role: "Full-stack Developer",
    tagline: "Java / Spring Boot, React & DevOps",
    intro:
      "I'm a final-year Master's student in Software Architecture and Development at 3iL Ingénieurs. I build web and mobile applications, from API design to deployment.",
    bio: "I mostly work with Java (Spring Boot) and React, and I have also built projects in Laravel, NestJS, React Native and FastAPI. I completed three web development internships in Cameroon, then a freelance assignment on the Zeradon mobile app. My Master's degree focuses on software architecture, containerization and Infrastructure as Code.",
    location: "Limoges, France",
    email: "kamguemmckevin@gmail.com",
    stats: [
      { label: "Mobile app in production", value: "Zeradon" },
    ],
  },
};
