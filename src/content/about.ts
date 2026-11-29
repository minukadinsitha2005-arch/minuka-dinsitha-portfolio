/** Public facts from the supplied résumé and approved copy. Never import the private PDF into the app. */
export const about = {
  heading: { lead: "BEYOND", emphasis: "THE CODE." },
  introduction: [
    "I'm Minuka Dinsitha, a Cybersecurity Undergraduate with interests in technology, education, and entrepreneurship.",
    "I enjoy developing practical solutions, exploring modern technologies, and helping students strengthen their Mathematics knowledge.",
  ],
  education: [
    {
      id: "sliit",
      institution: "SLIIT",
      qualification: "Information Technology Undergraduate",
      detail: "Current specialization: Cybersecurity",
      year: "2029",
      expected: true,
      results: [],
    },
    {
      id: "advanced-level",
      institution: "Bandaranayake College, Gampaha",
      qualification: "GCE Advanced Level",
      detail: "Physical Science Stream",
      year: "2024",
      expected: false,
      results: [
        { subject: "Combined Mathematics", grade: "C" },
        { subject: "Physics", grade: "S" },
        { subject: "Chemistry", grade: "C" },
        { subject: "General English", grade: "A" },
      ],
    },
    {
      id: "ordinary-level",
      institution: "Bandaranayake College, Gampaha",
      qualification: "GCE Ordinary Level",
      detail: null,
      year: "2021",
      expected: false,
      results: [
        { subject: "Mathematics", grade: "A" },
        { subject: "English Language", grade: "A" },
        { subject: "Science", grade: "A" },
        { subject: "Sinhala Language", grade: "A" },
        { subject: "History", grade: "A" },
        { subject: "Buddhism", grade: "A" },
        { subject: "Health Education", grade: "A" },
        { subject: "Civics Education", grade: "A" },
        { subject: "Dancing", grade: "A" },
      ],
    },
  ],
  qualifications: ["KET", "PET", "FCE"],
  qualificationProvider: "British Council",
  softSkills: [
    "Leadership",
    "Communication",
    "Critical Thinking",
    "Problem Solving",
    "Creativity",
    "Presentation",
    "Organization and Management",
  ],
} as const;

/** Listed skills and project technologies; these do not imply proficiency ratings. */
export const technicalSkillGroups = [
  { title: "Programming languages", items: ["Python", "Java", "JavaScript"] },
  { title: "Web development", items: ["HTML", "CSS", "React", "Angular", "Node.js"] },
  { title: "Backend, data & APIs", items: ["Spring Boot", "MySQL", "Spring Data JPA", "Hibernate", "RESTful APIs", "JSON"] },
  { title: "Machine learning & data analysis", items: ["pandas", "NumPy", "scikit-learn", "Matplotlib", "joblib"] },
  { title: "Development tools & version control", items: ["Git", "GitHub", "Visual Studio Code", "IntelliJ IDEA", "Vite", "Gradle", "Postman", "Jupyter Notebook"] },
  { title: "Operating systems", items: ["Windows", "Linux"] },
  { title: "AI & automation", items: ["AI-assisted productivity and task automation"] },
] as const;

/** Academic work remains clearly identified as collaborative; no project links were supplied. */
export const aboutProjects = [
  {
    id: "hotel-cancellation-prediction",
    title: "Hotel Booking Cancellation Prediction Using Machine Learning",
    kind: "Academic group project",
    year: "2026",
    ongoing: false,
    summary: "A machine-learning project predicting hotel booking cancellations using the Hotel Booking Demand dataset.",
    details: [
      "Cleaned duplicate and data-quality issues, reducing 119,390 records to 86,963 records ready for modelling.",
      "Built and tuned a LinearSVC pipeline with GridSearchCV and 5-fold stratified cross-validation; compared it with Decision Tree and Random Forest models.",
      "Reported group-project results: F1 score increased from 0.53 to 0.63, and cancellation recall from 43% to 79%.",
    ],
    technologies: ["Python", "pandas", "NumPy", "scikit-learn", "Matplotlib", "joblib", "Jupyter Notebook"],
  },
  {
    id: "stock-master",
    title: "Stock Master — Inventory Management Module",
    kind: "Academic group project",
    year: "2026",
    ongoing: false,
    summary: "Contributing inventory management functionality to a web-based stock management system for multi-branch hotel operations.",
    details: [
      "Work on creating, viewing, updating and deleting inventory-related records.",
      "Use version control to manage and track development changes.",
    ],
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Vite", "Java 17", "Spring Boot", "MySQL", "Spring Data JPA", "Hibernate", "Gradle", "RESTful APIs", "JSON", "Git", "GitHub", "Visual Studio Code", "IntelliJ IDEA", "Postman"],
  },
  {
    id: "pandamalk",
    title: "Pandama LK — Pandamalk Home Visit Tutor Platform",
    kind: "Personal project",
    year: "2026",
    ongoing: true,
    summary: "An ongoing Sri Lankan home-visit tutoring platform project connecting students and tutors for face-to-face tuition.",
    details: [
      "Support finding tutors by subject, grade and learning requirements, with registration for tutors to offer their teaching services.",
    ],
    technologies: [],
  },
  {
    id: "real-estate-agent-finder",
    title: "Real Estate Agent Finder & Appointment Booking System",
    kind: "Academic group project",
    year: "2025",
    ongoing: false,
    summary: "A web application for finding real estate agents, exploring property listings and booking appointments.",
    details: [
      "Implemented agent and property management features for creating, viewing, updating and deleting records.",
      "Developed appointment booking and integrated a Spring Boot backend with MySQL through RESTful APIs.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Java 17", "Spring Boot", "MySQL", "RESTful APIs", "JSON", "Git", "GitHub", "Visual Studio Code", "IntelliJ IDEA", "Postman"],
  },
] as const;

/** The résumé lists private tutoring; it does not list other employment. */
export const tutoringExperience = {
  role: "Private Tutor — English and Mathematics",
  format: "Part-time / Private tutoring",
  period: "Present",
  details: [
    "Provide English and Mathematics tutoring for students in Grades 6–11.",
    "Explain academic concepts and support students with exercises and question practice.",
    "Adapt explanations to suit Sinhala-medium and English-medium learning environments.",
  ],
} as const;
