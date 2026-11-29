import type { Project } from "@/types/content";

/** Approved Phase 07 facts. Source review and image provenance are documented in docs/PROJECTS.md. */
export const projects: readonly Project[] = [
  {
    id: "hotel-cancellation-prediction",
    slug: "hotel-booking-cancellation-prediction",
    title: "Hotel Booking Cancellation Prediction Using Machine Learning",
    description: "A machine learning project designed to predict hotel booking cancellations using historical booking data.",
    category: "Machine Learning",
    type: "Academic Group Project",
    year: 2026,
    technologies: ["Python", "pandas", "NumPy", "scikit-learn", "Matplotlib"],
    thumbnail: {
      src: "/images/projects/svm_baseline_vs_tuned.png", width: 1600, height: 880,
      alt: "Repository chart comparing accuracy, precision, recall, F1 and ROC-AUC for baseline and tuned SVM models.",
    },
    problem: "Identify hotel bookings likely to be cancelled from historical booking records, supporting reservation management and operational planning.",
    solution: "Train a baseline LinearSVC model on processed booking data, tune its hyperparameters with GridSearchCV, and evaluate the tuned model with classification metrics and stratified cross-validation.",
    contribution: "Support Vector Machine model development, optimization and evaluation within the academic group project, as identified in the repository README.",
    architecture: [
      "Processed numerical and one-hot encoded training and test CSV files provide the model inputs.",
      "A Python notebook runs a scikit-learn Pipeline containing LinearSVC, then GridSearchCV and five-fold stratified evaluation.",
      "Evaluation CSVs, confusion matrices, comparison figures and serialized model artifacts are exported to the results directory.",
    ],
    challenges: ["The repository evaluation documents a recall–precision trade-off: tuning identifies more cancellations while precision and overall accuracy decrease."],
    resultsContext: "Supplied project summary",
    results: ["F1 score improved from 0.53 to 0.63.", "Cancellation recall improved from 43% to 79%."],
    repositoryResults: [
      "The saved repository evaluation records F1 from 0.5479 to 0.6275 and cancellation recall from 45.12% to 76.92%.",
      "These values are presented separately from the supplied project summary; the figures below correspond to the repository evaluation.",
    ],
    screenshots: [
      {
        src: "/images/projects/svm_baseline_vs_tuned.png", width: 1600, height: 880,
        alt: "Baseline and tuned SVM evaluation metrics from the repository's saved run.",
        caption: "Repository evaluation figure: baseline versus tuned SVM. This saved run is distinct from the supplied project-summary figures above.",
      },
      {
        src: "/images/projects/baseline_svm_confusion_matrix.png", width: 1135, height: 845,
        alt: "Confusion matrix showing actual and predicted cancellation classes for the baseline SVM.",
        caption: "Baseline SVM confusion matrix from the repository evaluation.",
      },
      {
        src: "/images/projects/tuned_svm_confusion_matrix.png", width: 1119, height: 845,
        alt: "Confusion matrix showing actual and predicted cancellation classes for the tuned SVM.",
        caption: "Tuned SVM confusion matrix from the repository evaluation.",
      },
    ],
    githubUrl: "https://github.com/minukadinsitha2005-arch/hotel-booking-cancellation-prediction-svm",
    featured: true,
  },
  {
    id: "stock-master",
    slug: "stock-master-inventory-management",
    title: "Stock Master — Inventory Management Module",
    description: "Inventory management functionality for a web-based multi-branch hotel stock management system.",
    category: "Web Development",
    type: "Academic Group Project",
    year: 2026,
    technologies: ["React", "JavaScript", "Java", "Spring Boot", "MySQL"],
    problem: "Manage inventory records within a shared stock management system for multi-branch hotel operations.",
    solution: "An inventory workspace supports item management, search and low-stock views, with related category, unit-type and stock-batch screens backed by REST endpoints.",
    contribution: "Contributed inventory management functionality, including creating, viewing, updating and deleting inventory-related records, within the academic group project. This describes the inventory-module scope, not ownership of the entire repository.",
    architecture: [
      "The shared repository contains a React/Vite inventory frontend with a Fetch-based API adapter.",
      "Spring Boot REST controllers delegate inventory operations to services and Spring Data JPA repositories.",
      "JPA entities represent inventory items, categories and unit types; the backend uses a MySQL connector and a Java 17 toolchain.",
    ],
    githubUrl: "https://github.com/dinilkojitha/Stock-Management-System-Backend",
    featured: true,
  },
  {
    id: "pandamalk",
    slug: "pandamalk-home-visit-tutor-platform",
    title: "Pandamalk — Home Visit Tutor Platform",
    description: "A Sri Lankan educational platform connecting students and parents with home tutors for personalized face-to-face learning.",
    category: "Education Technology",
    type: "Personal Project",
    year: 2026,
    status: "in-progress",
    technologies: [],
    problem: "Help students and parents find home tutors for personalized, face-to-face learning in Sri Lanka.",
    solution: "An ongoing platform project centered on discovering tutors by subject, grade and learning requirements, with tutor registration to offer teaching services.",
  },
  {
    id: "real-estate-agent-finder",
    slug: "real-estate-agent-finder",
    title: "Real Estate Agent Finder and Appointment Booking System",
    description: "A web application for discovering real estate agents, exploring property listings, and scheduling appointments with agents.",
    category: "Web Development",
    type: "Academic Group Project",
    year: 2025,
    technologies: ["Java", "Spring Boot", "MySQL", "JavaScript", "HTML", "CSS"],
    problem: "Connect agent discovery, property browsing and appointment requests in one web application.",
    solution: "The repository provides agent and property pages, appointment-request forms and administration views connected to backend APIs.",
    architecture: [
      "HTML, CSS and JavaScript pages are served from Spring Boot's static resources directory; frontend JavaScript calls REST endpoints.",
      "Java controllers delegate to services and Spring Data JPA repositories for application data.",
      "The Maven configuration includes Spring Web, Spring Data JPA and the MySQL driver; appointment requests are persisted through the appointment repository.",
    ],
    githubUrl: "https://github.com/minukadinsitha2005-arch/Real-Estate-Agent-Finder",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Preserve editorial order and show no more than three explicitly featured items. */
export function getFeaturedProjects(collection: readonly Project[] = projects): readonly Project[] {
  return collection.filter((project) => project.featured === true).slice(0, 3);
}
