import type { Lang } from "../types/lang";
import type { SkillGroup } from "../types/skill";

export const skillGroups: Record<Lang, SkillGroup[]> = {
  fr: [
    {
      label: "Backend",
      skills: [
        "Java (Spring Boot)",
        "PHP (Laravel)",
        "NestJS / Node.js",
        "Python (FastAPI)",
        "API REST & WebSocket",
        "JWT & gestion des rôles",
      ],
    },
    {
      label: "Frontend & Mobile",
      skills: [
        "React / Next.js",
        "TypeScript",
        "React Native",
        "Angular",
        "Flutter",
        "Tailwind CSS",
      ],
    },
    {
      label: "Cloud, DevOps & IaC",
      skills: [
        "Docker",
        "GitHub Actions",
        "Terraform",
        "Ansible",
        "AWS",
        "Kubernetes (formation)",
        "Linux / Bash",
      ],
    },
    {
      label: "Data & bases de données",
      skills: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Power BI",
        "Apache Spark",
        "Hadoop (HDFS, YARN)",
        "Kafka",
        "Flink",
        "MLOps",
      ],
    },
    {
      label: "Tests, qualité & sécurité",
      skills: [
        "Tests unitaires & d'intégration",
        "Postman",
        "SonarQube",
        "OWASP ZAP / Snyk",
        "Prometheus / Grafana",
      ],
    },
    {
      label: "Méthodes & modélisation",
      skills: [
        "Git / GitHub",
        "Agile / Scrum",
        "UML / Merise",
        "TDD",
      ],
    },
  ],
  en: [
    {
      label: "Backend",
      skills: [
        "Java (Spring Boot)",
        "PHP (Laravel)",
        "NestJS / Node.js",
        "Python (FastAPI)",
        "REST APIs & WebSocket",
        "JWT & role management",
      ],
    },
    {
      label: "Frontend & Mobile",
      skills: [
        "React / Next.js",
        "TypeScript",
        "React Native",
        "Angular",
        "Flutter",
        "Tailwind CSS",
      ],
    },
    {
      label: "Cloud, DevOps & IaC",
      skills: [
        "Docker",
        "GitHub Actions",
        "Terraform",
        "Ansible",
        "AWS",
        "Kubernetes (coursework)",
        "Linux / Bash",
      ],
    },
    {
      label: "Data & databases",
      skills: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Power BI",
        "Apache Spark",
        "Hadoop (HDFS, YARN)",
        "Kafka",
        "Flink",
        "MLOps",
      ],
    },
    {
      label: "Testing, quality & security",
      skills: [
        "Unit & integration tests",
        "Postman",
        "SonarQube",
        "OWASP ZAP / Snyk",
        "Prometheus / Grafana",
      ],
    },
    {
      label: "Methods & modeling",
      skills: [
        "Git / GitHub",
        "Agile / Scrum",
        "UML / Merise",
        "TDD",
      ],
    },
  ],
};
