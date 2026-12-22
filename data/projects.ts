import type { Lang } from "../types/lang";
import type { Project } from "../types/project";

export const projects: Record<Lang, Project[]> = {
  fr: [
    {
      slug: "gusto-restaurant-manager",
      featured: true,
      architecture: [["React"], ["Spring Boot", "WebSocket"], ["MySQL", "Prometheus", "SMS (2FA)"]],
      title: "Gusto Restaurant Manager",
      subtitle: "Gestion de restaurant en temps réel",
      category: "fullstack",
      description:
        "Application de gestion de restaurant : le serveur prend la commande, la cuisine la reçoit en temps réel et les stocks d'ingrédients sont suivis. Projet d'équipe dont je suis le contributeur principal.",
      stack: ["Java 21", "Spring Boot", "React", "MySQL", "Docker", "WebSocket", "Prometheus"],
      highlights: [
        "218 tests backend, lancés par GitHub Actions",
        "Commandes salle/cuisine en temps réel (WebSocket)",
        "Connexion JWT avec 2FA par SMS et rôles",
        "Métriques Prometheus et documentation OpenAPI",
      ],
      source: "https://github.com/Mckevin-S/restaurant_manager",
      lang: "java",
    },
    {
      slug: "crowdfunding-platform",
      architecture: [["React"], ["Spring Boot"], ["MySQL", "Gemini API"]],
      title: "Crowdfunding Platform",
      subtitle: "Financement participatif avec analyse par LLM",
      category: "fullstack",
      description:
        "Plateforme de financement participatif : campagnes avec jalons, contreparties pour les contributeurs et vérification des documents d'identité des porteurs de projet. Chaque campagne peut être analysée par un LLM.",
      stack: ["Spring Boot", "React", "Tailwind CSS", "MySQL", "Hibernate", "Docker"],
      highlights: [
        "Analyse SWOT, score de succès et de risque via l'API Gemini",
        "Dépôt et suivi des documents KYC",
        "Jalons, contreparties et contributions",
        "API REST Spring Boot et frontend React séparés",
      ],
      source: "https://github.com/Mckevin-S/crowdfunding",
      lang: "tsx",
    },
    {
      slug: "event-manager",
      architecture: [["Nginx"], ["Laravel"], ["MySQL", "Mailhog"]],
      title: "Event Manager",
      subtitle: "Gestion d'événements 100% conteneurisée",
      category: "backend",
      description:
        "Application web pour planifier des événements, gérer les réservations et suivre les participants. Tout l'environnement démarre avec une seule commande Docker Compose.",
      stack: ["Laravel", "PHP", "Blade", "MySQL", "Docker Compose", "Nginx"],
      highlights: [
        "5 services Docker : Laravel, Nginx, MySQL, phpMyAdmin, Mailhog",
        "Base recréée par migrations et seeders",
        "Emails de test capturés en local avec Mailhog",
      ],
      source: "https://github.com/Mckevin-S/Gestion-evenement",
      lang: "php",
    },
    {
      slug: "digitrans-bi",
      architecture: [["React", "Recharts"], ["FastAPI"], ["PostgreSQL"]],
      title: "Digitrans BI",
      subtitle: "Tableau de bord décisionnel",
      category: "data",
      description:
        "Tableau de bord BI pour une entreprise agroalimentaire : chiffre d'affaires par ville, budgets par module et effectifs. Prototype réalisé en équipe, sur des données simulées.",
      stack: ["Python", "FastAPI", "React", "PostgreSQL", "Docker", "Recharts"],
      highlights: [
        "KPI et graphiques interactifs avec Recharts",
        "Données gardées en cache dans le navigateur",
        "API FastAPI testée avec Pytest",
      ],
      source: "https://github.com/Mckevin-S/digitrans-cm-bi",
      lang: "py",
    },
    {
      slug: "terraform-deployer",
      architecture: [["GitHub Actions"], ["Terraform"], ["VPC", "EC2", "S3 / IAM"]],
      title: "Terraform Deployer",
      subtitle: "Infrastructure AWS avec Terraform",
      category: "devops",
      description:
        "Infrastructure AWS décrite en Terraform : réseau, sécurité et serveur web, chacun dans son module. Un playbook Ansible applique les correctifs de sécurité.",
      stack: ["Terraform", "Ansible", "AWS", "GitHub Actions"],
      highlights: [
        "3 modules : réseau (VPC), sécurité (IAM, S3, CloudTrail), serveur web (EC2)",
        "Déploiement avec approbation manuelle",
        "Détection de dérive quotidienne avec GitHub Actions",
      ],
      source: "https://github.com/Mckevin-S/terraform-deployer",
      lang: "tf",
    },
  ],
  en: [
    {
      slug: "gusto-restaurant-manager",
      featured: true,
      architecture: [["React"], ["Spring Boot", "WebSocket"], ["MySQL", "Prometheus", "SMS (2FA)"]],
      title: "Gusto Restaurant Manager",
      subtitle: "Real-time restaurant management",
      category: "fullstack",
      description:
        "Restaurant management application: the waiter takes the order, the kitchen receives it in real time and ingredient stock is tracked. Team project where I am the main contributor.",
      stack: ["Java 21", "Spring Boot", "React", "MySQL", "Docker", "WebSocket", "Prometheus"],
      highlights: [
        "218 backend tests, run by GitHub Actions",
        "Real-time floor/kitchen orders (WebSocket)",
        "JWT login with SMS 2FA and roles",
        "Prometheus metrics and OpenAPI documentation",
      ],
      source: "https://github.com/Mckevin-S/restaurant_manager",
      lang: "java",
    },
    {
      slug: "crowdfunding-platform",
      architecture: [["React"], ["Spring Boot"], ["MySQL", "Gemini API"]],
      title: "Crowdfunding Platform",
      subtitle: "Crowdfunding with LLM-based analysis",
      category: "fullstack",
      description:
        "Crowdfunding platform: campaigns with milestones, rewards for backers and identity document checks for project creators. Each campaign can be analyzed by an LLM.",
      stack: ["Spring Boot", "React", "Tailwind CSS", "MySQL", "Hibernate", "Docker"],
      highlights: [
        "SWOT analysis, success and risk scores via the Gemini API",
        "KYC document upload and tracking",
        "Milestones, rewards and contributions",
        "Separate Spring Boot REST API and React frontend",
      ],
      source: "https://github.com/Mckevin-S/crowdfunding",
      lang: "tsx",
    },
    {
      slug: "event-manager",
      architecture: [["Nginx"], ["Laravel"], ["MySQL", "Mailhog"]],
      title: "Event Manager",
      subtitle: "100% containerized event management",
      category: "backend",
      description:
        "Web application to plan events, manage bookings and track attendees. The whole environment starts with a single Docker Compose command.",
      stack: ["Laravel", "PHP", "Blade", "MySQL", "Docker Compose", "Nginx"],
      highlights: [
        "5 Docker services: Laravel, Nginx, MySQL, phpMyAdmin, Mailhog",
        "Database rebuilt with migrations and seeders",
        "Test emails captured locally with Mailhog",
      ],
      source: "https://github.com/Mckevin-S/Gestion-evenement",
      lang: "php",
    },
    {
      slug: "digitrans-bi",
      architecture: [["React", "Recharts"], ["FastAPI"], ["PostgreSQL"]],
      title: "Digitrans BI",
      subtitle: "Business intelligence dashboard",
      category: "data",
      description:
        "BI dashboard for an agri-food company: revenue by city, budget by module and headcount. Prototype built as a team, on simulated data.",
      stack: ["Python", "FastAPI", "React", "PostgreSQL", "Docker", "Recharts"],
      highlights: [
        "KPIs and interactive charts with Recharts",
        "Data cached in the browser",
        "FastAPI API tested with Pytest",
      ],
      source: "https://github.com/Mckevin-S/digitrans-cm-bi",
      lang: "py",
    },
    {
      slug: "terraform-deployer",
      architecture: [["GitHub Actions"], ["Terraform"], ["VPC", "EC2", "S3 / IAM"]],
      title: "Terraform Deployer",
      subtitle: "AWS infrastructure with Terraform",
      category: "devops",
      description:
        "AWS infrastructure described in Terraform: network, security and web server, each in its own module. An Ansible playbook applies security patches.",
      stack: ["Terraform", "Ansible", "AWS", "GitHub Actions"],
      highlights: [
        "3 modules: network (VPC), security (IAM, S3, CloudTrail), web server (EC2)",
        "Deployment with manual approval",
        "Daily drift detection with GitHub Actions",
      ],
      source: "https://github.com/Mckevin-S/terraform-deployer",
      lang: "tf",
    },
  ],
};
