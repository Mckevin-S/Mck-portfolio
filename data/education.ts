import type { Lang } from "../types/lang";
import type { Education } from "../types/education";

export const education: Record<Lang, Education[]> = {
  fr: [
    {
      degree: "Master (M1 et M2) Expert en Architecture et Développement Logiciel",
      school: "3iL Ingénieurs, Limoges",
      period: "Depuis sept. 2025",
      detail:
        "Architecture logicielle, Docker et Kubernetes, AWS, CI/CD, Terraform et Ansible, TDD, DevSecOps.",
    },
    {
      degree: "Bachelor Conception des Systèmes d'Information",
      school: "3iL Ingénieurs / Institut Universitaire de la Côte, Douala",
      period: "2024 — 2025",
      detail: "Développement logiciel et web : front-end, back-end, API sécurisées, bases de données.",
    },
    {
      degree: "BTS Génie logiciel",
      school: "Institut Supérieur des Sciences et Technologies Nanfah, Dschang",
      period: "2022 — 2024",
      detail: "Algorithmique, structures de données, bases de données, Java, C, C++ et PHP.",
    },
  ],
  en: [
    {
      degree: "Master's degree in Software Architecture and Development",
      school: "3iL Ingénieurs, Limoges",
      period: "Since Sept. 2025",
      detail:
        "Software architecture, Docker and Kubernetes, AWS, CI/CD, Terraform and Ansible, TDD, DevSecOps.",
    },
    {
      degree: "Bachelor's degree in Information Systems Design",
      school: "3iL Ingénieurs / Institut Universitaire de la Côte, Douala",
      period: "2024 — 2025",
      detail: "Software and web development: front end, back end, secure APIs, databases.",
    },
    {
      degree: "BTS in Software Engineering (two-year degree)",
      school: "Institut Supérieur des Sciences et Technologies Nanfah, Dschang",
      period: "2022 — 2024",
      detail: "Algorithms, data structures, databases, Java, C, C++ and PHP.",
    },
  ],
};
