import type { Lang } from "../types/lang";

const fr = {
  nav: {
    links: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      experience: "Expérience",
      projects: "Projets",
      contact: "Contact",
    },
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    navigation: "Navigation",
    changeLanguage: "Changer de langue",
  },
  hero: {
    greetingSuffix: "moi c'est",
    internshipBadge: "À la recherche d'un stage de 6 mois dès mars 2027",
    viewProjects: "Voir mes projets",
    contact: "Me contacter",
    downloadCv: "Télécharger mon CV",
    codeFocus: ["clean architecture", "tests & qualité", "CI/CD"],
    copyCode: "Copier",
    copiedCode: "Copié !",
    terminal: {
      profile: "Profil",
      mobility: "Mobilité",
      mobilityValue: "France (présentiel / hybride) & remote",
      ready: "prêt à échanger",
    },
  },
  about: {
    label: "À propos",
    title: "Qui je suis",
    approachTitle: "Ce que je recherche",
    principlesTitle: "Comment je travaille",
    scopeLabel: "Actuellement",
    scopeText: "Master 2 Architecture et Développement Logiciel, 3iL Ingénieurs (Limoges).",
    principles: [
      {
        title: "Tester",
        text: "218 tests backend sur Gusto, lancés par GitHub Actions.",
      },
      {
        title: "Sécuriser",
        text: "JWT, rôles et 2FA par SMS sur Gusto. SonarQube et tests d'API Postman sur Zeradon.",
      },
      {
        title: "Automatiser",
        text: "Infrastructure AWS décrite en Terraform, avec détection de dérive quotidienne.",
      },
    ],
    extra:
      "Un stage de fin d'études de 6 mois en développement full-stack ou backend, dans une équipe qui teste son code et automatise ses déploiements.",
  },
  skills: {
    label: "Compétences",
    title: "Technologies que j'utilise",
  },
  experience: {
    label: "Parcours",
    title: "Expérience professionnelle",
    itemLabel: "Expérience",
  },
  education: {
    title: "Formation",
  },
  projects: {
    label: "Projets",
    title: "Réalisations sélectionnées",
    demo: "Démo",
    source: "Code source",
    architecture: "Architecture",
    filterAll: "Tous",
    categories: {
      all: "Tous",
      fullstack: "Full-Stack",
      backend: "Backend & Web",
      data: "Data & BI",
      devops: "Cloud & DevOps",
    },
  },
  contact: {
    label: "Contact",
    title: "Travaillons ensemble",
    heading: "Une opportunité ou un projet ? Parlons-en.",
    text: "Pour une proposition de stage, une mission ou une question technique, écrivez-moi. Je réponds généralement sous 24 heures.",
    replyTime: "réponse sous 24 h en général",
  },
  form: {
    name: "Nom complet",
    email: "Adresse email",
    message: "Votre message",
    namePlaceholder: "Ex: Thomas Laurent",
    emailPlaceholder: "thomas@entreprise.com",
    messagePlaceholder: "Présentez brièvement l'opportunité ou votre projet...",
    submit: "Envoyer le message",
    sending: "Envoi en cours…",
    requiredError: "Merci de renseigner votre nom et votre message.",
    emailError: "Veuillez saisir une adresse email valide.",
    genericError:
      "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou m'écrire directement par email.",
    successTitle: "✓ Message transmis avec succès",
    successText: "Merci pour votre message ! Je vous répondrai sous 24 heures.",
    sendAnother: "Envoyer un autre message",
    autoReset: "Retour automatique dans",
  },
  footer: {
    builtWith: "Conçu & développé par",
    backToTop: "Retour en haut",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    rights: "Tous droits réservés",
  },
};

const en: typeof fr = {
  nav: {
    links: {
      home: "Home",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    openMenu: "Open menu",
    closeMenu: "Close menu",
    navigation: "Navigation",
    changeLanguage: "Change language",
  },
  hero: {
    greetingSuffix: "I'm",
    internshipBadge: "Seeking a 6-month internship starting March 2027",
    viewProjects: "View Projects",
    contact: "Get in Touch",
    downloadCv: "Download CV",
    codeFocus: ["clean architecture", "testing & quality", "CI/CD"],
    copyCode: "Copy",
    copiedCode: "Copied!",
    terminal: {
      profile: "Profile",
      mobility: "Mobility",
      mobilityValue: "France (on-site / hybrid) & remote",
      ready: "ready to talk",
    },
  },
  about: {
    label: "About",
    title: "Who I am",
    approachTitle: "What I'm looking for",
    principlesTitle: "How I work",
    scopeLabel: "Currently",
    scopeText: "Final year of a Master's in Software Architecture and Development, 3iL Ingénieurs (Limoges).",
    principles: [
      {
        title: "Test",
        text: "218 backend tests on Gusto, run by GitHub Actions.",
      },
      {
        title: "Secure",
        text: "JWT, roles and SMS 2FA on Gusto. SonarQube and Postman API tests on Zeradon.",
      },
      {
        title: "Automate",
        text: "AWS infrastructure described in Terraform, with daily drift detection.",
      },
    ],
    extra:
      "A 6-month end-of-studies internship in full-stack or backend development, on a team that tests its code and automates its deployments.",
  },
  skills: {
    label: "Skills",
    title: "Technologies I use",
  },
  experience: {
    label: "Career",
    title: "Professional Experience",
    itemLabel: "Experience",
  },
  education: {
    title: "Education",
  },
  projects: {
    label: "Projects",
    title: "Featured Engineering Work",
    demo: "Live Demo",
    source: "Source code",
    architecture: "Architecture",
    filterAll: "All",
    categories: {
      all: "All",
      fullstack: "Full-Stack",
      backend: "Backend & Web",
      data: "Data & BI",
      devops: "Cloud & DevOps",
    },
  },
  contact: {
    label: "Contact",
    title: "Let's Connect",
    heading: "An opportunity or project in mind? Let's talk.",
    text: "For an internship, an assignment or a technical question, send me a message. I usually reply within 24 hours.",
    replyTime: "usually replies within 24h",
  },
  form: {
    name: "Full Name",
    email: "Email Address",
    message: "Message",
    namePlaceholder: "e.g. Alex Morgan",
    emailPlaceholder: "alex@company.com",
    messagePlaceholder: "Tell me about the internship opportunity or project...",
    submit: "Send Message",
    sending: "Sending message…",
    requiredError: "Please fill in both your name and message.",
    emailError: "Please enter a valid email address.",
    genericError:
      "Something went wrong while sending. Please try again or reach out directly via email.",
    successTitle: "✓ Message sent successfully",
    successText: "Thank you for reaching out! I will get back to you within 24 hours.",
    sendAnother: "Send another message",
    autoReset: "Resetting form in",
  },
  footer: {
    builtWith: "Designed & engineered by",
    backToTop: "Back to top",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    rights: "All rights reserved",
  },
};

export type Dictionary = typeof fr;

export function getDictionary(lang: Lang): Dictionary {
  return lang === "fr" ? fr : en;
}
