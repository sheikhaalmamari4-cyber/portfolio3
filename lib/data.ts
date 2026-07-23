export const profile = {
  name: "Sheikha Abdullah Almamari",
  title: "Networks & Databases Student | Front-End & Web Developer | AI & Tech Enthusiast",
  location: "Liwa, Al Batinah North, Oman",
  email: "sheikhaalmamari4@gmail.com",
  phone: "+968 92797586",
  education: {
    degree: "Bachelor of Networks and Databases",
    institution: "Sohar University, Oman",
  },
  summary:
    "A Networks and Databases student with a growing front-end and web development practice, driven by curiosity for AI and emerging technology. I enjoy turning structured technical knowledge — networking, databases, secure systems — into clean, interactive digital experiences.",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
] as const;

export const aboutBadges = [
  { label: "Networks", icon: "network" },
  { label: "Databases", icon: "database" },
  { label: "Web Development", icon: "code" },
  { label: "Generative AI", icon: "sparkles" },
] as const;

export type SkillBar = { name: string; level: number };
export type SkillTag = { name: string };

export const skillGroups: {
  title: string;
  kind: "bars";
  skills: SkillBar[];
}[] = [
  {
    title: "Development & Web",
    kind: "bars",
    skills: [
      { name: "Python", level: 80 },
      { name: "HTML / CSS", level: 85 },
      { name: "JavaScript", level: 75 },
      { name: "Web Design", level: 80 },
      { name: "Visual Studio", level: 78 },
      { name: "Generative AI Fundamentals", level: 76 },
      { name: "AI Tools Integration", level: 74 },
    ],
  },
  {
    title: "Databases & Security",
    kind: "bars",
    skills: [
      { name: "SQL", level: 82 },
      { name: "Database Management", level: 80 },
      { name: "Networking Fundamentals", level: 78 },
      { name: "Cisco Endpoint Security", level: 72 },
    ],
  },
];

export const softSkills: SkillTag[] = [
  { name: "Team Leadership" },
  { name: "Project Coordination" },
  { name: "Communication" },
  { name: "Problem Solving" },
  { name: "Adaptability" },
  { name: "Time Management" },
];

export type ExperienceItem = {
  role: string;
  org: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Deputy Team Leader",
    org: "URG — Smart Soil Analysis Project",
    highlights: [
      "Co-coordinated a multidisciplinary team applying sensor-driven data and smart monitoring concepts to soil analysis.",
      "Supported technical planning, task delegation, and progress reporting toward the project's smart agriculture goals.",
      "Connected database and networking fundamentals to an applied environmental sensing use case.",
    ],
  },
  {
    role: "IT Trainee",
    org: "Sohar University — IELTS Department",
    highlights: [
      "Provided front-line IT and technical support for the IELTS testing unit's systems and digital resources.",
      "Assisted with troubleshooting, equipment setup, and maintaining a reliable testing environment.",
      "Gained hands-on exposure to university-scale network and systems administration.",
    ],
  },
  {
    role: "Software Development Trainee",
    org: "Be Alive Academy, Jordan",
    highlights: [
      "Completed an intensive Python-focused software development training program.",
      "Built and debugged small applications while strengthening core programming and problem-solving skills.",
      "Collaborated with fellow trainees on applied coding exercises and mini-projects.",
    ],
  },
];

export type Certification = {
  title: string;
  issuer: string;
  icon: "award" | "sparkles" | "shield" | "users";
};

export const certifications: Certification[] = [
  {
    title: "Academic Excellence — Dean's List",
    issuer: "Sohar University",
    icon: "award",
  },
  {
    title: "Generative AI Applications",
    issuer: "Generative AI Fundamentals Track",
    icon: "sparkles",
  },
  {
    title: "Cisco Endpoint Security",
    issuer: "Cisco Networking Academy",
    icon: "shield",
  },
  {
    title: "GDSC Web Dev & Database Workshops",
    issuer: "Google Developer Student Clubs",
    icon: "users",
  },
];
